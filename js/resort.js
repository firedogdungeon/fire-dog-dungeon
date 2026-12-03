// ============================================================
//  RESORT.JS - THE PALM PARADISE RESORT (and THE BRIGHT SIDE, live on TV)
//
//  You came to tell your side of the story on the biggest TV talk
//  show in the world. But first... the resort team INSISTS on the
//  WELCOME PUTT. Every guest putts. It's tradition. (The green is
//  ringed with fire. That's also tradition now.)
//
//  Then somebody recognizes you from a WANTED poster. RUN to the studio!
//  And just when you finally get to tell the truth... KING BONGO.
//
//    .  paving   ,  the boulevard   G  the putting green   w  the pool
//    A  palm tree   u  pool lounger   c  golf cart   #  hotel / studio
//    S  Flynn's Resort Boutique (a Flint shop... with a RESORT FEE)
//    E  BRIGHT SIDE STUDIOS   W  WANTED poster   Q  back to the Coast Road
//    1-3 the welcome team   4 a guest   5 a pool kid   6 Flynn   7 Bongo's handler
//    8 the resort photographer   s resort staff (they chase you!)   p/o tee + hole
// ============================================================

const RESORT_1 = [
    '##############################################################',
    '#............................................................#',
    '#...........................,,,.....#######################..#',
    '#.#...GGGGGGGGGGGGGGGGG.....,,,.....#######################h.#',
    '#.#...GGGGGGGGoGGGGGGGG.....,,,.....#######################..#',
    '#.....GGGGGGGGGGGGGGGGG.....,,,$....#######################..#',
    '#.....GGGGGGGGGGGGGGGGG.....,,,.....#######################..#',
    '#.....GGGGGGGGGGGGGGGGG.....,,,.....#######################..#',
    '#.....GGGGGGGGGGGGGGGGG.....,,,.....#######################..#',
    '#.....GGGGGGGGGGGGGGGGG..7..,,,.....#######################..#',
    '#.....GGGGGGGGGGGGGGGGG.....,,,.....#######################..#',
    '#.....GGGGGGGGGGGGGGGGG.....,,,.....#######################..#',
    '#.....GGGGGGGGpGGGGGGGG.....,,,.....####W######S####W######..#',
    '#.....GGGGGGGGGGGGGGGGG.....,,,..............................#',
    '#...........................,,,.c................6...........#',
    '#...A.......................,,,..A......s...........s........#',
    '#.......................A...,,,............................A.#',
    '#...........................,,,..............................#',
    '#....1..2..3................,,,...s...............s..........#',
    '#.,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,..#',
    '#Q,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,..#',
    '#Q,P,!,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,..#',
    '#Q,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,..#',
    '#.,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,..#',
    '#...........................,,,.........8...............s....#',
    '#...A.........5.........A...,,,..A..s......................A.#',
    '#...........................,,,..............................#',
    '#.....wwwwwwwwwwwwwww.......,,,.....##########E##########....#',
    '#.....wwwwwwwwwwwwwww.......,,,.....#####################....#',
    '#.....wwwwwwwwwwwwwww.......,,,.....#####################....#',
    '#.....wwwwwwwwwwwwwww.....4.,,,.....#####################...A#',
    '#.....wwwwwwwwwwwwwww.......,,,.....#####################....#',
    '#.....wwwwwwwwwwwwwww.......,,,.....#####################....#',
    '#.....wwwwwwwwwwwwwww.......,,,.....#####################....#',
    '#.....wwwwwwwwwwwwwww.......,,,...c.#####################....#',
    '#.....wwwwwwwwwwwwwww.......,,,.....#####################....#',
    '#......u..u..u..u..u........,,,.....#####################....#',
    '#...........................,,,.....#####################....#',
    '#...A.....................A.,,,...........................$..#',
    '#...........................................K................#',
    '#............................................................#',
    '##############################################################'
];
// inside BRIGHT SIDE STUDIOS
//    a  the audience   u  the couch   d  the host's desk   c  TV cameras
//    B  the backstage door   X  the way out   1 Marisol Bright (host)   F  (where King Bongo bursts in)
const STUDIO_1 = [
    '##########################',
    '#........................#',
    '#........................#',
    '#........uuuuuuuu........#',
    '#.....dd.................#',
    '#.....dd1................#',
    '#.......................B#',
    '#....................F..B#',
    '#.......................B#',
    '#..c........c.........c..#',
    '#..c..................c..#',
    '#........................#',
    '#........................#',
    '#.aaaaaaaaa....aaaaaaaaa.#',
    '#.aaaaaaaaa....aaaaaaaaa.#',
    '#.aaaaaaaaa....aaaaaaaaa.#',
    '#...........P............#',
    '###########XXXX###########'
];
const RESORT_PEOPLE = { 1: 'sunny', 2: 'breezy', 3: 'skip', 4: 'guest', 5: 'poolkid', 6: 'flynn', 7: 'handler', 8: 'photog' };
const STAFF_SAYS = ['SIR! You haven\'t checked IN!', 'Your WELCOME TOWEL, sir!', 'There\'s a FORM to fill out!', 'Have you tried the BUFFET?!', 'Ma\'am! Your SPA APPOINTMENT!', 'WAIT! Your complimentary FLIP-FLOPS!'];

// ============================================================
// THE WELCOME PUTT (a mini-game!)
//   LEFT / RIGHT = aim    hold SPACE = power (let go to putt!)
//   Don't let the ball roll into the FIRE around the green.
const Putt = {
    start(game, onDone) {
        this.game = game; this.onDone = onDone;
        this.cx = 470; this.cy = 330; this.rx = 380; this.ry = 210;
        this.tee = { x: 200, y: 400 }; this.hole = { x: 740, y: 280 };
        this.sand = { x: 500, y: 430, rx: 80, ry: 40 };
        this.flamingo = { x: 520, y: 270, r: 26 };
        this.reset(true);
        this.hero = { x: this.tee.x - 30, y: this.tee.y - 4, walkT: 0, moving: false };
        this.strokes = 0; this.aim = -0.25; this.power = 0; this.charging = false; this.t = 0; this.sunk = false; this.endT = 0;
        this.msg = { text: 'EVERYBODY PUTTS! It\'s tradition!', t: 3 };
        game.state = 'putt';
    },
    reset(first) { this.ball = { x: this.tee.x, y: this.tee.y, vx: 0, vy: 0 }; if (!first) this.strokes++; },
    say(text) { this.msg = { text, t: 2.5 }; },
    onGreen(x, y) { return ((x - this.cx) / this.rx) ** 2 + ((y - this.cy) / this.ry) ** 2; },

    update(dt, game) {
        this.t += dt;
        if (this.msg) { this.msg.t -= dt; if (this.msg.t <= 0) this.msg = null; }
        Particles.update(dt);
        const b = this.ball, moving = Math.hypot(b.vx, b.vy) > 4;
        // you WALK up to wherever the ball stopped (and stand behind it, facing where you're aiming)
        const H = this.hero, tx = b.x - Math.cos(this.aim) * 30, ty = b.y - Math.sin(this.aim) * 30 - 4;
        const walkD = Math.hypot(tx - H.x, ty - H.y);
        H.moving = walkD > 4 && !this.sunk;
        if (H.moving) { const sp = Math.min(walkD, 220 * dt); H.x += (tx - H.x) / walkD * sp; H.y += (ty - H.y) / walkD * sp; H.walkT += dt; }
        if (this.sunk) { this.endT += dt; if (this.endT > 2.2) { game.state = 'play'; const cb = this.onDone; this.onDone = null; if (cb) cb(this.strokes); } return; }
        if (!moving && !(this.hero.moving && Math.hypot(this.hero.x - b.x, this.hero.y - b.y) > 50)) {
            if (Input.down('a', 'arrowleft')) this.aim -= dt * 1.6;
            if (Input.down('d', 'arrowright')) this.aim += dt * 1.6;
            if (Input.down(' ')) { this.charging = true; this.power = (Math.sin(this.t * 3.2 - Math.PI / 2) + 1) / 2; }
            else if (this.charging) {
                this.charging = false;
                const sp = 120 + this.power * 640;
                b.vx = Math.cos(this.aim) * sp; b.vy = Math.sin(this.aim) * sp;
                this.strokes++; Sound.play('swing');
            } else this.t = 0;
            // a little help if it's taking forever
            if (this.strokes >= 6 && !this.gimme) { this.gimme = true; this.say('That\'s a GIMME! Everybody gets a gimme!'); b.vx = (this.hole.x - b.x) * 1.6; b.vy = (this.hole.y - b.y) * 1.6; }
            return;
        }
        // rolling...
        const inSand = ((b.x - this.sand.x) / this.sand.rx) ** 2 + ((b.y - this.sand.y) / this.sand.ry) ** 2 < 1;
        const f = Math.exp(-(inSand ? 5 : 1.1) * dt);
        b.vx *= f; b.vy *= f;
        const sp = Math.hypot(b.vx, b.vy);
        if (sp > 0) { const dec = Math.min(sp, 30 * dt); b.vx -= b.vx / sp * dec; b.vy -= b.vy / sp * dec; }
        b.x += b.vx * dt; b.y += b.vy * dt;
        // bonk off the flamingo statue
        const fd = dist(b, this.flamingo);
        if (fd < this.flamingo.r + 7) { const a = angleTo(this.flamingo, b), v = Math.hypot(b.vx, b.vy) * 0.8; b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v; b.x = this.flamingo.x + Math.cos(a) * (this.flamingo.r + 8); b.y = this.flamingo.y + Math.sin(a) * (this.flamingo.r + 8); Sound.play('bonk'); this.say('BONK! Not the flamingo!'); }
        // in the HOLE?
        const hd = dist(b, this.hole);
        if (hd < 14) {
            if (Math.hypot(b.vx, b.vy) < 360) {
                this.sunk = true; this.endT = 0; b.vx = b.vy = 0; b.x = this.hole.x; b.y = this.hole.y;
                Sound.play('win');
                for (let i = 0; i < 40; i++) Particles.add({ x: this.hole.x, y: this.hole.y, vx: rand(-260, 260), vy: rand(-320, -40), life: 1.2, size: 5, color: pick(['#ffe066', '#ff6fd8', '#7fffd4', '#ffffff']), drag: 1.5 });
                this.say(this.strokes === 1 ? 'A HOLE IN ONE!!! INCREDIBLE!' : 'IN THE HOLE! WELCOME TO PARADISE!');
            } else { const a = angleTo(this.hole, b) + rand(-0.5, 0.5); b.vx += Math.cos(a) * 80; b.vy += Math.sin(a) * 80; this.say('Ooh! Too fast! It hopped right over!'); }
        }
        // into the FIRE?
        if (this.onGreen(b.x, b.y) > 0.9) {
            for (let i = 0; i < 12; i++) flame(b.x, b.y, -Math.PI / 2, 90, 0.8);
            Sound.play('fire');
            this.say(pick(['TOASTED! That ball is a marshmallow now.', 'Into the fire! Try again!', 'Ooh, crispy! New ball!']));
            this.ball = { x: this.tee.x, y: this.tee.y, vx: 0, vy: 0 };
        }
    },

    draw(ctx, game) {
        const t = this.t, W = VIEW_W, H = VIEW_H;
        ctx.fillStyle = '#2a5a3a'; ctx.fillRect(0, 0, W, H);
        // the fire ring around the green
        for (let i = 0; i < 64; i++) {
            const a = (i / 64) * Math.PI * 2, x = this.cx + Math.cos(a) * this.rx * 1.0, y = this.cy + Math.sin(a) * this.ry * 1.0;
            const fl = 18 + Math.sin(game.time * 9 + i * 1.7) * 7;
            ctx.fillStyle = '#ff9f1c'; ctx.beginPath(); ctx.moveTo(x - 10, y); ctx.quadraticCurveTo(x, y - fl * 2, x + 10, y); ctx.fill();
            ctx.fillStyle = '#ffe066'; ctx.beginPath(); ctx.moveTo(x - 5, y); ctx.quadraticCurveTo(x, y - fl, x + 5, y); ctx.fill();
        }
        // the green (with mowing stripes)
        ctx.save(); ctx.beginPath(); ctx.ellipse(this.cx, this.cy, this.rx * 0.95, this.ry * 0.95, 0, 0, Math.PI * 2); ctx.clip();
        for (let i = 0; i < 20; i++) { ctx.fillStyle = i % 2 ? '#4caf50' : '#43a047'; ctx.fillRect(this.cx - this.rx + i * 40, 0, 40, H); }
        ellipse(ctx, this.sand.x, this.sand.y, this.sand.rx, this.sand.ry, '#e8d4a0');
        ctx.restore();
        // the flamingo statue
        ellipse(ctx, this.flamingo.x, this.flamingo.y + 18, 20, 6, 'rgba(0,0,0,0.25)');
        ctx.strokeStyle = '#ff6fa0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(this.flamingo.x, this.flamingo.y + 16); ctx.lineTo(this.flamingo.x, this.flamingo.y - 2); ctx.stroke();
        ellipse(ctx, this.flamingo.x, this.flamingo.y - 8, 16, 11, '#ff6fa0');
        ctx.beginPath(); ctx.moveTo(this.flamingo.x + 10, this.flamingo.y - 12); ctx.quadraticCurveTo(this.flamingo.x + 22, this.flamingo.y - 40, this.flamingo.x + 12, this.flamingo.y - 44); ctx.stroke();
        circle(ctx, this.flamingo.x + 12, this.flamingo.y - 46, 6, '#ff6fa0');
        // the hole and its flag
        ellipse(ctx, this.hole.x, this.hole.y, 12, 7, '#1b1b1b');
        ctx.fillStyle = '#ddd'; ctx.fillRect(this.hole.x - 1, this.hole.y - 70, 2, 70);
        ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.moveTo(this.hole.x + 1, this.hole.y - 70); ctx.lineTo(this.hole.x + 30 + Math.sin(game.time * 4) * 3, this.hole.y - 62); ctx.lineTo(this.hole.x + 1, this.hole.y - 54); ctx.fill();
        // you, with a putter (and the party, cheering at the bottom)
        const b = this.ball, still = Math.hypot(b.vx, b.vy) < 4 && !this.sunk;
        drawPerson(ctx, this.hero.x, this.hero.y, game.progress.look, { facing: this.hero.moving ? Math.atan2(b.y - this.hero.y, b.x - this.hero.x) : this.aim, moving: this.hero.moving, walkT: this.hero.walkT });
        if (still) {
            // the aim line + power
            ctx.setLineDash([6, 6]); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x + Math.cos(this.aim) * 120, b.y + Math.sin(this.aim) * 120); ctx.stroke(); ctx.setLineDash([]);
            const pw = this.charging ? this.power : 0;
            rrect(ctx, W / 2 - 160, H - 52, 320, 20, 7, 'rgba(0,0,0,0.6)');
            rrect(ctx, W / 2 - 158, H - 50, Math.max(4, 316 * pw), 16, 5, pw > 0.75 ? '#ff4d3a' : pw > 0.4 ? '#ffd23f' : '#6fdc5a');
            outlinedText(ctx, 'POWER', W / 2, H - 42, 12, '#ffffff');
        }
        if (!this.sunk) { circle(ctx, b.x, b.y, 7, '#ffffff'); circle(ctx, b.x - 2, b.y - 2, 2, '#e0e0e0'); }
        const crowd = [SPEAKERS.sunny.look, SPEAKERS.breezy.look, SPEAKERS.skip.look];
        crowd.forEach((lk, i) => drawPerson(ctx, 760 + i * 50, 560 + Math.abs(Math.sin(game.time * 6 + i)) * -8, lk, { facing: -Math.PI / 2 }));
        Particles.draw(ctx);
        // the HUD
        outlinedText(ctx, 'THE WELCOME PUTT', W / 2, 26, 26, '#ffe066');
        outlinedText(ctx, `Strokes: ${this.strokes}`, 16, 26, 16, '#ffffff', 'left');
        outlinedText(ctx, 'LEFT/RIGHT = aim     hold SPACE, let go = PUTT', W / 2, 54, 14, '#cfe8ff');
        if (this.msg) { rrect(ctx, W / 2 - 280, 76, 560, 32, 10, 'rgba(0,0,0,0.6)'); outlinedText(ctx, this.msg.text, W / 2, 92, 17, '#ffe066'); }
    },
};

// ============================================================
// resort staff: SO helpful. SO fast. They will NOT stop trying to check you in.
class ResortStaff extends Monster {
    constructor(x, y) { super(x, y); this.r = 14; this.hp = this.maxHp = 2; this.coinDrop = [0, 1]; this.touchDamage = 0; this.dizzyT = 0; this.facing = 0; this.walkT = 0; this.aggro = true; this.countsForGate = false; this.look = { ...SPEAKERS.sunny.look, shirt: pick(['#2f80ed', '#ff6fd8', '#27ae60']), hair: pick(['#e8c15a', '#1b1b1b', '#6b3e1f']) }; }
    canBeHit() { return !this.dead && this.dizzyT <= 0; }
    takeHit(dmg, angle, knock, game) { if (!this.canBeHit()) return; this.flash = 0.12; this.kx += Math.cos(angle) * knock; this.ky += Math.sin(angle) * knock; this.dizzyT = 3; FloatText.add(this.x, this.y - 50, '*dizzy* ...have a nice stay...', '#ffffff', 13); Sound.play('bonk'); }
    update(dt, game) {
        this.t += dt; this.flash -= dt;
        if (this.dizzyT > 0) { this.dizzyT -= dt; this.vx = this.vy = 0; this.physics(dt, game); return; }
        const p = game.player, a = angleTo(this, p);
        this.facing = a; this.walkT += dt;
        this.vx = Math.cos(a) * 175; this.vy = Math.sin(a) * 175;
        this.physics(dt, game);
        if (dist(this, p) < this.r + p.r + 2 && !(p.invuln > 0)) {
            p.kx = Math.cos(a) * 380; p.ky = Math.sin(a) * 380; p.slowT = 0.6; p.invuln = 0.8;
            FloatText.add(this.x, this.y - 50, pick(STAFF_SAYS), '#ffffff', 14); Sound.play('squeak');
            this.dizzyT = 0.8;
        }
    }
    draw(ctx, time) {
        drawPerson(ctx, this.x, this.y, this.look, { facing: this.facing, moving: this.dizzyT <= 0, walkT: this.walkT * 1.5 });
        rrect(ctx, this.x + 8, this.y - 26, 14, 10, 2, '#ffffff');          // a clipboard
        if (this.dizzyT > 1) drawDizzyStars(ctx, this.x, this.y - 46, time);
    }
}

// ============================================================
// KING BONGO - the Resort's star giant baboon. Usually he does a little
// dance at 3 o'clock. Today the Shades are in his head.
//   BIG LEAP   - a red circle where he'll land. MOVE!
//   BANANAS    - he throws bananas. The peels stay on the floor... SLIPPY!
//   CHEST DRUM - (when he's mad) a ring around him. Get out before the BOOM!
//   STAMPEDE   - (when he's REALLY mad) he charges across the set.
class KingBongo extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 36; this.hp = this.maxHp = SETTINGS.bongoHealth;
        this.isBoss = true; this.knockResist = 0.15; this.coinDrop = [14, 20]; this.countsForGate = false;
        this.state = 'walk'; this.timer = 1; this.cd = 2; this.facing = Math.PI; this.awake = false; this.calm = false; this.z = 0; this.peels = [];
    }
    canBeHit() { return !this.dead && this.awake && !this.calm && this.state !== 'air'; }
    canTouch() { return !this.dead && this.awake && !this.calm && this.state !== 'air'; }
    update(dt, game) {
        this.t += dt; this.flash -= dt;
        if (!this.awake || this.calm) { this.physics(dt, game); return; }
        const p = game.player, k = this.hp / this.maxHp, a = angleTo(this, p);
        this.cd -= dt; this.timer -= dt;
        for (const pe of this.peels) if (!pe.used && dist(pe, p) < 20) { pe.used = true; p.kx = Math.cos(p.facing) * 520; p.ky = Math.sin(p.facing) * 520; p.slowT = 0.8; FloatText.add(p.x, p.y - 50, 'WHOA! *SLIP*', '#ffe066', 16); Sound.play('squeak'); }
        this.peels = this.peels.filter((pe) => !pe.used);
        if (this.state === 'walk') {
            this.facing = a;
            this.vx = Math.cos(a) * 80; this.vy = Math.sin(a) * 80;
            if (this.cd <= 0) {
                const moves = ['leap', 'bananas'];
                if (k < 0.66) moves.push('drum');
                if (k < 0.33) moves.push('charge');
                const m = pick(moves);
                if (m === 'leap') { this.state = 'crouch'; this.timer = 0.6; this.target = { x: p.x, y: p.y }; this.from = { x: this.x, y: this.y }; Sound.play('grumble'); }
                if (m === 'bananas') { this.state = 'throw'; this.timer = 1.2; this.thrown = 0; }
                if (m === 'drum') { this.state = 'drum'; this.timer = 1.2; Sound.play('charge'); }
                if (m === 'charge') { this.state = 'windup'; this.timer = 0.9; this.chargeA = a; Sound.play('grumble'); }
            }
        } else if (this.state === 'crouch') {
            this.vx = this.vy = 0;
            if (this.timer <= 0) { this.state = 'air'; this.timer = 0.9; Sound.play('jump'); }
        } else if (this.state === 'air') {
            const q = 1 - this.timer / 0.9;
            this.x = this.from.x + (this.target.x - this.from.x) * q; this.y = this.from.y + (this.target.y - this.from.y) * q;
            this.z = Math.sin(q * Math.PI) * 140;
            if (this.timer <= 0) {
                this.z = 0; this.state = 'walk'; this.cd = rand(1.2, 2);
                game.shake = 14; Sound.play('crash'); dust(this.x, this.y + 20, 16);
                if (dist(this, p) < 100) p.hurt(1, this.x, this.y, game);
                for (const f of partyFriends(game)) if (dist(this, f) < 100) hurtFriend(f, 1, this.x, this.y, game);
            }
            return;
        } else if (this.state === 'throw') {
            this.vx = this.vy = 0;
            if (this.thrown < 4 && this.timer < 1.1 - this.thrown * 0.22) {
                this.thrown++;
                const q = a + rand(-0.35, 0.35);
                game.shots.push(new BananaShot(this.x, this.y - 30, q, this));
                Sound.play('swing');
            }
            if (this.timer <= 0) { this.state = 'walk'; this.cd = rand(1.5, 2.3); }
        } else if (this.state === 'drum') {
            this.vx = this.vy = 0;
            if (this.timer <= 0) {
                this.state = 'walk'; this.cd = rand(1.6, 2.4);
                Sound.play('thud'); Sound.play('thud'); game.shake = 12;
                FloatText.add(this.x, this.y - 80, 'BOOM BOOM BOOM!', '#ffb347', 20);
                if (dist(this, p) < 200) { p.hurt(1, this.x, this.y, game); p.slowT = 1.5; }
            }
        } else if (this.state === 'windup') {
            this.vx = this.vy = 0; this.chargeA = angleTo(this, p);
            if (this.timer <= 0) { this.state = 'charge'; this.timer = 1.1; }
        } else if (this.state === 'charge') {
            this.vx = Math.cos(this.chargeA) * 420; this.vy = Math.sin(this.chargeA) * 420;
            if (Math.random() < 0.5) dust(this.x, this.y + 20, 1);
            if (this.timer <= 0) { this.state = 'walk'; this.cd = 1.5; }
        }
        const hit = this.physics(dt, game);
        if (hit && this.state === 'charge') { this.state = 'walk'; this.cd = 2.2; game.shake = 10; Sound.play('crash'); FloatText.add(this.x, this.y - 70, 'OOF!', '#ffe066', 18); }
    }
    die(game) {
        // Bongo never goes poof. The Shades leave... and he's just a big, gentle baboon again.
        this.calm = true; this.hp = 0; this.vx = this.vy = 0; this.state = 'calm';
        poof(this.x, this.y - 20, 2, ['#8e44ff', '#2b1d40', '#b48cff']);
        Sound.play('freed');
        game.dropLoot(this);
    }
    drawGround(ctx, time) {
        for (const pe of this.peels) { ctx.save(); ctx.translate(pe.x, pe.y); ctx.rotate(pe.r); ctx.fillStyle = '#ffe066'; for (let i = 0; i < 3; i++) { ctx.rotate(2.1); ctx.beginPath(); ctx.ellipse(6, 0, 7, 3, 0, 0, 7); ctx.fill(); } ctx.restore(); }
        if (this.state === 'crouch' || this.state === 'air') {
            const tg = this.target;
            ctx.strokeStyle = `rgba(255,60,40,${0.5 + Math.sin(time * 25) * 0.3})`; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(tg.x, tg.y, 100, 0, 7); ctx.stroke();
            ctx.fillStyle = 'rgba(255,60,40,0.15)'; ctx.beginPath(); ctx.arc(tg.x, tg.y, 100, 0, 7); ctx.fill();
        }
        if (this.state === 'drum') {
            const kq = 1 - this.timer / 1.2;
            ctx.strokeStyle = `rgba(255,60,40,${0.4 + Math.sin(time * 25) * 0.3})`; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(this.x, this.y, 200, 0, 7); ctx.stroke();
            ctx.fillStyle = `rgba(255,180,70,${0.1 + kq * 0.2})`; ctx.beginPath(); ctx.arc(this.x, this.y, 200 * kq, 0, 7); ctx.fill();
        }
        if (this.state === 'windup') {
            ctx.strokeStyle = `rgba(255,60,40,${0.35 + Math.sin(time * 20) * 0.2})`; ctx.lineWidth = 12;
            ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(this.x + Math.cos(this.chargeA) * 600, this.y + Math.sin(this.chargeA) * 600); ctx.stroke();
        }
    }
    draw(ctx, time) {
        const x = this.x, y = this.y - this.z, f = Math.cos(this.facing) < 0 ? -1 : 1, possessed = !this.calm;
        ellipse(ctx, this.x, this.y + 30, 40 - this.z * 0.1, 10, 'rgba(0,0,0,0.3)');
        if (possessed) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, x, y - 10, 64, `rgba(142,68,255,${0.2 + Math.sin(time * 5) * 0.06})`); ctx.globalCompositeOperation = 'source-over'; }
        const bob = this.state === 'walk' ? Math.abs(Math.sin(this.t * 6)) * 3 : 0, drum = this.state === 'drum' ? Math.sin(time * 30) * 8 : 0;
        // legs and big arms
        ctx.fillStyle = '#5a3a22';
        ctx.fillRect(x - 22, y + 10, 14, 22); ctx.fillRect(x + 8, y + 10, 14, 22);
        ellipse(ctx, x - 30 - drum, y - 4, 12, 22, '#6b4528'); ellipse(ctx, x + 30 + drum, y - 4, 12, 22, '#6b4528');
        // the body, with a sparkly star vest (he's the STAR of the resort)
        ellipse(ctx, x, y - 6 - bob, 32, 30, '#7a5030');
        ctx.fillStyle = '#c0392b'; ctx.fillRect(x - 22, y - 26 - bob, 44, 30);
        for (let i = 0; i < 3; i++) outlinedText(ctx, '★', x - 12 + i * 12, y - 12 - bob, 10, '#ffe066');
        // the head
        circle(ctx, x + f * 4, y - 42 - bob, 22, '#7a5030');
        ellipse(ctx, x + f * 8, y - 36 - bob, 15, 12, '#e8a0a0');
        const eye = possessed ? '#b48cff' : '#1b1b2f';
        circle(ctx, x + f * 2 - 6, y - 46 - bob, 3.5, eye); circle(ctx, x + f * 2 + 8, y - 46 - bob, 3.5, eye);
        if (possessed) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, x + f * 2 - 6, y - 46 - bob, 7, 'rgba(180,140,255,0.5)'); circle(ctx, x + f * 2 + 8, y - 46 - bob, 7, 'rgba(180,140,255,0.5)'); ctx.globalCompositeOperation = 'source-over'; }
        ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x + f * 8, y - 33 - bob, 6, possessed ? Math.PI + 0.3 : 0.3, possessed ? -0.3 : Math.PI - 0.3); ctx.stroke();
        // his little crown
        ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.moveTo(x - 10, y - 62 - bob); ctx.lineTo(x - 12, y - 74 - bob); ctx.lineTo(x - 4, y - 68 - bob); ctx.lineTo(x + 2, y - 78 - bob); ctx.lineTo(x + 8, y - 68 - bob); ctx.lineTo(x + 14, y - 74 - bob); ctx.lineTo(x + 12, y - 62 - bob); ctx.fill();
        if (this.state === 'crouch' || this.state === 'windup') outlinedText(ctx, '!', x, y - 96, 30, '#ff5e3a');
        if (this.calm) outlinedText(ctx, '?', x + 24, y - 80 + Math.sin(time * 3) * 3, 20, '#ffffff');
        this.drawFlash(ctx, 32, 30);
    }
}
class BananaShot {
    constructor(x, y, a, bongo) { this.x = x; this.y = y; this.vx = Math.cos(a) * 260; this.vy = Math.sin(a) * 260; this.life = rand(1.0, 1.6); this.r = 10; this.bongo = bongo; this.spin = 0; this.dead = false; this.team = 'bad'; }
    update(dt, game) {
        this.x += this.vx * dt; this.y += this.vy * dt; this.spin += dt * 12; this.life -= dt;
        const p = game.player;
        if (p.hp > 0 && dist(this, p) < this.r + p.r) { p.hurt(1, this.x, this.y, game); this.dead = true; return; }
        if (this.life <= 0 || game.level.isSolid(Math.floor(this.x / TILE), Math.floor(this.y / TILE))) {
            this.dead = true;
            if (this.bongo.peels.length < 6) this.bongo.peels.push({ x: this.x, y: this.y, r: rand(0, 6) });     // the PEEL stays on the floor
        }
    }
    draw(ctx) {
        ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.spin);
        ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 6, 10, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
        ctx.restore();
    }
}

// ============================================================
const RESORT_THEME = {
    tileChars: '#.,GwAucSEWRQK',
    solid: '#wAucWRK',
    floor: '.',
    groundChars: '.,G',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#' || t === 'W' || t === 'R' || t === 'E' || t === 'S') {
            this.drawBuilding(ctx, L, tx, ty, px, py, time, v);
            if (t === 'W' || t === 'R') WIDE_THEME.drawPoster(ctx, px, py, t === 'R', v);
            if (t === 'S') { rrect(ctx, px + 8, py + 10, 32, 38, 3, '#3a2414'); rrect(ctx, px - 40, py - 26, 128, 22, 5, '#ff6fd8'); outlinedText(ctx, 'FLYNN\'S BOUTIQUE', px + 24, py - 15, 11, '#ffffff'); }
            if (t === 'E') this.drawStudioDoor(ctx, px, py, time);
            return;
        }
        if (t === 'w') { ctx.fillStyle = '#3ac0d8'; ctx.fillRect(px, py, TILE, TILE); for (let i = 0; i < 2; i++) { ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(px + ((time * 20 + i * 24 + ty * 11) % TILE), py + 12 + i * 18, 10, 2); } if (L.tile(tx, ty - 1) !== 'w') { ctx.fillStyle = '#f2efe6'; ctx.fillRect(px, py, TILE, 6); } return; }
        if (t === 'G') {
            ctx.fillStyle = (tx % 2) ? '#4caf50' : '#43a047'; ctx.fillRect(px, py, TILE, TILE);
            // fire around the edge of the green
            const edge = ['G', 'p', 'o'].includes(L.tile(tx, ty - 1)) && L.tile(tx, ty - 1) === 'G' && L.tile(tx, ty + 1) === 'G' && L.tile(tx - 1, ty) === 'G' && L.tile(tx + 1, ty) === 'G';
            if (!edge) { const g = 0.8 + Math.sin(time * 9 + v) * 0.2; ctx.fillStyle = '#ff9f1c'; ctx.beginPath(); ctx.moveTo(px + 8, py + 40); ctx.quadraticCurveTo(px + 24, py + 10 - g * 6, px + 40, py + 40); ctx.fill(); }
            return;
        }
        if (t === ',') { ctx.fillStyle = (tx + ty) % 2 ? '#f2ece0' : '#e8e0d0'; ctx.fillRect(px, py, TILE, TILE); }
        else { ctx.fillStyle = ['#e0c8a0', '#dcc49c', '#e4cca4'][v % 3]; ctx.fillRect(px, py, TILE, TILE); ctx.fillStyle = 'rgba(0,0,0,0.06)'; ctx.fillRect(px, py, TILE, 2); ctx.fillRect(px, py, 2, TILE); }
        if ('#WRES'.includes(L.tile(tx, ty - 1))) { ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(px, py, TILE, 10); }
        if (t === 'A') COAST_THEME.drawPalm(ctx, px, py, time, v);
        if (t === 'u') { rrect(ctx, px + 6, py + 10, 36, 28, 6, '#ffffff'); ctx.fillStyle = '#2f80ed'; for (let i = 0; i < 3; i++) ctx.fillRect(px + 8, py + 14 + i * 8, 32, 3); }
        if (t === 'c') { ellipse(ctx, px + 24, py + 40, 22, 6, 'rgba(0,0,0,0.25)'); rrect(ctx, px + 4, py + 14, 40, 22, 6, '#f2efe6'); rrect(ctx, px + 8, py + 2, 32, 6, 3, '#2f6b4a'); circle(ctx, px + 12, py + 38, 5, '#222'); circle(ctx, px + 36, py + 38, 5, '#222'); }
        if (t === 'Q' && L.tile(tx, ty - 1) !== 'Q') outlinedText(ctx, '<- THE COAST ROAD', px + 50, py + 14, 12, '#5a3a22', 'left');
        if (t === 'K') {      // the KAYAK rack, down by the beach
            ctx.fillStyle = '#6a4a2a'; ctx.fillRect(px - 20, py + 10, 88, 5); ctx.fillRect(px - 18, py + 10, 4, 30); ctx.fillRect(px + 62, py + 10, 4, 30);
            for (let i = 0; i < 3; i++) { ctx.fillStyle = ['#ff9f1c', '#2f80ed', '#27ae60'][i]; ctx.beginPath(); ctx.ellipse(px + 24, py + 4 + i * 12, 40, 6, 0, 0, Math.PI * 2); ctx.fill(); }
            ellipse(ctx, px + 70, py + 30, 14, 10, '#ff6fa0'); ellipse(ctx, px + 70, py + 30, 7, 5, '#e0c8a0');         // and a pink flamingo pool float
            rrect(ctx, px - 30, py - 34, 108, 22, 5, '#2f80ed'); outlinedText(ctx, 'KAYAKS - THE BEACH', px + 24, py - 23, 11, '#ffffff');
        }
    },
    drawBuilding(ctx, L, tx, ty, px, py, time, v) {
        const below = L.tile(tx, ty + 1), studio = ty > 24;
        if ('#WRES'.includes(below)) { ctx.fillStyle = studio ? '#2b2b4a' : '#f2efe6'; ctx.fillRect(px, py, TILE, TILE); ctx.fillStyle = studio ? '#3a3a5a' : '#dcd6ca'; if ((tx + ty) % 2) ctx.fillRect(px + 4, py + 4, TILE - 8, TILE - 8); return; }
        ctx.fillStyle = studio ? '#3a3a5a' : '#ffffff'; ctx.fillRect(px, py, TILE, TILE);
        if (!studio) { rrect(ctx, px + 10, py + 10, 28, 22, 2, '#7fd3ff'); ctx.fillStyle = '#c9a24a'; ctx.fillRect(px + 6, py + 32, 36, 4); }
        else if (v % 3 === 0) { circle(ctx, px + 24, py + 24, 6, `rgba(255,${200 + Math.sin(time * 4 + v) * 50},80,0.9)`); }     // marquee lights
    },
    drawStudioDoor(ctx, px, py, time) {
        rrect(ctx, px + 6, py + 6, 36, 42, 3, '#c0392b');
        rrect(ctx, px - 100, py - 40, 248, 34, 8, '#1b1b2f');
        for (let i = 0; i < 16; i++) circle(ctx, px - 94 + i * 15.5, py - 40, 3, (Math.floor(time * 6) + i) % 2 ? '#ffe066' : '#ff9f1c');
        outlinedText(ctx, 'BRIGHT SIDE STUDIOS', px + 24, py - 23, 16, '#ffe066');
        outlinedText(ctx, '● LIVE TODAY', px + 24, py + 54, 11, '#ff4d6d');
    },
};

const STUDIO_THEME = {
    tileChars: '#.aucdBX',
    solid: '#aucdB',
    floor: '.',
    groundChars: '.',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#' || t === 'B') {
            ctx.fillStyle = '#14141f'; ctx.fillRect(px, py, TILE, TILE);
            if (!'#B'.includes(L.tile(tx, ty + 1)) && ty < L.h - 1) { ctx.fillStyle = '#2b2b4a'; ctx.fillRect(px, py + 10, TILE, 38); ctx.fillStyle = '#ffe066'; if (v % 3 === 0) circle(ctx, px + 24, py + 26, 4, '#ffe066'); }
            if (t === 'B') { rrect(ctx, px + 4, py + 2, 40, 44, 3, game.bongoBurst ? '#0a0a10' : '#5a3a22'); if (!game.bongoBurst && L.tile(tx, ty - 1) !== 'B') outlinedText(ctx, 'BACKSTAGE', px - 4, py - 8, 10, '#ffe066'); }
            return;
        }
        ctx.fillStyle = (tx + ty) % 2 ? '#5a3a2a' : '#553624'; ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(px, py + 23, TILE, 2);
        if (t === 'a' && game.audienceGone) {      // empty seats (everybody RAN)
            ctx.fillStyle = '#2b1d2a'; ctx.fillRect(px, py, TILE, TILE);
            for (let i = 0; i < 2; i++) rrect(ctx, px + 4 + i * 24, py + 10, 18, 26, 4, '#5a2a3a');
        } else if (t === 'a') {      // the audience (they're very excited)
            ctx.fillStyle = '#2b1d2a'; ctx.fillRect(px, py, TILE, TILE);
            const hop = Math.abs(Math.sin(time * (game.bongo && !game.bongo.calm ? 12 : 3) + v)) * 3;
            for (let i = 0; i < 2; i++) { circle(ctx, px + 12 + i * 24, py + 18 - hop, 8, ['#f2c18d', '#8d5524', '#e0ac7e', '#ffdbb5'][(v + i) % 4]); ctx.fillStyle = ['#2f80ed', '#c0392b', '#27ae60', '#ff6fd8'][(v + i) % 4]; ctx.fillRect(px + 4 + i * 24, py + 26 - hop, 16, 16); }
        }
        if (t === 'u') { rrect(ctx, px, py + 6, TILE, 36, 8, '#c0392b'); rrect(ctx, px + 4, py + 2, TILE - 8, 14, 6, '#e74c3c'); }
        if (t === 'd') { rrect(ctx, px, py + 4, TILE, 40, 4, '#2b2b4a'); ctx.fillStyle = '#ffe066'; ctx.fillRect(px + 4, py + 10, TILE - 8, 4); }
        if (t === 'c') {      // a big TV camera
            ellipse(ctx, px + 24, py + 42, 16, 5, 'rgba(0,0,0,0.3)');
            ctx.fillStyle = '#2b2b33'; ctx.fillRect(px + 22, py + 18, 4, 24);
            rrect(ctx, px + 8, py, 32, 22, 4, '#3a3a44'); circle(ctx, px + 24, py + 11, 7, '#1b1b2f');
            circle(ctx, px + 36, py + 3, 3, game.camsDark ? '#2b2b33' : Math.floor(time * 3) % 2 ? '#ff4d6d' : '#7a1f2a');
        }
        if (t === 'X' && L.tile(tx - 1, ty) !== 'X') outlinedText(ctx, 'EXIT', px + 72, py + 24, 12, '#ffe066');
    },
};

// ============================================================
const RESORT_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'city',
    get music() { return game.staffChase ? 'boss' : 'resort'; },

    spot(game, key) {
        const s = game.resortSpots;
        if (key === 'coast' && s.west) return { x: s.west.x + TILE * 1.5, y: s.west.y };
        if (key === 'studio' && s.door) return { x: s.door.x, y: s.door.y - TILE };
        if (key === 'green' && s.tee) return { x: s.tee.x, y: s.tee.y + TILE * 2.5 };
        if (key === 'beach' && s.kayaks) return { x: s.kayaks.x, y: s.kayaks.y - TILE * 1.2 };
        return null;
    },

    setup(game) {
        const L = game.level = new Level(RESORT_1, RESORT_THEME);
        const pr = game.progress, s = game.resortSpots = {};
        game.posterSpots = []; game.staffChase = false; game.staffSpots = [];
        s.west = tilesCenter(findTiles(L, 'Q'));
        // after the show: resort security blocks the Coast Road (you have to kayak out)
        if (pr.done.resort && !pr.seen.kayaked && s.west) for (const dy of [-1, 1]) { const g = new NPC(s.west.x + TILE * 2, s.west.y + dy * TILE * 0.9, 'resortguard'); g.facing = Math.PI; game.npcs.push(g); }
        for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) {
            const t = L.tiles[ty][tx], x = (tx + 0.5) * TILE, y = (ty + 0.5) * TILE;
            if (t === 'E') s.door = { x, y };
            if (t === 'S') s.shop = { x, y };
            if (t === 'K') s.kayaks = { x, y };
            if (t === 'W') { const id = `resort:${tx},${ty}`; if (pr.posters.includes(id)) L.tiles[ty][tx] = 'R'; game.posterSpots.push({ x, y, tx, ty, id }); }
        }
        for (const m of L.monsterSpawns) {
            const who = RESORT_PEOPLE[m.kind];
            if (who) { game.npcs.push(new NPC(m.x, m.y, who)); continue; }
            if (m.kind === 'p') s.tee = { x: m.x, y: m.y };
            if (m.kind === 'o') s.hole = { x: m.x, y: m.y };
            if (m.kind === '!') s.welcome = { x: m.x, y: m.y };
            if (m.kind === 's') game.staffSpots.push({ x: m.x, y: m.y });
        }
        game.pickups = L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
        const start = this.spot(game, game.entry || 'coast');
        if (start) L.playerStart = start;
        game.campCheckpoint = this.spot(game, 'coast');
        // recognized but haven't made it to the studio yet? They're still chasing you!
        if (pr.seen.resortSpotted && !pr.seen.studioIn) this.startChase(game, true);
    },

    onEnter(game) {
        const pr = game.progress;
        if (game.entry === 'studio' || game.entry === 'putt' || game.entry === 'beach') return;
        if (!pr.seen.resortArrive) {
            pr.seen.resortArrive = true; game.save();
            game.cinematic = true;
            Dialog.start(STORY.resortArrive, () => { game.cinematic = false; this.startPutt(game); });
            return;
        }
        if (pr.seen.resortArrive && !pr.seen.putted) { this.startPutt(game); return; }
        game.showBanner('THE PALM PARADISE RESORT', pr.done.resort ? 'The cameras are gone. The baboon is happy.' : 'Get to BRIGHT SIDE STUDIOS!', 3);
    },

    startPutt(game) {
        Putt.start(game, (strokes) => {
            const pr = game.progress;
            pr.seen.putted = true; game.save();
            game.entry = 'putt';
            const sp = this.spot(game, 'green'); game.player.x = sp.x; game.player.y = sp.y;
            for (const a of game.allies) a.teleportTo(game.player); game.snapCamera();
            game.cinematic = true;
            Dialog.start(STORY[strokes === 1 ? 'puttAce' : 'puttDone'], () => {
                // SMILE for the welcome photo! *FLASH*
                Sound.play('flare'); game.shake = 6;
                for (let i = 0; i < 30; i++) Particles.add({ x: game.player.x + rand(-200, 200), y: game.player.y + rand(-150, 100), life: 0.4, size: 8, color: '#ffffff', glow: true });
                Dialog.start(STORY.resortRecognized, () => { game.cinematic = false; pr.seen.resortSpotted = true; game.save(); this.startChase(game, false); });
            });
        });
    },

    startChase(game, quiet) {
        game.staffChase = true;
        for (const sp of game.staffSpots) game.enemies.push(new ResortStaff(sp.x, sp.y));
        if (!quiet) game.showBanner('RUN!', 'Get to BRIGHT SIDE STUDIOS before the resort team checks you in!', 3.5);
    },

    retry(game) {
        const old = game.player;
        game.makeHero(game.staffChase ? this.spot(game, 'green') : game.campCheckpoint); game.player.special = old.special;
        for (const a of game.allies) a.teleportTo(game.player);
        game.shots = []; Particles.list = []; FloatText.list = [];
        game.snapCamera(); game.state = 'play';
        return true;
    },

    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, s = game.resortSpots;
        if (game.cinematic) return;
        const blocked = pr.done.resort && !pr.seen.kayaked;      // security won't let you walk out after the show
        if (blocked && s.west && p.x < s.west.x + TILE * 3.2 && Math.abs(p.y - s.west.y) < TILE * 2.5) {
            p.x = s.west.x + TILE * 3.6; p.kx = 300;
            if (!pr.seen.roadBlocked) { pr.seen.roadBlocked = true; game.save(); Dialog.start(STORY.resortRoadBlocked, () => game.showBanner('THE ROAD IS BLOCKED', 'Sneak out by KAYAK: the beach, south', 3)); return; }
            FloatText.add(p.x, p.y - 50, 'Security: "The road is CLOSED!" (Take a KAYAK from the beach)', '#ffe066', 14);
        }
        if (!blocked && L.tileAt(p.x - 16, p.y) === 'Q') { game.save(); game.enterArea('coast', 'resort'); return; }
        // heading down toward the beach after the show... that's when the kayak idea comes up
        if (pr.done.resort && !pr.seen.kayaked && !pr.seen.kayakIdea && p.y > 37 * TILE) {
            pr.seen.kayakIdea = true; game.save();
            Dialog.start(STORY.kayakIdea, () => game.showBanner('THE KAYAKS', 'Down on the beach. Grab one!', 3));
            return;
        }
        if (s.door && dist(p, { x: s.door.x, y: s.door.y + 20 }) < 40) {
            if (!pr.seen.putted) { p.y += 30; FloatText.add(p.x, p.y - 50, 'The welcome team won\'t let you skip the welcome putt!', '#ffe066', 14); }
            else { game.save(); game.enterArea('studio'); return; }
        }
        if (Input.hit('t') && blocked) { FloatText.add(p.x, p.y - 50, 'No time for that! Get to the KAYAKS (the beach, south)', '#ffe066', 14); }
        else if (Input.hit('t') && !game.staffChase) {
            game.save(); pr.mapId = 'surface'; pr.mapNode = 'backtunnel'; game.goToMap();
            WorldMap.msg = { text: 'Fast travel: Granny\'s Back Tunnel! (Press T to zip back.)', t: 3 }; Sound.play('whoosh');
            return;
        }
        game.prompt = null;
        for (const n of game.npcs) {
            if (!n.who || dist(n, p) > 64) continue;
            game.prompt = { x: n.x, y: n.y - 52, text: 'ENTER = talk' };
            if (Input.hit('enter')) Dialog.start(STORY[n.who + (pr.done.resort && STORY[n.who + 'After'] ? 'After' : 'Talk')]);
            return;
        }
        if (s.kayaks && dist(p, s.kayaks) < 90) {
            game.prompt = { x: s.kayaks.x, y: s.kayaks.y - 60, text: pr.done.resort ? 'ENTER = sneak back to Harbor Town by KAYAK' : 'Kayaks! (No time for that now...)' };
            if (Input.hit('enter') && pr.done.resort) {
                const go = () => Dialog.start(STORY.kayakIntro, () => { game.save(); Kayak.start(game); });
                if (!pr.seen.kayakIdea) { pr.seen.kayakIdea = true; Dialog.start(STORY.kayakIdea, go); } else go();
            }
            return;
        }
        if (s.shop && dist(p, s.shop) < 70) {
            game.prompt = { x: s.shop.x, y: s.shop.y + 40, text: 'ENTER = Flynn\'s Boutique (Flint\'s shop... + RESORT FEE)' };
            if (Input.hit('enter')) game.openShop();
            return;
        }
        for (const sp of game.posterSpots) {
            if (pr.posters.includes(sp.id) || dist({ x: sp.x, y: sp.y + TILE * 0.6 }, p) > 70) continue;
            game.prompt = { x: sp.x, y: sp.y + 50, text: 'ENTER = tear down the poster!' };
            if (Input.hit('enter')) MOUNT_AREA.tearPoster(game, sp);
            return;
        }
    },

    drawOverlay(ctx, game) {
        // sunny... if the sun was on fire. Which it kind of is.
        const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
        g.addColorStop(0, 'rgba(255,120,50,0.18)'); g.addColorStop(1, 'rgba(255,200,120,0.05)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    },
    goal(game) {
        const pr = game.progress;
        if (!pr.seen.putted) return 'Take the WELCOME PUTT (everybody putts!)';
        if (!pr.done.resort) return 'RUN to BRIGHT SIDE STUDIOS!';
        if (!pr.seen.kayaked && !pr.seen.kayakIdea) return 'Get out of here. Head SOUTH, toward the beach';
        if (!pr.seen.kayaked) return 'Sneak back to Harbor Town by KAYAK (the beach, south)';
        return 'Back in Harbor Town: Cap\'n Barnacle\'s map';
    },
    drawHud(ctx, game) {
        const pr = game.progress, s = game.resortSpots;
        if (pr.done.resort && !pr.seen.kayaked && s.kayaks && !game.cinematic) drawPointer(ctx, game, s.kayaks, pr.seen.kayakIdea ? 'Kayaks' : 'The beach', '#7fd3ff');
        if (game.staffChase && !pr.seen.studioIn && s.door) drawPointer(ctx, game, s.door, 'THE STUDIO', '#ff4d6d');
    },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// THE NEWS CUTAWAY: what Gloom and the Shades do after the Bongo fight.
// (Like a little movie: one picture for each thing the narrator says.)
//   0 Gloom, watching... and smiling   1 the Shades spread out to every town
//   2 whispering in the crowds         3 new posters, slapped up overnight
//   4 Tess the town crier              5 the front page of every newspaper
function drawNewsMontage(ctx, stage, t, now) {
    // it plays on a "TV screen" at the top, so the speech bubbles never cover it
    ctx.fillStyle = '#07050a'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    const FX = 150, FY = 14, FS = 0.6875;
    rrect(ctx, FX - 14, FY - 8, VIEW_W * FS + 28, VIEW_H * FS + 16, 14, '#2b2b33');
    ctx.save(); ctx.translate(FX, FY); ctx.scale(FS, FS);
    ctx.beginPath(); ctx.rect(0, 0, VIEW_W, VIEW_H); ctx.clip();
    drawNewsScene(ctx, stage, t, now);
    ctx.restore();
    rrect(ctx, FX - 4, FY + 4, 170, 30, 6, 'rgba(0,0,0,0.7)'); outlinedText(ctx, 'MEANWHILE...', FX + 81, FY + 19, 16, '#ffe066');
}
function drawNewsScene(ctx, stage, t, now) {
    const W = VIEW_W, H = VIEW_H;
    const big = (x, y, look, sc, o = {}) => { ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); drawPerson(ctx, 0, 0, look, o); ctx.restore(); };
    if (stage === 0) {
        // a dark room, far away. A window full of burning sky. A tiny TV playing the fight, over and over.
        ctx.fillStyle = '#120a1c'; ctx.fillRect(0, 0, W, H);
        const g = ctx.createLinearGradient(0, 80, 0, 360); g.addColorStop(0, '#ff7a2a'); g.addColorStop(1, '#5a1a0a');
        ctx.fillStyle = g; ctx.fillRect(560, 80, 300, 280);
        ctx.fillStyle = '#120a1c'; ctx.fillRect(700, 80, 12, 280); ctx.fillRect(560, 214, 300, 12);
        rrect(ctx, 120, 300, 200, 150, 10, '#2b2b33'); rrect(ctx, 134, 314, 172, 112, 4, '#3a6a8a');
        circle(ctx, 220 + Math.sin(now * 6) * 30, 380, 22, '#7a5030'); circle(ctx, 180, 400 + Math.abs(Math.sin(now * 8)) * -10, 8, '#d2691e');      // the fight, on TV
        outlinedText(ctx, '● REPLAY', 220, 330, 12, '#ff4d6d');
        ctx.globalCompositeOperation = 'lighter'; circle(ctx, 480, 420, 180, 'rgba(142,68,255,0.12)'); ctx.globalCompositeOperation = 'source-over';
        big(480, 470, GLOOM_LOOK, 4.2, { facing: Math.PI / 2, glowEyes: true, noShadow: true });
        ctx.strokeStyle = '#d8b4ff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(480, 345, 14, 0.25, Math.PI - 0.25); ctx.stroke();     // a smile. Uh oh.
        outlinedText(ctx, 'Far away... somebody is watching. And SMILING.', W / 2, 600, 20, '#d8b4ff');
    } else if (stage === 1) {
        // a map: the Shades stream out to every town
        ctx.fillStyle = '#2a1f18'; ctx.fillRect(0, 0, W, H);
        rrect(ctx, 60, 50, W - 120, H - 110, 16, '#c9b38a');
        ctx.strokeStyle = 'rgba(90,60,30,0.4)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(110, 470); ctx.bezierCurveTo(300, 300, 600, 520, 860, 300); ctx.stroke();
        const towns = [['CINDER CITY', 200, 180], ['MT. MUSHROOM', 420, 130], ['CLOCKVILLE', 660, 160], ['HARBOR TOWN', 760, 380], ['PALM PARADISE', 560, 470], ['BURROWTOWN', 260, 400]];
        const home = { x: 480, y: 300 };
        for (const [name, x, y] of towns) {
            circle(ctx, x, y, 12, '#5a3a22'); circle(ctx, x, y, 7, '#ffe066');
            outlinedText(ctx, name, x, y + 26, 13, '#3a2414');
            for (let k = 0; k < 4; k++) {
                const q = Math.min(1, Math.max(0, t * 0.6 - k * 0.15));
                const sx = home.x + (x - home.x) * q + Math.sin(now * 3 + k + x) * 10, sy = home.y + (y - home.y) * q + Math.cos(now * 3 + k) * 8;
                if (q > 0) { circle(ctx, sx, sy, 9, 'rgba(40,15,60,0.9)'); circle(ctx, sx - 3, sy - 2, 2, '#d8a0ff'); circle(ctx, sx + 3, sy - 2, 2, '#d8a0ff'); }
            }
        }
        circle(ctx, home.x, home.y, 46 + Math.sin(now * 4) * 6, 'rgba(60,20,90,0.35)'); circle(ctx, home.x, home.y, 26, 'rgba(40,15,60,0.9)'); circle(ctx, home.x - 7, home.y - 4, 3, '#d8a0ff'); circle(ctx, home.x + 7, home.y - 4, 3, '#d8a0ff');     // where they come from...
        outlinedText(ctx, 'Within the hour, the Shades go to work.', W / 2, 610, 20, '#ffe066');
    } else if (stage === 2) {
        // a busy street. Some of those people... aren't people.
        ctx.fillStyle = '#4a2a2a'; ctx.fillRect(0, 0, W, H);
        for (let i = 0; i < 6; i++) { ctx.fillStyle = ['#6a3a3a', '#5a4a3a', '#6a5a4a'][i % 3]; ctx.fillRect(i * 165, 60 + (i % 2) * 30, 150, 300); ctx.fillStyle = 'rgba(255,200,110,0.4)'; ctx.fillRect(i * 165 + 30, 120 + (i % 2) * 30, 30, 30); ctx.fillRect(i * 165 + 90, 120 + (i % 2) * 30, 30, 30); }
        ctx.fillStyle = '#5a5250'; ctx.fillRect(0, 360, W, H);
        const crowd = [['crowd', 120], ['shade', 230], ['gertie', 340], ['otto', 450], ['shade', 560], ['marlo', 670], ['tourist', 780], ['shade', 880]];
        crowd.forEach(([who, x], i) => big(x, 520 + (i % 2) * 20, who === 'shade' ? SHADE_LOOK : SPEAKERS[who].look, 2.4, { facing: Math.PI / 2 + Math.sin(now + i) * 0.4, glowEyes: who === 'shade' }));
        const says = [['Did you SEE it?', 230, 330], ['They ATTACKED King Bongo!', 560, 300], ['On LIVE TV!', 880, 340]];
        says.forEach(([txt, x, y], i) => { if (t > 0.5 + i * 0.7) { ctx.font = 'bold 15px "Trebuchet MS", Verdana, sans-serif'; const w = ctx.measureText(txt).width + 24; rrect(ctx, x - w / 2, y - 18, w, 34, 12, 'rgba(40,15,60,0.9)'); outlinedText(ctx, txt, x, y, 15, '#d8b4ff'); } });
        outlinedText(ctx, 'They whisper it in the crowds of every town.', W / 2, 610, 20, '#ffe066');
    } else if (stage === 3) {
        // a brick wall. *SLAP* *SLAP* *SLAP*: new posters go up.
        ctx.fillStyle = '#7a3a2a'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#5a2a1a';
        for (let y = 0; y < H; y += 30) for (let x = (y / 30) % 2 ? -40 : 0; x < W; x += 80) ctx.fillRect(x, y, 76, 26);
        const spots = [[160, 220, -0.1], [480, 300, 0.05], [800, 230, 0.12], [320, 470, 0.08], [660, 480, -0.07]];
        spots.forEach(([x, y, r], i) => {
            const k = Math.min(1, Math.max(0, (t - i * 0.45) * 4));
            if (k <= 0) return;
            const sc = 1 + (1 - k) * 1.5;
            ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(sc, sc);
            rrect(ctx, -110, -140, 220, 280, 4, '#efe4c8');
            ctx.fillStyle = '#c0392b'; ctx.fillRect(-110, -140, 220, 46);
            outlinedText(ctx, 'WANTED', 0, -117, 30, '#ffffff');
            circle(ctx, 0, -30, 46, '#7a5030'); ellipse(ctx, 6, -18, 30, 22, '#e8a0a0');                      // a sad baboon
            ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(6, -4, 10, Math.PI + 0.4, -0.4); ctx.stroke();
            circle(ctx, -10, -42, 5, '#1b1b2f'); circle(ctx, 18, -42, 5, '#1b1b2f'); ctx.fillStyle = '#9be7ff'; ctx.fillRect(-12, -36, 4, 12);   // a tear
            for (let j = 0; j < 4; j++) { circle(ctx, -75 + j * 50, 60, 14, '#2b1d12'); ctx.fillStyle = '#2b1d12'; ctx.fillRect(-85 + j * 50, 72, 20, 26); }   // the gang (scary shadows)
            outlinedText(ctx, 'THEY HURT KING BONGO', 0, 116, 15, '#c0392b');
            ctx.restore();
        });
        outlinedText(ctx, 'New posters go up overnight.', W / 2, 610, 20, '#ffe066');
    } else if (stage === 4) {
        // Harbor Town: Tess, ringing her bell
        const g = ctx.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, '#ff7a2a'); g.addColorStop(1, '#3a2a40');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, 260);
        ctx.fillStyle = '#1d4a5a'; ctx.fillRect(0, 230, W, 90);
        for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(200,240,255,0.25)'; ctx.fillRect(((now * 40 + i * 170) % (W + 100)) - 50, 260 + (i % 3) * 18, 60, 3); }
        ctx.fillStyle = '#8a6a48'; ctx.fillRect(0, 320, W, H);
        ctx.fillStyle = '#5a3a22'; ctx.fillRect(700, 120, 8, 120); ctx.fillStyle = '#efe8d8'; ctx.beginPath(); ctx.moveTo(708, 126); ctx.lineTo(780, 220); ctx.lineTo(708, 222); ctx.fill();   // a sailboat
        big(480, 520, SPEAKERS.tess.look, 3.6, { facing: Math.PI / 2, noShadow: true });
        const swing = Math.sin(now * 14) * 0.6;
        ctx.save(); ctx.translate(560, 380); ctx.rotate(swing); ctx.fillStyle = '#5a3a22'; ctx.fillRect(-4, -60, 8, 50); ctx.fillStyle = '#c9a24a'; ctx.beginPath(); ctx.moveTo(-26, 20); ctx.quadraticCurveTo(0, -30, 26, 20); ctx.fill(); ctx.restore();   // DING DING DING
        outlinedText(ctx, 'DING! DING!', 640, 300 + Math.sin(now * 14) * 4, 22, '#ffe066');
        [['marlo', 160], ['docker', 260], ['skipper', 720], ['salty', 820]].forEach(([w, x], i) => big(x, 590, SPEAKERS[w].look, 2.2, { facing: -Math.PI / 2 + (x < 480 ? 0.6 : -0.6) }));
        ctx.font = 'bold 17px "Trebuchet MS", Verdana, sans-serif';
        rrect(ctx, 250, 150, 460, 44, 14, 'rgba(255,255,255,0.95)'); outlinedText(ctx, 'HEAR YE! They attacked the BELOVED BABOON!', 480, 172, 17, '#c0392b');
        outlinedText(ctx, 'In Harbor Town, Tess tells EVERYBODY.', W / 2, 620, 20, '#ffe066');
    } else if (stage === 5) {
        // the front page, spinning in like an old movie
        ctx.fillStyle = '#1a1214'; ctx.fillRect(0, 0, W, H);
        const k = Math.min(1, t / 1.0), sc = 0.2 + k * 0.8, rot = (1 - k) * Math.PI * 4;
        ctx.save(); ctx.translate(W / 2, H / 2 - 20); ctx.rotate(rot); ctx.scale(sc, sc);
        rrect(ctx, -320, -230, 640, 460, 4, '#efe8d8');
        outlinedText(ctx, 'THE DAILY NEWS', 0, -196, 30, '#1b1b1b');
        ctx.fillStyle = '#1b1b1b'; ctx.fillRect(-300, -176, 600, 3);
        outlinedText(ctx, 'FIRE DOG GANG UNLEASHES', 0, -140, 36, '#1b1b1b');
        outlinedText(ctx, 'GIANT BABOON ON LIVE TV!', 0, -98, 36, '#c0392b');
        rrect(ctx, -280, -70, 300, 250, 2, '#8a8070');                                                       // the photo
        circle(ctx, -130, 40, 60, '#5a4a3a'); for (let j = 0; j < 3; j++) circle(ctx, -240 + j * 50, 120, 18, '#2b2b2b');
        ctx.fillStyle = '#5a5250'; for (let j = 0; j < 9; j++) ctx.fillRect(40, -60 + j * 24, 240 - (j % 3) * 30, 10);   // lots of words
        outlinedText(ctx, 'Fans in TEARS', 160, 168, 16, '#1b1b1b');
        ctx.restore();
        outlinedText(ctx, 'By morning, it\'s on the front page of every paper.', W / 2, 610, 20, '#ffe066');
    }
    // old-TV edges
    const v = ctx.createRadialGradient(W / 2, H / 2, 260, W / 2, H / 2, 640);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.6)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}

// ============================================================
// BRIGHT SIDE STUDIOS - live on TV!
const STUDIO_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'studio',
    get music() { return game.bossFight ? null : 'cozy'; },

    setup(game) {
        const L = game.level = new Level(STUDIO_1, STUDIO_THEME);
        const pr = game.progress;
        game.bongo = null; game.bongoBurst = !!pr.done.resort; game.bossFight = false;
        game.audienceGone = !!pr.done.resort; game.camsDark = !!pr.done.resort; game.fleers = [];
        for (const m of L.monsterSpawns) {
            if (m.kind === '1') game.npcs.push(new NPC(m.x, m.y, 'marisol'));
        }
        game.bongoSpot = L.bossSpawn;        // ('F' on the map = where King Bongo bursts in)
        if (pr.done.resort) { game.bongo = new KingBongo(game.bongoSpot.x - 60, game.bongoSpot.y + 60); game.bongo.calm = true; game.bongo.awake = true; game.npcs.push(game.bongo); }
        game.arena = { x1: TILE, y1: TILE, x2: (L.w - 1) * TILE, y2: 12 * TILE };
    },

    onEnter(game) {
        const pr = game.progress;
        pr.seen.studioIn = true; game.save();
        game.enemies = game.enemies.filter((e) => !(e instanceof ResortStaff));
        if (pr.done.resort) { game.showBanner('BRIGHT SIDE STUDIOS', 'Off the air.', 2.5); return; }
        game.cinematic = true;
        Dialog.start(STORY.studioArrive, () => {
            game.onAir = true;
            Sound.play('gate');
            Dialog.start(STORY.studioInterview, () => this.bongoBursts(game));
        });
    },

    bongoBursts(game) {
        game.bongoBurst = true;
        game.shake = 18; Sound.play('crash'); Sound.play('rumble');
        const B = game.bongo = new KingBongo(game.bongoSpot.x, game.bongoSpot.y);
        game.enemies.push(B);
        poof(B.x, B.y, 2, ['#8e44ff', '#2b1d40', '#b48cff']);
        game.focus = B;
        Dialog.start(STORY.bongoArrive, () => {
            this.audienceFlees(game);
            game.cinematic = false; game.bossFight = true; game.checkpoint = 'boss';
            B.awake = true; B.aggro = true;
            game.showBanner('KING BONGO', '...with the Shades in his head. And it\'s all LIVE on TV.', 3.5);
        });
    },

    // EVERYBODY OUT! (so nobody's left in the seats to see how it really ends)
    audienceFlees(game) {
        if (game.audienceGone) return;
        game.audienceGone = true; game.fleers = [];
        const L = game.level;
        for (const t of findTiles(L, 'a')) for (let i = 0; i < 2; i++) {
            game.fleers.push({ x: (t.tx + 0.25 + i * 0.5) * TILE, y: (t.ty + 0.4) * TILE, delay: rand(0, 1.2), sp: rand(220, 320),
                look: { skin: pick(['#f2c18d', '#8d5524', '#e0ac7e', '#ffdbb5']), hair: pick(['#1b1b1b', '#6b3e1f', '#e8c15a']), hairStyle: pick(['short', 'long', 'curly']), outfit: 'tee', shirt: pick(['#2f80ed', '#c0392b', '#27ae60', '#ff6fd8']), accent: '#ffffff', pants: '#3a3a4a', shoes: '#111', hat: 'none' }, walkT: 0 });
        }
        Sound.play('shout');
    },

    retry(game) {
        if (!game.bongo || game.progress.done.resort) return false;
        game.makeHero(game.level.playerStart);
        for (const a of game.allies) a.teleportTo(game.player);
        game.enemies = game.enemies.filter((e) => e !== game.bongo);
        game.bongo = new KingBongo(game.bongoSpot.x, game.bongoSpot.y); game.enemies.push(game.bongo);
        game.bongo.awake = true; game.bongo.aggro = true; game.bossFight = true;
        game.shots = []; Particles.list = []; FloatText.list = [];
        game.snapCamera(); game.state = 'play';
        game.showBanner('TRY AGAIN!', 'King Bongo is still on the loose!', 2.5);
        return true;
    },

    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, B = game.bongo;
        // the audience running for the exits
        const door = { x: 12.5 * TILE, y: 17.6 * TILE };
        for (const f of game.fleers) {
            f.delay -= dt; if (f.delay > 0) continue;
            const a = Math.atan2(door.y - f.y, door.x - f.x); f.x += Math.cos(a) * f.sp * dt; f.y += Math.sin(a) * f.sp * dt; f.walkT += dt; f.a = a;
            if (Math.hypot(door.x - f.x, door.y - f.y) < 20) f.gone = true;
        }
        game.fleers = game.fleers.filter((f) => !f.gone);
        if (game.cinematic) return;
        // halfway through, Bongo knocks out the cameras: the LIVE broadcast goes dark
        if (B && game.bossFight && !game.camsDark && B.hp <= B.maxHp / 2) {
            game.camsDark = true; game.onAir = false; Sound.play('powerdown'); game.shake = 8;
            FloatText.add(B.x, B.y - 110, '*CRASH* The cameras go DARK!', '#ffd0a8', 18);
        }
        if (B && game.bossFight && B.calm) { this.bongoCalm(game); return; }
        if (L.tileAt(p.x, p.y + 10) === 'X') {
            if (game.bossFight) { p.y -= 30; FloatText.add(p.x, p.y - 50, 'The doors are blocked! The baboon is LOOSE!', '#ffd0a8', 15); }
            else { game.save(); game.enterArea('resort', 'studio'); return; }
        }
        game.prompt = null;
        if (game.bossFight) return;
        for (const n of game.npcs) {
            if (!n.who || dist(n, p) > 70) continue;
            game.prompt = { x: n.x, y: n.y - 52, text: 'ENTER = talk' };
            if (Input.hit('enter')) Dialog.start(STORY.marisolAfter);
            return;
        }
        if (B && B.calm && dist(B, p) < 90) {
            game.prompt = { x: B.x, y: B.y - 100, text: 'ENTER = pat King Bongo' };
            if (Input.hit('enter')) Dialog.start(STORY.bongoPat);
        }
    },

    bongoCalm(game) {
        const pr = game.progress;
        game.bossFight = false; game.onAir = false;
        game.shots = [];
        game.enemies = game.enemies.filter((e) => e !== game.bongo);
        game.npcs.push(game.bongo);
        game.cinematic = true;
        Dialog.start(STORY.bongoWin, () => {
            game.montage = { stage: -1 };          // the NEWS CUTAWAY (pictures while the narrator talks)
            game.banner = null;
            Dialog.start(STORY.resortBadNews, () => {
                game.montage = null; game.cutaway = false;
                pr.done.resort = true; game.save();
                game.cinematic = false;
                Sound.play('down');
                game.showBanner('THE RESORT: DONE', 'It\'s an information war... and you need INFORMATION.', 5);
            });
        });
    },

    drawGround(ctx, game) { if (game.bongo && !game.bongo.calm) game.bongo.drawGround(ctx, game.time); },
    drawAbove(ctx, game) {
        for (const f of game.fleers) {
            if (f.delay > 0) continue;
            drawPerson(ctx, f.x, f.y, f.look, { facing: f.a, moving: true, walkT: f.walkT * 1.6 });
            if (Math.sin(f.walkT * 9 + f.x) > 0.8) outlinedText(ctx, pick(['AAAH!', 'RUN!', 'BABOON!']), f.x, f.y - 40, 11, '#ffffff');
        }
    },
    cameraTarget(game) { const L = game.level, p = game.player; return { x: clamp(p.x - VIEW_W / 2, 0, L.w * TILE - VIEW_W), y: clamp(p.y - VIEW_H / 2, 0, L.h * TILE - VIEW_H) }; },
    drawOverlay(ctx, game) {
        const M = game.montage;
        if (M) {
            const now = performance.now() / 1000, stage = Dialog.active ? Dialog.i : M.stage;
            if (stage !== M.stage) { M.stage = stage; M.start = now; if (stage >= 0 && stage <= 5) Sound.play(stage === 3 ? 'swing' : stage === 4 ? 'clang' : 'whoosh'); }
            game.cutaway = stage >= 0 && stage <= 5;
            if (game.cutaway) { drawNewsMontage(ctx, stage, now - M.start, now); return; }
        }
        // studio lights
        const g = ctx.createRadialGradient(VIEW_W / 2, 200, 100, VIEW_W / 2, 260, 700);
        g.addColorStop(0, 'rgba(255,240,200,0.08)'); g.addColorStop(1, 'rgba(0,0,10,0.55)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        if (game.onAir || (game.bossFight && !game.camsDark)) { rrect(ctx, VIEW_W / 2 - 50, 8, 100, 28, 6, 'rgba(0,0,0,0.7)'); outlinedText(ctx, '● LIVE', VIEW_W / 2, 22, 18, Math.floor(game.time * 2) % 2 ? '#ff4d6d' : '#ff9fb0'); }
    },
    goal(game) {
        if (game.bossFight) return 'Calm down KING BONGO! (Get the Shades out of his head)';
        if (game.progress.done.resort) return 'Get out of the resort, fast. (Head south.)';
        return 'BRIGHT SIDE STUDIOS';
    },
    drawHud(ctx, game) {
        const B = game.bongo;
        if (game.bossFight && B && !B.calm) drawBossBar(ctx, 'KING BONGO', Math.max(0, B.hp), B.maxHp, '#ffb347');
    },
    win() { return { title: '', lines: [] }; },
};
