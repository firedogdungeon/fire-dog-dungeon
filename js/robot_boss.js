// ============================================================
//  ROBOT_BOSS.JS - the Police HQ boss fight, in TWO parts!
//
//  PART 1: MEGA-COP 9000, the giant police robot
//   Its armor is TOO TOUGH to hurt (CLANG!)... except when it
//   OVERHEATS after an attack. Then its chest core glows orange.
//   HIT THE GLOWING CORE!
//    LASER SWEEP - a red zone shows where the laser will sweep.
//                  Get BEHIND the robot!
//    STOMP       - a red circle around its feet. Get OUT!
//    MISSILES    - red circles on the floor. Move off them!
//
//  PART 2: COMMANDER GLOOM, leader of the Shades
//   Jumps out of the robot when you break it. Throws purple
//   orbs, dashes at you (watch for the purple line), and
//   teleports. After a dash he's tired - hit him then!
// ============================================================

class GiantRobot extends Monster {
    constructor(x, y, arena) {
        super(x, y);
        this.r = 58;
        this.hp = this.maxHp = SETTINGS.robotHealth;
        this.isBoss = true;
        this.countsForGate = false;
        this.knockResist = 0;
        this.coinDrop = [15, 15];
        this.arena = arena;
        this.state = 'sleep';
        this.timer = 0;
        this.evil = true;
        this.enraged = false;
        this.step = 0;
        this.laserA = 0; this.sweepFrom = 0; this.sweepTo = 0;
        this.missiles = [];
        this.clangT = 0;
        this.tilt = 0;
        this.hatch = false;
        this.attackN = 0;
        this.toldCore = false;
    }

    canBeHit() { return !this.dead && !['sleep', 'intro', 'down', 'good'].includes(this.state); }
    canTouch() { return this.canBeHit() && this.state !== 'overheat'; }   // safe to walk up and hit the core!

    wake(game) {
        this.state = 'intro'; this.timer = 2.2;
        Sound.play('powerup');
        game.shake = 10;
        game.showBanner(SETTINGS.robotName, 'The giant robot powers up!', 2.5);
    }

    takeHit(dmg, angle, knock, game) {
        if (!this.canBeHit()) return;
        // the armor is too strong... unless it's overheating (or it's your SPIN STORM)
        if (this.state !== 'overheat' && dmg < SETTINGS.specialDamage) {
            sparkleBurst(this.x - Math.cos(angle) * 40, this.y - 40 - Math.sin(angle) * 20, '#9be7ff', 4);
            if (this.clangT <= 0) {
                this.clangT = 0.6;
                Sound.play('clang');
                FloatText.add(this.x, this.y - 150, 'CLANG! Wait for the core to glow!', '#9be7ff', 15);
            }
            return;
        }
        this.hp -= dmg;
        this.flash = 0.12;
        if (this.hp <= 0) {
            this.hp = 0;
            this.state = 'down'; this.timer = 2.6;
            this.missiles = [];
            Sound.play('powerdown');
            game.shake = 20;
        }
    }

    clampToArena() {
        const a = this.arena, m = this.r;
        this.x = clamp(this.x, a.x1 + m, a.x2 - m);
        this.y = clamp(this.y, a.y1 + m + 60, a.y2 - m);
    }

    update(dt, game) {
        const p = game.player;
        this.t += dt; this.flash -= dt; this.clangT -= dt;
        this.timer -= dt;
        if (!this.enraged && this.canBeHit() && this.hp <= this.maxHp / 2) {
            this.enraged = true;
            game.showBanner(`${SETTINGS.robotName} IS OVERLOADING!`, 'It\'s getting faster!', 2.2);
            Sound.play('powerup');
        }
        const speed = this.enraged ? 1.2 : 1;
        this.updateMissiles(dt, game);

        switch (this.state) {
            case 'sleep': break;
            case 'intro':
                if (this.timer <= 0) { this.state = 'walk'; this.timer = 1.2; }
                break;
            case 'walk': {
                const a = angleTo(this, p);
                this.x += Math.cos(a) * 45 * dt; this.y += Math.sin(a) * 45 * dt;
                this.step = Math.sin(this.t * 4);
                if (Math.random() < dt * 2) { Sound.play('thud'); game.shake = Math.max(game.shake, 3); }
                if (this.timer <= 0) this.chooseAttack(game);
                break;
            }
            case 'laserWarn':
                if (this.timer <= 0) { this.state = 'laser'; this.timer = 2.0 / speed; this.laserA = this.sweepFrom; Sound.play('laser'); }
                break;
            case 'laser': {
                const k = 1 - this.timer / (2.0 / speed);
                this.laserA = this.sweepFrom + (this.sweepTo - this.sweepFrom) * clamp(k, 0, 1);
                if (laserHits(p, this.x, this.y, this.laserA, 560)) p.hurt(1, this.x, this.y, game);
                const len = rayLength(game.level, this.x, this.y, this.laserA, 560);
                if (Math.random() < 0.5) sparkleBurst(this.x + Math.cos(this.laserA) * len, this.y + Math.sin(this.laserA) * len, '#ff6060', 1);
                if (this.timer <= 0) this.overheat(game);
                break;
            }
            case 'stompWarn':
                this.step = Math.sin(this.t * 30) * 0.3;
                if (this.timer <= 0) {
                    Sound.play('thud'); Sound.play('crash');
                    game.shake = 18;
                    dust(this.x, this.y + 40, 24);
                    if (dist(this, p) < 170) p.hurt(1, this.x, this.y, game);
                    this.overheat(game);
                }
                break;
            case 'missileLaunch':
                if (Math.random() < dt * 20) flame(this.x + pick([-56, 56]), this.y - 120, -Math.PI / 2, 300, 0.8);
                if (this.timer <= 0) {
                    const n = this.enraged ? 5 : 4;
                    for (let i = 0; i < n; i++) {
                        const tx = i === 0 ? p.x : p.x + rand(-200, 200), ty = i === 0 ? p.y : p.y + rand(-140, 140);
                        this.missiles.push({ x: clamp(tx, this.arena.x1 + 30, this.arena.x2 - 30), y: clamp(ty, this.arena.y1 + 30, this.arena.y2 - 30),
                                             t: -i * 0.25, fall: 1.4 });
                    }
                    this.state = 'missileWait'; this.timer = 1.6 + n * 0.25;
                }
                break;
            case 'missileWait':
                if (this.timer <= 0) this.overheat(game);
                break;
            case 'summon':
                if (this.timer <= 0) {
                    for (const side of [-1, 1]) game.enemies.push(new PatrolDrone(this.x + side * 90, this.y + 40));
                    this.state = 'walk'; this.timer = 1;
                }
                break;
            case 'overheat':
                // steam! the core glows! HIT IT NOW!
                if (Math.random() < dt * 25) Particles.add({ x: this.x + rand(-40, 40), y: this.y - rand(60, 120), vx: rand(-20, 20), vy: -80,
                                                               life: 0.8, size: rand(6, 12), color: '#e8e8f0', drag: 1 });
                if (this.timer <= 0) { this.state = 'walk'; this.timer = rand(1, 1.6); }
                break;
            case 'down':
                this.tilt = Math.min(0.12, this.tilt + dt * 0.1);
                if (Math.random() < dt * 14) sparkleBurst(this.x + rand(-50, 50), this.y - rand(20, 140), pick(['#ffe066', '#9be7ff']), 4);
                if (Math.random() < dt * 10) Particles.add({ x: this.x + rand(-40, 40), y: this.y - rand(40, 140), vy: -60, life: 1, size: rand(8, 14), color: '#555a66', drag: 1 });
                break;
        }
        this.clampToArena();
    }

    eye() { return { x: this.x, y: this.y - 120 }; }

    chooseAttack(game) {
        const p = game.player;
        this.attackN++;
        if (this.enraged && this.attackN % 4 === 0) { this.state = 'summon'; this.timer = 0.8; Sound.play('beep'); return; }
        const d = dist(this, p);
        const pickN = d < 150 ? 'stomp' : (this.attackN % 2 ? 'laser' : 'missiles');
        if (pickN === 'stomp') { this.state = 'stompWarn'; this.timer = 1.4; Sound.play('charge'); }
        else if (pickN === 'laser') {
            const a = angleTo(this, p), dir = Math.random() < 0.5 ? -1 : 1;
            this.sweepFrom = a - dir * 0.75; this.sweepTo = a + dir * 0.75;
            this.state = 'laserWarn'; this.timer = 1.3;
            Sound.play('charge');
        } else { this.state = 'missileLaunch'; this.timer = 0.7; Sound.play('jump'); }
    }

    overheat(game) {
        this.state = 'overheat';
        this.timer = this.enraged ? 2.6 : 3.2;
        Sound.play('steam');
        if (!this.toldCore) { this.toldCore = true; FloatText.add(this.x, this.y - 160, 'OVERHEATING! HIT THE GLOWING CORE!', '#ffb347', 18); }
    }

    updateMissiles(dt, game) {
        const p = game.player;
        for (const m of this.missiles) {
            m.t += dt;
            if (m.t >= m.fall && !m.done) {
                m.done = true;
                if (dist(p, m) < 50) p.hurt(1, m.x, m.y, game);
                poof(m.x, m.y, 0.8, ['#ffe066', '#ff9f1c', '#ff5e3a']);
                for (let i = 0; i < 8; i++) flame(m.x, m.y, rand(0, Math.PI * 2), 160, 1);
                Sound.play('crash');
                game.shake = Math.max(game.shake, 6);
            }
        }
        this.missiles = this.missiles.filter((m) => !m.done);
    }

    // red warning zones, drawn on the floor
    // keeps the laser drawings inside the hangar walls
    clipToArena(ctx) {
        const a = this.arena;
        ctx.save();
        ctx.beginPath(); ctx.rect(a.x1, a.y1, a.x2 - a.x1, a.y2 - a.y1); ctx.clip();
    }

    drawGround(ctx, time) {
        if (this.state === 'laserWarn') {
            this.clipToArena(ctx);
            ctx.fillStyle = `rgba(255,50,40,${0.14 + Math.sin(time * 16) * 0.06})`;
            ctx.beginPath(); ctx.moveTo(this.x, this.y);
            ctx.arc(this.x, this.y, 560, Math.min(this.sweepFrom, this.sweepTo), Math.max(this.sweepFrom, this.sweepTo));
            ctx.closePath(); ctx.fill();
            drawLaser(ctx, this.x, this.y, this.sweepFrom, 560, true, time);
            ctx.restore();
        }
        if (this.state === 'stompWarn') {
            ctx.fillStyle = `rgba(255,50,40,${0.16 + Math.sin(time * 20) * 0.08})`;
            ctx.beginPath(); ctx.arc(this.x, this.y, 170, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(255,50,40,0.75)'; ctx.lineWidth = 4; ctx.stroke();
        }
        for (const m of this.missiles) {
            if (m.t < 0) continue;
            const k = Math.min(1, m.t / m.fall);
            ctx.strokeStyle = `rgba(255,60,40,${0.4 + k * 0.5})`; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(m.x, m.y, 50, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = `rgba(255,60,40,${0.12 + k * 0.2})`;
            ctx.beginPath(); ctx.arc(m.x, m.y, 50 * k, 0, Math.PI * 2); ctx.fill();
        }
    }

    draw(ctx, time) {
        const shake = this.state === 'stompWarn' ? Math.sin(time * 50) * 3 : 0;
        const core = this.state === 'overheat' ? 1 : 0;
        const eyes = this.state === 'good' ? '#7fd3ff' : this.state === 'down' ? '#444444' : null;
        drawRobot(ctx, this.x + shake, this.y + 50, 1, { evil: this.evil, step: this.step, core, tilt: this.tilt, hatch: this.hatch, eyes }, time);
        if (this.state === 'laser') { this.clipToArena(ctx); drawLaser(ctx, this.x, this.y, this.laserA, 560, false, time); ctx.restore(); }
        if (this.flash > 0) { ctx.globalAlpha = 0.5; circle(ctx, this.x, this.y - 36, 30, '#ffffff'); ctx.globalAlpha = 1; }
        if (this.state === 'overheat') outlinedText(ctx, 'HIT THE CORE!', this.x, this.y - 150, 16, `rgba(255,180,70,${0.6 + Math.sin(time * 10) * 0.4})`);
        // missiles falling from the sky
        for (const m of this.missiles) {
            if (m.t < 0) continue;
            const k = Math.min(1, m.t / m.fall), y = m.y - (1 - k) * 520;
            ctx.fillStyle = '#c0c6d0';
            ctx.beginPath(); ctx.moveTo(m.x, y + 14); ctx.lineTo(m.x - 6, y); ctx.lineTo(m.x - 6, y - 16); ctx.lineTo(m.x + 6, y - 16); ctx.lineTo(m.x + 6, y); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#c0392b'; ctx.fillRect(m.x - 6, y - 6, 12, 4);
            flame(m.x, y - 18, -Math.PI / 2, 120, 0.6);
        }
    }
}

// ------------------------------------------------------------
const GLOOM_LOOK = {
    skin: '#1a1226', hair: '#000', hairStyle: 'bald', outfit: 'cape',
    shirt: '#2b1d40', accent: '#5a1f8a', pants: '#1a1226', shoes: '#000', hat: 'crown',
};

class CommanderGloom extends Monster {
    constructor(x, y, arena) {
        super(x, y);
        this.r = 20;
        this.hp = this.maxHp = SETTINGS.gloomHealth;
        this.isGloom = true;
        this.countsForGate = false;
        this.knockResist = 0.4;
        this.coinDrop = [20, 20];
        this.arena = arena;
        this.state = 'enter'; this.timer = 1.0;
        this.fromY = y - 120;
        this.facing = Math.PI / 2;
        this.alpha = 1;
        this.summoned = false;
        this.dashA = 0;
        this.escaped = false;
        this.moves = 0;
    }
    canBeHit() { return !this.dead && !['enter', 'fadeOut', 'fadeIn', 'escape'].includes(this.state); }
    canTouch() { return this.state === 'dash'; }

    takeHit(dmg, angle, knock, game) {
        if (!this.canBeHit()) return;
        this.hp -= dmg;
        this.flash = 0.12;
        this.kx += Math.cos(angle) * knock * this.knockResist;
        this.ky += Math.sin(angle) * knock * this.knockResist;
        if (this.hp <= 0) this.escape(game);
    }

    // Gloom doesn't go POOF - he ESCAPES in purple smoke!
    escape(game) {
        this.hp = 0;
        this.state = 'escape'; this.timer = 0.6;
        Sound.play('zap');
        game.dropLoot(this);
    }

    update(dt, game) {
        const p = game.player, A = this.arena;
        this.t += dt; this.flash -= dt; this.timer -= dt;
        this.vx = this.vy = 0;
        this.facing = angleTo(this, p);
        switch (this.state) {
            case 'enter': {                      // jumping out of the robot
                const k = 1 - Math.max(0, this.timer) / 1.0;
                this.lift = -Math.sin(k * Math.PI) * 80;
                if (this.timer <= 0) { this.lift = 0; this.state = 'float'; this.timer = 1.2; dust(this.x, this.y + 10, 10); }
                break;
            }
            case 'float': {
                const d = dist(this, p), a = angleTo(this, p);
                let s = 0;
                if (d < 180) s = -110; else if (d > 300) s = 90;
                const side = Math.sin(this.t * 1.2) * 90;
                this.vx = Math.cos(a) * s + Math.cos(a + Math.PI / 2) * side;
                this.vy = Math.sin(a) * s + Math.sin(a + Math.PI / 2) * side;
                if (this.timer <= 0) this.chooseMove(game);
                break;
            }
            case 'volleyWarn':
                if (Math.random() < dt * 30) Particles.add({ x: this.x + rand(-16, 16), y: this.y - 30 + rand(-10, 10), vy: -30, life: 0.4, size: 3, color: pick(SHADE_COLORS), glow: true });
                if (this.timer <= 0) {
                    const a = angleTo(this, p), n = this.hp < this.maxHp / 2 ? 7 : 5;
                    for (let i = 0; i < n; i++) {
                        const aa = a + (i - (n - 1) / 2) * 0.24;
                        game.shots.push(new Shot(this.x, this.y - 20, aa, { speed: 190, team: 'bad', damage: 1, kind: 'orb', r: 8, life: 3, color: '#b48cff' }));
                    }
                    Sound.play('orb');
                    this.state = 'float'; this.timer = rand(1.2, 1.8);
                }
                break;
            case 'dashWarn':
                if (this.timer > 0.3) this.dashA = angleTo(this, p);
                if (this.timer <= 0) { this.state = 'dash'; this.timer = 0.45; Sound.play('swing'); }
                break;
            case 'dash':
                this.vx = Math.cos(this.dashA) * 560; this.vy = Math.sin(this.dashA) * 560;
                if (Math.random() < 0.6) Particles.add({ x: this.x, y: this.y - 10, life: 0.4, size: 10, color: '#5a1f8a' });
                if (this.timer <= 0) {
                    this.state = 'tired'; this.timer = 1.6;
                    FloatText.add(this.x, this.y - 50, 'huff... puff...', '#d38bff', 14);
                }
                break;
            case 'tired':                          // out of breath - HIT HIM!
                if (this.timer <= 0) { this.state = 'float'; this.timer = 1; }
                break;
            case 'fadeOut':
                this.alpha = Math.max(0, this.timer / 0.5);
                if (this.timer <= 0) {
                    this.x = rand(A.x1 + 80, A.x2 - 80); this.y = rand(A.y1 + 80, A.y2 - 80);
                    poof(this.x, this.y, 0.7, SHADE_COLORS);
                    this.state = 'fadeIn'; this.timer = 0.4;
                }
                break;
            case 'fadeIn':
                this.alpha = 1 - Math.max(0, this.timer / 0.4);
                if (this.timer <= 0) { this.alpha = 1; this.state = 'volleyWarn'; this.timer = 0.7; }
                break;
            case 'summon':
                if (this.timer <= 0) {
                    for (const side of [-1, 1]) {
                        const s = new Shade(this.x + side * 70, this.y);
                        s.aggro = true;
                        game.enemies.push(s);
                        poof(s.x, s.y, 0.7, SHADE_COLORS);
                    }
                    this.state = 'float'; this.timer = 1.5;
                }
                break;
            case 'escape':
                this.alpha = Math.max(0, this.timer / 0.6);
                if (Math.random() < 0.8) poof(this.x + rand(-10, 10), this.y - rand(0, 30), 0.4, SHADE_COLORS);
                if (this.timer <= 0) { this.dead = true; this.escaped = true; }
                break;
        }
        moveAndCollide(this, (this.vx + this.kx) * dt, (this.vy + this.ky) * dt, game.level);
        const decay = Math.exp(-9 * dt);
        this.kx *= decay; this.ky *= decay;
    }

    chooseMove(game) {
        this.moves++;
        if (!this.summoned && this.hp <= this.maxHp / 2) {
            this.summoned = true;
            this.state = 'summon'; this.timer = 0.8;
            FloatText.add(this.x, this.y - 60, 'SHADES! TO ME!', '#d38bff', 18);
            return;
        }
        const m = this.moves % 3;
        if (m === 0) { this.state = 'fadeOut'; this.timer = 0.5; Sound.play('orb'); }
        else if (m === 1) { this.state = 'dashWarn'; this.timer = 0.9; }
        else { this.state = 'volleyWarn'; this.timer = 0.7; }
    }

    draw(ctx, time) {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        if (this.state === 'dashWarn') {
            ctx.strokeStyle = `rgba(200,120,255,${0.5 + Math.sin(time * 30) * 0.3})`;
            ctx.lineWidth = 4; ctx.setLineDash([12, 8]);
            ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(this.x + Math.cos(this.dashA) * 250, this.y + Math.sin(this.dashA) * 250); ctx.stroke();
            ctx.setLineDash([]);
        }
        ctx.globalCompositeOperation = 'lighter';
        const g = ctx.createRadialGradient(this.x, this.y - 14, 2, this.x, this.y - 14, 56);
        g.addColorStop(0, 'rgba(142,68,255,0.45)'); g.addColorStop(1, 'rgba(142,68,255,0)');
        ctx.fillStyle = g; ctx.fillRect(this.x - 56, this.y - 70, 112, 112);
        ctx.globalCompositeOperation = 'source-over';
        ellipse(ctx, this.x, this.y + 16, 18, 6, 'rgba(0,0,0,0.4)');
        const lift = (this.lift || 0) + Math.sin(this.t * 3) * 2;
        ctx.translate(this.x, this.y + lift);
        ctx.scale(1.35, 1.35);
        drawPerson(ctx, 0, 0, GLOOM_LOOK, { facing: this.facing, glowEyes: true, noShadow: true });
        ctx.restore();
        if (this.state === 'tired') {
            for (let i = 0; i < 3; i++) {
                const a = time * 5 + (i / 3) * Math.PI * 2;
                outlinedText(ctx, '*', this.x + Math.cos(a) * 18, this.y - 50 + Math.sin(a) * 5, 18, '#ffe066');
            }
        }
        if (this.flash > 0) { ctx.globalAlpha = 0.6; ellipse(ctx, this.x, this.y - 14, 20, 30, '#ffffff'); ctx.globalAlpha = 1; }
    }
}
