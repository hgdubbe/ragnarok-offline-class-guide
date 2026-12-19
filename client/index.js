
import builds from './builds.js';
import { withCompanion, afterMilestones } from './companion.js';
import { spotsForLevel, routeOf } from './spots.js';

export const classes = builds.map(withCompanion);
const byName = new Map(classes.map(c => [c.name,c]));
const STAT = ['STR','AGI','VIT','INT','DEX','LUK'];
const key = text => String(text||'').toLowerCase().replace(/[^a-z]/g,'');
const names = new Map();
for (const c of classes) {
    for (const name of [c.name,c.serverName,...c.alternateNames]) names.set(key(name),c);
}

export function phaseFor(locked, current) {
    if (!locked || !current) return null;
    const seen = new Set();
    const queue = [locked.job];
    while (queue.length) {
        const name = queue.shift();
        if (seen.has(name)) continue;
        seen.add(name);
        const c = byName.get(name);
        if (!c) continue;
        if (c.name === current.name) {
            if (name === locked.job) return c.builds[locked.index];
            if (locked.build.companion) {
                if (['Monk','Champion'].includes(locked.job) && name.endsWith('Acolyte'))
                    return c.builds.find(b => b.title === 'Monk preparation') || c.builds[0];
                return c.builds.find(b => b.companion) || c.builds[0];
            }
            const words = new Set(locked.build.title.toLowerCase().split(/[^a-z]+/).filter(w => w.length > 3));
            return c.builds.find(b => b.title.toLowerCase().split(/[^a-z]+/).some(word => words.has(word))) || c.builds[0];
        }
        queue.push(...c.parents);
    }
    return null;
}

export function parseStatus(reply, ids=[]) {
    const p = typeof reply === 'string' ? reply.split('|') : [];
    if (p.length !== 9) throw Error('Invalid character data');
    const [id, name, baseName, base, job, status, skills, rawStats, rawLevels] = p;
    const info = [id,base,job,status,skills].map(Number);
    const rows = rawStats.split(',').map(pair => pair.split(':').map(Number));
    const levels = rawLevels ? rawLevels.split(',').map(Number) : [];
    if (info.some(n => !Number.isInteger(n) || n < 0) || rows.length !== 6 ||
        rows.some(pair => pair.length !== 2 || pair.some(n => !Number.isInteger(n) || n < 0)) ||
        levels.length !== ids.length || levels.some(n => !Number.isInteger(n) || n < 0)) throw Error('Invalid character data');
    return { name, current:names.get(key(name).replace(/^baby/,''))||names.get(key(baseName)), base:+base, job:+job,
        status:+status, skills:+skills, stats:Object.fromEntries(STAT.map((k,i)=>[k,rows[i]])),
        levels:new Map(ids.map((id,i)=>[id,levels[i]])) };
}

export function openRoute(route, doc = document) {
    const root = doc.getElementById('ChatBox')?.shadowRoot;
    const box = root?.querySelector('.input-chatbox');
    const button = root?.querySelector('.chat-function .chatmode');
    if (!box || !button || doc.querySelector('#NpcMenu, #NpcBox')) return false;
    const typed = box.innerHTML;
    box.textContent = `/navi ${route.map} ${route.x}/${route.y}`;
    button.click();
    // Restore the player's own prior chat text. `typed` was read from this same box, so no untrusted HTML is introduced.
    box.innerHTML = typed;
    box.blur();
    return true;
}

export function nextChoices(locked, phase, player) {
    let stat = locked.build.statGoals.find(([name,goal]) => player.stats[name][0] < goal && player.stats[name][1] > 0);
    if (!stat && locked.build.companion) stat = afterMilestones(locked.build.statGoals,player);
    const skill = phase.plan.find(s => (player.levels.get(s.id)||0) < s.target &&
        player.base >= s.base && player.job >= s.job &&
        s.needs.every(([id,level]) => (player.levels.get(id)||0) >= level));
    return { stat, skill };
}

function lockFor(saved) {
    const c = byName.get(saved?.job);
    const value = saved?.index;
    const build = c?.builds[value];
    return build ? {job:c.name,index:value,build} : null;
}

export default function init(_parameters, api) {
    const win = api.ui.window({id:'class-guide',title:'Class Guide',width:540,height:590,resizable:true});
    win.body.innerHTML = `<style>
      .coach{height:100%;overflow:auto;box-sizing:border-box;padding:14px;color:#21242a;background:#fff;font:14px/1.4 system-ui,sans-serif}
      .pickers{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px}
      label{display:grid;gap:4px;font-weight:600}select,button{font:inherit;min-height:44px}
      select{padding:4px 8px;width:100%;min-width:0;color:inherit}button{padding:4px 12px;cursor:pointer}
      .actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0}
      .state{font-size:13px;color:#394e65}.next{display:grid;gap:8px;margin:12px 0}
      .next p{margin:0;background:#eef4fc;border-left:3px solid #52789e;padding:9px 10px}
      p{margin:9px 0}h3{font-size:14px;margin:13px 0 4px}ul{margin:3px 0;padding-left:20px}li{margin:2px 0}
      .sources a{color:#234d8b;display:inline-flex;min-height:44px;align-items:center;margin-right:14px}
      .spot{border:1px solid #d8e0ea;border-radius:6px;padding:8px 10px;margin:6px 0;background:#fbfcfe}
      .spot-head{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
      .spot-name{font-weight:700}
      .spot-band{font-size:12px;color:#394e65;background:#eef4fc;border-radius:4px;padding:1px 6px}
      .spot-kind{font-size:12px;color:#6b7a8d}
      .spot-mobs{font-size:13px;color:#414b57;margin:3px 0}
      .route{color:#c00000;cursor:pointer;text-decoration:underline;font-weight:bold}
      .route:hover{color:#ff0000}
      .route-note{font-size:12px;color:#8a4b00;min-height:1em;margin:4px 0}
      .spot-empty{font-size:13px;color:#6b7a8d}
      [hidden]{display:none!important}
    </style><section class="coach" aria-label="Class Guide">
      <div class="pickers"><label>Class<select id="job"></select></label><label>Build<select id="build"></select></label></div>
      <div class="actions"><button id="lock" type="button">Lock build</button><button id="refresh" type="button">Refresh picks</button></div>
      <p class="state" id="state" role="status"></p>
      <div class="next" id="next" aria-live="polite" hidden><p id="stat"></p><p id="skill"></p></div>
      <h3>Leveling spots <span class="spot-range" id="spot-range"></span></h3>
      <div id="spots" aria-live="polite"></div>
      <p class="route-note" id="route-note" role="status"></p>
      <h3>Stat priorities</h3><p id="stats"></p>
      <h3>Key skills</h3><ul id="skills"></ul>
      <p id="note"></p><p id="rules" hidden>Above 99, base stats count at one-third strength. Extra base DEX above 99 does not shorten casting in this world.</p>
      <div id="sources" class="sources" aria-label="Guide sources"></div>
    </section>`;
    const $ = id => win.body.querySelector('#'+id);
    const jobSelect=$('job'), buildSelect=$('build');
    for (const category of new Set(classes.map(c=>c.category))) {
        const group=document.createElement('optgroup');
        group.label=category;
        classes.filter(c=>c.category===category).sort((a,b)=>a.name.localeCompare(b.name))
            .forEach(c=>group.append(new Option(c.name,c.name)));
        jobSelect.append(group);
    }
    function select(job,index) {
        if (!byName.has(job)) return;
        jobSelect.value=job;
        const options=byName.get(job).builds;
        buildSelect.replaceChildren(...options.map((b,i)=>new Option(b.title,i)));
        buildSelect.value=index ?? (options.at(-1).companion ? options.length-1 : 0);
    }
    select('Novice');
    let charId=null, locked=null, profile=null, data=null, lastError=null, loading=false, queued=false, chosen=false;
    const character=()=>api.snapshot()?.player?.characterId ?? null;
    const getPrefs=()=>api.preferences.get('locks',{})||{};
    function syncCharacter() {
        const current=character();
        if (current===charId) return;
        charId=current;
        locked=lockFor(getPrefs()[charId]);
        profile=data=null;
        lastError=null;
        chosen=Boolean(locked);
        if (locked) select(locked.job,locked.index);
        else select('Novice');
    }
    function render() {
        const c=byName.get(jobSelect.value);
        const build=c.builds[Number(buildSelect.value)]||c.builds[0];
        jobSelect.disabled=buildSelect.disabled=Boolean(locked);
        $('lock').textContent=locked?'Unlock build':'Lock build';
        $('lock').disabled=charId===null;
        $('refresh').disabled=charId===null||loading;
        $('stats').textContent=build.stats;
        $('skills').replaceChildren(...build.skills.map(s=>{
            const li=document.createElement('li');
            li.textContent=s.cap?`${s.name} (up to Lv ${s.cap})`:s.name;
            return li;
        }));
        $('note').textContent=build.note;
        $('rules').hidden=!c.category.startsWith('Modded');
        $('sources').replaceChildren(...build.sources.map(([name,url])=>{
            const a=document.createElement('a');
            a.textContent=name;
            a.href=url;
            a.target='_blank';
            a.rel='noopener noreferrer';
            return a;
        }));
        const phase=locked&&phaseFor(locked,profile?.current);
        $('next').hidden=!locked||!phase||!data;
        if (lastError) $('state').textContent=lastError;
        else if (charId===null) $('state').textContent='Enter a map to lock a build for your character.';
        else if (!locked) $('state').textContent='Lock a build to see your next picks at each level-up.';
        else if (loading&&!data) $('state').textContent='Reading your character…';
        else if (!phase) $('state').textContent=`Build locked. ${profile?.name||'Your current job'} is outside this build’s job path.`;
        else $('state').textContent=`Build locked · ${profile.name} · Base ${profile.base} / Job ${profile.job}`;
        if (!$('next').hidden) {
            const {stat,skill}=nextChoices(locked,phase,data);
            if (stat) {
                const [name,goal]=stat;
                const [value,cost]=data.stats[name];
                $('stat').textContent=data.status>=cost
                    ?`Next stat · ${name} ${value} → ${value+1} · ${cost} of ${data.status} points · target ${goal}`
                    :`Next stat · ${name} ${value} → ${value+1} · save ${cost-data.status} more points`;
            } else $('stat').textContent='Stat targets reached for this build.';
            if (skill) {
                const current=data.levels.get(skill.id)||0;
                $('skill').textContent=data.skills>0
                    ?`Next skill · ${skill.name} Lv ${current+1} · ${data.skills} points available`
                    :`Next skill point · ${skill.name} Lv ${current+1}`;
            } else $('skill').textContent='No further skill pick available for this job and level.';
        }
        renderSpots();
    }
    function renderSpots() {
        const host=$('spots');
        if(!host)return;
        const note=$('route-note');
        if(note)note.textContent='';
        const level=profile?.base??null;
        if(level===null){
            $('spot-range').textContent='';
            const p=document.createElement('p');p.className='spot-empty';
            p.textContent='Enter a map to read your level and see matching spots.';
            host.replaceChildren(p);
            return;
        }
        const spots=spotsForLevel(level);
        $('spot-range').textContent=spots.length?`for Base ${level}`:'';
        if(!spots.length){
            const p=document.createElement('p');p.className='spot-empty';
            p.textContent=`No leveling spots match Base ${level}.`;
            host.replaceChildren(p);
            return;
        }
        host.replaceChildren(...spots.map(s=>{
            const wrap=document.createElement('div');wrap.className='spot';
            const head=document.createElement('div');head.className='spot-head';
            const name=document.createElement('span');name.className='spot-name';name.textContent=s.name;
            const band=document.createElement('span');band.className='spot-band';band.textContent=`Base ${s.band[0]}–${s.band[1]}`;
            const kind=document.createElement('span');kind.className='spot-kind';kind.textContent=s.kind;
            head.append(name,band,kind);
            const mobs=document.createElement('div');mobs.className='spot-mobs';
            mobs.textContent=s.mobs.map(m=>`${m.name} Lv ${m.level}`).join(' · ');
            const route=routeOf(s);
            const link=document.createElement('span');link.className='route';
            link.dataset.r=`${route.map},${route.x},${route.y}`;
            link.title='Click to set the Navigation route to this spot';
            link.textContent=`${route.map} (${route.x}, ${route.y})`;
            wrap.append(head,mobs,link);
            return wrap;
        }));
    }
    async function refresh() {
        syncCharacter();
        if (loading) { queued=true;return; }
        if (charId===null) { render();return; }
        const requested=charId;
        const buildLock=locked;
        loading=true;
        lastError=null;
        render();
        try {
            const initial=parseStatus(await api.server.request('classguide',''));
            if (character()!==requested||locked!==buildLock) return;
            profile=initial;
            if (!locked&&!chosen&&profile.current) select(profile.current.name);
            const phase=phaseFor(buildLock,profile.current);
            data=null;
            if (phase) {
                const ids=[...new Set(phase.plan.flatMap(s=>[s.id,...s.needs.map(pair=>pair[0])]))];
                const result=parseStatus(await api.server.request('classguide',ids.join(',')),ids);
                if (character()!==requested||locked!==buildLock) return;
                if (result.current!==profile.current) {queued=true;return;}
                profile=data=result;
            }
        } catch {
            data=null;
            lastError='Could not read your current points. Use Refresh picks to retry.';
        } finally {
            loading=false;
            syncCharacter();
            render();
            if (queued) { queued=false; void refresh(); }
        }
    }
    jobSelect.addEventListener('change',()=>{chosen=true;select(jobSelect.value);render();});
    buildSelect.addEventListener('change',()=>{chosen=true;render();});
    $('lock').addEventListener('click',()=>{
        syncCharacter();
        if (charId===null) return;
        const prefs={...getPrefs()};
        if (locked) delete prefs[charId];
        else prefs[charId]={job:jobSelect.value,index:Number(buildSelect.value)};
        try {
            if (api.preferences.set('locks',prefs)===false) throw Error('Could not save build');
        } catch {lastError='Could not save your build on this device.';render();return;}
        locked=lockFor(prefs[charId]);
        chosen=true;
        data=null;
        void refresh();
    });
    $('refresh').addEventListener('click',()=>void refresh());
    $('spots').addEventListener('click',event=>{
        const link=event.target.closest('.route');
        if(!link)return;
        const [map,x,y]=String(link.dataset.r||'').split(',');
        if(!map||x===undefined||y===undefined)return;
        const note=$('route-note');
        if(openRoute({map,x:Number(x),y:Number(y),name:map})){
            if(note)note.textContent=`Navigation set to ${map} (${x}, ${y}).`;
        } else if(note){
            note.textContent=`Close the NPC dialog first, or type: /navi ${map} ${x}/${y}`;
        }
    });
    api.ui.menuButton({background:'esc_classguide_a.bmp',hover:'esc_classguide_b.bmp',down:'esc_classguide_c.bmp',title:'Class Guide',
        onClick:()=>{win.toggle();if(win.isOpen())void refresh();}});
    api.on('map:enter',()=>{syncCharacter();if(locked||win.isOpen())void refresh();},{replay:true});
    api.on('server:event',({command,text})=>{
        if (command!=='classguide'||text!=='level') return;
        syncCharacter();
        if (locked) { win.show(); void refresh(); }
        else if (win.isOpen()) void refresh();
    });
    const timer=setInterval(()=>{if(win.isOpen()&&locked&&!loading)void refresh();},4500);
    api.cleanup(()=>clearInterval(timer));
    render();
}
