// ============================================================
//  DOG.JS - your fire-breathing dog! (A DOG. Not a dragon.)
//
//  The dog follows you around. When a monster gets close,
//  the dog breathes a little puff of fire at it all by itself.
//  Press F and the dog does a BIG BLAZE.
// ============================================================

class Dog {
    constructor(x, y) {
        this.x = x; this.y = y;
        this.r = 11;
        this.facing = 0;
        this.moving = false;
        this.walkT = 0;
        this.breathTime = 0;    // how much longer the fire keeps going
        this.breathAngle = 0;
        this.big = false;       // is this a BIG BLAZE?
        this.target = null;
        this.tick = 0;
        this.autoCD = 1;        // wait time before the next little puff
        this.blazeCD = 0;       // wait time before you can press F again
        this.blazeMax = SETTINGS.dogBigBlazeCooldown;   // Spicy Kibble from the shop makes this shorter!
        this.stuckT = 0;
        this.away = false;      // true = the dog isn't here at all (they took him to jail!)
        this.caged = false;     // true = the dog is locked in his jail cell, waiting for you
    }

    update(dt, game) {
        const p = game.player;
        if (this.away) return;
        this.invuln = (this.invuln || 0) - dt;
        if (this.down) {
            // knocked dizzy... but fire dogs always get back up!
            this.moving = false; this.breathTime = 0;
            this.getUpT -= dt;
            if (this.getUpT <= 0) {
                reviveFriend(this, Math.ceil(this.maxHp / 2));
                FloatText.add(this.x, this.y - 30, 'WOOF! (I\'m okay!)', '#ffb347', 15);
            }
            return;
        }
        if (this.caged) {
            // stuck behind bars. He sees you coming!
            this.moving = false; this.breathTime = 0;
            if (dist(this, p) < 260) {
                this.facing = angleTo(this, p);
                if (Math.random() < dt * 0.7) FloatText.add(this.x, this.y - 30, pick(['*whimper*', 'Woof?!', 'WOOF WOOF!', '*wag wag*']), '#ffd0a8', 13);
            }
            return;
        }

        // ---- FOLLOW: the dog likes to stay just behind you ----
        const behind = p.facing + Math.PI;
        const tx = p.x + Math.cos(behind) * 40 + Math.cos(p.facing + Math.PI / 2) * 16;
        const ty = p.y + Math.sin(behind) * 40 + Math.sin(p.facing + Math.PI / 2) * 16;
        const dx = tx - this.x, dy = ty - this.y;
        const d = Math.hypot(dx, dy);
        const toPlayer = dist(this, p);
        if (toPlayer > 520) this.teleportTo(p);

        this.moving = d > 10 && this.breathTime <= 0;   // the dog stands still to breathe fire
        if (this.moving) {
            const speed = toPlayer > 150 ? 330 : Math.min(250, d * 4);
            const ox = this.x, oy = this.y;
            moveAndCollide(this, (dx / d) * speed * dt, (dy / d) * speed * dt, game.level);
            this.walkT += dt;
            this.facing = Math.atan2(dy, dx);
            // if the dog is stuck behind a wall, it zooms back to you
            const moved = Math.hypot(this.x - ox, this.y - oy);
            if (moved < speed * dt * 0.2 && toPlayer > 120) this.stuckT += dt; else this.stuckT = 0;
            if (this.stuckT > 1.2) this.teleportTo(p);
        }

        // ---- FIRE! ----
        this.autoCD -= dt;
        this.blazeCD -= dt;
        if (Input.hit('f', 'l') && this.blazeCD <= 0) {
            const t = this.nearestEnemy(game, 300);
            this.startBreath(t ? angleTo(this, t) : p.facing, true, t);
            this.blazeCD = this.blazeMax;
        } else if (this.autoCD <= 0 && this.breathTime <= 0) {
            const t = this.nearestEnemy(game, 170);
            if (t) { this.startBreath(angleTo(this, t), false, t); this.autoCD = 2.2; }
        }

        if (this.breathTime > 0) {
            this.breathTime -= dt;
            if (this.target && !this.target.dead) {    // slowly aim at the monster
                const want = angleTo(this, this.target);
                this.breathAngle += clamp(angleDiff(this.breathAngle, want), -3 * dt, 3 * dt);
            }
            this.facing = this.breathAngle;
            const range = this.big ? 240 : 160;
            const flip = Math.cos(this.facing) < 0 ? -1 : 1;
            const mx = this.x + flip * 20, my = this.y - 8;
            const reach = this.wallDist(game, this.breathAngle, range);
            for (let i = 0; i < (this.big ? 4 : 2); i++) flame(mx, my, this.breathAngle, reach * 3.5, this.big ? 1.3 : 1);
            this.tick -= dt;
            if (this.tick <= 0) { this.tick = 0.12; this.burn(game, range); }
        }
    }

    // how far the fire can go in this direction before it hits a WALL (fire can't go through walls!)
    wallDist(game, angle, range) {
        const L = game.level; if (!L || !L.isSolid) return range;
        const sx = this.x, sy = this.y - 8;
        for (let d = 8; d <= range; d += 8) if (L.isSolid(Math.floor((sx + Math.cos(angle) * d) / TILE), Math.floor((sy + Math.sin(angle) * d) / TILE))) return d;
        return range;
    }
    // can the fire actually REACH this monster? (no wall in between)
    canReach(game, e) { const d = dist(this, e); return this.wallDist(game, angleTo(this, e), Math.max(0, d - e.r * 0.5)) >= d - e.r * 0.5 - 1; }

    nearestEnemy(game, range) {
        let best = null, bestD = range;
        for (const e of game.enemies) {
            if (e.dead || !e.canBeHit()) continue;
            const d = dist(this, e) - e.r;
            if (d < bestD && this.canReach(game, e)) { bestD = d; best = e; }
        }
        return best;
    }

    startBreath(angle, big, target) {
        this.breathAngle = angle;
        this.breathTime = big ? 1.1 : 0.55;
        this.big = big;
        this.target = target;
        this.tick = 0;
        Sound.play(big ? 'bigfire' : 'fire');
        if (big) FloatText.add(this.x, this.y - 30, 'BIG BLAZE!', '#ffb347', 18);
    }

    // Anything inside the cone of fire takes a little damage
    burn(game, range) {
        for (const e of game.enemies) {
            if (e.dead || !e.canBeHit()) continue;
            const d = dist(this, e);
            if (d - e.r > range) continue;
            if (e.fireImmune) { if (e.onDogFire) e.onDogFire(game); continue; }      // (fire can't burn FIRE...)
            const a = angleTo(this, e);
            const slack = Math.atan2(e.r, Math.max(d, 1));
            if (Math.abs(angleDiff(this.breathAngle, a)) > 0.4 + slack) continue;
            if (!this.canReach(game, e)) continue;      // a wall is in the way
            e.takeHit(SETTINGS.dogFireDamage * (this.big ? 1.5 : 1), a, 40, game);
            game.player.addSpecial(1.5);   // the dog helps fill your special meter too!
        }
    }

    teleportTo(p) {
        if (this.away || this.caged || this.down) return;
        poof(this.x, this.y, 0.4);
        this.x = p.x; this.y = p.y;
        poof(this.x, this.y, 0.4);
        this.stuckT = 0;
    }

    // ---------- DRAWING ----------
    draw(ctx, time) {
        if (this.away) return;
        if (this.down) {
            ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(Math.PI / 2); ctx.translate(-this.x, -this.y);
            this.drawBody(ctx, time);
            ctx.restore();
            drawKnockedOut(ctx, this.x, this.y, time);
            return;
        }
        if (this.invuln > 0 && Math.floor(time * 16) % 2 === 0) ctx.globalAlpha = 0.5;
        this.drawBody(ctx, time);
        ctx.globalAlpha = 1;
    }
    drawBody(ctx, time) {
        ellipse(ctx, this.x, this.y + 9, 14, 4, 'rgba(0,0,0,0.35)');
        const flip = Math.cos(this.facing) < 0 ? -1 : 1;
        const step = this.moving ? Math.sin(this.walkT * 16) : 0;
        // (this.old = a gray, grown-up fire dog... who could THAT be?)
        const fur = this.old ? '#a39c93' : '#d2691e', dark = this.old ? '#6a645d' : '#8a3b14', light = this.old ? '#d8d2c8' : '#f4a460';
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(flip, 1);

        // wagging tail with a little flame on the end
        const wag = Math.sin(time * (this.moving ? 18 : 9));
        ctx.strokeStyle = dark; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-12, -4);
        ctx.quadraticCurveTo(-21, -8 + wag * 3, -18 + wag * 3, -17);
        ctx.stroke();
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, -18 + wag * 3, -19, 4 + Math.sin(time * 20) * 1, '#ff9f1c');
        circle(ctx, -18 + wag * 3, -20, 2.2, '#ffe066');
        ctx.globalCompositeOperation = 'source-over';

        // legs
        ctx.fillStyle = dark;
        ctx.fillRect(-10, 1 + step * 2, 4, 8);
        ctx.fillRect(6, 1 - step * 2, 4, 8);
        ctx.fillRect(-5, 1 - step * 2, 4, 8);
        ctx.fillRect(1, 1 + step * 2, 4, 8);
        // body + belly
        ellipse(ctx, 0, -2, 14, 8, fur);
        ellipse(ctx, 2, 1, 9, 4, light);
        // head, snout, nose, ear, eye
        circle(ctx, 12, -9, 8, fur);
        ellipse(ctx, 18, -7, 5, 3.5, light);
        circle(ctx, 22, -8, 1.9, '#1b1b2f');
        ctx.fillStyle = dark;
        ctx.beginPath(); ctx.moveTo(8, -14); ctx.lineTo(10, -22); ctx.lineTo(14, -14); ctx.closePath(); ctx.fill();
        circle(ctx, 14, -11, 1.8, '#1b1b2f');
        // happy doggy mouth (+ a little tongue)
        if (!(this.breathTime > 0)) {
            ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 1.2; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(21.5, -5); ctx.quadraticCurveTo(19, -2.5, 15.5, -4.5); ctx.stroke();
            ellipse(ctx, 18, -2.6, 1.6, 2, '#ff8fa3');
        }
        // collar + tag
        ctx.fillStyle = '#2f80ed'; ctx.fillRect(6, -5, 4, 7);
        circle(ctx, 8, 3, 2, '#ffd23f');
        // glowing mouth while breathing fire
        if (this.breathTime > 0) {
            ctx.globalCompositeOperation = 'lighter';
            circle(ctx, 21, -5, 5, '#ff9f1c');
            ctx.globalCompositeOperation = 'source-over';
        }
        ctx.restore();
    }
}
