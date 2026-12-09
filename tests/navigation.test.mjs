import test from 'node:test';
import assert from 'node:assert/strict';
import { openRoute } from '../client/index.js';

// Minimal stand-in for the client document: a #ChatBox host with a shadowRoot
// holding the .input-chatbox and the .chat-function .chatmode send button.
function makeDoc({ npcOpen = false, hasChatBox = true } = {}) {
    const initial = 'some typed text';
    let typedText = null;
    const box = {
        innerHTML: initial,
        blurred: false,
        blur() { this.blurred = true; },
    };
    Object.defineProperty(box, 'textContent', {
        set(v) { typedText = v; this.innerHTML = v; },
        get() { return this.innerHTML; },
    });
    let clicks = 0;
    const button = { click() { clicks += 1; } };
    const root = {
        querySelector(sel) {
            if (sel === '.input-chatbox') return box;
            if (sel === '.chat-function .chatmode') return button;
            return null;
        },
    };
    const doc = {
        getElementById(id) { return hasChatBox && id === 'ChatBox' ? { shadowRoot: root } : null; },
        querySelector(sel) { return npcOpen ? { id: 'NpcMenu' } : null; },
    };
    return { doc, getState: () => ({ typedText, clicks, innerHTML: box.innerHTML, blurred: box.blurred, initial }) };
}

test('openRoute types /navi map x/y and clicks the chat send button', () => {
    const { doc, getState } = makeDoc();
    const ok = openRoute({ map: 'pay_fild08', x: 17, y: 75, name: 'Payon Forest (Spores)' }, doc);
    assert.equal(ok, true);
    const s = getState();
    assert.equal(s.typedText, '/navi pay_fild08 17/75');
    assert.equal(s.clicks, 1);
    assert.equal(s.blurred, true);
});

test('openRoute restores the player\'s prior chat text', () => {
    const { doc, getState } = makeDoc();
    openRoute({ map: 'gl_knt01', x: 104, y: 204 }, doc);
    const s = getState();
    assert.equal(s.innerHTML, s.initial, 'previous chat content is put back');
});

test('openRoute command satisfies the client navi regex', () => {
    const { doc, getState } = makeDoc();
    openRoute({ map: 'lhz_dun03', x: 128, y: 132 }, doc);
    const body = getState().typedText.replace(/^\/?navi\s*/i, '').trim();
    const m = body.match(/^(\S+)\s+(\d+)\s*(?:\/|,|\s)\s*(\d+)$/);
    assert.ok(m, 'matches the client /navi regex');
    assert.equal(m[1], 'lhz_dun03');
    assert.equal(Number(m[2]), 128);
    assert.equal(Number(m[3]), 132);
});

test('openRoute refuses while an NPC dialog is open', () => {
    const { doc, getState } = makeDoc({ npcOpen: true });
    assert.equal(openRoute({ map: 'x', x: 1, y: 2 }, doc), false);
    assert.equal(getState().clicks, 0);
    assert.equal(getState().typedText, null);
});

test('openRoute refuses when the ChatBox is not present', () => {
    const { doc, getState } = makeDoc({ hasChatBox: false });
    assert.equal(openRoute({ map: 'x', x: 1, y: 2 }, doc), false);
    assert.equal(getState().clicks, 0);
});