// ============================================================
//  GRINCHOP.JS - GRINCHOP, THE GOOFY EVIL (drawn by RAF!)
//
//  An OPTIONAL mini-boss in GRINCHOP'S GROTTO, a little cave off
//  the bottom of the Low Road. (Later in the game = a bit tougher.) He's a big blue pointy-headed grinner who lives IN the
//  wall. He swings a giant AXE... and his purple GRABBY HANDS
//  (each with an eye in the palm) burst up out of the floor.
//
//  Beat him and you win GRINCHOP'S AXE!
//
//  Raf's drawing: img/grinchop_original_by_raf.jpg
//  The game picture: img/grinchop.png (dark blue, steel axe)
// ============================================================

const GRIN_IMG = (typeof Image !== 'undefined') ? Object.assign(new Image(), { src: 'img/grinchop.png' }) : null;
const GRIN_ASPECT = 525 / 647;
const GRIN_H = 290;                  // how tall he's drawn (pixels)
const GRIN_SAYS = ['HYUK HYUK HYUK!', 'CHOPPITY CHOP!', 'I am VERY scary! ...Right?', 'Nobody EVER visits!', 'Hold STILL! Hyuk!', 'Gimme a HIGH FIVE! ...With my HANDS!', 'Ooh, a fire dog! FANCY!'];

// ---------- the weapon you win ----------
WEAPONS.axe = {
    name: 'Grinchop\'s Axe', price: 0, style: 'swing', notForSale: true,
    reach: 86, damage: 3, arc: 2.0, swingTime: 0.26, cooldown: 0.5, knock: 440, shake: 6, heavy: true, hitText: 'CHOP!',
    desc: 'Won from GRINCHOP, the Goofy Evil. As strong as the Mega Hammer, but FASTER. CHOP!',
};
WEAPON_ORDER.push('axe');
// the axe, pointing to the right (like Raf drew it: a big T)
function drawAxe(ctx, len) {
    const L = len * 1.05;
    ctx.fillStyle = '#6a4a30'; ctx.fillRect(-4, -2.5, L, 5);
    ctx.fillStyle = '#4a3220'; ctx.fillRect(-4, 1, L, 1.5);
    // the head: a bar across the top of the handle, a blade sweeping back, a little hook
    ctx.fillStyle = '#aab4c6';
    ctx.fillRect(L - 2, -15, 9, 30);
    ctx.beginPath(); ctx.moveTo(L - 2, -15); ctx.lineTo(L - 16, -20); ctx.lineTo(L - 6, -6); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(L + 7, 15); ctx.quadraticCurveTo(L + 2, 24, L - 8, 20); ctx.lineTo(L - 2, 13); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e4ebf5'; ctx.fillRect(L + 5, -15, 2.5, 30);
}

// ------------------------------------------------------------
// A GRABBY HAND: purple, with an EYE in its palm. It cracks the
// floor first (that's your warning!), bursts up and GRABS, then
// waves around grabbing until it sinks back down. Bonk it!
class GrabHand extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 15; this.hp = this.maxHp = 3; this.coinDrop = [0, 1];
        this.countsForGate = false; this.knockResist = 0; this.touchDamage = 0;
        this.state = 'warn'; this.timer = 0.95; this.grabCD = 1.1; this.clench = 0;
    }
    canBeHit() { return !this.dead && this.state !== 'warn' && this.state !== 'sink'; }
    canTouch() { return false; }
    update(dt, game) {
        this.timer -= dt; this.grabCD -= dt; this.clench = Math.max(0, this.clench - dt * 3); this.flash -= dt; this.t += dt;
        const p = game.player;
        if (this.state === 'warn' && this.timer <= 0) {
            this.state = 'up'; this.timer = 3.2;
            Sound.play('claw'); poof(this.x, this.y + 6, 0.5, ['#8a5ad8', '#3a2a5a']);
            hitCircle(game, this.x, this.y, 34, 1);          // BURST up out of the floor: GRAB!
            this.clench = 1;
        } else if (this.state === 'up') {
            // anybody standing right next to it gets GRABBED
            if (this.grabCD <= 0 && dist(this, p) < 52) { this.grabCD = 1.4; this.clench = 1; Sound.play('claw'); hitCircle(game, this.x, this.y, 42, 1); }
            if (this.timer <= 0) { this.state = 'sink'; this.timer = 0.4; }
        } else if (this.state === 'sink' && this.timer <= 0) { this.dead = true; }
    }
    die(game) {
        this.dead = true;
        poof(this.x, this.y - 10, 0.7, ['#b48cff', '#6a4aa8', '#ffe066']);
        Sound.play('poof');
        game.dropLoot(this);
    }
    drawGround(ctx, time) {
        if (this.state !== 'warn') { ellipse(ctx, this.x, this.y + 6, 20, 7, 'rgba(20,10,40,0.6)'); return; }
        // purple CRACKS in the floor (it's coming!)
        const k = 1 - this.timer / 0.95;
        ctx.strokeStyle = `rgba(190,140,255,${0.45 + 0.5 * Math.abs(Math.sin(time * 14))})`; ctx.lineWidth = 3; ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const a = i * 1.05 + 0.3, len = 10 + 26 * k;
            ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(this.x + Math.cos(a) * len * 0.5 + 4, this.y + Math.sin(a) * len * 0.3); ctx.lineTo(this.x + Math.cos(a) * len, this.y + Math.sin(a) * len * 0.55); ctx.stroke();
        }
        ellipse(ctx, this.x, this.y, 8 + 10 * k, 4 + 4 * k, 'rgba(120,80,200,0.5)');
    }
    draw(ctx, time) {
        if (this.state === 'warn') { this.drawGround(ctx, time); return; }
        const rise = this.state === 'sink' ? this.timer / 0.4 : Math.min(1, (3.2 - this.timer) * 6 + 0.2);
        const x = this.x + Math.sin(this.t * 4) * 2, base = this.y + 4, h = 46 * rise;
        ctx.save();
        ctx.beginPath(); ctx.rect(x - 40, base - 90, 80, 90); ctx.clip();      // it comes UP out of the floor
        // the arm (wavy, like Raf's crayon)
        ctx.fillStyle = '#6a3fb0';
        ctx.beginPath(); ctx.moveTo(x - 9, base); ctx.quadraticCurveTo(x - 12 + Math.sin(this.t * 5) * 3, base - h * 0.5, x - 11, base - h * 0.62); ctx.lineTo(x + 11, base - h * 0.62); ctx.quadraticCurveTo(x + 12 - Math.sin(this.t * 5) * 3, base - h * 0.5, x + 9, base); ctx.closePath(); ctx.fill();
        // the palm (with an EYE in it)
        const py = base - h * 0.66, cl = this.clench;
        ellipse(ctx, x, py, 15, 12, '#8a5ad8');
        // the spiky fingers (they CLENCH when it grabs)
        ctx.fillStyle = '#8a5ad8';
        for (let i = -2; i <= 2; i++) {
            const fx = x + i * 6, lean = i * (0.22 - cl * 0.32), fl = (i === 0 ? 22 : 18 - Math.abs(i) * 1.5) * (1 - cl * 0.45);
            ctx.beginPath(); ctx.moveTo(fx - 3.5, py - 6); ctx.lineTo(fx + Math.sin(lean) * fl, py - 6 - Math.cos(lean) * fl); ctx.lineTo(fx + 3.5, py - 6); ctx.closePath(); ctx.fill();
        }
        ctx.strokeStyle = '#3a1f6a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(x, py, 15, 12, 0, 0, 7); ctx.stroke();
        ellipse(ctx, x, py + 1, 7, 8, '#f4f1ea');
        circle(ctx, x + Math.cos(this.t * 2) * 2, py + 2, 3.2, '#1a0a2a');
        ctx.restore();
        if (this.flash > 0) { ctx.globalAlpha = 0.6; ellipse(ctx, x, py, 18, 16, '#ffffff'); ctx.globalAlpha = 1; }
    }
    // the palm eyes glow a little in the dark
    drawEyes(ctx) {
        if (this.state === 'warn' || this.dead) return;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, this.x, this.y + 4 - 30, 8, 'rgba(200,160,255,0.18)');
        ctx.globalCompositeOperation = 'source-over';
    }
}

// ------------------------------------------------------------
// GRINCHOP: he lives IN the wall. He leans out, grins, and CHOPS.
class Grinchop extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 58; this.hp = this.maxHp = SETTINGS.grinchopHealth; this.isBoss = true; this.knockResist = 0;
        this.countsForGate = false; this.touchDamage = 1; this.coinDrop = [15, 20];
        this.awake = false; this.state = 'idle'; this.timer = 0; this.cd = 1.6; this.sayT = 2;
        this.lean = 0; this.leanTo = 0; this.chopA = 0; this.beaten = false; this.sinkT = 0; this.home = { x, y };
        this.room = null;          // the side cave (he only bothers you when you're in it)
    }
    canBeHit() { return !this.dead && this.awake && !this.beaten; }
    canTouch() { return !this.dead && this.awake && !this.beaten; }
    // where the axe is (the chop comes down from here)
    get axeX() { return this.x + 70; }
    get axeY() { return this.y - 20; }
    die(game) {
        this.hp = 0; this.beaten = true; this.state = 'beaten'; this.leanTo = -0.08;
        for (const e of game.enemies) if (e instanceof GrabHand && !e.dead) { e.dead = true; poof(e.x, e.y - 10, 0.6, ['#b48cff', '#6a4aa8']); }
        Sound.play('thud'); game.shake = 8;
    }
    update(dt, game) {
        this.t += dt; this.flash -= dt; this.timer -= dt; this.cd -= dt; this.sayT -= dt;
        this.lean += (this.leanTo - this.lean) * Math.min(1, dt * (this.state === 'chop' ? 22 : 6));
        if (this.sinkT > 0) { this.sinkT -= dt; if (this.sinkT <= 0) this.dead = true; return; }
        if (!this.awake || this.beaten) return;
        const p = game.player, k = this.hp / this.maxHp;
        const inRoom = (w) => this.room && w.x > this.room.x1 && w.x < this.room.x2 && w.y > this.room.y1 && w.y < this.room.y2;
        if (!inRoom(p)) { this.state = 'idle'; this.leanTo = 0; return; }       // you left: he waits (and grins)
        // he slides up and down along his wall, following you a little
        this.y += clamp(p.y - 20 - this.y, -70 * dt, 70 * dt);
        this.y = clamp(this.y, this.room.y1 + 40, this.room.y2 - 40);
        if (this.sayT <= 0) { this.sayT = rand(4, 7); FloatText.add(this.x + 30, this.y - 200, pick(GRIN_SAYS), '#9fc0ff', 15); }
        switch (this.state) {
            case 'idle':
                this.leanTo = Math.sin(this.t * 2) * 0.03;
                if (this.cd <= 0) {
                    const near = dist({ x: this.axeX, y: this.axeY }, p) < 330;
                    if (near && Math.random() < 0.6) {
                        // the big AXE CHOP (it lifts... then MOVE!)
                        this.state = 'lift'; this.timer = 0.7; this.leanTo = -0.16;
                        this.chopA = clamp(angleTo({ x: this.axeX, y: this.axeY }, p), -1.0, 1.0);
                        Sound.play('creak');
                    } else {
                        // GRABBY HANDS up out of the floor
                        const n = k < 0.5 ? 5 : 4;
                        const targets = [p, ...partyFriends(game).filter((f) => inRoom(f))];
                        for (let i = 0; i < n; i++) {
                            const tg = targets[i % targets.length];
                            const hx = clamp(tg.x + (i ? rand(-90, 90) : rand(-12, 12)), this.x + 90, this.room.x2 - 20);
                            const hy = clamp(tg.y + (i ? rand(-70, 70) : rand(-10, 10)), this.room.y1 + 20, this.room.y2 - 20);
                            game.enemies.push(new GrabHand(hx, hy));
                        }
                        FloatText.add(this.x + 30, this.y - 210, pick(['HANDS! GET \'EM!', 'High fives for EVERYBODY!', 'HYUK! Watch your feet!']), '#c9a8ff', 17);
                        Sound.play('grumble');
                        this.cd = rand(1.6, 2.1) * (k < 0.5 ? 0.75 : 1);
                    }
                }
                break;
            case 'lift':
                if (this.timer > 0.3) this.chopA = clamp(angleTo({ x: this.axeX, y: this.axeY }, p), -1.0, 1.0);
                if (this.timer <= 0) {
                    this.state = 'chop'; this.timer = 0.45; this.leanTo = 0.3;
                    hitArc(game, this.axeX, this.axeY, 300, this.chopA, 0.75, 1);
                    Sound.play('crash'); game.shake = 10;
                    for (let i = 0; i < 14; i++) { const d = rand(60, 300), a = this.chopA + rand(-0.3, 0.3); poof(this.axeX + Math.cos(a) * d, this.axeY + Math.sin(a) * d, 0.35, ['#6a6070', '#9fc0ff']); }
                    FloatText.add(this.axeX + Math.cos(this.chopA) * 200, this.axeY + Math.sin(this.chopA) * 200 - 30, 'CHOP!', '#e4ebf5', 24);
                }
                break;
            case 'chop':
                if (this.timer <= 0) {
                    // under half health he chops TWICE in a row
                    if (k < 0.5 && !this.again) { this.again = true; this.state = 'lift'; this.timer = 0.6; this.leanTo = -0.16; Sound.play('creak'); FloatText.add(this.x + 30, this.y - 210, 'AND AGAIN! HYUK!', '#9fc0ff', 17); }
                    else { this.again = false; this.state = 'idle'; this.leanTo = 0; this.cd = rand(1.0, 1.5) * (k < 0.5 ? 0.8 : 1); }
                }
                break;
        }
    }
    drawGround(ctx, time) {
        if (this.state === 'lift') drawWarnWedge(ctx, this.axeX, this.axeY, 300, this.chopA, 0.75, time);
    }
    draw(ctx, time) {
        if (!GRIN_IMG || !GRIN_IMG.complete || !GRIN_IMG.naturalWidth) return;
        const H = GRIN_H * (1 + Math.sin(this.t * 2.2) * 0.012), W = H * GRIN_ASPECT;
        const footX = this.x - 52, footY = this.y + 70;           // he leans out from his feet (in the wall)
        const sink = this.sinkT > 0 ? 1 - this.sinkT / 1.6 : 0;
        ctx.save();
        ctx.translate(footX, footY); ctx.rotate(this.lean);
        if (sink > 0) { ctx.globalAlpha = 1 - sink; ctx.translate(-sink * 80, 0); }
        ctx.drawImage(GRIN_IMG, -6, -H, W, H);
        // his eyes (glowing yellow, like a cat in the dark... a GOOFY cat)
        const look = Math.sin(this.t * 1.3) * 1.5;
        for (const [ex, ey] of [[0.175, 0.355], [0.245, 0.348]]) {
            const x = -6 + ex * W, y = -H + ey * H;
            ellipse(ctx, x, y, 7.5, 8.5, '#ffe066');
            circle(ctx, x + 1.5 + look, y + 1, 3.2, '#10142a');
        }
        if (this.flash > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.35; ctx.drawImage(GRIN_IMG, -6, -H, W, H); }
        ctx.restore();
        // the wall he's coming out of (his back end disappears into the dark rock)
        const g = ctx.createLinearGradient(this.x - 70, 0, this.x - 25, 0);
        g.addColorStop(0, 'rgba(8,6,16,1)'); g.addColorStop(1, 'rgba(8,6,16,0)');
        ctx.fillStyle = g; ctx.fillRect(this.x - 80, footY - GRIN_H * 0.75, 58, GRIN_H * 0.75 + 4);
        if (this.state === 'lift') outlinedText(ctx, '!', this.axeX + 40, this.y - 230, 30, '#e4ebf5');
    }
    drawEyes(ctx) {
        if (this.dead || !this.awake && !this.room) return;
        ctx.globalCompositeOperation = 'lighter';
        const H = GRIN_H, W = H * GRIN_ASPECT;
        ctx.save(); ctx.translate(this.x - 52, this.y + 70); ctx.rotate(this.lean);
        for (const [ex, ey] of [[0.175, 0.355], [0.245, 0.348]]) circle(ctx, -6 + ex * W, -H + ey * H, 12, 'rgba(255,230,100,0.28)');
        ctx.restore();
        ctx.globalCompositeOperation = 'source-over';
    }
}

// his face for the talking box
function drawGrinchopPortrait(ctx, px, py, time) {
    ctx.fillStyle = '#0c0a1c'; ctx.fillRect(px - 70, py - 70, 140, 140);
    if (!GRIN_IMG || !GRIN_IMG.complete || !GRIN_IMG.naturalWidth) return;
    ctx.save(); ctx.beginPath(); ctx.rect(px - 70, py - 70, 140, 140); ctx.clip();
    // just his pointy head and that GRIN
    const sx = 30, sy = 150, sw = 200, sh = 200;
    ctx.drawImage(GRIN_IMG, sx, sy, sw, sh, px - 75, py - 70 + Math.sin(time * 3) * 2, 150, 150);
    const k = 150 / 200;
    for (const ex of [0.175, 0.245]) { const x = px - 75 + (ex * 525 - sx) * k, y = py - 70 + (0.352 * 647 - sy) * k + Math.sin(time * 3) * 2; ellipse(ctx, x, y, 6, 7, '#ffe066'); circle(ctx, x + 1, y + 1, 2.6, '#10142a'); }
    ctx.restore();
}


// ============================================================
// GRINCHOP'S GROTTO - a little cave off the bottom of the Low Road.
// He leans out of the WEST wall. You come in from the south.
// ============================================================
const GRIN_1 = [
    '######################',
    '######################',
    '#....................#',
    '#....................#',
    '#....................#',
    '#....................#',
    '#....................#',
    '#....................#',
    '#....................#',
    '#....................#',
    '##########P.##########',
    '##########EE##########',
];
const GRIN_THEME = {
    tileChars: '#.E',
    solid: '#',
    floor: '.',
    groundChars: '.',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#') {
            ctx.fillStyle = ['#1c2236', '#1a1f33', '#1e2439'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
            if (L.tile(tx, ty + 1) !== '#' && ty < L.h - 1) { ctx.fillStyle = '#2c3654'; ctx.fillRect(px, py + TILE - 12, TILE, 12); }
            if (v % 7 === 0) { ctx.fillStyle = 'rgba(160,190,255,0.25)'; ctx.fillRect(px + 10, py + 14, 4, 4); }       // little sparkly rocks
            return;
        }
        ctx.fillStyle = ['#3a3f55', '#373c52', '#3d4258'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(px, py, TILE, 2); ctx.fillRect(px, py, 2, TILE);
        if (L.tile(tx, ty - 1) === '#') { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px, py, TILE, 10); }
        if (t === 'E' && L.tile(tx - 1, ty) !== 'E') outlinedText(ctx, 'BACK TO THE LOW ROAD', px + TILE, py + 30 + Math.sin(time * 4) * 3, 12, '#ffe066');
    },
};
const GRIN_AREA = {
    node: 'exit', map: 'tunnels', look: 'cave', noEmbers: true,
    get music() { return game.grin && game.grin.awake && !game.grin.beaten ? 'boss' : 'wander'; },
    setup(game) {
        const L = game.level = new Level(GRIN_1, GRIN_THEME);
        game.grin = null; game.grinGiggleT = 0;
        if (!game.progress.weapons.includes('axe')) {
            const g = new Grinchop(TILE + 44, 6 * TILE);
            g.room = { x1: TILE, y1: 2 * TILE, x2: 21 * TILE, y2: 10 * TILE }; g.home = { x: g.x, y: g.y };
            game.grin = g; game.enemies.push(g);
        }
        game.campCheckpoint = L.playerStart;
    },
    onEnter(game) {
        if (game.grin) game.showBanner('GRINCHOP\'S GROTTO', '*hyuk hyuk hyuk...*', 2.5);
        else game.showBanner('GRINCHOP\'S GROTTO', 'Shhh. Somebody\'s napping in the wall.', 2.5);
    },
    retry(game) { game.enterArea('grincave'); return true; },
    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, G = game.grin;
        if (L.tileAt(p.x, p.y) === 'E') { game.save(); game.enterArea('lowroad', 'grin'); return; }
        if (game.cinematic || Dialog.active) return;
        if (!G) { game.grinGiggleT -= dt; if (game.grinGiggleT <= 0) { game.grinGiggleT = 5; FloatText.add(2 * TILE, 5 * TILE, '*zzz... hyuk... zzz*', '#9fc0ff', 14); } return; }
        if (G.dead) return;
        if (!G.awake && !G.beaten && p.y < 8 * TILE) {
            for (const a of game.allies) a.teleportTo(p);
            game.shake = 6;
            const go = () => { G.awake = true; G.cd = 1.0; game.showBanner('GRINCHOP, THE GOOFY EVIL', 'Purple cracks = GRABBY HANDS. Axe goes up = MOVE!', 3.5); };
            if (!pr.seen.grinchopMeet) { pr.seen.grinchopMeet = true; Dialog.start(STORY.grinchopMeet, go); } else Dialog.start(STORY.grinchopAgain, go);
            return;
        }
        if (G.beaten && !G.thanked) {
            G.thanked = true;
            game.dropLoot(G);
            Dialog.start(STORY.grinchopWin, () => {
                if (!pr.weapons.includes('axe')) pr.weapons.push('axe');
                game.equipWeapon('axe'); game.save();
                Sound.play('powerup');
                game.showBanner('YOU GOT GRINCHOP\'S AXE!', 'Strong like the Mega Hammer, but FASTER. TAB to switch weapons.', 4.5);
                G.sinkT = 1.6;
                FloatText.add(G.x + 30, G.y - 200, '*yaaawn* ...hyuk.', '#9fc0ff', 16);
            });
        }
    },
    drawGround(ctx, game) { for (const e of game.enemies) if (!e.dead && e.drawGround) e.drawGround(ctx, game.time); },
    drawOverlay(ctx, game) { ctx.fillStyle = 'rgba(10,20,60,0.22)'; ctx.fillRect(0, 0, VIEW_W, VIEW_H); game.drawVignette(); },
    goal(game) { const G = game.grin; return G && !G.beaten ? 'GRINCHOP! (purple cracks = hands. Axe up = MOVE!)' : 'Back out to the Low Road'; },
    drawHud(ctx, game) { const G = game.grin; if (G && G.awake && !G.beaten && !G.dead) drawBossBar(ctx, 'GRINCHOP, THE GOOFY EVIL', G.hp, G.maxHp, '#6a8aff'); },
    win() { return { title: '', lines: [] }; },
};
