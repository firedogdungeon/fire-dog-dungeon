// ============================================================
//  PLAYER.JS - YOU!
//  Moving, swinging your sword, the special meter, getting hurt.
// ============================================================

// What your hero looks like. The character picker (picker.js)
// lets you change all of this at the start of the game.
const DEFAULT_LOOK = {
    skin: '#f2c18d',
    hair: '#6b3e1f',
    mouth: 'smile',       // 'smile', 'grin', 'smirk', 'tongue', 'o', 'flat'
    hairStyle: 'spiky',   // 'spiky', 'short', 'long', 'curly', 'mohawk', 'ponytail', 'bald'
    outfit: 'tee',        // 'tee', 'hoodie', 'jacket', 'armor', 'cape'
    shirt: '#2f80ed',
    accent: '#ffd23f',    // the "extra color": cape, hat, armor gem...
    pants: '#2d3a4a',
    shoes: '#1b1b1b',
    hat: 'none',          // 'none', 'beanie', 'headband', 'crown'
};

class Player {
    constructor(x, y, look = DEFAULT_LOOK) {
        this.x = x; this.y = y;
        this.r = 14;                    // size of your "body" for bumping into things
        this.look = look;
        this.maxHp = SETTINGS.playerHearts;
        this.hp = this.maxHp;
        this.facing = Math.PI / 2;      // which way you're looking (down)
        this.moving = false;
        this.walkT = 0;
        this.kx = 0; this.ky = 0;       // knockback when you get bumped
        this.invuln = 0;                // a moment of safety after getting hit
        this.swingTime = 0; this.swingCD = 0; this.swingAngle = 0;
        this.swingHits = new Set();     // so one swing only hits each monster once
        this.special = 0;               // the special meter, 0 to 100
        this.specialFx = 0;
        this.weaponId = 'sword';        // which weapon you're holding (see weapons.js)
        this.rang = null;               // your boomerang, while it's flying
        this.upgrade = 0;               // weapon upgrades from the shop (+1 damage each)
    }

    get weapon() { return WEAPONS[this.weaponId] || WEAPONS.sword; }
    get power() { return this.weapon.damage + this.upgrade; }   // how hard your weapon hits

    update(dt, game) {
        // ---- 1. MOVING (WASD or arrow keys) ----
        let mx = 0, my = 0;
        if (Input.down('a', 'arrowleft')) mx -= 1;
        if (Input.down('d', 'arrowright')) mx += 1;
        if (Input.down('w', 'arrowup')) my -= 1;
        if (Input.down('s', 'arrowdown')) my += 1;
        this.moving = mx !== 0 || my !== 0;
        if (this.moving) {
            const len = Math.hypot(mx, my);
            mx /= len; my /= len;               // so diagonal isn't extra fast
            if (this.swingTime <= 0) this.facing = Math.atan2(my, mx);
            this.walkT += dt;
        }
        // caught in a NET? You can't move! (Mash SPACE to wiggle free)
        if (this.netT > 0) {
            this.netT -= dt;
            if (Input.hit(' ')) { this.netT -= 0.3; FloatText.add(this.x + rand(-10, 10), this.y - 50, 'wiggle!', '#ffffff', 12); }
            mx = 0; my = 0; this.moving = false;
            if (this.netT <= 0) { this.invuln = Math.max(this.invuln, 0.8); FloatText.add(this.x, this.y - 50, 'FREE!', '#b6ff9e', 15); }
        }
        // slime puddles make you SLOW
        this.slowT = (this.slowT || 0) - dt;
        const speed = SETTINGS.playerSpeed * (this.swingTime > 0 ? 0.6 : 1) * (this.slowT > 0 ? 0.55 : 1);
        moveAndCollide(this, (mx * speed + this.kx) * dt, (my * speed + this.ky) * dt, game.level);
        const decay = Math.exp(-10 * dt);
        this.kx *= decay; this.ky *= decay;

        // ---- 2. TIMERS count down ----
        this.invuln -= dt;
        this.swingCD -= dt;
        this.specialFx -= dt;

        // ---- 3. ATTACK (Space) ----
        const w = this.weapon;
        if (this.rang && this.rang.dead) this.rang = null;
        const asF = this === game.player && typeof playingAs === 'function' ? playingAs(game) : null;     // playing as a friend? (playas.js)
        if (asF && Input.hit(' ', 'j') && this.swingCD <= 0) friendAttack(this, game, asF);
        else if (Input.hit(' ', 'j') && this.swingCD <= 0 && !this.noWeapon) {
            // holding your finger / the mouse somewhere? swing THAT way (behind you, beside you...)
            const aim = typeof Aim !== 'undefined' && this === game.player ? Aim.angleFor(this) : null;
            if (aim !== null) this.facing = aim;
            this.swingAngle = this.facing;
            this.swingHits.clear();
            if (w.style === 'throw') {
                if (!this.rang) {
                    this.rang = new Boomerang(this, w);
                    game.shots.push(this.rang);
                    this.swingTime = 0.15;
                    this.swingCD = w.cooldown;
                    Sound.play('rang');
                }
            } else {
                this.swingTime = w.swingTime;
                this.swingCD = w.cooldown;
                Sound.play(w === WEAPONS.hammer || w.heavy ? 'heavy' : w.tech ? 'zap' : 'swing');
                if (w.wave) timecutterWave(game, this);
            }
        }
        if (this.swingTime > 0) {
            this.swingTime -= dt;
            if (asF ? PLAY_AS[asF.id].melee : w.style !== 'throw') this.checkSwordHits(game);
            if (w.flames && !asF) {
                const a = this.swingAngle + rand(-w.arc / 2, w.arc / 2);
                flame(this.x + Math.cos(a) * w.reach * 0.7, this.y - 4 + Math.sin(a) * w.reach * 0.7, a, 60, 0.7);
            }
        }

        // ---- switch weapons: TAB, or number keys 1 2 3 4 5 ----
        if (Input.hit('tab')) game.switchWeapon(1);
        for (let n = 1; n <= 6; n++) if (Input.hit(String(n))) game.pickWeaponSlot(n - 1);

        // ---- 4. SPECIAL ATTACK (Q) ----
        if (Input.hit('q', 'e', 'k') && !this.noWeapon) {
            if (this.special >= 100) this.spinStorm(game);
            else FloatText.add(this.x, this.y - 40, 'Not charged yet!', '#bbbbbb', 14);
        }
    }

    checkSwordHits(game) {
        const w = this.weapon;
        const reach = w.reach;
        for (const e of game.enemies) {
            if (!isHostile(e) || this.swingHits.has(e)) continue;
            const d = dist(this, e);
            if (d - e.r > reach) continue;                       // too far away
            const a = angleTo(this, e);
            const slack = Math.atan2(e.r, Math.max(d, 1));       // big monsters are easier to hit
            const touching = d < e.r + this.r;
            if (!touching && Math.abs(angleDiff(this.swingAngle, a)) > w.arc / 2 + slack) continue; // not in front of you
            this.swingHits.add(e);
            const splash = w.water && typeof isFiery === 'function' && isFiery(e);     // water beats fire!
            e.takeHit(this.power + (splash ? 1 : 0), a, w.knock, game);
            if (w.water) for (let i = 0; i < 6; i++) Particles.add({ x: e.x, y: e.y - 10, vx: rand(-120, 120), vy: rand(-160, -20), life: 0.5, size: 3, color: '#9be7ff', drag: 2 });
            if (splash) FloatText.add(e.x, e.y - 40, 'SPLASH!', '#9be7ff', 15);
            Sound.play('hit');
            game.shake = Math.max(game.shake, w.shake || 3);
            if (w.shake) FloatText.add(e.x, e.y - 30, w.hitText || 'BONK!', '#ffe066', 16);
            sparkleBurst(e.x - Math.cos(a) * e.r * 0.6, e.y - Math.sin(a) * e.r * 0.6, '#ffffff', 6);
            this.addSpecial(SETTINGS.specialPerHit);
        }
    }

    addSpecial(amount) {
        const before = this.special;
        this.special = Math.min(100, this.special + amount);
        if (before < 100 && this.special >= 100) {
            Sound.play('ready');
            FloatText.add(this.x, this.y - 44, 'SPECIAL READY! Press Q', '#ffe066', 18);
        }
    }

    // SPIN STORM: you spin your sword in a giant circle and
    // blast every monster around you.
    spinStorm(game) {
        this.special = 0;
        this.specialFx = 0.5;
        this.invuln = Math.max(this.invuln, 0.7);
        Sound.play('special');
        game.shake = 14;
        FloatText.add(this.x, this.y - 46, 'SPIN STORM!', '#ffe066', 28);
        for (const e of game.enemies) {
            if (!isHostile(e)) continue;
            if (dist(this, e) - e.r > SETTINGS.specialRadius) continue;
            e.takeHit(SETTINGS.specialDamage, angleTo(this, e), 650, game);
        }
        for (let i = 0; i < 48; i++) {
            const a = (i / 48) * Math.PI * 2;
            Particles.add({ x: this.x, y: this.y, vx: Math.cos(a) * 480, vy: Math.sin(a) * 480, life: 0.45,
                            size: 5, color: pick(['#ffe066', '#ffffff', '#ffb347']), drag: 3, glow: true });
        }
    }

    hurt(amount, fromX, fromY, game) {
        if (this.invuln > 0 || this.hp <= 0) return;
        this.hp -= amount;
        this.invuln = SETTINGS.safeTimeAfterHit;
        const a = Math.atan2(this.y - fromY, this.x - fromX);
        this.kx = Math.cos(a) * 420; this.ky = Math.sin(a) * 420;
        Sound.play('hurt');
        game.shake = Math.max(game.shake, 8);
        FloatText.add(this.x, this.y - 34, 'OUCH!', '#ff8fa3', 18);
        if (this.hp <= 0) game.playerDown();
    }

    heal(amount) {
        this.hp = Math.min(this.maxHp, this.hp + amount);
    }

    // ---------- DRAWING ----------
    draw(ctx, time, game) {
        ctx.save();
        if (this.invuln > 0 && Math.floor(time * 16) % 2 === 0) ctx.globalAlpha = 0.45; // blink when hurt
        if (this.specialFx > 0) this.drawSpinStorm(ctx);
        const asF = game && game.player === this && typeof playingAs === 'function' ? playingAs(game) : null;
        if (asF) { drawAsFriend(this, ctx, time, asF); ctx.restore(); return; }     // (playing as a friend)
        const facingAway = Math.sin(this.facing) < -0.3;
        if (facingAway) this.drawSword(ctx);                         // weapon behind you
        drawPerson(ctx, this.x, this.y, this.look, { facing: this.facing, moving: this.moving, walkT: this.walkT });
        if (!facingAway) this.drawSword(ctx);
        ctx.restore();
    }

    drawSword(ctx) {
        if (this.noWeapon) return;          // (in Granny's memory, you're just a girl in a little town)
        const w = this.weapon;
        if (w.style === 'throw' && this.rang) return;            // the boomerang is flying!
        let a, len = 44, push = 8;
        if (this.swingTime > 0 && w.style === 'swing') {
            const prog = 1 - this.swingTime / w.swingTime;
            const eased = 1 - (1 - prog) * (1 - prog);
            a = this.swingAngle - w.arc / 2 + w.arc * eased;
            // the "swoosh"
            ctx.strokeStyle = w.flames ? 'rgba(255,160,60,0.6)' : w.tech ? 'rgba(40,170,255,0.85)' : 'rgba(255,255,255,0.55)';
            ctx.lineWidth = w.shake ? 14 : 9;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(this.x, this.y - 4, w.reach * 0.8, this.swingAngle - w.arc / 2, a);
            ctx.stroke();
            len = w.reach * 0.69;
        } else if (this.swingTime > 0 && w.style === 'poke') {
            const prog = 1 - this.swingTime / w.swingTime;
            a = this.swingAngle;
            push = 8 + Math.sin(prog * Math.PI) * w.reach * 0.45;
            ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(this.x + Math.cos(a) * 30, this.y - 4 + Math.sin(a) * 30);
            ctx.lineTo(this.x + Math.cos(a) * w.reach, this.y - 4 + Math.sin(a) * w.reach);
            ctx.stroke();
        } else {
            a = this.facing + 0.9;
            len = 30;
        }
        ctx.save();
        ctx.translate(this.x + Math.cos(a) * push, this.y - 4 + Math.sin(a) * push);
        ctx.rotate(a);
        drawWeapon(ctx, this.weaponId, len);
        ctx.restore();
    }

    drawSpinStorm(ctx) {
        const t = 1 - this.specialFx / 0.5;
        const r = SETTINGS.specialRadius * (0.3 + t * 0.7);
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = `rgba(255,224,102,${1 - t})`;
        ctx.lineWidth = 14 * (1 - t) + 2;
        ctx.beginPath(); ctx.arc(this.x, this.y, r, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const a = t * 12 + (i / 6) * Math.PI * 2;
            ctx.strokeStyle = `rgba(255,255,255,${0.8 * (1 - t)})`;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(this.x + Math.cos(a) * r * 0.3, this.y + Math.sin(a) * r * 0.3);
            ctx.lineTo(this.x + Math.cos(a) * r, this.y + Math.sin(a) * r);
            ctx.stroke();
        }
        ctx.globalCompositeOperation = 'source-over';
    }
}
