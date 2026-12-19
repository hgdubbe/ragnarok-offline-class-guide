// Companion Party Overhaul v3.17.0, npc/companion_growth.txt (.b_<job>$).
const steps = {
    'Novice': 'STR:20,AGI:20,DEX:15,STR:40,AGI:40,DEX:25,VIT:20',
    'Swordman': 'STR:30,AGI:30,STR:50,AGI:55,DEX:20,STR:70,AGI:75,VIT:20,STR:85,AGI:90,DEX:35,VIT:40,STR:99,DEX:50,VIT:60,LUK:30',
    'Knight': 'STR:30,AGI:30,STR:50,AGI:55,DEX:20,STR:70,AGI:75,VIT:20,STR:85,AGI:90,DEX:35,VIT:40,STR:99,DEX:50,VIT:60,LUK:30',
    'Crusader': 'VIT:30,STR:30,VIT:50,STR:50,DEX:20,VIT:70,STR:70,INT:20,DEX:35,VIT:90,STR:85,INT:30,DEX:50,VIT:99,STR:99,AGI:40',
    'Mage': 'INT:35,DEX:30,INT:60,DEX:50,VIT:15,INT:80,DEX:65,VIT:30,INT:99,DEX:80,VIT:50,AGI:30',
    'Wizard': 'INT:35,DEX:30,INT:60,DEX:50,VIT:15,INT:80,DEX:65,VIT:30,INT:99,DEX:80,VIT:50,AGI:30',
    'Sage': 'INT:35,DEX:30,INT:60,DEX:50,VIT:15,INT:80,DEX:65,AGI:20,VIT:30,INT:99,DEX:80,VIT:50,AGI:40',
    'Archer': 'DEX:40,AGI:30,DEX:60,AGI:50,DEX:80,AGI:60,INT:15,DEX:99,AGI:80,LUK:30,VIT:30,AGI:90,LUK:50,INT:30',
    'Hunter': 'DEX:40,AGI:30,DEX:60,AGI:50,DEX:80,AGI:60,INT:15,DEX:99,AGI:80,LUK:30,VIT:30,AGI:90,LUK:50,INT:30',
    'Bard': 'DEX:40,AGI:30,DEX:60,AGI:50,INT:20,DEX:80,VIT:30,AGI:70,INT:40,DEX:99,VIT:50,AGI:80',
    'Dancer': 'DEX:40,AGI:30,DEX:60,AGI:50,INT:20,DEX:80,VIT:30,AGI:70,INT:40,DEX:99,VIT:50,AGI:80',
    'Acolyte': 'INT:30,DEX:20,VIT:20,INT:50,DEX:35,VIT:35,INT:70,DEX:45,VIT:50,INT:90,DEX:60,VIT:70,INT:99,LUK:30',
    'Priest': 'INT:30,DEX:20,VIT:20,INT:50,DEX:35,VIT:35,INT:70,DEX:45,VIT:50,INT:90,DEX:60,VIT:70,INT:99,LUK:30',
    'Monk': 'STR:30,AGI:30,AGI:55,STR:50,DEX:20,AGI:75,STR:70,VIT:20,AGI:90,STR:85,DEX:35,VIT:40,STR:99,DEX:50,INT:30',
    'Merchant': 'STR:30,AGI:30,STR:50,AGI:50,DEX:25,STR:70,AGI:70,DEX:40,STR:85,AGI:85,LUK:20,STR:99,DEX:55,VIT:40',
    'Blacksmith': 'STR:30,AGI:30,STR:50,AGI:50,DEX:25,STR:70,AGI:70,DEX:40,STR:85,AGI:85,LUK:20,STR:99,DEX:55,VIT:40',
    'Alchemist': 'STR:30,DEX:30,STR:50,AGI:40,DEX:45,STR:70,INT:20,AGI:60,DEX:60,STR:85,VIT:40,AGI:80,STR:99',
    'Thief': 'AGI:30,STR:30,AGI:55,STR:45,DEX:20,AGI:75,STR:65,DEX:35,AGI:90,STR:80,LUK:20,STR:99,DEX:50,VIT:30',
    'Assassin': 'AGI:30,STR:30,AGI:55,STR:45,DEX:20,AGI:75,STR:65,DEX:35,AGI:90,STR:80,LUK:20,STR:99,DEX:50,VIT:30',
    'Rogue': 'STR:30,AGI:30,STR:50,AGI:55,DEX:30,STR:70,AGI:75,DEX:45,STR:85,AGI:90,VIT:30,STR:99,DEX:60',
    'Super Novice': 'STR:30,AGI:30,DEX:20,STR:50,AGI:55,DEX:35,STR:70,AGI:75,VIT:30,DEX:50,STR:85,AGI:90,STR:99,INT:40',
    'Gunslinger': 'DEX:40,AGI:30,DEX:60,AGI:50,DEX:80,AGI:65,LUK:20,DEX:99,AGI:80,VIT:30,LUK:40',
    'Ninja': 'INT:30,DEX:30,INT:55,DEX:50,AGI:20,INT:75,DEX:65,VIT:30,INT:90,DEX:80,INT:99,AGI:40',
    'TaeKwon Kid': 'STR:30,AGI:30,AGI:55,STR:50,DEX:25,AGI:75,STR:70,DEX:40,AGI:90,STR:85,LUK:30,STR:99,DEX:55',
    'Star Gladiator': 'STR:30,AGI:30,AGI:55,STR:50,DEX:25,AGI:75,STR:70,DEX:40,AGI:90,STR:85,LUK:30,STR:99,DEX:55',
    'Soul Linker': 'INT:35,DEX:30,INT:60,DEX:50,VIT:20,INT:80,DEX:65,VIT:35,INT:99,DEX:80,VIT:50',
};

// Party-role casts from db/when/party_roles/population_strategy.yml.
// Targets are player recommendations. IDs and prerequisites use pre-renewal skill_tree.yml.
const roles = {
    Swordman: [
        [6, "Provoke", 5, []],
    ],
    Mage: [
        [14, "Cold Bolt", 5, []],
        [15, "Frost Diver", 5, [[14, 5]]],
        [19, "Fire Bolt", 4, []],
        [17, "Fire Ball", 5, [[19, 4]]],
        [10, "Sight", 1, []],
        [18, "Fire Wall", 10, [[17, 5], [10, 1]]],
        [11, "Napalm Beat", 7, []],
        [13, "Soul Strike", 5, [[11, 4]]],
        [12, "Safety Wall", 7, [[11, 7], [13, 5]]],
    ],
    Archer: [
        [46, "Double Strafe", 10, []],
        [47, "Arrow Shower", 5, [[46, 5]]],
    ],
    Acolyte: [
        [28, "Heal", 10, []],
        [22, "Divine Protection", 5, []],
        [34, "Blessing", 10, [[22, 5]]],
        [29, "Increase AGI", 10, [[28, 3]]],
    ],
    Knight: [
        [5, "Bash", 10, []],
        [7, "Magnum Break", 3, [[5, 5]]],
        [2, "Sword Mastery", 1, []],
        [3, "Two-Handed Sword Mastery", 5, [[2, 1]]],
        [60, "Twohand Quicken", 10, [[3, 1]]],
        [61, "Counter Attack", 5, [[3, 1]]],
        [62, "Bowling Bash", 10, [[5, 10], [7, 3], [3, 5], [60, 10], [61, 5]]],
    ],
    Crusader: [
        [249, "Guard", 5, []],
        [250, "Smite", 3, [[249, 5]]],
        [251, "Shield Boomerang", 3, [[250, 3]]],
        [252, "Shield Reflect", 5, [[251, 3]]],
        [248, "Faith", 10, []],
        [253, "Holy Cross", 6, [[248, 7]]],
        [254, "Grand Cross", 4, [[253, 6], [248, 10]]],
        [255, "Sacrifice", 5, [[252, 5], [254, 4]]],
    ],
    Wizard: [
        [16, "Stone Curse", 1, []],
        [90, "Earth Spike", 3, [[16, 1]]],
        [91, "Heaven's Drive", 1, [[90, 3]]],
        [92, "Quagmire", 5, [[91, 1]]],
        [14, "Cold Bolt", 5, []],
        [15, "Frost Diver", 1, [[14, 5]]],
        [11, "Napalm Beat", 1, []],
        [20, "Lightning Bolt", 1, []],
        [84, "Jupitel Thunder", 10, [[11, 1], [20, 1]]],
        [89, "Storm Gust", 10, [[15, 1], [84, 3]]],
    ],
    Priest: [
        [28, "Heal", 10, []],
        [22, "Divine Protection", 5, []],
        [33, "Angelus", 2, [[22, 3]]],
        [73, "Kyrie Eleison", 10, [[33, 2]]],
        [31, "Aqua Benedicta", 1, []],
        [66, "Impositio Manus", 3, []],
        [68, "Aspersio", 4, [[31, 1], [66, 3]]],
        [70, "Sanctuary", 3, [[28, 1]]],
        [12, "Safety Wall", 7, [[68, 4], [70, 3]]],
        [34, "Blessing", 10, [[22, 5]]],
        [29, "Increase AGI", 10, [[28, 3]]],
        [74, "Magnificat", 5, []],
    ],
    Blacksmith: [
        [110, "Hammer Fall", 5, []],
        [111, "Adrenaline Rush", 5, [[110, 2]]],
        [105, "Hilt Binding", 1, []],
        [107, "Weaponry Research", 2, [[105, 1]]],
        [112, "Weapon Perfection", 5, [[107, 2], [111, 2]]],
        [113, "Power-Thrust", 5, [[111, 3]]],
    ],
    Rogue: [
        [50, "Steal", 1, []],
        [210, "Gank", 4, [[50, 1]]],
        [211, "Mug", 2, [[210, 4]]],
        [218, "Divest Helm", 5, [[211, 2]]],
        [216, "Divest Shield", 5, [[218, 5]]],
        [217, "Divest Armor", 5, [[216, 5]]],
        [215, "Divest Weapon", 5, [[217, 5]]],
    ],
    Hunter: [
        [115, "Skid Trap", 1, []],
        [117, "Ankle Snare", 5, [[115, 1]]],
        [120, "Flasher", 1, [[115, 1]]],
        [119, "Sandman", 5, [[120, 1]]],
        [118, "Shockwave Trap", 1, [[117, 1]]],
        [116, "Land Mine", 1, []],
        [121, "Freezing Trap", 1, [[120, 1]]],
        [122, "Blast Mine", 1, [[116, 1], [119, 1], [121, 1]]],
        [123, "Claymore Trap", 5, [[118, 1], [122, 1]]],
        [126, "Beast Bane", 1, []],
        [127, "Falconry Mastery", 1, [[126, 1]]],
        [129, "Blitz Beat", 5, [[127, 1]]],
    ],
    Ninja: [
        [533, "Spirit of the Blade", 10, []],
        [534, "Crimson Fire Petal", 10, [[533, 1]]],
        [535, "Crimson Fire Formation", 7, [[534, 5]]],
        [536, "Raging Fire Dragon", 5, [[533, 10], [535, 7]]],
        [537, "Spear of Ice", 10, [[533, 1]]],
        [540, "Wind Blade", 5, [[533, 1]]],
    ],
    Gunslinger: [
        [500, "Flip the Coin", 1, []],
        [508, "Cracker", 1, [[500, 1]]],
        [507, "Magical Bullet", 1, [[500, 1]]],
    ],
    Sage: [
        [19, "Fire Bolt", 1, []],
        [274, "Study", 5, []],
        [280, "Endow Blaze", 2, [[19, 1], [274, 5]]],
        [14, "Cold Bolt", 1, []],
        [281, "Endow Tsunami", 2, [[14, 1], [274, 5]]],
        [20, "Lightning Bolt", 1, []],
        [282, "Endow Tornado", 2, [[20, 1], [274, 5]]],
        [16, "Stone Curse", 1, []],
        [283, "Endow Quake", 2, [[16, 1], [274, 5]]],
    ],
};

export function withCompanion(c) {
    const job = c.category === 'Transcendent' ? c.parents.at(-1) : c.name;
    if (!steps[job]) return c;
    const fallback = c.builds[0];
    const statGoals = steps[job].split(',').map(step => {
        const [name,goal] = step.split(':');
        return [name,Number(goal)];
    });
    const plan = (roles[job] || []).map(([id,name,target,needs]) =>
        ({id,name,target,needs,base:0,job:0}));
    // Keep higher ranks and job-specific extensions after the role priorities.
    for (const skill of fallback.plan) {
        if (!plan.some(s => s.id === skill.id && s.target >= skill.target)) plan.push(skill);
    }
    const build = {
        companion:true, title:'Companion Party Overhaul', statGoals, plan,
        stats:statGoals.map(([name,goal]) => name+' '+goal).join(' → '),
        skills:plan.map(s => ({name:s.name+' Lv '+s.target})),
        note:roles[job] ? 'Skill order follows companion party roles, then '+fallback.title+'.'
            : 'Skills follow '+fallback.title+'. This job uses the Class Guide skill plan.',
        sources:[['Companion Party Overhaul 3.17.0','https://github.com/AlwaysGH/companion-party-overhaul/releases/tag/v3.17.0'],...fallback.sources]
    };
    return {...c, builds:[...c.builds,build]};
}

// Estimate completed rounds from live stats, so the guide needs no spending history.
export function afterMilestones(goals, player) {
    const last = new Map(goals);
    const order = [...last.keys()].filter(name => player.stats[name][1] > 0);
    const rounds = name => player.stats[name][0] - last.get(name);
    order.sort((a,b) => rounds(a)-rounds(b));
    const next = order.find(name => player.stats[name][1] <= player.status) || order[0];
    return next && [next,player.stats[next][0]+1];
}
