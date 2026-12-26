// ============================================================
//  SEWER.JS  -  under Public Safety Boulevard: the way into the jail
//
//  Turn the red VALVES to shut off the steam, get past the leaky pipes...
//  ...and then there's what LIVES in the pipes: the HYDRA VIPER (Raf's three-headed snake!).
//
//    P  you    a b  the valves    x y  walls of steam (valve a / valve b)    t  a leak: steam comes and goes
//    ~  sludge (slow!)    o  the end of a pipe    =  a grate over the sludge    D  the viper's room
//    g  Glooblet    r  CinderRat    F  the middle of the viper's room    U  the ladder up to the jail
// ============================================================
const SEWER_1 = [
    '############################################',
    '###o#####o#########o########o########o######',
    '#.................$...x....t....t....t.....#',
    '#.P......g............x....t....t....t..h..#',
    '#~~~~~~~~~==~~~~~~~~~~x~~~~t~~~~t~~~~t~~...#',
    '#................g....x....t....t....t.....#',
    '#.....h...............x....t....t....t.....#',
    '##########...######o##################...###',
    '#......................##..................#',
    '#.......g.............$##..g...............#',
    '#~~~~~~~~~~==~~~~~~~~~~##~~~~~~~~~~~~==~~~~#',
    '#.a.....r...........h..##..b......g.....$..#',
    '#......................##..................#',
    '################################yyyy########',
    '########################o#######DDDD###o####',
    '#####################......................#',
    '#####################.U....................#',
    '#####################......................#',
    '#####################......................#',
    '####################o...........F..........o',
    '#####################......................#',
    '#####################......................#',
    '#####################..h................h..#',
    '#####################......................#',
    '############################o########o######',
];

const SEWER_THEME = {
    tileChars: '#.~=xytoD',
    solid: '#oxy',
    floor: '.',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#' || t === 'o') {
            ctx.fillStyle = '#16201f'; ctx.fillRect(px, py, TILE, TILE);
            const b = L.tile(tx, ty + 1);
            if (b !== '#' && b !== 'o') {                         // old green bricks
                ctx.fillStyle = '#3d5148'; ctx.fillRect(px, py + 12, TILE, TILE - 12); ctx.fillStyle = '#4f665a'; ctx.fillRect(px, py + 12, TILE, 4);
                ctx.fillStyle = '#2f4038'; for (const y of [24, 36]) ctx.fillRect(px, py + y, TILE, 2);
                ctx.fillRect(px + (tx % 2 ? 12 : 32), py + 16, 2, 8); ctx.fillRect(px + (tx % 2 ? 32 : 12), py + 26, 2, 10); ctx.fillRect(px + (tx % 2 ? 20 : 40), py + 38, 2, 10);
                if (v % 5 === 0) { ctx.fillStyle = 'rgba(110,190,90,0.35)'; ctx.fillRect(px + v % 30, py + 16, 5, 20 + v % 12); }
            }
            if (t === 'o') this.pipe(ctx, px + 24, py + (b !== '#' && b !== 'o' ? 30 : 24), time, game.viper && game.viper.glow && game.viper.glow.tx === tx && game.viper.glow.ty === ty);
            return;
        }
        ctx.fillStyle = ['#4a524d', '#464e49', '#4e5751'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(0,0,0,0.16)'; ctx.fillRect(px, py, TILE, 2); ctx.fillRect(px, py, 2, TILE);
        if (v % 6 === 0) ellipse(ctx, px + 14 + v % 20, py + 28, 9, 4, 'rgba(90,160,90,0.25)');
        if (t === '~' || t === '=' || ((t === 'x' || t === 't') && ty === 4)) {
            ctx.fillStyle = '#35592f'; ctx.fillRect(px, py + 3, TILE, TILE - 6);
            for (let i = 0; i < 3; i++) ellipse(ctx, px + ((v * (i + 3) + time * 22) % TILE), py + 12 + i * 11, 8, 2.5, 'rgba(150,215,100,0.38)');
        }
        if (t === '=') { ctx.fillStyle = '#7d828c'; for (let i = 0; i < 6; i++) ctx.fillRect(px + 2 + i * 8, py, 4, TILE); ctx.fillRect(px, py + 2, TILE, 4); ctx.fillRect(px, py + TILE - 6, TILE, 4); }
        if (['#', 'o'].includes(L.tile(tx, ty - 1))) { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px, py, TILE, 10); }
        if (t === 'D' && L.doorLocked) { ctx.fillStyle = '#3a4248'; ctx.fillRect(px, py, TILE, TILE); for (let i = 0; i < 5; i++) { ctx.fillStyle = '#8b949c'; ctx.fillRect(px + 3 + i * 10, py, 5, TILE); } }
    },
    pipe(ctx, x, y, time, glow) {
        circle(ctx, x, y, 23, '#4d5b50'); circle(ctx, x, y, 20, '#76877a'); circle(ctx, x, y, 15.5, '#070a08');
        for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; circle(ctx, x + Math.cos(a) * 18, y + Math.sin(a) * 18, 2, '#3a463c'); }
        if (glow) for (const s of [-6, 6]) { ellipse(ctx, x + s, y, 4, 3, '#ffb040'); ctx.fillStyle = '#120804'; ctx.fillRect(x + s - 1, y - 3, 2, 6); }
    },
    drawOver(ctx, L, t, tx, ty, px, py, time) {              // the steam
        const on = t === 'x' || t === 'y' || t === 't' && SewerLeak.on(tx, game.time), soon = t === 't' && !on && SewerLeak.soon(tx, game.time);
        if (!on && !soon) return;
        for (let i = 0; i < (on ? 5 : 1); i++) {
            const q = (time * 1.5 + i * 0.21 + (tx * 3 + ty * 7) % 10 / 10) % 1;
            circle(ctx, px + 24 + Math.sin(i * 2.4 + time * 3) * 12, py + 44 - q * 48, on ? 9 + q * 14 : 4 + q * 5, `rgba(238,246,248,${(on ? 0.42 : 0.35) * (1 - q)})`);
        }
    },
};
// the leaky pipes take turns
const SewerLeak = {
    at(tx, t) { return (t + tx * 0.23) % 3.4; },
    on(tx, t) { return this.at(tx, t) < 1.4; },
    soon(tx, t) { return this.at(tx, t) > 2.8; },
};

// ------------------------------------------------------------
// THE HYDRA VIPER. Three heads, one snake, a whole sewer full of pipes. Raf made him for his own 3D game:
// two heads breathe FIRE, the one in the middle spits VENOM. When a head strikes and gets STUCK: chop it!
class ViperHead extends Monster {
    constructor(boss, i, mouth) {
        super(mouth.x, mouth.y);
        this.boss = boss; this.i = i; this.kind = ['fire', 'venom', 'fire'][i];
        this.hp = this.maxHp = SETTINGS.viperHeadHealth; this.r = 30; this.isBoss = true; this.countsForGate = false; this.touchDamage = 0; this.knockResist = 0; this.coinDrop = [2, 4];
        this.mouth = mouth; this.state = 'in'; this.tm = 0; this.out = 0; this.face = 0; this.jaw = 0.2; this.inv = 0; this.sway = i * 2;
    }
    canBeHit() { return !this.dead && this.state === 'stuck' && this.inv <= 0; }
    canTouch() { return false; }
    update() { }                          // (the boss moves all of his heads, see HydraViper)
    takeHit(dmg, angle, knock, game) {
        if (!this.canBeHit()) return;
        this.hp -= dmg; this.flash = 0.12; this.inv = 0.12;
        for (let k = 0; k < 6; k++) Particles.add({ x: this.x, y: this.y - 10, vx: rand(-140, 140), vy: rand(-160, -20), life: 0.5, size: 4, color: '#9be07a', drag: 2 });
        if (this.hp <= 0) this.boss.knockedOut(this, game);
    }
    draw(ctx, time) {
        if (this.state === 'in' || this.dead) return;
        const M = this.mouth, x = this.x, y = this.y, lift = this.lift || 0, hy = y - lift;
        ellipse(ctx, x, y + 12, 26, 8, 'rgba(0,0,0,0.3)');
        // the neck: from the pipe, in a curve, to the head
        const cx = (M.x + x) / 2 + Math.sin(this.sway * 1.6) * 14 * (this.state === 'stuck' ? 0.2 : 1), cy = (M.y + hy) / 2 - 26 - lift * 0.5, n = Math.max(6, Math.round(dist(M, this) / 13));
        for (let k = 0; k <= n; k++) {
            const u = k / n, a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u, r = 19 - u * 5;
            const X = M.x * a + cx * b + x * c, Y = M.y * a + cy * b + hy * c;
            circle(ctx, X, Y, r + 2, '#1c2c16'); circle(ctx, X, Y, r, k % 2 ? '#b8a050' : '#3f6b2d'); circle(ctx, X - 4, Y - 5, r * 0.4, 'rgba(255,255,255,0.12)');
        }
        const out = this.state === 'ko', fire = this.kind === 'fire', s = this.i === 1 ? 1.25 : 1.1;
        ctx.save(); ctx.translate(x, hy); ctx.rotate(this.face); if (Math.cos(this.face) < 0) ctx.scale(1, -1); ctx.scale(s, s);
        const j = this.jaw * 16;
        ellipse(ctx, 12, 9 + j * 0.6, 27, 9, '#1c2c16'); ellipse(ctx, 12, 9 + j * 0.6, 25, 7, '#345a26');              // the jaw
        ellipse(ctx, 14, 4 + j * 0.3, 21, 4 + j * 0.45, out ? '#4a2a22' : fire ? '#ff5a1a' : '#6aff3a');              // the glow in his mouth
        ellipse(ctx, 8, -5, 31, 16, '#1c2c16'); ellipse(ctx, 8, -5, 29, 14, '#3f6b2d'); ellipse(ctx, 2, -10, 16, 6, 'rgba(155,224,122,0.35)');
        ctx.fillStyle = '#f4eee0'; for (const fx of [22, 31]) { ctx.beginPath(); ctx.moveTo(fx - 3, 3); ctx.lineTo(fx + 3, 3); ctx.lineTo(fx + 1, 13); ctx.closePath(); ctx.fill(); }
        circle(ctx, 33, -8, 1.8, '#152210');
        if (out) outlinedText(ctx, 'x', 14, -9, 20, '#ffffff');
        else { circle(ctx, 14, -10, 7.5, '#1c2c16'); circle(ctx, 14, -10, 6, fire ? '#ff8a2a' : '#fff060'); ctx.fillStyle = '#0a0604'; ctx.fillRect(12.8, -15, 2.6, 10); }
        if (this.flash > 0) { ctx.globalAlpha = 0.65; ellipse(ctx, 8, -3, 31, 16, '#ffffff'); ctx.globalAlpha = 1; }
        ctx.restore();
        if (this.state === 'stuck') { drawDizzyStars(ctx, x, hy - 34, time); outlinedText(ctx, 'CHOP!', x, hy - 58 + Math.sin(time * 9) * 4, 20, '#ffe066'); }
        if (this.state === 'ko' && this.tm > 0) drawDizzyStars(ctx, x, hy - 30, time);
    }
}

class HydraViper {
    constructor(L) {
        this.A = L.arena; this.state = 'sleep'; this.t = 0; this.angry = false; this.dead = false; this.puddles = []; this.balls = []; this.rings = []; this.flames = []; this.told = 0; this.call = null;
        // all the pipes that end in his room
        const T = [...findTiles(L, 'o')].filter((q) => (q.ty + 0.5) * TILE > this.A.y1 - TILE);
        this.mouths = T.map((q) => {
            const x = (q.tx + 0.5) * TILE, y = (q.ty + 0.5) * TILE, A = this.A;
            const nx = x < A.x1 ? 1 : x > A.x2 ? -1 : 0, ny = nx ? 0 : y < A.y1 ? 1 : -1;
            return { x: x + nx * 14, y: y + ny * 8, nx, ny, tx: q.tx, ty: q.ty };
        });
        this.heads = [0, 1, 2].map((i) => new ViperHead(this, i, this.mouths[i]));
    }
    get alive() { return this.heads.filter((h) => h.hp > 0); }
    shout(text, color) { this.call = { text, color, t: 1.6 }; }
    wake() { this.state = 'rise'; this.t = 1.8; Sound.play('rumble'); game.showBanner('...HISSSSSS...', 'Something is moving in the pipes.', 1.8); }
    // a spot in his room (heads never go through walls!)
    keep(p, m = 34) { const A = this.A; p.x = clamp(p.x, A.x1 + m, A.x2 - m); p.y = clamp(p.y, A.y1 + m, A.y2 - m); return p; }
    free(near) {
        const used = this.heads.filter((h) => h.state !== 'in').map((h) => h.mouth), list = this.mouths.filter((m) => !used.includes(m) && dist(m, near) > 90);
        list.sort((a, b) => dist(a, near) - dist(b, near));
        return pick(list.slice(0, 3)) || this.mouths[0];
    }
    rest(h) { const M = h.mouth; return this.keep({ x: M.x + M.nx * 74, y: M.y + M.ny * 70 }, 24); }
    knockedOut(h, game) {
        h.hp = 0; h.state = 'ko'; h.tm = 1.6; Sound.play('bonk'); game.shake = 9;
        FloatText.add(h.x, h.y - 60, 'KNOCKED OUT!', '#ffe066', 24); sparkleBurst(h.x, h.y - 10, '#9be07a', 18); game.dropLoot(h);
        const n = this.alive.length;
        if (n === 1) { this.angry = true; game.showBanner('ONE HEAD LEFT...', 'And it is ANGRY!', 2); }
        if (n === 0) { this.dead = true; this.puddles = []; this.balls = []; this.rings = []; this.call = null; this.glow = null; }
    }
    update(dt, game) {
        const p = game.player, sp = this.angry ? 1.35 : 1;
        if (this.call && (this.call.t -= dt) <= 0) this.call = null;
        this.told -= dt;
        if (this.state === 'sleep') return;
        if (this.state === 'rise') {
            this.t -= dt; game.shake = Math.max(game.shake, 3);
            if (this.t <= 0) { this.state = 'fight'; this.t = 1.6; game.showBanner('THE HYDRA VIPER', 'When a head strikes and gets STUCK in the floor... CHOP IT!', 3.5); this.heads.forEach((h) => this.comeOut(h, p)); }
            return;
        }
        for (const h of this.heads) this.head(h, dt * (h.state === 'stuck' || h.state === 'ko' ? 1 : sp), game);
        if (!this.dead) {
            // what now?
            this.t -= dt * sp;
            const ready = this.alive.filter((h) => h.state === 'out' && h.out >= 1);
            if (this.t <= 0 && ready.length) {
                const close = ready.find((h) => dist(h.mouth, p) < 120), h = close || pick(ready), r = Math.random();
                if (close && r < 0.75) { h.state = 'gas'; h.tm = 1.0; this.shout('GAS BURST! Get away from that pipe!', '#ffb040'); Sound.play('steam'); }
                else if (r < 0.52) this.strike(h, p, this.angry && Math.random() < 0.6 ? 2 : 0);
                else if (h.kind === 'fire') { h.state = 'breathAim'; h.tm = 0.8; this.shout('FIRE BREATH!', '#ff8a3a'); Sound.play('charge'); }
                else { h.state = 'spit'; h.tm = 0.5; h.shots = this.angry ? 5 : 3; this.shout('VENOM SPIT!', '#8aff5a'); }
                this.t = 2.3;
            }
            // swinging at a head that's up high?
            if (p.swingTime > 0 && this.told <= 0 && !this.heads.some((h) => h.state === 'stuck') && this.alive.some((h) => h.state !== 'in' && dist(h, p) < 105)) { this.told = 3; FloatText.add(p.x, p.y - 60, 'TOO HIGH! Chop it when it\'s STUCK!', '#ffe066', 17); }
        }
        // green goo, flying and landed
        for (const b of this.balls) { b.t += dt; if (b.t >= b.T) { b.done = true; Sound.play('orb'); this.puddles.push({ x: b.tx, y: b.ty, t: 5 }); if (dist(p, { x: b.tx, y: b.ty }) < 42) p.hurt(0.5, b.tx, b.ty, game); } }
        this.balls = this.balls.filter((b) => !b.done);
        for (const q of this.puddles) { q.t -= dt; if (dist(p, q) < 40) { p.slowT = 0.2; q.sting = (q.sting || 0) + dt; if (q.sting > 0.7) { q.sting = 0; p.hurt(0.5, q.x, q.y, game); } } else q.sting = 0; }
        this.puddles = this.puddles.filter((q) => q.t > 0);
        for (const r of this.rings) { r.t += dt; if (!r.hit && Math.abs(dist(p, r) - r.t * 320) < 20 && r.t * 320 < 150) { r.hit = true; p.hurt(1, r.x, r.y, game); } }
        this.rings = this.rings.filter((r) => r.t < 0.5);
        for (const f of this.flames) { f.t += dt; f.x += f.vx * dt; f.y += f.vy * dt; }
        this.flames = this.flames.filter((f) => f.t < f.life && game.level.inArena(f.x, f.y));
    }
    comeOut(h, p) { h.mouth = this.free(p); h.x = h.mouth.x; h.y = h.mouth.y; h.state = 'peek'; h.tm = 0.7; h.out = 0; this.glow = h.mouth; Sound.play('drip'); }
    strike(h, p, again) { h.state = 'aim'; h.tm = this.angry ? 0.62 : 0.8; h.again = again; Object.assign(h, { tx: p.x, ty: p.y }); const q = this.keep({ x: p.x, y: p.y }); h.tx = q.x; h.ty = q.y; if (!again || again === 2) this.shout(again ? 'TRIPLE STRIKE!' : 'VIPER STRIKE!', '#b6ff9e'); Sound.play('charge'); }
    head(h, dt, game) {
        const p = game.player, R = this.rest(h); h.tm -= dt; h.inv -= dt; h.flash -= dt; h.sway += dt;
        let to = R, k = 5, lift = 26, look = angleTo(h, p), jaw = 0.2 + Math.sin(h.sway * 3) * 0.1;
        switch (h.state) {
            case 'in': if (h.hp > 0 && h.tm <= 0 && !this.dead) this.comeOut(h, p); return;
            case 'peek': to = h.mouth; k = 20; lift = 0; if (h.tm <= 0) h.state = 'out'; break;
            case 'out': h.out += dt * 1.5; to = { x: R.x + Math.cos(h.sway * 1.3) * 12, y: R.y + Math.sin(h.sway * 1.9) * 9 }; break;
            case 'aim': { const a = Math.atan2(h.ty - R.y, h.tx - R.x); to = { x: R.x - Math.cos(a) * 26, y: R.y - Math.sin(a) * 26 }; lift = 44; look = a; jaw = 0.8;
                if (h.tm <= 0) { h.state = 'strike'; h.tm = 0.15; h.fx = h.x; h.fy = h.y; h.fl = h.lift || 0; Sound.play('whoosh'); } break; }
            case 'strike': {
                const u = 1 - Math.max(0, h.tm) / 0.15; h.x = h.fx + (h.tx - h.fx) * u; h.y = h.fy + (h.ty - h.fy) * u; h.lift = h.fl * (1 - u); h.face = Math.atan2(h.ty - h.fy, h.tx - h.fx); h.jaw = 0.9;
                if (h.tm <= 0) {
                    game.shake = Math.max(game.shake, 7); Sound.play('thud'); dust(h.x, h.y + 8, 8);
                    if (dist(p, h) < 46) p.hurt(1, h.fx, h.fy, game);
                    if (h.again > 0) { this.strike(h, p, h.again - 1); h.tm = 0.5; }
                    else { h.state = 'stuck'; h.tm = this.angry ? 2.3 : 2.7; FloatText.add(h.x, h.y - 70, 'STUCK!', '#ffe066', 20); }
                } return; }
            case 'stuck': h.lift = 0; h.jaw = 0.1; h.x = h.tx + Math.sin(h.sway * 40) * 1.5; if (h.tm <= 0) this.back(h); return;
            case 'back': to = h.mouth; k = 9; lift = 6; look = h.face; if (dist(h, h.mouth) < 14 || h.tm <= 0) { h.state = 'in'; h.tm = rand(0.3, 0.9); } break;
            case 'gas': to = { x: R.x + rand(-4, 4), y: R.y + rand(-4, 4) }; jaw = 0.1;
                if (h.tm <= 0) { this.rings.push({ x: h.mouth.x, y: h.mouth.y, t: 0 }); Sound.play('bigfire'); game.shake = 10; h.state = 'out'; } break;
            case 'breathAim': h.bA = angleTo(h, p) - 0.62; look = h.bA; jaw = 0.8; if (Math.random() < 0.4) flame(h.x + Math.cos(look) * 34, h.y - 26 + Math.sin(look) * 34, look, 30, 0.5);
                if (h.tm <= 0) { h.state = 'breath'; h.tm = 1.6; Sound.play('bigfire'); } break;
            case 'breath': {
                h.bA += dt * 0.8; look = h.bA; jaw = 1; k = 3;
                const c = Math.cos(h.bA), s = Math.sin(h.bA), len = rayLength(game.level, h.x, h.y, h.bA, 330);
                for (let n = 0; n < 2; n++) { const v = rand(300, 420); this.flames.push({ x: h.x + c * 36, y: h.y + s * 36, vx: (c + rand(-0.13, 0.13)) * v, vy: (s + rand(-0.13, 0.13)) * v, t: 0, life: 0.8, col: pick(['#fff0a0', '#ff9a2a', '#ff5a10', '#d03a08']) }); }
                const d = dist(h, p); if (d < len && Math.abs(angleDiff(h.bA, angleTo(h, p))) < 0.2 + 12 / Math.max(d, 20)) p.hurt(0.5, h.x, h.y, game);
                if (h.tm <= 0) h.state = 'out'; break; }
            case 'spit': jaw = 0.8;
                if (h.tm <= 0) {
                    if (h.shots-- <= 0) { h.state = 'out'; break; }
                    h.tm = 0.36; const q = this.keep({ x: p.x + (h.first ? rand(-110, 110) : 0), y: p.y + (h.first ? rand(-90, 90) : 0) }, 26); h.first = !!h.shots;
                    this.balls.push({ x: h.x, y: h.y - 26, tx: q.x, ty: q.y, t: 0, T: 0.95 }); Sound.play('tongue');
                } break;
            case 'ko': to = { x: h.x, y: h.y }; lift = 0; look = h.face; jaw = 0.5; if (h.tm <= 0) { to = h.mouth; k = 3; if (dist(h, h.mouth) < 24) { h.state = 'in'; h.tm = 1e9; } } break;
        }
        const e = 1 - Math.exp(-dt * k); h.x += (to.x - h.x) * e; h.y += (to.y - h.y) * e; h.lift = (h.lift || 0) + (lift - (h.lift || 0)) * e; h.face += angleDiff(h.face, look) * Math.min(1, dt * 9); h.jaw += (jaw - h.jaw) * Math.min(1, dt * 12);
    }
    back(h) { h.state = 'back'; h.tm = 1.4; }
    drawGround(ctx, time) {
        for (const q of this.puddles) { const a = Math.min(1, q.t); ctx.globalAlpha = a * 0.85; ellipse(ctx, q.x, q.y, 40, 24, '#2f7a1a'); ellipse(ctx, q.x, q.y, 33, 18, '#6aff3a'); for (let i = 0; i < 3; i++) circle(ctx, q.x + Math.cos(i * 2 + time) * 18, q.y + Math.sin(i * 3 + time) * 8, 3 + Math.sin(time * 5 + i) * 1.5, '#c8ffb0'); ctx.globalAlpha = 1; }
        for (const b of this.balls) { ctx.fillStyle = 'rgba(106,255,58,0.28)'; ctx.beginPath(); ctx.ellipse(b.tx, b.ty, 40, 24, 0, 0, Math.PI * 2); ctx.fill(); }
        for (const h of this.heads) {
            if (h.state === 'aim') { const k = 1 - Math.max(0, h.tm) / 0.8; ctx.fillStyle = `rgba(255,60,40,${0.18 + k * 0.25})`; ctx.beginPath(); ctx.ellipse(h.tx, h.ty, 46, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#ff5e3a'; ctx.lineWidth = 3; ctx.stroke(); }
            if (h.state === 'gas') { ctx.strokeStyle = `rgba(255,150,40,${0.5 + Math.sin(time * 20) * 0.3})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(h.mouth.x, h.mouth.y, 150, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = 'rgba(255,120,30,0.13)'; ctx.fill(); }
        }
    }
    drawAbove(ctx, time) {
        for (const f of this.flames) { ctx.globalAlpha = 0.75 * (1 - f.t / f.life); circle(ctx, f.x, f.y - 8, 8 + f.t * 26, f.col); } ctx.globalAlpha = 1;
        for (const r of this.rings) for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2, d = Math.min(150, r.t * 320); ctx.globalAlpha = 1 - r.t * 1.8; circle(ctx, r.x + Math.cos(a) * d, r.y + Math.sin(a) * d, 13, i % 2 ? '#ff8a2a' : '#ffe066'); } ctx.globalAlpha = 1;
        for (const b of this.balls) { const u = b.t / b.T, x = b.x + (b.tx - b.x) * u, y = b.y + (b.ty - b.y) * u - Math.sin(u * Math.PI) * 90; circle(ctx, x, y, 11, '#2f7a1a'); circle(ctx, x, y, 9, '#6aff3a'); circle(ctx, x - 3, y - 3, 3, '#e8ffe0'); }
    }
}

// the picture when you meet him: three pairs of eyes, in three pipes
function drawViperPic(ctx, t) {
    momentBg(ctx, '#101a16', '#26352c');
    const say = Dialog.lines && Dialog.lines[Dialog.i] ? Dialog.lines[Dialog.i].text : '', all = /head/i.test(say);
    ctx.fillStyle = '#35592f'; ctx.fillRect(0, 380, VIEW_W, 70);
    [[210, 170], [480, 130], [750, 170]].forEach(([x, y], i) => {
        ctx.save(); ctx.translate(x, y); ctx.scale(4, 4); SEWER_THEME.pipe(ctx, 0, 0, t, all || i === 1 && /eyes/i.test(say)); ctx.restore();
    });
    ctx.save(); ctx.translate(480, 440); ctx.scale(3.2, 3.2); drawPerson(ctx, 0, 0, heroLook(), { facing: -Math.PI / 2, noShadow: true }); ctx.restore();
}

AREAS.sewer = {
    node: 'city',                // (under the boulevard, right by the city)
    look: 'dark',
    noEmbers: true,
    get music() { return 'spooky'; },
    setup(game) {
        const L = game.level = new Level(SEWER_1, SEWER_THEME), pr = game.progress;
        L.doorLocked = false; game.bossFight = false; game.bossDefeated = !!pr.done.sewer; game.cutPic = null; game.sewHurt = 0;
        const S = game.sewer = { valves: [], ladder: null, eyes: 0 };
        for (const m of L.monsterSpawns) {
            if (m.kind === 'g') game.enemies.push(new Glooblet(m.x, m.y));
            if (m.kind === 'r') game.enemies.push(new CinderRat(m.x, m.y));
            if (m.kind === 'a' || m.kind === 'b') S.valves.push({ x: m.x, y: m.y, id: m.kind, wall: findTiles(L, m.kind === 'a' ? 'x' : 'y'), open: false, spin: 0 });
            if (m.kind === 'U') S.ladder = { x: m.x, y: m.y };
        }
        for (const e of game.enemies) e.countsForGate = false;
        for (const v of S.valves) if (pr.done.sewer || pr.seen['sewer_' + v.id]) { v.open = true; setTiles(L, v.wall, '.'); }
        game.pickups = L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
        game.campCheckpoint = L.playerStart;
        this.makeViper(game);
    },
    makeViper(game) {
        game.enemies = game.enemies.filter((e) => !(e instanceof ViperHead)); game.viper = null;
        if (game.bossDefeated) return;
        game.viper = new HydraViper(game.level); game.enemies.push(...game.viper.heads);
    },
    onEnter(game) {
        const pr = game.progress, banner = () => game.showBanner('THE SEWERS', pr.done.sewer ? 'Quiet. Mostly.' : 'Shut off the steam and find the way up into the jail.', 3);
        if (!pr.seen.sewerArrive) { pr.seen.sewerArrive = true; game.save(); Dialog.start(STORY.sewerArrive, banner); } else banner();
    },
    retry(game) {
        const boss = game.checkpoint === 'boss' && !game.bossDefeated, old = game.player;
        game.makeHero(boss ? game.level.doorCheckpoint : game.campCheckpoint); game.player.special = old.special;
        for (const a of game.allies) a.teleportTo(game.player);
        if (boss) { game.bossFight = false; game.level.doorLocked = false; game.checkpoint = null; this.makeViper(game); }
        for (const e of game.enemies) e.aggro = false;
        game.shots = []; Particles.list = []; FloatText.list = []; game.cutPic = null; game.snapCamera(); game.state = 'play';
        game.showBanner('TRY AGAIN!', boss ? 'He pulled his heads back in. He\'s waiting.' : 'Watch the steam: it takes a break now and then.', 2.5);
        return true;
    },
    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, S = game.sewer, V = game.viper;
        if (game.cinematic) return;
        game.prompt = null; game.sewHurt -= dt;
        const t = L.tileAt(p.x, p.y);
        if (t === '~') { p.slowT = Math.max(p.slowT || 0, 0.1); if (p.moving && Math.random() < dt * 8) Particles.add({ x: p.x + rand(-10, 10), y: p.y + 8, vy: rand(-50, -20), life: 0.4, size: 3, color: '#96d764' }); }
        if (t === 't' && SewerLeak.on(Math.floor(p.x / TILE), game.time) && game.sewHurt <= 0) { game.sewHurt = 1; Sound.play('steam'); FloatText.add(p.x, p.y - 50, 'HOT!', '#ffffff', 18); p.hurt(0.5, p.x + (p.x % TILE < 24 ? 30 : -30), p.y, game); }
        for (const v of S.valves) {
            v.spin = Math.max(0, v.spin - dt);
            if (v.open || dist(v, p) > 62) continue;
            game.prompt = { x: v.x, y: v.y - 46, text: 'ENTER = turn the valve' };
            if (Input.hit('enter')) {
                v.open = true; v.spin = 1; pr.seen['sewer_' + v.id] = true; Sound.play('creak'); Sound.play('steam');
                const c = tilesCenter(v.wall); setTiles(L, v.wall, '.'); game.campCheckpoint = { x: v.x, y: v.y + 4 }; game.save();
                for (let i = 0; i < 16; i++) Particles.add({ x: c.x + rand(-20, 20), y: c.y + rand(-90, 90), vy: rand(-90, -30), life: 0.9, size: 7, color: '#eef6f8' });
                if (v.id === 'a') Dialog.start(STORY.sewerValve); else game.showBanner('PSSSHHHhhh...', 'The steam in front of the big room is gone.', 2.6);
            }
        }
        // standing in front of a wall of steam
        if (S.valves.some((v) => !v.open && v.wall.some((w) => Math.hypot((w.tx + 0.5) * TILE - p.x, (w.ty + 0.5) * TILE - p.y) < 54)) && (S.hot = (S.hot || 0) - dt) <= 0) { S.hot = 3; FloatText.add(p.x, p.y - 56, 'Way too hot! Find the VALVE.', '#eef6f8', 16); }
        // is somebody looking at you out of that pipe?
        if (V && V.state === 'sleep') {
            S.eyes -= dt;
            if (S.eyes <= 0) {
                if (V.glow) { V.glow = null; S.eyes = rand(3, 5); }
                else { const q = findTiles(L, 'o').map((o) => ({ ...o, d: Math.hypot((o.tx + 0.5) * TILE - p.x, (o.ty + 0.5) * TILE - p.y) })).filter((o) => o.d > 100 && o.d < 380)[0]; S.eyes = q ? 1.3 : 0.6; if (q) { V.glow = q; Sound.play('steam'); FloatText.add((q.tx + 0.5) * TILE, q.ty * TILE + 60, 'hsss...', '#b6ff9e', 13); } }
            }
        }
        if (V && !game.bossDefeated) {
            if (!game.bossFight && L.inArena(p.x, p.y, p.r + 2)) {
                game.bossFight = true; game.checkpoint = 'boss'; L.doorLocked = true; V.glow = null; Sound.play('gate');
                if (!game.dog.away && !L.inArena(game.dog.x, game.dog.y)) game.dog.teleportTo(p);
                for (const a of game.allies) if (!L.inArena(a.x, a.y)) a.teleportTo(p);
                if (pr.seen.viperMet) V.wake(game);
                else { pr.seen.viperMet = true; game.cinematic = true; game.cutPic = drawViperPic; Dialog.start(STORY.viperMeet, () => { game.cutPic = null; game.cinematic = false; V.wake(game); }); return; }
            }
            if (game.bossFight) V.update(dt, game);
            if (V.dead && V.heads.every((h) => h.state === 'in' || h.tm < -1.5)) {
                game.bossDefeated = true; game.bossFight = false; L.doorLocked = false; game.checkpoint = null; pr.done.sewer = true; Sound.play('win');
                game.campCheckpoint = { x: S.ladder.x + 60, y: S.ladder.y + 10 }; game.enemies = game.enemies.filter((e) => !(e instanceof ViperHead)); game.viper = null; game.save();
                Dialog.start(STORY.viperBeaten, () => game.showBanner('YOU BEAT THE HYDRA VIPER!', 'The ladder goes up into the jail.', 3.5));
                return;
            }
        }
        if (game.bossFight) return;
        if (dist(S.ladder, p) < 60) {
            game.prompt = { x: S.ladder.x, y: S.ladder.y - 50, text: 'ENTER = climb up into the JAIL' };
            if (Input.hit('enter')) { game.save(); Sound.play('gate'); game.enterArea('jail'); }
        } else if (dist(L.playerStart, p) < 44) {
            game.prompt = { x: L.playerStart.x, y: L.playerStart.y - 50, text: 'ENTER = back up to the boulevard' };
            if (Input.hit('enter')) { game.save(); game.enterArea('blvd', 'jail'); }
        }
    },
    gateHint() { return false; },
    drawGround(ctx, game) {
        const S = game.sewer, ladder = (q, up) => { rrect(ctx, q.x - 22, q.y - 34, 44, 52, 6, 'rgba(0,0,0,0.35)'); ctx.fillStyle = '#9aa3a8'; ctx.fillRect(q.x - 15, q.y - 40, 5, 58); ctx.fillRect(q.x + 10, q.y - 40, 5, 58); for (let i = 0; i < 6; i++) ctx.fillRect(q.x - 15, q.y - 36 + i * 9, 30, 3); if (up) { ctx.globalCompositeOperation = 'lighter'; ellipse(ctx, q.x, q.y - 8, 44, 40, `rgba(255,236,170,${0.13 + Math.sin(game.time * 3) * 0.05})`); ctx.globalCompositeOperation = 'source-over'; } };
        ladder(game.level.playerStart, true); ladder(S.ladder, game.bossDefeated);
        for (const v of S.valves) {
            rrect(ctx, v.x - 7, v.y - 16, 14, 34, 3, '#5d6b61');
            ctx.save(); ctx.translate(v.x, v.y - 18); ctx.rotate(v.spin * 7); ctx.strokeStyle = v.open ? '#5a7a5a' : '#e0432f'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.stroke(); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-17, 0); ctx.lineTo(17, 0); ctx.moveTo(0, -17); ctx.lineTo(0, 17); ctx.stroke(); circle(ctx, 0, 0, 5, '#2b2f38'); ctx.restore();
        }
        if (game.viper && game.bossFight) game.viper.drawGround(ctx, game.time);
    },
    drawAbove(ctx, game) { if (game.viper && game.bossFight) game.viper.drawAbove(ctx, game.time); },
    drawOverlay(ctx, game) { game.drawVignette(); if (game.cutPic && Dialog.active) game.cutPic(ctx, game.time); },
    goal(game) {
        const S = game.sewer; if (game.bossDefeated) return 'Climb the ladder up into the jail!'; if (game.bossFight) return 'Beat the HYDRA VIPER!';
        return S.valves[0].open ? S.valves[1].open ? 'Into the big room...' : 'More steam! Find the other valve' : 'Find the valve that shuts off the steam';
    },
    drawHud(ctx, game) {
        const V = game.viper, S = game.sewer;
        if (V && game.bossFight && V.state === 'fight') {
            const w = 150, x0 = VIEW_W / 2 - w * 1.5 - 8, y = VIEW_H - 44; outlinedText(ctx, 'HYDRA VIPER', VIEW_W / 2, y - 12, 16, '#9be07a');
            V.heads.forEach((h, i) => { rrect(ctx, x0 + i * (w + 8), y, w, 18, 6, 'rgba(0,0,0,0.7)'); if (h.hp > 0) rrect(ctx, x0 + 2 + i * (w + 8), y + 2, (w - 4) * h.hp / h.maxHp, 14, 5, h.kind === 'fire' ? '#ff7a2a' : '#6be03a'); else outlinedText(ctx, 'OUT', x0 + w / 2 + i * (w + 8), y + 9, 12, '#9aa09a'); });
            if (V.call) outlinedText(ctx, V.call.text, VIEW_W / 2, 104, 24, V.call.color);
        } else if (!game.bossFight && !Dialog.active) {
            const v = S.valves.find((q) => !q.open);
            if (v) drawPointer(ctx, game, v, 'Valve', '#ff8a6a'); else if (game.bossDefeated) drawPointer(ctx, game, S.ladder, 'Up!', '#ffe066');
        }
    },
    win() { return { title: '', lines: [] }; },
};

SETTINGS.viperHeadHealth = SETTINGS.viperHeadHealth || 7;       // the HYDRA VIPER: each of his three heads
Object.assign(STORY, {
    sewerArrive: [
        ['narrator', 'You climb down into the sewers under Public Safety Boulevard. It smells... not great.'],
        ['hero', 'Okay. No {dog} this time. Just me.'],
        ['narrator', 'The jail is just across the street. Down here, "just across the street" has a few more corners.'],
        ['narrator', 'Old pipes everywhere, and half of them leak hot STEAM. Somewhere there are red VALVES to shut it off.'],
        ['hero', '...That hissing is the steam, right? All of it?'],
    ],
    sewerValve: [
        ['narrator', 'SQUEEEAK. Far away, one of the steam walls goes *pssshhh*... and stops.'],
        ['narrator', 'The hissing doesn\'t.'],
    ],
    viperMeet: [
        ['narrator', 'A big room, with pipes in every wall. The bars slam shut behind you.'],
        ['narrator', 'In one of the pipes, two eyes open. They don\'t blink.'],
        ['hero', 'Oh. That\'s a snake. Okay. ONE snake. I can do one snake.'],
        ['narrator', 'Two more eyes. And two more. Three heads... and only one snake.'],
        ['hero', '...Can I go back to being scared of the steam?'],
    ],
    viperBeaten: [
        ['narrator', 'Three very dizzy heads slide back into three different pipes. Somewhere in the wall, they bump into each other.'],
        ['hero', 'And STAY in there!'],
        ['narrator', '*hsss.* (That sounded like a yes.)'],
        ['narrator', 'Behind the pipes there\'s a ladder. Light comes down from above. That has to be the jail.'],
    ],
});
