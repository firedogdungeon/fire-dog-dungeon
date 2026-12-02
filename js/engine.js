// ============================================================
//  ENGINE.JS - the toolbox every game needs
//  Reading the keyboard, math helpers, drawing helpers,
//  sparkles & smoke, and beep-boop sound effects.
// ============================================================

const VIEW_W = 960;   // how wide the game screen is (in pixels)
const VIEW_H = 640;   // how tall it is

// ---------- KEYBOARD ----------
// Input.down('a') -> true the whole time the key is held down
// Input.hit('a')  -> true only at the moment it's first pressed
const Input = {
    keys: {},
    pressed: {},
    typed: [],      // letters typed this frame (for typing your name)
    init() {
        window.addEventListener('keydown', (e) => {
            const k = e.key.toLowerCase();
            if (!this.keys[k]) this.pressed[k] = true;
            if (e.key.length === 1) this.typed.push(e.key);
            this.keys[k] = true;
            Sound.init(); // browsers only allow sound after you press a key
            if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'tab', 'backspace'].includes(k)) e.preventDefault();
        });
        window.addEventListener('keyup', (e) => { this.keys[e.key.toLowerCase()] = false; });
        window.addEventListener('blur', () => { this.keys = {}; });
    },
    down(...names) { return names.some((n) => this.keys[n]); },
    hit(...names) { return names.some((n) => this.pressed[n]); },
    endFrame() { this.pressed = {}; this.typed = []; },
};

// ---------- MATH HELPERS ----------
function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
function angleTo(a, b) { return Math.atan2(b.y - a.y, b.x - a.x); }
function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function rand(lo, hi) { return lo + Math.random() * (hi - lo); }
function randInt(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
// How far apart two directions are (always between -PI and PI)
function angleDiff(a, b) {
    let d = b - a;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
}
// Shortest distance from point p to the line from a to b
function distToSegment(p, a, b) {
    const dx = b.x - a.x, dy = b.y - a.y;
    const len2 = dx * dx + dy * dy;
    let t = len2 ? ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2 : 0;
    t = clamp(t, 0, 1);
    return Math.hypot(p.x - (a.x + dx * t), p.y - (a.y + dy * t));
}

// Makes a color lighter (+) or darker (-). shadeColor('#ff0000', -40) = darker red
function shadeColor(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const r = clamp((n >> 16) + amt, 0, 255), g = clamp(((n >> 8) & 255) + amt, 0, 255), b = clamp((n & 255) + amt, 0, 255);
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

// ---------- DRAWING HELPERS ----------
function circle(ctx, x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function ellipse(ctx, x, y, rx, ry, color) {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, Math.PI * 2); ctx.fill();
}
function rrect(ctx, x, y, w, h, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath(); ctx.fill();
}
function drawHeart(ctx, x, y, s, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y + s);
    ctx.bezierCurveTo(x - s * 1.3, y + s * 0.1, x - s * 0.9, y - s * 0.95, x, y - s * 0.35);
    ctx.bezierCurveTo(x + s * 0.9, y - s * 0.95, x + s * 1.3, y + s * 0.1, x, y + s);
    ctx.fill();
}
function outlinedText(ctx, text, x, y, size, color, align = 'center') {
    ctx.font = `bold ${size}px "Trebuchet MS", Verdana, sans-serif`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.lineWidth = Math.max(3, size / 5);
    ctx.strokeStyle = 'rgba(0,0,0,0.85)';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
}

// Chops a long sentence into lines that fit inside a box
function wrapText(ctx, text, maxWidth, size) {
    ctx.font = `bold ${size}px "Trebuchet MS", Verdana, sans-serif`;
    const lines = [];
    for (const para of String(text).split('\n')) {
        let line = '';
        for (const word of para.split(' ')) {
            const test = line ? line + ' ' + word : word;
            if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = word; }
            else line = test;
        }
        lines.push(line);
    }
    return lines;
}

// ---------- PARTICLES (sparkles, smoke, fire) ----------
// A particle is a tiny dot that flies, fades and disappears.
// Lots of them together make fire, smoke and sparkles!
const Particles = {
    list: [],
    add(p) {
        if (this.list.length > 1500) return; // don't let the computer get too busy
        this.list.push({ vx: 0, vy: 0, life: 0.5, size: 4, color: '#fff', gravity: 0, drag: 0,
                         shrink: true, glow: false, ...p, age: 0 });
    },
    update(dt) {
        for (const p of this.list) {
            p.age += dt;
            p.vy += p.gravity * dt;
            const f = Math.exp(-p.drag * dt);
            p.vx *= f; p.vy *= f;
            p.x += p.vx * dt; p.y += p.vy * dt;
        }
        this.list = this.list.filter((p) => p.age < p.life);
    },
    draw(ctx) {
        for (const p of this.list) {
            const t = 1 - p.age / p.life;
            const size = p.shrink ? p.size * t : p.size;
            if (size <= 0.2) continue;
            ctx.globalAlpha = Math.min(1, t * 1.6);
            ctx.globalCompositeOperation = p.glow ? 'lighter' : 'source-over';
            circle(ctx, p.x, p.y, size, p.color);
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
    },
};

// THE NO-GORE RULE: when anything is defeated it goes POOF
// into a puff of smoke and a burst of colorful sparkles.
function poof(x, y, size = 1, colors = ['#fff6a3', '#9be7ff', '#ffb3f0', '#b6ff9e']) {
    for (let i = 0; i < 14 * size; i++) {
        const a = rand(0, Math.PI * 2), s = rand(30, 110) * size;
        Particles.add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 20, life: rand(0.5, 0.9),
                        size: rand(8, 15) * Math.min(size, 2), color: pick(['#d9d4e3', '#bdb6c9', '#ece8f2']), drag: 3 });
    }
    for (let i = 0; i < 16 * size; i++) {
        const a = rand(0, Math.PI * 2), s = rand(120, 300) * Math.min(size, 2);
        Particles.add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand(0.4, 0.8),
                        size: rand(2, 4), color: pick(colors), drag: 2.5, glow: true });
    }
}
function sparkleBurst(x, y, color, n = 8) {
    for (let i = 0; i < n; i++) {
        const a = rand(0, Math.PI * 2), s = rand(80, 200);
        Particles.add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand(0.2, 0.4),
                        size: rand(2, 3.5), color, drag: 4, glow: true });
    }
}
function flame(x, y, angle, speed, size = 1) {
    const a = angle + rand(-0.28, 0.28);
    const s = speed * rand(0.75, 1.15);
    Particles.add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand(0.25, 0.4),
                    size: rand(5, 9) * size, color: pick(['#ffe066', '#ff9f1c', '#ff5e3a', '#ffb347']),
                    drag: 1.5, glow: true });
}
function dust(x, y, n = 6) {
    for (let i = 0; i < n; i++) {
        const a = rand(0, Math.PI * 2), s = rand(40, 140);
        Particles.add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s * 0.5, life: rand(0.3, 0.6),
                        size: rand(4, 8), color: pick(['#6d6273', '#857a8b']), drag: 4 });
    }
}

// ---------- FLOATING WORDS ("OUCH!", "+1", "POOF!") ----------
const FloatText = {
    list: [],
    add(x, y, text, color = '#fff', size = 18) {
        this.list.push({ x, y, text, color, size, age: 0, life: 1.1 });
    },
    update(dt) {
        for (const t of this.list) { t.age += dt; t.y -= 35 * dt; }
        this.list = this.list.filter((t) => t.age < t.life);
    },
    draw(ctx) {
        for (const t of this.list) {
            ctx.globalAlpha = Math.min(1, (1 - t.age / t.life) * 2);
            outlinedText(ctx, t.text, t.x, t.y, t.size, t.color);
        }
        ctx.globalAlpha = 1;
    },
};

// ---------- MUSIC ----------
// A tiny chiptune player. It plays boss music during boss fights,
// and creepy music in the spooky cave. (0 = a quiet beat)
const MUSIC_TRACKS = {
    boss: {
        step: 0.15, vol: 0.035,
        bass: [110, 0, 110, 165, 110, 0, 131, 0, 98, 0, 98, 147, 98, 0, 117, 0, 87, 0, 87, 131, 87, 0, 104, 0, 82, 0, 82, 123, 82, 98, 104, 123],
        lead: [440, 0, 523, 0, 659, 0, 587, 523, 494, 0, 587, 0, 784, 0, 659, 0, 698, 0, 659, 587, 523, 0, 587, 659, 659, 0, 622, 0, 659, 0, 0, 0],
    },
    spooky: {
        step: 0.42, vol: 0.022,
        bass: [55, 0, 0, 0, 58, 0, 0, 0, 52, 0, 0, 0, 55, 0, 49, 0],
        lead: [0, 330, 0, 311, 0, 0, 294, 0, 0, 311, 0, 0, 262, 0, 0, 247],
    },
    // the open world: a slow, wandering adventure tune
    wander: {
        step: 0.32, vol: 0.016,
        bass: [98, 0, 0, 0, 131, 0, 0, 0, 110, 0, 0, 0, 87, 0, 98, 0],
        lead: [392, 0, 440, 0, 494, 0, 587, 0, 523, 0, 494, 0, 440, 0, 0, 0, 392, 0, 330, 0, 349, 0, 392, 0, 440, 0, 392, 0, 330, 0, 0, 0],
    },
    // the mountain: high and airy
    mountain: {
        step: 0.3, vol: 0.015,
        bass: [131, 0, 0, 0, 175, 0, 0, 0, 147, 0, 0, 0, 196, 0, 175, 0],
        lead: [784, 0, 659, 0, 523, 0, 659, 0, 698, 0, 0, 0, 587, 0, 0, 0, 784, 0, 880, 0, 784, 0, 659, 0, 587, 0, 523, 0, 0, 0, 0, 0],
    },
    // the FIRE-SKI RUN: go go go!
    ski: {
        step: 0.12, vol: 0.03,
        bass: [131, 0, 131, 196, 131, 0, 175, 0, 147, 0, 147, 220, 147, 0, 196, 0],
        lead: [523, 659, 784, 659, 880, 0, 784, 0, 698, 587, 698, 880, 784, 0, 659, 0, 523, 659, 784, 1047, 988, 0, 880, 0, 784, 698, 659, 587, 523, 0, 0, 0],
    },
    // Clockville: a little music-box waltz (ONE two three, ONE two three)
    clock: {
        step: 0.22, vol: 0.016,
        bass: [131, 0, 0, 196, 0, 0, 147, 0, 0, 220, 0, 0, 165, 0, 0, 196, 0, 0, 131, 0, 0, 196, 0, 0],
        lead: [659, 784, 880, 784, 0, 659, 587, 659, 698, 659, 0, 587, 523, 587, 659, 0, 784, 0, 659, 0, 587, 523, 0, 0],
    },
    // a SAD song (MEGA-COP's goodbye): slow, soft, minor
    sad: {
        step: 0.55, vol: 0.016,
        bass: [110, 0, 0, 0, 87, 0, 0, 0, 131, 0, 0, 0, 98, 0, 0, 0],
        lead: [440, 0, 392, 0, 349, 0, 330, 0, 349, 0, 0, 0, 262, 0, 0, 0, 294, 0, 330, 0, 349, 0, 330, 0, 294, 0, 0, 0, 0, 0, 0, 0],
    },
    // FAREWELL (Sparky stays behind): the saddest song in the game. Slow, soft, round notes that
    // overlap like a lullaby... and a melody that keeps falling, a little lower every time.
    farewell: {
        step: 0.62, vol: 0.02, hold: 1.7, leadType: 'triangle', bassType: 'sine',
        bass: [110, 0, 0, 0, 87, 0, 0, 0, 131, 0, 0, 0, 82, 0, 0, 0],
        lead: [659, 0, 587, 523, 0, 0, 494, 0, 523, 440, 0, 0, 0, 0, 0, 0,
               523, 0, 494, 440, 0, 0, 392, 0, 440, 349, 0, 0, 0, 0, 0, 0,
               440, 0, 392, 349, 0, 0, 330, 0, 0, 0, 294, 0, 330, 0, 0, 0,
               262, 0, 0, 0, 247, 0, 0, 0, 220, 0, 0, 0, 0, 0, 0, 0],
    },
    // Hush City: tiptoe music (very quiet)
    hush: {
        step: 0.28, vol: 0.011,
        bass: [73, 0, 0, 0, 0, 0, 82, 0, 69, 0, 0, 0, 0, 0, 65, 0],
        lead: [0, 0, 294, 0, 0, 349, 0, 0, 330, 0, 0, 0, 262, 0, 0, 0, 0, 0, 294, 0, 0, 311, 0, 0, 294, 0, 0, 0, 0, 0, 0, 0],
    },
    // Harbor Town: a bouncy sea shanty
    harbor: {
        step: 0.2, vol: 0.016,
        bass: [110, 0, 0, 165, 0, 0, 147, 0, 0, 110, 0, 0, 131, 0, 0, 196, 0, 0, 165, 0, 0, 110, 0, 0],
        lead: [440, 0, 523, 587, 0, 523, 440, 0, 392, 440, 0, 0, 523, 0, 587, 659, 0, 587, 523, 0, 440, 440, 0, 0],
    },
    // the reef: slow, floaty, dreamy
    reef: {
        step: 0.36, vol: 0.014,
        bass: [98, 0, 0, 0, 0, 0, 110, 0, 0, 0, 0, 0, 87, 0, 0, 0, 0, 0, 98, 0, 0, 0, 0, 0],
        lead: [587, 0, 784, 0, 880, 0, 0, 0, 784, 0, 659, 0, 587, 0, 0, 0, 523, 0, 587, 0, 0, 0, 0, 0],
    },
    // the Resort: breezy, steel-drum-ish
    resort: {
        step: 0.17, vol: 0.016,
        bass: [131, 0, 196, 0, 175, 0, 196, 0, 147, 0, 220, 0, 196, 0, 220, 0],
        lead: [659, 784, 0, 659, 880, 0, 784, 0, 698, 880, 0, 698, 784, 0, 659, 0, 659, 784, 0, 880, 1047, 0, 880, 0, 784, 0, 698, 0, 659, 0, 0, 0],
    },
    // a warm little tune for the inn
    cozy: {
        step: 0.26, vol: 0.015,
        bass: [131, 0, 196, 0, 147, 0, 220, 0, 165, 0, 247, 0, 147, 0, 196, 0],
        lead: [523, 659, 784, 0, 587, 698, 880, 0, 659, 784, 988, 0, 587, 0, 523, 0],
    },
};
const Music = {
    track: null, i: 0, nextT: 0,
    update(want) {
        const c = Sound.ctx;
        if (!c || Sound.muted || !SETTINGS.music) want = null;
        if (want !== this.track) { this.track = want; this.i = 0; if (c) this.nextT = c.currentTime + 0.05; }
        if (!want) return;
        if (!Sound.healthy()) return;                            // the sound is broken: Sound fixes it
        // fell behind (the game hiccuped)? Skip ahead instead of playing a pile of old notes at once
        if (this.nextT < c.currentTime - 0.2) this.nextT = c.currentTime + 0.05;
        const T = MUSIC_TRACKS[want];
        while (this.nextT < c.currentTime + 0.3) {
            const delay = Math.max(0, this.nextT - c.currentTime);
            const b = T.bass[this.i % T.bass.length], l = T.lead[this.i % T.lead.length];
            if (b) Sound.tone(b, T.step * (T.hold || 0.9), { type: T.bassType || 'triangle', vol: T.vol * 2.2, delay });
            if (l) Sound.tone(l, T.step * (T.hold || 0.8), { type: T.leadType || 'square', vol: T.vol, delay });
            this.nextT += T.step; this.i++;
        }
    },
};

// ---------- SOUND EFFECTS ----------
// No sound files needed! The computer makes the beeps and
// whooshes itself, like an old video game console.
const Sound = {
    ctx: null,
    muted: false,
    init() {
        if (this.ctx) { if (this.ctx.state !== 'running' && this.ctx.state !== 'closed') this.ctx.resume(); return; }   // any key wakes the sound back up
        try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { this.ctx = null; }
    },
    // Sometimes the browser cuts off a game's sound (like when Windows switches speakers or headphones).
    // First we try to wake it up. If it won't wake up, we throw it away, and the next key you press builds a new one.
    badSince: 0,
    healthy() {
        const c = this.ctx;
        if (!c) return false;
        if (c.state === 'running') { this.badSince = 0; return true; }
        const now = performance.now();
        if (!this.badSince) this.badSince = now;
        if (c.state !== 'closed') { try { c.resume(); } catch (e) { /* oh well */ } }
        if (now - this.badSince > 1500 || c.state === 'closed') {
            try { if (c.state !== 'closed') c.close(); } catch (e) { /* already gone */ }
            this.ctx = null; this.badSince = 0;
        }
        return false;
    },
    tone(freq, dur, opts = {}) {
        if (!this.ctx || this.muted) return;
        const c = this.ctx, t = c.currentTime + (opts.delay || 0);
        const o = c.createOscillator(), g = c.createGain();
        o.type = opts.type || 'square';
        o.frequency.setValueAtTime(freq, t);
        if (opts.slide) o.frequency.exponentialRampToValueAtTime(opts.slide, t + dur);
        g.gain.setValueAtTime(opts.vol || 0.12, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        o.connect(g); g.connect(c.destination);
        o.start(t); o.stop(t + dur + 0.02);
    },
    noise(dur, opts = {}) {
        if (!this.ctx || this.muted) return;
        const c = this.ctx, t = c.currentTime + (opts.delay || 0);
        const len = Math.floor(c.sampleRate * dur);
        const buf = c.createBuffer(1, len, c.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        const src = c.createBufferSource(); src.buffer = buf;
        const filt = c.createBiquadFilter(); filt.type = 'bandpass';
        filt.frequency.value = opts.freq || 1000; filt.Q.value = 0.8;
        const g = c.createGain();
        g.gain.setValueAtTime(opts.vol || 0.2, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        src.connect(filt); filt.connect(g); g.connect(c.destination);
        src.start(t); src.stop(t + dur);
    },
    play(name) {
        switch (name) {
            case 'swing':   this.noise(0.1, { freq: 2800, vol: 0.1 }); break;
            case 'hit':     this.tone(260, 0.08, { vol: 0.1, slide: 120 }); break;
            case 'poof':    this.noise(0.25, { freq: 700, vol: 0.18 });
                            this.tone(660, 0.15, { type: 'triangle', vol: 0.1, slide: 1400, delay: 0.04 }); break;
            case 'fire':    this.noise(0.45, { freq: 450, vol: 0.14 }); break;
            case 'bigfire': this.noise(0.9, { freq: 320, vol: 0.25 });
                            this.tone(140, 0.6, { type: 'sawtooth', vol: 0.04, slide: 70 }); break;
            case 'hurt':    this.tone(320, 0.22, { type: 'sawtooth', vol: 0.12, slide: 110 }); break;
            case 'coin':    this.tone(988, 0.07, { vol: 0.06 });
                            this.tone(1319, 0.14, { vol: 0.06, delay: 0.07 }); break;
            case 'heart':   this.tone(523, 0.1, { type: 'triangle', vol: 0.12 });
                            this.tone(784, 0.2, { type: 'triangle', vol: 0.12, delay: 0.1 }); break;
            case 'ready':   [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.12, { type: 'triangle', vol: 0.12, delay: i * 0.07 })); break;
            case 'special': this.tone(180, 0.55, { type: 'sawtooth', vol: 0.1, slide: 1000 });
                            this.noise(0.5, { freq: 1600, vol: 0.2 }); break;
            case 'thud':    this.tone(95, 0.4, { type: 'sine', vol: 0.45, slide: 38 });
                            this.noise(0.3, { freq: 220, vol: 0.3 }); break;
            case 'jump':    this.tone(150, 0.3, { type: 'triangle', vol: 0.15, slide: 420 }); break;
            case 'croak':   this.tone(150, 0.22, { type: 'sawtooth', vol: 0.14, slide: 95 });
                            this.tone(125, 0.32, { type: 'sawtooth', vol: 0.14, slide: 70, delay: 0.26 }); break;
            case 'tongue':  this.tone(380, 0.15, { type: 'triangle', vol: 0.12, slide: 1300 }); break;
            case 'bonk':    this.tone(200, 0.15, { type: 'square', vol: 0.1, slide: 90 });
                            this.noise(0.15, { freq: 400, vol: 0.2 }); break;
            case 'grumble': this.tone(80, 0.5, { type: 'sawtooth', vol: 0.08, slide: 60 }); break;
            case 'gate':    [392, 494, 587, 784].forEach((f, i) => this.tone(f, 0.2, { type: 'square', vol: 0.07, delay: i * 0.12 })); break;
            case 'win':     [523, 523, 523, 659, 784, 659, 784, 1047].forEach((f, i) =>
                                this.tone(f, 0.22, { type: 'square', vol: 0.07, delay: i * 0.13 })); break;
            // ---- surface world sounds ----
            case 'pew':     this.tone(1300, 0.07, { vol: 0.04, slide: 600 }); break;
            case 'badpew':  this.tone(620, 0.14, { type: 'sawtooth', vol: 0.06, slide: 220 }); break;
            case 'orb':     this.tone(330, 0.35, { type: 'sine', vol: 0.12, slide: 160 }); break;
            case 'zap':     this.tone(200, 0.6, { type: 'sawtooth', vol: 0.07, slide: 700 }); break;
            case 'freed':   [660, 880, 1320].forEach((f, i) => this.tone(f, 0.14, { type: 'triangle', vol: 0.12, delay: i * 0.08 })); break;
            case 'buy':     [784, 988, 1319, 1568].forEach((f, i) => this.tone(f, 0.1, { vol: 0.06, delay: i * 0.06 })); break;
            case 'nope':    this.tone(160, 0.12, { vol: 0.08 }); this.tone(130, 0.18, { vol: 0.08, delay: 0.13 }); break;
            case 'blip':    this.tone(rand(520, 620), 0.03, { vol: 0.025 }); break;
            case 'select':  this.tone(880, 0.05, { type: 'triangle', vol: 0.09 }); break;
            case 'whoosh':  this.noise(0.7, { freq: 500, vol: 0.16 }); break;
            case 'crash':   this.noise(0.45, { freq: 260, vol: 0.3 }); this.tone(90, 0.3, { type: 'sine', vol: 0.3, slide: 40 }); break;
            case 'rang':    this.tone(500, 0.25, { type: 'triangle', vol: 0.07, slide: 900 }); break;
            case 'squeak':  this.tone(1800, 0.06, { type: 'sine', vol: 0.05, slide: 2500 }); break;
            case 'caw':     this.tone(520, 0.2, { type: 'sawtooth', vol: 0.07, slide: 300 }); break;
            case 'heavy':   this.noise(0.25, { freq: 900, vol: 0.16 }); break;
            case 'yoink':   this.tone(700, 0.1, { type: 'triangle', vol: 0.08, slide: 1400 }); break;
            // ---- Police HQ sounds ----
            case 'clank':   this.noise(0.2, { freq: 2500, vol: 0.12 }); this.tone(180, 0.15, { type: 'square', vol: 0.06, slide: 80 }); break;
            case 'clang':   this.tone(1400, 0.25, { type: 'triangle', vol: 0.1, slide: 1300 }); this.tone(2100, 0.2, { type: 'sine', vol: 0.05 }); break;
            case 'charge':  this.tone(220, 0.8, { type: 'sawtooth', vol: 0.05, slide: 900 }); break;
            case 'laser':   this.tone(900, 0.5, { type: 'sawtooth', vol: 0.06, slide: 300 }); this.noise(0.5, { freq: 3000, vol: 0.06 }); break;
            case 'beep':    this.tone(1500, 0.05, { type: 'square', vol: 0.05 }); break;
            case 'powerup': this.tone(80, 1.2, { type: 'sawtooth', vol: 0.1, slide: 600 }); break;
            case 'powerdown': this.tone(600, 1.4, { type: 'sawtooth', vol: 0.1, slide: 50 }); break;
            case 'steam':   this.noise(0.9, { freq: 4000, vol: 0.12 }); break;
            case 'zapfloor': this.noise(0.5, { freq: 5000, vol: 0.1 }); this.tone(120, 0.4, { type: 'square', vol: 0.05 }); break;
            // ---- Cinder City Jail sounds ----
            case 'whistle': this.tone(2200, 0.15, { type: 'sine', vol: 0.08 }); this.tone(2400, 0.35, { type: 'sine', vol: 0.08, delay: 0.12 }); break;
            case 'shout':   this.tone(300, 0.25, { type: 'sawtooth', vol: 0.08, slide: 260 }); this.noise(0.25, { freq: 1200, vol: 0.08 }); break;
            case 'flare':   this.tone(1800, 0.4, { type: 'sine', vol: 0.1, slide: 400 }); this.noise(0.3, { freq: 6000, vol: 0.12 }); break;
            case 'unlock':  [660, 990].forEach((f, i) => this.tone(f, 0.1, { type: 'square', vol: 0.07, delay: i * 0.1 }));
                            this.noise(0.1, { freq: 3000, vol: 0.1, delay: 0.2 }); break;
            case 'rumble':  this.tone(50, 1.5, { type: 'sawtooth', vol: 0.15, slide: 40 }); this.noise(1.5, { freq: 120, vol: 0.25 }); break;
            // ---- Secret Tunnels sounds ----
            case 'boo':     this.tone(200, 0.3, { type: 'sawtooth', vol: 0.12, slide: 700 }); this.noise(0.25, { freq: 1800, vol: 0.18 }); break;
            case 'claw':    this.noise(0.18, { freq: 3500, vol: 0.18 }); this.tone(900, 0.12, { type: 'sawtooth', vol: 0.05, slide: 300 }); break;
            case 'moan':    this.tone(110, 1.4, { type: 'triangle', vol: 0.08, slide: 82 }); this.tone(116, 1.4, { type: 'sine', vol: 0.05, slide: 87 }); break;
            case 'creak':   this.tone(240, 0.6, { type: 'sawtooth', vol: 0.03, slide: 180 }); break;
            case 'drip':    this.tone(1400, 0.08, { type: 'sine', vol: 0.05, slide: 700 }); break;
            case 'shriek':  this.tone(1200, 1.2, { type: 'sawtooth', vol: 0.06, slide: 200 }); this.noise(1, { freq: 2500, vol: 0.1 }); break;
            case 'snore':   this.tone(70, 1.1, { type: 'sawtooth', vol: 0.09, slide: 55 }); this.noise(1, { freq: 300, vol: 0.12 }); break;
            case 'sneeze':  this.noise(0.4, { freq: 2200, vol: 0.25 }); this.tone(500, 0.3, { type: 'square', vol: 0.06, slide: 200 }); break;
            case 'crunch':  this.noise(0.08, { freq: 2600, vol: 0.15 }); this.noise(0.08, { freq: 2000, vol: 0.15, delay: 0.1 }); break;
            case 'down':    [392, 330, 262, 196].forEach((f, i) => this.tone(f, 0.25, { type: 'triangle', vol: 0.12, delay: i * 0.18 })); break;
        }
    },
};
