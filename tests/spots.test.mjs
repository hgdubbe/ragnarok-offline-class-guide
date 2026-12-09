import test from 'node:test';
import assert from 'node:assert/strict';
import { SPOTS, spotsForLevel, routeOf } from '../client/spots.js';

test('dataset holds 22 pre-renewal spots', () => {
    assert.equal(SPOTS.length, 22);
});

test('every spot has a valid map, band, mobs and target', () => {
    for (const s of SPOTS) {
        assert.match(s.map, /^[a-z0-9_]+$/, `map id ${s.map}`);
        assert.ok(Array.isArray(s.band) && s.band.length === 2, `band shape ${s.map}`);
        assert.ok(s.band[0] >= 1 && s.band[1] <= 99 && s.band[0] <= s.band[1], `band range ${s.map}`);
        assert.ok(s.mobs.length >= 1, `has mobs ${s.map}`);
        for (const m of s.mobs) {
            assert.equal(typeof m.name, 'string');
            assert.ok(Number.isInteger(m.level) && m.level >= 1, `mob level ${s.map}/${m.name}`);
        }
        assert.ok(Number.isInteger(s.target.x) && s.target.x >= 0, `target x ${s.map}`);
        assert.ok(Number.isInteger(s.target.y) && s.target.y >= 0, `target y ${s.map}`);
    }
});

test('spots cover outdoor fields and dungeons', () => {
    const kinds = new Set(SPOTS.map((s) => s.kind));
    assert.ok(kinds.has('field'), 'has outdoor fields');
    assert.ok(kinds.has('dungeon'), 'has dungeons');
    const fields = SPOTS.filter((s) => s.kind === 'field').length;
    const dungeons = SPOTS.filter((s) => s.kind === 'dungeon').length;
    assert.ok(fields >= 5 && dungeons >= 10, `field/dungeon split (${fields}/${dungeons})`);
});

test('map ids are unique', () => {
    const maps = SPOTS.map((s) => s.map);
    assert.equal(new Set(maps).size, maps.length);
});

test('spotsForLevel returns only in-band spots', () => {
    for (const level of [1, 10, 20, 35, 50, 60, 80, 90, 99]) {
        const got = spotsForLevel(level);
        assert.ok(got.length >= 1, `level ${level} has spots`);
        assert.ok(got.every((s) => s.band[0] <= level && level <= s.band[1]), `level ${level} in-band`);
    }
});

test('spotsForLevel rejects invalid levels', () => {
    assert.deepEqual(spotsForLevel(null), []);
    assert.deepEqual(spotsForLevel(0), []);
    assert.deepEqual(spotsForLevel(-5), []);
    assert.deepEqual(spotsForLevel(undefined), []);
    assert.deepEqual(spotsForLevel('25'), []);
});

test('levels above the guide fall back to endgame spots', () => {
    const endgame = spotsForLevel(120);
    assert.ok(endgame.length >= 1);
    assert.ok(endgame.every((s) => s.band[1] === 99));
});

test('routeOf yields a route the client /navi command accepts', () => {
    for (const s of SPOTS) {
        const r = routeOf(s);
        assert.equal(r.map, s.map);
        assert.equal(r.x, s.target.x);
        assert.equal(r.y, s.target.y);
        const cmd = `/navi ${r.map} ${r.x}/${r.y}`;
        const m = cmd.replace(/^\/?navi\s*/i, '').trim().match(/^(\S+)\s+(\d+)\s*(?:\/|,|\s)\s*(\d+)$/);
        assert.ok(m, `navi regex for ${s.map}`);
        assert.equal(m[1], r.map);
        assert.equal(Number(m[2]), r.x);
        assert.equal(Number(m[3]), r.y);
    }
});