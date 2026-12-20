// ============================================================
//  CAVES.JS - THE DRIPPY CAVES, the first place in the
//  Secret Tunnels. Green, gooey, and dripping.
//
//  Drawn with letters, like every other place:
//    #  cave wall       .  floor          c  glowing mushrooms
//    ~  slime puddle (makes you SLOW)    m  slime wall (Steve's!)
//    G  Gerald the rock (Steve named him)
//    D  the door to the boss cave
//    *  a spot where rocks fall when the Face gets angry
//    P  where YOU start   h  heart   $  coin
//
//  Creatures:  g Glooblet   z Zipwing   s Slime Spitter
//              Z Slimy Steve (stuck to the ceiling!)
//              F THE EVIL FACE (the boss, carved into the wall)
// ============================================================

const CAVES_1 = [
    '########################################',
    '#########..........F...........#########',
    '#########c....................c#########',
    '#########......................#########',
    '#########...*..............*...#########',
    '#########......................#########',
    '#########......*........*......#########',
    '#########......................#########',
    '#########..h................h..#########',
    '#########......................#########',
    '#########c....................c#########',
    '###################DD###################',
    '###################..###################',
    '###################mm###################',
    '##############....G.......##############',
    '##############............##############',
    '##############.....Z......##############',
    '##############c..........c##############',
    '##############............##############',
    '######################..################',
    '##########...........c..........s......#',
    '##########..g....~~~~.......z..........#',
    '##########.......~~~~..........g.......#',
    '##########..z.................~~~......#',
    '##########.....g.......h.......~~~.....#',
    '##########.............s...............#',
    '#################################......#',
    '#..............~~~.....................#',
    '#.P......g.........z........s..........#',
    '#c.......~~~~..........g........~~~....#',
    '#.....z.........h............g.........#',
    '#........s.............~~~~............#',
    '#c....................................c#',
    '########################################',
];

const CAVE_THEME = {
    tileChars: '#.~mcGDo',
    solid: '#mGo',
    floor: '.',

    drawTile(ctx, L, t, tx, ty, px, py, time, gateHint) {
        const v = tileHash(tx, ty);
        if (t === '#') { this.drawWall(ctx, L, tx, ty, px, py, v, time); return; }
        ctx.fillStyle = ['#23302c', '#212d29', '#26342f', '#222e2a'][v % 4];
        ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.fillRect(px, py, TILE, 2); ctx.fillRect(px, py, 2, TILE);
        if (v % 6 === 0) circle(ctx, px + (v % 30) + 8, py + ((v >> 3) % 30) + 8, 3, 'rgba(120,220,120,0.15)');
        if (L.tile(tx, ty - 1) === '#') { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px, py, TILE, 10); }
        if (t === '~') this.drawSlime(ctx, px, py, time, v);
        if (t === 'm') this.drawCurtain(ctx, px, py, time);
        if (t === 'c') this.drawMushrooms(ctx, px, py, time, v);
        if (t === 'G') this.drawGerald(ctx, px, py, time);
        if (t === 'o') this.drawRubble(ctx, px, py, v);
        if (t === 'D') DUNGEON_THEME.drawDoor(ctx, L, px, py, time, gateHint);
    },

    drawWall(ctx, L, tx, ty, px, py, v, time) {
        ctx.fillStyle = '#121a17';
        ctx.fillRect(px, py, TILE, TILE);
        if (L.tile(tx, ty + 1) === '#') return;
        const fy = py + TILE * 0.45;
        ctx.fillStyle = '#2f4238'; ctx.fillRect(px, fy, TILE, TILE * 0.55);
        ctx.fillStyle = '#3f5a4b'; ctx.fillRect(px, fy, TILE, 4);
        // slime dripping down the wall
        ctx.fillStyle = '#6fdc5a';
        const d = (v % 3) * 12 + 6;
        const len = 6 + ((time * 6 + v) % 14);
        ctx.fillRect(px + d, fy, 4, len);
        circle(ctx, px + d + 2, fy + len, 3, '#8ff07a');
    },

    drawSlime(ctx, px, py, time, v) {
        ellipse(ctx, px + 24, py + 24, 24, 20, '#3fae3a');
        ellipse(ctx, px + 24, py + 22, 20, 15, '#59d14f');
        const b = (time * 1.5 + v % 7) % 3;
        if (b < 1) circle(ctx, px + 14 + (v % 20), py + 20, 3 + b * 3, 'rgba(180,255,160,0.5)');   // bubbles
        circle(ctx, px + 16, py + 16, 3, 'rgba(255,255,255,0.4)');
    },

    drawCurtain(ctx, px, py, time) {
        ctx.fillStyle = 'rgba(90,210,80,0.85)';
        ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(160,255,140,0.6)';
        for (let i = 0; i < 4; i++) {
            const sway = Math.sin(time * 2 + i) * 3;
            ctx.fillRect(px + 4 + i * 12 + sway, py, 5, TILE);
        }
        circle(ctx, px + 12, py + 14, 4, 'rgba(255,255,255,0.5)');
    },

    drawMushrooms(ctx, px, py, time, v) {
        const glow = 0.7 + Math.sin(time * 2 + v) * 0.3;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, px + 24, py + 26, 40, `rgba(120,255,140,${0.12 * glow})`);
        ctx.globalCompositeOperation = 'source-over';
        for (const [ox, oy, s] of [[-10, 6, 7], [4, 0, 10], [14, 8, 6]]) {
            ctx.fillStyle = '#d8e8c0'; ctx.fillRect(px + 24 + ox - 2, py + 24 + oy, 4, s);
            ctx.fillStyle = `rgba(140,255,150,${0.7 + glow * 0.3})`;
            ctx.beginPath(); ctx.arc(px + 24 + ox, py + 24 + oy, s, Math.PI, 0); ctx.fill();
        }
    },

    // Gerald. He's a rock. Steve named him.
    drawGerald(ctx, px, py, time) {
        ellipse(ctx, px + 24, py + 38, 20, 6, 'rgba(0,0,0,0.35)');
        ellipse(ctx, px + 24, py + 26, 20, 16, '#6e7468');
        ellipse(ctx, px + 20, py + 20, 10, 6, '#858c7e');
        circle(ctx, px + 18, py + 26, 2, '#1b1b1b'); circle(ctx, px + 30, py + 26, 2, '#1b1b1b');
        ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(px + 24, py + 30, 4, 0.2, Math.PI - 0.2); ctx.stroke();   // a little smile
    },

    drawRubble(ctx, px, py, v) {
        ellipse(ctx, px + 24, py + 38, 22, 6, 'rgba(0,0,0,0.35)');
        ellipse(ctx, px + 24, py + 26, 21, 17, '#4d5a52');
        ellipse(ctx, px + 16, py + 20, 9, 7, '#66756b');
        ellipse(ctx, px + 32, py + 30, 7, 5, '#3a453e');
    },
};

// ------------------------------------------------------------
// How SLIMY STEVE is drawn. A lizard-person: green, goofy,
// googly-eyed, in a pink T-shirt. And a TAIL.
//   o.tailA  - where his tail points (it spins when he whips!)
//   o.noTail - his tail fell off (it grows back)
//   o.lying  - flat on his face (he tripped... or he's "dying")
//   o.upside - stuck upside-down to the ceiling
const LIZARD_LOOK = {
    skin: '#7bc96f', hair: '#7bc96f', hairStyle: 'bald', outfit: 'tee', shirt: '#ff6fd8', accent: '#ffe066',
    pants: '#3d6b3a', shoes: '#5aa84e', hat: 'none',
};
function drawLizard(ctx, x, y, o = {}, time = 0) {
    const facing = o.facing === undefined ? Math.PI / 2 : o.facing;
    ctx.save();
    if (o.upside) { ctx.translate(x, y - 10); ctx.scale(1, -1); ctx.translate(-x, -y + 10); }
    if (o.lying) { ctx.translate(x, y); ctx.rotate(Math.PI / 2); ctx.translate(-x, -y); }
    // the TAIL (behind him)
    if (!o.noTail) {
        const ta = o.tailA !== undefined ? o.tailA : facing + Math.PI + Math.sin(time * 4) * 0.4;
        ctx.strokeStyle = o.tailColor || '#5aa84e'; ctx.lineCap = 'round';
        for (let i = 0; i < 4; i++) {
            const k1 = i / 4, k2 = (i + 1) / 4;
            ctx.lineWidth = 9 - i * 2;
            const bend = Math.sin(time * 5) * 0.3;
            ctx.beginPath();
            ctx.moveTo(x + Math.cos(ta + bend * k1) * 30 * k1, y + 4 + Math.sin(ta + bend * k1) * 22 * k1);
            ctx.lineTo(x + Math.cos(ta + bend * k2) * 30 * k2, y + 4 + Math.sin(ta + bend * k2) * 22 * k2);
            ctx.stroke();
        }
    } else {
        circle(ctx, x - Math.cos(facing) * 8, y + 6, 4, o.tailColor || '#5aa84e');                           // a little tail stub
    }
    drawPerson(ctx, x, y, o.look || LIZARD_LOOK, { mouth: 'none', facing, moving: o.moving, walkT: o.walkT, noShadow: o.upside });
    // big googly eyes on top of his head
    const away = Math.sin(facing) < -0.6;
    const hy = y - 20 + (o.moving ? -Math.abs(Math.sin((o.walkT || 0) * 14)) * 2 : 0);
    if (!away) {
        for (const side of [-1, 1]) {
            const ex = x + side * 8, ey = hy - 9;
            circle(ctx, ex, ey, 6.5, '#ffe066');
            circle(ctx, ex, ey, 6.5 - 1.5, '#fff6c0');
            const wob = Math.sin(time * 9 + side) * 1.5;                                          // googly!
            circle(ctx, ex + Math.cos(facing) * 2 + wob, ey + 1 + Math.max(0, Math.sin(facing)) * 1.5, 2.6, '#1b1b2f');
        }
        circle(ctx, x - 5, hy + 2, 2, '#4f9a45'); circle(ctx, x + 6, hy - 2, 1.5, '#4f9a45');   // spots
        ctx.strokeStyle = '#2f6b2a'; ctx.lineWidth = 1.5;                                          // a big goofy grin
        ctx.beginPath(); ctx.arc(x + Math.cos(facing) * 3, hy + 3, 6, 0.15, Math.PI - 0.15); ctx.stroke();
    } else {
        circle(ctx, x - 8, hy - 9, 6, '#ffe066'); circle(ctx, x + 8, hy - 9, 6, '#ffe066');
    }
    // slime drips
    if (Math.sin(time * 3 + x) > 0.6) circle(ctx, x + 10, y + 4 + ((time * 30) % 10), 2, '#8ff07a');
    ctx.restore();
}

// ------------------------------------------------------------
// Steve, stuck to the ceiling by his own slime. Talk to him!
class StuckLizard {
    constructor(x, y) {
        this.x = x; this.y = y;
        this.r = 14;
        this.who = 'lizardStuck';
        this.talkRange = 90;
        this.t = 0; this.sayT = 2;
    }
    update(dt, game) {
        this.t += dt; this.sayT -= dt;
        if (this.sayT <= 0 && dist(this, game.player) < 400) {
            this.sayT = rand(2.5, 4);
            FloatText.add(this.x, this.y - 74, pick(['HELP! I\'m stuck!', 'Hello? Anybody?', 'Is someone there?!', 'My arms are tired!']), '#b6ff9e', 14);
        }
    }
    draw(ctx, time) {
        // slime strands holding him to the "ceiling"
        ctx.strokeStyle = 'rgba(140,240,120,0.8)'; ctx.lineWidth = 3;
        for (const ox of [-10, 0, 10]) { ctx.beginPath(); ctx.moveTo(this.x + ox, this.y - 70); ctx.lineTo(this.x + ox * 0.6, this.y - 40); ctx.stroke(); }
        ellipse(ctx, this.x, this.y + 14, 13, 4, 'rgba(0,0,0,0.3)');                                // his shadow on the floor
        const swing = Math.sin(this.t * 2) * 0.15;
        ctx.save();
        ctx.translate(this.x, this.y - 40); ctx.rotate(swing); ctx.translate(-this.x, -(this.y - 40));
        drawLizard(ctx, this.x, this.y - 30, { upside: true, facing: Math.PI / 2, tailA: -Math.PI / 2 + Math.sin(this.t * 6) * 0.5 }, time);
        ctx.restore();
    }
}

// ------------------------------------------------------------
// SLIME SPITTER: a gooey cave plant. It lobs slime at you.
// A red circle shows where the slime will land. MOVE!
class SlimeSpitter extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 16; this.hp = this.maxHp = 3;
        this.knockResist = 0;
        this.coinDrop = [1, 3];
        this.cd = rand(1.5, 3);
        this.swell = 0;
        this.blobs = [];
    }
    update(dt, game) {
        this.noticePlayer(game, 340);
        const p = game.player;
        this.cd -= dt;
        if (this.aggro && this.cd <= 0 && this.swell <= 0) this.swell = 0.6;
        if (this.swell > 0) {
            this.swell -= dt;
            if (this.swell <= 0) {
                this.blobs.push({ sx: this.x, sy: this.y - 20, tx: p.x + rand(-20, 20), ty: p.y + rand(-20, 20), k: 0 });
                this.cd = rand(2.6, 3.4);
                Sound.play('orb');
            }
        }
        for (const b of this.blobs) {
            b.k += dt / 1.0;
            if (b.k >= 1) {
                b.done = true;
                for (let i = 0; i < 10; i++) Particles.add({ x: b.tx, y: b.ty, vx: rand(-120, 120), vy: rand(-120, 60), life: 0.4, size: 4, color: pick(['#59d14f', '#8ff07a']), drag: 3 });
                Sound.play('bonk');
                if (Math.hypot(p.x - b.tx, p.y - b.ty) < 42) p.hurt(1, b.tx, b.ty, game);
            }
        }
        this.blobs = this.blobs.filter((b) => !b.done);
        this.physics(dt, game);
    }
    die(game) { this.blobs = []; poof(this.x, this.y, 1, ['#59d14f', '#8ff07a', '#ffffff']); Sound.play('poof'); this.dead = true; game.dropLoot(this); }
    draw(ctx, time) {
        for (const b of this.blobs) {
            ctx.fillStyle = `rgba(255,50,40,${0.15 + Math.sin(time * 25) * 0.08})`;
            ctx.beginPath(); ctx.arc(b.tx, b.ty, 42, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(255,50,40,0.7)'; ctx.lineWidth = 2; ctx.stroke();
        }
        const puff = this.swell > 0 ? 1 + (0.6 - this.swell) * 0.6 : 1 + Math.sin(this.t * 3) * 0.05;
        ellipse(ctx, this.x, this.y + 12, 16, 5, 'rgba(0,0,0,0.3)');
        // leaves
        ctx.fillStyle = '#2f7a2a';
        for (const a of [-2.6, -0.5, 2.0]) ellipse(ctx, this.x + Math.cos(a) * 14, this.y + 6 + Math.sin(a) * 4, 10, 5, '#2f7a2a');
        // the bulb
        ellipse(ctx, this.x, this.y - 8, 14 * puff, 16 * puff, '#4fb848');
        ellipse(ctx, this.x, this.y - 22 * puff, 8, 5, '#2b5e27');                         // the mouth on top
        circle(ctx, this.x - 5, this.y - 10, 2.5, '#1b1b2f'); circle(ctx, this.x + 5, this.y - 10, 2.5, '#1b1b2f');
        if (this.swell > 0) outlinedText(ctx, '!', this.x, this.y - 44, 20, '#ff5e3a');
        // blobs in the air
        for (const b of this.blobs) {
            const x = b.sx + (b.tx - b.sx) * b.k, y = b.sy + (b.ty - b.sy) * b.k - Math.sin(b.k * Math.PI) * 120;
            circle(ctx, x, y, 7, '#59d14f'); circle(ctx, x - 2, y - 2, 2.5, '#d8ffd0');
        }
        this.drawFlash(ctx, 14, 18);
    }
}

// ------------------------------------------------------------
// ROCKLING: a little stone head the Evil Face spits out. Hop hop!
class Rockling extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 13; this.hp = this.maxHp = 2;
        this.coinDrop = [0, 1];
        this.countsForGate = false;
        this.hopT = rand(0.2, 0.5); this.hopAnim = 0;
        this.aggro = true;
    }
    update(dt, game) {
        this.hopT -= dt;
        if (this.hopT <= 0) {
            const a = angleTo(this, game.player) + rand(-0.4, 0.4);
            this.vx = Math.cos(a) * 200; this.vy = Math.sin(a) * 200;
            this.hopT = rand(0.6, 0.9); this.hopAnim = 0.3;
        }
        this.hopAnim -= dt;
        const slow = Math.exp(-3.5 * dt);
        this.vx *= slow; this.vy *= slow;
        this.physics(dt, game);
    }
    die(game) { this.dead = true; poof(this.x, this.y, 0.8, ['#9aa0aa', '#c9b8d8', '#ff9f1c']); Sound.play('poof'); game.dropLoot(this); }
    draw(ctx, time) {
        const lift = this.hopAnim > 0 ? Math.sin((this.hopAnim / 0.3) * Math.PI) * 10 : 0;
        ellipse(ctx, this.x, this.y + 11, 12, 4, 'rgba(0,0,0,0.3)');
        const y = this.y - lift;
        circle(ctx, this.x, y, 13, '#6e7468');
        circle(ctx, this.x - 4, y - 5, 5, '#858c7e');
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, this.x - 4, y, 3.5, 'rgba(255,140,40,0.8)'); circle(ctx, this.x + 4, y, 3.5, 'rgba(180,90,255,0.8)');
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = '#2b2f2a'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(this.x - 8, y - 5); ctx.lineTo(this.x - 2, y - 3); ctx.moveTo(this.x + 8, y - 5); ctx.lineTo(this.x + 2, y - 3); ctx.stroke();
        this.drawFlash(ctx, 13, 13);
    }
}

// ------------------------------------------------------------
// THE EVIL FACE - a giant stone face carved into the cave wall.
//  It can't move... but it doesn't need to.
//   EYE BEAMS  - two red lines from its eyes, then ZAP!
//   SPIT       - its mouth opens and it spits slime and rocks
//   STONE HANDS- red circles on the floor. Fists come DOWN!
//   ROCKLINGS  - it spits out little stone heads
//  It's solid stone! You can only hurt it when its EYES are
//  glowing or its MOUTH is open. As it gets hurt it CRACKS...
//  and inside the cracks there's fire. And purple. Hmm...
const FACE_MOVES = {
    1: ['beam', 'spit', 'hands', 'spit'],
    2: ['beam', 'minions', 'hands', 'spit', 'beam', 'hands'],
    3: ['beam', 'hands', 'spit', 'minions', 'beam', 'hands', 'spit'],
};

class EvilFace extends Monster {
    constructor(x, y, arena) {
        super(x, y);
        this.r = 90;
        this.hp = this.maxHp = SETTINGS.faceHealth;
        this.isBoss = true;
        this.countsForGate = false;
        this.knockResist = 0;
        this.touchDamage = 0;
        this.coinDrop = [20, 20];
        this.arena = arena;
        this.state = 'sleep'; this.timer = 0;
        this.moves = 0;
        this.phase = 1;
        this.eyes = 0; this.mouth = 0;   // how open (0 = shut, 1 = wide open)
        this.beamA = [0, 0];
        this.hands = [];
        this.clangT = 0;
        this.crumbled = false;
        this.angered = false;
    }
    get eyePos() { return [{ x: this.x - 55, y: this.y - 92 }, { x: this.x + 55, y: this.y - 92 }]; }
    get vulnerable() { return ['beamWarn', 'beam', 'spitWarn', 'mouthOpen', 'minions'].includes(this.state); }
    canBeHit() { return !this.dead && !['sleep', 'crumble'].includes(this.state); }
    canTouch() { return false; }
    wake() { this.state = 'idle'; this.timer = 1.0; Sound.play('rumble'); }
    get pace() { return [1, 1, 0.85, 0.7][this.phase]; }

    takeHit(dmg, angle, knock, game) {
        if (!this.canBeHit()) return;
        if (!this.vulnerable && dmg < SETTINGS.specialDamage) {
            sparkleBurst(this.x - Math.cos(angle) * 40, this.y - Math.sin(angle) * 20, '#c9d6c0', 4);
            if (this.clangT <= 0) {
                this.clangT = 2.5;
                Sound.play('clang');
                FloatText.add(this.x, this.y + 20, 'Solid stone! Hit it when its EYES or MOUTH open!', '#c9d6c0', 15);
            }
            return;
        }
        this.hp = Math.max(0, this.hp - dmg);
        this.flash = 0.12;
        if (this.hp <= 0) {
            this.state = 'crumble'; this.timer = 2.4;
            this.hands = [];
            Sound.play('crash');
            game.shake = 18;
        }
    }

    update(dt, game) {
        const p = game.player;
        this.t += dt; this.flash -= dt; this.clangT -= dt; this.timer -= dt;
        // nobody can walk INTO the face
        for (const w of [p, game.dog, ...game.allies]) {
            const d = dist(this, w), push = this.r + (w.r || 12) - d;
            if (push > 0 && d > 0) moveAndCollide(w, (w.x - this.x) / d * push, (w.y - this.y) / d * push, game.level);
        }
        this.updateHands(dt, game);
        const open = (want, speed = 4) => (v) => v + clamp(want - v, -speed * dt, speed * dt);
        let eyesWant = 0, mouthWant = 0;

        const want = this.hp > this.maxHp * 0.66 ? 1 : this.hp > this.maxHp * 0.33 ? 2 : 3;
        if (want > this.phase && this.state === 'idle') {
            this.phase = want;
            this.angered = true;
            game.shake = 12;
            Sound.play('rumble');
            FloatText.add(this.x, this.y + 30, want === 2 ? 'GRRRAAAAH!!' : 'YOU... WILL... CRUMBLE!', '#ff8fa3', 24);
            if (want === 2) game.area.dropRubble && game.area.dropRubble(game);
        }

        switch (this.state) {
            case 'sleep': break;
            case 'idle':
                if (this.timer <= 0) this.chooseMove();
                break;
            case 'beamWarn': {
                eyesWant = 1;
                if (this.timer > 0.3) this.beamA = this.eyePos.map((e) => angleTo(e, p));
                if (this.timer <= 0) { this.state = 'beam'; this.timer = 0.7; Sound.play('laser'); }
                break;
            }
            case 'beam':
                eyesWant = 1;
                this.eyePos.forEach((e, i) => {
                    const len = this.beamLen(game, e, this.beamA[i]);
                    if (laserHits(p, e.x, e.y, this.beamA[i], len, 14)) p.hurt(1, e.x, e.y, game);
                });
                if (this.timer <= 0) { this.state = 'idle'; this.timer = 1.1 * this.pace; }
                break;
            case 'spitWarn':
                mouthWant = 1;
                if (this.timer <= 0) {
                    const a = angleTo({ x: this.x, y: this.y - 10 }, p), n = 3 + this.phase;
                    for (let i = 0; i < n; i++) {
                        const aa = a + (i - (n - 1) / 2) * 0.22;
                        const rock = i % 2 === 1;
                        game.shots.push(new Shot(this.x, this.y - 5, aa, { speed: rock ? 230 : 190, team: 'bad', damage: 1, kind: rock ? 'rock' : 'slime', r: rock ? 9 : 10, life: 3.5 }));
                    }
                    Sound.play('orb');
                    this.state = 'mouthOpen'; this.timer = 0.8;
                }
                break;
            case 'mouthOpen':
                mouthWant = 1;
                if (this.timer <= 0) { this.state = 'idle'; this.timer = 1.0 * this.pace; }
                break;
            case 'minions':
                mouthWant = 1;
                if (this.timer <= 0) {
                    for (const side of [-1, 1]) {
                        const r = new Rockling(this.x + side * 30, this.y + 20);
                        r.vx = side * 150; r.vy = 200;
                        game.enemies.push(r);
                    }
                    Sound.play('jump');
                    this.state = 'mouthOpen'; this.timer = 0.6;
                }
                break;
            case 'handsWarn':
                if (this.timer <= 0) { this.state = 'idle'; this.timer = 1.6 * this.pace; }
                break;
            case 'crumble':
                if (Math.random() < dt * 12) {
                    const x = this.x + rand(-140, 140), y = this.y - rand(0, 160);
                    poof(x, y, 0.6, ['#c9d6c0', '#ff9f1c', '#b48cff']);
                    game.shake = Math.max(game.shake, 6);
                }
                if (this.timer <= 0 && !this.crumbled) { this.crumbled = true; Sound.play('crash'); game.shake = 20; }
                break;
        }
        this.eyes = open(eyesWant, 5)(this.eyes);
        this.mouth = open(mouthWant, 5)(this.mouth);
    }

    beamLen(game, e, a) {
        // the eyes are IN the wall, so start measuring a bit in front of them
        return rayLength(game.level, e.x + Math.cos(a) * 70, e.y + Math.sin(a) * 70, a, 900) + 70;
    }

    chooseMove() {
        const list = FACE_MOVES[this.phase];
        const m = list[this.moves++ % list.length];
        if (m === 'beam') { this.state = 'beamWarn'; this.timer = 1.0 * this.pace + 0.15; Sound.play('charge'); }
        else if (m === 'spit') { this.state = 'spitWarn'; this.timer = 0.8 * this.pace + 0.1; Sound.play('grumble'); }
        else if (m === 'minions') { this.state = 'minions'; this.timer = 0.7; Sound.play('grumble'); }
        else if (m === 'hands') {
            this.state = 'handsWarn'; this.timer = 0.4;
            Sound.play('rumble');
            this.handsToDrop = 1 + this.phase;
        }
    }

    // STONE HANDS: red circle first, then a fist slams down
    updateHands(dt, game) {
        const p = game.player, A = this.arena;
        if (this.handsToDrop > 0 && this.state !== 'crumble') {
            this.handT = (this.handT || 0) - dt;
            if (this.handT <= 0) {
                this.handsToDrop--;
                this.handT = 0.35;
                const first = this.hands.length === 0;
                this.hands.push({ x: clamp(p.x + (first ? 0 : rand(-90, 90)), A.x1 + 50, A.x2 - 50),
                                  y: clamp(p.y + (first ? 0 : rand(-70, 70)), A.y1 + 200, A.y2 - 40), t: 1.1 });
            }
        }
        for (const h of this.hands) {
            h.t -= dt;
            if (h.t <= 0 && !h.slammed) {
                h.slammed = true; h.after = 0.4;
                Sound.play('thud'); game.shake = Math.max(game.shake, 8);
                dust(h.x, h.y, 12);
                if (Math.hypot(p.x - h.x, p.y - h.y) < 55) p.hurt(1, h.x, h.y, game);
            }
            if (h.slammed) h.after -= dt;
        }
        this.hands = this.hands.filter((h) => !h.slammed || h.after > 0);
    }

    drawGround(ctx, time) {
        for (const h of this.hands) {
            if (h.slammed) continue;
            ctx.fillStyle = `rgba(255,50,40,${0.15 + Math.sin(time * 25) * 0.08})`;
            ctx.beginPath(); ctx.arc(h.x, h.y, 55, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(255,50,40,0.7)'; ctx.lineWidth = 3; ctx.stroke();
        }
    }

    // beams and falling fists go on top of everything
    drawAbove(ctx, game, time) {
        if (this.state === 'beamWarn' || this.state === 'beam') {
            this.eyePos.forEach((e, i) => drawLaser(ctx, e.x, e.y, this.beamA[i], this.beamLen(game, e, this.beamA[i]), this.state === 'beamWarn', time));
        }
        for (const h of this.hands) {
            const k = h.slammed ? 1 : Math.max(0, 1 - h.t / 1.1);
            const y = h.y - 30 - (1 - k * k) * 260;
            ctx.globalAlpha = h.slammed ? Math.max(0, h.after / 0.4) : Math.min(1, k * 2);
            rrect(ctx, h.x - 30, y - 34, 60, 46, 14, '#5d6a5f');
            for (let i = 0; i < 4; i++) rrect(ctx, h.x - 28 + i * 14, y - 44, 13, 16, 5, '#6e7d70');
            ctx.fillStyle = '#3f4a41'; ctx.fillRect(h.x - 26, y - 8, 52, 3);
            ctx.globalAlpha = 1;
        }
    }

    draw(ctx, time) {
        const x = this.x, y = this.y;
        const crack = this.hp < this.maxHp * 0.75 ? (this.hp < this.maxHp * 0.5 ? (this.hp < this.maxHp * 0.25 ? 3 : 2) : 1) : 0;
        const shake = this.state === 'crumble' ? rand(-4, 4) : (this.state === 'sleep' ? 0 : Math.sin(this.t * 2) * 1);
        ctx.save();
        ctx.translate(shake, 0);
        if (this.crumbled) ctx.globalAlpha = Math.max(0, 1 + this.timer);
        // the stone slab
        rrect(ctx, x - 160, y - 190, 320, 250, 40, '#3c4a40');
        rrect(ctx, x - 148, y - 180, 296, 230, 34, '#4f5f52');
        ctx.fillStyle = 'rgba(90,200,80,0.35)';                                    // moss
        ellipse(ctx, x - 110, y - 160, 30, 12, 'rgba(90,200,80,0.35)'); ellipse(ctx, x + 120, y + 20, 26, 10, 'rgba(90,200,80,0.35)');
        // angry brows
        ctx.fillStyle = '#2e3830';
        for (const side of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(x + side * 20, y - 112); ctx.lineTo(x + side * 95, y - 132); ctx.lineTo(x + side * 95, y - 118); ctx.lineTo(x + side * 22, y - 100);
            ctx.closePath(); ctx.fill();
        }
        // eyes
        const evil = this.phase >= 3 ? (Math.sin(time * 6) > 0 ? '#ff9f1c' : '#b48cff') : '#ff4d3a';
        for (const e of this.eyePos) {
            ellipse(ctx, e.x, e.y, 32, 20, '#1b221d');
            if (this.eyes > 0.05) {
                ctx.globalCompositeOperation = 'lighter';
                circle(ctx, e.x, e.y, 30 * this.eyes, evil + '55');
                ctx.globalCompositeOperation = 'source-over';
                ellipse(ctx, e.x, e.y, 26, 15 * this.eyes, evil);
                const p = game.player, la = angleTo(e, p);
                circle(ctx, e.x + Math.cos(la) * 8, e.y + Math.sin(la) * 4 * this.eyes, 6 * this.eyes, '#1b0b0b');
            }
            // stone eyelids
            const lid = 20 * (1 - this.eyes);
            ctx.fillStyle = '#5d6c60';
            ctx.fillRect(e.x - 32, e.y - 20, 64, lid);
            ctx.fillRect(e.x - 32, e.y + 20 - lid, 64, lid);
        }
        // nose
        ctx.fillStyle = '#44524a';
        ctx.beginPath(); ctx.moveTo(x, y - 82); ctx.lineTo(x - 20, y - 38); ctx.lineTo(x + 20, y - 38); ctx.closePath(); ctx.fill();
        // mouth
        const my = y + 2;
        if (this.mouth > 0.05) {
            ellipse(ctx, x, my, 70, 10 + 32 * this.mouth, '#140c10');
            ctx.globalCompositeOperation = 'lighter';
            ellipse(ctx, x, my + 6, 46, 18 * this.mouth, this.state === 'minions' ? 'rgba(180,90,255,0.4)' : 'rgba(90,220,80,0.4)');
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = '#d8d0c0';
            for (let i = -3; i <= 3; i++) {
                ctx.beginPath(); ctx.moveTo(x + i * 18 - 7, my - 8 - 22 * this.mouth); ctx.lineTo(x + i * 18 + 7, my - 8 - 22 * this.mouth); ctx.lineTo(x + i * 18, my + 6 - 22 * this.mouth); ctx.fill();
            }
        } else {
            ctx.strokeStyle = '#1b221d'; ctx.lineWidth = 8; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(x - 66, my + 10); ctx.quadraticCurveTo(x, my - 18, x + 66, my + 10); ctx.stroke();
        }
        // CRACKS - with something glowing inside...
        if (crack > 0) {
            const cracks = [
                [[x - 120, y - 170], [x - 95, y - 120], [x - 112, y - 70], [x - 90, y - 20]],
                [[x + 70, y - 180], [x + 90, y - 140], [x + 75, y - 100], [x + 110, y - 50], [x + 100, y + 20]],
                [[x - 30, y - 186], [x - 10, y - 150], [x - 34, y - 120]],
            ].slice(0, crack);
            for (const pts of cracks) {
                if (crack >= 3) {
                    ctx.strokeStyle = Math.sin(time * 5) > 0 ? 'rgba(255,140,40,0.9)' : 'rgba(180,90,255,0.9)';
                    ctx.lineWidth = 7;
                    ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke();
                }
                ctx.strokeStyle = '#141a16'; ctx.lineWidth = 3;
                ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke();
            }
        }
        if (this.vulnerable && Math.sin(time * 10) > 0.5) {
            const sp = this.state.startsWith('beam') ? this.eyePos[Math.floor(time * 4) % 2] : { x, y: my };
            sparkleBurst(sp.x + rand(-20, 20), sp.y + rand(-10, 10), '#ffe066', 1);
        }
        if (this.flash > 0) { ctx.globalAlpha = 0.45; rrect(ctx, x - 150, y - 180, 300, 230, 34, '#ffffff'); }
        ctx.restore();
    }
}
