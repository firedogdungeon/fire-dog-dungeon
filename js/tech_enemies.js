// ============================================================
//  TECH_ENEMIES.JS - the robots inside Police HQ!
//  The police built them to help... then the Shades took over.
//  When a robot is beaten it bursts into SPARKS and BOLTS.
//
//   PATROL DRONE  - flies in packs, glows red, then ZAPS you
//   LASER TURRET  - can't move, but its laser is LONG. Watch for
//                   the thin red line, then step out of the way!
//   SPIDER BOT    - jumps at you. Hit it and it splits in TWO!
//   SHIELD MECH   - blocks hits from the FRONT. Get behind it!
//                   (Sparky's fire and the SPIN STORM get through)
//   BOMB BOT      - rolls at you and starts beeping... then BOOM!
//                   Whack it into other robots to blow THEM up!
//   SECURITY MECH - the mini-boss guarding the hangar door
// ============================================================

// Robot version of POOF: sparks, smoke, and flying bolts
function boltPoof(x, y, size = 1) {
    for (let i = 0; i < 10 * size; i++) {
        const a = rand(0, Math.PI * 2), s = rand(30, 100) * size;
        Particles.add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 20, life: rand(0.5, 0.9),
                        size: rand(7, 13) * Math.min(size, 2), color: pick(['#5a5f6a', '#777c88', '#9aa0aa']), drag: 3 });
    }
    for (let i = 0; i < 18 * size; i++) {
        const a = rand(0, Math.PI * 2), s = rand(150, 340) * Math.min(size, 2);
        Particles.add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand(0.3, 0.7),
                        size: rand(1.5, 3), color: pick(['#ffe066', '#9be7ff', '#ffffff', '#7fd3ff']), drag: 3, glow: true });
    }
    for (let i = 0; i < 6 * size; i++) {       // bolts and nuts flying everywhere
        const a = rand(-Math.PI, 0), s = rand(120, 240);
        Particles.add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand(0.5, 0.8), size: rand(2.5, 4),
                        color: '#b8bec8', gravity: 600, shrink: false });
    }
    Sound.play('clank');
}

// How far a laser goes before it hits a wall
function rayLength(level, x, y, angle, max) {
    for (let d = 0; d < max; d += 8) {
        if (level.isSolid(Math.floor((x + Math.cos(angle) * d) / TILE), Math.floor((y + Math.sin(angle) * d) / TILE))) return d;
    }
    return max;
}

// Draws a laser beam. "warn" = the thin red line that comes first.
function drawLaser(ctx, x, y, angle, len, warn, time) {
    const ex = x + Math.cos(angle) * len, ey = y + Math.sin(angle) * len;
    ctx.lineCap = 'round';
    if (warn) {
        ctx.strokeStyle = `rgba(255,50,50,${0.4 + Math.sin(time * 30) * 0.3})`;
        ctx.lineWidth = 2; ctx.setLineDash([10, 8]);
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ex, ey); ctx.stroke();
        ctx.setLineDash([]);
        return;
    }
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = 'rgba(255,40,40,0.45)'; ctx.lineWidth = 22;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.strokeStyle = '#ff6060'; ctx.lineWidth = 9; ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke();
    circle(ctx, ex, ey, 12 + Math.sin(time * 40) * 3, 'rgba(255,120,80,0.6)');
    ctx.globalCompositeOperation = 'source-over';
}

// Is the player standing in a laser beam?
function laserHits(p, x, y, angle, len, width = 16) {
    return distToSegment(p, { x, y }, { x: x + Math.cos(angle) * len, y: y + Math.sin(angle) * len }) < width + p.r * 0.5;
}

// Draws a police robot. (x, y) is where its feet are. Used for the
// Security Mech AND the giant robot boss (just bigger!)
//   o.eyes - eye color    o.core - how much the chest core glows (0 to 1)
//   o.step - walking      o.tilt - leaning (when it breaks down)
//   o.hatch - chest hatch open    o.evil - taken over by the Shades
function drawRobot(ctx, x, y, s, o = {}, time = 0) {
    const evil = o.evil, step = o.step || 0;
    const body = o.color || '#2f4f8a', trim = '#e8edf2', metal = '#8a93a3', dark = '#22262e';
    ellipse(ctx, x, y + 4 * s, 62 * s, 16 * s, 'rgba(0,0,0,0.4)');
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(o.tilt || 0);
    ctx.scale(s, s);
    // legs
    for (const side of [-1, 1]) {
        const lift = side * step * 8;
        rrect(ctx, side * 22 - 10, -48 - Math.max(0, lift), 20, 44, 5, metal);
        rrect(ctx, side * 22 - 16, -8 - Math.max(0, lift), 32, 12, 4, dark);
    }
    rrect(ctx, -34, -60, 68, 16, 6, dark);                                 // hips
    // arms (behind the body a bit)
    for (const side of [-1, 1]) {
        const swing = -side * step * 4;
        rrect(ctx, side * 56 - 9, -122 + swing, 18, 56, 6, metal);
        rrect(ctx, side * 56 - 12, -72 + swing, 24, 22, 5, dark);          // arm cannons
        circle(ctx, side * 56, -52 + swing, 6, evil ? '#8e44ff' : '#3b7bff');
    }
    // the body
    rrect(ctx, -48, -136, 96, 82, 14, body);
    rrect(ctx, -40, -128, 80, 18, 8, trim);
    outlinedText(ctx, 'POLICE', 0, -119, 11, body);
    circle(ctx, -52, -126, 15, metal); circle(ctx, 52, -126, 15, metal);    // shoulders
    // the chest core (the WEAK SPOT)
    if (o.hatch) {
        rrect(ctx, -22, -104, 44, 38, 6, '#0d0f14');
        ctx.fillStyle = '#4a5060'; ctx.fillRect(-26, -112, 52, 6);
    } else {
        const c = o.core || 0;
        circle(ctx, 0, -86, 17, dark);
        if (c > 0) {
            ctx.globalCompositeOperation = 'lighter';
            circle(ctx, 0, -86, 26 + Math.sin(time * 20) * 3, `rgba(255,140,40,${0.45 * c})`);
            ctx.globalCompositeOperation = 'source-over';
            circle(ctx, 0, -86, 14, `rgb(255,${150 + c * 80 | 0},${40 + c * 60 | 0})`);
        } else {
            ctx.fillStyle = '#444b58';
            for (let i = 0; i < 3; i++) ctx.fillRect(-10, -92 + i * 5, 20, 2);
        }
    }
    // the head
    rrect(ctx, -27, -178, 54, 42, 10, trim);
    rrect(ctx, -21, -166, 42, 16, 6, '#0d0f14');
    const eye = o.eyes || (evil ? '#c77dff' : '#7fd3ff');
    ctx.globalCompositeOperation = 'lighter';
    circle(ctx, -10, -158, 9, eye + '55'); circle(ctx, 10, -158, 9, eye + '55');
    ctx.globalCompositeOperation = 'source-over';
    circle(ctx, -10, -158, 4.5, eye); circle(ctx, 10, -158, 4.5, eye);
    // siren lights on top
    const flash = Math.sin(time * 10) > 0;
    const l = evil ? '#8e44ff' : (flash ? '#ff3b3b' : '#3b7bff'), r = evil ? '#c77dff' : (flash ? '#3b7bff' : '#ff3b3b');
    rrect(ctx, -18, -188, 14, 10, 4, l); rrect(ctx, 4, -188, 14, 10, 4, r);
    ctx.restore();
}

// ------------------------------------------------------------
// Every robot shares this: it goes BOLT-POOF instead of poof
class TechMob extends Monster {
    die(game) {
        this.dead = true;
        boltPoof(this.x, this.y, this.r / 16);
        game.dropLoot(this);
        game.onMonsterDefeated(this);
    }
}

// ------------------------------------------------------------
class PatrolDrone extends TechMob {
    constructor(x, y) {
        super(x, y);
        this.r = 11; this.hp = this.maxHp = 1;
        this.coinDrop = [1, 1];
        this.zapT = rand(1.5, 2.8); this.charge = 0;
        this.orbit = rand(0, Math.PI * 2);
    }
    update(dt, game) {
        this.noticePlayer(game, 340);
        const p = game.player;
        if (this.aggro) {
            this.orbit += dt * 0.9;
            const tx = p.x + Math.cos(this.orbit) * 170, ty = p.y + Math.sin(this.orbit) * 130;
            const sp = this.charge > 0 ? 0.3 : 2;
            this.vx = clamp((tx - this.x) * sp, -220, 220); this.vy = clamp((ty - this.y) * sp, -220, 220);
            if (this.charge > 0) {
                this.charge -= dt;
                if (this.charge <= 0) {
                    const a = angleTo(this, p);
                    game.shots.push(new Shot(this.x, this.y - 18, a, { speed: 240, team: 'bad', damage: 1, color: '#ff5050', life: 2.2 }));
                    Sound.play('badpew');
                    this.zapT = rand(2.6, 3.6);
                }
            } else {
                this.zapT -= dt;
                if (this.zapT <= 0) this.charge = 0.6;     // glows red... then ZAP
            }
        } else {
            this.vx = Math.cos(this.t) * 40; this.vy = Math.sin(this.t * 1.3) * 30;
        }
        this.physics(dt, game);
    }
    draw(ctx, time) {
        ellipse(ctx, this.x, this.y + 8, 10, 3, 'rgba(0,0,0,0.3)');
        const y = this.y - 18 + Math.sin(this.t * 4) * 2;
        ctx.strokeStyle = '#3a404c'; ctx.lineWidth = 2;
        for (const [ox, oy] of [[-11, -5], [11, -5], [-11, 5], [11, 5]]) {
            ctx.beginPath(); ctx.moveTo(this.x, y); ctx.lineTo(this.x + ox, y + oy); ctx.stroke();
            ellipse(ctx, this.x + ox, y + oy - 2, 7, 2 + Math.abs(Math.sin(time * 40 + ox)) * 1.5, 'rgba(200,210,230,0.55)');
        }
        ellipse(ctx, this.x, y, 10, 7, '#4a5262');
        ellipse(ctx, this.x, y - 2, 7, 4, '#6b7486');
        const eye = this.charge > 0 ? '#ff4040' : '#7fd3ff';
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, this.x, y + 2, this.charge > 0 ? 9 : 5, eye + '66');
        ctx.globalCompositeOperation = 'source-over';
        circle(ctx, this.x, y + 2, 3, eye);
        this.drawFlash(ctx, 11, 9);
    }
}

// ------------------------------------------------------------
class LaserTurret extends TechMob {
    constructor(x, y) {
        super(x, y);
        this.r = 18; this.hp = this.maxHp = 4;
        this.knockResist = 0;
        this.coinDrop = [2, 3];
        this.touchDamage = 0;
        this.aim = Math.PI / 2;
        this.state = 'track'; this.timer = rand(1.5, 3);
    }
    update(dt, game) {
        this.noticePlayer(game, 380);
        const p = game.player;
        this.t += dt; this.flash -= dt;
        if (!this.aggro) return;
        if (this.state === 'track') {
            this.aim += clamp(angleDiff(this.aim, angleTo(this, p)), -1.6 * dt, 1.6 * dt);
            this.timer -= dt;
            if (this.timer <= 0) { this.state = 'warn'; this.timer = 0.9; Sound.play('charge'); }
        } else if (this.state === 'warn') {           // thin red line - MOVE!
            this.timer -= dt;
            if (this.timer <= 0) { this.state = 'fire'; this.timer = 0.6; Sound.play('laser'); }
        } else if (this.state === 'fire') {
            this.timer -= dt;
            const len = rayLength(game.level, this.x, this.y, this.aim, 420);
            if (laserHits(p, this.x, this.y, this.aim, len)) p.hurt(1, this.x, this.y, game);
            if (this.timer <= 0) { this.state = 'track'; this.timer = rand(2.4, 3.2); }
        }
    }
    draw(ctx, time, game) {
        if (this.state === 'warn' || this.state === 'fire') {
            const len = rayLength(game.level, this.x, this.y, this.aim, 420);
            drawLaser(ctx, this.x, this.y - 6, this.aim, len, this.state === 'warn', time);
        }
        ellipse(ctx, this.x, this.y + 12, 20, 6, 'rgba(0,0,0,0.35)');
        circle(ctx, this.x, this.y + 4, 18, '#3a404c');
        ctx.fillStyle = '#ffd23f';
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + 0.4;
            ctx.beginPath(); ctx.arc(this.x, this.y + 4, 18, a, a + 0.5); ctx.lineTo(this.x, this.y + 4); ctx.fill();
        }
        circle(ctx, this.x, this.y + 4, 11, '#2b2f38');
        ctx.save();
        ctx.translate(this.x, this.y - 6); ctx.rotate(this.aim);
        rrect(ctx, 0, -5, 28, 10, 3, '#6b7486');
        ctx.restore();
        circle(ctx, this.x, this.y - 6, 12, '#8a93a3');
        circle(ctx, this.x + Math.cos(this.aim) * 5, this.y - 6 + Math.sin(this.aim) * 5, 4, this.state === 'track' ? '#7fd3ff' : '#ff4040');
        this.drawFlash(ctx, 18, 18);
    }
}

// ------------------------------------------------------------
class SpiderBot extends TechMob {
    constructor(x, y, mini = false) {
        super(x, y);
        this.mini = mini;
        this.r = mini ? 9 : 14;
        this.hp = this.maxHp = mini ? 1 : 2;
        this.coinDrop = mini ? [0, 1] : [1, 2];
        this.state = 'walk'; this.timer = rand(1, 2);
        this.countsForGate = !mini;
        this.aggro = mini;
        this.jumpA = 0;
    }
    update(dt, game) {
        this.noticePlayer(game, 300);
        const p = game.player;
        this.timer -= dt;
        if (this.state === 'walk') {
            const a = this.aggro ? angleTo(this, p) + Math.sin(this.t * 3) * 0.6 : this.t * 0.7;
            const s = this.aggro ? 90 : 30;
            this.vx = Math.cos(a) * s; this.vy = Math.sin(a) * s;
            if (this.aggro && this.timer <= 0 && dist(this, p) < 260) { this.state = 'crouch'; this.timer = 0.5; }
        } else if (this.state === 'crouch') {
            this.vx = this.vy = 0;
            this.jumpA = angleTo(this, p);
            if (this.timer <= 0) { this.state = 'jump'; this.timer = 0.35; Sound.play('jump'); }
        } else if (this.state === 'jump') {
            this.vx = Math.cos(this.jumpA) * 360; this.vy = Math.sin(this.jumpA) * 360;
            if (this.timer <= 0) { this.state = 'walk'; this.timer = rand(1.6, 2.4); }
        }
        this.physics(dt, game);
    }
    die(game) {
        super.die(game);
        if (!this.mini) {                                   // SPLIT!
            for (const side of [-1, 1]) {
                const m = new SpiderBot(this.x + side * 14, this.y, true);
                m.kx = side * 200;
                game.enemies.push(m);
            }
            FloatText.add(this.x, this.y - 30, 'SPLIT!', '#9be7ff', 16);
        }
    }
    draw(ctx, time) {
        const s = this.mini ? 0.65 : 1;
        const lift = this.state === 'jump' ? Math.sin((1 - this.timer / 0.35) * Math.PI) * 14 : 0;
        const y = this.y - lift, crouch = this.state === 'crouch' ? 3 : 0;
        ellipse(ctx, this.x, this.y + 8 * s, 14 * s, 4 * s, 'rgba(0,0,0,0.3)');
        ctx.strokeStyle = '#3a404c'; ctx.lineWidth = 2.5 * s; ctx.lineCap = 'round';
        for (let i = 0; i < 4; i++) {
            const side = i < 2 ? -1 : 1, front = i % 2 ? 1 : -1;
            const wig = Math.sin(this.t * 18 + i) * 3 * s;
            ctx.beginPath();
            ctx.moveTo(this.x + side * 5 * s, y + crouch);
            ctx.lineTo(this.x + side * 15 * s, y - 8 * s + wig + crouch);
            ctx.lineTo(this.x + side * 19 * s + front * 3, y + 9 * s + crouch);
            ctx.stroke();
        }
        circle(ctx, this.x, y + crouch, 11 * s, '#6b7380');
        circle(ctx, this.x, y - 3 * s + crouch, 7 * s, '#8a93a3');
        circle(ctx, this.x, y + 2 * s + crouch, 3 * s, this.state === 'crouch' ? '#ff4040' : '#ff8c3a');
        if (this.state === 'crouch') outlinedText(ctx, '!', this.x, y - 24, 18, '#ff5e3a');
        this.drawFlash(ctx, 11 * s, 11 * s);
    }
}

// ------------------------------------------------------------
class ShieldMech extends TechMob {
    constructor(x, y) {
        super(x, y);
        this.r = 20; this.hp = this.maxHp = 6;
        this.knockResist = 0.3;
        this.coinDrop = [3, 4];
        this.facing = Math.PI / 2;
        this.state = 'walk'; this.timer = 0; this.cooldown = 1;
        this.clangT = 0;
    }
    takeHit(dmg, angle, knock, game) {
        // Is the hit coming from the FRONT? Then the shield blocks it!
        const fromDir = angle + Math.PI;
        if (dmg < SETTINGS.specialDamage && Math.abs(angleDiff(this.facing, fromDir)) < 1.15) {
            this.kx += Math.cos(angle) * 60; this.ky += Math.sin(angle) * 60;
            sparkleBurst(this.x + Math.cos(this.facing) * 22, this.y + Math.sin(this.facing) * 22, '#9be7ff', 5);
            if (this.clangT <= 0) {
                this.clangT = 0.5;
                Sound.play('clang');
                FloatText.add(this.x, this.y - 40, 'CLANG! Hit its back!', '#9be7ff', 14);
            }
            return;
        }
        super.takeHit(dmg, angle, knock, game);
    }
    update(dt, game) {
        this.noticePlayer(game, 320);
        const p = game.player;
        this.cooldown -= dt; this.clangT -= dt;
        const want = angleTo(this, p);
        if (this.state === 'walk') {
            this.facing += clamp(angleDiff(this.facing, want), -1.4 * dt, 1.4 * dt);    // turns slowly - sneak around it!
            if (this.aggro) {
                this.vx = Math.cos(this.facing) * 55; this.vy = Math.sin(this.facing) * 55;
                if (dist(this, p) < 75 && this.cooldown <= 0) { this.state = 'windup'; this.timer = 0.6; }
            } else { this.vx = this.vy = 0; }
        } else if (this.state === 'windup') {
            this.vx = this.vy = 0;
            this.timer -= dt;
            if (this.timer <= 0) { this.state = 'bash'; this.timer = 0.25; this.vx = Math.cos(this.facing) * 340; this.vy = Math.sin(this.facing) * 340; }
        } else if (this.state === 'bash') {
            this.timer -= dt;
            if (this.timer <= 0) { this.state = 'walk'; this.cooldown = 1.4; }
        }
        this.physics(dt, game);
    }
    draw(ctx, time) {
        const f = this.facing, fx = Math.cos(f), fy = Math.sin(f);
        const shield = () => {
            ctx.save();
            ctx.translate(this.x + fx * 20, this.y - 10 + fy * 14);
            ctx.rotate(f);
            rrect(ctx, -5, -22, 10, 44, 4, 'rgba(155,231,255,0.75)');
            ctx.strokeStyle = '#e8edf2'; ctx.lineWidth = 2; ctx.strokeRect(-5, -22, 10, 44);
            ctx.restore();
        };
        if (fy < 0) shield();
        ellipse(ctx, this.x, this.y + 14, 20, 6, 'rgba(0,0,0,0.35)');
        const step = Math.hypot(this.vx, this.vy) > 5 ? Math.sin(this.t * 10) * 2 : 0;
        rrect(ctx, this.x - 14, this.y + 2 + step, 10, 12, 3, '#3a404c');
        rrect(ctx, this.x + 4, this.y + 2 - step, 10, 12, 3, '#3a404c');
        rrect(ctx, this.x - 18, this.y - 28, 36, 32, 8, '#2f4f8a');
        rrect(ctx, this.x - 12, this.y - 42, 24, 18, 6, '#e8edf2');
        rrect(ctx, this.x - 9, this.y - 37, 18, 6, 3, '#0d0f14');
        circle(ctx, this.x - 4 + fx * 3, this.y - 34, 2, '#c77dff'); circle(ctx, this.x + 4 + fx * 3, this.y - 34, 2, '#c77dff');
        if (fy >= 0) shield();
        if (this.state === 'windup') outlinedText(ctx, '!', this.x, this.y - 58, 24, '#ff5e3a');
        this.drawFlash(ctx, 18, 24);
    }
}

// ------------------------------------------------------------
class BombBot extends TechMob {
    constructor(x, y) {
        super(x, y);
        this.r = 13; this.hp = this.maxHp = 2;
        this.knockResist = 1.6;           // easy to whack around!
        this.coinDrop = [1, 2];
        this.fuse = 0;                    // 0 = not lit yet
        this.beepT = 0;
        this.touchDamage = 0;
    }
    update(dt, game) {
        this.noticePlayer(game, 300);
        const p = game.player;
        if (this.aggro) {
            const a = angleTo(this, p), s = this.fuse > 0 ? 40 : 120;
            this.vx = Math.cos(a) * s; this.vy = Math.sin(a) * s;
            if (!this.fuse && dist(this, p) < 100) { this.fuse = 2.0; FloatText.add(this.x, this.y - 30, 'BEEP!', '#ff5e3a', 14); }
        }
        if (this.fuse > 0) {
            this.fuse -= dt;
            this.beepT -= dt;
            if (this.beepT <= 0) { this.beepT = Math.max(0.08, this.fuse * 0.22); Sound.play('beep'); }
            if (this.fuse <= 0) { this.explode(game, true); return; }
        }
        this.physics(dt, game);
    }
    // BOOM! Hurts other robots... and you, if you're too close
    explode(game, hurtsPlayer) {
        if (this.dead) return;
        this.dead = true;
        const R = 85;
        poof(this.x, this.y, 1.4, ['#ffe066', '#ff9f1c', '#ff5e3a', '#ffffff']);
        for (let i = 0; i < 20; i++) flame(this.x, this.y, rand(0, Math.PI * 2), 260, 1.3);
        Sound.play('crash');
        game.shake = Math.max(game.shake, 10);
        FloatText.add(this.x, this.y - 30, 'BOOM!', '#ffb347', 22);
        if (hurtsPlayer && dist(this, game.player) < R + game.player.r) game.player.hurt(1, this.x, this.y, game);
        for (const e of game.enemies) {
            if (e === this || !isHostile(e) || dist(this, e) > R + e.r) continue;
            e.takeHit(4, angleTo(this, e), 400, game);
        }
        game.dropLoot(this);
    }
    die(game) { this.explode(game, false); }     // beat it before it goes off = it only hurts robots
    draw(ctx, time) {
        if (this.fuse > 0) {
            ctx.strokeStyle = `rgba(255,60,40,${0.35 + Math.sin(time * 20) * 0.3})`; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(this.x, this.y, 85, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = `rgba(255,60,40,${0.08 + (1 - this.fuse / 2) * 0.15})`;
            ctx.beginPath(); ctx.arc(this.x, this.y, 85, 0, Math.PI * 2); ctx.fill();
        }
        ellipse(ctx, this.x, this.y + 11, 13, 4, 'rgba(0,0,0,0.35)');
        const roll = this.t * 8;
        circle(ctx, this.x - 9, this.y + 8, 4, '#222'); circle(ctx, this.x + 9, this.y + 8, 4, '#222');
        circle(ctx, this.x, this.y - 2, 13, '#2b2b33');
        circle(ctx, this.x - 4, this.y - 7, 4, 'rgba(255,255,255,0.25)');
        ctx.strokeStyle = '#3a3a44'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(this.x - 12, this.y - 2 + Math.sin(roll) * 3); ctx.lineTo(this.x + 12, this.y - 2 - Math.sin(roll) * 3); ctx.stroke();
        ctx.strokeStyle = '#c9a36a'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(this.x, this.y - 15); ctx.quadraticCurveTo(this.x + 6, this.y - 22, this.x + 3, this.y - 26); ctx.stroke();
        const blink = this.fuse > 0 ? Math.sin(time * (40 - this.fuse * 14)) > 0 : Math.sin(time * 3) > 0.7;
        circle(ctx, this.x, this.y - 3, 4, blink ? '#ff3b3b' : '#5a1a1a');
        if (this.fuse > 0) {
            circle(ctx, this.x + 3, this.y - 27, 3 + Math.random() * 2, '#ffe066');
            if (Math.random() < 0.5) sparkleBurst(this.x + 3, this.y - 27, '#ffb347', 1);
        }
        this.drawFlash(ctx, 13, 13);
    }
}

// ------------------------------------------------------------
// SECURITY MECH - mini-boss. Beat it to open the hangar door!
class SecurityMech extends TechMob {
    constructor(x, y) {
        super(x, y);
        this.r = 30;
        this.hp = this.maxHp = SETTINGS.miniBossHealth;
        this.isMiniBoss = true;
        this.countsForGate = false;
        this.knockResist = 0.15;
        this.coinDrop = [8, 8];
        this.state = 'walk'; this.timer = 1.5;
        this.aim = Math.PI / 2;
        this.summoned = false;
        this.step = 0;
    }
    update(dt, game) {
        this.noticePlayer(game, 360);
        const p = game.player;
        if (!this.aggro) { this.t += dt; return; }
        this.timer -= dt;
        this.vx = this.vy = 0;
        if (this.state === 'walk') {
            const a = angleTo(this, p);
            this.vx = Math.cos(a) * 55; this.vy = Math.sin(a) * 55;
            this.step = Math.sin(this.t * 6);
            if (this.timer <= 0) {
                if (!this.summoned && this.hp <= this.maxHp / 2) {
                    this.summoned = true;
                    for (const side of [-1, 1]) game.enemies.push(new PatrolDrone(this.x + side * 50, this.y));
                    FloatText.add(this.x, this.y - 90, 'CALLING BACKUP!', '#ff8fa3', 16);
                    this.timer = 1;
                } else if (dist(this, p) < 140) { this.state = 'stompWarn'; this.timer = 0.9; }
                else { this.state = 'laserWarn'; this.timer = 1.0; this.aim = angleTo(this, p); Sound.play('charge'); }
            }
        } else if (this.state === 'laserWarn') {
            if (this.timer > 0.35) this.aim = angleTo(this, p);      // locks in just before firing
            if (this.timer <= 0) { this.state = 'laser'; this.timer = 0.6; Sound.play('laser'); }
        } else if (this.state === 'laser') {
            const len = rayLength(game.level, this.x, this.y, this.aim, 460);
            if (laserHits(p, this.x, this.y, this.aim, len)) p.hurt(1, this.x, this.y, game);
            if (this.timer <= 0) { this.state = 'walk'; this.timer = rand(1.6, 2.2); }
        } else if (this.state === 'stompWarn') {
            if (this.timer <= 0) {
                Sound.play('thud'); game.shake = 10; dust(this.x, this.y + 10, 14);
                if (dist(this, p) < 140) p.hurt(1, this.x, this.y, game);
                this.state = 'walk'; this.timer = rand(1.6, 2.2);
            }
        }
        this.physics(dt, game);
    }
    die(game) {
        super.die(game);
        boltPoof(this.x, this.y - 30, 2);
        game.pickups.push(makePickup('heart', this.x, this.y), makePickup('heart', this.x, this.y));
    }
    draw(ctx, time, game) {
        if (this.state === 'laserWarn' || this.state === 'laser') {
            const len = rayLength(game.level, this.x, this.y, this.aim, 460);
            drawLaser(ctx, this.x, this.y - 10, this.aim, len, this.state === 'laserWarn', time);
        }
        if (this.state === 'stompWarn') {
            ctx.fillStyle = `rgba(255,50,40,${0.15 + Math.sin(time * 20) * 0.08})`;
            ctx.beginPath(); ctx.arc(this.x, this.y, 140, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(255,50,40,0.7)'; ctx.lineWidth = 3; ctx.stroke();
        }
        const shake = this.state === 'stompWarn' ? Math.sin(time * 50) * 2 : 0;
        drawRobot(ctx, this.x + shake, this.y + 26, 0.5, { evil: true, step: this.step, color: '#4a4f5c' }, time);
        if (this.flash > 0) { ctx.globalAlpha = 0.6; ellipse(ctx, this.x, this.y - 18, 30, 50, '#ffffff'); ctx.globalAlpha = 1; }
    }
}
