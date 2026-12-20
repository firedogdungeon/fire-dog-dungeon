// ============================================================
//  SURFACE_ENEMIES.JS - who you meet up on the burning surface
//  These are more "real world" than the dungeon creatures.
//
//   CINDER RAT  - a singed city rat. Small and fast, comes in groups
//   SCORCH CROW - circles above you, then DIVES. Watch for the red X!
//   ROBBER      - a criminal with a bat. Loves stealing coins!
//                 (Beat him and you get the stolen coins back.)
//   SHADE       - the DARK FORCE. Floats around and uses purple
//                 magic to turn the police bad. Hit a Shade while
//                 it's doing magic to stop it!
//   POLICE      - GOOD GUYS with guns. They help you fight...
//                 unless a Shade gets them. Bad police have glowing
//                 purple eyes. Bonk them to set them free!
// ============================================================

class CinderRat extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 10; this.hp = this.maxHp = 1;
        this.coinDrop = [0, 1];
        this.dashT = rand(0, 0.6);
        this.facing = 0;
    }
    update(dt, game) {
        this.noticePlayer(game, 260);
        this.dashT -= dt;
        if (this.dashT <= 0) {
            let a, s;
            if (this.aggro) {
                a = angleTo(this, game.player) + rand(-0.5, 0.5); s = 190;
                this.dashT = rand(0.35, 0.6);
                if (Math.random() < 0.15) Sound.play('squeak');
            } else {
                a = rand(0, Math.PI * 2); s = 60; this.dashT = rand(0.6, 1.4);
            }
            this.vx = Math.cos(a) * s; this.vy = Math.sin(a) * s;
        }
        const f = Math.exp(-2 * dt);
        this.vx *= f; this.vy *= f;
        if (Math.hypot(this.vx, this.vy) > 8) this.facing = Math.atan2(this.vy, this.vx);
        this.physics(dt, game);
    }
    draw(ctx, time) {
        const flip = Math.cos(this.facing) < 0 ? -1 : 1;
        const run = Math.hypot(this.vx, this.vy) > 30 ? Math.sin(this.t * 30) : 0;
        ellipse(ctx, this.x, this.y + 7, 11, 3, 'rgba(0,0,0,0.3)');
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(flip, 1);
        ctx.strokeStyle = '#d48a8a'; ctx.lineWidth = 2; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-9, 0); ctx.quadraticCurveTo(-18, -2 + run * 3, -22, -7); ctx.stroke();
        ctx.fillStyle = '#4a433f';
        ctx.fillRect(-6, 3 + run * 2, 3, 4); ctx.fillRect(4, 3 - run * 2, 3, 4);
        ellipse(ctx, 0, 0, 11, 7, '#5e5650');
        ellipse(ctx, -2, -3, 7, 3, '#3a3330');             // singed fur
        ellipse(ctx, 9, -1, 6, 5, '#6b625b');
        circle(ctx, 7, -6, 3, '#d48a8a');                  // ear
        circle(ctx, 15, -1, 1.6, '#ff8fa3');               // nose
        circle(ctx, 10, -2, 1.4, '#ffb347');               // eye
        ctx.strokeStyle = '#2a2320'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(14.5, 1.5); ctx.lineTo(11, 2.2); ctx.stroke();   // mouth
        ctx.fillStyle = '#ffffff'; ctx.fillRect(13, 2, 1.2, 1.6);                                                               // a little rat tooth
        ctx.restore();
        this.drawFlash(ctx, 11, 7);
    }
}

// ------------------------------------------------------------
class ScorchCrow extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 13; this.hp = this.maxHp = 2;
        this.coinDrop = [1, 2];
        this.knockResist = 0.6;
        this.state = 'circle';
        this.timer = rand(2, 3.5);
        this.orbitA = rand(0, Math.PI * 2);
        this.target = null;
        this.facing = 0;
    }
    canTouch() { return !this.dead && this.state === 'dive'; }   // it only hurts when it dives
    update(dt, game) {
        this.noticePlayer(game, 340);
        const p = game.player;
        if (this.state === 'circle') {
            if (this.aggro) {
                this.orbitA += dt * 1.4;
                const tx = p.x + Math.cos(this.orbitA) * 150, ty = p.y + Math.sin(this.orbitA) * 110;
                this.vx = clamp((tx - this.x) * 2.5, -260, 260);
                this.vy = clamp((ty - this.y) * 2.5, -260, 260);
                this.timer -= dt;
                if (this.timer <= 0) {
                    this.state = 'mark'; this.timer = 0.95;
                    this.target = { x: p.x, y: p.y };
                    Sound.play('caw');
                }
            } else {
                this.vx = Math.cos(this.t * 0.7) * 50; this.vy = Math.sin(this.t * 0.9) * 30;
            }
        } else if (this.state === 'mark') {           // hovers and picks a spot (the red X)
            this.vx *= 0.9; this.vy *= 0.9;
            this.timer -= dt;
            if (this.timer <= 0) {
                this.state = 'dive';
                const a = angleTo(this, this.target);
                this.vx = Math.cos(a) * 520; this.vy = Math.sin(a) * 520;
                this.timer = Math.min(1, dist(this, this.target) / 520 + 0.12);
            }
        } else if (this.state === 'dive') {
            this.timer -= dt;
            if (this.timer <= 0) { this.state = 'land'; this.timer = 0.9; this.vx = this.vy = 0; dust(this.x, this.y + 6, 4); }
        } else if (this.state === 'land') {           // sits on the ground for a moment - hit it now!
            this.timer -= dt;
            if (this.timer <= 0) { this.state = 'circle'; this.timer = rand(2.5, 4); }
        }
        if (Math.abs(this.vx) > 10) this.facing = this.vx;
        this.physics(dt, game);
    }
    draw(ctx, time) {
        if (this.state === 'mark' && this.target) {
            const a = 0.5 + Math.sin(time * 20) * 0.4;
            ctx.strokeStyle = `rgba(255,50,40,${a})`; ctx.lineWidth = 4; ctx.lineCap = 'round';
            const { x, y } = this.target;
            ctx.beginPath(); ctx.moveTo(x - 10, y - 10); ctx.lineTo(x + 10, y + 10); ctx.moveTo(x + 10, y - 10); ctx.lineTo(x - 10, y + 10); ctx.stroke();
        }
        const h = this.state === 'land' ? 2 : this.state === 'dive' ? 10 : 28;
        ellipse(ctx, this.x, this.y + 10, 10, 3, 'rgba(0,0,0,0.3)');
        const y = this.y - h + Math.sin(this.t * 3) * 2;
        const flap = this.state === 'land' ? 0.2 : Math.sin(time * 18 + this.t);
        const flip = this.facing < 0 ? -1 : 1;
        ctx.save();
        ctx.translate(this.x, y);
        ctx.scale(flip, 1);
        ctx.fillStyle = '#1c1c22';
        ctx.beginPath(); ctx.moveTo(-4, -2); ctx.lineTo(-14, -6 - flap * 12); ctx.lineTo(4, -3); ctx.closePath(); ctx.fill();
        ellipse(ctx, 0, 0, 11, 7, '#24242c');
        ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(-17, -3); ctx.lineTo(-17, 4); ctx.closePath(); ctx.fill();   // tail
        circle(ctx, 9, -4, 6, '#2b2b34');
        ctx.fillStyle = '#e0a030';
        ctx.beginPath(); ctx.moveTo(13, -5); ctx.lineTo(20, -3); ctx.lineTo(13, -1); ctx.closePath(); ctx.fill();
        circle(ctx, 10, -6, 1.6, '#ff5e3a');
        ctx.fillStyle = '#1c1c22';
        ctx.beginPath(); ctx.moveTo(-4, -2); ctx.lineTo(-10, 4 + flap * 10); ctx.lineTo(4, 0); ctx.closePath(); ctx.fill();
        ctx.restore();
        if (this.state === 'land') outlinedText(ctx, '?', this.x, y - 20, 14, '#ffe066');
        this.drawFlash(ctx, 11, 8);
    }
}

// ------------------------------------------------------------
const ROBBER_LOOK = {
    skin: '#e0ac7e', hair: '#2b2b2b', hairStyle: 'short', outfit: 'stripes',
    shirt: '#e8e8e8', pants: '#2d2d3a', shoes: '#111', hat: 'beanie', accent: '#2b2b2b', mask: '#c62828',
};
class Robber extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 15; this.hp = this.maxHp = 3;
        this.coinDrop = [2, 3];
        this.stolen = 0;
        this.state = 'walk';
        this.timer = 0; this.cooldown = 0.5;
        this.facing = Math.PI / 2;
        this.walkT = 0;
        this.look = { ...ROBBER_LOOK, skin: pick(['#f2c18d', '#d9a066', '#b5774a', '#8d5524', '#ffdbb5']),
                      mask: pick(['#c62828', '#1f3a6b', '#2b2b2b']) };
    }
    update(dt, game) {
        this.noticePlayer(game, 300);
        const p = game.player;
        this.cooldown -= dt;
        if (this.state === 'walk') {
            // 1) shiny coins on the ground? GRAB THEM!
            let coin = null, best = 240;
            for (const k of game.pickups) {
                if (k.type !== 'coin' || k.taken || k.t < 0.4) continue;
                const d = dist(this, k);
                if (d < best) { best = d; coin = k; }
            }
            if (coin) {
                const a = angleTo(this, coin);
                this.vx = Math.cos(a) * 150; this.vy = Math.sin(a) * 150;
                if (best < this.r + 8) {
                    coin.taken = true; this.stolen++;
                    Sound.play('yoink');
                    FloatText.add(this.x, this.y - 40, pick(['YOINK!', 'Mine!', 'Heh heh!']), '#ffe066', 14);
                }
            } else if (this.aggro) {
                // 2) chase you and swing the bat
                const a = angleTo(this, p);
                this.vx = Math.cos(a) * 95; this.vy = Math.sin(a) * 95;
                if (dist(this, p) < 78 && this.cooldown <= 0) { this.state = 'windup'; this.timer = 0.6; }
            } else {
                this.vx = Math.cos(this.t * 0.6) * 30; this.vy = Math.sin(this.t * 0.4) * 20;
            }
        } else if (this.state === 'windup') {
            this.vx = this.vy = 0;
            this.facing = angleTo(this, p);
            this.timer -= dt;
            if (this.timer <= 0) {
                this.state = 'swing'; this.timer = 0.22;
                this.vx = Math.cos(this.facing) * 330; this.vy = Math.sin(this.facing) * 330;
                Sound.play('swing');
            }
        } else if (this.state === 'swing') {
            this.timer -= dt;
            if (this.timer <= 0) { this.state = 'walk'; this.cooldown = 1.1; this.vx = this.vy = 0; }
        }
        const moving = Math.hypot(this.vx, this.vy) > 10;
        if (moving && this.state === 'walk') this.facing = Math.atan2(this.vy, this.vx);
        if (moving) this.walkT += dt;
        this.moving = moving;
        this.physics(dt, game);
    }
    die(game) {
        // you get back everything this robber stole!
        this.coinDrop = [this.coinDrop[0] + this.stolen, this.coinDrop[1] + this.stolen];
        super.die(game);
    }
    draw(ctx, time) {
        const away = Math.sin(this.facing) < -0.3;
        const drawBat = () => {
            let a = this.facing + 0.9;
            if (this.state === 'windup') a = this.facing - 2.2;
            if (this.state === 'swing') a = this.facing - 2.2 + (1 - this.timer / 0.22) * 3.2;
            ctx.save();
            ctx.translate(this.x + Math.cos(a) * 8, this.y - 4 + Math.sin(a) * 8);
            ctx.rotate(a);
            ctx.fillStyle = '#9a6a3a';
            ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(30, -4.5); ctx.lineTo(30, 4.5); ctx.lineTo(0, 2); ctx.closePath(); ctx.fill();
            ctx.restore();
        };
        // the sack of stolen stuff on the back
        const sx = this.x - Math.cos(this.facing) * 10, sy = this.y - 6;
        if (!away) { circle(ctx, sx, sy, 8 + Math.min(4, this.stolen), '#a08050'); }
        if (away) drawBat();
        drawPerson(ctx, this.x, this.y, this.look, { facing: this.facing, moving: this.moving, walkT: this.walkT });
        if (away) { circle(ctx, sx, sy, 8 + Math.min(4, this.stolen), '#a08050'); outlinedText(ctx, '$', sx, sy, 10, '#ffe066'); }
        if (!away) drawBat();
        if (this.state === 'windup') outlinedText(ctx, '!', this.x, this.y - 48, 26, '#ff5e3a');
        this.drawFlash(ctx, 13, 22);
    }
}

// ------------------------------------------------------------
const SHADE_LOOK = {
    skin: '#231a33', hair: '#000', hairStyle: 'bald', outfit: 'robe',
    shirt: '#2b2140', pants: '#2b2140', shoes: '#000', hat: 'hood', accent: '#8e44ff',
};
const SHADE_COLORS = ['#b48cff', '#8e44ff', '#e0c3ff', '#ffffff'];
const SHADE_CAST_TIME = 2.2;   // how long it takes a Shade to take over a police officer

class Shade extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 15; this.hp = this.maxHp = 5;
        this.coinDrop = [3, 5];
        this.isShade = true;
        this.state = 'roam';
        this.target = null;
        this.castT = 0;
        this.orbCD = rand(1.5, 3);
        this.seekCD = rand(0, 2);
        this.facing = Math.PI / 2;
        this.knockResist = 0.7;
    }
    update(dt, game) {
        this.noticePlayer(game, 300);
        const p = game.player;
        this.orbCD -= dt; this.seekCD -= dt;
        if (this.state === 'roam') {
            // look for a good police officer to take over...
            if (!this.target && this.seekCD <= 0) {
                this.seekCD = 0.5;
                let best = 420;
                for (const e of game.enemies) {
                    if (!e.isPolice || e.corrupted || e.dead || e.beingCast || e.stun > 0) continue;
                    const d = dist(this, e);
                    if (d < best) { best = d; this.target = e; }
                }
            }
            if (this.target && (this.target.corrupted || this.target.beingCast)) this.target = null;
            if (this.target) {
                const d = dist(this, this.target), a = angleTo(this, this.target);
                this.facing = a;
                if (d > 170) { this.vx = Math.cos(a) * 85; this.vy = Math.sin(a) * 85; }
                else {
                    this.state = 'cast'; this.castT = SHADE_CAST_TIME; this.vx = this.vy = 0;
                    this.target.beingCast = this;
                    Sound.play('zap');
                }
            } else if (this.aggro) {
                // keeps away from you and throws magic orbs
                const d = dist(this, p), a = angleTo(this, p);
                this.facing = a;
                let s = 0;
                if (d < 170) s = -80; else if (d > 260) s = 70;
                const side = Math.sin(this.t * 0.9) * 60;
                this.vx = Math.cos(a) * s + Math.cos(a + Math.PI / 2) * side;
                this.vy = Math.sin(a) * s + Math.sin(a + Math.PI / 2) * side;
            } else {
                this.vx = Math.cos(this.t * 0.5) * 25; this.vy = Math.sin(this.t * 0.7) * 25;
            }
            if (this.aggro && this.orbCD <= 0 && dist(this, p) < 380) {
                const a = angleTo(this, p);
                game.shots.push(new Shot(this.x + Math.cos(a) * 14, this.y - 8, a, { speed: 180, team: 'bad', damage: 1, kind: 'orb', r: 8, life: 3, color: '#b48cff' }));
                this.orbCD = rand(3, 4.2);
                Sound.play('orb');
            }
        } else if (this.state === 'cast') {
            this.vx = this.vy = 0;
            const tg = this.target;
            if (!tg || tg.corrupted || tg.dead) { this.endCast(); this.state = 'roam'; }
            else {
                this.facing = angleTo(this, tg);
                this.castT -= dt;
                if (Math.random() < dt * 30) {
                    const k = Math.random();
                    Particles.add({ x: this.x + (tg.x - this.x) * k, y: this.y - 8 + (tg.y - this.y) * k, vx: rand(-30, 30), vy: rand(-30, 30),
                                    life: 0.4, size: rand(2, 4), color: pick(SHADE_COLORS), glow: true });
                }
                if (this.castT <= 0) { tg.corrupt(game); this.endCast(); this.state = 'roam'; this.seekCD = 3; }
            }
        }
        this.physics(dt, game);
    }
    endCast() {
        if (this.target && this.target.beingCast === this) this.target.beingCast = null;
        this.target = null;
    }
    takeHit(dmg, angle, knock, game) {
        super.takeHit(dmg, angle, knock, game);
        if (this.state === 'cast' && !this.dead) {        // you interrupted the magic!
            FloatText.add(this.target ? this.target.x : this.x, (this.target ? this.target.y : this.y) - 50, 'SAVED!', '#9be7ff', 16);
            this.endCast(); this.state = 'roam'; this.seekCD = 2.5;
        }
    }
    die(game) {
        this.endCast();
        this.dead = true;
        poof(this.x, this.y, 1.1, SHADE_COLORS);
        Sound.play('poof');
        game.dropLoot(this);
        game.onMonsterDefeated(this);
    }
    draw(ctx, time) {
        const lift = -6 + Math.sin(this.t * 3) * 3;
        ctx.globalCompositeOperation = 'lighter';
        const g = ctx.createRadialGradient(this.x, this.y - 8, 2, this.x, this.y - 8, 40);
        g.addColorStop(0, 'rgba(142,68,255,0.35)'); g.addColorStop(1, 'rgba(142,68,255,0)');
        ctx.fillStyle = g; ctx.fillRect(this.x - 40, this.y - 48, 80, 80);
        ctx.globalCompositeOperation = 'source-over';
        if (this.state === 'cast' && this.target) {
            const tg = this.target;
            ctx.strokeStyle = `rgba(190,120,255,${0.6 + Math.sin(time * 30) * 0.3})`; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(this.x, this.y - 8 + lift);
            for (let i = 1; i <= 6; i++) {
                const k = i / 6;
                ctx.lineTo(this.x + (tg.x - this.x) * k + (i < 6 ? rand(-6, 6) : 0), this.y - 8 + (tg.y - 8 - this.y) * k + (i < 6 ? rand(-6, 6) : 0));
            }
            ctx.stroke();
        }
        drawPerson(ctx, this.x, this.y, SHADE_LOOK, { facing: this.facing, glowEyes: true, lift });
        this.drawFlash(ctx, 13, 22);
    }
}

// ------------------------------------------------------------
const POLICE_SAYS_THANKS = ['Whoa... thanks, kid!', 'My head feels fuzzy...', 'Back on the good team!', 'What happened?!'];

class Police extends Monster {
    constructor(x, y, corrupted = false) {
        super(x, y);
        this.r = 15; this.hp = this.maxHp = 4;
        this.isPolice = true;
        this.countsForGate = false;
        this.touchDamage = 0;
        this.corrupted = corrupted;
        this.home = { x, y };
        this.shootCD = rand(0.5, 1.5);
        this.aimT = 0; this.aimA = 0;
        this.stun = 0;
        this.beingCast = null;
        this.facing = Math.PI / 2;
        this.walkT = 0;
        this.wanderT = 0; this.wx = x; this.wy = y;
        this.look = {
            skin: pick(['#f2c18d', '#d9a066', '#b5774a', '#8d5524', '#ffdbb5']),
            hair: pick(['#1b1b1b', '#6b3e1f', '#e8c15a', '#8a8a8a']),
            hairStyle: pick(['short', 'short', 'ponytail', 'bald', 'curly']),
            outfit: 'uniform', shirt: '#1f3a6b', pants: '#16233d', shoes: '#111', hat: 'cap',
        };
    }
    get friendly() { return !this.corrupted; }
    canBeHit() { return !this.dead && this.corrupted; }   // you can only hit police who've been taken over
    canTouch() { return false; }

    corrupt(game) {
        this.corrupted = true;
        this.hp = this.maxHp;
        this.shootCD = 1.5;
        poof(this.x, this.y, 0.6, SHADE_COLORS);
        FloatText.add(this.x, this.y - 44, 'Taken over!', '#d38bff', 16);
        Sound.play('zap');
    }
    free(game) {
        this.corrupted = false;
        this.hp = this.maxHp;
        this.stun = 1.6; this.aimT = 0;
        poof(this.x, this.y, 0.9, SHADE_COLORS);
        FloatText.add(this.x, this.y - 44, 'FREED!', '#9be7ff', 20);
        Sound.play('freed');
        for (let i = 0; i < 2; i++) game.pickups.push(makePickup('coin', this.x, this.y));
        this.saidThanks = false;
    }
    takeHit(dmg, angle, knock, game) {
        if (!this.corrupted) return;
        this.hp -= dmg;
        this.flash = 0.12;
        this.kx += Math.cos(angle) * knock * 0.6;
        this.ky += Math.sin(angle) * knock * 0.6;
        if (this.hp <= 0) this.free(game);
    }

    update(dt, game) {
        const p = game.player;
        this.shootCD -= dt;
        this.vx = this.vy = 0;
        if (this.stun > 0) {
            this.stun -= dt;
            if (this.stun <= 0 && !this.saidThanks) { this.saidThanks = true; FloatText.add(this.x, this.y - 44, pick(POLICE_SAYS_THANKS), '#ffffff', 14); }
        } else if (this.beingCast) {
            // frozen by Shade magic! Help!
            if (Math.random() < dt * 0.8) FloatText.add(this.x, this.y - 48, 'HELP!', '#ffffff', 14);
        } else if (!this.corrupted) {
            // GOOD COP: protects the city by shooting at bad guys
            let target = null, best = 300;
            for (const e of game.enemies) {
                if (e === this || !isHostile(e)) continue;
                const d = dist(this, e);
                if (d < best) { best = d; target = e; }
            }
            if (target) {
                this.facing = angleTo(this, target);
                if (this.shootCD <= 0) {
                    const a = this.facing + rand(-0.06, 0.06);
                    game.shots.push(new Shot(this.x + Math.cos(a) * 18, this.y - 6 + Math.sin(a) * 18, a, { speed: 620, team: 'police', damage: 0.5 }));
                    this.shootCD = 1.0;
                    Sound.play('pew');
                }
            } else {
                // stroll around near their post
                this.wanderT -= dt;
                if (this.wanderT <= 0) {
                    this.wanderT = rand(1.5, 3.5);
                    this.wx = this.home.x + rand(-70, 70); this.wy = this.home.y + rand(-50, 50);
                }
                const d = Math.hypot(this.wx - this.x, this.wy - this.y);
                if (d > 8) { const a = Math.atan2(this.wy - this.y, this.wx - this.x); this.vx = Math.cos(a) * 60; this.vy = Math.sin(a) * 60; this.facing = a; }
            }
        } else {
            // BAD COP (taken over): keeps some distance and shoots at you
            const d = dist(this, p), a = angleTo(this, p);
            if (this.aimT > 0) {
                this.aimT -= dt;
                if (this.aimT <= 0) {
                    game.shots.push(new Shot(this.x + Math.cos(this.aimA) * 18, this.y - 6 + Math.sin(this.aimA) * 18, this.aimA,
                                             { speed: 240, team: 'bad', damage: 1, color: '#ff6fd8', life: 2.4 }));
                    this.shootCD = rand(2.2, 2.9);
                    Sound.play('badpew');
                }
            } else {
                this.facing = a;
                let s = 0;
                if (d > 240) s = 85; else if (d < 160) s = -70;
                const side = Math.sin(this.t * 0.8) * 50;
                this.vx = Math.cos(a) * s + Math.cos(a + Math.PI / 2) * side;
                this.vy = Math.sin(a) * s + Math.sin(a + Math.PI / 2) * side;
                if (this.shootCD <= 0 && d < 420) { this.aimT = 0.7; this.aimA = a; this.facing = a; }
            }
            if (Math.random() < dt * 6) Particles.add({ x: this.x + rand(-10, 10), y: this.y - rand(0, 20), vy: -40, life: 0.6, size: 3, color: '#b48cff', glow: true });
        }
        this.moving = Math.hypot(this.vx, this.vy) > 5;
        if (this.moving) this.walkT += dt;
        this.physics(dt, game);
    }

    draw(ctx, time) {
        if (this.corrupted) {
            ctx.globalCompositeOperation = 'lighter';
            ellipse(ctx, this.x, this.y + 10, 20, 7, 'rgba(142,68,255,0.45)');
            ctx.globalCompositeOperation = 'source-over';
        }
        const f = this.aimT > 0 ? this.aimA : this.facing;
        const drawGun = () => {
            ctx.save();
            ctx.translate(this.x + Math.cos(f) * 10, this.y - 4 + Math.sin(f) * 7);
            ctx.rotate(f);
            ctx.fillStyle = '#2b2b33'; ctx.fillRect(2, -2.5, 13, 5); ctx.fillRect(2, 0, 4, 7);
            ctx.restore();
        };
        const away = Math.sin(f) < -0.3;
        if (away) drawGun();
        drawPerson(ctx, this.x, this.y, this.look, { facing: f, moving: this.moving, walkT: this.walkT, glowEyes: this.corrupted });
        if (!away) drawGun();
        if (this.aimT > 0) {
            // a warning line: "I'm about to shoot HERE - move!"
            ctx.strokeStyle = `rgba(255,111,216,${0.35 + Math.sin(time * 30) * 0.25})`;
            ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
            ctx.beginPath(); ctx.moveTo(this.x, this.y - 6); ctx.lineTo(this.x + Math.cos(this.aimA) * 120, this.y - 6 + Math.sin(this.aimA) * 120); ctx.stroke();
            ctx.setLineDash([]);
        }
        if (this.beingCast) {
            const prog = 1 - this.beingCast.castT / SHADE_CAST_TIME;
            ctx.strokeStyle = '#d38bff'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(this.x, this.y - 8, 26, -Math.PI / 2, -Math.PI / 2 + prog * Math.PI * 2); ctx.stroke();
        }
        if (this.stun > 0) {
            for (let i = 0; i < 3; i++) {
                const a = time * 5 + (i / 3) * Math.PI * 2;
                outlinedText(ctx, '*', this.x + Math.cos(a) * 16, this.y - 40 + Math.sin(a) * 4, 16, '#9be7ff');
            }
        }
        if (this.corrupted) this.drawFlash(ctx, 13, 22);
    }
}
