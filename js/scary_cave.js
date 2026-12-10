// ============================================================
//  SCARY_CAVE.JS - THE SHIVERING DARK, the second cave in the
//  Secret Tunnels. It's DARK in here. Like, REALLY dark.
//  (Spooky, not gross. Everything still goes POOF.)
//
//    #  cave wall       .  floor        c  pale glowing mushrooms
//    w  old cobwebs     k  a ROCK COUSIN (Gerald's family! Steve hides by them)
//    f  a campfire = CHECKPOINT (Sparky lights it)
//    B  a big fire bowl ("brazier") in the boss cave
//    K  an ANCIENT CARVING on the wall (walk up + ENTER)
//    D  the door to the boss cave     P  where YOU start
//    !  where something jumps out at Dana...
//
//    G  GRINCHOP, the Goofy Evil (optional mini-boss in the west side cave. Drawn by Raf!)
//  Creatures:  C Clawbie (shambly zombie-demon with CLAWS)
//              L Lurker (hides in the dark, then... BOO!)
//              z Zipwing    p Pip the cave explorer (a friend)
//              F THE LIGHT EATER (the boss)
// ============================================================

const SCARY_1 = [
    '############################################',
    '########............F...............########',
    '########.B........................B.########',
    '########..........................k.########',
    '########....w..............w........########',
    '########............................########',
    '########.....h................h.....########',
    '########............................########',
    '########.B........................B.########',
    '########c..........................c########',
    '####################DD######################',
    '####################..######################',
    '#c.........c#c................c.....########',
    '#...........#.....f.....p...........########',
    '#...........#.k.............C.......##....##',
    '#...........#.........h.............##.K..##',
    '#c........hc#c....C.........k.....c.##....##',
    '########..######........###############.####',
    '####..w......L.......C.......L.......w..####',
    '####...............................z....####',
    '####..C.......k........L.........C......####',
    '####c............h...........w.........c####',
    '#####################......#################',
    '#####################..L...#################',
    '#.....w.........c..............w..........##',
    '#.P.......!.......C......k..........L.....##',
    '#c...........z..........C..........h.....c##',
    '############################################',
];

const ROCK_COUSINS = ['Cousin Pebbles', 'Aunt Boulderina', 'Uncle Cobble', 'Grandpa Slate', 'Little Gravel', 'Cousin Rocco'];
const BRAZIER_LIGHT = 230;      // how far a lit fire bowl's light reaches

const SCARY_THEME = {
    tileChars: '#.cwkfBKD',
    solid: '#kfBK',
    floor: '.',

    drawTile(ctx, L, t, tx, ty, px, py, time, gateHint) {
        const v = tileHash(tx, ty);
        if (t === '#') { this.drawWall(ctx, L, tx, ty, px, py, v, time); return; }
        if (t === 'K') { this.drawWall(ctx, L, tx, ty, px, py, v, time); this.drawCarving(ctx, px, py, time); return; }
        ctx.fillStyle = ['#1e1b26', '#1c1923', '#211d29', '#1d1a24'][v % 4];
        ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.fillRect(px, py, TILE, 2); ctx.fillRect(px, py, 2, TILE);
        if (v % 5 === 0) circle(ctx, px + (v % 30) + 8, py + ((v >> 3) % 30) + 8, 3, 'rgba(150,130,190,0.12)');
        if (L.tile(tx, ty - 1) === '#') { ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(px, py, TILE, 10); }
        if (t === 'c') this.drawMushrooms(ctx, px, py, time, v);
        if (t === 'w') this.drawWeb(ctx, px, py, v);
        if (t === 'k') this.drawRockCousin(ctx, px, py, time, v);
        if (t === 'f') this.drawCampfire(ctx, px, py, time, L.lit && L.lit.has(tx + ',' + ty));
        if (t === 'B') this.drawBrazier(ctx, px, py, time, L.lit && L.lit.has(tx + ',' + ty));
        if (t === 'D') DUNGEON_THEME.drawDoor(ctx, L, px, py, time, gateHint);
    },

    drawWall(ctx, L, tx, ty, px, py, v, time) {
        ctx.fillStyle = '#0b0a0f';
        ctx.fillRect(px, py, TILE, TILE);
        if (L.tile(tx, ty + 1) === '#' || L.tile(tx, ty + 1) === 'K') return;
        const fy = py + TILE * 0.45;
        ctx.fillStyle = '#25202d'; ctx.fillRect(px, fy, TILE, TILE * 0.55);
        ctx.fillStyle = '#332c3d'; ctx.fillRect(px, fy, TILE, 4);
        // roots hanging down
        ctx.strokeStyle = '#3a2f2a'; ctx.lineWidth = 2;
        if (v % 3 === 0) { ctx.beginPath(); ctx.moveTo(px + 10 + v % 20, fy); ctx.lineTo(px + 14 + v % 20, fy + 18); ctx.stroke(); }
        // ...and sometimes a pair of little EYES blinking in a crack. Spooky! (They're harmless.)
        if (v % 11 === 0) {
            const blink = Math.sin(time * 0.9 + v) > 0.92;
            if (!blink) {
                ctx.globalCompositeOperation = 'lighter';
                circle(ctx, px + 18, fy + 12, 2.2, 'rgba(255,230,120,0.8)');
                circle(ctx, px + 28, fy + 12, 2.2, 'rgba(255,230,120,0.8)');
                ctx.globalCompositeOperation = 'source-over';
            }
        }
    },

    drawMushrooms(ctx, px, py, time, v) {
        const glow = 0.7 + Math.sin(time * 1.5 + v) * 0.3;
        for (const [ox, oy, s] of [[-10, 6, 7], [4, 0, 10], [14, 8, 6]]) {
            ctx.fillStyle = '#c8d0e8'; ctx.fillRect(px + 24 + ox - 2, py + 24 + oy, 4, s);
            ctx.fillStyle = `rgba(150,190,255,${0.6 + glow * 0.4})`;
            ctx.beginPath(); ctx.arc(px + 24 + ox, py + 24 + oy, s, Math.PI, 0); ctx.fill();
        }
    },

    drawWeb(ctx, px, py, v) {
        ctx.strokeStyle = 'rgba(220,220,240,0.35)'; ctx.lineWidth = 1;
        const cx = px + (v % 2 ? 6 : 42), cy = py + 6;
        for (let i = 0; i < 5; i++) {
            const a = (v % 2 ? 0 : Math.PI / 2) + i * (Math.PI / 2 / 4);
            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34); ctx.stroke();
        }
        for (const r of [12, 22, 32]) {
            ctx.beginPath(); ctx.arc(cx, cy, r, v % 2 ? 0 : Math.PI / 2, (v % 2 ? 0 : Math.PI / 2) + Math.PI / 2); ctx.stroke();
        }
    },

    // Gerald's relatives. Each one is a little different. (They're rocks.)
    drawRockCousin(ctx, px, py, time, v) {
        ellipse(ctx, px + 24, py + 38, 20, 6, 'rgba(0,0,0,0.35)');
        ellipse(ctx, px + 24, py + 26, 20, 16, '#6a6870');
        ellipse(ctx, px + 20, py + 20, 10, 6, '#7f7d86');
        circle(ctx, px + 18, py + 26, 2, '#1b1b1b'); circle(ctx, px + 30, py + 26, 2, '#1b1b1b');
        ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(px + 24, py + 30, 4, 0.2, Math.PI - 0.2); ctx.stroke();
        const kind = v % 4;
        if (kind === 0) { ctx.fillStyle = '#ff6fd8'; ctx.beginPath(); ctx.moveTo(px + 24, py + 12); ctx.lineTo(px + 16, py + 7); ctx.lineTo(px + 16, py + 17); ctx.fill(); ctx.beginPath(); ctx.moveTo(px + 24, py + 12); ctx.lineTo(px + 32, py + 7); ctx.lineTo(px + 32, py + 17); ctx.fill(); }  // a bow
        if (kind === 1) { ctx.fillStyle = '#d8d8d8'; ctx.fillRect(px + 17, py + 29, 14, 3); }                       // a mustache
        if (kind === 2) { ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(px + 18, py + 26, 4, 0, 7); ctx.arc(px + 30, py + 26, 4, 0, 7); ctx.stroke(); }  // glasses
        if (kind === 3) { rrect(ctx, px + 16, py + 6, 16, 6, 2, '#3a3a5a'); ctx.fillStyle = '#3a3a5a'; ctx.fillRect(px + 13, py + 11, 22, 3); }  // a little hat
    },

    drawCampfire(ctx, px, py, time, lit) {
        ctx.fillStyle = '#5a3a20';
        ctx.save(); ctx.translate(px + 24, py + 32);
        ctx.rotate(0.4); ctx.fillRect(-16, -3, 32, 6); ctx.rotate(-0.8); ctx.fillRect(-16, -3, 32, 6);
        ctx.restore();
        for (let i = 0; i < 6; i++) circle(ctx, px + 24 + Math.cos(i) * 18, py + 34 + Math.sin(i) * 7, 4, '#4a4650');
        if (lit) {
            ctx.globalCompositeOperation = 'lighter';
            for (let i = 0; i < 3; i++) {
                const h = 16 + Math.sin(time * 9 + i * 2) * 5;
                ellipse(ctx, px + 18 + i * 6, py + 28 - h / 2, 6, h / 2 + 4, i === 1 ? '#ffe066' : '#ff8a2a');
            }
            ctx.globalCompositeOperation = 'source-over';
        } else if (Math.sin(time * 3) > 0) {
            circle(ctx, px + 24, py + 30, 2, 'rgba(255,140,60,0.6)');   // one little ember
        }
    },

    drawBrazier(ctx, px, py, time, lit) {
        ellipse(ctx, px + 24, py + 42, 16, 5, 'rgba(0,0,0,0.4)');
        ctx.fillStyle = '#4a4650'; ctx.fillRect(px + 20, py + 22, 8, 20);
        ellipse(ctx, px + 24, py + 20, 20, 9, '#5d5866');
        ellipse(ctx, px + 24, py + 18, 16, 6, '#1a171f');
        if (lit) {
            ctx.globalCompositeOperation = 'lighter';
            for (let i = 0; i < 4; i++) {
                const h = 22 + Math.sin(time * 10 + i * 1.7) * 7;
                ellipse(ctx, px + 15 + i * 6, py + 16 - h / 2, 6, h / 2 + 4, i % 2 ? '#ffe066' : '#ff7b2e');
            }
            ctx.globalCompositeOperation = 'source-over';
        }
    },

    // an ANCIENT CARVING: a fire-breathing dog... next to a kid with a sword. Facing a fire with a FACE.
    drawCarving(ctx, px, py, time) {
        const glow = 0.25 + Math.sin(time * 2) * 0.12;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, px + 24, py + 32, 26, `rgba(255,200,120,${glow * 0.4})`);
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = `rgba(255,210,150,${0.5 + glow})`; ctx.lineWidth = 1.5;
        const y = py + 28;
        ctx.beginPath(); ctx.ellipse(px + 14, y + 6, 7, 4, 0, 0, 7); ctx.stroke();       // dog
        ctx.beginPath(); ctx.arc(px + 20, y + 2, 3, 0, 7); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(px + 23, y + 2); ctx.lineTo(px + 30, y); ctx.moveTo(px + 23, y + 3); ctx.lineTo(px + 30, y + 5); ctx.stroke();  // fire
        ctx.beginPath(); ctx.arc(px + 36, y - 2, 2.5, 0, 7); ctx.moveTo(px + 36, y); ctx.lineTo(px + 36, y + 10); ctx.stroke();  // a kid
        ctx.beginPath(); ctx.moveTo(px + 38, y + 3); ctx.lineTo(px + 44, y - 4); ctx.stroke();  // with a sword
    },
};

// ------------------------------------------------------------
// HITTING THINGS IN AN AREA: hurts you AND your friends
function hitCircle(game, x, y, r, dmg) {
    const p = game.player;
    if (Math.hypot(p.x - x, p.y - y) < r + p.r * 0.5) p.hurt(dmg, x, y, game);
    for (const f of partyFriends(game)) if (Math.hypot(f.x - x, f.y - y) < r + f.r * 0.5) hurtFriend(f, dmg, x, y, game);
}
function hitArc(game, x, y, r, angle, arc, dmg) {
    const inArc = (w) => {
        const d = Math.hypot(w.x - x, w.y - y);
        if (d > r + w.r) return false;
        return d < 24 || Math.abs(angleDiff(angle, Math.atan2(w.y - y, w.x - x))) < arc / 2 + 0.2;
    };
    if (inArc(game.player)) game.player.hurt(dmg, x, y, game);
    for (const f of partyFriends(game)) if (inArc(f)) hurtFriend(f, dmg, x, y, game);
}
function drawWarnWedge(ctx, x, y, r, angle, arc, time) {
    ctx.fillStyle = `rgba(255,50,40,${0.18 + Math.sin(time * 25) * 0.08})`;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, angle - arc / 2, angle + arc / 2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,50,40,0.7)'; ctx.lineWidth = 2; ctx.stroke();
}
function drawWarnCircle(ctx, x, y, r, time) {
    ctx.fillStyle = `rgba(255,50,40,${0.15 + Math.sin(time * 25) * 0.08})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,50,40,0.7)'; ctx.lineWidth = 2; ctx.stroke();
}

// ------------------------------------------------------------
// CLAWBIE: a shambly zombie-demon thing with BIG claws.
// It's slow... until it raises its claws. Red shape = get out of the way!
const CLAWBIE_SAYS = ['Grrrrr...', 'Snaaacks...', 'Hrrrnnn...', '*shamble shamble*', 'Rrrraaah...'];
class Clawbie extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 16; this.hp = this.maxHp = 4;
        this.coinDrop = [1, 3];
        this.state = 'walk'; this.timer = 0;
        this.clawA = 0; this.clawCD = rand(0.5, 1.5);
        this.sayT = rand(3, 8);
        this.eyes = true;
    }
    update(dt, game) {
        const p = game.player;
        this.noticePlayer(game, 300);
        this.timer -= dt; this.clawCD -= dt; this.sayT -= dt;
        if (this.sayT <= 0 && dist(this, p) < 420) { this.sayT = rand(5, 10); FloatText.add(this.x, this.y - 40, pick(CLAWBIE_SAYS), '#c9b8ff', 13); }
        if (this.state === 'walk') {
            if (this.aggro) {
                const a = angleTo(this, p) + Math.sin(this.t * 2) * 0.3, s = 72;
                this.vx = Math.cos(a) * s; this.vy = Math.sin(a) * s;
                if (dist(this, p) < 90 && this.clawCD <= 0) {
                    this.state = 'windup'; this.timer = 0.6; this.clawA = angleTo(this, p);
                    this.vx = this.vy = 0;
                    Sound.play('grumble');
                }
            } else { this.vx *= 0.9; this.vy *= 0.9; }
        } else if (this.state === 'windup') {
            if (this.timer <= 0) {
                this.state = 'swipe'; this.timer = 0.25;
                Sound.play('claw');
                hitArc(game, this.x, this.y, 74, this.clawA, 1.9, 1);
            }
        } else if (this.state === 'swipe') {
            if (this.timer <= 0) { this.state = 'walk'; this.clawCD = rand(1.4, 2.0); }
        }
        this.physics(dt, game);
    }
    die(game) {
        this.dead = true;
        poof(this.x, this.y, 1, ['#b48cff', '#c9b8d8', '#ffe066']);
        Sound.play('poof');
        game.dropLoot(this);
    }
    drawGround(ctx, time) { if (this.state === 'windup') drawWarnWedge(ctx, this.x, this.y, 74, this.clawA, 1.9, time); }
    draw(ctx, time) {
        if (this.state === 'windup') this.drawGround(ctx, time);
        const sway = Math.sin(this.t * 3) * 3, x = this.x + sway * 0.3, y = this.y;
        const f = Math.cos(this.clawA || 0) < 0 ? -1 : 1;
        ellipse(ctx, x, y + 13, 14, 5, 'rgba(0,0,0,0.35)');
        // raggedy legs + body
        ctx.fillStyle = '#3a3448';
        ctx.fillRect(x - 8, y + 2 + Math.sin(this.t * 4) * 2, 5, 11); ctx.fillRect(x + 3, y + 2 - Math.sin(this.t * 4) * 2, 5, 11);
        ellipse(ctx, x, y - 6, 13, 14, '#5c5470');
        ctx.fillStyle = '#3a3448';                                            // a torn old cloak
        for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(x + i * 5 - 3, y); ctx.lineTo(x + i * 5 + 3, y); ctx.lineTo(x + i * 5, y + 8 + (i % 2) * 3); ctx.fill(); }
        // hunched head with little horns
        circle(ctx, x + f * 4, y - 22, 10, '#7a7090');
        ctx.fillStyle = '#d8d0c0';
        ctx.beginPath(); ctx.moveTo(x + f * 4 - 7, y - 29); ctx.lineTo(x + f * 4 - 10, y - 38); ctx.lineTo(x + f * 4 - 3, y - 31); ctx.fill();
        ctx.beginPath(); ctx.moveTo(x + f * 4 + 7, y - 29); ctx.lineTo(x + f * 4 + 10, y - 38); ctx.lineTo(x + f * 4 + 3, y - 31); ctx.fill();
        this.drawEyesAt(ctx, x + f * 4, y - 23);
        ctx.strokeStyle = '#2a2436'; ctx.lineWidth = 1.5;                     // a wobbly frown
        ctx.beginPath(); ctx.moveTo(x + f * 4 - 4, y - 16); ctx.lineTo(x + f * 4 - 1, y - 18); ctx.lineTo(x + f * 4 + 2, y - 16); ctx.lineTo(x + f * 4 + 5, y - 18); ctx.stroke();
        // the CLAWS
        const up = this.state === 'windup' ? -14 : this.state === 'swipe' ? 6 : 0;
        for (const side of [-1, 1]) {
            const hx = x + side * 15, hy = y - 4 + up;
            circle(ctx, hx, hy, 5, '#7a7090');
            ctx.strokeStyle = '#e8e2f2'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
            for (let i = -1; i <= 1; i++) {
                ctx.beginPath(); ctx.moveTo(hx + i * 3, hy + 3); ctx.quadraticCurveTo(hx + i * 4 + side * 4, hy + 9, hx + i * 2 + side * 7, hy + 13); ctx.stroke();
            }
        }
        if (this.state === 'swipe') {
            ctx.strokeStyle = 'rgba(232,226,242,0.6)'; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.arc(this.x, this.y, 60, this.clawA - 0.9, this.clawA + 0.9); ctx.stroke();
        }
        this.drawFlash(ctx, 14, 20);
    }
    drawEyesAt(ctx, x, y) {
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, x - 4, y, 2.6, '#ffe066'); circle(ctx, x + 4, y, 2.6, '#ffe066');
        ctx.globalCompositeOperation = 'source-over';
    }
    // glowing eyes show up even in the dark
    drawEyes(ctx) { this.drawEyesAt(ctx, this.x + 4 * (Math.cos(this.clawA || 0) < 0 ? -1 : 1), this.y - 23); }
}

// ------------------------------------------------------------
// LURKER: a little shadow imp. It hides in the dark (all you see
// is its eyes)... then when you get close... BOO!
class Lurker extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 13; this.hp = this.maxHp = 2;
        this.coinDrop = [1, 2];
        this.state = 'hide'; this.timer = 0;
        this.zig = rand(0, 6);
        this.eyes = true;
    }
    canBeHit() { return !this.dead && this.state !== 'hide'; }
    canTouch() { return !this.dead && this.state === 'chase'; }
    pop(game) {
        this.state = 'boo'; this.timer = 0.5; this.aggro = true;
        Sound.play('boo');
        game.shake = Math.max(game.shake, 6);
        FloatText.add(this.x, this.y - 44, 'BOO!', '#ffffff', 26);
    }
    update(dt, game) {
        const p = game.player;
        this.timer -= dt;
        if (this.state === 'hide') {
            if (dist(this, p) < 115 || this.hp < this.maxHp) this.pop(game);
            this.t += dt;
            return;
        }
        if (this.state === 'boo') { if (this.timer <= 0) this.state = 'chase'; this.physics(dt, game); return; }
        this.zig += dt * 6;
        const tg = this.target && !this.target.down ? this.target : p;
        const a = angleTo(this, tg) + Math.sin(this.zig) * 0.7;
        this.vx = Math.cos(a) * 185; this.vy = Math.sin(a) * 185;
        this.physics(dt, game);
    }
    die(game) { this.dead = true; poof(this.x, this.y, 0.8, ['#b48cff', '#ffffff', '#7a6aff']); Sound.play('poof'); game.dropLoot(this); }
    draw(ctx, time) {
        if (this.state === 'hide') return;          // you can't see it... only its eyes (see drawEyes)
        const pop = this.state === 'boo' ? 1 + Math.sin((0.5 - this.timer) / 0.5 * Math.PI) * 0.4 : 1;
        const y = this.y - 4;
        ellipse(ctx, this.x, this.y + 10, 11, 4, 'rgba(0,0,0,0.35)');
        ctx.save(); ctx.translate(this.x, y); ctx.scale(pop, pop);
        // a wobbly shadow blob
        ctx.fillStyle = '#1a1028';
        ctx.beginPath();
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2, rr = 14 + Math.sin(a * 3 + this.t * 8) * 2;
            const px = Math.cos(a) * rr, py = Math.sin(a) * rr * (a > 0 && a < Math.PI ? 1.15 : 1);
            i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
        ctx.fill();
        circle(ctx, -5, -3, 5, '#ffffff'); circle(ctx, 5, -3, 5, '#ffffff');
        circle(ctx, -5, -2, 2, '#1a1028'); circle(ctx, 5, -2, 2, '#1a1028');
        ctx.fillStyle = '#ffffff';                                         // a big pointy grin
        ctx.beginPath(); ctx.moveTo(-7, 5); ctx.lineTo(7, 5); ctx.lineTo(0, 10); ctx.fill();
        ctx.strokeStyle = '#d8d0ff'; ctx.lineWidth = 2;                    // tiny claws
        for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 13, 4); ctx.lineTo(s * 18, 9); ctx.moveTo(s * 13, 6); ctx.lineTo(s * 16, 12); ctx.stroke(); }
        ctx.restore();
        this.drawFlash(ctx, 13, 13);
    }
    drawEyes(ctx, time) {
        if (this.state !== 'hide') return;
        if (Math.sin(time * 1.3 + this.zig * 5) > 0.9) return;   // blink
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, this.x - 5, this.y - 6, 2.5, 'rgba(255,255,255,0.75)');
        circle(ctx, this.x + 5, this.y - 6, 2.5, 'rgba(255,255,255,0.75)');
        ctx.globalCompositeOperation = 'source-over';
    }
}

// ------------------------------------------------------------
// THE LIGHT EATER - a giant shadow that lives in the dark.
//  It's just a SHADOW... you can't hurt it in the dark!
//  Stand by a lit FIRE BOWL (Sparky lights them) so it comes into
//  the LIGHT. Then BONK it!
//   CLAWS      - red shape on the ground, get out of it
//   DASH       - red line, step aside
//   SNUFF      - it flies over and BLOWS OUT a fire bowl
//                (but while it's blowing, it's in the light... hit it!)
//   CLAWBIES   - it calls its little friends
//   LIGHTS OUT - it blows out EVERY fire bowl at once!
const EATER_MOVES = {
    1: ['dash', 'snuff', 'dash', 'snuff'],
    2: ['snuff', 'dash', 'summon', 'snuff', 'dash'],
    3: ['dash', 'snuff', 'summon', 'dash', 'snuff', 'dash', 'lightsOut'],
};
class LightEater extends Monster {
    constructor(x, y, arena) {
        super(x, y);
        this.r = 46;
        this.hp = this.maxHp = SETTINGS.lightEaterHealth;
        this.isBoss = true;
        this.countsForGate = false;
        this.knockResist = 0;
        this.touchDamage = 0;
        this.coinDrop = [20, 20];
        this.arena = arena;
        this.state = 'sleep'; this.timer = 0;
        this.phase = 1; this.moves = 0;
        this.lit = false;
        this.clawCD = 1; this.clawA = 0;
        this.dashA = 0; this.dashHit = null;
        this.target = null;
        this.clangT = 0;
        this.eyes = true;
        this.gone = false;
    }
    canBeHit() { return !this.dead && !['sleep', 'shrink'].includes(this.state); }
    canTouch() { return false; }
    wake() { this.state = 'drift'; this.timer = 2; Sound.play('moan'); }
    get pace() { return [1, 1, 0.85, 0.72][this.phase]; }

    checkLit(game) {
        const d = game.dog;
        this.lit = game.braziers.some((b) => b.lit && dist(b, this) < BRAZIER_LIGHT)
            || (d && !d.down && !d.away && d.breathTime > 0 && d.big && dist(d, this) < 280);
    }

    takeHit(dmg, angle, knock, game) {
        if (!this.canBeHit()) return;
        if (!this.lit && dmg < SETTINGS.specialDamage) {
            sparkleBurst(this.x, this.y, '#7a6aff', 3);
            if (this.clangT <= 0) {
                this.clangT = 2.5;
                Sound.play('whoosh');
                FloatText.add(this.x, this.y - 70, 'It\'s just a SHADOW! Get it into the LIGHT!', '#c9b8ff', 15);
            }
            return;
        }
        this.hp = Math.max(0, this.hp - dmg);
        this.flash = 0.12;
        if (this.hp <= 0) {
            this.state = 'shrink'; this.timer = 2.6;
            Sound.play('shriek');
            game.shake = 14;
        }
    }

    update(dt, game) {
        const p = game.player, A = this.arena;
        this.t += dt; this.flash -= dt; this.clangT -= dt; this.timer -= dt; this.clawCD -= dt;
        this.checkLit(game);

        const want = this.hp > this.maxHp * 0.66 ? 1 : this.hp > this.maxHp * 0.33 ? 2 : 3;
        if (want > this.phase && this.state === 'drift') {
            this.phase = want;
            game.shake = 10;
            Sound.play('moan');
            FloatText.add(this.x, this.y - 80, want === 2 ? 'THE DARK... IS HUNGRY...' : 'LIGHTS... OUT!', '#c9b8ff', 22);
            if (want === 3) { this.state = 'lightsOut'; this.timer = 1.2; }
        }
        const stayIn = () => {
            this.x = clamp(this.x, A.x1 + 60, A.x2 - 60);
            this.y = clamp(this.y, A.y1 + 50, A.y2 - 40);
        };

        switch (this.state) {
            case 'sleep': break;
            case 'drift': {
                const a = angleTo(this, p), s = 60 + this.phase * 18;
                if (dist(this, p) > 70) { this.x += Math.cos(a) * s * dt; this.y += Math.sin(a) * s * dt; }
                stayIn();
                if (dist(this, p) < 150 && this.clawCD <= 0) {
                    this.state = 'clawWarn'; this.timer = 0.7 * this.pace + 0.1; this.clawA = a;
                    Sound.play('grumble');
                } else if (this.timer <= 0) this.chooseMove(game);
                break;
            }
            case 'clawWarn':
                if (this.timer > 0.3) this.clawA += clamp(angleDiff(this.clawA, angleTo(this, p)), -2 * dt, 2 * dt);
                if (this.timer <= 0) {
                    this.state = 'claw'; this.timer = 0.25;
                    Sound.play('claw');
                    hitArc(game, this.x, this.y, 150, this.clawA, 1.6, 1);
                }
                break;
            case 'claw':
                if (this.timer <= 0) { this.state = 'drift'; this.timer = 1.2 * this.pace; this.clawCD = 1.8 * this.pace; }
                break;
            case 'dashWarn':
                if (this.timer > 0.35) this.dashA = angleTo(this, p);
                if (this.timer <= 0) { this.state = 'dash'; this.timer = 0.5; this.dashHit = new Set(); Sound.play('whoosh'); }
                break;
            case 'dash': {
                this.x += Math.cos(this.dashA) * 820 * dt; this.y += Math.sin(this.dashA) * 820 * dt;
                stayIn();
                for (const w of [p, ...partyFriends(game)]) {
                    if (this.dashHit.has(w) || dist(w, this) > this.r + w.r) continue;
                    this.dashHit.add(w);
                    if (w === p) p.hurt(1, this.x, this.y, game); else hurtFriend(w, 1, this.x, this.y, game);
                }
                if (this.timer <= 0) { this.state = 'drift'; this.timer = 1.4 * this.pace; }
                break;
            }
            case 'snuffGo': {
                const b = this.target;
                if (!b || !b.lit) { this.state = 'drift'; this.timer = 0.6; break; }
                const a = angleTo(this, b);
                this.x += Math.cos(a) * 280 * dt; this.y += Math.sin(a) * 280 * dt;
                stayIn();
                if (dist(this, b) < 95) { this.state = 'snuff'; this.timer = 1.1 * this.pace + 0.2; Sound.play('moan'); }
                break;
            }
            case 'snuff': {
                const b = this.target;
                if (Math.random() < dt * 20) Particles.add({ x: this.x, y: this.y - 10, vx: (b.x - this.x) * 2, vy: (b.y - this.y) * 2, life: 0.4, size: 5, color: '#3a2a55', drag: 2 });
                if (this.timer <= 0) {
                    if (b.lit) {
                        game.area.setBrazier(game, b, false);
                        FloatText.add(b.x, b.y - 50, 'WHOOOOSH!', '#c9b8ff', 18);
                        Sound.play('whoosh');
                    }
                    this.state = 'drift'; this.timer = 1.6 * this.pace;
                }
                break;
            }
            case 'summon':
                if (this.timer <= 0) {
                    const spots = [[A.x1 + 80, A.y2 - 60], [A.x2 - 80, A.y2 - 60], [A.x1 + 80, A.y1 + 80], [A.x2 - 80, A.y1 + 80]]
                        .sort((a, b) => Math.hypot(b[0] - p.x, b[1] - p.y) - Math.hypot(a[0] - p.x, a[1] - p.y));
                    for (const [x, y] of spots.slice(0, 2)) {
                        const c = new Clawbie(x, y); c.aggro = true; c.countsForGate = false; c.coinDrop = [0, 1];
                        game.enemies.push(c);
                        poof(x, y, 0.7, ['#3a2a55', '#7a6aff']);
                    }
                    Sound.play('moan');
                    this.state = 'drift'; this.timer = 1.5;
                }
                break;
            case 'lightsOut':
                if (this.timer <= 0) {
                    let any = false;
                    for (const b of game.braziers) if (b.lit) { game.area.setBrazier(game, b, false); any = true; }
                    if (any) {
                        Sound.play('whoosh'); game.shake = 12;
                        game.showBanner('LIGHTS OUT!', `Quick! Get ${SETTINGS.dogName} to light the fire bowls again!`, 2.5);
                    }
                    this.state = 'drift'; this.timer = 2.2;
                }
                break;
            case 'shrink':
                if (Math.random() < dt * 10) poof(this.x + rand(-40, 40), this.y + rand(-40, 30), 0.5, ['#3a2a55', '#7a6aff', '#ffe066']);
                if (this.timer <= 0 && !this.gone) { this.gone = true; poof(this.x, this.y, 1.4, ['#ffffff', '#ffe066', '#b48cff']); Sound.play('poof'); }
                break;
        }
    }

    chooseMove(game) {
        const list = EATER_MOVES[this.phase];
        let m = list[this.moves++ % list.length];
        const lit = game.braziers.filter((b) => b.lit);
        if ((m === 'snuff' || m === 'lightsOut') && !lit.length) m = 'dash';
        if (m === 'dash') { this.state = 'dashWarn'; this.timer = 0.95 * this.pace + 0.1; Sound.play('charge'); }
        else if (m === 'snuff') {
            this.target = lit.sort((a, b) => dist(a, this) - dist(b, this))[0];
            this.state = 'snuffGo';
        } else if (m === 'summon') { this.state = 'summon'; this.timer = 0.8; Sound.play('grumble'); }
        else if (m === 'lightsOut') { this.state = 'lightsOut'; this.timer = 1.2; Sound.play('moan'); }
    }

    drawGround(ctx, time) {
        if (this.state === 'clawWarn') drawWarnWedge(ctx, this.x, this.y, 150, this.clawA, 1.6, time);
        if (this.state === 'dashWarn') {
            ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.dashA);
            ctx.fillStyle = `rgba(255,50,40,${0.18 + Math.sin(time * 25) * 0.08})`;
            ctx.fillRect(0, -this.r, 420, this.r * 2);
            ctx.strokeStyle = 'rgba(255,50,40,0.7)'; ctx.lineWidth = 2; ctx.strokeRect(0, -this.r, 420, this.r * 2);
            ctx.restore();
        }
    }

    draw(ctx, time) {
        if (this.gone || this.state === 'sleep') return;
        const s = this.state === 'shrink' ? Math.max(0.1, this.timer / 2.6) : 1;
        ctx.save();
        ctx.translate(this.x, this.y - 30); ctx.scale(s, s);
        ctx.globalAlpha = this.lit ? 1 : 0.4;
        // the shadowy body
        for (const [rr, col] of [[1.15, 'rgba(40,20,70,0.5)'], [1, '#120a1e'], [0.75, '#1e1232']]) {
            ctx.fillStyle = col;
            ctx.beginPath();
            for (let i = 0; i <= 28; i++) {
                const a = (i / 28) * Math.PI * 2;
                const w = 1 + Math.sin(a * 5 + this.t * 4) * 0.07 + (a > 0.3 && a < Math.PI - 0.3 ? Math.sin(a * 9 - this.t * 6) * 0.12 : 0);
                const px = Math.cos(a) * this.r * 1.2 * rr * w, py = Math.sin(a) * this.r * rr * w * (Math.sin(a) > 0 ? 1.35 : 1);
                i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
            }
            ctx.fill();
        }
        // a big pointy grin
        ctx.fillStyle = '#e8e2ff';
        const open = this.state === 'snuff' || this.state === 'lightsOut' ? 10 : 4;
        ctx.beginPath(); ctx.moveTo(-26, 10);
        for (let i = 0; i <= 8; i++) ctx.lineTo(-26 + i * 6.5, 10 + (i % 2 ? open : 0));
        ctx.lineTo(26, 10); ctx.quadraticCurveTo(0, 22 + open, -26, 10); ctx.fill();
        if (this.state === 'snuff' || this.state === 'lightsOut') ellipse(ctx, 0, 18, 10, open, '#05020a');
        // shadow claws
        const up = this.state === 'clawWarn' ? -26 : this.state === 'claw' ? 14 : Math.sin(this.t * 2) * 4;
        for (const side of [-1, 1]) {
            const hx = side * 62, hy = 10 + up;
            ellipse(ctx, hx, hy, 14, 11, '#1e1232');
            ctx.strokeStyle = '#d8d0ff'; ctx.lineWidth = 4; ctx.lineCap = 'round';
            for (let i = -1; i <= 1; i++) {
                ctx.beginPath(); ctx.moveTo(hx + i * 6, hy + 6); ctx.quadraticCurveTo(hx + i * 7 + side * 8, hy + 18, hx + i * 4 + side * 14, hy + 26); ctx.stroke();
            }
        }
        ctx.restore();
        ctx.globalAlpha = 1;
        if (this.flash > 0) { ctx.globalAlpha = 0.4; ellipse(ctx, this.x, this.y - 30, this.r * 1.2 * s, this.r * s, '#ffffff'); ctx.globalAlpha = 1; }
        if (this.lit && this.state !== 'shrink' && Math.sin(time * 8) > 0.4) sparkleBurst(this.x + rand(-40, 40), this.y - 30 + rand(-30, 30), '#ffe066', 1);
        this.drawEyes(ctx, time, true);
    }

    // its eyes glow in the dark (purple... and in the end, orange and purple. Hmm.)
    drawEyes(ctx, time, inDraw) {
        if (this.gone || this.state === 'sleep') return;
        const s = this.state === 'shrink' ? Math.max(0.1, this.timer / 2.6) : 1;
        const col = this.phase >= 3 ? (Math.sin(time * 6) > 0 ? '#ff9f1c' : '#c78cff') : '#e8e2ff';
        ctx.globalCompositeOperation = 'lighter';
        for (const side of [-1, 1]) {
            const ex = this.x + side * 18 * s, ey = this.y - 42 * s - (1 - s) * 30;
            if (!inDraw) circle(ctx, ex, ey, 16 * s, 'rgba(160,120,255,0.18)');
            ellipse(ctx, ex, ey, 10 * s, (this.state === 'clawWarn' ? 4 : 7) * s, col);
        }
        ctx.globalCompositeOperation = 'source-over';
    }
}

// ============================================================
// THE SHIVERING DARK - the rules for this cave
//   1. it's DARK. Sparky's tail flame, the mushrooms and the
//      campfires are the only lights.
//   2. a Lurker jumps out at Dana... and now your friends have
//      HEALTH BARS (they can get knocked out!)
//   3. Steve is TOO SCARED to fight. Press R to pay him for bravery.
//   4. the campfire is a CHECKPOINT
//   5. THE LIGHT EATER
const SCARY_AREA = {
    node: 'scary',
    map: 'tunnels',
    look: 'dark',
    music: 'spooky',
    winStory: 'scaryAfter',
    scaresSteve: true,

    setup(game) {
        const L = game.level = new Level(SCARY_1, SCARY_THEME);
        L.doorLocked = false;
        L.lit = new Set();
        game.bossFight = false; game.bossDefeated = false; game.winTimer = 0;
        game.rockCousins = []; game.braziers = []; game.campfires = []; game.lightSpots = [];
        game.carvingSpot = null; game.trigger = null; game.triggerDone = false;
        game.flickerT = 0; game.flickerCD = rand(10, 16); game.creepyCD = rand(4, 8);
        let ri = 0;
        for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) {
            const t = L.tiles[ty][tx], x = (tx + 0.5) * TILE, y = (ty + 0.5) * TILE;
            if (t === 'k') game.rockCousins.push({ x, y, name: ROCK_COUSINS[ri++ % ROCK_COUSINS.length] });
            if (t === 'B') game.braziers.push({ x, y, tx, ty, lit: false });
            if (t === 'f') game.campfires.push({ x, y, tx, ty, lit: false });
            if (t === 'c') game.lightSpots.push({ x, y });
            if (t === 'K') game.carvingSpot = { x, y, id: 'carving2' };
        }
        for (const m of L.monsterSpawns) {
            switch (m.kind) {
                case 'C': game.enemies.push(new Clawbie(m.x, m.y)); break;
                case 'L': game.enemies.push(new Lurker(m.x, m.y)); break;
                case 'z': game.enemies.push(new Zipwing(m.x, m.y)); break;
                case 'p': { const n = new NPC(m.x, m.y, 'pip'); n.story = 'pipTalk'; game.npcs.push(n); break; }
                case 'G': this.makeGrinchop(game, m); break;
                case '!': game.trigger = { x: m.x, y: m.y }; break;
            }
        }
        game.pickups = L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
        this.makeBoss(game);
    },

    // GRINCHOP lives in the little west cave (once you've won his axe, he's gone home... into the wall)
    makeGrinchop(game, m) {
        game.grin = null;
        if (game.progress.weapons.includes('axe')) return;
        const tx = Math.floor(m.x / TILE), ty = Math.floor(m.y / TILE);
        const room = { x1: TILE, y1: (ty - 2) * TILE, x2: 12 * TILE, y2: (ty + 4) * TILE };
        const g = new Grinchop(TILE + 44, (ty + 0.5) * TILE + 20);
        g.room = room; g.home = { x: g.x, y: g.y };
        game.grin = g; game.enemies.push(g);
    },
    inGrinRoom(game, w) { const R = game.grin && game.grin.room; return !!R && w.x > R.x1 && w.x < R.x2 && w.y > R.y1 && w.y < R.y2; },

    makeBoss(game) {
        const L = game.level;
        game.eater = new LightEater(L.bossSpawn.x, L.bossSpawn.y + 150, L.arena);
        game.enemies.push(game.eater);
    },

    setBrazier(game, b, on) {
        b.lit = on;
        const key = b.tx + ',' + b.ty;
        if (on) game.level.lit.add(key); else game.level.lit.delete(key);
        if (!on) for (let i = 0; i < 12; i++) Particles.add({ x: b.x + rand(-8, 8), y: b.y - 20, vy: rand(-80, -30), vx: rand(-20, 20), life: 1, size: 6, color: '#6d6273', drag: 1 });
        else { for (let i = 0; i < 10; i++) flame(b.x, b.y - 14, -Math.PI / 2, 120, 0.8); Sound.play('fire'); }
    },

    onEnter(game) {
        const banner = () => game.showBanner('THE SHIVERING DARK', 'Stay close to the light...', 3);
        if (!game.progress.seen.scaryArrive) {
            game.progress.seen.scaryArrive = true;
            Dialog.start(STORY.scaryArrive, banner);
        } else banner();
    },

    retry(game) {
        const boss = game.checkpoint === 'boss';
        if (!boss && !game.campCheckpoint) return false;
        const L = game.level, old = game.player;
        game.makeHero(boss ? { x: L.doorCheckpoint.x, y: L.arena.y2 + TILE * 3.5 } : game.campCheckpoint);
        game.player.special = old.special;
        for (const a of game.allies) a.teleportTo(game.player);
        if (boss) {
            game.enemies = game.enemies.filter((e) => e !== game.eater && !L.inArena(e.x, e.y));
            for (const b of game.braziers) this.setBrazier(game, b, false);
            this.makeBoss(game);
            L.doorLocked = false;
            game.bossFight = false;
        }
        // Grinchop gets all his health back (and his hands go home)
        game.enemies = game.enemies.filter((e) => !(e instanceof GrabHand));
        if (game.grin && !game.grin.dead && !game.grin.beaten) { const G = game.grin; G.hp = G.maxHp; G.awake = false; G.state = 'idle'; G.lean = G.leanTo = 0; G.x = G.home.x; G.y = G.home.y; }
        game.shots = [];
        Particles.list = []; FloatText.list = [];
        game.snapCamera();
        game.state = 'play';
        game.showBanner('TRY AGAIN!', boss ? 'The Light Eater is waiting in the dark...' : 'Back to the campfire.', 2.5);
        return true;
    },

    update(game, dt) {
        const L = game.level, p = game.player, E = game.eater;
        this.creepy(game, dt);
        this.handleTalk(game);

        this.updateGrinchop(game, dt);
        // something jumps out at Dana...
        if (game.trigger && !game.triggerDone && dist(p, game.trigger) < 90) {
            game.triggerDone = true;
            if (!game.progress.partyHealth) this.danaScare(game);
        }
        if (game.scare) this.updateScare(game, dt);

        // the campfire = CHECKPOINT. Sparky lights it for you!
        for (const c of game.campfires) {
            if (c.lit || dist(p, c) > 120) continue;
            this.setBrazier(game, c, true);
            game.campCheckpoint = { x: c.x, y: c.y + TILE * 1.2 };
            const back = reviveParty(game);
            game.showBanner('CHECKPOINT!', back ? 'Your knocked-out friends are back up!' : `${SETTINGS.dogName} lit the campfire. Cozy!`, 3);
            Sound.play('heart');
        }

        // into the boss cave
        if (!game.bossFight && !game.bossDefeated && L.inArena(p.x, p.y, p.r + 2)) {
            game.bossFight = true;
            game.checkpoint = 'boss';
            L.doorLocked = true;
            if (!L.inArena(game.dog.x, game.dog.y)) { game.dog.x = p.x - 30; game.dog.y = p.y + 10; }
            for (const a of game.allies) if (!L.inArena(a.x, a.y)) { a.x = p.x + 30; a.y = p.y + 10; }
            game.shake = 8;
            Dialog.start(STORY.eaterBoss, () => E.wake());
        }
        if (game.bossFight && E.gone && !game.bossDefeated) {
            game.bossDefeated = true;
            game.bossFight = false;
            for (const e of game.enemies) if (!e.dead && e !== E) { e.dead = true; poof(e.x, e.y, 0.6); }
            game.dropLoot(E);
            E.dead = true;
            for (const b of game.braziers) if (!b.lit) this.setBrazier(game, b, true);   // the lights come back on
            Sound.play('win');
            Dialog.start(STORY.eaterDefeated, () => { L.doorLocked = false; game.winTimer = 2.5; });
        }
        if (game.bossDefeated && game.winTimer > 0) {
            game.winTimer -= dt;
            if (game.winTimer <= 0) game.areaComplete();
        }
    },

    // GRINCHOP: a giggle echoes near his cave... walk in and he wakes up
    updateGrinchop(game, dt) {
        const G = game.grin, p = game.player, pr = game.progress;
        if (!G || G.dead) return;
        if (!G.awake && !G.beaten) {
            const R = G.room, door = { x: 9 * TILE, y: R.y2 + TILE };
            game.grinGiggleT = (game.grinGiggleT || 0) - dt;
            if (dist(p, door) < 260 && game.grinGiggleT <= 0 && !Dialog.active) { game.grinGiggleT = 7; Sound.play('moan'); FloatText.add(door.x, door.y - 70, pick(['*hyuk hyuk hyuk...*', '*giggle giggle*', '*a goofy laugh echoes out of the cave*']), '#9fc0ff', 14); }
            if (this.inGrinRoom(game, p) && p.y < R.y2 - 30 && !Dialog.active) {
                for (const a of game.allies) if (!this.inGrinRoom(game, a)) a.teleportTo(p);
                game.shake = 6;
                const go = () => { G.awake = true; G.cd = 1.2; game.showBanner('GRINCHOP, THE GOOFY EVIL', 'Purple cracks = GRABBY HANDS. Axe goes up = MOVE!', 3.5); };
                if (!pr.seen.grinchopMeet) { pr.seen.grinchopMeet = true; Dialog.start(STORY.grinchopMeet, go); } else { Dialog.start(STORY.grinchopAgain, go); }
            }
            return;
        }
        if (G.beaten && !G.thanked && !Dialog.active) {
            G.thanked = true;
            game.dropLoot(G);
            Dialog.start(STORY.grinchopWin, () => {
                if (!pr.weapons.includes('axe')) pr.weapons.push('axe');
                game.equipWeapon('axe'); game.save();
                Sound.play('powerup');
                game.showBanner('YOU GOT GRINCHOP\'S AXE!', 'Strong like the Mega Hammer, but FASTER. TAB to switch weapons.', 4.5);
                G.sinkT = 1.6;          // and he waves... and sinks back into his wall
                FloatText.add(G.x + 30, G.y - 200, '*yaaawn* ...hyuk.', '#9fc0ff', 16);
            });
        }
    },

    // creepy sounds and flickering lights (spooky, not TOO spooky)
    creepy(game, dt) {
        game.flickerT -= dt; game.flickerCD -= dt; game.creepyCD -= dt;
        if (game.flickerCD <= 0) { game.flickerCD = rand(12, 20); game.flickerT = 1.2; Sound.play('creak'); }
        if (game.creepyCD <= 0) { game.creepyCD = rand(6, 12); Sound.play(pick(['moan', 'creak', 'drip'])); }
    },

    handleTalk(game) {
        const p = game.player;
        game.prompt = null;
        for (const n of game.npcs) {
            if (dist(n, p) > 64) continue;
            game.prompt = { x: n.x, y: n.y - 52, text: 'ENTER = talk' };
            if (Input.hit('enter')) Dialog.start(STORY[n.story]);
            return;
        }
        const k = game.carvingSpot;
        if (k && dist(k, p) < 80) {
            game.prompt = { x: k.x, y: k.y + 40, text: 'ENTER = look at the carving' };
            if (Input.hit('enter')) readCarving(game, k.id);
            return;
        }
        for (const b of game.braziers) {
            if (b.lit || dist(b, p) > 85) continue;
            const d = game.dog;
            if (d.down) { game.prompt = { x: b.x, y: b.y - 50, text: `${SETTINGS.dogName} is knocked out! Wait for him...` }; return; }
            game.prompt = { x: b.x, y: b.y - 50, text: `ENTER = ${SETTINGS.dogName}, light it!` };
            if (Input.hit('enter')) {
                d.startBreath(angleTo(d, b), false, null);
                this.setBrazier(game, b, true);
                FloatText.add(d.x, d.y - 30, 'WOOF!', '#ffb347', 16);
            }
            return;
        }
    },

    // ---- the first time your friends can get hurt ----
    danaScare(game) {
        const dana = game.allies.find((a) => a.id === 'dana');
        if (!dana) { game.progress.partyHealth = true; return; }
        const lk = new Lurker(dana.x + 46, dana.y - 30);
        lk.target = dana;
        lk.pop(game);
        game.enemies.push(lk);
        game.scare = { t: 0, dana, lk, step: 'pop' };
    },
    updateScare(game, dt) {
        const S = game.scare;
        S.t += dt;
        if (S.step === 'pop' && S.t > 0.7) {
            S.step = 'hit';
            Sound.play('claw'); Sound.play('hurt');
            game.shake = 10;
            S.dana.down = true; S.dana.hp = 0;
            FloatText.add(S.dana.x, S.dana.y - 50, 'OOF!', '#ff8fa3', 20);
            S.lk.vx = 300; S.lk.vy = -200;
        }
        if (S.step === 'hit' && S.t > 1.4) {
            S.step = 'talk';
            Dialog.start(STORY.danaKnocked, () => {
                S.dana.down = false;
                S.dana.hp = S.dana.maxHp - 2;
                S.dana.invuln = 2;
                game.progress.partyHealth = true;
                game.save();
                game.scare = null;
                game.showBanner('FRIENDS HAVE HEALTH BARS NOW!', 'Look at the top right. Hearts and soup heal them too!', 4);
            });
        }
    },

    gateHint(game) { return !game.bossFight && !game.bossDefeated; },

    cameraTarget(game) {
        if (!game.bossFight) return null;
        const A = game.level.arena;
        return { x: clamp(game.player.x - VIEW_W / 2, A.x1 - TILE, A.x2 + TILE - VIEW_W), y: 0 };
    },

    drawGround(ctx, game) {
        for (const e of game.enemies) if (!e.dead && e.drawGround && e !== game.eater) e.drawGround(ctx, game.time);
        if (game.eater && !game.eater.dead) game.eater.drawGround(ctx, game.time);
    },

    // THE DARK: everything is black except near the lights
    drawOverlay(ctx, game) {
        if (!this.dark) {
            this.dark = document.createElement('canvas');
            this.dark.width = VIEW_W; this.dark.height = VIEW_H;
        }
        const d = this.dark.getContext('2d'), cam = game.cam, t = game.time;
        d.globalCompositeOperation = 'source-over';
        d.clearRect(0, 0, VIEW_W, VIEW_H);
        d.fillStyle = game.bossDefeated ? 'rgba(4,2,10,0.55)' : 'rgba(4,2,10,0.93)';
        d.fillRect(0, 0, VIEW_W, VIEW_H);
        d.globalCompositeOperation = 'destination-out';
        const light = (x, y, r, k = 1) => {
            const sx = x - cam.x, sy = y - cam.y;
            if (sx < -r || sy < -r || sx > VIEW_W + r || sy > VIEW_H + r) return;
            const g = d.createRadialGradient(sx, sy, 0, sx, sy, r);
            g.addColorStop(0, `rgba(0,0,0,${k})`); g.addColorStop(0.55, `rgba(0,0,0,${k * 0.75})`); g.addColorStop(1, 'rgba(0,0,0,0)');
            d.fillStyle = g;
            d.fillRect(sx - r, sy - r, r * 2, r * 2);
        };
        const flick = game.flickerT > 0 ? (Math.random() < 0.5 ? 0.35 : 1) : 1 + Math.sin(t * 13) * 0.03;
        const p = game.player;
        light(p.x, p.y, (game.progress.glowPebble ? 265 : 175) * flick);     // (the GLOW PEBBLE from Shale makes your light MUCH bigger)
        if (game.dog && !game.dog.away && !game.dog.down) light(game.dog.x, game.dog.y - 10, (game.dog.breathTime > 0 ? (game.dog.big ? 300 : 200) : 95) * flick);
        for (const a of game.allies) if (!a.down) light(a.x, a.y, a.id === 'dana' ? 120 : 60);
        for (const m of game.lightSpots) light(m.x, m.y, 85, 0.7);
        for (const b of [...game.braziers, ...game.campfires]) if (b.lit) light(b.x, b.y, BRAZIER_LIGHT + Math.sin(t * 9 + b.x) * 8);
        if (game.carvingSpot) light(game.carvingSpot.x, game.carvingSpot.y + 20, 60, 0.6);
        if (game.grin && !game.grin.dead && game.grin.awake) light(game.grin.x + 50, game.grin.y - 60, 210 + Math.sin(t * 3) * 10, 0.7);     // Grinchop glows a spooky blue... ish
        ctx.drawImage(this.dark, 0, 0);
        // eyes in the dark...
        ctx.save();
        ctx.translate(-cam.x, -cam.y);
        for (const e of game.enemies) if (!e.dead && e.drawEyes) e.drawEyes(ctx, t);
        ctx.restore();
    },

    goal(game) {
        if (game.bossDefeated) return 'The dark is gone!';
        if (game.bossFight) return 'Defeat THE LIGHT EATER! (light the fire bowls!)';
        if (game.grin && game.grin.awake && !game.grin.beaten && this.inGrinRoom(game, game.player)) return 'GRINCHOP! (purple cracks = hands. Axe up = MOVE!)';
        if (game.campfires.some((c) => c.lit)) return 'Find the way through the dark...';
        return 'Stay close to the light...';
    },

    drawHud(ctx, game) {
        const E = game.eater;
        if (game.bossFight && !E.gone) drawBossBar(ctx, E.lit ? 'THE LIGHT EATER  (it\'s in the LIGHT - hit it!)' : 'THE LIGHT EATER  (only a shadow...)', E.hp, E.maxHp, E.lit ? '#ffe066' : '#7a6aff');
        const G = game.grin;
        if (G && G.awake && !G.beaten && !G.dead && this.inGrinRoom(game, game.player)) { drawBossBar(ctx, 'GRINCHOP, THE GOOFY EVIL', G.hp, G.maxHp, '#6a8aff'); return; }
        if (game.bossFight || game.bossDefeated) return;
        drawPointer(ctx, game, tilesCenter(game.level.doors), 'Way out?', '#c9b8ff');
    },

    win(game) {
        return {
            title: 'THE DARK IS DEFEATED!',
            lines: [
                ['The Light Eater shrank down to the size of a mouse... and ran away.', '#c9b8ff', 20],
                [game.timeText(), '#ffffff', 22],
                [`${SETTINGS.lizardName} says HE did it all. (He did not.)`, '#b6ff9e', 18],
            ],
        };
    },
};

function readCarvingDone(game, id) {
    const p = game.progress;
    if (!p.carvings) p.carvings = [];
    if (p.carvings.includes(id)) return;
    p.carvings.push(id);
    Sound.play('powerup');
    game.showBanner('ANCIENT CARVING FOUND!', `Carvings found: ${p.carvings.length}`, 3.5);
}
// ANCIENT CARVINGS: collect them all! Together they're a clue...
function readCarving(game, id) {
    const p = game.progress;
    if (!p.carvings) p.carvings = [];
    if (p.carvings.includes(id)) { Dialog.start(STORY[id + 'Again'] || STORY.carvingAgain); return; }
    Dialog.start(STORY[id], () => {
        p.carvings.push(id);
        game.save();
        Sound.play('powerup');
        game.showBanner('ANCIENT CARVING FOUND!', `Carvings found: ${p.carvings.length}`, 3);
    });
}
