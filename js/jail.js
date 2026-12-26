// ============================================================
//  JAIL.JS - CINDER CITY JAIL. They locked up Sparky!
//
//  Drawn with letters, like the other places:
//    #  wall          .  floor          b  cell bars
//    u  bunk bed      k  desk           l  lockers     c  crate
//    G  the cell block door (Dana opens it when she joins you)
//    K  Sparky's cell door (you need the JAIL KEY!)
//    Y  the yard gate (opens when Sparky is free)
//    w  a cracked wall... (something BIG might come through it)
//    P  where YOU start   h  heart   $  coin
//    !  the end of the sneaking (stealth.js): here MEGA-COP calls you
//
//  People and robots:
//    g  jail guard (stun blaster)    r  riot guard (shield!)
//    q  patrol drone                 T  laser turret
//    W  WARDEN KNUCKLES (has the key) F  CHIEF BRICKLEY
//    d  Officer Dana    p  a prisoner    S  Sparky's cell
//
//  The guards are NOT bad guys. They just believe the posters.
//  When you beat them, they don't go poof... they get DIZZY.
// ============================================================

const JAIL_1 = [
    '########################################',
    '##################wwww##################',
    '########........................########',
    '########........................########',
    '########...c................c...########',
    '########........................########',
    '########............F...........########',
    '########........................########',
    '########...c................c...########',
    '########........................########',
    '########...h................h...########',
    '##########################YYYY##########',
    '#lll......#u..#..u#u..#..u....#........#',
    '#..kkk....#...#...#...#.......#...S....#',
    '#.........#.p.#...#.p.#.p.....#........#',
    '#....W....#bbb#bbb#bbb#bbb....#bbbKKbbb#',
    '#.........#.........g..................#',
    '#.............................r........#',
    '#$$....................g...............#',
    '#.........#.......g....................#',
    '###########....................q.......#',
    '#..h........g.....................r....#',
    '#......................................#',
    '##################GGGG##################',
    '########...........d..................##',
    '########..kk....kk..........kk....kk..##',
    '########....g.................g.......##',
    '########l.............................##',
    '########l..h............h.....$$......##',
    '##################################.!..##',
    '#l......cc......c..........cc..........#',
    '#.......cc......c....T.....cc..........#',
    '#......................................#',
    '#............cc.......cc.......T..cc...#',
    '#............cc..h....cc..........cc...#',
    '#.....##################################',
    '#.....l..c.......cc..........cc........#',
    '#........c.......cc..........cc........#',
    '#......................................#',
    '#......................................#',
    '#..cc.......cc.........cc..............#',
    '#..cc.......cc.........cc........cc....#',
    '#......................................#',
    '#....$.....c......cc......c......cc....#',
    '##################################....##',
    '#cc.......ccc.........cc......cc.......#',
    '#c........ccc.........cc......cc.......#',
    '#......................................#',
    '#.P...cc.......ccc.........cc......c...#',
    '#.....cc.......ccc.........cc......c...#',
    '#......................................#',
    '#c..h.....cc.........cc.......c........#',
    '#cc.......cc.........cc.......cc.....$.#',
    '########################################',
];

const JAIL_THEME = {
    tileChars: '#.bulkcGKYwE:',
    solid: '#bulkcGKYw',
    floor: '.',

    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#' || t === 'w') { this.drawWall(ctx, L, tx, ty, px, py, v, t === 'w'); return; }
        // the floor: the yard outside is old asphalt, inside is concrete
        if (L.inArena(px + 24, py + 24)) {
            ctx.fillStyle = ['#4a4744', '#46433f', '#4d4a46'][v % 3];
            ctx.fillRect(px, py, TILE, TILE);
            if (ty === 6 && tx % 2) { ctx.fillStyle = 'rgba(255,224,102,0.3)'; ctx.fillRect(px, py + 22, TILE, 4); }
        } else {
            ctx.fillStyle = (tx + ty) % 2 ? '#5a5d63' : '#55585e';
            ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = 'rgba(0,0,0,0.18)';
            ctx.fillRect(px, py, TILE, 2); ctx.fillRect(px, py, 2, TILE);
        }
        const above = L.tile(tx, ty - 1);
        if (above === '#' || above === 'w') { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px, py, TILE, 12); }

        if (t === 'b') this.drawBars(ctx, px, py);
        if (t === 'u') this.drawBunk(ctx, px, py);
        if (t === 'k') HQ_THEME.drawDesk(ctx, px, py, time, v);
        if (t === 'l') HQ_THEME.drawLocker(ctx, px, py);
        if (t === 'c') this.drawCrate(ctx, px, py);
        if (t === 'G') this.drawSecurityDoor(ctx, px, py, time);
        if (t === 'K') this.drawCellDoor(ctx, px, py, time);
        if (t === 'Y') this.drawYardGate(ctx, px, py);
        if (t === 'E') this.drawHole(ctx, px, py, time);
        if (t === ':') {                                   // an open doorway
            ctx.fillStyle = '#3a3d44'; ctx.fillRect(px, py, 5, TILE); ctx.fillRect(px + TILE - 5, py, 5, TILE);
        }
    },

    drawWall(ctx, L, tx, ty, px, py, v, cracked) {
        ctx.fillStyle = '#24252b';
        ctx.fillRect(px, py, TILE, TILE);
        const below = L.tile(tx, ty + 1);
        if (below !== '#' && below !== 'w') {
            ctx.fillStyle = '#6b6e76'; ctx.fillRect(px, py + 10, TILE, TILE - 10);
            ctx.fillStyle = '#82858d'; ctx.fillRect(px, py + 10, TILE, 4);
            ctx.fillStyle = '#d9822b'; ctx.fillRect(px, py + 32, TILE, 5);              // prison-orange stripe
            ctx.fillStyle = 'rgba(0,0,0,0.15)';
            ctx.fillRect(px + (v % 3) * 16, py + 18, 14, 1); ctx.fillRect(px + ((v >> 3) % 3) * 16, py + 42, 14, 1);
        }
        if (cracked) {
            ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(px + 10, py + 2); ctx.lineTo(px + 22, py + 20); ctx.lineTo(px + 16, py + 32); ctx.lineTo(px + 30, py + 46); ctx.stroke();
        }
    },

    drawBars(ctx, px, py) {
        ctx.fillStyle = '#7d828c';
        ctx.fillRect(px, py + 2, TILE, 4); ctx.fillRect(px, py + TILE - 6, TILE, 4);
        for (let i = 0; i < 5; i++) {
            ctx.fillStyle = '#8f949e'; ctx.fillRect(px + 3 + i * 10, py, 4, TILE);
            ctx.fillStyle = '#c3c8d0'; ctx.fillRect(px + 3 + i * 10, py, 1.5, TILE);
        }
    },

    drawBunk(ctx, px, py) {
        rrect(ctx, px + 4, py + 4, 40, 40, 4, '#5a4632');
        rrect(ctx, px + 7, py + 7, 34, 34, 3, '#a7b0bb');
        rrect(ctx, px + 10, py + 9, 28, 9, 3, '#e8edf2');                               // pillow
    },

    drawCrate(ctx, px, py) {
        rrect(ctx, px + 4, py + 4, 40, 40, 3, '#8a6a42');
        ctx.strokeStyle = '#6b4f2e'; ctx.lineWidth = 4;
        ctx.strokeRect(px + 6, py + 6, 36, 36);
        ctx.beginPath(); ctx.moveTo(px + 8, py + 8); ctx.lineTo(px + 40, py + 40); ctx.moveTo(px + 40, py + 8); ctx.lineTo(px + 8, py + 40); ctx.stroke();
    },

    drawSecurityDoor(ctx, px, py, time) {
        ctx.fillStyle = '#2f4f8a'; ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = '#26406f';
        for (let i = 0; i < 4; i++) ctx.fillRect(px, py + 4 + i * 11, TILE, 5);
        ctx.fillStyle = '#ffd23f'; ctx.fillRect(px, py, TILE, 4); ctx.fillRect(px, py + TILE - 4, TILE, 4);
        circle(ctx, px + 24, py + 24, 5, `rgba(255,60,60,${0.6 + Math.sin(time * 6) * 0.4})`);
    },

    drawCellDoor(ctx, px, py, time) {
        this.drawBars(ctx, px, py);
        // a big golden padlock
        const glow = game.hasKey ? 0.5 + Math.sin(time * 6) * 0.4 : 0;
        if (glow) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, px + 24, py + 28, 16, `rgba(255,224,102,${glow * 0.5})`); ctx.globalCompositeOperation = 'source-over'; }
        ctx.strokeStyle = '#c99a1a'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(px + 24, py + 22, 6, Math.PI, 0); ctx.stroke();
        rrect(ctx, px + 15, py + 22, 18, 14, 3, '#ffd23f');
        circle(ctx, px + 24, py + 28, 2.5, '#6b4f12');
    },

    drawYardGate(ctx, px, py) {
        ctx.fillStyle = '#3a3d44'; ctx.fillRect(px, py, TILE, TILE);
        ctx.save();
        ctx.beginPath(); ctx.rect(px, py, TILE, TILE); ctx.clip();
        ctx.strokeStyle = '#9aa0aa'; ctx.lineWidth = 1.5;          // chain-link fence
        for (let i = -48; i < 48; i += 10) {
            ctx.beginPath(); ctx.moveTo(px + i, py); ctx.lineTo(px + i + 48, py + 48); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(px + i + 48, py); ctx.lineTo(px + i, py + 48); ctx.stroke();
        }
        ctx.restore();
        ctx.fillStyle = '#7d828c'; ctx.fillRect(px, py, TILE, 4); ctx.fillRect(px, py + TILE - 4, TILE, 4);
    },

    drawHole(ctx, px, py, time) {
        // the hole MEGA-COP smashed in the wall. Freedom!
        ctx.fillStyle = '#3a3633'; ctx.fillRect(px, py, TILE, TILE);
        for (let i = 0; i < 5; i++) {
            const h = tileHash(px + i, py);
            rrect(ctx, px + (h % 36), py + ((h >> 6) % 36), 10, 8, 2, '#6b6e76');
        }
        if (game.escapeOpen) {
            const bob = Math.sin(time * 6) * 4;
            ctx.fillStyle = `rgba(182,255,158,${0.6 + Math.sin(time * 6) * 0.3})`;
            ctx.beginPath(); ctx.moveTo(px + 14, py + 32 - bob); ctx.lineTo(px + 34, py + 32 - bob); ctx.lineTo(px + 24, py + 14 - bob); ctx.closePath(); ctx.fill();
        }
    },
};

// changes a list of door tiles to a new letter (open them, close them...)
function setTiles(L, list, ch) { for (const d of list) L.tiles[d.ty][d.tx] = ch; }
function findTiles(L, ch) {
    const out = [];
    for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) if (L.tiles[ty][tx] === ch) out.push({ tx, ty });
    return out;
}
function tilesCenter(list) {
    return { x: (list.reduce((s, d) => s + d.tx, 0) / list.length + 0.5) * TILE, y: (list.reduce((s, d) => s + d.ty, 0) / list.length + 0.5) * TILE };
}

// little stars spinning around someone's head
function drawDizzyStars(ctx, x, y, time, color = '#ffe066') {
    for (let i = 0; i < 3; i++) {
        const a = time * 5 + (i / 3) * Math.PI * 2;
        outlinedText(ctx, '*', x + Math.cos(a) * 16, y + Math.sin(a) * 5, 16, color);
    }
}

// ------------------------------------------------------------
// JAIL GUARD: a police officer with a tech STUN BLASTER.
// Watch for the blue line, then step out of the way!
const GUARD_DIZZY_SAYS = ['Ooh... so dizzy...', 'Whoa... stars...', 'I need a nap...', 'Ow. Okay. You win.'];
function guardLook() {
    return {
        skin: pick(['#f2c18d', '#d9a066', '#b5774a', '#8d5524', '#ffdbb5']),
        hair: pick(['#1b1b1b', '#6b3e1f', '#e8c15a', '#8a8a8a']),
        hairStyle: pick(['short', 'short', 'ponytail', 'bald', 'curly']),
        outfit: 'uniform', shirt: '#4a4f5c', pants: '#2b2f38', shoes: '#111', hat: 'cap',
    };
}

class JailGuard extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 15; this.hp = this.maxHp = 3;
        this.coinDrop = [1, 3];
        this.countsForGate = false;
        this.touchDamage = 0;
        this.isGuard = true;
        this.dizzy = false;
        this.shootCD = rand(1, 2);
        this.aimT = 0; this.aimA = 0;
        this.facing = Math.PI / 2;
        this.walkT = 0;
        this.look = guardLook();
    }
    canBeHit() { return !this.dead && !this.dizzy; }
    canTouch() { return false; }

    // Guards don't go POOF. They just get dizzy and sit down.
    die(game) {
        this.dizzy = true;
        this.hp = 0; this.aimT = 0;
        this.vx = this.vy = 0;
        sparkleBurst(this.x, this.y - 20, '#ffe066', 10);
        Sound.play('bonk');
        FloatText.add(this.x, this.y - 44, pick(GUARD_DIZZY_SAYS), '#ffffff', 14);
        game.dropLoot(this);
    }

    update(dt, game) {
        this.vx = this.vy = 0;
        if (this.dizzy) { this.physics(dt, game); return; }
        const heat = this.isGoon ? game.wantedHeat() : null, hm = heat === null ? 1 : 0.7 + heat * 0.6;     // (the WANTED heat)
        this.noticePlayer(game, 340 * hm);
        const p = game.player;
        this.shootCD -= dt * hm;
        if (this.aggro) {
            const d = dist(this, p), a = angleTo(this, p);
            if (this.aimT > 0) {
                this.aimT -= dt;
                if (this.aimT <= 0) {
                    game.shots.push(new Shot(this.x + Math.cos(this.aimA) * 18, this.y - 6 + Math.sin(this.aimA) * 18, this.aimA,
                                             { speed: 250, team: 'bad', damage: 1, color: '#7fd3ff', life: 2.2 }));
                    this.shootCD = rand(2.4, 3.2);
                    Sound.play('badpew');
                }
            } else {
                this.facing = a;
                let s = 0;
                if (d > 230) s = 80 * hm; else if (d < 150) s = -65;
                const side = Math.sin(this.t * 0.8) * 45;
                this.vx = Math.cos(a) * s + Math.cos(a + Math.PI / 2) * side;
                this.vy = Math.sin(a) * s + Math.sin(a + Math.PI / 2) * side;
                if (this.shootCD <= 0 && d < 400) { this.aimT = 0.7; this.aimA = a; }
            }
        }
        this.moving = Math.hypot(this.vx, this.vy) > 5;
        if (this.moving) this.walkT += dt;
        this.physics(dt, game);
    }

    drawGear(ctx, f, time) {
        ctx.save();
        ctx.translate(this.x + Math.cos(f) * 10, this.y - 4 + Math.sin(f) * 7);
        ctx.rotate(f);
        ctx.fillStyle = '#3a404c'; ctx.fillRect(2, -3, 15, 6); ctx.fillRect(3, 0, 4, 7);
        circle(ctx, 18, 0, 2.5, `rgba(127,211,255,${0.6 + Math.sin(time * 8) * 0.3})`);
        ctx.restore();
    }

    draw(ctx, time) {
        if (this.dizzy) { this.drawDizzy(ctx, time); return; }
        const f = this.aimT > 0 ? this.aimA : this.facing;
        const away = Math.sin(f) < -0.3;
        if (away) this.drawGear(ctx, f, time);
        drawPerson(ctx, this.x, this.y, this.look, { facing: f, moving: this.moving, walkT: this.walkT });
        if (!away) this.drawGear(ctx, f, time);
        if (this.aimT > 0) {
            ctx.strokeStyle = `rgba(127,211,255,${0.35 + Math.sin(time * 30) * 0.25})`;
            ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
            ctx.beginPath(); ctx.moveTo(this.x, this.y - 6); ctx.lineTo(this.x + Math.cos(this.aimA) * 120, this.y - 6 + Math.sin(this.aimA) * 120); ctx.stroke();
            ctx.setLineDash([]);
        }
        this.drawFlash(ctx, 13, 22);
    }

    // sitting on the floor, seeing stars
    drawDizzy(ctx, time) {
        drawPerson(ctx, this.x, this.y, this.look, { facing: Math.PI / 2, lift: 5 });
        drawDizzyStars(ctx, this.x, this.y - 36, time);
    }
}

// ------------------------------------------------------------
// RIOT GUARD: carries a big see-through tech shield.
// It blocks hits from the FRONT. Get behind it!
class RiotGuard extends JailGuard {
    constructor(x, y) {
        super(x, y);
        this.hp = this.maxHp = 4;
        this.knockResist = 0.4;
        this.coinDrop = [2, 4];
        this.touchDamage = 1;
        this.state = 'walk'; this.timer = 0; this.cooldown = 1;
        this.clangT = 0;
        this.look.shirt = '#2b2f38';
    }
    canTouch() { return !this.dizzy && this.state === 'bash'; }

    takeHit(dmg, angle, knock, game) {
        if (!this.canBeHit()) return;
        const fromDir = angle + Math.PI;
        if (dmg < SETTINGS.specialDamage && Math.abs(angleDiff(this.facing, fromDir)) < 1.15) {
            this.kx += Math.cos(angle) * 60; this.ky += Math.sin(angle) * 60;
            sparkleBurst(this.x + Math.cos(this.facing) * 22, this.y + Math.sin(this.facing) * 22, '#9be7ff', 5);
            if (this.clangT <= 0) {
                this.clangT = 0.5;
                Sound.play('clang');
                FloatText.add(this.x, this.y - 40, 'CLANG! Get behind the shield!', '#9be7ff', 14);
            }
            return;
        }
        super.takeHit(dmg, angle, knock, game);
    }

    update(dt, game) {
        this.vx = this.vy = 0;
        if (this.dizzy) { this.physics(dt, game); return; }
        this.noticePlayer(game, 320);
        const p = game.player;
        this.cooldown -= dt; this.clangT -= dt;
        if (this.state === 'walk') {
            this.facing += clamp(angleDiff(this.facing, angleTo(this, p)), -1.4 * dt, 1.4 * dt);   // turns slowly - sneak around!
            if (this.aggro) {
                this.vx = Math.cos(this.facing) * 60; this.vy = Math.sin(this.facing) * 60;
                if (dist(this, p) < 75 && this.cooldown <= 0) { this.state = 'windup'; this.timer = 0.6; }
            }
        } else if (this.state === 'windup') {
            this.timer -= dt;
            if (this.timer <= 0) { this.state = 'bash'; this.timer = 0.25; }
        } else if (this.state === 'bash') {
            this.vx = Math.cos(this.facing) * 340; this.vy = Math.sin(this.facing) * 340;
            this.timer -= dt;
            if (this.timer <= 0) { this.state = 'walk'; this.cooldown = 1.4; }
        }
        this.moving = Math.hypot(this.vx, this.vy) > 5;
        if (this.moving) this.walkT += dt;
        this.physics(dt, game);
    }

    draw(ctx, time) {
        if (this.dizzy) {
            rrect(ctx, this.x + 14, this.y - 6, 26, 12, 4, 'rgba(155,231,255,0.5)');      // dropped shield
            this.drawDizzy(ctx, time);
            return;
        }
        const f = this.facing, fx = Math.cos(f), fy = Math.sin(f);
        const shield = () => {
            ctx.save();
            ctx.translate(this.x + fx * 18, this.y - 8 + fy * 12);
            ctx.rotate(f);
            rrect(ctx, -5, -22, 10, 44, 4, 'rgba(155,231,255,0.6)');
            ctx.strokeStyle = '#e8edf2'; ctx.lineWidth = 2; ctx.strokeRect(-5, -22, 10, 44);
            ctx.restore();
        };
        if (fy < 0) shield();
        drawPerson(ctx, this.x, this.y, this.look, { facing: f, moving: this.moving, walkT: this.walkT });
        // a riot helmet visor
        if (fy > -0.6) rrect(ctx, this.x - 10, this.y - 26, 20, 6, 3, 'rgba(155,231,255,0.55)');
        if (fy >= 0) shield();
        if (this.state === 'windup') outlinedText(ctx, '!', this.x, this.y - 52, 24, '#ff5e3a');
        this.drawFlash(ctx, 13, 22);
    }
}

// ------------------------------------------------------------
// The jail's laser turrets. MEGA-COP can switch them OFF...
class JailTurret extends LaserTurret {
    constructor(x, y) {
        super(x, y);
        this.off = false;
        this.countsForGate = false;
    }
    canBeHit() { return !this.dead && !this.off; }
    switchOff() {
        this.off = true; this.state = 'track';
        sparkleBurst(this.x, this.y - 6, '#9be7ff', 8);
    }
    update(dt, game) {
        if (this.off) { this.t += dt; this.flash -= dt; return; }
        super.update(dt, game);
    }
    draw(ctx, time, game) {
        super.draw(ctx, time, game);
        if (!this.off) return;
        circle(ctx, this.x, this.y - 6, 12, 'rgba(40,40,50,0.6)');
        outlinedText(ctx, 'z', this.x + 14, this.y - 26 + Math.sin(time * 2) * 3, 12, '#9be7ff');
        outlinedText(ctx, 'z', this.x + 22, this.y - 38 + Math.sin(time * 2 + 1) * 3, 9, '#9be7ff');
    }
}

// ------------------------------------------------------------
// WARDEN KNUCKLES - the mini-boss. He has the JAIL KEY!
//   SLAM  - a red circle around him. Get OUT of it!
//   CHARGE - a red line. Step aside... and if he bonks into a
//            wall, he gets DIZZY. That's your chance!
//   ZAP   - three blue stun bolts. Dodge between them.
const WARDEN_LOOK = {
    skin: '#e0ac7e', hair: '#5a5a5a', hairStyle: 'bald', outfit: 'uniform', shirt: '#5a4a3a',
    pants: '#2b241d', shoes: '#111', hat: 'cap', mustache: '#5a5a5a',
};

class WardenBoss extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 22;
        this.hp = this.maxHp = SETTINGS.wardenHealth;
        this.isMiniBoss = true;
        this.isGuard = true;
        this.countsForGate = false;
        this.knockResist = 0.15;
        this.coinDrop = [10, 10];
        this.state = 'walk'; this.timer = 1.2;
        this.moves = 0;
        this.called = false;
        this.dizzy = false;
        this.facing = Math.PI / 2;
        this.walkT = 0;
        this.aimA = 0;
    }
    canBeHit() { return !this.dead && !this.dizzy; }
    canTouch() { return !this.dizzy && this.state === 'charge'; }

    die(game) {
        this.dizzy = true;
        this.hp = 0; this.state = 'beaten';
        sparkleBurst(this.x, this.y - 30, '#ffe066', 16);
        Sound.play('bonk');
        game.shake = 8;
        game.dropLoot(this);
        game.pickups.push(makePickup('key', this.x, this.y), makePickup('heart', this.x, this.y), makePickup('heart', this.x, this.y));
    }

    update(dt, game) {
        this.vx = this.vy = 0;
        if (this.dizzy) { this.physics(dt, game); return; }
        this.noticePlayer(game, 300);
        if (!this.aggro) { this.physics(dt, game); return; }
        if (!this.yelled) { this.yelled = true; FloatText.add(this.x, this.y - 70, 'NOBODY breaks out of MY jail!', '#ffb347', 18); }
        const p = game.player, a = angleTo(this, p), d = dist(this, p);
        this.timer -= dt;
        switch (this.state) {
            case 'walk':
                this.facing = a;
                this.vx = Math.cos(a) * 70; this.vy = Math.sin(a) * 70;
                if (this.timer <= 0) this.chooseMove(game, d);
                break;
            case 'slamWarn':
                if (this.timer <= 0) {
                    Sound.play('thud'); game.shake = 10; dust(this.x, this.y + 10, 16);
                    for (let i = 0; i < 24; i++) {
                        const aa = (i / 24) * Math.PI * 2;
                        Particles.add({ x: this.x, y: this.y, vx: Math.cos(aa) * 380, vy: Math.sin(aa) * 380, life: 0.35, size: 4, color: '#9be7ff', drag: 3, glow: true });
                    }
                    if (d < 150) p.hurt(1, this.x, this.y, game);
                    this.state = 'walk'; this.timer = rand(1.4, 1.9);
                }
                break;
            case 'chargeWarn':
                if (this.timer > 0.3) this.aimA = a;
                this.facing = this.aimA;
                if (this.timer <= 0) { this.state = 'charge'; this.timer = 0.8; Sound.play('swing'); }
                break;
            case 'charge': {
                this.vx = Math.cos(this.aimA) * 470; this.vy = Math.sin(this.aimA) * 470;
                this.walkT += dt * 2;
                if (Math.random() < 0.5) dust(this.x, this.y + 10, 1);
                const hitWall = this.physics(dt, game);
                if (hitWall) {
                    this.state = 'bonked'; this.timer = 2.2;
                    game.shake = 8; Sound.play('bonk'); dust(this.x, this.y, 10);
                    FloatText.add(this.x, this.y - 60, 'BONK! He\'s dizzy - hit him!', '#ffe066', 16);
                } else if (this.timer <= 0) { this.state = 'walk'; this.timer = 1.2; }
                return;
            }
            case 'bonked':                          // dizzy from the wall - HIT HIM!
                if (this.timer <= 0) { this.state = 'walk'; this.timer = 1; }
                break;
            case 'boltWarn':
                this.facing = a;
                if (Math.random() < dt * 20) sparkleBurst(this.x + Math.cos(a) * 20, this.y - 10, '#7fd3ff', 1);
                if (this.timer <= 0) {
                    for (let i = -1; i <= 1; i++) {
                        game.shots.push(new Shot(this.x, this.y - 10, a + i * 0.3, { speed: 230, team: 'bad', damage: 1, color: '#7fd3ff', life: 2.4 }));
                    }
                    Sound.play('badpew');
                    this.state = 'walk'; this.timer = 1.5;
                }
                break;
            case 'call':
                if (this.timer <= 0) {
                    for (const side of [-1, 1]) {
                        const g = new JailGuard(this.x + side * 60, this.y + 20);
                        g.aggro = true;
                        moveAndCollide(g, 0, 0, game.level);
                        poof(g.x, g.y, 0.6);
                        game.enemies.push(g);
                    }
                    this.state = 'walk'; this.timer = 1.2;
                }
                break;
        }
        this.moving = Math.hypot(this.vx, this.vy) > 5;
        if (this.moving) this.walkT += dt;
        this.physics(dt, game);
    }

    chooseMove(game, d) {
        if (!this.called && this.hp <= this.maxHp / 2) {
            this.called = true;
            this.state = 'call'; this.timer = 0.8;
            Sound.play('whistle');
            FloatText.add(this.x, this.y - 70, 'GUARDS! GET IN HERE!', '#ff8fa3', 18);
            return;
        }
        this.moves++;
        const m = this.moves % 3;
        if (m === 1) { this.state = 'chargeWarn'; this.timer = 1.0; }
        else if (m === 2 && d < 190) { this.state = 'slamWarn'; this.timer = 1.0; }
        else { this.state = 'boltWarn'; this.timer = 0.8; Sound.play('charge'); }
    }

    draw(ctx, time) {
        if (this.state === 'slamWarn') {
            ctx.fillStyle = `rgba(255,50,40,${0.15 + Math.sin(time * 20) * 0.08})`;
            ctx.beginPath(); ctx.arc(this.x, this.y, 150, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(255,50,40,0.7)'; ctx.lineWidth = 3; ctx.stroke();
        }
        if (this.state === 'chargeWarn') {
            ctx.strokeStyle = `rgba(255,60,60,${0.5 + Math.sin(time * 30) * 0.3})`;
            ctx.lineWidth = 4; ctx.setLineDash([12, 8]);
            ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(this.x + Math.cos(this.aimA) * 280, this.y + Math.sin(this.aimA) * 280); ctx.stroke();
            ctx.setLineDash([]);
        }
        ellipse(ctx, this.x, this.y + 18, 20, 7, 'rgba(0,0,0,0.4)');
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(1.45, 1.45);
        drawPerson(ctx, 0, 0, WARDEN_LOOK, { facing: this.dizzy ? Math.PI / 2 : this.facing, moving: this.moving, walkT: this.walkT, noShadow: true, lift: this.dizzy ? 4 : 0 });
        if (!this.dizzy) circle(ctx, 8, 2, 3, '#ffd23f');                                // the key ring on his belt!
        ctx.restore();
        // the glowing ZAP GAUNTLET
        const gx = this.x + Math.cos(this.facing) * 18, gy = this.y - 6;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, gx, gy, this.state === 'boltWarn' ? 12 + Math.sin(time * 30) * 3 : 7, 'rgba(127,211,255,0.5)');
        ctx.globalCompositeOperation = 'source-over';
        circle(ctx, gx, gy, 5, '#3a404c');
        if (this.state === 'bonked' || this.dizzy) drawDizzyStars(ctx, this.x, this.y - 58, time);
        if (this.flash > 0) { ctx.globalAlpha = 0.6; ellipse(ctx, this.x, this.y - 14, 22, 32, '#ffffff'); ctx.globalAlpha = 1; }
    }
}

// CHIEF BRICKLEY - he's NOT a bad guy. He's just scared, like
// the rest of the city. But he's TOUGH, and he's got all of
// Police HQ's best gadgets. He gets harder as his health goes down:
//
//   PHASE 1  MEGAPHONE - big words fly at you. "HALT!" Dodge them!
//            TACKLE    - a red line, then he runs at you. Afterward
//                        he's out of breath. That's your chance!
//            ZAP MINES - he throws discs. Red circles = MOVE!
//   PHASE 2  POLICE DRONES fly in to help him, and his tackle
//            leaves a trail of ELECTRICITY on the floor. Don't step on it!
//   PHASE 3  JET BOOTS - he blasts up into the air. A red circle
//            chases you... then he SLAMS down. Keep moving!
//
// When his health bar is all the way down... someone shows up.
const CHIEF_SAYS = ['Stop this, kid!', 'I don\'t WANT to do this!', 'Just put the dog back!', 'Please, {name}!', 'This is my JOB!'];
const CHIEF_WORDS = ['HALT!', 'STOP!', 'FREEZE!', 'NO!', 'QUIT IT!', 'HEY!', 'OI!'];
const CHIEF_MOVES = {
    1: ['shout', 'tackle', 'mines'],
    2: ['shout', 'tackle', 'mines', 'shout', 'tackle'],
    3: ['jump', 'shout', 'tackle', 'mines', 'jump', 'tackle'],
};

class ChiefBoss extends Monster {
    constructor(x, y, arena) {
        super(x, y);
        this.r = 20;
        this.hp = this.maxHp = SETTINGS.chiefHealth;
        this.isBoss = true;
        this.countsForGate = false;
        this.knockResist = 0.3;
        this.coinDrop = [15, 15];
        this.arena = arena;
        this.state = 'wait'; this.timer = 0;
        this.moves = 0;
        this.phase = 1;
        this.sayCD = 0;
        this.facing = Math.PI / 2;
        this.walkT = 0;
        this.dashA = 0;
        this.sitting = false;
        this.lift = 0;
        this.mines = [];       // zap mines on the floor
        this.trail = [];       // electric trail from his tackle
        this.target = null;    // where he's going to land (jet boots)
    }
    get look() { return SPEAKERS.chief.look; }
    get beaten() { return this.hp <= 0; }
    canBeHit() { return !this.dead && !this.beaten && !['wait', 'held', 'air', 'launch'].includes(this.state); }
    canTouch() { return this.state === 'tackle'; }

    wake() { this.state = 'walk'; this.timer = 1.2; }

    takeHit(dmg, angle, knock, game) {
        if (!this.canBeHit()) return;
        this.hp = Math.max(0, this.hp - dmg);       // at zero he doesn't go poof. He's done... and then...
        this.flash = 0.12;
        this.kx += Math.cos(angle) * knock * this.knockResist;
        this.ky += Math.sin(angle) * knock * this.knockResist;
        if (this.sayCD <= 0 && Math.random() < 0.3) {
            this.sayCD = 3;
            FloatText.add(this.x, this.y - 56, Dialog.fill(pick(CHIEF_SAYS)), '#cfe8ff', 15);
        }
    }

    // how fast he does things: faster in later phases
    get pace() { return [1, 1, 0.8, 0.65][this.phase]; }

    update(dt, game) {
        this.timer -= dt; this.sayCD -= dt;
        this.vx = this.vy = 0;
        const p = game.player, a = angleTo(this, p), d = dist(this, p);
        this.updateGadgets(dt, game);
        if (this.beaten || this.state === 'held' || this.state === 'wait') {
            if (!this.sitting) this.facing = a;
            this.physics(dt, game);
            return;
        }
        if (!['tackle', 'tackleWarn', 'air'].includes(this.state)) this.facing = a;

        // a new phase begins!
        const want = this.hp > this.maxHp * 0.66 ? 1 : this.hp > this.maxHp * 0.33 ? 2 : 3;
        if (want > this.phase && ['walk', 'tired'].includes(this.state)) {
            this.phase = want;
            this.state = 'launch'; this.timer = 1.0;
            game.shake = 6;
            Sound.play('powerup');
            FloatText.add(this.x, this.y - 64, want === 2 ? 'POLICE DRONES: LAUNCH!' : 'JET BOOTS: ON!', '#7fd3ff', 20);
        }

        switch (this.state) {
            case 'walk': {
                let s = 0;
                if (d < 170) s = -100; else if (d > 270) s = 90;
                const side = Math.sin(this.t * 1.2) * (60 + this.phase * 15);
                this.vx = Math.cos(a) * s + Math.cos(a + Math.PI / 2) * side;
                this.vy = Math.sin(a) * s + Math.sin(a + Math.PI / 2) * side;
                if (this.timer <= 0) this.chooseMove(game);
                break;
            }
            case 'launch':
                if (this.timer <= 0) {
                    const A = this.arena;
                    if (this.phase === 2) {
                        for (const side of [-1, 1]) {
                            const q = new PatrolDrone(this.x + side * 70, this.y - 20);
                            q.aggro = true;
                            boltPoof(q.x, q.y, 0.4);
                            game.enemies.push(q);
                        }
                    } else {
                        Sound.play('whistle');
                        for (const x of [A.x1 + 60, A.x2 - 60]) {
                            const g = new JailGuard(x, clamp(p.y, A.y1 + 60, A.y2 - 60));
                            g.aggro = true;
                            poof(g.x, g.y, 0.6);
                            game.enemies.push(g);
                        }
                    }
                    this.state = 'walk'; this.timer = 1.2;
                }
                break;
            case 'shoutWarn':
                if (this.timer <= 0) {
                    const n = this.phase + 2;
                    for (let i = 0; i < n; i++) {
                        const aa = a + (i - (n - 1) / 2) * 0.28;
                        game.shots.push(new Shot(this.x + Math.cos(aa) * 20, this.y - 14, aa,
                                                 { speed: 190 + this.phase * 25, team: 'bad', damage: 1, kind: 'word', text: CHIEF_WORDS[i % CHIEF_WORDS.length], r: 13, life: 3 }));
                    }
                    Sound.play('shout');
                    this.state = 'walk'; this.timer = 1.3 * this.pace;
                }
                break;
            case 'minesWarn':
                if (this.timer <= 0) {
                    const n = this.phase + 1, A = this.arena;
                    for (let i = 0; i < n; i++) {
                        const tx = clamp(p.x + (i === 0 ? 0 : rand(-150, 150)), A.x1 + 40, A.x2 - 40);
                        const ty = clamp(p.y + (i === 0 ? 0 : rand(-110, 110)), A.y1 + 40, A.y2 - 40);
                        this.mines.push({ x: this.x, y: this.y - 20, sx: this.x, sy: this.y - 20, tx, ty, fly: 0, fuse: 1.3 });
                    }
                    Sound.play('rang');
                    this.state = 'walk'; this.timer = 1.4 * this.pace;
                }
                break;
            case 'tackleWarn':
                if (this.timer > 0.3) this.dashA = a;
                this.facing = this.dashA;
                if (this.timer <= 0) { this.state = 'tackle'; this.timer = 0.5; Sound.play('swing'); }
                break;
            case 'tackle':
                this.vx = Math.cos(this.dashA) * (480 + this.phase * 40); this.vy = Math.sin(this.dashA) * (480 + this.phase * 40);
                this.walkT += dt * 2;
                if (this.phase >= 2 && (this.trail.length === 0 || dist(this, this.trail[this.trail.length - 1]) > 26)) {
                    this.trail.push({ x: this.x, y: this.y + 8, life: 3, age: 0 });     // stun-baton sparks left behind!
                }
                if (this.timer <= 0) {
                    this.state = 'tired'; this.timer = 1.6;
                    FloatText.add(this.x, this.y - 56, pick(['huff... puff...', 'I\'m too old for this...', '*wheeze*']), '#cfe8ff', 15);
                }
                break;
            case 'jumpUp':                         // JET BOOTS: blasting off!
                this.lift = -Math.min(1, (0.6 - this.timer) / 0.6) * 260;
                this.jetFx(dt);
                if (this.timer <= 0) { this.state = 'air'; this.timer = 1.4; this.target = { x: p.x, y: p.y }; }
                break;
            case 'air': {                          // the red circle chases you... then stops
                const T = this.target;
                if (this.timer > 0.45) {
                    const k = Math.min(1, dt * 3.5);
                    T.x += (p.x - T.x) * k; T.y += (p.y - T.y) * k;
                }
                this.x = T.x; this.y = T.y;
                this.lift = -260;
                if (this.timer <= 0) { this.state = 'slam'; this.timer = 0.18; }
                break;
            }
            case 'slam':
                this.lift = -260 * Math.max(0, this.timer / 0.18);
                if (this.timer <= 0) {
                    this.lift = 0;
                    Sound.play('thud'); game.shake = 14; dust(this.x, this.y + 10, 20);
                    for (let i = 0; i < 28; i++) {
                        const aa = (i / 28) * Math.PI * 2;
                        Particles.add({ x: this.x, y: this.y, vx: Math.cos(aa) * 420, vy: Math.sin(aa) * 420, life: 0.35, size: 4, color: '#7fd3ff', drag: 3, glow: true });
                    }
                    if (dist(this, p) < 110) p.hurt(1, this.x, this.y, game);
                    this.target = null;
                    this.state = 'tired'; this.timer = 1.5;
                    FloatText.add(this.x, this.y - 56, 'Oof! My knees!', '#cfe8ff', 15);
                }
                break;
            case 'tired':                          // out of breath - your chance!
                if (this.timer <= 0) { this.state = 'walk'; this.timer = 0.8 * this.pace; }
                break;
        }
        this.moving = Math.hypot(this.vx, this.vy) > 5;
        if (this.moving) this.walkT += dt;
        if (this.state === 'air' || this.state === 'slam') { this.t += dt; this.flash -= dt; return; }
        this.physics(dt, game);
    }

    jetFx() {
        for (let i = 0; i < 2; i++) flame(this.x + rand(-6, 6), this.y + this.lift + 8, Math.PI / 2, 160, 0.6);
    }

    // zap mines and the electric trail
    updateGadgets(dt, game) {
        const p = game.player;
        for (const m of this.mines) {
            if (m.fly < 1) {                      // flying through the air to where it lands
                m.fly = Math.min(1, m.fly + dt * 2.2);
                m.x = m.sx + (m.tx - m.sx) * m.fly; m.y = m.sy + (m.ty - m.sy) * m.fly - Math.sin(m.fly * Math.PI) * 60;
                if (m.fly >= 1) Sound.play('beep');
                continue;
            }
            m.fuse -= dt;
            if (m.fuse <= 0) {
                m.done = true;
                Sound.play('zapfloor');
                for (let i = 0; i < 14; i++) {
                    const aa = rand(0, Math.PI * 2), s = rand(100, 260);
                    Particles.add({ x: m.x, y: m.y, vx: Math.cos(aa) * s, vy: Math.sin(aa) * s, life: 0.3, size: 3, color: pick(['#9be7ff', '#ffffff', '#ffe066']), drag: 3, glow: true });
                }
                if (dist(m, p) < 60) p.hurt(1, m.x, m.y, game);
            }
        }
        this.mines = this.mines.filter((m) => !m.done);
        for (const s of this.trail) {
            s.age += dt;
            if (s.age > 0.25 && dist(s, p) < 22 + p.r * 0.5) p.hurt(1, s.x, s.y, game);
        }
        this.trail = this.trail.filter((s) => s.age < s.life);
    }

    clearGadgets() { this.mines = []; this.trail = []; this.target = null; this.lift = 0; }

    // things on the floor (drawn under everybody)
    drawGround(ctx, time) {
        for (const s of this.trail) {
            const fade = Math.min(1, (s.life - s.age) * 2);
            ctx.globalCompositeOperation = 'lighter';
            circle(ctx, s.x, s.y, 16, `rgba(127,211,255,${0.25 * fade})`);
            ctx.strokeStyle = `rgba(255,255,255,${0.8 * fade})`; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(s.x - 12, s.y + rand(-6, 6));
            for (let i = 1; i <= 3; i++) ctx.lineTo(s.x - 12 + i * 8, s.y + rand(-8, 8));
            ctx.stroke();
            ctx.globalCompositeOperation = 'source-over';
        }
        for (const m of this.mines) {
            if (m.fly < 1) continue;
            ctx.fillStyle = `rgba(255,50,40,${0.15 + Math.sin(time * 25) * 0.08})`;
            ctx.beginPath(); ctx.arc(m.x, m.y, 60, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(255,50,40,0.7)'; ctx.lineWidth = 3; ctx.stroke();
        }
        if (this.target && (this.state === 'air' || this.state === 'slam')) {
            const T = this.target;
            ctx.fillStyle = `rgba(255,50,40,${0.2 + Math.sin(time * 25) * 0.1})`;
            ctx.beginPath(); ctx.arc(T.x, T.y, 110, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(255,50,40,0.8)'; ctx.lineWidth = 3; ctx.stroke();
            ellipse(ctx, T.x, T.y + 14, 18, 6, 'rgba(0,0,0,0.5)');
        }
    }

    chooseMove(game) {
        const list = CHIEF_MOVES[this.phase];
        const m = list[this.moves++ % list.length];
        if (m === 'shout') { this.state = 'shoutWarn'; this.timer = 0.8 * this.pace + 0.1; }
        else if (m === 'tackle') { this.state = 'tackleWarn'; this.timer = 0.9 * this.pace + 0.1; }
        else if (m === 'mines') { this.state = 'minesWarn'; this.timer = 0.6; Sound.play('charge'); }
        else if (m === 'jump') { this.state = 'jumpUp'; this.timer = 0.6; Sound.play('powerup'); }
    }

    draw(ctx, time) {
        // the mines flying through the air
        for (const m of this.mines) {
            ellipse(ctx, m.x, m.y, 9, 5, '#3a404c');
            circle(ctx, m.x, m.y - 1, 3, m.fly < 1 || Math.sin(time * 30) > 0 ? '#ff4040' : '#ffe066');
        }
        if (this.state === 'tackleWarn') {
            ctx.strokeStyle = `rgba(255,60,60,${0.5 + Math.sin(time * 30) * 0.3})`;
            ctx.lineWidth = 4; ctx.setLineDash([12, 8]);
            ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(this.x + Math.cos(this.dashA) * 280, this.y + Math.sin(this.dashA) * 280); ctx.stroke();
            ctx.setLineDash([]);
        }
        if (this.lift > -200) ellipse(ctx, this.x, this.y + 16, 18, 6, 'rgba(0,0,0,0.4)');
        ctx.save();
        ctx.translate(this.x, this.y + this.lift);
        ctx.scale(1.3, 1.3);
        drawPerson(ctx, 0, 0, this.look, { facing: this.sitting ? Math.PI / 2 : this.facing, moving: this.moving, walkT: this.walkT, noShadow: true, lift: this.sitting ? 5 : 0 });
        // tech gear: a glowing stun baton, and jet boots in phase 3
        if (this.phase >= 3 || this.lift < 0) {
            rrect(ctx, -9, 9, 7, 6, 2, '#7d8597'); rrect(ctx, 2, 9, 7, 6, 2, '#7d8597');
        }
        ctx.restore();
        if (this.lift < 0) this.jetFx();
        const bx = this.x - Math.cos(this.facing) * 4 + 14, by = this.y - 6 + this.lift;
        ctx.strokeStyle = '#2b2f38'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + 4, by + 16); ctx.stroke();
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, bx + 4, by + 16, this.state === 'tackle' ? 9 : 5, `rgba(127,211,255,${0.5 + Math.sin(time * 20) * 0.3})`);
        ctx.globalCompositeOperation = 'source-over';
        if (this.state === 'shoutWarn') {                  // the MEGAPHONE
            ctx.save();
            ctx.translate(this.x + Math.cos(this.facing) * 16, this.y - 14 + Math.sin(this.facing) * 8);
            ctx.rotate(this.facing);
            ctx.fillStyle = '#ffd23f';
            ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(18, -10); ctx.lineTo(18, 10); ctx.lineTo(0, 4); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#f2efe6'; ctx.fillRect(17, -10, 3, 20);
            ctx.restore();
        }
        if (['shoutWarn', 'minesWarn', 'launch'].includes(this.state)) outlinedText(ctx, '!', this.x, this.y - 58, 24, '#ff5e3a');
        if (this.state === 'tired' || this.sitting || this.beaten) drawDizzyStars(ctx, this.x, this.y - 52, time, '#cfe8ff');
        if (this.flash > 0) { ctx.globalAlpha = 0.6; ellipse(ctx, this.x, this.y - 14 + this.lift, 20, 30, '#ffffff'); ctx.globalAlpha = 1; }
    }
}

// ------------------------------------------------------------
// MEGA-COP 9000 makes a surprise appearance! It crashes through
// the wall, saves you... and then stomps off into the distance.
// (It's not an enemy and not a party member. Just a good friend.)
class MegaCopCameo {
    constructor(x, y, targetY) {
        this.x = x; this.y = y;
        this.r = 58;
        this.targetY = targetY;
        this.state = 'enter';
        this.scale = 1; this.alpha = 1;
        this.step = 0; this.t = 0; this.stepT = 0;
        this.noTalk = true;
        this.done = false;
    }
    update(dt, game) {
        this.t += dt;
        this.stepT -= dt;
        const stomp = (vol) => {
            if (this.stepT > 0) return;
            this.stepT = 0.5;
            Sound.play('thud');
            game.shake = Math.max(game.shake, vol);
        };
        if (this.state === 'enter') {
            this.y += 150 * dt;
            this.step = Math.sin(this.t * 6);
            stomp(6);
            if (this.y >= this.targetY) { this.y = this.targetY; this.state = 'stand'; this.step = 0; }
        } else if (this.state === 'leave') {
            this.y -= 110 * dt;
            this.step = Math.sin(this.t * 6);
            this.scale = Math.max(0.35, this.scale - 0.2 * dt);       // getting smaller... far away...
            stomp(4 * this.scale);
            if (this.y < 40) this.alpha -= dt * 0.8;
            if (this.alpha <= 0) this.done = true;
        }
    }
    draw(ctx, time) {
        if (this.done) return;
        ctx.save();
        ctx.globalAlpha = Math.max(0, this.alpha);
        drawRobot(ctx, this.x, this.y + 50 * this.scale, this.scale, { evil: false, step: this.step }, time);
        ctx.restore();
    }
}
