import test from 'node:test';
import assert from 'node:assert/strict';
import original from '../client/builds.js';
import { classes, phaseFor, nextChoices, parseStatus } from '../client/index.js';

const job = name => classes.find(c => c.name === name);
const lock = name => {
    const c = job(name);
    return { job:name, index:c.builds.length-1, build:c.builds.at(-1) };
};

test('companion builds append without changing existing lock indices', () => {
    assert.equal(classes.filter(c => c.builds.at(-1).companion).length,46);
    classes.forEach((c,i) => assert.deepEqual(c.builds.filter(b=>!b.companion),original[i].builds));
    assert.deepEqual(lock('Lord Knight').build.statGoals,lock('Knight').build.statGoals);
    assert.equal(job('Warlock').builds.length,1);
    assert.equal(parseStatus('4030|Baby Knight|Swordman|60|10|2|1|1:2,1:2,1:2,1:2,1:2,1:2|').current,job('Knight'));
});

test('locked job supplies milestones while current job supplies skills', () => {
    const locked = lock('Hunter');
    const phase = phaseFor(locked,job('Archer'));
    const player = { stats:{DEX:[39,5],AGI:[1,2]}, status:2, base:30, job:20, levels:new Map([[46,10]]) };
    const pick = nextChoices(locked,phase,player);
    assert.deepEqual(pick.stat,['DEX',40]);
    assert.equal(pick.skill.name,'Arrow Shower');
    player.stats.DEX=[40,5];
    assert.deepEqual(nextChoices(locked,phase,player).stat,['AGI',30]);
    assert.equal(phaseFor(locked,job('Mage')),null);
    assert.equal(phaseFor(lock('Champion'),job('High Acolyte')).title,'Monk preparation');
});

test('past the last milestone rotate through uncapped named stats', () => {
    const locked = lock('Novice');
    const player = {stats:{STR:[41,6],AGI:[40,5],DEX:[25,4],VIT:[20,0]},levels:new Map()};
    assert.deepEqual(nextChoices(locked,locked.build,player).stat,['AGI',41]);
    player.status=4;
    assert.deepEqual(nextChoices(locked,locked.build,player).stat,['DEX',26]);
});

test('all companion plans fit the NPC request and unlock in order', () => {
    for (const c of classes) {
        const build=c.builds.at(-1);
        if (!build.companion) continue;
        // Cart Revolution and Change Cart are quest skills, learned outside the plan.
        const levels=new Map([[153,1],[154,1]]);
        for (const s of build.plan) {
            for (const [id,level] of s.needs) assert.ok(levels.get(id)>=level,c.name+' '+s.name);
            assert.ok(s.target>(levels.get(s.id)||0),c.name+' '+s.name);
            levels.set(s.id,s.target);
        }
        const ids=new Set(build.plan.flatMap(s=>[s.id,...s.needs.map(([id])=>id)]));
        assert.ok(ids.size<=38);
    }
});
