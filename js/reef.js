// ============================================================
//  REEF.JS - the SNORKELING side quest (Harbor Town)
//
//  Coral the diver lends you a snorkel. Dive off the end of the
//  long pier and you're in THE REEF: the one place in the whole
//  world with no fire. Cool, quiet, blue... and something with
//  a LOT of tentacles lives at the bottom.
//
//  Beat THE KRAKEN and win the SEA TRIDENT: a rare weapon you
//  can't buy anywhere. Its three prongs hit every bad guy
//  bunched up in front of you, and it's extra strong against
//  fire monsters (it's from the sea!).
//
//    #  dark rock     .  sand      e  seaweed (just pretty)
//    c  coral         o  rock      S  the sunken ship SALTY SALLY
//    v  a bubble vent (swim through it: +1 heart!)
//    C  treasure chest    D  the coral gate    F  THE KRAKEN
//    U  back up to the pier
//  Creatures: j Jellybloop   p Puffpuff   k Snapjaw crab
// ============================================================

const REEF_1 = [
    '########################################',
    '##################UUUU##################',
    '##################....##################',
    '##############.............#############',
    '#########.e.........P.c......e.#########',
    '########.........................#######',
    '#######...e....c........$ce.......######',
    '######.e.c.cj....c.c..............C#####',
    '######..v.......e.e..........c......####',
    '#####...........c........c.j...o....####',
    '#####..................ce...........####',
    '######.............o...............#####',
    '######..............p..............#####',
    '########....e.k.........e........#######',
    '########.c...........c..........ee######',
    '#####..............o.....e..........####',
    '####....k.o..............c....c.o....###',
    '####.................................###',
    '###...SSSSSSSSSSS......o.......j......##',
    '###...S.........S.c.........o.........##',
    '###...S.......c.S...............c...h.##',
    '###.$.S....C....S.....e...........e...##',
    '###...SSSSe..SSSS........p...o...k....##',
    '####..j...........................c..###',
    '#####........c......c....c......v....###',
    '######....c............#......c....#####',
    '#######.........#......###........######',
    '#################..c.c.#################',
    '#################......#################',
    '#################DDDDDD#################',
    '########################################',
    '###############............#############',
    '##########....................##########',
    '#########...........F..........e########',
    '#######.....................c.....######',
    '#######........c...e..............######',
    '######...............e...........e.#####',
    '######e........................e...#####',
    '######.e..............e.......e....#####',
    '######.........e......e...e.....c.######',
    '#######...........................######',
    '#########...c.....c....ee.......########',
    '##########......c..............#########',
    '##############.............#############',
    '########################################',
    '########################################'
];

// ---------- the SEA TRIDENT ----------
WEAPONS.trident = {
    name: 'Sea Trident', price: 0, style: 'swing', notForSale: true,
    reach: 104, damage: 2, arc: 1.0, swingTime: 0.22, cooldown: 0.38, knock: 300, water: true,
    desc: 'From the bottom of the sea. Three prongs: it hits EVERY bad guy bunched up in front of you. Extra strong vs fire monsters!',
};
WEAPON_ORDER.push('trident');
// fire monsters take extra damage from the trident (water beats fire!)
function isFiery(e) { return e.isFiery || e instanceof CinderRat || e instanceof ScorchCrow || (typeof Cinderhorn !== 'undefined' && e instanceof Cinderhorn); }

function drawTrident(ctx, len) {
    const L = len * 1.7;
    ctx.fillStyle = '#c9a24a'; ctx.fillRect(-6, -2, L, 4);
    ctx.fillStyle = '#7fd3ff';
    ctx.fillRect(L - 4, -10, 4, 20);                                  // the cross bar
    for (const oy of [-8, 0, 8]) {                                    // THREE prongs
        ctx.beginPath(); ctx.moveTo(L, oy - 2); ctx.lineTo(L + (oy ? 12 : 16), oy); ctx.lineTo(L, oy + 2); ctx.fill();
        ctx.fillRect(L - 2, oy - 1.5, 6, 3);
    }
}

// ---------- underwater creatures ----------
// JELLYBLOOP: a glowing jellyfish. It drifts. Touching it = ZAP.
class Jellybloop extends Monster {
    constructor(x, y) { super(x, y); this.r = 14; this.hp = this.maxHp = 2; this.coinDrop = [1, 2]; this.home = { x, y }; this.col = pick(['255,120,220', '150,200,255', '190,140,255']); }
    update(dt, game) {
        this.noticePlayer(game, 260);
        const p = game.player, a = this.aggro ? angleTo(this, p) : this.t * 0.4;
        const pulse = Math.max(0, Math.sin(this.t * 3));
        this.vx = Math.cos(a) * (this.aggro ? 70 : 25) * pulse; this.vy = Math.sin(a) * (this.aggro ? 70 : 25) * pulse - 6;
        this.physics(dt, game);
    }
    draw(ctx, time) {
        const pulse = Math.sin(this.t * 3), y = this.y - 6;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, this.x, y, 26, `rgba(${this.col},0.15)`);
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = `rgba(${this.col},0.75)`;
        ctx.beginPath(); ctx.ellipse(this.x, y, 15 - pulse * 2, 11 + pulse * 2, 0, Math.PI, 0); ctx.fill();
        ctx.strokeStyle = `rgba(${this.col},0.7)`; ctx.lineWidth = 2;
        for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(this.x - 9 + i * 6, y); ctx.quadraticCurveTo(this.x - 9 + i * 6 + Math.sin(time * 4 + i) * 5, y + 12, this.x - 9 + i * 6, y + 22); ctx.stroke(); }
        circle(ctx, this.x - 4, y - 4, 1.6, '#1b1b2f'); circle(ctx, this.x + 4, y - 4, 1.6, '#1b1b2f');
        this.drawFlash(ctx, 15, 12);
    }
}
// PUFFPUFF: a little fish. Get close and it PUFFS UP into a spiky ball!
class Puffpuff extends Monster {
    constructor(x, y) { super(x, y); this.r = 12; this.hp = this.maxHp = 3; this.coinDrop = [1, 3]; this.puff = 0; this.dir = 1; }
    update(dt, game) {
        const d = dist(this, game.player);
        const want = d < 120 ? 1 : 0;
        this.puff += (want - this.puff) * Math.min(1, dt * 4);
        this.r = 12 + this.puff * 12;
        this.touchDamage = this.puff > 0.5 ? 1 : 0;
        if (this.puff < 0.3) { this.vx = this.dir * 50; this.vy = Math.sin(this.t * 2) * 15; if (Math.random() < dt * 0.4) this.dir *= -1; }
        else { this.vx *= 0.9; this.vy *= 0.9; }
        if (this.physics(dt, game)) this.dir *= -1;
    }
    draw(ctx, time) {
        const r = this.r, f = this.dir;
        ellipse(ctx, this.x, this.y + r + 4, r, 3, 'rgba(0,0,0,0.15)');
        if (this.puff > 0.4) { ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 2; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(this.x + Math.cos(a) * r, this.y + Math.sin(a) * r); ctx.lineTo(this.x + Math.cos(a) * (r + 6), this.y + Math.sin(a) * (r + 6)); ctx.stroke(); } }
        circle(ctx, this.x, this.y, r, '#ffd27a');
        circle(ctx, this.x + f * r * 0.35, this.y - r * 0.25, Math.max(2, r * 0.22), '#ffffff');
        circle(ctx, this.x + f * r * 0.4, this.y - r * 0.25, Math.max(1.2, r * 0.12), '#1b1b2f');
        ctx.fillStyle = '#ffb347'; ctx.beginPath(); ctx.moveTo(this.x - f * r, this.y); ctx.lineTo(this.x - f * (r + 9), this.y - 6); ctx.lineTo(this.x - f * (r + 9), this.y + 6); ctx.fill();
        this.drawFlash(ctx, r, r);
    }
}
// SNAPJAW: a grumpy crab. It scuttles SIDEWAYS, then snaps.
class Snapjaw extends Monster {
    constructor(x, y) { super(x, y); this.r = 14; this.hp = this.maxHp = 3; this.coinDrop = [1, 3]; this.state = 'walk'; this.timer = rand(1, 2); this.side = 1; }
    update(dt, game) {
        this.noticePlayer(game, 260);
        const p = game.player;
        this.timer -= dt;
        if (this.state === 'walk') {
            this.vx = this.side * 90; this.vy = this.aggro ? Math.sign(p.y - this.y) * 40 : 0;
            if (this.timer <= 0) { this.side *= -1; this.timer = rand(0.8, 1.6); if (this.aggro && dist(this, p) < 220) { this.state = 'snap'; this.timer = 0.5; this.snapA = angleTo(this, p); } }
        } else {
            this.vx = Math.cos(this.snapA) * 260; this.vy = Math.sin(this.snapA) * 260;
            if (this.timer <= 0) { this.state = 'walk'; this.timer = 1.2; }
        }
        if (this.physics(dt, game)) this.side *= -1;
    }
    draw(ctx, time) {
        const s = this.state === 'snap' ? Math.sin(time * 30) * 4 : 0;
        ellipse(ctx, this.x, this.y + 12, 16, 4, 'rgba(0,0,0,0.2)');
        ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 3;
        for (let i = 0; i < 3; i++) for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(this.x + sd * 8, this.y + 2 + i * 3); ctx.lineTo(this.x + sd * (18 + Math.sin(time * 12 + i) * 2), this.y + 8 + i * 3); ctx.stroke(); }
        ellipse(ctx, this.x, this.y, 15, 10, '#e74c3c');
        for (const sd of [-1, 1]) { circle(ctx, this.x + sd * (20 + s), this.y - 8, 6, '#e74c3c'); ctx.fillStyle = '#1b1b2f'; ctx.fillRect(this.x + sd * (20 + s) - 1, this.y - 12, 2, 6); }
        circle(ctx, this.x - 4, this.y - 9, 2.5, '#ffffff'); circle(ctx, this.x + 4, this.y - 9, 2.5, '#ffffff');
        circle(ctx, this.x - 4, this.y - 9, 1.2, '#1b1b2f'); circle(ctx, this.x + 4, this.y - 9, 1.2, '#1b1b2f');
        this.drawFlash(ctx, 15, 10);
    }
}

// ---------- THE KRAKEN ----------
// It lives in the dark at the top of its lair. Only its TENTACLES come at you.
//   SLAM  - a red circle on the sand... then a tentacle bursts up. MOVE!
//   INK   - big black clouds of ink. Can't see in there, and it's slow going!
//   GRAB  - a tentacle grabs a friend. Bonk the tentacle to let them go!
// Bonk the tentacles. When it's run out of tentacles, its HEAD comes down... BONK THE HEAD!
class KrakenTentacle extends Monster {
    constructor(x, y, boss, grab) {
        super(x, y);
        this.r = 18; this.hp = this.maxHp = 3; this.boss = boss; this.countsForGate = false; this.coinDrop = [0, 0];
        this.rise = 0; this.life = grab ? 7 : 4.5; this.grab = grab; this.knockResist = 0; this.touchDamage = 1; this.aggro = true;
    }
    canTouch() { return !this.dead && this.rise > 0.6; }
    canBeHit() { return !this.dead && this.rise > 0.4; }
    update(dt, game) {
        this.t += dt; this.flash -= dt; this.life -= dt;
        this.rise = Math.min(1, this.rise + dt * 3);
        if (this.grab && this.held && !this.held.down) { this.held.x = this.x; this.held.y = this.y - 6; }
        if (this.life <= 0) this.sink(game);
    }
    takeHit(dmg, angle, knock, game) {
        if (!this.canBeHit()) return;
        this.hp -= dmg; this.flash = 0.12;
        this.boss.hurt(dmg * 0.5, game);
        if (this.hp <= 0) { this.boss.tentaclesBonked++; FloatText.add(this.x, this.y - 50, 'BONK!', '#ffe066', 18); this.sink(game); }
    }
    sink(game) {
        if (this.dead) return;
        this.dead = true;
        if (this.held) { FloatText.add(this.held.x, this.held.y - 50, 'FREE!', '#b6ff9e', 16); this.held = null; }
        for (let i = 0; i < 10; i++) Particles.add({ x: this.x + rand(-14, 14), y: this.y, vx: rand(-60, 60), vy: rand(-120, -40), life: 0.8, size: 4, color: 'rgba(220,245,255,0.7)', drag: 2 });
    }
    draw(ctx, time) {
        const h = 70 * this.rise, sway = Math.sin(this.t * 4) * 10;
        ellipse(ctx, this.x, this.y + 6, 22, 8, 'rgba(20,10,30,0.5)');
        ctx.strokeStyle = '#7a3a8a'; ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const k1 = i / 6, k2 = (i + 1) / 6;
            ctx.lineWidth = 22 - i * 3;
            ctx.beginPath(); ctx.moveTo(this.x + sway * k1 * k1, this.y - h * k1); ctx.lineTo(this.x + sway * k2 * k2, this.y - h * k2); ctx.stroke();
        }
        for (let i = 1; i < 5; i++) circle(ctx, this.x + sway * (i / 6) ** 2 + 6, this.y - h * (i / 6), 3, '#e8b4f0');   // suckers
        if (this.flash > 0) { ctx.globalAlpha = 0.6; circle(ctx, this.x, this.y - h / 2, 18, '#ffffff'); ctx.globalAlpha = 1; }
    }
}
class Kraken extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 46; this.hp = this.maxHp = SETTINGS.krakenHealth;
        this.isBoss = true; this.knockResist = 0; this.coinDrop = [15, 22]; this.countsForGate = false; this.touchDamage = 0;
        this.home = { x, y }; this.awake = false; this.slamCD = 2; this.inkCD = 6; this.grabCD = 9; this.slams = []; this.inks = [];
        this.tentaclesBonked = 0; this.state = 'up'; this.timer = 0; this.low = 0;
    }
    wake() { this.awake = true; Sound.play('rumble'); }
    canTouch() { return false; }
    canBeHit() { return !this.dead && this.state === 'down'; }
    hurt(dmg, game) { this.hp -= dmg; if (this.hp <= 0 && !this.dead) this.die(game); }
    takeHit(dmg, angle, knock, game) {
        if (!this.canBeHit()) { FloatText.add(this.x, this.y - 40, 'Too high!', '#9be7ff', 14); return; }
        this.flash = 0.12; this.hurt(dmg * 2, game);
        sparkleBurst(this.x, this.y, '#ffffff', 6);
    }
    update(dt, game) {
        this.t += dt; this.flash -= dt;
        if (!this.awake || this.dead) return;
        const p = game.player, A = game.level.arena, k = this.hp / this.maxHp;
        // down = its head comes down to rest. HIT IT!
        if (this.state === 'up' && this.tentaclesBonked >= 3) { this.state = 'down'; this.timer = 4; this.tentaclesBonked = 0; FloatText.add(this.x, this.y - 70, 'Its HEAD is down! BONK IT!', '#ffe066', 18); Sound.play('thud'); }
        if (this.state === 'down') { this.timer -= dt; this.low = Math.min(1, this.low + dt * 3); if (this.timer <= 0) { this.state = 'up'; } }
        else this.low = Math.max(0, this.low - dt * 2);
        this.y = this.home.y + this.low * 120;
        if (this.state === 'down') return;
        this.slamCD -= dt; this.inkCD -= dt; this.grabCD -= dt;
        if (this.slamCD <= 0) {
            this.slamCD = k < 0.5 ? 1.6 : 2.3;
            const n = k < 0.5 ? 2 : 1;
            for (let i = 0; i < n; i++) this.slams.push({ x: clamp(p.x + rand(-60, 60), A.x1 + 40, A.x2 - 40), y: clamp(p.y + rand(-40, 40), A.y1 + 140, A.y2 - 40), t: 0 });
        }
        for (const s of this.slams) {
            s.t += dt;
            if (s.t > 1.1 && !s.done) {
                s.done = true;
                game.enemies.push(new KrakenTentacle(s.x, s.y, this, false));
                if (dist(p, s) < 44) p.hurt(1, s.x, s.y, game);
                game.shake = Math.max(game.shake, 6); Sound.play('crash');
            }
        }
        this.slams = this.slams.filter((s) => !s.done);
        if (this.inkCD <= 0) {
            this.inkCD = rand(7, 10);
            this.inks.push({ x: clamp(p.x + rand(-80, 80), A.x1 + 60, A.x2 - 60), y: clamp(p.y + rand(-60, 60), A.y1 + 140, A.y2 - 40), r: 10, t: 0 });
            Sound.play('sneeze');
        }
        for (const ink of this.inks) { ink.t += dt; ink.r = Math.min(120, ink.r + dt * 160); if (dist(p, ink) < ink.r * 0.8) p.slowT = Math.max(p.slowT || 0, 0.15); }
        this.inks = this.inks.filter((ink) => ink.t < 6);
        if (this.grabCD <= 0 && game.allies.length) {
            this.grabCD = rand(10, 14);
            const f = pick(game.allies.filter((a) => !a.down));
            if (f) { const t = new KrakenTentacle(f.x, f.y + 4, this, true); t.held = f; game.enemies.push(t); FloatText.add(f.x, f.y - 60, `It GRABBED ${f.name}! Bonk the tentacle!`, '#ff8fa3', 16); Sound.play('yoink'); }
        }
    }
    die(game) {
        this.dead = true;
        for (const e of game.enemies) if (e instanceof KrakenTentacle) e.sink(game);
        Sound.play('win'); game.shake = 14;
        poof(this.x, this.y, 2.5, ['#7a3a8a', '#e8b4f0', '#9be7ff', '#ffffff']);
        game.dropLoot(this);
    }
    drawGround(ctx, time) {
        for (const s of this.slams) {
            const k = Math.min(1, s.t / 1.1);
            ctx.strokeStyle = `rgba(255,60,40,${0.4 + k * 0.5})`; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(s.x, s.y, 44, 0, 7); ctx.stroke();
            ctx.fillStyle = `rgba(255,60,40,${0.12 + k * 0.2})`; ctx.beginPath(); ctx.arc(s.x, s.y, 44 * k, 0, 7); ctx.fill();
        }
    }
    drawInk(ctx) {
        for (const ink of this.inks) {
            const a = Math.min(1, ink.t, (6 - ink.t)) * 0.85;
            for (let i = 0; i < 5; i++) circle(ctx, ink.x + Math.cos(i * 1.3) * ink.r * 0.4, ink.y + Math.sin(i * 1.7) * ink.r * 0.3, ink.r * 0.7, `rgba(10,5,20,${a * 0.5})`);
        }
    }
    draw(ctx, time) {
        if (this.dead) return;
        const x = this.x, y = this.y, look = this.state === 'down' ? 0.3 : 0;
        // a big round head, half in the dark
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, x, y, 80, 'rgba(160,80,200,0.08)');
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = '#5a2a6a';
        ctx.beginPath(); ctx.ellipse(x, y - 20, 60, 56, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#7a3a8a'; ctx.beginPath(); ctx.ellipse(x - 14, y - 40, 26, 18, -0.4, 0, Math.PI * 2); ctx.fill();
        for (const sd of [-1, 1]) {
            circle(ctx, x + sd * 24, y - 6, 14, '#ffe066');
            ctx.fillStyle = '#1b1b2f'; ctx.fillRect(x + sd * 24 - 2.5, y - 16 + look * 10, 5, 20 - look * 12);
            if (this.state === 'down') drawDizzyStars(ctx, x, y - 82, time);
        }
        // little curly tentacles under the head
        ctx.strokeStyle = '#5a2a6a'; ctx.lineWidth = 10; ctx.lineCap = 'round';
        for (let i = 0; i < 5; i++) { const sx = x - 40 + i * 20; ctx.beginPath(); ctx.moveTo(sx, y + 24); ctx.quadraticCurveTo(sx + Math.sin(time * 2 + i) * 14, y + 50, sx + Math.sin(time * 2 + i + 1) * 10, y + 62); ctx.stroke(); }
        this.drawFlash(ctx, 60, 56);
    }
}

// ============================================================
const REEF_THEME = {
    tileChars: '#.ecoSvCDU',
    solid: '#coSC',
    floor: '.',
    groundChars: '.e',
    drawTile(ctx, L, t, tx, ty, px, py, time, gateHint) {
        const v = tileHash(tx, ty);
        if (t === '#') {
            ctx.fillStyle = '#0a1a2a'; ctx.fillRect(px, py, TILE, TILE);
            if (L.tile(tx, ty + 1) !== '#' && L.tile(tx, ty + 1) !== 'D') { ctx.fillStyle = '#1d3a4a'; ctx.fillRect(px, py + 24, TILE, 24); ctx.fillStyle = '#2a5a5a'; if (v % 3 === 0) ctx.fillRect(px + (v % 30), py + 28, 10, 4); }
            return;
        }
        ctx.fillStyle = ['#c9b98a', '#c4b484', '#cebe90'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        if (v % 5 === 0) { ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(px + (v % 30) + 4, py + ((v >> 3) % 30) + 6, 6, 2); }
        if (v % 11 === 0) { ctx.fillStyle = '#e8d4c0'; ctx.beginPath(); ctx.arc(px + 24, py + 30, 5, Math.PI, 0); ctx.fill(); }      // a seashell
        if (L.tile(tx, ty - 1) === '#') { ctx.fillStyle = 'rgba(0,20,40,0.35)'; ctx.fillRect(px, py, TILE, 12); }
        if (t === 'e') {      // seaweed, swaying
            ctx.strokeStyle = '#3a8a4a'; ctx.lineWidth = 4; ctx.lineCap = 'round';
            for (let i = 0; i < 3; i++) { const x = px + 12 + i * 12; ctx.beginPath(); ctx.moveTo(x, py + 46); ctx.quadraticCurveTo(x + Math.sin(time * 1.5 + i + tx) * 10, py + 24, x + Math.sin(time * 1.5 + i + tx + 1) * 6, py + 4); ctx.stroke(); }
        }
        if (t === 'c') {      // CORAL. So many colors.
            const cols = ['#ff6fd8', '#ff9f1c', '#9b6bff', '#ff4d6d', '#ffd23f'];
            ctx.strokeStyle = cols[v % 5]; ctx.lineWidth = 6; ctx.lineCap = 'round';
            for (let i = 0; i < 4; i++) { const a = -Math.PI / 2 + (i - 1.5) * 0.45; ctx.beginPath(); ctx.moveTo(px + 24, py + 44); ctx.lineTo(px + 24 + Math.cos(a) * 26, py + 44 + Math.sin(a) * 36); ctx.stroke(); circle(ctx, px + 24 + Math.cos(a) * 26, py + 44 + Math.sin(a) * 36, 5, cols[(v + 1) % 5]); }
        }
        if (t === 'o') { ellipse(ctx, px + 24, py + 28, 20, 15, '#5a6a6a'); ellipse(ctx, px + 20, py + 22, 10, 5, '#7a8a8a'); }
        if (t === 'S') {      // the sunken ship's hull
            ctx.fillStyle = '#4a3020'; ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = '#3a2416'; for (let i = 0; i < 4; i++) ctx.fillRect(px, py + i * 12, TILE, 2);
            if (v % 4 === 0) { ctx.fillStyle = 'rgba(60,140,80,0.5)'; ctx.fillRect(px + (v % 30), py + 10, 12, 8); }      // seaweed growing on it
            if (L.tile(tx - 1, ty) !== 'S' && L.tile(tx, ty - 1) !== 'S') { rrect(ctx, px + 20, py - 30, 150, 22, 5, 'rgba(20,10,5,0.7)'); outlinedText(ctx, 'SALTY SALLY', px + 95, py - 19, 13, '#e8d4a0'); }
        }
        if (t === 'C') WIDE_THEME.drawChest(ctx, px, py, time, game.progress.chests.includes(`reef:${tx},${ty}`));
        if (t === 'v') {      // a bubble vent
            ellipse(ctx, px + 24, py + 36, 14, 6, '#5a6a6a');
            for (let i = 0; i < 4; i++) { const s = (time * 0.7 + i / 4) % 1; circle(ctx, px + 24 + Math.sin(time * 3 + i) * 6, py + 36 - s * 60, 3 + s * 3, `rgba(220,245,255,${0.7 * (1 - s)})`); }
        }
        if (t === 'D') {      // the coral gate
            if (L.doorLocked) { ctx.fillStyle = '#ff6fd8'; for (let i = 0; i < 4; i++) ctx.fillRect(px + 4 + i * 11, py, 5, TILE); ctx.fillStyle = '#9b6bff'; ctx.fillRect(px, py + 20, TILE, 6); }
        }
        if (t === 'U' && L.tile(tx - 1, ty) !== 'U') { const b = Math.sin(time * 4) * 4; ctx.fillStyle = 'rgba(220,245,255,0.8)'; ctx.beginPath(); ctx.moveTo(px + 60, py + 30 + b); ctx.lineTo(px + 84, py + 30 + b); ctx.lineTo(px + 72, py + 14 + b); ctx.fill(); outlinedText(ctx, 'SWIM UP (back to the pier)', px + 96, py + 42, 11, '#cfe8ff'); }
    },
};

const REEF_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'reef',
    noEmbers: true,          // no fire down here. Not even a little.
    get music() { return game.bossFight ? null : 'reef'; },

    setup(game) {
        const L = game.level = new Level(REEF_1, REEF_THEME);
        const pr = game.progress;
        game.boss = null; game.bossFight = false; game.bossDefeated = !!pr.done.reef;
        L.doorLocked = false;
        game.vents = findTiles(L, 'v').map((t) => ({ x: (t.tx + 0.5) * TILE, y: (t.ty + 0.5) * TILE, cd: 0 }));
        game.chests = findTiles(L, 'C').map((t) => ({ x: (t.tx + 0.5) * TILE, y: (t.ty + 0.5) * TILE, tx: t.tx, ty: t.ty, id: `reef:${t.tx},${t.ty}` }));
        game.surface = tilesCenter(findTiles(L, 'U'));
        for (const m of L.monsterSpawns) {
            let e = null;
            if (m.kind === 'j') e = new Jellybloop(m.x, m.y);
            if (m.kind === 'p') e = new Puffpuff(m.x, m.y);
            if (m.kind === 'k') e = new Snapjaw(m.x, m.y);
            if (e) { e.home = { x: m.x, y: m.y }; e.countsForGate = false; game.enemies.push(e); }
        }
        if (!pr.done.reef) { game.boss = new Kraken(L.bossSpawn.x, L.bossSpawn.y - 60); game.enemies.push(game.boss); }
        game.pickups = L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
    },

    onEnter(game) {
        const pr = game.progress;
        if (!pr.seen.reefArrive) { pr.seen.reefArrive = true; game.save(); Dialog.start(STORY.reefArrive, () => game.showBanner('THE REEF', 'The one place in the world with NO fire', 3)); }
        else game.showBanner('THE REEF', pr.done.reef ? 'Quiet down here now.' : 'Something big lives at the bottom...', 2.5);
    },

    retry(game) {
        const L = game.level, old = game.player;
        if (game.checkpoint === 'boss' && !game.progress.done.reef) {
            game.makeHero(L.doorCheckpoint);
            for (const a of game.allies) a.teleportTo(game.player);
            game.enemies = game.enemies.filter((e) => !e.isBoss && !(e instanceof KrakenTentacle));
            game.boss = new Kraken(L.bossSpawn.x, L.bossSpawn.y - 60); game.enemies.push(game.boss);
            game.shots = []; L.doorLocked = false; game.bossFight = false;
            Particles.list = []; FloatText.list = [];
            game.snapCamera(); game.state = 'play';
            game.showBanner('TRY AGAIN!', 'Bonk the tentacles... then bonk the HEAD!', 3);
            return true;
        }
        game.makeHero(L.playerStart); game.player.special = old.special;
        for (const a of game.allies) a.teleportTo(game.player);
        game.shots = []; game.snapCamera(); game.state = 'play';
        return true;
    },

    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress;
        // bubbles everywhere
        if (Math.random() < dt * 6) Particles.add({ x: game.cam.x + rand(0, VIEW_W), y: game.cam.y + VIEW_H + 10, vx: rand(-10, 10), vy: rand(-90, -50), life: 8, size: rand(2, 4), color: 'rgba(220,245,255,0.5)', drag: 0 });
        if (p.moving && Math.random() < dt * 8) Particles.add({ x: p.x + rand(-6, 6), y: p.y - 24, vx: rand(-10, 10), vy: -70, life: 1.2, size: 3, color: 'rgba(220,245,255,0.7)', drag: 0 });
        if (game.cinematic) return;
        leashMonsters(game, dt);
        // bubble vents: swim through for a heart
        for (const vt of game.vents) {
            vt.cd -= dt;
            if (vt.cd <= 0 && dist(vt, p) < 40) { vt.cd = 20; p.heal(1); healFriends(game, 1, true); Sound.play('heart'); FloatText.add(p.x, p.y - 44, 'Fresh air! +1 heart', '#9be7ff', 16); }
        }
        // the kraken's lair
        if (game.boss && !game.bossFight && !game.bossDefeated && L.inArena(p.x, p.y, p.r)) {
            game.bossFight = true; game.checkpoint = 'boss'; L.doorLocked = true;
            for (const a of game.allies) if (!L.inArena(a.x, a.y)) a.teleportTo(p);
            if (!L.inArena(game.dog.x, game.dog.y)) game.dog.teleportTo(p);
            game.cinematic = true;
            Dialog.start(STORY.krakenWakes, () => { game.cinematic = false; game.boss.wake(); });
        }
        if (game.bossFight && game.boss && game.boss.dead && !game.bossDefeated) {
            game.bossDefeated = true; game.bossFight = false; L.doorLocked = false;
            game.cinematic = true;
            Dialog.start(STORY.krakenWin, () => {
                pr.done.reef = true;
                if (!pr.weapons.includes('trident')) pr.weapons.push('trident');
                game.equipWeapon('trident');
                game.save();
                game.cinematic = false;
                Sound.play('powerup');
                game.showBanner('YOU GOT THE SEA TRIDENT!', 'Three prongs: hits EVERY bad guy in front of you. TAB to switch weapons.', 4.5);
            });
        }
        if (L.tileAt(p.x, p.y - 20) === 'U') { game.save(); game.enterArea('harbor', 'dive'); return; }
        game.prompt = null;
        for (const c of game.chests) {
            if (pr.chests.includes(c.id) || dist(c, p) > 75) continue;
            game.prompt = { x: c.x, y: c.y - 40, text: 'ENTER = open the treasure chest!' };
            if (Input.hit('enter')) WIDE_AREA.openChest(game, c);
            return;
        }
    },

    drawGround(ctx, game) { if (game.boss && !game.boss.dead) game.boss.drawGround(ctx, game.time); },
    drawAbove(ctx, game) {
        if (game.boss && !game.boss.dead) game.boss.drawInk(ctx);
        // everybody wears a bubble helmet down here. Even Sparky.
        for (const f of [game.player, game.dog, ...game.allies]) {
            if (!f || f.away) continue;
            ctx.strokeStyle = 'rgba(220,245,255,0.6)'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(f.x, f.y - (f === game.dog ? 8 : 26), f === game.dog ? 14 : 16, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = 'rgba(220,245,255,0.12)'; ctx.fill();
        }
    },
    // blue water and wavy light coming down from above
    drawOverlay(ctx, game) {
        const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
        g.addColorStop(0, 'rgba(60,170,220,0.28)'); g.addColorStop(1, 'rgba(10,30,70,0.5)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 6; i++) {
            const x = ((i * 190 + game.time * 20) % (VIEW_W + 200)) - 100;
            ctx.fillStyle = `rgba(200,240,255,${0.04 + Math.sin(game.time + i) * 0.02})`;
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 60, 0); ctx.lineTo(x + 140, VIEW_H); ctx.lineTo(x + 40, VIEW_H); ctx.fill();
        }
        ctx.globalCompositeOperation = 'source-over';
    },
    gateHint() { return false; },
    goal(game) {
        if (game.bossFight) return 'Bonk the TENTACLES... then bonk the HEAD!';
        if (game.progress.done.reef) return 'Swim back UP to the pier';
        return 'Explore the reef! (The Kraken lives at the bottom...)';
    },
    drawHud(ctx, game) {
        const b = game.boss;
        if (game.bossFight && b && !b.dead) drawBossBar(ctx, 'THE KRAKEN', Math.max(0, b.hp), b.maxHp, '#9b6bff');
        else if (game.progress.done.reef && game.surface) drawPointer(ctx, game, game.surface, 'Up', '#9be7ff');
    },
    win() { return { title: '', lines: [] }; },
};
