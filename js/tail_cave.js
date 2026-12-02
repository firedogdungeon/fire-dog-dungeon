// ============================================================
//  TAIL_CAVE.JS - THE RUMBLY CAVERNS, the third (and last!)
//  cave in the Secret Tunnels. Something up in the ceiling is
//  SNORING. Every time it snores, rocks fall down. Hmm...
//
//    #  cave wall     .  floor     c  orange glowing mushrooms
//    ~  slime puddle (makes you SLOW... who sneezed?!)
//    o  big rocks     S  Flinty's Tunnel Cart (a SHOP!)
//    K  an ANCIENT CARVING (walk up + ENTER)
//    D  the door to the boss cave     P  where YOU start
//
//  Creatures:  b Crunchbug   g Glooblet   z Zipwing   r Grumblestone
//  People:     M Old Mossbeard   Y Mrs. Pudding   y Flinty
//              F where the GIANT TAIL hangs down from the ceiling
// ============================================================

const TAIL_1 = [
    '############################################',
    '######..............F.................######',
    '######..............................c.######',
    '######c...............................######',
    '######................................######',
    '######.....~~.................~~......######',
    '######................................######',
    '######......h....................h....######',
    '######................................######',
    '######c..............................c######',
    '####################DD######################',
    '####################..######################',
    '###########c......................c#########',
    '###########...M.....o.........b....#########',
    '###########..........b...r.........#########',
    '###########....~~...............g..##...K###',
    '###########..........h........o....##....###',
    '###########c...........z...........c.....###',
    '################.....#######################',
    '#######c..........Y...........c#############',
    '#######...S.y.......................########',
    '#######.........c.................h.########',
    '############...########...##################',
    '#.......b.......o......g.......z..##########',
    '#.P..........~~~............b.....##########',
    '#c......g..........r..........$...##########',
    '############################################',
];

const DOUG_LOOK = {
    skin: '#c9a24a', hair: '#c9a24a', hairStyle: 'bald', outfit: 'stripes', shirt: '#2fb5a0', accent: '#ffe066',
    pants: '#6b4a2a', shoes: '#b08a3a', hat: 'none', mustache: '#6b4a2a',
};

const TAIL_THEME = {
    tileChars: '#.c~oSKD',
    solid: '#oK',
    floor: '.',

    drawTile(ctx, L, t, tx, ty, px, py, time, gateHint) {
        const v = tileHash(tx, ty);
        if (t === '#') { this.drawWall(ctx, L, tx, ty, px, py, v, time); return; }
        if (t === 'K') { this.drawWall(ctx, L, tx, ty, px, py, v, time); this.drawCarving(ctx, px, py, time); return; }
        ctx.fillStyle = ['#3a2c22', '#372a20', '#3d2e24', '#392b21'][v % 4];
        ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.fillRect(px, py, TILE, 2); ctx.fillRect(px, py, 2, TILE);
        if (v % 6 === 0) circle(ctx, px + (v % 30) + 8, py + ((v >> 3) % 30) + 8, 3, 'rgba(255,190,120,0.12)');
        if (L.tile(tx, ty - 1) === '#') { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px, py, TILE, 10); }
        if (t === '~') CAVE_THEME.drawSlime(ctx, px, py, time, v);
        if (t === 'c') this.drawMushrooms(ctx, px, py, time, v);
        if (t === 'o') CAVE_THEME.drawRubble(ctx, px, py, v);
        if (t === 'S') this.drawCart(ctx, px, py, time);
        if (t === 'D') DUNGEON_THEME.drawDoor(ctx, L, px, py, time, gateHint);
    },

    drawWall(ctx, L, tx, ty, px, py, v, time) {
        ctx.fillStyle = '#1e1610';
        ctx.fillRect(px, py, TILE, TILE);
        if (L.tile(tx, ty + 1) === '#' || L.tile(tx, ty + 1) === 'K') return;
        const fy = py + TILE * 0.45;
        ctx.fillStyle = '#4a3626'; ctx.fillRect(px, fy, TILE, TILE * 0.55);
        ctx.fillStyle = '#634a34'; ctx.fillRect(px, fy, TILE, 4);
        ctx.fillStyle = '#3a2a1e';
        ctx.fillRect(px + (v % 3) * 12 + 4, fy + 8, 10, 3);
        ctx.strokeStyle = '#6b8a3a'; ctx.lineWidth = 2;                 // roots
        if (v % 4 === 0) { ctx.beginPath(); ctx.moveTo(px + 20, fy); ctx.quadraticCurveTo(px + 26, fy + 10, px + 22, fy + 22); ctx.stroke(); }
    },

    drawMushrooms(ctx, px, py, time, v) {
        const glow = 0.7 + Math.sin(time * 2 + v) * 0.3;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, px + 24, py + 26, 38, `rgba(255,170,80,${0.12 * glow})`);
        ctx.globalCompositeOperation = 'source-over';
        for (const [ox, oy, s] of [[-10, 6, 7], [4, 0, 10], [14, 8, 6]]) {
            ctx.fillStyle = '#f0dcc0'; ctx.fillRect(px + 24 + ox - 2, py + 24 + oy, 4, s);
            ctx.fillStyle = `rgba(255,160,70,${0.7 + glow * 0.3})`;
            ctx.beginPath(); ctx.arc(px + 24 + ox, py + 24 + oy, s, Math.PI, 0); ctx.fill();
        }
    },

    // Flinty's Tunnel Cart. Flint's Shops are EVERYWHERE now. It's a franchise!
    drawCart(ctx, px, py, time) {
        rrect(ctx, px - 6, py + 4, TILE + 12, 30, 4, '#8a5a2a');
        ctx.fillStyle = '#c0392b';
        for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#f2efe6' : '#c0392b'; ctx.fillRect(px - 6 + i * 12, py - 8, 12, 12); }
        circle(ctx, px + 4, py + 38, 6, '#2b1d12'); circle(ctx, px + 44, py + 38, 6, '#2b1d12');
        outlinedText(ctx, 'FLINT\'S', px + 24, py + 14, 9, '#ffe066');
        outlinedText(ctx, 'tunnel cart', px + 24, py + 25, 7, '#ffffff');
        const bob = Math.sin(time * 5) * 3;
        ctx.fillStyle = 'rgba(255,224,102,0.8)';
        ctx.beginPath(); ctx.moveTo(px + 16, py - 22 + bob); ctx.lineTo(px + 32, py - 22 + bob); ctx.lineTo(px + 24, py - 12 + bob); ctx.fill();
    },

    // a circle like a CLOCK... and every arrow points BACKWARDS.
    drawCarving(ctx, px, py, time) {
        const glow = 0.25 + Math.sin(time * 2) * 0.12;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, px + 24, py + 32, 26, `rgba(255,200,120,${glow * 0.4})`);
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = `rgba(255,210,150,${0.5 + glow})`; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(px + 24, py + 33, 11, 0, 7); ctx.stroke();
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI / 2 + 0.4;
            const x = px + 24 + Math.cos(a) * 11, y = py + 33 + Math.sin(a) * 11;
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a - 2.2) * 5, y + Math.sin(a - 2.2) * 5); ctx.stroke();
        }
        ctx.beginPath(); ctx.ellipse(px + 24, py + 34, 4, 2.5, 0, 0, 7); ctx.stroke();
    },
};

// ------------------------------------------------------------
// CRUNCHBUG: a shiny cave beetle that skitters around FAST.
// Steve thinks they're a SNACK. (Gross, Steve.)
class Crunchbug extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 12; this.hp = this.maxHp = 2;
        this.coinDrop = [0, 2];
        this.turnT = 0; this.a = rand(0, 6);
    }
    update(dt, game) {
        this.noticePlayer(game, 260);
        this.turnT -= dt;
        if (this.turnT <= 0) {
            this.turnT = rand(0.3, 0.7);
            this.a = this.aggro ? angleTo(this, game.player) + rand(-0.9, 0.9) : rand(0, Math.PI * 2);
        }
        const s = this.aggro ? 190 : 70;
        this.vx = Math.cos(this.a) * s; this.vy = Math.sin(this.a) * s;
        if (this.physics(dt, game)) this.turnT = 0;
    }
    die(game) {
        this.dead = true;
        poof(this.x, this.y, 0.6, ['#7fd3ff', '#2fb5a0', '#ffe066']);
        Sound.play('poof');
        game.dropLoot(this);
        // Steve... no. STEVE. Don't eat that.
        const steve = game.allies.find((a) => a.id === 'lizard' && !a.down);
        if (steve && dist(steve, this) < 240 && Math.random() < 0.35) {
            Sound.play('crunch');
            FloatText.add(steve.x, steve.y - 54, pick(['*SHLURP* *crunch crunch* Mmm!', 'Waste not, want not! *crunch*', 'Ooh, a crunchy one!']), '#b6ff9e', 14);
            const dana = game.allies.find((a) => a.id === 'dana' && !a.down);
            if (dana && Math.random() < 0.5) FloatText.add(dana.x, dana.y - 54, pick(['...Ew.', 'STEVE.', 'I did not need to see that.']), '#9be7ff', 14);
        }
    }
    draw(ctx, time) {
        ellipse(ctx, this.x, this.y + 8, 11, 4, 'rgba(0,0,0,0.3)');
        ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.a + Math.PI / 2);
        ctx.strokeStyle = '#1b1b2f'; ctx.lineWidth = 2;
        for (const s of [-1, 1]) for (let i = -1; i <= 1; i++) {
            const k = Math.sin(time * 30 + i) * 3;
            ctx.beginPath(); ctx.moveTo(s * 6, i * 5); ctx.lineTo(s * 13, i * 6 + k); ctx.stroke();
        }
        ellipse(ctx, 0, 0, 9, 12, '#2fb5a0');
        ctx.strokeStyle = '#1b6a5e'; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 11); ctx.stroke();
        ellipse(ctx, -3, -4, 3, 4, 'rgba(255,255,255,0.4)');
        circle(ctx, 0, -12, 5, '#1b4a44');
        circle(ctx, -2, -14, 1.5, '#ffe066'); circle(ctx, 2, -14, 1.5, '#ffe066');
        ctx.restore();
        this.drawFlash(ctx, 10, 12);
    }
}

// ------------------------------------------------------------
// FALLING ROCKS: every time the big snore rumbles, rocks fall!
// Red circle = a rock is coming. MOVE!
class FallingRocks {
    constructor() { this.list = []; this.rumbleT = rand(6, 9); }
    update(dt, game, on) {
        const p = game.player;
        this.rumbleT -= dt;
        if (on && this.rumbleT <= 0) {
            this.rumbleT = rand(8, 12);
            game.shake = Math.max(game.shake, 6);
            Sound.play('snore');
            FloatText.add(p.x, p.y - 90, pick(['*SNOOOOORE*', '*SNRRRK... ZZZ*', '*RUMBLE RUMBLE*']), '#ffd0a8', 16);
            for (let i = 0; i < 3; i++) this.drop(game, p.x + (i ? rand(-160, 160) : 0), p.y + (i ? rand(-120, 120) : 0));
        }
        for (const r of this.list) {
            r.t -= dt;
            if (r.t <= 0 && !r.done) {
                r.done = true;
                dust(r.x, r.y, 10); Sound.play('thud');
                hitCircle(game, r.x, r.y, 40, 1);
            }
        }
        this.list = this.list.filter((r) => !r.done);
    }
    drop(game, x, y) {
        const L = game.level;
        if (L.isSolid(Math.floor(x / TILE), Math.floor(y / TILE))) return;
        this.list.push({ x, y, t: 1.2 });
    }
    drawGround(ctx, time) { for (const r of this.list) drawWarnCircle(ctx, r.x, r.y, 40, time); }
    drawAbove(ctx) {
        for (const r of this.list) {
            const k = 1 - r.t / 1.2, y = r.y - (1 - k * k) * 300;
            ctx.globalAlpha = Math.min(1, k * 3);
            ellipse(ctx, r.x, y - 10, 15, 12, '#6e5a48'); ellipse(ctx, r.x - 4, y - 14, 6, 4, '#8a745e');
            ctx.globalAlpha = 1;
        }
    }
}

// ------------------------------------------------------------
// UNCLE DOUG'S TAIL. Uncle Doug is stuck in a hole in the ceiling
// (it runs in the family). Only his TAIL hangs down. He's half
// asleep, and his tail SWATS anything that moves!
//   SLAM    - red circle, then WHAM! The tail gets STUCK in the
//             floor for a moment... that's when you BONK it!
//   SWEEP   - a red stripe: the tail swings across the cave.
//             Get closer to the hole, or farther away!
//   SNEEZE  - "AH... AH... AHHH-CHOO!" Slime rains down.
//   BUGS    - the ceiling shakes and Crunchbugs fall out
//   TAIL TIME! - at the end, his tail FALLS OFF (lizards do that!)
//             and goes wild on its own. Then it grows back...
const TAIL_MOVES = {
    1: ['slam', 'sweep', 'slam', 'sneeze'],
    2: ['slam', 'sweep', 'bugs', 'slam', 'sneeze', 'sweep'],
    3: ['slam2', 'sweep', 'sneeze', 'slam2', 'bugs', 'sweep'],
};
const DOUG_OUCH = ['OW!', 'HEY!', 'That TICKLES!', 'Quit it!', 'OOF!', 'Hee hee... I mean, OW!'];

class DougTail extends Monster {
    constructor(x, y, arena) {
        super(x, y);
        this.ax = x; this.ay = arena.y1 + 6;          // the hole in the ceiling
        this.r = 28;
        this.hp = this.maxHp = SETTINGS.dougHealth;
        this.isBoss = true;
        this.countsForGate = false;
        this.knockResist = 0;
        this.touchDamage = 0;
        this.coinDrop = [25, 25];
        this.arena = arena;
        this.state = 'sleep'; this.timer = 0;
        this.phase = 1; this.moves = 0;
        this.tip = { x: x, y: this.ay + 250 };
        this.x = this.tip.x; this.y = this.tip.y;
        this.grow = 1;                 // 1 = full tail, 0 = just a stump
        this.target = null;
        this.sweep = null; this.slamsLeft = 0;
        this.blobs = [];
        this.loose = null;
        this.clangT = 0; this.ouchT = 0;
        this.stuckSaid = false;
        this.doug = null;              // Uncle Doug himself, falling out at the end
        this.done = false;
        this.zzT = 0;
    }
    get pace() { return [1, 1, 0.85, 0.72][this.phase]; }
    get vulnerable() { return this.state === 'stuck' || this.state === 'loose'; }
    canBeHit() { return !this.dead && !['sleep', 'pop', 'fall', 'regrow', 'drop'].includes(this.state); }
    canTouch() { return false; }
    wake() { this.state = 'idle'; this.timer = 1.5; Sound.play('rumble'); }
    voice(text, size = 18) { FloatText.add(this.ax, this.ay + 40, text, '#ffd0a8', size); }

    takeHit(dmg, angle, knock, game) {
        if (!this.canBeHit()) return;
        if (!this.vulnerable && dmg < SETTINGS.specialDamage) {
            if (this.clangT <= 0) {
                this.clangT = 2.5;
                Sound.play('bonk');
                FloatText.add(this.x, this.y - 40, 'Too wiggly! Wait till it gets STUCK in the floor!', '#ffd0a8', 15);
            }
            return;
        }
        this.hp = Math.max(0, this.hp - dmg);
        this.flash = 0.12;
        // the loose tail can only take him so far... then it grows back, and you finish the job
        if (this.state === 'loose' && this.hp < this.maxHp * 0.15) { this.hp = Math.ceil(this.maxHp * 0.15); this.timer = 0; }
        if (this.ouchT <= 0) { this.ouchT = 1.2; this.voice(pick(DOUG_OUCH), 16); }
        if (this.hp <= 0) {
            this.state = 'pop'; this.timer = 1.8;
            this.loose = null; this.blobs = []; this.grow = Math.max(this.grow, 0.3);
            Sound.play('crash'); game.shake = 14;
            this.voice('WHOA WHOA WHOA-', 20);
        }
    }

    moveTip(tx, ty, k, dt) {
        const f = 1 - Math.exp(-k * dt);
        this.tip.x += (tx - this.tip.x) * f; this.tip.y += (ty - this.tip.y) * f;
    }

    update(dt, game) {
        const p = game.player, A = this.arena;
        this.t += dt; this.flash -= dt; this.timer -= dt; this.clangT -= dt; this.ouchT -= dt; this.zzT -= dt;
        this.updateBlobs(dt, game);

        const want = this.hp > this.maxHp * 0.66 ? 1 : this.hp > this.maxHp * 0.33 ? 2 : 3;
        if (want > this.phase && (this.state === 'idle' || this.state === 'stuck')) {
            this.phase = want;
            game.shake = 10;
            if (want === 2) { this.voice('OKAY! NOW I\'M AWAKE! AND GRUMPY!', 20); Sound.play('rumble'); this.state = 'idle'; this.timer = 1; }
            else {
                // TAIL TIME! It pops right off...
                this.state = 'drop'; this.timer = 1.2;
                this.voice('MY TAIL! IT FELL OFF! ...It does that. GET \'EM, TAIL!', 18);
                Sound.play('tongue');
                const steve = game.allies.find((a) => a.id === 'lizard');
                if (steve) FloatText.add(steve.x, steve.y - 54, 'Just like mine! It runs in the family!', '#b6ff9e', 14);
            }
        }

        const ground = (y) => clamp(y, A.y1 + 140, A.y2 - 30);
        switch (this.state) {
            case 'sleep':
                this.moveTip(this.ax + Math.sin(this.t * 0.8) * 30, this.ay + 240, 2, dt);
                if (this.zzT <= 0) { this.zzT = 1.6; FloatText.add(this.ax + 30, this.ay + 20, 'Z z z', '#ffffff', 14); }
                break;
            case 'idle':
                this.moveTip(this.ax + Math.sin(this.t * 1.3) * 170, this.ay + 270 + Math.sin(this.t * 2.1) * 40, 3, dt);
                if (this.timer <= 0) this.chooseMove(game);
                break;
            case 'slamWarn':
                if (this.timer > 0.3) this.target = { x: clamp(p.x, A.x1 + 50, A.x2 - 50), y: ground(p.y) };
                this.moveTip(this.target.x, this.target.y - 170, 6, dt);
                if (this.timer <= 0) { this.state = 'slam'; this.timer = 0.12; }
                break;
            case 'slam':
                this.moveTip(this.target.x, this.target.y, 40, dt);
                if (this.timer <= 0) {
                    this.tip.x = this.target.x; this.tip.y = this.target.y;
                    Sound.play('thud'); game.shake = Math.max(game.shake, 12);
                    dust(this.tip.x, this.tip.y, 16);
                    hitCircle(game, this.tip.x, this.tip.y, 66, 1);
                    this.state = 'stuck'; this.timer = [0, 1.9, 1.6, 1.25][this.phase];
                    if (!this.stuckSaid) { this.stuckSaid = true; FloatText.add(this.tip.x, this.tip.y - 50, 'It\'s STUCK! BONK IT!', '#ffe066', 20); }
                }
                break;
            case 'stuck':
                this.tip.x = this.target.x + Math.sin(this.t * 30) * 3;
                if (this.timer <= 0) {
                    if (this.slamsLeft > 0) { this.slamsLeft--; this.state = 'slamWarn'; this.timer = 0.75 * this.pace; Sound.play('jump'); }
                    else { this.state = 'idle'; this.timer = 1.1 * this.pace; }
                }
                break;
            case 'sweepWarn': {
                const S = this.sweep;
                this.moveTip(this.ax + Math.cos(S.a0) * S.R, this.ay + Math.sin(S.a0) * S.R, 6, dt);
                if (this.timer <= 0) { this.state = 'sweep'; this.timer = 0.85 * this.pace; S.hit = new Set(); Sound.play('whoosh'); }
                break;
            }
            case 'sweep': {
                const S = this.sweep, k = 1 - Math.max(0, this.timer) / (0.85 * this.pace);
                const a = S.a0 + (S.a1 - S.a0) * k;
                this.tip.x = this.ax + Math.cos(a) * S.R; this.tip.y = this.ay + Math.sin(a) * S.R;
                for (const w of [p, ...partyFriends(game)]) {
                    if (S.hit.has(w) || dist(w, this.tip) > 46 + w.r * 0.5) continue;
                    S.hit.add(w);
                    if (w === p) p.hurt(1, this.ax, this.ay, game); else hurtFriend(w, 1, this.ax, this.ay, game);
                }
                if (this.timer <= 0) {
                    if (S.again) { this.startSweep(game, true); }
                    else { this.state = 'idle'; this.timer = 1.0 * this.pace; }
                }
                break;
            }
            case 'sneezeWarn':
                this.moveTip(this.ax + Math.sin(this.t * 6) * 60, this.ay + 200, 4, dt);
                if (this.timer <= 0) {
                    this.voice('AHHHH-CHOOOO!!', 24);
                    Sound.play('sneeze'); game.shake = 8;
                    const n = 4 + this.phase * 2;
                    for (let i = 0; i < n; i++) {
                        const tx = i === 0 ? p.x : rand(A.x1 + 50, A.x2 - 50), ty = i === 0 ? p.y : rand(A.y1 + 150, A.y2 - 30);
                        this.blobs.push({ sx: this.ax, sy: this.ay + 20, tx, ty, k: -i * 0.08 });
                    }
                    this.state = 'idle'; this.timer = 1.6 * this.pace;
                }
                break;
            case 'bugs':
                this.moveTip(this.ax + Math.sin(this.t * 14) * 120, this.ay + 220, 6, dt);
                if (this.timer <= 0) {
                    this.voice('*SCRATCH SCRATCH* Ugh, these BUGS!', 16);
                    Sound.play('rumble'); game.shake = 10;
                    for (let i = 0; i < 2; i++) {
                        const b = new Crunchbug(rand(A.x1 + 80, A.x2 - 80), rand(A.y1 + 160, A.y2 - 40));
                        b.aggro = true; b.countsForGate = false; b.coinDrop = [0, 1];
                        game.enemies.push(b); poof(b.x, b.y, 0.5, ['#2fb5a0', '#ffe066']);
                    }
                    for (let i = 0; i < 3; i++) game.rocks.drop(game, p.x + (i ? rand(-150, 150) : 0), p.y + (i ? rand(-100, 100) : 0));
                    this.state = 'idle'; this.timer = 1.5 * this.pace;
                }
                break;
            case 'drop':
                // the tail falls off and lands on the floor...
                this.moveTip(this.tip.x, ground(this.tip.y + 60), 5, dt);
                if (this.timer <= 0) {
                    this.loose = { x: this.tip.x, y: this.tip.y, a: angleTo(this.tip, p), trail: [], flopT: 1.5, flop: 0, hit: 0 };
                    this.grow = 0.12;
                    this.state = 'loose'; this.timer = 10;
                    Sound.play('bonk');
                    game.showBanner('TAIL TIME!', 'The tail fell off and it\'s going WILD! Bonk it!', 2.5);
                }
                break;
            case 'loose': {
                const L = this.loose;
                L.flopT -= dt; L.flop -= dt; L.hit -= dt;
                if (L.flopT <= 0) { L.flopT = rand(1.3, 1.9); L.flop = 0.7; FloatText.add(L.x, L.y - 30, '*flop*', '#ffd0a8', 13); }
                if (L.flop <= 0) {
                    L.a += clamp(angleDiff(L.a, angleTo(L, p)), -3 * dt, 3 * dt) + Math.sin(this.t * 9) * 0.08;
                    const s = 215;
                    L.x += Math.cos(L.a) * s * dt; L.y += Math.sin(L.a) * s * dt;
                    if (L.x < A.x1 + 30 || L.x > A.x2 - 30) { L.a = Math.PI - L.a; L.x = clamp(L.x, A.x1 + 30, A.x2 - 30); }
                    if (L.y < A.y1 + 120 || L.y > A.y2 - 25) { L.a = -L.a; L.y = clamp(L.y, A.y1 + 120, A.y2 - 25); }
                }
                L.trail.unshift({ x: L.x, y: L.y });
                if (L.trail.length > 16) L.trail.pop();
                if (L.flop <= 0 && L.hit <= 0) {
                    for (const w of [p, ...partyFriends(game)]) {
                        if (dist(w, L) > 26 + w.r) continue;
                        L.hit = 0.6;
                        if (w === p) p.hurt(1, L.x, L.y, game); else hurtFriend(w, 1, L.x, L.y, game);
                    }
                }
                this.tip.x = L.x; this.tip.y = L.y;
                if (this.timer <= 0) {
                    poof(L.x, L.y, 0.8, ['#c98a3c', '#ffe066']);
                    this.loose = null;
                    this.state = 'regrow'; this.timer = 1.6;
                    this.voice('*pop* Ahh, it grew back. Good as new!', 16);
                    Sound.play('powerup');
                }
                break;
            }
            case 'regrow':
                this.grow = Math.min(1, this.grow + dt / 1.4);
                this.tip.x = this.ax + Math.sin(this.t) * 40; this.tip.y = this.ay + 30 + this.grow * 220;
                if (this.timer <= 0) { this.grow = 1; this.state = 'idle'; this.timer = 0.8; }
                break;
            case 'pop':
                this.moveTip(this.tip.x, ground(A.y2), 3, dt);
                if (this.timer <= 0) {
                    this.state = 'fall'; this.timer = 1.0;
                    this.doug = { x: this.ax, y: this.ay - 40, vy: 0, landY: (A.y1 + A.y2) / 2 + 30 };
                    Sound.play('jump');
                    FloatText.add(this.ax, this.ay + 20, '*POP!*', '#ffffff', 26);
                }
                break;
            case 'fall': {
                const D = this.doug;
                if (!D.landed) {
                    D.vy += 1400 * dt; D.y += D.vy * dt;
                    if (D.y >= D.landY) { D.y = D.landY; D.landed = true; Sound.play('thud'); game.shake = 18; dust(D.x, D.y + 10, 24); }
                }
                if (D.landed && this.timer <= 0) this.done = true;
                break;
            }
        }
        if (this.state !== 'loose') { this.x = this.tip.x; this.y = this.tip.y; }
        else { this.x = this.loose.x; this.y = this.loose.y; }
    }

    startSweep(game, second) {
        const p = game.player, maxR = this.arena.y2 - this.ay - 20;
        const R = clamp(Math.hypot(p.x - this.ax, p.y - this.ay), 170, maxR);
        const leftFirst = second ? this.sweep.a0 < this.sweep.a1 === false : Math.random() < 0.5;
        const a0 = leftFirst ? Math.PI - 0.12 : 0.12, a1 = leftFirst ? 0.12 : Math.PI - 0.12;
        this.sweep = { R: second ? clamp(R + (Math.random() < 0.5 ? -120 : 120), 170, maxR) : R, a0, a1, again: !second && this.phase >= 2 };
        this.state = 'sweepWarn'; this.timer = (second ? 0.75 : 1.05) * this.pace;
        Sound.play('charge');
    }

    chooseMove(game) {
        const m = TAIL_MOVES[this.phase][this.moves++ % TAIL_MOVES[this.phase].length];
        if (m === 'slam' || m === 'slam2') { this.state = 'slamWarn'; this.timer = 1.0 * this.pace; this.slamsLeft = m === 'slam2' ? 1 : 0; this.target = { x: game.player.x, y: game.player.y }; Sound.play('jump'); }
        else if (m === 'sweep') this.startSweep(game, false);
        else if (m === 'sneeze') { this.state = 'sneezeWarn'; this.timer = 1.4 * this.pace; this.voice('AH... AHH... AHHHH...', 18); }
        else if (m === 'bugs') { this.state = 'bugs'; this.timer = 0.9; Sound.play('grumble'); }
    }

    // Uncle Doug's sneeze slime (it's a family thing)
    updateBlobs(dt, game) {
        const L = game.level;
        for (const b of this.blobs) {
            b.k += dt / 1.1;
            if (b.k >= 1 && !b.done) {
                b.done = true;
                for (let i = 0; i < 10; i++) Particles.add({ x: b.tx, y: b.ty, vx: rand(-120, 120), vy: rand(-120, 60), life: 0.4, size: 4, color: pick(['#59d14f', '#8ff07a']), drag: 3 });
                Sound.play('bonk');
                hitCircle(game, b.tx, b.ty, 42, 1);
                const tx = Math.floor(b.tx / TILE), ty = Math.floor(b.ty / TILE);
                if (L.tile(tx, ty) === '.' && Math.random() < 0.4) L.tiles[ty][tx] = '~';
            }
        }
        this.blobs = this.blobs.filter((b) => !b.done);
    }

    drawGround(ctx, time) {
        if (this.state === 'slamWarn') drawWarnCircle(ctx, this.target.x, this.target.y, 66, time);
        if (this.state === 'sweepWarn') {
            const S = this.sweep;
            ctx.strokeStyle = `rgba(255,50,40,${0.22 + Math.sin(time * 25) * 0.08})`;
            ctx.lineWidth = 92;
            ctx.beginPath(); ctx.arc(this.ax, this.ay, S.R, Math.min(S.a0, S.a1), Math.max(S.a0, S.a1)); ctx.stroke();
            ctx.strokeStyle = 'rgba(255,50,40,0.7)'; ctx.lineWidth = 2;
            for (const rr of [S.R - 46, S.R + 46]) { ctx.beginPath(); ctx.arc(this.ax, this.ay, rr, Math.min(S.a0, S.a1), Math.max(S.a0, S.a1)); ctx.stroke(); }
        }
        for (const b of this.blobs) if (b.k > 0) drawWarnCircle(ctx, b.tx, b.ty, 42, time);
        if (this.state === 'stuck') {
            ellipse(ctx, this.tip.x, this.tip.y + 6, 34, 12, '#2a1e14');
            ellipse(ctx, this.tip.x, this.tip.y + 4, 26, 8, '#1a120c');
        }
    }

    draw() { /* the tail is drawn in drawAbove, because it comes down from the ceiling */ }

    // the ceiling hole, Doug's dangling feet, the tail, the slime blobs
    drawAbove(ctx, game, time) {
        const ax = this.ax, ay = this.ay;
        // the hole
        ellipse(ctx, ax, ay + 18, 92, 34, '#120c08');
        ctx.strokeStyle = '#5a4430'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.ellipse(ax, ay + 18, 92, 34, 0, 0, Math.PI * 2); ctx.stroke();
        if (this.state !== 'fall' && !this.done) {
            // Uncle Doug's feet, dangling. Wiggle wiggle.
            for (const s of [-1, 1]) {
                const wig = Math.sin(time * 5 + s) * 4;
                ellipse(ctx, ax + s * 48, ay + 30, 12, 18, '#c9a24a');
                for (let i = -1; i <= 1; i++) ellipse(ctx, ax + s * 48 + i * 6 + wig, ay + 48, 3.5, 5, '#b08a3a');
            }
        }
        // the TAIL
        if (this.state !== 'fall' && !this.done) this.drawTailFrom(ctx, time);
        if (this.loose) this.drawLoose(ctx, time);
        // Uncle Doug, falling out of the ceiling
        if (this.doug) {
            const D = this.doug;
            ctx.save(); ctx.translate(D.x, D.y); ctx.scale(1.8, 1.8);
            drawLizard(ctx, 0, 0, { facing: Math.PI / 2, look: DOUG_LOOK, tailColor: '#b08a3a', lying: !D.landed }, time);
            ctx.restore();
            if (D.landed) drawDizzyStars(ctx, D.x, D.y - 70, time, '#ffe066');
        }
        // sneeze slime in the air
        for (const b of this.blobs) {
            if (b.k <= 0) continue;
            const x = b.sx + (b.tx - b.sx) * b.k, y = b.sy + (b.ty - b.sy) * b.k - Math.sin(b.k * Math.PI) * 140;
            circle(ctx, x, y, 8, '#59d14f'); circle(ctx, x - 2, y - 2, 3, '#d8ffd0');
        }
    }

    drawTailFrom(ctx, time) {
        const ax = this.ax, ay = this.ay + 18;
        const len = this.grow;
        const tx = ax + (this.tip.x - ax) * len, ty = ay + (this.tip.y - ay) * len;
        const cx = ax + (tx - ax) * 0.2 + Math.sin(this.t * 2) * 30, cy = ay + (ty - ay) * 0.6 + 40;
        const N = 26;
        for (let i = 0; i <= N; i++) {
            const k = i / N, u = 1 - k;
            const x = u * u * ax + 2 * u * k * cx + k * k * tx, y = u * u * ay + 2 * u * k * cy + k * k * ty;
            const r = 30 - 18 * k;
            circle(ctx, x, y + 3, r, 'rgba(0,0,0,0.25)');
            circle(ctx, x, y, r, i % 4 === 0 ? '#8a5a2a' : '#c98a3c');
            circle(ctx, x - r * 0.3, y - r * 0.3, r * 0.35, 'rgba(255,230,170,0.25)');
        }
        if (len >= 0.99) {
            ctx.fillStyle = '#8a5a2a';                         // the pointy tip
            const a = Math.atan2(ty - cy, tx - cx);
            ctx.beginPath(); ctx.moveTo(tx + Math.cos(a) * 22, ty + Math.sin(a) * 22);
            ctx.lineTo(tx + Math.cos(a + 1.6) * 12, ty + Math.sin(a + 1.6) * 12); ctx.lineTo(tx + Math.cos(a - 1.6) * 12, ty + Math.sin(a - 1.6) * 12); ctx.fill();
        }
        if (this.flash > 0) { ctx.globalAlpha = 0.6; circle(ctx, tx, ty, 18, '#ffffff'); ctx.globalAlpha = 1; }
        if (this.state === 'stuck' && Math.sin(time * 10) > 0.3) sparkleBurst(tx + rand(-14, 14), ty - 10, '#ffe066', 1);
    }

    drawLoose(ctx, time) {
        const T = this.loose.trail;
        for (let i = T.length - 1; i >= 0; i--) {
            const k = i / 16, r = 16 - 9 * k, wig = Math.sin(time * 20 + i) * (this.loose.flop > 0 ? 6 : 2);
            circle(ctx, T[i].x + wig, T[i].y + 3, r, 'rgba(0,0,0,0.25)');
            circle(ctx, T[i].x + wig, T[i].y, r, i % 4 === 0 ? '#8a5a2a' : '#c98a3c');
        }
        if (this.flash > 0) { ctx.globalAlpha = 0.6; circle(ctx, this.loose.x, this.loose.y, 18, '#ffffff'); ctx.globalAlpha = 1; }
    }
}

// ============================================================
// THE RUMBLY CAVERNS - the rules for this cave
//   1. something up in the ceiling SNORES. Rocks fall!
//   2. a little mushroom village in the middle (safe!) with a SHOP
//   3. the GIANT TAIL. Steve knows whose tail that is...
//   4. Uncle Doug shows you the way OUT of the tunnels!
const TAIL_AREA = {
    node: 'tailcave',
    map: 'tunnels',
    look: 'cave',
    winStory: 'tailAfter',

    setup(game) {
        const L = game.level = new Level(TAIL_1, TAIL_THEME);
        L.doorLocked = false;
        game.bossFight = false; game.bossDefeated = false; game.winTimer = 0;
        game.rocks = new FallingRocks();
        game.carvingSpot = null;
        const people = { M: ['mossbeard', 'mossbeardTalk'], Y: ['pudding', 'puddingTalk'], y: ['flinty', 'flintyTalk'] };
        for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) {
            if (L.tiles[ty][tx] === 'K') game.carvingSpot = { x: (tx + 0.5) * TILE, y: (ty + 0.5) * TILE, id: 'carving3' };
        }
        for (const m of L.monsterSpawns) {
            if (people[m.kind]) { const n = new NPC(m.x, m.y, people[m.kind][0]); n.story = people[m.kind][1]; game.npcs.push(n); continue; }
            switch (m.kind) {
                case 'b': game.enemies.push(new Crunchbug(m.x, m.y)); break;
                case 'g': game.enemies.push(new Glooblet(m.x, m.y)); break;
                case 'z': game.enemies.push(new Zipwing(m.x, m.y)); break;
                case 'r': game.enemies.push(new Grumblestone(m.x, m.y)); break;
            }
        }
        game.pickups = L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
        this.makeBoss(game);
    },

    makeBoss(game) {
        const L = game.level;
        game.tail = new DougTail(L.bossSpawn.x, L.bossSpawn.y, L.arena);
        game.enemies.push(game.tail);
    },

    onEnter(game) {
        const banner = () => game.showBanner('THE RUMBLY CAVERNS', 'Something up there is SNORING...', 3);
        if (!game.progress.seen.tailArrive) {
            game.progress.seen.tailArrive = true;
            Dialog.start(STORY.tailArrive, banner);
        } else banner();
    },

    retry(game) {
        if (game.checkpoint !== 'boss') return false;
        const L = game.level, old = game.player;
        game.makeHero({ x: L.doorCheckpoint.x, y: L.arena.y2 + TILE * 3.5 });
        game.player.special = old.special;
        for (const a of game.allies) a.teleportTo(game.player);
        game.enemies = game.enemies.filter((e) => e !== game.tail && !L.inArena(e.x, e.y));
        this.makeBoss(game);
        game.rocks.list = [];
        L.doorLocked = false;
        game.bossFight = false;
        game.shots = [];
        Particles.list = []; FloatText.list = [];
        game.snapCamera();
        game.state = 'play';
        game.showBanner('TRY AGAIN!', 'Uncle Doug\'s tail is waiting...', 2.5);
        return true;
    },

    update(game, dt) {
        const L = game.level, p = game.player, T = game.tail;
        if (L.tileAt(p.x, p.y) === '~') p.slowT = 0.15;
        // rocks fall when he snores (but not in the little village, and not after he's free)
        const nearVillage = game.npcs.some((n) => dist(n, p) < 330);
        game.rocks.update(dt, game, !game.bossFight && !game.bossDefeated && !nearVillage);

        this.handleTalk(game);
        if (L.tileAt(p.x, p.y) === 'S') { game.openShop(); return; }

        if (!game.bossFight && !game.bossDefeated && L.inArena(p.x, p.y, p.r + 2)) {
            game.bossFight = true;
            game.checkpoint = 'boss';
            L.doorLocked = true;
            game.rocks.list = [];
            if (!L.inArena(game.dog.x, game.dog.y)) { game.dog.x = p.x - 30; game.dog.y = p.y + 10; }
            for (const a of game.allies) if (!L.inArena(a.x, a.y)) { a.x = p.x + 30; a.y = p.y + 10; }
            game.shake = 10;
            Dialog.start(STORY.dougBoss, () => T.wake());
        }
        if (game.bossFight && T.done && !game.bossDefeated) {
            game.bossDefeated = true;
            game.bossFight = false;
            for (const e of game.enemies) if (!e.dead && e !== T) { e.dead = true; poof(e.x, e.y, 0.6); }
            game.dropLoot({ ...T, x: T.doug.x, y: T.doug.y + 30 });
            Sound.play('win');
            Dialog.start(STORY.dougDefeated, () => {
                const pr = game.progress;
                if (!pr.seen.dougScale) {
                    pr.seen.dougScale = true;
                    p.maxHp++; p.hp = p.maxHp;        // (game.js adds this heart every time you play)
                    Sound.play('powerup');
                    game.showBanner('UNCLE DOUG\'S LUCKY SCALE!', '+1 heart, forever!', 3);
                }
                L.doorLocked = false; game.winTimer = 3;
            });
        }
        if (game.bossDefeated && game.winTimer > 0) {
            game.winTimer -= dt;
            if (game.winTimer <= 0) game.areaComplete();
        }
    },

    handleTalk(game) {
        const p = game.player;
        game.prompt = null;
        for (const n of game.npcs) {
            if (dist(n, p) > 64) continue;
            game.prompt = { x: n.x, y: n.y - 52, text: 'ENTER = talk' };
            if (Input.hit('enter')) {
                if (n.story === 'puddingTalk' && !game.progress.seen.stevePie && game.progress.party.includes('lizard')) {
                    Dialog.start(STORY.puddingPie, () => { game.progress.seen.stevePie = true; game.save(); });
                } else Dialog.start(STORY[n.story]);
            }
            return;
        }
        const k = game.carvingSpot;
        if (k && dist(k, p) < 80) {
            game.prompt = { x: k.x, y: k.y + 40, text: 'ENTER = look at the carving' };
            if (Input.hit('enter')) readCarving(game, k.id);
        }
    },

    gateHint(game) { return !game.bossFight && !game.bossDefeated; },

    cameraTarget(game) {
        if (!game.bossFight) return null;
        const A = game.level.arena;
        return { x: clamp(game.player.x - VIEW_W / 2, A.x1 - TILE, A.x2 + TILE - VIEW_W), y: 0 };
    },

    drawGround(ctx, game) {
        game.rocks.drawGround(ctx, game.time);
        if (game.tail && !game.tail.dead) game.tail.drawGround(ctx, game.time);
    },
    drawAbove(ctx, game) {
        game.rocks.drawAbove(ctx);
        if (game.tail && (game.bossFight || game.bossDefeated)) game.tail.drawAbove(ctx, game, game.time);
    },

    goal(game) {
        if (game.bossDefeated) return 'Uncle Doug is FREE!';
        if (game.bossFight) return 'Bonk the tail when it gets STUCK!';
        return 'Find out what\'s snoring...';
    },

    drawHud(ctx, game) {
        const T = game.tail;
        if (game.bossFight && !['pop', 'fall'].includes(T.state) && !T.done) drawBossBar(ctx, 'UNCLE DOUG\'S TAIL', T.hp, T.maxHp, T.phase >= 3 ? '#ff9f1c' : '#c98a3c');
        if (game.bossFight || game.bossDefeated) return;
        drawPointer(ctx, game, tilesCenter(game.level.doors), 'Snoring', '#ffd0a8');
    },

    win(game) {
        return {
            title: 'UNCLE DOUG IS FREE!',
            lines: [
                ['He popped out of the ceiling like a cork.', '#ffd0a8', 22],
                [game.timeText(), '#ffffff', 22],
                ['The way OUT of the tunnels is open!', '#b6ff9e', 20],
            ],
        };
    },
};
