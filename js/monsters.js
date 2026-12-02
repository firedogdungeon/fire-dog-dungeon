// ============================================================
//  MONSTERS.JS - strange creatures that live underground
//  None of these exist in real life. We made them up!
//
//   GLOOBLET     - a wobbly one-eyed jelly that hops at you
//   ZIPWING      - a glowing cave moth that zig-zags super fast
//   GRUMBLESTONE - a grumpy walking rock that CHARGES, then
//                  gets dizzy if it bonks into a wall
//   TADPOLLY     - baby frog things the boss spits out
// ============================================================

// Every monster shares these basic rules. Each kind of monster
// "extends" this and adds its own personality.
class Monster {
    constructor(x, y) {
        this.x = x; this.y = y;
        this.vx = 0; this.vy = 0;     // how it's moving on its own
        this.kx = 0; this.ky = 0;     // knockback from getting hit
        this.r = 16;
        this.hp = 3; this.maxHp = 3;
        this.flash = 0;               // flashes white when hit
        this.dead = false;
        this.aggro = false;           // has it noticed you yet?
        this.t = Math.random() * 10;
        this.knockResist = 1;         // 1 = gets knocked back normally, 0 = can't be pushed
        this.countsForGate = true;    // do you have to beat it to open the Boss Gate?
        this.touchDamage = 1;
        this.isBoss = false;
        this.coinDrop = [1, 2];       // drops between 1 and 2 coins
    }

    canBeHit() { return !this.dead; }
    canTouch() { return !this.dead; }

    takeHit(dmg, angle, knock, game) {
        if (!this.canBeHit()) return;
        this.hp -= dmg;
        this.flash = 0.12;
        this.kx += Math.cos(angle) * knock * this.knockResist;
        this.ky += Math.sin(angle) * knock * this.knockResist;
        this.aggro = true;
        if (this.hp <= 0) this.die(game);
    }

    die(game) {
        this.dead = true;
        poof(this.x, this.y, this.r / 16);   // POOF! no gross stuff
        Sound.play('poof');
        game.dropLoot(this);
        game.onMonsterDefeated(this);
    }

    // move, bump walls, slow down knockback. Returns true if it hit a wall.
    physics(dt, game) {
        const hit = moveAndCollide(this, (this.vx + this.kx) * dt, (this.vy + this.ky) * dt, game.level);
        const decay = Math.exp(-9 * dt);
        this.kx *= decay; this.ky *= decay;
        this.flash -= dt;
        this.t += dt;
        return hit;
    }

    noticePlayer(game, range) {
        if (!this.aggro && dist(this, game.player) < range) this.aggro = true;
    }

    // a white glow drawn on top when the monster gets hit
    drawFlash(ctx, rx, ry) {
        if (this.flash <= 0) return;
        ctx.globalAlpha = 0.7;
        ellipse(ctx, this.x, this.y, rx, ry, '#ffffff');
        ctx.globalAlpha = 1;
    }
}

// ------------------------------------------------------------
class Glooblet extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 16; this.hp = this.maxHp = 3;
        this.hopTimer = rand(0, 1);
        this.hopAnim = 0;
        this.lookA = 0;
    }
    update(dt, game) {
        this.noticePlayer(game, 280);
        const p = game.player;
        this.lookA = angleTo(this, p);
        this.hopTimer -= dt;
        if (this.hopTimer <= 0) {
            const a = this.aggro ? this.lookA + rand(-0.3, 0.3) : rand(0, Math.PI * 2);
            const s = this.aggro ? 210 : 80;
            this.vx = Math.cos(a) * s; this.vy = Math.sin(a) * s;
            this.hopTimer = this.aggro ? rand(0.7, 1.0) : rand(1.2, 2.2);
            this.hopAnim = 0.35;
        }
        this.hopAnim -= dt;
        const slow = Math.exp(-3.5 * dt);
        this.vx *= slow; this.vy *= slow;
        this.physics(dt, game);
    }
    draw(ctx) {
        const hopping = this.hopAnim > 0;
        const sx = hopping ? 0.85 : 1 + Math.sin(this.t * 6) * 0.07;
        const sy = hopping ? 1.15 : 1 - Math.sin(this.t * 6) * 0.07;
        const lift = hopping ? Math.sin((this.hopAnim / 0.35) * Math.PI) * 8 : 0;
        ellipse(ctx, this.x, this.y + 12, 14, 4, 'rgba(0,0,0,0.3)');
        const y = this.y - lift;
        ctx.globalAlpha = 0.92;
        ellipse(ctx, this.x, y, this.r * sx, this.r * sy, '#59c25a');
        ctx.globalAlpha = 1;
        ellipse(ctx, this.x, y + 3, this.r * sx * 0.8, this.r * sy * 0.6, '#7be07a');
        circle(ctx, this.x - 6, y - 8, 3.5, 'rgba(255,255,255,0.6)');           // shiny spot
        // ONE big eye that follows you
        circle(ctx, this.x, y - 2, 7, '#ffffff');
        circle(ctx, this.x + Math.cos(this.lookA) * 3, y - 2 + Math.sin(this.lookA) * 3, 3.5, '#2b1b3d');
        // tiny antenna
        ctx.strokeStyle = '#3f9a40'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(this.x, y - this.r * sy); ctx.lineTo(this.x + 4, y - this.r * sy - 8); ctx.stroke();
        circle(ctx, this.x + 4, y - this.r * sy - 9, 3, '#b6ff9e');
        this.drawFlash(ctx, this.r * sx, this.r * sy);
    }
}

// ------------------------------------------------------------
class Zipwing extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 12; this.hp = this.maxHp = 2;
        this.home = { x, y };
        this.wiggle = rand(4, 6);
    }
    update(dt, game) {
        this.noticePlayer(game, 320);
        if (this.aggro) {
            const a = angleTo(this, game.player);
            const side = Math.sin(this.t * this.wiggle) * 170;   // the zig-zag
            this.vx = Math.cos(a) * 140 + Math.cos(a + Math.PI / 2) * side;
            this.vy = Math.sin(a) * 140 + Math.sin(a + Math.PI / 2) * side;
        } else {
            this.vx = Math.cos(this.t * 1.5) * 60;
            this.vy = Math.sin(this.t * 2.1) * 40;
        }
        this.physics(dt, game);
    }
    draw(ctx, time) {
        const flap = Math.abs(Math.sin(time * 22 + this.t));
        ellipse(ctx, this.x, this.y + 16, 9, 3, 'rgba(0,0,0,0.25)');
        // wings
        ctx.globalAlpha = 0.85;
        ellipse(ctx, this.x - 10, this.y - 4, 11, 4 + flap * 7, '#b48cff');
        ellipse(ctx, this.x + 10, this.y - 4, 11, 4 + flap * 7, '#b48cff');
        ctx.globalAlpha = 1;
        circle(ctx, this.x - 11, this.y - 4, 3, '#ffe066');
        circle(ctx, this.x + 11, this.y - 4, 3, '#ffe066');
        // body
        ellipse(ctx, this.x, this.y, 6, 11, '#4b2d7f');
        circle(ctx, this.x - 2.5, this.y - 6, 2, '#ff6fd8');
        circle(ctx, this.x + 2.5, this.y - 6, 2, '#ff6fd8');
        // glowing antennae
        ctx.strokeStyle = '#4b2d7f'; ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(this.x - 2, this.y - 10); ctx.lineTo(this.x - 7, this.y - 19);
        ctx.moveTo(this.x + 2, this.y - 10); ctx.lineTo(this.x + 7, this.y - 19);
        ctx.stroke();
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, this.x - 7, this.y - 20, 3, '#7fffd4');
        circle(ctx, this.x + 7, this.y - 20, 3, '#7fffd4');
        ctx.globalCompositeOperation = 'source-over';
        this.drawFlash(ctx, 12, 12);
    }
}

// ------------------------------------------------------------
class Grumblestone extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 22; this.hp = this.maxHp = 6;
        this.knockResist = 0.35;
        this.coinDrop = [2, 4];
        this.state = 'walk';
        this.timer = 0;
        this.cooldown = 1;
        this.chargeA = 0;
    }
    update(dt, game) {
        this.noticePlayer(game, 300);
        const p = game.player;
        this.cooldown -= dt;
        if (this.state === 'walk') {
            if (this.aggro) {
                const a = angleTo(this, p);
                this.vx = Math.cos(a) * 55; this.vy = Math.sin(a) * 55;
                if (dist(this, p) < 260 && this.cooldown <= 0) {
                    this.state = 'windup'; this.timer = 0.85;    // gets ready to charge...
                    Sound.play('grumble');
                }
            } else {
                this.vx = Math.cos(this.t * 0.5) * 20; this.vy = 0;
            }
        } else if (this.state === 'windup') {
            this.vx = this.vy = 0;
            this.chargeA = angleTo(this, p);
            this.timer -= dt;
            if (this.timer <= 0) { this.state = 'charge'; this.timer = 0.9; }
        } else if (this.state === 'charge') {
            this.vx = Math.cos(this.chargeA) * 370; this.vy = Math.sin(this.chargeA) * 370;
            this.timer -= dt;
            if (Math.random() < 0.5) dust(this.x, this.y + 14, 1);
            if (this.timer <= 0) { this.state = 'walk'; this.cooldown = 1.6; }
        } else if (this.state === 'dizzy') {
            this.vx = this.vy = 0;
            this.timer -= dt;
            if (this.timer <= 0) { this.state = 'walk'; this.cooldown = 1.2; }
        }
        const hitWall = this.physics(dt, game);
        if (this.state === 'charge' && hitWall) {
            this.state = 'dizzy'; this.timer = 1.6;           // BONK! now it's dizzy - hit it!
            game.shake = Math.max(game.shake, 6);
            dust(this.x, this.y, 8);
            Sound.play('bonk');
            FloatText.add(this.x, this.y - 34, 'BONK!', '#ffe066', 18);
        }
    }
    draw(ctx, time) {
        const shake = this.state === 'windup' ? Math.sin(time * 60) * 2 : 0;
        const x = this.x + shake, y = this.y;
        ellipse(ctx, this.x, y + 18, 20, 6, 'rgba(0,0,0,0.35)');
        // stubby feet
        const step = this.state === 'charge' ? Math.sin(time * 30) * 3 : Math.sin(this.t * 6) * 1.5;
        ellipse(ctx, x - 10, y + 15 + step, 7, 5, '#4f5563');
        ellipse(ctx, x + 10, y + 15 - step, 7, 5, '#4f5563');
        // rocky body
        ctx.fillStyle = '#7d8597';
        ctx.beginPath();
        const pts = [[-22, 4], [-18, -14], [-6, -22], [10, -20], [21, -8], [22, 8], [12, 16], [-12, 16]];
        pts.forEach(([px, py], i) => (i ? ctx.lineTo(x + px, y + py) : ctx.moveTo(x + px, y + py)));
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#5c6373'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x - 8, y - 18); ctx.lineTo(x - 2, y - 8); ctx.lineTo(x - 9, y); ctx.stroke();
        // moss on top
        ellipse(ctx, x + 4, y - 18, 12, 5, '#5b8c3a');
        circle(ctx, x - 4, y - 20, 4, '#6fa548');
        // glowing grumpy eyes
        const eyeCol = this.state === 'windup' || this.state === 'charge' ? '#ff5e3a' : '#ffb347';
        ctx.fillStyle = eyeCol;
        ctx.fillRect(x - 11, y - 4, 8, 4);
        ctx.fillRect(x + 4, y - 4, 8, 4);
        if (this.state === 'windup') outlinedText(ctx, '!', x, y - 40, 26, '#ff5e3a');
        if (this.state === 'dizzy') {                            // stars spinning around its head
            for (let i = 0; i < 3; i++) {
                const a = time * 5 + (i / 3) * Math.PI * 2;
                outlinedText(ctx, '*', x + Math.cos(a) * 18, y - 30 + Math.sin(a) * 5, 18, '#ffe066');
            }
        }
        this.drawFlash(ctx, 22, 20);
    }
}

// ------------------------------------------------------------
class Tadpolly extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 10; this.hp = this.maxHp = 1;
        this.countsForGate = false;
        this.coinDrop = [0, 1];
        this.aggro = true;
        this.spawnT = 0.5;      // a short moment before it starts swimming
    }
    update(dt, game) {
        this.spawnT -= dt;
        if (this.spawnT <= 0) {
            const a = angleTo(this, game.player) + Math.sin(this.t * 8) * 0.5;
            this.vx = Math.cos(a) * 150; this.vy = Math.sin(a) * 150;
        }
        this.physics(dt, game);
    }
    draw(ctx) {
        const a = Math.atan2(this.vy, this.vx) || 0;
        ellipse(ctx, this.x, this.y + 8, 8, 3, 'rgba(0,0,0,0.25)');
        ctx.strokeStyle = '#3e6b3a'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        for (let i = 1; i <= 3; i++) {
            const w = Math.sin(this.t * 14 - i) * 4;
            ctx.lineTo(this.x - Math.cos(a) * i * 6 + Math.cos(a + Math.PI / 2) * w,
                       this.y - Math.sin(a) * i * 6 + Math.sin(a + Math.PI / 2) * w);
        }
        ctx.stroke();
        circle(ctx, this.x, this.y, this.r, '#2e5a2c');
        circle(ctx, this.x + Math.cos(a - 0.6) * 5, this.y + Math.sin(a - 0.6) * 5, 3, '#ffffff');
        circle(ctx, this.x + Math.cos(a + 0.6) * 5, this.y + Math.sin(a + 0.6) * 5, 3, '#ffffff');
        this.drawFlash(ctx, 10, 10);
    }
}
