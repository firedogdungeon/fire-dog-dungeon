// ============================================================
//  FISH.JS - FISH and his roommate SQUAWK (Raf drew them both!)
//
//  Out on the Wide Open's EAST RIVER there's a big raft tied to the
//  south bank, with a sign: PRIVATE RIVER. Take it out... and you
//  meet the two roommates who live there. They argue about chores.
//  They are VERY strong. And the fight is optional.
//
//  FISH (a big spiky fish... on legs):
//    - swims around the raft. You CAN'T hit him in the water.
//    - FIN SPIKES: spits a fan of spikes from the water
//    - BELLY FLOP: leaps up onto the raft (watch the shadow!)
//      ...then he's ON THE RAFT. Hit him now! He CHOMP-CHARGES across.
//    - TAIL WAVE (when he's hurt): a wave washes over the raft. Find the GAP.
//  SQUAWK (a big orange bird):
//    - FEATHER DARTS
//    - DIVE BOMB (red dotted line = MOVE!) ...and his beak gets STUCK
//      in the planks. Stuck = he takes double damage.
//    - SQUAAAWK!: a blast that knocks you back
//  Beat one and the other gets ANGRY (and faster).
//  Beat both: they give you a HEART PEARL = +1 heart, for good.
// ============================================================

const FISH_RAFT_SPOT = [79, 64];        // where the raft is tied up (Wide Open tiles, the south bank of the east river)
const FISH_1 = [];
for (let y = 0; y < 18; y++) {
    let row = '';
    for (let x = 0; x < 30; x++) row += y < 2 || y > 15 ? '#' : (x >= 9 && x <= 20 && y >= 5 && y <= 12) ? '=' : 'w';
    FISH_1.push(row);
}
const fishPut = (x, y, ch) => { FISH_1[y] = FISH_1[y].slice(0, x) + ch + FISH_1[y].slice(x + 1); };
fishPut(14, 11, 'P'); fishPut(14, 8, 'F'); fishPut(14, 12, 'X'); fishPut(15, 12, 'X');

function fishRaft() { return { x1: 9 * TILE, y1: 5 * TILE, x2: 21 * TILE, y2: 13 * TILE, cx: 15 * TILE, cy: 9 * TILE }; }
function onRaft(R, x, y, m = 0) { return x > R.x1 + m && x < R.x2 - m && y > R.y1 + m && y < R.y2 - m; }

function softFlash(ctx, o, x, y, rx, ry) { if (o.flash <= 0) return; ctx.globalAlpha = 0.35; ellipse(ctx, x, y, rx, ry, '#ffffff'); ctx.globalAlpha = 1; }
// ------------------------------------------------------------
class FishBoss extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 40; this.hp = this.maxHp = SETTINGS.fishHealth;
        this.isBoss = true; this.isMiniBoss = true; this.knockResist = 0; this.coinDrop = [4, 7]; this.countsForGate = false; this.touchDamage = 1;
        this.awake = false; this.state = 'swim'; this.timer = 0; this.cd = 2.5; this.sa = Math.PI * 0.5; this.face = 1; this.wave = null; this.air = 0;
    }
    get fast() { return this.rage ? 0.7 : (this.hp / this.maxHp < 0.4 ? 0.85 : 1); }
    canBeHit() { return this.awake && !this.defeated && ['onraft', 'chompWarn', 'chomp'].includes(this.state); }
    canTouch() { return this.awake && !this.defeated && ['onraft', 'chomp'].includes(this.state); }
    die(game) {
        this.defeated = true; this.hp = 0; this.state = 'tired'; this.wave = null; this.touchDamage = 0;
        { const R = fishRaft(); this.air = 0; this.x = clamp(this.x, R.x1 + 70, R.x2 - 70); this.y = clamp(this.y, R.y1 + 40, R.y2 - 30); }
        Sound.play('freed'); game.shake = 8; poof(this.x, this.y - 30, 1.4, ['#9be0d0', '#ffffff', '#3f8f8a']);
        FloatText.add(this.x, this.y - 90, '*glub...* (he flops over)', '#9be0d0', 16);
        game.dropLoot(this);
        const S = game.boss2; if (S && !S.defeated) { S.rage = true; FloatText.add(S.x, S.y - 110, 'HEY!! That\'s my ROOMMATE!', '#ff8fa3', 18); }
    }
    swimSpot(R, a) { return { x: R.cx + Math.cos(a) * (R.x2 - R.x1) * 0.62, y: R.cy + Math.sin(a) * (R.y2 - R.y1) * 0.66 }; }
    update(dt, game) {
        this.t += dt; this.flash -= dt; this.timer -= dt;
        if (!this.awake || this.defeated) return;
        const p = game.player, R = fishRaft(), a = angleTo(this, p);
        this.cd -= dt;
        // the TAIL WAVE rolls across the raft
        const W = this.wave;
        if (W) {
            W.t += dt;
            if (W.t > W.warn) {
                W.pos += 330 * dt;
                const along = W.vert ? p.x - R.x1 : p.y - R.y1, across = W.vert ? p.y : p.x;
                const inGap = across > W.g1 && across < W.g2;
                if (!W.hitP && Math.abs(along - W.pos) < 22 && !inGap) { W.hitP = true; p.hurt(2, W.vert ? p.x - 10 : p.x, W.vert ? p.y : p.y - 10, game); }
                if (W.pos > (W.vert ? R.x2 - R.x1 : R.y2 - R.y1) + 30) this.wave = null;
            }
        }
        switch (this.state) {
            case 'swim': {
                this.sa += dt * 0.55 / this.fast;
                const s = this.swimSpot(R, this.sa);
                this.face = s.x > this.x ? 1 : -1; this.x = s.x; this.y = s.y;
                if (this.cd <= 0) {
                    const opts = ['spit', 'leap', 'leap'];
                    if (this.hp / this.maxHp < 0.6 && !this.wave) opts.push('wave', 'wave');
                    const m = pick(opts);
                    if (m === 'spit') { this.state = 'spit'; this.timer = 0.6 * this.fast; Sound.play('charge'); }
                    if (m === 'leap') this.startLeap(game, R);
                    if (m === 'wave') this.startWave(game, R);
                }
                break;
            }
            case 'spit':
                if (this.timer <= 0) {
                    const n = this.rage ? 7 : 5;
                    for (let i = 0; i < n; i++) { const q = a + (i - (n - 1) / 2) * 0.22; game.shots.push(new Shot(this.x + Math.cos(q) * 30, this.y - 10, q, { speed: 300, team: 'bad', damage: 1, kind: 'spike', r: 9, life: 3, color: '#9be0d0' })); }
                    Sound.play('pew'); this.state = 'swim'; this.cd = rand(1.2, 1.8) * this.fast;
                }
                break;
            case 'leapWarn':
                if (this.timer <= 0) { this.state = 'air'; this.timer = 0.55; this.from = { x: this.x, y: this.y }; Sound.play('jump'); }
                break;
            case 'air': {
                const k = 1 - Math.max(0, this.timer) / 0.55;
                this.x = this.from.x + (this.to.x - this.from.x) * k; this.y = this.from.y + (this.to.y - this.from.y) * k;
                this.air = Math.sin(k * Math.PI) * 120; this.face = this.to.x > this.from.x ? 1 : -1;
                if (this.timer <= 0) {
                    this.air = 0; this.state = 'onraft'; this.timer = (this.rage ? 2.8 : 3.6); this.chompIn = 0.7 * this.fast;
                    Sound.play('thud'); game.shake = 10;
                    FloatText.add(this.x, this.y - 80, 'BELLY FLOP!', '#9be0d0', 18);
                    for (let i = 0; i < 20; i++) Particles.add({ x: this.x + rand(-40, 40), y: this.y, vx: rand(-260, 260), vy: rand(-260, -40), life: 0.8, size: 4, color: pick(['#9be7ff', '#ffffff', '#5fb0d8']), drag: 1.5 });
                    if (dist(this, p) < 80) p.hurt(2, this.x, this.y, game);
                }
                break;
            }
            case 'onraft':
                this.chompIn -= dt;
                if (this.chompIn <= 0) { this.state = 'chompWarn'; this.ca = angleTo(this, p); this.cwT = 0.6 * this.fast; Sound.play('crunch'); }
                else if (this.timer <= 0) this.startDive(R);
                break;
            case 'chompWarn':
                this.cwT -= dt; this.face = Math.cos(this.ca) >= 0 ? 1 : -1;
                if (this.cwT <= 0) { this.state = 'chomp'; this.cT = 0.5; this.touchDamage = 2; }
                break;
            case 'chomp': {
                this.cT -= dt;
                const nx = this.x + Math.cos(this.ca) * 560 * dt, ny = this.y + Math.sin(this.ca) * 560 * dt;
                if (onRaft(R, nx, ny, 30)) { this.x = nx; this.y = ny; } else this.cT = 0;
                if (this.cT <= 0) { this.touchDamage = 1; this.state = 'onraft'; this.chompIn = 99; if (this.timer < 0.8) this.timer = 0.8; }
                break;
            }
            case 'dive': {
                const k = 1 - Math.max(0, this.timer) / 0.45;
                this.x = this.from.x + (this.to.x - this.from.x) * k; this.y = this.from.y + (this.to.y - this.from.y) * k; this.air = Math.sin(k * Math.PI) * 60;
                if (this.timer <= 0) { this.air = 0; this.state = 'swim'; this.cd = rand(1.4, 2.2) * this.fast; Sound.play('drip'); for (let i = 0; i < 12; i++) Particles.add({ x: this.x, y: this.y, vx: rand(-200, 200), vy: rand(-220, -40), life: 0.7, size: 4, color: '#9be7ff', drag: 1.5 }); }
                break;
            }
        }
    }
    startLeap(game, R) {
        const p = game.player;
        this.to = { x: clamp(p.x + rand(-40, 40), R.x1 + 60, R.x2 - 60), y: clamp(p.y + rand(-30, 30), R.y1 + 60, R.y2 - 60) };
        this.state = 'leapWarn'; this.timer = 0.95 * this.fast;
        FloatText.add(this.x, this.y - 60, '*glub glub*', '#9be0d0', 14);
    }
    startDive(R) {
        // the nearest spot in the water
        let best = null, bd = 1e9;
        for (let i = 0; i < 24; i++) { const s = this.swimSpot(R, i / 24 * Math.PI * 2), d = dist(s, this); if (d < bd) { bd = d; best = i / 24 * Math.PI * 2; } }
        this.sa = best; this.from = { x: this.x, y: this.y }; this.to = this.swimSpot(R, best);
        this.state = 'dive'; this.timer = 0.45;
    }
    startWave(game, R) {
        const vert = Math.random() < 0.5, span = vert ? [R.y1, R.y2] : [R.x1, R.x2], gw = 130, g1 = rand(span[0] + 10, span[1] - gw - 10);
        this.wave = { vert, pos: -30, t: 0, warn: 0.9, g1, g2: g1 + gw };
        this.state = 'swim'; this.cd = 2.2 * this.fast;
        Sound.play('rumble'); FloatText.add(this.x, this.y - 60, 'TAIL SLAP!', '#9be0d0', 18);
    }
    drawGround(ctx, time) {
        if (!this.awake || this.defeated) return;
        const R = fishRaft();
        if (this.state === 'leapWarn' || this.state === 'air') {           // the shadow where he's going to land
            const k = this.state === 'air' ? 1 : 1 - Math.max(0, this.timer) / (0.95 * this.fast);
            ellipse(ctx, this.to.x, this.to.y, 30 + k * 40, 12 + k * 14, `rgba(0,0,0,${0.25 + k * 0.25})`);
            ctx.strokeStyle = `rgba(255,70,60,${0.5 + Math.sin(time * 20) * 0.3})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(this.to.x, this.to.y, 80, 34, 0, 0, Math.PI * 2); ctx.stroke();
        }
        if (this.state === 'chompWarn') {
            ctx.save(); ctx.strokeStyle = `rgba(255,70,60,${0.5 + Math.sin(time * 25) * 0.3})`; ctx.lineWidth = 4; ctx.setLineDash([12, 9]);
            ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(this.x + Math.cos(this.ca) * 300, this.y + Math.sin(this.ca) * 300); ctx.stroke(); ctx.restore();
        }
        const W = this.wave;
        if (W) {
            const w = R.x2 - R.x1, h = R.y2 - R.y1;
            ctx.save();
            if (W.t <= W.warn) {          // where the GAP will be
                ctx.fillStyle = 'rgba(182,255,158,0.35)';
                if (W.vert) ctx.fillRect(R.x1, W.g1, w, W.g2 - W.g1); else ctx.fillRect(W.g1, R.y1, W.g2 - W.g1, h);
                outlinedText(ctx, 'GAP', W.vert ? R.x1 + 30 : (W.g1 + W.g2) / 2, W.vert ? (W.g1 + W.g2) / 2 : R.y1 + 20, 15, '#b6ff9e');
            } else {
                ctx.fillStyle = 'rgba(155,231,255,0.8)';
                const segs = W.vert ? [[R.y1 - 20, W.g1], [W.g2, R.y2 + 20]] : [[R.x1 - 20, W.g1], [W.g2, R.x2 + 20]];
                for (const [s1, s2] of segs) {
                    if (W.vert) { ctx.fillRect(R.x1 + W.pos - 16, s1, 32, s2 - s1); ctx.fillStyle = '#ffffff'; ctx.fillRect(R.x1 + W.pos + 10, s1, 6, s2 - s1); ctx.fillStyle = 'rgba(155,231,255,0.8)'; }
                    else { ctx.fillRect(s1, R.y1 + W.pos - 16, s2 - s1, 32); ctx.fillStyle = '#ffffff'; ctx.fillRect(s1, R.y1 + W.pos + 10, s2 - s1, 6); ctx.fillStyle = 'rgba(155,231,255,0.8)'; }
                }
            }
            ctx.restore();
        }
    }
    draw(ctx, time) {
        const under = this.awake && !this.defeated && ['swim', 'spit', 'leapWarn'].includes(this.state);
        if (under) {
            // under the water: a dark shape, ripples, and his spiky fin sticking up
            ctx.save(); ctx.globalAlpha = 0.45; drawRafArt(ctx, 'fish', this.x, this.y + 20, 0.3, 330, 300, this.face); ctx.restore();
            ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2;
            for (let i = 0; i < 2; i++) { const k = (time * 0.8 + i * 0.5) % 1; ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.ellipse(this.x, this.y + 10, 40 + k * 50, 12 + k * 14, 0, 0, Math.PI * 2); ctx.stroke(); }
            ctx.globalAlpha = 1;
            ctx.fillStyle = '#2a6a7a'; ctx.beginPath(); ctx.moveTo(this.x - 22, this.y + 4); ctx.lineTo(this.x - 6 * this.face, this.y - 34); ctx.lineTo(this.x + 4, this.y - 14); ctx.lineTo(this.x + 12, this.y - 30); ctx.lineTo(this.x + 22, this.y + 4); ctx.closePath(); ctx.fill();
            if (this.state === 'spit' || this.state === 'leapWarn') outlinedText(ctx, '!', this.x, this.y - 60, 30, '#ff5e3a');
            return;
        }
        if (this.air > 0) ellipse(ctx, this.x, this.y + 6, 60, 16, 'rgba(0,0,0,0.3)');
        else ellipse(ctx, this.x, this.y + 6, 90, 18, 'rgba(0,0,0,0.3)');
        const tilt = this.defeated ? 0.25 : 0;
        ctx.save(); ctx.translate(this.x, this.y - this.air); ctx.rotate(tilt * this.face);
        drawRafArt(ctx, 'fish', 0, 0, 0.32, 330, 392, this.face);
        ctx.restore();
        if (this.defeated) outlinedText(ctx, '@_@', this.x, this.y - 110, 18, '#ffe066');
        if (this.state === 'chompWarn') outlinedText(ctx, 'CHOMP!', this.x, this.y - 140, 20, '#ff5e3a');
        if (this.state === 'onraft' && !this.defeated) outlinedText(ctx, 'HIT HIM!', this.x, this.y - 140, 14, '#ffe066');
        softFlash(ctx, this, this.x, this.y - this.air - 60, 85, 45);
    }
}

// ------------------------------------------------------------
class SquawkBoss extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 28; this.hp = this.maxHp = SETTINGS.squawkHealth;
        this.isBoss = true; this.isMiniBoss = true; this.knockResist = 0; this.coinDrop = [3, 6]; this.countsForGate = false; this.touchDamage = 1;
        this.awake = false; this.state = 'fly'; this.timer = 0; this.cd = 1.5; this.fa = -Math.PI / 2; this.alt = 70; this.face = 1; this.blast = null;
    }
    get fast() { return this.rage ? 0.65 : 1; }
    canBeHit() { return this.awake && !this.defeated && (this.alt < 45 || this.state === 'fly'); }
    canTouch() { return this.awake && !this.defeated && this.alt < 30; }
    takeHit(dmg, angle, knock, game) {
        if (this.state === 'stuck') { dmg *= 2; if (Math.random() < 0.5) FloatText.add(this.x, this.y - 70, 'SQUAWK! (ow ow ow)', '#ffd23f', 14); }
        super.takeHit(dmg, angle, 0, game);
    }
    die(game) {
        this.defeated = true; this.hp = 0; this.state = 'down'; this.alt = 0; this.touchDamage = 0; this.blast = null;
        const R = fishRaft(); this.x = clamp(this.x, R.x1 + 40, R.x2 - 40); this.y = clamp(this.y, R.y1 + 40, R.y2 - 40);
        Sound.play('caw'); poof(this.x, this.y - 40, 1.2, ['#f2a93b', '#ffd23f', '#ffffff']);
        FloatText.add(this.x, this.y - 90, '*ruffled* ...squawk.', '#ffd23f', 16);
        game.dropLoot(this);
        const F = game.boss; if (F && !F.defeated) { F.rage = true; FloatText.add(F.x, F.y - 90, '*GLUB!!* (that\'s MY roommate!)', '#ff8fa3', 18); }
    }
    update(dt, game) {
        this.t += dt; this.flash -= dt; this.timer -= dt;
        if (!this.awake || this.defeated) return;
        const p = game.player, R = fishRaft(), a = angleTo(this, p), d = dist(this, p);
        this.cd -= dt;
        if (this.blast) { this.blast.t += dt; if (this.blast.t > 0.5) this.blast = null; }
        switch (this.state) {
            case 'fly': {
                this.fa += dt * 0.9 / this.fast;
                const tx = p.x + Math.cos(this.fa) * 230, ty = p.y + Math.sin(this.fa) * 170;
                const nx = this.x + (tx - this.x) * Math.min(1, dt * 2.5), ny = this.y + (ty - this.y) * Math.min(1, dt * 2.5);
                this.face = nx > this.x ? 1 : -1; this.x = nx; this.y = ny;
                this.alt += (70 - this.alt) * Math.min(1, dt * 4);
                if (this.cd <= 0) {
                    const m = pick(['feathers', 'dive', 'dive', 'squawk']);
                    if (m === 'feathers') { this.state = 'feathers'; this.timer = 0.5 * this.fast; this.volleys = this.rage ? 2 : 1; }
                    if (m === 'dive') { this.state = 'diveWarn'; this.timer = 0.8 * this.fast; this.da = a; this.dEnd = { x: clamp(p.x + Math.cos(a) * 90, R.x1 + 40, R.x2 - 40), y: clamp(p.y + Math.sin(a) * 90, R.y1 + 40, R.y2 - 40) }; this.da = angleTo(this, this.dEnd); Sound.play('caw'); }
                    if (m === 'squawk') { this.state = 'puff'; this.timer = 0.75 * this.fast; }
                }
                break;
            }
            case 'feathers':
                if (this.timer <= 0) {
                    const n = this.rage ? 5 : 3;
                    for (let i = 0; i < n; i++) { const q = a + (i - (n - 1) / 2) * 0.18; game.shots.push(new Shot(this.x, this.y - this.alt, q, { speed: 360, team: 'bad', damage: 1, kind: 'feather', r: 8, life: 2.4, color: '#f2a93b' })); }
                    Sound.play('pew'); this.volleys--;
                    if (this.volleys > 0) this.timer = 0.4; else { this.state = 'fly'; this.cd = rand(1.3, 2) * this.fast; }
                }
                break;
            case 'diveWarn':
                this.face = Math.cos(this.da) >= 0 ? 1 : -1;
                if (this.timer <= 0) { this.state = 'dive'; Sound.play('whoosh'); }
                break;
            case 'dive': {
                const step = 720 * dt, left = dist(this, this.dEnd);
                if (left <= step || this.timer < -1.2) { this.x = this.dEnd.x; this.y = this.dEnd.y; this.alt = 0; this.state = 'stuck'; this.timer = this.rage ? 1.6 : 2.2; Sound.play('thud'); FloatText.add(this.x, this.y - 70, 'BEAK STUCK!', '#ffe066', 18); }
                else { this.x += Math.cos(this.da) * step; this.y += Math.sin(this.da) * step; this.alt = Math.max(0, this.alt - 160 * dt); this.touchDamage = 2; }
                break;
            }
            case 'stuck':
                this.touchDamage = 0;
                if (this.timer <= 0) { this.state = 'fly'; this.touchDamage = 1; this.cd = rand(1.2, 1.8) * this.fast; FloatText.add(this.x, this.y - 70, '*POP* SQUAWK!', '#ffd23f', 14); }
                break;
            case 'puff':
                if (this.timer <= 0) {
                    this.state = 'fly'; this.cd = rand(1.4, 2) * this.fast;
                    Sound.play('shriek'); game.shake = 8; this.blast = { a, t: 0 };
                    FloatText.add(this.x, this.y - this.alt - 40, 'SQUAAAAWK!!', '#ffd23f', 24);
                    if (d < 320 && Math.abs(angleDiff(a, angleTo(this, p))) < 0.7) {
                        p.hurt(1, this.x, this.y, game);
                        const P = fishRaft(); p.x = clamp(p.x + Math.cos(a) * 70, P.x1 + p.r, P.x2 - p.r); p.y = clamp(p.y + Math.sin(a) * 70, P.y1 + p.r, P.y2 - p.r);
                    }
                }
                break;
        }
    }
    drawGround(ctx, time) {
        if (this.state === 'diveWarn' && !this.defeated) {
            ctx.save(); ctx.strokeStyle = `rgba(255,70,60,${0.5 + Math.sin(time * 25) * 0.3})`; ctx.lineWidth = 4; ctx.setLineDash([12, 9]);
            ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(this.dEnd.x, this.dEnd.y); ctx.stroke(); ctx.restore();
            circle(ctx, this.dEnd.x, this.dEnd.y, 10, 'rgba(255,70,60,0.5)');
        }
        if (this.blast) {
            const k = this.blast.t / 0.5;
            ctx.strokeStyle = `rgba(255,210,63,${0.8 - k * 0.8})`; ctx.lineWidth = 6;
            for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(this.x, this.y, 60 + k * 260 + i * 30, this.blast.a - 0.7, this.blast.a + 0.7); ctx.stroke(); }
        }
    }
    draw(ctx, time) {
        const flap = this.alt > 20 ? Math.sin(time * 18) * 4 : 0;
        ellipse(ctx, this.x, this.y + 6, 26, 8, `rgba(0,0,0,${this.alt > 20 ? 0.2 : 0.35})`);
        ctx.save(); ctx.translate(this.x, this.y - this.alt + flap);
        if (this.state === 'stuck') ctx.rotate(0.5 * this.face);           // beak-first in the planks
        if (this.defeated) ctx.rotate(-0.2 * this.face);
        drawRafArt(ctx, 'squawk', 0, 0, 0.27, 140, 335, this.face);
        if (this.alt > 20) {      // little wings, flapping
            ctx.fillStyle = '#e8823a';
            for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(-10 * this.face, -62, 26, 8, s * (0.5 + Math.sin(time * 18) * 0.5), 0, Math.PI * 2); ctx.fill(); }
        }
        ctx.restore();
        if (this.state === 'puff' || this.state === 'diveWarn') outlinedText(ctx, '!', this.x, this.y - this.alt - 110, 30, '#ff5e3a');
        if (this.defeated) outlinedText(ctx, '@_@', this.x, this.y - 110, 18, '#ffe066');
        softFlash(ctx, this, this.x, this.y - this.alt - 50, 40, 45);
    }
}

const FISH_THEME = {
    tileChars: '#w=X',
    solid: '#',
    floor: '=',
    groundChars: '=',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#') {          // the river bank, sliding past (we're floating downstream!)
            ctx.fillStyle = '#3f6e35'; ctx.fillRect(px, py, TILE, TILE);
            const off = (time * 50 + tx * 13) % 48;
            ctx.fillStyle = '#5a8f45'; ctx.fillRect(px + ((v % 30) + off) % 48, py + 10 + v % 20, 4, 14);
            if (v % 4 === 0) { ctx.fillStyle = '#7a5a3a'; ctx.fillRect(px + ((v % 20) + off * 1.3) % 44, py + 20, 3, 22); circle(ctx, px + ((v % 20) + off * 1.3) % 44 + 1.5, py + 18, 4, '#5a3a22'); }   // cattails
            return;
        }
        if (t === 'w') {          // the river, flowing
            ctx.fillStyle = ['#2a6a8a', '#28678a', '#2c6e8e'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
            const off = (time * 70 + ty * 17) % 48;
            ctx.fillStyle = 'rgba(155,231,255,0.25)'; ctx.fillRect(px + off - 10, py + 12 + v % 20, 18, 3);
            return;
        }
        // the raft: planks, tied together
        ctx.fillStyle = ['#a07a4a', '#9a7446', '#a6804e'][ty % 3]; ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(px, py + TILE - 4, TILE, 4);
        if (v % 5 === 0) { circle(ctx, px + 6, py + 8, 1.5, '#5a3a22'); circle(ctx, px + 42, py + 8, 1.5, '#5a3a22'); }
        if (L.tile(tx, ty - 1) === 'w') { ctx.fillStyle = '#7a5a3a'; ctx.fillRect(px, py, TILE, 5); }
        if (t === 'X' && L.tile(tx - 1, ty) !== 'X') outlinedText(ctx, 'SHORE', px + 48, py + 26, 12, '#9be7ff');
    },
};

// ---- the words ----
const fishPic = (n, anchor) => (ctx, px, py) => { ctx.fillStyle = '#2a6a8a'; ctx.fillRect(px - 70, py - 70, 140, 140); drawRafArt(ctx, n, px, py, ...anchor); };
Object.assign(SPEAKERS, {
    fish: { name: 'Fish', drawPic: fishPic('fish', [0.24, 450, 200]) },
    squawk: { name: 'Squawk', drawPic: fishPic('squawk', [0.42, 120, 130]) },
});
Object.assign(STORY, {
    fishDoor: [
        ['narrator', 'A big raft, tied to the bank. Somebody carved a sign into it:'],
        ['narrator', '"PRIVATE RIVER. FISH + SQUAWK LIVE HERE. NO VISITORS. (ESPECIALLY NO FISHERMEN.)"'],
        ['lizard', 'Who\'s Fish? Who\'s Squawk?'],
        ['hero', 'Only one way to find out.'],
    ],
    fishMeet: [
        ['narrator', 'Halfway down the river, the water goes very, very still.'],
        ['narrator', 'A fin cuts past the raft. A BIG one. Then a bird lands on the end of it.'],
        ['squawk', 'SQUAWK! VISITORS! I TOLD you we needed a gate!'],
        ['fish', '*glub* You said we needed a MOAT. We live in a river, Squawk. We ARE the moat.'],
        ['squawk', 'Whose turn is it to scare them off?'],
        ['fish', '...Both of ours. *glub*'],
        ['lizard', 'Do they always argue like this?'],
        ['squawk', 'ONLY ON DAYS THAT END IN Y!'],
    ],
    fishAgain: [
        ['squawk', 'SQUAWK! YOU again!'],
        ['fish', '*glub* I\'ll do the scaring. You do the dishes.'],
    ],
    fishWin: [
        ['fish', '*glub* ...Okay. OKAY. You win.'],
        ['squawk', 'We NEVER lose. We haven\'t had a visitor in eleven years, but STILL.'],
        ['fish', 'Here. This washed down the river a long time ago. It\'s been glowing ever since. *glub*'],
        ['narrator', 'A pearl... shaped like a HEART. It\'s warm.'],
        ['narrator', 'YOU GOT A HEART PEARL! +1 HEART, for good!'],
        ['squawk', 'Come back and visit! Bring snacks! NOT the fish-flavored kind.'],
        ['fish', '*glub* ...Thank you.'],
    ],
});
const FISH_CHAT = [
    [['squawk', 'SQUAWK! Fish says hi. Fish, say hi.'], ['fish', '*glub*']],
    [['fish', 'Squawk ate my seaweed again. *glub* Don\'t tell him I told you.']],
    [['squawk', 'We made a chore chart! Fish does the river. I do the... SKY.']],
];

const FISH_AREA = {
    node: 'exit', map: 'tunnels', look: 'day', noNudge: true, noEmbers: true,
    get music() { return game.bossFight ? 'boss' : 'harbor'; },
    setup(game) {
        const L = game.level = new Level(FISH_1, FISH_THEME), pr = game.progress, R = fishRaft();
        L.arena = { x1: R.x1, y1: R.y1, x2: R.x2, y2: R.y2 };
        game.boss = new FishBoss(R.cx, R.y2 + 90);
        game.boss2 = new SquawkBoss(R.cx + 120, R.y1 + 60);
        if (pr.done.fishduo) { for (const b of [game.boss, game.boss2]) { b.defeated = true; b.awake = true; } game.boss.x = R.cx - 120; game.boss.y = R.cy - 10; game.boss.state = 'tired'; game.boss2.state = 'down'; game.boss2.alt = 0; game.boss2.x = R.cx + 90; game.boss2.y = R.cy - 20; }
        game.enemies.push(game.boss, game.boss2);
        game.bossFight = false;
    },
    onEnter(game) {
        const pr = game.progress;
        if (pr.done.fishduo) { game.showBanner('FISH + SQUAWK\'S RIVER', 'Two roommates. One raft. Lots of arguing.', 2.5); return; }
        game.cinematic = true;
        Dialog.start(pr.seen.fishMet ? STORY.fishAgain : STORY.fishMeet, () => {
            pr.seen.fishMet = true; game.save();
            game.cinematic = false; game.bossFight = true; game.boss.awake = true; game.boss2.awake = true; game.checkpoint = 'boss';
            game.showBanner('FISH + SQUAWK', 'Hit FISH when he jumps ON the raft. Squawk\'s beak gets STUCK after a dive!', 4.5);
        });
    },
    retry(game) {
        if (game.progress.done.fishduo) return false;
        const R = fishRaft();
        game.makeHero(game.level.playerStart);
        for (const a of game.allies) a.teleportTo(game.player);
        game.boss = new FishBoss(R.cx, R.y2 + 90); game.boss2 = new SquawkBoss(R.cx + 120, R.y1 + 60);
        game.boss.awake = game.boss2.awake = true; game.enemies = [game.boss, game.boss2];
        game.bossFight = true; game.shots = []; Particles.list = []; FloatText.list = [];
        game.snapCamera(); game.state = 'play';
        game.showBanner('TRY AGAIN!', 'Red ring = Fish is landing there. MOVE!', 3);
        return true;
    },
    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, F = game.boss, S = game.boss2, R = fishRaft();
        // everybody stays ON the raft (the river is deep!)
        for (const b of [p, game.dog, ...game.allies]) if (b) { b.x = clamp(b.x, R.x1 + (b.r || 14), R.x2 - (b.r || 14)); b.y = clamp(b.y, R.y1 + (b.r || 14), R.y2 - (b.r || 14)); }
        if (game.cinematic) return;
        if (game.bossFight && F.defeated && S.defeated) {
            game.bossFight = false; game.cinematic = true;
            game.shots = game.shots.filter((s) => s.team !== 'bad');
            Dialog.start(STORY.fishWin, () => {
                pr.done.fishduo = true; pr.bonusHearts = (pr.bonusHearts || 0) + 1;
                p.maxHp += 1; p.hp = p.maxHp; game.save();
                game.cinematic = false; Sound.play('heart');
                FloatText.add(p.x, p.y - 60, '+1 HEART!', '#ff8fa3', 26);
                game.showBanner('HEART PEARL!', 'You have one more heart now. For good!', 3.5);
            });
            return;
        }
        if (L.tileAt(p.x, p.y + 10) === 'X') {
            if (game.bossFight) { p.y -= 30; FloatText.add(p.x, p.y - 50, 'Can\'t paddle away now! (SQUAWK!)', '#ffd23f', 15); }
            else { game.save(); game.enterArea('wideopen', 'fishriver'); return; }
        }
        game.prompt = null;
        if (pr.done.fishduo && dist(F, p) < 130) {
            game.prompt = { x: F.x, y: F.y - 100, text: 'ENTER = talk' };
            if (Input.hit('enter')) { game.fishChat = ((game.fishChat || 0) + 1) % FISH_CHAT.length; Dialog.start(FISH_CHAT[game.fishChat]); }
        }
    },
    drawGround(ctx, game) { if (game.boss) game.boss.drawGround(ctx, game.time); if (game.boss2) game.boss2.drawGround(ctx, game.time); },
    cameraTarget(game) { const L = game.level, p = game.player; return { x: clamp(p.x - VIEW_W / 2, 0, L.w * TILE - VIEW_W), y: clamp(p.y - VIEW_H / 2, 0, L.h * TILE - VIEW_H) }; },
    goal(game) {
        if (game.bossFight) return 'Beat FISH + SQUAWK! (Hit Fish ON the raft. Stuck beak = double damage!)';
        return game.progress.done.fishduo ? 'Fish + Squawk\'s river (walk to SHORE to go back)' : 'The river';
    },
    drawHud(ctx, game) {
        const F = game.boss, S = game.boss2;
        if (!game.bossFight) return;
        if (S) { ctx.save(); ctx.translate(0, -48); drawBossBar(ctx, S.defeated ? 'SQUAWK (beaten!)' : 'SQUAWK', Math.max(0, S.hp), S.maxHp, '#f2a93b'); ctx.restore(); }
        if (F) drawBossBar(ctx, F.defeated ? 'FISH (beaten!)' : 'FISH', Math.max(0, F.hp), F.maxHp, '#6fc0b4');
    },
    win() { return { title: '', lines: [] }; },
};
AREAS.fishriver = FISH_AREA;

// ---- in the Wide Open: the raft, tied to the bank ----
(function () {
    const A = WIDE_AREA, oldSpot = A.spot, oldUpdate = A.update, oldAbove = A.drawAbove;
    const raft = () => ({ x: (FISH_RAFT_SPOT[0] + 0.5) * TILE, y: (FISH_RAFT_SPOT[1] + 0.5) * TILE });
    A.spot = function (game, key) {
        if (key === 'fishriver') { const r = raft(); return { x: r.x, y: r.y + TILE * 1.2 }; }
        return oldSpot.call(this, game, key);
    };
    A.update = function (game, dt) {
        const p = game.player, pr = game.progress;
        if (p && !game.cinematic && !Dialog.active && !game.raft && !game.launch && !game.bossFight) {
            const r = raft();
            if (dist(p, r) < 80) {
                game.prompt = { x: r.x, y: r.y - 50, text: pr.done.fishduo ? 'ENTER = visit Fish + Squawk' : 'ENTER = take the big raft down the river' };
                if (Input.hit('enter')) {
                    Input.pressed.enter = false;
                    if (!pr.seen.fishDoor) { pr.seen.fishDoor = true; game.save(); Dialog.start(STORY.fishDoor, () => { Sound.play('whoosh'); game.enterArea('fishriver'); }); }
                    else { game.save(); Sound.play('whoosh'); game.enterArea('fishriver'); }
                    return;
                }
                const r2 = oldUpdate.call(this, game, dt);
                if (!Dialog.active && dist(p, r) < 80) game.prompt = { x: r.x, y: r.y - 50, text: pr.done.fishduo ? 'ENTER = visit Fish + Squawk' : 'ENTER = take the big raft down the river' };
                return r2;
            }
        }
        return oldUpdate.call(this, game, dt);
    };
    A.drawAbove = function (ctx, game) {
        if (oldAbove) oldAbove.call(this, ctx, game);
        const r = raft();
        if (Math.abs(r.x - game.player.x) > 700 || Math.abs(r.y - game.player.y) > 500) return;
        // the big raft, tied to a post, and the sign
        rrect(ctx, r.x - 30, r.y - 44, 60, 30, 4, '#a07a4a'); ctx.fillStyle = '#7a5a3a'; for (let i = 0; i < 4; i++) ctx.fillRect(r.x - 30 + i * 15, r.y - 44, 2, 30);
        ctx.fillStyle = '#5a3a22'; ctx.fillRect(r.x + 34, r.y - 50, 5, 40);
        rrect(ctx, r.x - 40, r.y - 8, 80, 22, 3, '#c9a77a'); outlinedText(ctx, 'PRIVATE RIVER', r.x, r.y + 3, 9, '#5a3a22');
        if (!game.progress.done.fishduo && Math.sin(game.time * 1.3) > 0.7) outlinedText(ctx, '*splash*', r.x - 20, r.y - 70, 12, '#9be7ff');
    };
})();
