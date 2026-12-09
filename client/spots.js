// Pre-renewal leveling spots for the Class Guide.
//
// Guide source: ragnarokclassic.com "1-99 RO Classic Leveling Atlas"
// (Classic 99/50 and 99/70), a pre-renewal fan guide. Every map, mob and
// coordinate below was cross-checked against the local rAthena pre-renewal data:
//   mob levels   reference/rathena/db/pre-re/mob_db.yml
//   spawn cells  reference/rathena/npc/pre-re/mobs/**
//   warp cells   reference/rathena/npc/pre-re/warps/** and npc/warps/**
// target is a server warp entrance (town-connected where possible) or the fixed
// spawn cell of a key mob, so Navigation can path to a real, walkable cell.
// band is the guide's recommended base-level range for the spot.

export const SPOTS = [
  { map: "prt_fild08", name: "Prontera South Field", kind: "field", band: [1, 15],
    mobs: [{ name: "Poring", level: 1 }, { name: "Lunatic", level: 3 }, { name: "Fabre", level: 2 }],
    target: { x: 367, y: 212 } },
  { map: "pay_fild08", name: "Payon Forest (Spores)", kind: "field", band: [1, 15],
    mobs: [{ name: "Spore", level: 16 }, { name: "Boa", level: 15 }, { name: "Willow", level: 4 }],
    target: { x: 17, y: 75 } },
  { map: "pay_dun00", name: "Payon Cave F1", kind: "dungeon", band: [15, 35],
    mobs: [{ name: "Zombie", level: 15 }, { name: "Skeleton", level: 10 }, { name: "Familiar", level: 8 }],
    target: { x: 21, y: 183 } },
  { map: "iz_dun00", name: "Byalan Island F1", kind: "dungeon", band: [15, 35],
    mobs: [{ name: "Vadon", level: 19 }, { name: "Hydra", level: 14 }, { name: "Marina", level: 21 }, { name: "Kukre", level: 11 }],
    target: { x: 168, y: 168 } },
  { map: "gef_fild10", name: "Orc Village", kind: "field", band: [15, 35],
    mobs: [{ name: "Orc Warrior", level: 24 }, { name: "Orc Lady", level: 31 }, { name: "Orc Baby", level: 21 }],
    target: { x: 367, y: 56 } },
  { map: "moc_fild17", name: "Sograt Desert (Hodes)", kind: "field", band: [35, 55],
    mobs: [{ name: "Hode", level: 26 }, { name: "Sandman", level: 34 }, { name: "Frilldora", level: 30 }],
    target: { x: 218, y: 366 } },
  { map: "orcsdun01", name: "Orc Dungeon F1", kind: "dungeon", band: [35, 55],
    mobs: [{ name: "Orc Zombie", level: 24 }, { name: "Orc Skeleton", level: 28 }, { name: "Zenorc", level: 31 }],
    target: { x: 32, y: 170 } },
  { map: "ein_fild04", name: "Einbroch Field (Geographers)", kind: "field", band: [35, 55],
    mobs: [{ name: "Geographer", level: 56 }],
    target: { x: 162, y: 180 } },
  { map: "c_tower3", name: "Clock Tower F3 (Alarms)", kind: "dungeon", band: [55, 75],
    mobs: [{ name: "Alarm", level: 58 }, { name: "Rideword", level: 59 }, { name: "Mimic", level: 51 }],
    target: { x: 81, y: 115 } },
  { map: "gl_sew02", name: "Glast Heim Culvert (Stings)", kind: "dungeon", band: [55, 75],
    mobs: [{ name: "Sting", level: 61 }, { name: "Gargoyle", level: 48 }, { name: "Cramp", level: 56 }],
    target: { x: 29, y: 270 } },
  { map: "yuno_fild06", name: "El Mes Plateau (Sleepers)", kind: "field", band: [55, 75],
    mobs: [{ name: "Sleeper", level: 67 }, { name: "Goat", level: 69 }],
    target: { x: 42, y: 319 } },
  { map: "in_sphinx4", name: "Sphinx F4 (Anubis)", kind: "dungeon", band: [75, 88],
    mobs: [{ name: "Anubis", level: 75 }, { name: "Pasana", level: 61 }, { name: "Minorous", level: 52 }],
    target: { x: 10, y: 222 } },
  { map: "gl_chyard", name: "Glast Heim Churchyard", kind: "dungeon", band: [75, 88],
    mobs: [{ name: "Evil Druid", level: 58 }, { name: "Wraith", level: 53 }, { name: "Mimic", level: 51 }, { name: "Dark Priest", level: 79 }],
    target: { x: 147, y: 284 } },
  { map: "ra_fild12", name: "Ida Plain (Roweens)", kind: "field", band: [75, 88],
    mobs: [{ name: "Roween", level: 31 }, { name: "Anolian", level: 61 }],
    target: { x: 40, y: 226 } },
  { map: "gl_knt01", name: "Glast Heim Chivalry", kind: "dungeon", band: [85, 99],
    mobs: [{ name: "Raydric", level: 52 }, { name: "Abysmal Knight", level: 79 }, { name: "Khalitzburg", level: 63 }],
    target: { x: 104, y: 204 } },
  { map: "tur_dun04", name: "Turtle Island Dungeon", kind: "dungeon", band: [85, 99],
    mobs: [{ name: "Assaulter", level: 71 }, { name: "Freezer", level: 72 }, { name: "Heater", level: 68 }, { name: "Permeter", level: 63 }],
    target: { x: 60, y: 56 } },
  { map: "niflheim", name: "Niflheim", kind: "field", band: [85, 99],
    mobs: [{ name: "Dullahan", level: 62 }, { name: "Loli Ruri", level: 71 }, { name: "Gibbet", level: 58 }, { name: "Disguise", level: 55 }],
    target: { x: 20, y: 153 } },
  { map: "alde_dun04", name: "Clock Tower B4", kind: "dungeon", band: [85, 99],
    mobs: [{ name: "High Orc", level: 52 }, { name: "Bathory", level: 44 }, { name: "Joker", level: 57 }],
    target: { x: 80, y: 273 } },
  { map: "abbey02", name: "Cursed Abbey F2 (Nameless)", kind: "dungeon", band: [88, 99],
    mobs: [{ name: "Necromancer", level: 88 }, { name: "Banshee", level: 81 }, { name: "Ragged Zombie", level: 75 }],
    target: { x: 93, y: 65 } },
  { map: "lhz_dun03", name: "Bio Labs F3", kind: "dungeon", band: [88, 99],
    mobs: [{ name: "Kathryne", level: 92 }, { name: "Cecil", level: 82 }, { name: "Seyren", level: 91 }, { name: "Howard", level: 83 }],
    target: { x: 128, y: 132 } },
  { map: "thor_v01", name: "Thor Volcano F1", kind: "dungeon", band: [88, 99],
    mobs: [{ name: "Kasa", level: 85 }, { name: "Salamander", level: 91 }, { name: "Bow Guardian", level: 80 }],
    target: { x: 72, y: 145 } },
  { map: "mag_dun02", name: "Magma Dungeon F2", kind: "dungeon", band: [88, 99],
    mobs: [{ name: "Deleter", level: 66 }, { name: "Nightmare Terror", level: 78 }, { name: "Blazer", level: 43 }],
    target: { x: 80, y: 105 } },
];

export function spotsForLevel(level) {
    if (!Number.isInteger(level) || level < 1) return [];
    const inBand = SPOTS.filter((s) => s.band[0] <= level && level <= s.band[1]);
    if (inBand.length) return inBand;
    if (level > 99) return SPOTS.filter((s) => s.band[1] === 99);
    return [];
}

export function routeOf(spot) {
    return { map: spot.map, x: spot.target.x, y: spot.target.y, name: spot.name };
}
