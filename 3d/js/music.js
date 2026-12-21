// ============================================================
//  MUSIC.JS - an orchestra made out of the browser's own sound chip
//
//   explore: a mysterious, adventurous cave theme (D minor): strings,
//            a harp, a horn melody, soft timpani
//   boss:    KING CROAKUS! fast + heroic (E minor): driving strings,
//            brass stabs, a big horn tune, drums
//   win:     a victory fanfare
//   M = music on/off
// ============================================================

let AC = null, master = null, verb = null, mode = null, timer = null, step = 0, nextT = 0, muted = false;

const N = (name) => {    // 'D4' -> frequency
    const m = /^([A-G])(#|b)?(-?\d)$/.exec(name), base = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
    return 440 * Math.pow(2, (base + (+m[3] + 1) * 12 - 69) / 12);
};

function setup(ac) {
    AC = ac;
    master = AC.createGain(); master.gain.value = 0.5;
    const comp = AC.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4;
    master.connect(comp).connect(AC.destination);
    // a big concert-hall REVERB (made from fading noise)
    verb = AC.createConvolver();
    const len = AC.sampleRate * 2.6, buf = AC.createBuffer(2, len, AC.sampleRate);
    for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    verb.buffer = buf;
    const vg = AC.createGain(); vg.gain.value = 0.32; verb.connect(vg).connect(master);
}

// ---------- the instruments ----------
function out(node, wet = 0.5) { node.connect(master); if (wet) { const g = AC.createGain(); g.gain.value = wet; node.connect(g).connect(verb); } }

function strings(f, t, dur, vol = 0.05, wet = 0.7) {        // a warm string section: 3 detuned saws, soft attack
    const g = AC.createGain(), lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800; lp.Q.value = 0.5;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(0.25, dur * 0.4)); g.gain.setValueAtTime(vol, t + dur * 0.8); g.gain.linearRampToValueAtTime(0, t + dur + 0.3);
    for (const det of [-8, 0, 7]) { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = det; o.connect(lp); o.start(t); o.stop(t + dur + 0.4); }
    lp.connect(g); out(g, wet);
}
function stab(f, t, dur = 0.12, vol = 0.07) {             // short, punchy strings (spiccato)
    const g = AC.createGain(), lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(3200, t); lp.frequency.exponentialRampToValueAtTime(600, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    for (const det of [-6, 6]) { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = det; o.connect(lp); o.start(t); o.stop(t + dur + 0.05); }
    lp.connect(g); out(g, 0.35);
}
function horn(f, t, dur, vol = 0.07) {                     // a French horn / brass: the filter "blooms" open
    const g = AC.createGain(), lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 1.5;
    lp.frequency.setValueAtTime(400, t); lp.frequency.linearRampToValueAtTime(1600, t + 0.12); lp.frequency.linearRampToValueAtTime(1100, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.06); g.gain.setValueAtTime(vol * 0.85, t + dur * 0.85); g.gain.linearRampToValueAtTime(0, t + dur + 0.15);
    const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f;
    const o2 = AC.createOscillator(); o2.type = 'square'; o2.frequency.value = f / 2; const g2 = AC.createGain(); g2.gain.value = 0.25;
    const vib = AC.createOscillator(), vg = AC.createGain(); vib.frequency.value = 5.2; vg.gain.value = 3; vib.connect(vg).connect(o.detune);
    o.connect(lp); o2.connect(g2).connect(lp); lp.connect(g); out(g, 0.6);
    for (const x of [o, o2, vib]) { x.start(t); x.stop(t + dur + 0.2); }
}
function harp(f, t, vol = 0.05) {                          // a plucked harp
    const g = AC.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
    const o = AC.createOscillator(); o.type = 'triangle'; o.frequency.value = f;
    const o2 = AC.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * 2; const g2 = AC.createGain(); g2.gain.value = 0.3;
    o.connect(g); o2.connect(g2).connect(g); out(g, 0.6); o.start(t); o2.start(t); o.stop(t + 1.3); o2.stop(t + 1.3);
}
function bass(f, t, dur, vol = 0.12) {                     // cellos + basses
    const g = AC.createGain(), lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.03); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(lp); lp.connect(g); out(g, 0.2); o.start(t); o.stop(t + dur + 0.05);
}
function timpani(f, t, vol = 0.35) {
    const g = AC.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
    const o = AC.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(f * 1.5, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.08);
    o.connect(g); out(g, 0.4); o.start(t); o.stop(t + 1);
    noise(t, 0.05, vol * 0.3, 800);
}
function noise(t, dur, vol, freq = 2000, type = 'bandpass') {
    const len = Math.ceil(AC.sampleRate * dur), b = AC.createBuffer(1, len, AC.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = AC.createBufferSource(); s.buffer = b; const f = AC.createBiquadFilter(); f.type = type; f.frequency.value = freq;
    const g = AC.createGain(); g.gain.value = vol; s.connect(f).connect(g); out(g, 0.25); s.start(t);
}
const snare = (t, v = 0.18) => { noise(t, 0.16, v, 1800); const g = AC.createGain(); g.gain.setValueAtTime(v * 0.6, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.1); const o = AC.createOscillator(); o.frequency.value = 190; o.connect(g); out(g, 0.2); o.start(t); o.stop(t + 0.12); };
const cymbal = (t, v = 0.06) => noise(t, 1.2, v, 7000, 'highpass');

// ---------- the songs (16th-note steps) ----------
const SONGS = {
    explore: {
        bpm: 96, bars: 8,
        // Dm  Bb  F  C  | Dm  Bb  Gm  A
        chords: [['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3'], ['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['G2', 'Bb2', 'D3'], ['A2', 'C#3', 'E3']],
        // the horn tune (bar, 16th, note, length in 16ths)
        tune: [[0, 0, 'A4', 6], [0, 6, 'D5', 2], [0, 8, 'F5', 8], [1, 0, 'E5', 4], [1, 4, 'D5', 4], [1, 8, 'C5', 8], [2, 0, 'A4', 12], [2, 12, 'C5', 4], [3, 0, 'G4', 16],
               [4, 0, 'A4', 6], [4, 6, 'D5', 2], [4, 8, 'F5', 6], [4, 14, 'G5', 2], [5, 0, 'A5', 8], [5, 8, 'F5', 8], [6, 0, 'G5', 6], [6, 6, 'F5', 2], [6, 8, 'D5', 8], [7, 0, 'E5', 8], [7, 8, 'C#5', 8]],
        play(bar, s, t, sp) {
            const ch = this.chords[bar % 8];
            if (s === 0) { for (const n of ch) strings(N(n.replace(/\d/, (d) => +d + 1)), t, sp * 16, 0.028); bass(N(ch[0].replace(/\d/, (d) => +d - 1)), t, sp * 14, 0.1); timpani(N(ch[0].replace(/\d/, (d) => +d - 1)), t, 0.22); }
            if (s % 2 === 0) { const arp = [0, 1, 2, 1, 0, 1, 2, 1][(s / 2) | 0]; harp(N(ch[arp].replace(/\d/, (d) => +d + 2)), t, 0.035); }
            if (s === 8 && bar % 2 === 1) timpani(N(ch[0].replace(/\d/, (d) => +d - 1)), t, 0.12);
            if (this.loop % 2 === 1) for (const [b, at, n, len] of this.tune) if (b === bar % 8 && at === s) horn(N(n), t, len * sp, 0.05);
        },
    },
    boss: {
        bpm: 152, bars: 8,
        // Em  C  D  B | Em  C  Am  B
        chords: [['E3', 'G3', 'B3'], ['C3', 'E3', 'G3'], ['D3', 'F#3', 'A3'], ['B2', 'D#3', 'F#3'], ['E3', 'G3', 'B3'], ['C3', 'E3', 'G3'], ['A2', 'C3', 'E3'], ['B2', 'D#3', 'F#3']],
        tune: [[0, 0, 'E5', 4], [0, 4, 'B4', 2], [0, 6, 'E5', 2], [0, 8, 'G5', 6], [0, 14, 'F#5', 2], [1, 0, 'E5', 4], [1, 4, 'G5', 4], [1, 8, 'C6', 8],
               [2, 0, 'A5', 4], [2, 4, 'F#5', 4], [2, 8, 'D5', 4], [2, 12, 'F#5', 4], [3, 0, 'B5', 12], [3, 12, 'A5', 4],
               [4, 0, 'G5', 4], [4, 4, 'E5', 2], [4, 6, 'G5', 2], [4, 8, 'B5', 6], [4, 14, 'A5', 2], [5, 0, 'G5', 4], [5, 4, 'E5', 4], [5, 8, 'C6', 8],
               [6, 0, 'C6', 4], [6, 4, 'B5', 4], [6, 8, 'A5', 4], [6, 12, 'E5', 4], [7, 0, 'F#5', 8], [7, 8, 'D#5', 8]],
        play(bar, s, t, sp) {
            const ch = this.chords[bar % 8], root = ch[0];
            // driving strings: 8th notes, accented
            if (s % 2 === 0) { const n = (s % 8 === 6) ? ch[2] : root; stab(N(n.replace(/\d/, (d) => +d + 1)), t, 0.11, s % 4 === 0 ? 0.06 : 0.04); bass(N(root.replace(/\d/, (d) => +d - 1)), t, sp * 1.8, 0.09); }
            if (s === 0) { for (const n of ch) strings(N(n), t, sp * 16, 0.022, 0.5); timpani(N(root.replace(/\d/, (d) => +d - 1)), t, 0.32); if (bar % 4 === 0) cymbal(t, 0.07); }
            if (s === 10 || s === 14) timpani(N(root.replace(/\d/, (d) => +d - 1)), t, 0.18);
            if (s === 4 || s === 12) snare(t, 0.14);
            if (bar % 4 === 3 && s >= 12) snare(t, 0.08 + (s - 12) * 0.03);       // a little drum roll into the next phrase
            if (s % 4 === 2) noise(t, 0.04, 0.03, 9000, 'highpass');              // hi-hat
            // brass stabs on the offbeats
            if (s === 6 || s === 14) for (const n of ch) horn(N(n.replace(/\d/, (d) => +d + 1)), t, sp * 1.5, 0.025);
            if (this.loop > 0) for (const [b, at, n, len] of this.tune) if (b === bar % 8 && at === s) { horn(N(n), t, len * sp, 0.055); horn(N(n) / 2, t, len * sp, 0.03); }
        },
    },
};

function tick() {
    if (!AC || !SONGS[mode] || muted) return;
    const S = SONGS[mode], sp = 60 / S.bpm / 4;
    while (nextT < AC.currentTime + 0.25) {
        const bar = Math.floor(step / 16), s = step % 16;
        S.loop = Math.floor(bar / S.bars);
        try { S.play(bar % S.bars, s, nextT, sp); } catch (_) { }
        step++; nextT += sp;
    }
}

function fanfare() {
    if (!AC || muted) return;
    const t = AC.currentTime + 0.05, b = 0.16;
    [['G4', 0, 1], ['C5', 1, 1], ['E5', 2, 1], ['G5', 3, 3], ['E5', 6, 1], ['G5', 7, 6]].forEach(([n, at, len]) => { horn(N(n), t + at * b, len * b, 0.07); horn(N(n) / 2, t + at * b, len * b, 0.04); });
    for (const n of ['C4', 'E4', 'G4', 'C5']) strings(N(n), t + 7 * b, 2.2, 0.03);
    timpani(N('C2'), t, 0.3); timpani(N('G2'), t + 3 * b, 0.25); timpani(N('C2'), t + 7 * b, 0.35); cymbal(t + 7 * b, 0.1);
}

export const Music = {
    start(ac) { if (!AC) setup(ac); if (!timer) timer = setInterval(tick, 40); },
    play(m) {
        if (!AC || m === mode) return;
        if (m === 'win') { mode = null; fanfare(); return; }
        // a quick fade between songs
        const g = master.gain; g.cancelScheduledValues(AC.currentTime); g.setValueAtTime(g.value, AC.currentTime); g.linearRampToValueAtTime(0.0001, AC.currentTime + 0.25);
        setTimeout(() => { mode = m; step = 0; nextT = AC.currentTime + 0.05; if (!muted) g.linearRampToValueAtTime(0.5, AC.currentTime + 0.4); }, 280);
    },
    toggle() { muted = !muted; if (master) master.gain.setTargetAtTime(muted ? 0 : 0.5, AC.currentTime, 0.05); if (!muted && AC) nextT = AC.currentTime + 0.05; return !muted; },
};

// (for testing: write a whole song into an OfflineAudioContext)
export function renderInto(ac, m, seconds) {
    setup(ac);
    if (m === 'win') { fanfare(); return; }
    const S = SONGS[m], sp = 60 / S.bpm / 4; let st = 0, t = 0.05;
    while (t < seconds) { const bar = Math.floor(st / 16); S.loop = Math.floor(bar / S.bars); S.play(bar % S.bars, st % 16, t, sp); st++; t += sp; }
}
