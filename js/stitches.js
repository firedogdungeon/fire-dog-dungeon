// ============================================================
//  STITCHES.JS - STITCHES, a ghost mini-boss (Raf drew him!)
//
//  Way up in the quiet north-west nook of the Wide Open there's a
//  hole in the rock... SEWN SHUT with big criss-cross stitches.
//  Behind it lives STITCHES: a round little ghost with a curly
//  tail, whose mouth is stitched closed. All he can say is "Mmmf!"
//
//  He's TOUGH. His attacks:
//    NEEDLES  - he flings a fan of big sewing needles at you
//    STITCH-UP - thread lines get sewn across the floor (dotted
//                line = warning!). Then he YANKS them tight. Get off!
//    MMMPH!   - he puffs up and lets out a muffled SHOUT: a ring
//               that rolls outward. Find the GAP in the ring!
//    COPYCATS - (when he's hurt) he splits into three. Only the real
//               one is solid. The fakes go POP.
//  Every time he gets really hurt, a stitch pops off his mouth.
//
//  SECRET: he's a GHOST. Your attacks go right through him...
//  unless you use JUPITER. Her Moonbeam makes him SOLID for a few
//  seconds (then everybody can hit him), and her sparkles sting him.
//  RULE: you can't even get IN until Jupiter is in your party. The
//  stitches are magic thread, and only she can undo them.
//
//  Beat him: the last stitch pops... and he can TALK again.
//  He gives you 100 coins he's been sitting on for 99 years.
// ============================================================

const STITCH_HOLE = [8, 1];          // a little nook at the top of the north-west cave (Wide Open tiles)
const canMeetStitches = (pr) => pr.done.stitches || pr.party.includes('jupiter');      // no Jupiter? the hole stays sewn shut
const STITCH_1 = [
    '##########################',
    '##########....############',
    '#######..............#####',
    '#####..................###',
    '####....................##',
    '###.....o..........o.....#',
    '##........................',
    '##...........F...........#',
    '##........................',
    '###.......................',
    '###.....o..........o.....#',
    '####....................##',
    '#####..................###',
    '#######......P.......#####',
    '###########..XX..#########',
    '##########################',
];
for (let i = 0; i < STITCH_1.length; i++) STITCH_1[i] = STITCH_1[i].padEnd(26, '#').replace(/\.$/, '#');

const STITCH_GHOST = '#e9f6f3', STITCH_SHADE = '#a9c4cf', STITCH_THREAD = '#3a2a4a';

// Draw Stitches (also used for his talking picture).
//   pops = how many stitches have popped off (0-4).  puff = 0-1 (about to SHOUT)
function drawStitches(ctx, x, y, s, time, o = {}) {
    const pops = o.pops || 0, puff = o.puff || 0, free = o.free, alpha = o.alpha === undefined ? 1 : o.alpha;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + puff * 0.15), s * (1 + puff * 0.1));
    if (puff) ctx.translate(Math.sin(time * 60) * 2 * puff, 0);
    ctx.globalAlpha = alpha;
    ctx.globalCompositeOperation = 'lighter';
    circle(ctx, 0, -20, 70, `rgba(160,230,220,${0.12 + Math.sin(time * 3) * 0.04})`);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = alpha * 0.93;
    // the body: a round head that swoops down into a CURLY tail (like Raf drew)
    const wig = Math.sin(time * 4) * 4;
    ctx.fillStyle = STITCH_GHOST;
    ctx.beginPath();
    ctx.moveTo(-36, -36);
    ctx.arc(0, -36, 36, Math.PI, 0);
    ctx.quadraticCurveTo(40, 6, 16, 30);
    ctx.quadraticCurveTo(-6, 52 + wig, -32, 40 + wig);
    ctx.quadraticCurveTo(-50, 30 + wig, -36, 20 + wig);
    ctx.quadraticCurveTo(-22, 14, -30, 2);
    ctx.quadraticCurveTo(-38, -14, -36, -36);
    ctx.fill();
    ctx.strokeStyle = STITCH_SHADE; ctx.lineWidth = 3; ctx.stroke();
    // a soft shadow along the right side
    ctx.fillStyle = 'rgba(150,190,205,0.35)';
    ctx.beginPath(); ctx.moveTo(30, -40); ctx.quadraticCurveTo(38, 0, 14, 28); ctx.quadraticCurveTo(26, -4, 22, -40); ctx.fill();
    ctx.globalAlpha = alpha;
    // eyes: two little dark dots (with a twinkle)
    for (const ex of [-12, 10]) { circle(ctx, ex, -46, 4.5, '#1b1626'); circle(ctx, ex + 1.5, -47.5, 1.4, '#ffffff'); }
    if (puff > 0.3) { circle(ctx, -24, -30, 6, 'rgba(255,140,170,0.5)'); circle(ctx, 22, -30, 6, 'rgba(255,140,170,0.5)'); }   // red cheeks
    // the mouth
    if (free) {
        ellipse(ctx, 0, -22, 12, 9, '#3a1a2a'); ellipse(ctx, 0, -17, 7, 4, '#e86a7a');
        ctx.strokeStyle = STITCH_THREAD; ctx.lineWidth = 1.5;
        for (const sx of [-16, 16]) { ctx.beginPath(); ctx.moveTo(sx, -26); ctx.lineTo(sx + (sx < 0 ? -3 : 3), -18); ctx.stroke(); }    // little leftover thread ends
    } else {
        ctx.strokeStyle = STITCH_THREAD; ctx.lineWidth = 3; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-18, -22 - puff * 2); ctx.quadraticCurveTo(0, -18 + puff * 4, 20, -22 - puff * 2); ctx.stroke();
        ctx.lineWidth = 2.5;
        for (let i = 0; i < 4; i++) {
            const sx = -12 + i * 8;
            if (i < pops) { ctx.globalAlpha = alpha * 0.35; ctx.beginPath(); ctx.moveTo(sx - 1, -20); ctx.lineTo(sx + 1, -24); ctx.stroke(); ctx.globalAlpha = alpha; continue; }   // a popped stitch: just a bit of fuzz
            ctx.beginPath(); ctx.moveTo(sx, -28); ctx.lineTo(sx, -14); ctx.stroke();
        }
    }
    ctx.restore();
}

// a needle flying at you (a Shot with kind 'needle': drawn in people.js)

// a COPYCAT: looks just like him. One bonk and it pops.
class StitchFake extends Monster {
    constructor(x, y, boss) { super(x, y); this.r = 28; this.hp = this.maxHp = 1; this.coinDrop = [0, 0]; this.countsForGate = false; this.aggro = true; this.boss = boss; this.touchDamage = 1; this.knockResist = 0; this.heartChance = 0; }
    update(dt, game) {
        if (this.boss.dead || this.boss.state !== 'split') { this.dead = true; poof(this.x, this.y - 20, 0.8, [STITCH_GHOST, STITCH_SHADE]); return; }
        const p = game.player, a = angleTo(this, p);
        this.vx = Math.cos(a + 1.2) * 70; this.vy = Math.sin(a + 1.2) * 70;
        this.physics(dt, game);
    }
    die(game) { this.dead = true; poof(this.x, this.y - 20, 1, [STITCH_GHOST, '#ffffff']); Sound.play('poof'); FloatText.add(this.x, this.y - 70, pick(['*Mm-hm-hm!*', 'FAKE!', '*muffled giggle*']), '#c9f2ec', 15); }
    draw(ctx, time) { drawStitches(ctx, this.x, this.y - 10 + Math.sin(this.t * 3) * 5, 0.8, time, { pops: this.boss.pops }); this.drawFlash(ctx, 28, 34); }
}

class StitchesBoss extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 36; this.hp = this.maxHp = SETTINGS.stitchesHealth;
        this.isBoss = true; this.isMiniBoss = true; this.knockResist = 0.15; this.coinDrop = [6, 10]; this.countsForGate = false; this.touchDamage = 1;
        this.awake = false; this.state = 'float'; this.timer = 0; this.cd = 2; this.pops = 0; this.lines = []; this.rings = []; this.puff = 0; this.splitDone = 0;
    }
    get rage() { return this.hp / this.maxHp < 0.25; }
    canBeHit() { return !this.dead && this.awake && !this.freed; }
    canTouch() { return !this.dead && this.awake && !this.freed && this.state !== 'split'; }
    takeHit(dmg, angle, knock, game) {
        if (!this.canBeHit()) return;
        // SECRET: he's a ghost. Only JUPITER's magic can touch him...
        // and her Moonbeam makes him SOLID for a little while.
        if (this.state === 'split') { this.state = 'float'; this.cd = 1.4; this.stunT = 1; FloatText.add(this.x, this.y - 80, 'Found him!', '#ffe066', 18); }
        if (!game.spellHit && !(this.solidT > 0)) {
            if (!this.passMsgT || game.time > this.passMsgT) { this.passMsgT = game.time + 1.4; FloatText.add(this.x, this.y - 90, game.progress.party.includes('jupiter') ? 'Right THROUGH him! Use JUPITER\'s Moonbeam!' : 'Right THROUGH him! He\'s a GHOST... maybe MAGIC would work?', '#c9f2ec', 15); }
            return;
        }
        if (game.spellHit) {
            if (game.spellHit === 'beam') { this.solidT = SETTINGS.stitchesSolidTime; FloatText.add(this.x, this.y - 120, 'SOLID! HIT HIM!', '#ffe066', 22); }
            dmg *= game.spellHit === 'orb' ? 4 : 2;
            FloatText.add(this.x, this.y - 90, pick(['MMMF!! (that STINGS!)', '*a very muffled OW*', 'MMF-MM!!']), '#d8b4ff', 18);
            for (let i = 0; i < 12; i++) Particles.add({ x: this.x, y: this.y - 30, vx: rand(-180, 180), vy: rand(-200, 20), life: 0.8, size: 4, color: pick(['#d8b4ff', '#ffffff', '#ffe066']), drag: 2, glow: true });
        }
        super.takeHit(dmg, angle, knock, game);
        const want = Math.min(4, Math.floor((1 - this.hp / this.maxHp) * 4 + 0.001));
        while (!this.dead && !this.freed && this.pops < Math.min(3, want)) {          // POP! a stitch flies off
            this.pops++;
            Sound.play('squeak');
            FloatText.add(this.x + 12, this.y - 70, 'POP!', '#ffffff', 22);
            for (let i = 0; i < 8; i++) Particles.add({ x: this.x + 4, y: this.y - 32, vx: rand(-160, 160), vy: rand(-220, -60), life: 0.9, size: 3, color: STITCH_THREAD, drag: 1.5 });
            if (this.pops === 3) FloatText.add(this.x, this.y - 110, '*MMMMMFFF!!!* (he looks FURIOUS)', '#ff8fa3', 16);
        }
    }
    die(game) {
        // not gone! The last stitch pops... and he's FREE.
        this.freed = true; this.hp = 0; this.pops = 4; this.state = 'freed'; this.lines = []; this.rings = [];
        Sound.play('freed'); game.shake = 10;
        for (let i = 0; i < 30; i++) Particles.add({ x: this.x, y: this.y - 30, vx: rand(-260, 260), vy: rand(-300, 0), life: 1.2, size: 4, color: pick([STITCH_THREAD, '#ffffff', '#c9f2ec']), drag: 1.5 });
        for (const e of game.enemies) if (e instanceof StitchFake) e.dead = true;
        game.shots = game.shots.filter((s) => s.team !== 'bad');
        game.dropLoot(this);
    }
    update(dt, game) {
        this.t += dt; this.flash -= dt; this.timer -= dt; this.stunT = (this.stunT || 0) - dt; this.solidT = (this.solidT || 0) - dt;
        if (this.freed || !this.awake) { this.vx = this.vy = 0; this.kx *= 0.9; this.ky *= 0.9; return; }
        const p = game.player, a = angleTo(this, p), d = dist(this, p), fast = this.rage ? 0.7 : 1;
        this.cd -= dt;
        // the thread lines: warning, then YANK
        for (const l of this.lines) {
            l.t += dt;
            if (!l.hit && l.t >= l.warn) {
                l.hit = true; Sound.play('whoosh');
                const A = { x: l.x1, y: l.y1 }, B = { x: l.x2, y: l.y2 };
                if (distToSegment(p, A, B) < p.r + 9) p.hurt(2, p.x - (l.y2 - l.y1) * 0.01, p.y + (l.x2 - l.x1) * 0.01, game);
                for (const f of partyFriends(game)) if (distToSegment(f, A, B) < f.r + 9) hurtFriend(f, 1, f.x, f.y - 10, game);
            }
        }
        this.lines = this.lines.filter((l) => l.t < l.warn + 0.35);
        // the shout rings: roll outward. The GAP is safe.
        for (const r of this.rings) {
            if (r.delay > 0) { r.delay -= dt; continue; }
            r.R += 380 * dt;
            const pd = dist(r, p);
            if (!r.hitP && Math.abs(pd - r.R) < 16 && Math.abs(angleDiff(angleTo(r, p), r.gap)) > r.gw / 2) { r.hitP = true; p.hurt(2, r.x, r.y, game); }
        }
        this.rings = this.rings.filter((r) => r.R < 900);
        this.vx = this.vy = 0;
        if (this.stunT > 0) { this.physics(dt, game); return; }
        switch (this.state) {
            case 'float': {
                // drift around you at a distance (a ghostly circle-dance)
                const want = 210, side = Math.sin(this.t * 0.5) > 0 ? 1 : -1;
                const push = d < want ? -1 : d > want + 60 ? 1 : 0;
                this.vx = Math.cos(a) * 90 * push + Math.cos(a + side * Math.PI / 2) * 70;
                this.vy = Math.sin(a) * 90 * push + Math.sin(a + side * Math.PI / 2) * 70;
                if (this.cd <= 0) {
                    const opts = ['needles', 'needles', 'sew', 'shout'];
                    if (this.hp / this.maxHp < 0.6 && game.time > this.splitDone) opts.push('split', 'split');
                    const m = pick(opts);
                    if (m === 'needles') { this.state = 'needles'; this.timer = 0.55 * fast; this.volleys = this.rage ? 2 : 1; Sound.play('charge'); }
                    if (m === 'sew') this.startSew(game);
                    if (m === 'shout') { this.state = 'puff'; this.timer = 1.1 * fast; Sound.play('moan'); }
                    if (m === 'split') this.startSplit(game);
                }
                break;
            }
            case 'needles':
                if (this.timer <= 0) {
                    const n = this.rage ? 7 : 5, spread = 0.26;
                    for (let i = 0; i < n; i++) {
                        const q = a + (i - (n - 1) / 2) * spread;
                        game.shots.push(new Shot(this.x + Math.cos(q) * 30, this.y - 20 + Math.sin(q) * 30, q, { speed: 330, team: 'bad', damage: 1, kind: 'needle', r: 8, life: 2.6, color: '#dfe6ee' }));
                    }
                    Sound.play('pew');
                    this.volleys--;
                    if (this.volleys > 0) this.timer = 0.45; else { this.state = 'float'; this.cd = rand(1.3, 1.9) * fast; }
                }
                break;
            case 'sew': if (this.timer <= 0) { this.state = 'float'; this.cd = rand(1.2, 1.8) * fast; } break;
            case 'puff':
                this.puff = 1 - Math.max(0, this.timer) / (1.1 * fast);
                if (this.timer <= 0) {
                    this.puff = 0; this.state = 'float'; this.cd = rand(1.6, 2.2) * fast;
                    Sound.play('boo'); game.shake = 12;
                    FloatText.add(this.x, this.y - 90, 'MMMMMMPH!!', '#ffffff', 26);
                    const n = this.rage ? 2 : 1;
                    for (let i = 0; i < n; i++) this.rings.push({ x: this.x, y: this.y, R: 30, gap: rand(0, Math.PI * 2), gw: 0.95, delay: i * 0.75 });
                }
                break;
            case 'split':
                this.vx = Math.cos(a + 1.2) * 70; this.vy = Math.sin(a + 1.2) * 70;
                this.splitShot -= dt;
                if (this.splitShot <= 0) {
                    this.splitShot = 1.7;
                    for (const g of [this, ...game.enemies.filter((e) => e instanceof StitchFake && !e.dead)]) {
                        const q = angleTo(g, p);
                        for (const o of [-0.2, 0.2]) game.shots.push(new Shot(g.x, g.y - 20, q + o, { speed: 260, team: 'bad', damage: 1, kind: 'needle', r: 8, life: 2.6, color: '#dfe6ee' }));
                    }
                    Sound.play('pew');
                }
                if (this.timer <= 0 || !game.enemies.some((e) => e instanceof StitchFake && !e.dead)) { this.state = 'float'; this.cd = 1.2; }
                break;
        }
        this.physics(dt, game);
    }
    startSew(game) {
        const p = game.player, A = game.level.arena, n = this.rage ? 5 : 3, warn = this.rage ? 0.95 : 1.15;
        this.state = 'sew'; this.timer = warn + 0.3;
        for (let i = 0; i < n; i++) {
            // each thread passes close to you, at a different angle
            const q = rand(0, Math.PI), ox = p.x + rand(-60, 60), oy = p.y + rand(-50, 50), L = 1200;
            this.lines.push({ x1: ox - Math.cos(q) * L, y1: oy - Math.sin(q) * L, x2: ox + Math.cos(q) * L, y2: oy + Math.sin(q) * L, t: -i * 0.12, warn, ax: A });
        }
        Sound.play('creak');
    }
    startSplit(game) {
        const A = game.level.arena;
        this.state = 'split'; this.timer = 7; this.splitShot = 1; this.splitDone = game.time + 14;
        Sound.play('whoosh'); poof(this.x, this.y - 20, 1.4, [STITCH_GHOST, STITCH_SHADE]);
        const spots = [0, 1, 2].map((i) => { const q = i * 2.094 + rand(0, 1); return { x: clamp(game.player.x + Math.cos(q) * 230, A.x1 + 60, A.x2 - 60), y: clamp(game.player.y + Math.sin(q) * 180, A.y1 + 60, A.y2 - 60) }; });
        const real = randInt(0, 2);
        spots.forEach((s, i) => { if (i === real) { this.x = s.x; this.y = s.y; } else game.enemies.push(new StitchFake(s.x, s.y, this)); });
        FloatText.add(this.x, this.y - 90, '*Mm-hm-hm!*', '#c9f2ec', 16);
    }
    drawGround(ctx, time) {
        for (const l of this.lines) {
            if (l.t < 0) continue;
            const k = Math.min(1, l.t / l.warn);
            ctx.save();
            if (!l.hit) {
                ctx.strokeStyle = `rgba(255,70,60,${0.35 + k * 0.5})`; ctx.lineWidth = 3; ctx.setLineDash([10, 9]);
                ctx.beginPath(); ctx.moveTo(l.x1, l.y1); ctx.lineTo(l.x2, l.y2); ctx.stroke();
                // the needle zipping along, sewing it in
                const nx = l.x1 + (l.x2 - l.x1) * (0.3 + k * 0.4), ny = l.y1 + (l.y2 - l.y1) * (0.3 + k * 0.4);
                ctx.setLineDash([]); ctx.translate(nx, ny); ctx.rotate(Math.atan2(l.y2 - l.y1, l.x2 - l.x1)); ctx.fillStyle = '#dfe6ee'; ctx.fillRect(-14, -2, 28, 4);
            } else {
                ctx.strokeStyle = `rgba(80,50,110,${1 - (l.t - l.warn) / 0.35})`; ctx.lineWidth = 7;
                ctx.beginPath(); ctx.moveTo(l.x1, l.y1); ctx.lineTo(l.x2, l.y2); ctx.stroke();
            }
            ctx.restore();
        }
        if (this.state === 'puff') {
            ctx.strokeStyle = `rgba(255,70,60,${0.4 + Math.sin(time * 25) * 0.25})`; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(this.x, this.y, 50 + this.puff * 30, 0, Math.PI * 2); ctx.stroke();
        }
        for (const r of this.rings) {
            if (r.delay > 0) {          // (the next ring's gap is shown early, so you can get ready)
                ctx.strokeStyle = 'rgba(182,255,158,0.5)'; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.arc(r.x, r.y, 60, r.gap - r.gw / 2, r.gap + r.gw / 2); ctx.stroke();
                continue;
            }
            ctx.strokeStyle = 'rgba(233,246,243,0.85)'; ctx.lineWidth = 22;
            ctx.beginPath(); ctx.arc(r.x, r.y, r.R, r.gap + r.gw / 2, r.gap - r.gw / 2 + Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = 'rgba(255,90,90,0.6)'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(r.x, r.y, r.R, r.gap + r.gw / 2, r.gap - r.gw / 2 + Math.PI * 2); ctx.stroke();
            // the gap: little green arrows pointing at it
            const gx = r.x + Math.cos(r.gap) * r.R, gy = r.y + Math.sin(r.gap) * r.R;
            outlinedText(ctx, 'GAP', gx, gy, 14, '#b6ff9e');
        }
    }
    draw(ctx, time) {
        const y = this.y - 14 + Math.sin(this.t * 2.2) * 6, solid = this.solidT > 0 || this.freed || !this.awake;
        if (this.solidT > 0) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, this.x, y - 20, 64, `rgba(216,180,255,${0.25 + Math.sin(time * 12) * 0.08})`); ctx.globalCompositeOperation = 'source-over'; }
        drawStitches(ctx, this.x, y, 1.3, time, { pops: this.pops, puff: this.puff, free: this.freed, alpha: solid ? 1 : 0.55 });
        if (this.solidT > 0 && !this.freed) outlinedText(ctx, `SOLID! HIT HIM! ${Math.ceil(this.solidT)}`, this.x, y - 112, 15, '#ffe066');
        if (this.state === 'needles' && !this.freed) {       // needles fanned out, about to fly
            for (let i = 0; i < 5; i++) { const q = angleTo(this, game.player) + (i - 2) * 0.26; ctx.save(); ctx.translate(this.x + Math.cos(q) * 46, y - 20 + Math.sin(q) * 46); ctx.rotate(q); ctx.fillStyle = '#dfe6ee'; ctx.fillRect(-10, -1.5, 20, 3); ctx.restore(); }
        }
        if (this.stunT > 0) outlinedText(ctx, '@_@', this.x, y - 70, 16, '#ffe066');
        if ((this.state === 'puff' || this.state === 'sew') && !this.freed) outlinedText(ctx, '!', this.x, y - 80, 30, '#ff5e3a');
        this.drawFlash(ctx, 34, 40);
    }
}

const STITCH_THEME = {
    tileChars: '#.oX',
    solid: '#o',
    floor: '.',
    groundChars: '.',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#') {
            ctx.fillStyle = '#1c2230'; ctx.fillRect(px, py, TILE, TILE);
            if (L.tile(tx, ty + 1) !== '#' && ty < L.h - 1) { ctx.fillStyle = '#2b3446'; ctx.fillRect(px, py + 20, TILE, 28); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(px, py + 44, TILE, 4); }
            // loose threads, hanging off the walls
            if (v % 5 === 0 && L.tile(tx, ty + 1) !== '#') { ctx.strokeStyle = ['#c0392b', '#7fd3ff', '#ffe066', '#b48cff'][v % 4]; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(px + 10 + v % 25, py + 40); ctx.quadraticCurveTo(px + 20 + v % 20, py + 60 + Math.sin(time + v) * 3, px + 14 + v % 25, py + 74); ctx.stroke(); }
            return;
        }
        ctx.fillStyle = ['#283041', '#262e3e', '#2a3244'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        // buttons scattered on the floor (LOTS of buttons)
        if (v % 7 === 0) { const bx = px + 8 + v % 30, by = py + 8 + (v >> 3) % 30, c = ['#e86a7a', '#7fd3ff', '#ffe066', '#b6ff9e'][v % 4]; circle(ctx, bx, by, 4, c); circle(ctx, bx - 1.2, by, 0.9, '#1c2230'); circle(ctx, bx + 1.2, by, 0.9, '#1c2230'); }
        if (t === 'o') { ellipse(ctx, px + 24, py + 36, 22, 8, 'rgba(0,0,0,0.3)'); ctx.fillStyle = '#4a5468'; ctx.beginPath(); ctx.ellipse(px + 24, py + 22, 20, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#5a6478'; ctx.beginPath(); ctx.ellipse(px + 18, py + 14, 8, 6, 0, 0, Math.PI * 2); ctx.fill(); }
        if (t === 'X' && L.tile(tx - 1, ty) !== 'X') outlinedText(ctx, 'OUT', px + 48, py + 24, 12, '#9be7ff');
    },
};

// ---- the words ----
Object.assign(SPEAKERS, {
    stitchesM: { name: 'Stitches', drawPic: (ctx, px, py, t) => { ctx.fillStyle = '#1c2230'; ctx.fillRect(px - 70, py - 70, 140, 140); drawStitches(ctx, px + 4, py + 44, 1.25, t, { pops: (game.boss && game.boss.pops) || 0 }); } },
    stitches: { name: 'Stitches', drawPic: (ctx, px, py, t) => { ctx.fillStyle = '#1c2230'; ctx.fillRect(px - 70, py - 70, 140, 140); drawStitches(ctx, px + 4, py + 44, 1.25, t, { free: true }); } },
});
Object.assign(STORY, {
    stitchDoor: [
        ['narrator', 'A hole in the rock... sewn SHUT. Big, thick, criss-cross stitches, like a giant tried to fix a sock.'],
        ['lizard', 'Who sews a CAVE closed?'],
        ['narrator', 'From the other side comes a long, sad, muffled hum. "Mmmmmmmmm..."'],
        ['hero', '...Somebody\'s in there.'],
    ],
    stitchLocked: [
        ['hero', '*cuts a stitch* ...Hey. It sewed itself right back up!'],
        ['lizard', 'That is MAGIC thread. I am not touching it. I have very delicate fingers.'],
        ['narrator', 'You need a friend who knows MAGIC. Come back when you find one!'],
    ],
    stitchOpen: [
        ['jupiter', 'Ooh, magic thread! Grandpa taught me this one. Okay okay okay... UN-sew!'],
        ['narrator', 'The stitches wiggle, and wiggle... and slide right out. (It only took her three tries.)'],
    ],
    stitchMeet: [
        ['narrator', 'A round little cavern. Buttons all over the floor. Loose thread hanging off every wall. And in the middle: a ghost. His mouth is stitched shut.'],
        ['stitchesM', 'Mmf! MMF mmf mm-MMMF!!'],
        ['lizard', 'I don\'t speak... whatever that is.'],
        ['hero', 'I think he wants us to leave.'],
        ['stitchesM', '*shakes his head SO hard* MMMF! *points at his stitches... then at your sword*'],
        ['hero', '...Oh. You want a fight.'],
        ['stitchesM', '*nods so fast he spins all the way around*'],
    ],
    stitchJupiterHint: [
        ['jupiter', '*whispering* You can\'t hit a ghost with a sword. It goes right through. But MAGIC... magic makes them solid.'],
        ['jupiter', 'Let me Moonbeam him. Then you hit him while he\'s solid!'],
    ],
    stitchAgain: [
        ['stitchesM', '*cracks his knuckles. Ghost knuckles. It doesn\'t make a sound.* Mmf.'],
    ],
    stitchWin: [
        ['narrator', 'The very last stitch wobbles... and POPS.'],
        ['stitches', '...Oh. OH. Oh my GOSH. Words! I have WORDS again!'],
        ['stitches', 'Do you know how long I\'ve been in here? Ninety-nine years. I counted. Very quietly.'],
        ['lizard', 'Who sewed your mouth shut?'],
        ['stitches', 'I did. I told a joke so loud the ceiling fell in. So I sewed it up to be safe... and then I dropped the scissors down a crack.'],
        ['stitches', 'You can\'t pop your own stitches. You need somebody to knock them loose. Somebody really, REALLY good at fighting. Thank you!'],
        ['stitches', 'Here. Ninety-nine years of coins that fell down that hole. I couldn\'t even TELL anybody they were here.'],
        ['narrator', 'YOU GOT 100 COINS!'],
        ['stitches', 'Want to hear the joke? ...No. Better not. Come back and visit! I\'m VERY good at talking now.'],
    ],
});
const STITCH_CHAT = [
    [['stitches', 'Hello hello HELLO! Sorry. I\'m still catching up on talking.']],
    [['stitches', 'Why did the ghost go to the party? For the BOO-fet! ...That\'s NOT the loud one. The loud one\'s dangerous.']],
    [['stitches', 'I\'ve been counting buttons. Four thousand and twelve. One of them is a cookie.']],
    [['stitches', 'If you ever need a cave sewn shut, I am NOT your ghost. Never again.']],
];

const STITCH_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'dark',
    noNudge: true,
    noEmbers: true,
    get music() { return game.bossFight ? 'boss' : 'spooky'; },

    setup(game) {
        const L = game.level = new Level(STITCH_1, STITCH_THEME);
        const pr = game.progress;
        L.arena = { x1: TILE * 2, y1: TILE * 2, x2: (L.w - 2) * TILE, y2: (L.h - 2) * TILE };
        game.boss = new StitchesBoss(L.bossSpawn.x, L.bossSpawn.y);
        if (pr.done.stitches) { game.boss.freed = true; game.boss.state = 'freed'; game.boss.pops = 4; }
        game.enemies.push(game.boss);
        game.bossFight = false;
    },

    onEnter(game) {
        const pr = game.progress;
        if (pr.done.stitches) { game.showBanner('STITCHES\' CAVE', 'Buttons, thread... and one VERY chatty ghost.', 2.5); return; }
        game.cinematic = true;
        const lines = pr.seen.stitchMet ? [...STORY.stitchAgain] : [...STORY.stitchMeet];
        lines.push(...STORY.stitchJupiterHint);
        Dialog.start(lines, () => {
            pr.seen.stitchMet = true; game.save();
            game.cinematic = false; game.bossFight = true; game.boss.awake = true; game.checkpoint = 'boss';
            game.showBanner('STITCHES', 'JUPITER\'s Moonbeam makes him SOLID. Then HIT HIM!', 4.5);
        });
    },

    retry(game) {
        if (game.progress.done.stitches) return false;
        game.makeHero(game.level.playerStart);
        for (const a of game.allies) a.teleportTo(game.player);
        game.enemies = [];
        game.boss = new StitchesBoss(game.level.bossSpawn.x, game.level.bossSpawn.y); game.boss.awake = true; game.enemies.push(game.boss);
        game.bossFight = true; game.shots = []; Particles.list = []; FloatText.list = [];
        game.snapCamera(); game.state = 'play';
        game.showBanner('TRY AGAIN!', 'Dotted line = MOVE!  Shout ring = find the GAP!', 3);
        return true;
    },

    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, B = game.boss;
        if (game.cinematic) return;
        if (B && B.freed && game.bossFight) {
            game.bossFight = false; game.cinematic = true;
            Dialog.start(STORY.stitchWin, () => {
                pr.done.stitches = true; pr.coins += SETTINGS.stitchesReward; game.save();
                game.cinematic = false; Sound.play('buy');
                FloatText.add(p.x, p.y - 60, `+${SETTINGS.stitchesReward} coins!`, '#ffe066', 24);
                game.showBanner('STITCHES IS FREE!', `+${SETTINGS.stitchesReward} coins`, 3.5);
            });
            return;
        }
        if (L.tileAt(p.x, p.y + 10) === 'X') {
            if (game.bossFight) { p.y -= 30; FloatText.add(p.x, p.y - 50, 'The hole sewed itself shut! (Mmf-hm-hm!)', '#c9f2ec', 15); }
            else { game.save(); game.enterArea('wideopen', 'stitches'); return; }
        }
        game.prompt = null;
        if (pr.done.stitches && B && dist(B, p) < 110) {
            game.prompt = { x: B.x, y: B.y - 90, text: 'ENTER = talk' };
            if (Input.hit('enter')) { game.stitchChat = ((game.stitchChat || 0) + 1) % STITCH_CHAT.length; Dialog.start(STITCH_CHAT[game.stitchChat]); }
        }
    },

    drawGround(ctx, game) { if (game.boss && game.bossFight) game.boss.drawGround(ctx, game.time); },
    cameraTarget(game) { const L = game.level, p = game.player; return { x: clamp(p.x - VIEW_W / 2, 0, L.w * TILE - VIEW_W), y: clamp(p.y - VIEW_H / 2, 0, L.h * TILE - VIEW_H) }; },
    goal(game) {
        if (game.bossFight) return 'Beat STITCHES! (Dotted line = move. Ring = find the GAP.)';
        return game.progress.done.stitches ? 'Stitches\' cave (he LOVES visitors now)' : 'Stitches\' cave';
    },
    drawHud(ctx, game) {
        const B = game.boss;
        if (game.bossFight && B && !B.freed) drawBossBar(ctx, 'STITCHES', Math.max(0, B.hp), B.maxHp, '#9fd8cf');
    },
    win() { return { title: '', lines: [] }; },
};
AREAS.stitches = STITCH_AREA;

// the sewn-shut hole in the Wide Open (drawn on top of the map)
function drawStitchHole(ctx, game) {
    const cx = (STITCH_HOLE[0] + 0.5) * TILE, cy = (STITCH_HOLE[1] + 0.2) * TILE, done = game.progress.done.stitches;
    if (Math.abs(cx - game.player.x) > 700 || Math.abs(cy - game.player.y) > 500) return;
    ctx.fillStyle = '#0a0c12';
    ctx.beginPath(); ctx.ellipse(cx, cy, 22, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#3a3f52'; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = '#c9b8a0'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    if (!done) for (let i = 0; i < 4; i++) { const yy = cy - 15 + i * 10; ctx.beginPath(); ctx.moveTo(cx - 16, yy - 4); ctx.lineTo(cx + 16, yy + 4); ctx.moveTo(cx + 16, yy - 4); ctx.lineTo(cx - 16, yy + 4); ctx.stroke(); }
    else { ctx.beginPath(); ctx.moveTo(cx - 20, cy - 18); ctx.lineTo(cx - 26, cy - 6); ctx.moveTo(cx + 20, cy + 10); ctx.lineTo(cx + 27, cy + 18); ctx.stroke(); }   // the cut threads
    ctx.globalCompositeOperation = 'lighter'; circle(ctx, cx, cy + 6, 30 + Math.sin(game.time * 2) * 4, 'rgba(160,230,220,0.12)'); ctx.globalCompositeOperation = 'source-over';
    if (!done && Math.sin(game.time * 1.1) > 0.8) outlinedText(ctx, 'Mmmmmmm...', cx, cy - 40, 12, '#c9f2ec');
}
