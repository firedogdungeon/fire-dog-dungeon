// ============================================================
//  FROG_BOSS.JS - KING CROAKUS, the giant frog boss
//
//  His moves:
//   HOP SLAM  - jumps high, a red circle shows where he'll land.
//               Get OUT of the circle! The landing makes a shockwave.
//   TONGUE    - a red line shows where he's aiming, then his
//               tongue shoots out. Step out of the line!
//   TADPOLES  - when he gets mad (half health), he spits out
//               baby Tadpollies.
//  He can't be hit while he's in the air. Hit him when he lands!
// ============================================================

const HOP_SLAM_RADIUS = 120;
const TONGUE_LENGTH = 380;

class FrogBoss extends Monster {
    constructor(x, y, arena) {
        super(x, y);
        this.r = 56;
        this.maxHp = SETTINGS.bossHealth; this.hp = this.maxHp;
        this.isBoss = true;
        this.countsForGate = false;
        this.knockResist = 0.08;
        this.coinDrop = [15, 15];
        this.arena = arena;
        this.state = 'sleep';
        this.timer = 0;
        this.facing = -Math.PI / 2;
        this.height = 0;           // how high he is in the air
        this.hopsLeft = 0;
        this.enraged = false;
        this.forceSummon = false;
        this.tongueLen = 0; this.tongueAngle = 0; this.tonguePhase = ''; this.tongueHit = false; this.holdT = 0;
        this.shockwaves = [];
        this.toX = x; this.toY = y;
    }

    canBeHit() { return !this.dead && this.state !== 'sleep' && this.state !== 'air'; }
    canTouch() { return !this.dead && this.state !== 'sleep' && this.state !== 'air'; }

    wake(game) {
        this.state = 'intro';
        this.timer = 2.0;
        Sound.play('croak');
        game.shake = 10;
        game.showBanner(SETTINGS.bossName, 'The giant frog boss wakes up!', 2.5);
    }

    mouth() {
        return { x: this.x + Math.cos(this.facing) * this.r * 0.8, y: this.y + Math.sin(this.facing) * this.r * 0.8 };
    }

    turnToward(target, dt) {
        const want = angleTo(this, target);
        this.facing += clamp(angleDiff(this.facing, want), -4 * dt, 4 * dt);
    }

    clampToArena() {
        const a = this.arena, m = this.r * 0.8;
        this.x = clamp(this.x, a.x1 + m, a.x2 - m);
        this.y = clamp(this.y, a.y1 + m, a.y2 - m);
    }

    update(dt, game) {
        const p = game.player;
        this.t += dt;
        this.flash -= dt;
        // he barely gets pushed when you hit him
        this.x += this.kx * dt; this.y += this.ky * dt;
        const decay = Math.exp(-9 * dt);
        this.kx *= decay; this.ky *= decay;
        this.clampToArena();

        for (const s of this.shockwaves) s.r += 520 * dt;
        this.shockwaves = this.shockwaves.filter((s) => s.r < s.max);

        // At half health he gets MAD: faster, and he spits tadpoles
        if (!this.enraged && this.state !== 'sleep' && this.hp <= this.maxHp / 2) {
            this.enraged = true;
            this.forceSummon = true;
            game.showBanner(`${SETTINGS.bossName} IS MAD!`, 'Watch out for tadpoles!', 2.2);
            Sound.play('croak');
        }
        const speed = this.enraged ? 1.25 : 1;

        switch (this.state) {
            case 'sleep':
                break;
            case 'intro':
                this.turnToward(p, dt);
                this.timer -= dt;
                if (this.timer <= 0) { this.state = 'idle'; this.timer = 0.6; }
                break;
            case 'idle':
                this.turnToward(p, dt);
                this.timer -= dt * speed;
                if (this.timer <= 0) this.chooseAttack(game);
                break;
            case 'crouch':
                this.turnToward(p, dt);
                this.timer -= dt * speed;
                if (this.timer <= 0) this.startHop(game);
                break;
            case 'air': {
                this.airT += dt;
                const t = Math.min(1, this.airT / this.airDur);
                this.x = this.fromX + (this.toX - this.fromX) * t;
                this.y = this.fromY + (this.toY - this.fromY) * t;
                this.height = Math.sin(t * Math.PI) * 170;
                if (t >= 1) this.land(game);
                break;
            }
            case 'aim':
                this.timer -= dt * speed;
                if (this.timer > 0.3) {               // aims at you, then locks in
                    this.tongueAngle = angleTo(this, p);
                    this.facing = this.tongueAngle;
                }
                if (this.timer <= 0) {
                    this.state = 'tongue'; this.tonguePhase = 'out';
                    this.tongueLen = 0; this.tongueHit = false;
                    Sound.play('tongue');
                }
                break;
            case 'tongue':
                this.updateTongue(dt, game);
                break;
            case 'summon':
                this.timer -= dt;
                if (this.timer <= 0) {
                    this.spawnTadpoles(game);
                    this.state = 'idle'; this.timer = 1.0;
                }
                break;
        }
    }

    chooseAttack(game) {
        if (this.forceSummon) {
            this.forceSummon = false;
            this.state = 'summon'; this.timer = 1.0;
            Sound.play('croak');
            return;
        }
        const tadpoles = game.enemies.filter((e) => e instanceof Tadpolly && !e.dead).length;
        const roll = Math.random();
        if (this.enraged && roll < 0.18 && tadpoles < 4) {
            this.state = 'summon'; this.timer = 1.0;
            Sound.play('croak');
        } else if (roll < 0.55 && this.lastAttack !== 'hop') {
            this.lastAttack = 'hop';
            this.hopsLeft = this.enraged ? 3 : 2;
            this.state = 'crouch'; this.timer = 0.5;
        } else {
            this.lastAttack = 'tongue';
            this.state = 'aim'; this.timer = 1.0;
        }
    }

    startHop(game) {
        const p = game.player, a = this.arena, m = this.r * 0.8;
        this.state = 'air';
        this.airT = 0;
        this.airDur = this.enraged ? 0.85 : 1.0;
        this.fromX = this.x; this.fromY = this.y;
        this.toX = clamp(p.x, a.x1 + m, a.x2 - m);   // he jumps at where you ARE right now
        this.toY = clamp(p.y, a.y1 + m, a.y2 - m);
        Sound.play('jump');
    }

    land(game) {
        this.height = 0;
        this.shockwaves.push({ x: this.x, y: this.y, r: 20, max: HOP_SLAM_RADIUS + 40 });
        game.shake = 14;
        dust(this.x, this.y + 30, 16);
        Sound.play('thud');
        const p = game.player;
        if (dist(this, p) < HOP_SLAM_RADIUS + p.r) p.hurt(1, this.x, this.y, game);
        this.hopsLeft--;
        if (this.hopsLeft > 0) { this.state = 'crouch'; this.timer = 0.35; }
        else { this.state = 'idle'; this.timer = this.enraged ? 1.2 : 1.8; }  // tired - now's your chance!
    }

    updateTongue(dt, game) {
        if (this.tonguePhase === 'out') {
            this.tongueLen += 1700 * dt;
            if (this.tongueLen >= TONGUE_LENGTH) { this.tongueLen = TONGUE_LENGTH; this.tonguePhase = 'hold'; this.holdT = 0.25; }
        } else if (this.tonguePhase === 'hold') {
            this.holdT -= dt;
            if (this.holdT <= 0) this.tonguePhase = 'in';
        } else {
            this.tongueLen -= 900 * dt;
            if (this.tongueLen <= 0) {
                this.tongueLen = 0;
                this.state = 'idle'; this.timer = this.enraged ? 1.0 : 1.5;
                return;
            }
        }
        const m = this.mouth(), p = game.player;
        const tip = { x: m.x + Math.cos(this.tongueAngle) * this.tongueLen, y: m.y + Math.sin(this.tongueAngle) * this.tongueLen };
        if (!this.tongueHit && distToSegment(p, m, tip) < p.r + 9) {
            this.tongueHit = true;
            p.hurt(1, m.x, m.y, game);
        }
    }

    spawnTadpoles(game) {
        const n = this.enraged ? 4 : 3;
        const a = this.arena;
        for (let i = 0; i < n; i++) {
            const ang = this.facing + (i - (n - 1) / 2) * 0.7;
            const x = clamp(this.x + Math.cos(ang) * (this.r + 22), a.x1 + 14, a.x2 - 14);
            const y = clamp(this.y + Math.sin(ang) * (this.r + 22), a.y1 + 14, a.y2 - 14);
            game.enemies.push(new Tadpolly(x, y));
            poof(x, y, 0.4, ['#b6ff9e', '#9be7ff']);
        }
        Sound.play('croak');
    }

    die(game) {
        this.dead = true;
        poof(this.x, this.y, 3);
        poof(this.x - 40, this.y + 20, 1.5);
        poof(this.x + 40, this.y - 20, 1.5);
        Sound.play('poof');
        game.shake = 20;
        game.dropLoot(this);
    }

    // Things drawn ON THE FLOOR, under everybody (warning circles, shockwaves)
    drawGround(ctx, time) {
        if (this.state === 'air') {
            const pulse = 0.4 + Math.sin(time * 18) * 0.25;
            ctx.fillStyle = `rgba(255,60,60,${pulse * 0.35})`;
            ctx.beginPath(); ctx.arc(this.toX, this.toY, HOP_SLAM_RADIUS, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = `rgba(255,80,80,${pulse + 0.3})`;
            ctx.lineWidth = 3;
            ctx.setLineDash([12, 8]);
            ctx.beginPath(); ctx.arc(this.toX, this.toY, HOP_SLAM_RADIUS, 0, Math.PI * 2); ctx.stroke();
            ctx.setLineDash([]);
        }
        if (this.state === 'aim') {
            const m = this.mouth();
            const locked = this.timer <= 0.3;
            ctx.strokeStyle = locked ? 'rgba(255,60,60,0.9)' : `rgba(255,80,80,${0.35 + Math.sin(time * 20) * 0.2})`;
            ctx.lineWidth = locked ? 5 : 3;
            ctx.setLineDash([14, 10]);
            ctx.beginPath();
            ctx.moveTo(m.x, m.y);
            ctx.lineTo(m.x + Math.cos(this.tongueAngle) * TONGUE_LENGTH, m.y + Math.sin(this.tongueAngle) * TONGUE_LENGTH);
            ctx.stroke();
            ctx.setLineDash([]);
        }
        for (const s of this.shockwaves) {
            ctx.strokeStyle = `rgba(200,240,120,${1 - s.r / s.max})`;
            ctx.lineWidth = 8;
            ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.stroke();
        }
    }

    draw(ctx, time) {
        // shadow (gets smaller when he's high in the air)
        const shadowScale = 1 - this.height / 400;
        ellipse(ctx, this.x, this.y + 30, 60 * shadowScale, 22 * shadowScale, 'rgba(0,0,0,0.4)');

        // tongue
        if (this.state === 'tongue' && this.tongueLen > 0) {
            const m = this.mouth();
            const tx = m.x + Math.cos(this.tongueAngle) * this.tongueLen, ty = m.y + Math.sin(this.tongueAngle) * this.tongueLen;
            ctx.strokeStyle = '#ff6f91'; ctx.lineWidth = 12; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(tx, ty); ctx.stroke();
            circle(ctx, tx, ty, 11, '#ff4f7b');
        }

        const scale = (1 + this.height / 450) * (this.state === 'crouch' ? 0.92 : 1);
        const grr = this.grumpy && this.state !== 'sleep';    // (the rematch: he's FURIOUS you beat him last time)
        const body = grr ? '#5f8f35' : this.enraged ? '#6aa33f' : '#4caf50';
        const dark = grr ? '#2f5418' : this.enraged ? '#3d6b22' : '#2e7d32';
        ctx.save();
        ctx.translate(this.x, this.y - this.height);
        ctx.scale(scale, scale);
        ctx.rotate(this.facing);

        // back legs + toes
        for (const side of [-1, 1]) {
            ellipse(ctx, -28, side * 42, 26, 14, dark);
            for (let i = 0; i < 3; i++) circle(ctx, -50 + i * 6, side * (50 + i * 2), 5, dark);
            ellipse(ctx, 26, side * 40, 13, 9, dark);
        }
        // body + spots
        ellipse(ctx, 0, 0, 58, 48, body);
        circle(ctx, -20, -15, 8, dark);
        circle(ctx, -32, 12, 6, dark);
        circle(ctx, -6, 22, 5, dark);
        circle(ctx, -12, -30, 4, dark);
        // throat bubble when calling tadpoles
        if (this.state === 'summon') {
            const puff = 10 + (1 - this.timer) * 18 + Math.sin(time * 30) * 2;
            circle(ctx, 50, 0, puff, '#f5e9a8');
        }
        // big bulgy eyes
        for (const side of [-1, 1]) {
            circle(ctx, 30, side * 24, 14, body);
            circle(ctx, 33, side * 24, 10, grr ? '#ffd2b8' : '#fff8dc');
            if (grr) { ctx.strokeStyle = 'rgba(220,40,40,0.7)'; ctx.lineWidth = 1.5; for (const v of [-0.5, 0.4, 1.3]) { ctx.beginPath(); ctx.moveTo(33 + Math.cos(v + side) * 9, side * 24 + Math.sin(v + side) * 9); ctx.lineTo(33 + Math.cos(v + side) * 5, side * 24 + Math.sin(v + side) * 5); ctx.stroke(); } }
            if (this.state === 'sleep') {
                ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.moveTo(33, side * 24 - 7); ctx.lineTo(33, side * 24 + 7); ctx.stroke();
            } else {
                circle(ctx, 37, side * 24, 5, '#111111');
            }
            if (this.enraged || grr) {                           // angry eyebrows
                ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = grr ? 6 : 3; ctx.lineCap = 'round';
                ctx.beginPath(); ctx.moveTo(22, side * 40); ctx.lineTo(44, side * 14); ctx.stroke();
            }
        }
        if (grr) {
            // a big angry SCOWL full of teeth
            ctx.fillStyle = '#3a1010';
            ctx.beginPath(); ctx.moveTo(46, -22); ctx.quadraticCurveTo(38, 0, 46, 22); ctx.lineTo(53, 16); ctx.quadraticCurveTo(48, 0, 53, -16); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#fff8dc';
            for (let i = -3; i <= 3; i++) { const y = i * 5.5, x = 44 + Math.abs(i) * 0.9; ctx.beginPath(); ctx.moveTo(x, y - 2.5); ctx.lineTo(x + 5, y); ctx.lineTo(x, y + 2.5); ctx.fill(); }
        } else {
            // mouth
            ctx.strokeStyle = dark; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(28, 0, 26, -0.6, 0.6); ctx.stroke();
        }
        // golden crown
        ctx.fillStyle = '#ffd23f';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const a = (i / 10) * Math.PI * 2;
            const rr = i % 2 === 0 ? 18 : 11;
            const px = -6 + Math.cos(a) * rr, py = Math.sin(a) * rr;
            i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#b8860b'; ctx.lineWidth = 2; ctx.stroke();
        circle(ctx, -6, 0, 5, '#e0245e');
        // white flash when hit
        if (this.flash > 0) {
            ctx.globalAlpha = 0.6;
            ellipse(ctx, 0, 0, 58, 48, '#ffffff');
            ctx.globalAlpha = 1;
        }
        ctx.restore();

        if (this.grumpy && this.state !== 'sleep' && !this.dead) {   // angry steam puffs
            for (let i = 0; i < 2; i++) {
                const k = (time * 1.1 + i * 0.5) % 1;
                ctx.globalAlpha = 0.7 * (1 - k);
                circle(ctx, this.x + (i ? 34 : -34) + (i ? 1 : -1) * k * 14, this.y - this.height - 66 - k * 50, 8 + k * 12, '#eef2f5');
            }
            ctx.globalAlpha = 1;
        }
        if (this.state === 'sleep') {
            const z = (time * 0.8) % 1;
            ctx.globalAlpha = 1 - z;
            outlinedText(ctx, 'Z', this.x + 40 + z * 20, this.y - 60 - z * 40, 18 + z * 14, '#cfd8ff');
            ctx.globalAlpha = 1;
        }
    }
}
