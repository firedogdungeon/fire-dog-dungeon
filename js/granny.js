// ============================================================
//  GRANNY.JS - SAVE GRANNY
//
//  The walkie-talkie heard it: a squad is on its way to "the old
//  woman's tunnel." By the time you get there... HELP!
//
//  GRANNY'S TUNNEL - Warden Knuckles' guards are everywhere.
//  GRANNY'S HOME   - WARDEN KNUCKLES, one last time. (Granny helps. With SOUP.)
//  THE FLASHBACK   - Granny's memory of a boy named Gideon. You play as YOUNG GRANNY.
//  HOLD THE TUNNEL - 50 Shades. One narrow tunnel. Don't let them reach her door.
//  THE PLAN        - Jupiter's blocking spell: 90 seconds where Gloom can't hear
//                    through Dana. Talk to Mossbeard through Granny's giant mushroom!
//
//  Granny's tunnel letters:
//    #  rock   .  floor   ,  dirt path   X  back out to the Underground Home
//    O  Granny's front door   u  the rug   b  bookshelf   f  fireplace   p  the soup pot
//    t  table   g  Granny's rocking chair   e  bed   M  her GIANT glowing mushroom
//    c  crates   L  lanterns   1 guard   2 riot guard   F  Warden Knuckles
// ============================================================
const GRANNY_1 = [
    '################################################################',
    '################################################################',
    '################################################################',
    '####D#######D#######D#####################.bbbb....ff..........#',
    '#..............L.........#################............p........#',
    '#....c.............c.....#################.....................#',
    '#..L......1..............#################.................g...#',
    '#.......................L#################.....................#',
    '#....................1...#################......uuuuuuuuu......#',
    'X,,,,,,,,,,,,,,,2,,,,,,,,,,,,,,,,,,,,,,,,O......uuuuuuuuu......#',
    'X,,P,,,,,,,,,,,,,,,,,,,,,,,,,,,,,$,,,,,,,O......uuuuFuuuu......#',
    'X,,,,,,,,,,,,,,,,,,,2,,,,,,,,,,,,,,,,,,,,O......uuuuuuuuu......#',
    '#......h.................#################......uuuuuuuuu......#',
    '#.................1.....L#################...tttuuuuuuuuu......#',
    '#.......c................#################...ttt...............#',
    '#..L..................c..#################................eeee.#',
    '#...........c............#################..M.............eeee.#',
    '#..............L.........#################.....................#',
    '#######D########D#########################.....................#',
    '################################################################',
    '################################################################',
    '################################################################'
];
const FLASH_1 = [
    '######################################################',
    '#....................vvvvvvvvvvvvv..........##########',
    '#..................vvvvvvvvvvvvvvvvv........##########',
    '#................vvvvvvvvvvvvvvvvvvvvv......##########',
    '#..t...........vvvvvvvvvvvvvvvvvvvvvvvvv....##########',
    '#............vvvvvvvvvvvvvvvvvvvvvvvvvvvvv..##########',
    '#..........vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv##########',
    '#...........................................###TT#####',
    '#.....t.............t............t.............,,....#',
    '#..........GGG.................................,,....#',
    '#..........GGG............,,,,,,,,,,,,,,,,,,,,,,,....#',
    '#...........1.............,,,,,,,,,,,,,,,,,,,,,,,....#',
    '#...t.......,,,,,,,,,,,,,,,..........................#',
    '#...........,,,,,,,,,,,,,,,...fffffff................#',
    '#........................,,.......................t..#',
    '#...................,,,,,,,,,,,,,.....HHH............#',
    '#....HHH............,,,,,,,,,,,,,.....HHH............#',
    '#....HHH............,,,,,,,,,,,,,............t.......#',
    '#.t.................,,,,,,w,,,,,,....................#',
    '#...............HHH.,,,,,,,,,,,,,.....HHH............#',
    '#....HHH........HHH.,,,,,,,,,,,,,.....HHH............#',
    '#....HHH............,,,,,,,,,,,,,....................#',
    '#........................,,......HHH.......HHH.......#',
    '#........................,,......HHH.......HHH.......#',
    '#..,,,,,,,,,,,,,,,,,,,,,,,,..........................#',
    '#..,P,,,,,,,,,,,,,,,,,,,,,,..........................#',
    '#........t.....................................t.....#',
    '#.................t...............t..................#',
    '#....................................................#',
    '######################################################'
];

// ============================================================
// how Granny's tunnel + home look
const GRANNY_THEME = {
    tileChars: '#.,XOZubfptgeMcLD',
    solid: '#ZbfptgeMcLD',
    floor: '.',
    groundChars: '.,u',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty), home = tx >= 41;
        if (t === '#') { drawWall(ctx, L, tx, ty, px, py, v); return; }
        if (t === 'D') {           // a neighbor's front door in the Underground Home (shut tight: everybody's hiding)
            drawWall(ctx, L, tx, ty, px, py, v);
            const top = L.tile(tx, ty + 1) !== '#', dy = top ? 6 : -2;
            ctx.fillStyle = '#1a1210'; ctx.beginPath(); ctx.ellipse(px + 24, py + 30 + dy, 18, 22, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(px + 6, py + 30 + dy, 36, 14);
            ctx.fillStyle = ['#7a4a2a', '#4a6a8a', '#6a7a3a'][v % 3]; ctx.beginPath(); ctx.ellipse(px + 24, py + 31 + dy, 15, 19, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(px + 9, py + 31 + dy, 30, 12);
            circle(ctx, px + 33, py + 34 + dy, 2.5, '#ffd23f');
            ctx.fillStyle = '#3a2418'; ctx.fillRect(px + 13, py + 18 + dy, 22, 3);                                  // a board across it
            if (v % 2 === 0 && Math.sin(time * 0.7 + tx) > 0.93) outlinedText(ctx, '*peek*', px + 24, py + 6, 10, '#d8d0e8');
            return;
        }
        if (home) {         // warm wooden floor
            ctx.fillStyle = (ty % 2) ? '#6a4a30' : '#64462d'; ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(px, py + TILE - 2, TILE, 2); if ((tx + ty * 3) % 4 === 0) ctx.fillRect(px + 20, py, 2, TILE);
        } else {
            ctx.fillStyle = t === ',' ? ['#4a3a2e', '#46372b', '#4d3d30'][v % 3] : ['#2e2834', '#2b2531', '#302a36'][v % 3];
            ctx.fillRect(px, py, TILE, TILE);
        }
        if (L.tile(tx, ty - 1) === '#') { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px, py, TILE, 10); }
        if (t === 'u') { ctx.fillStyle = (tx + ty) % 2 ? '#8a3a4a' : '#7a3242'; ctx.fillRect(px, py, TILE, TILE); if (v % 3 === 0) circle(ctx, px + 24, py + 24, 6, '#c9a24a'); }
        if (t === 'X' && L.tile(tx, ty - 1) !== 'X') outlinedText(ctx, '<- to the World Map', px + 6, py + 14, 11, '#9be7ff', 'left');
        if (t === 'O' || t === 'Z') {          // Granny's round front door
            ctx.fillStyle = '#2a1a10'; ctx.fillRect(px, py, TILE, TILE);
            if (t === 'Z') { rrect(ctx, px + 4, py, 40, TILE, 4, '#7a4a2a'); circle(ctx, px + 34, py + 24, 3, '#ffd23f'); }
            if (L.tile(tx, ty - 1) !== 'O' && L.tile(tx, ty - 1) !== 'Z') outlinedText(ctx, 'GRANNY\'S', px + 24, py - 8, 11, '#ffd27a');
        }
        if (t === 'b') { rrect(ctx, px + 2, py + 2, 44, 44, 2, '#5a3a22'); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) ctx.fillRect(px + 6 + j * 10, py + 6 + i * 13, 7, 10); ctx.fillStyle = ['#c0392b', '#2f80ed', '#27ae60', '#ffd23f'][v % 4]; ctx.fillRect(px + 6, py + 6, 7, 10); }
        if (t === 'f') { rrect(ctx, px, py + 4, TILE, 40, 3, '#6a6272'); ctx.fillStyle = '#1a1010'; ctx.fillRect(px + 8, py + 16, 32, 26); const f = 10 + Math.sin(time * 9 + tx) * 4; ctx.fillStyle = '#ff9f1c'; ctx.beginPath(); ctx.moveTo(px + 12, py + 42); ctx.quadraticCurveTo(px + 24, py + 42 - f * 2, px + 36, py + 42); ctx.fill(); }
        if (t === 'p') { circle(ctx, px + 24, py + 28, 16, '#3a3a44'); ellipse(ctx, px + 24, py + 18, 15, 5, '#c98a3c'); for (let i = 0; i < 2; i++) { const q = (time * 0.6 + i / 2) % 1; circle(ctx, px + 20 + i * 8, py + 12 - q * 24, 3 + q * 4, `rgba(255,255,255,${0.4 * (1 - q)})`); } }
        if (t === 't') { rrect(ctx, px + 2, py + 6, 44, 36, 4, '#8a5a3a'); if (L.tile(tx - 1, ty) !== 't' && L.tile(tx, ty - 1) !== 't') { circle(ctx, px + 30, py + 30, 8, '#f2efe6'); circle(ctx, px + 30, py + 30, 5, '#c98a3c'); } }
        if (t === 'g') { rrect(ctx, px + 8, py + 6, 32, 34, 6, '#7a4a2a'); ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(px + 24, py + 44, 22, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
        if (t === 'e') { rrect(ctx, px, py + 4, TILE, 40, 3, '#e8e2d8'); if (L.tile(tx - 1, ty) !== 'e') rrect(ctx, px + 4, py + 8, 18, 14, 4, '#ffffff'); ctx.fillStyle = '#7a4a8a'; ctx.fillRect(px, py + 26, TILE, 18); }
        if (t === 'M') {        // Granny's giant glowing mushroom
            ctx.fillStyle = '#e8e2d8'; ctx.fillRect(px + 18, py + 10, 12, 34);
            ctx.fillStyle = '#7fd3ff'; ctx.beginPath(); ctx.arc(px + 24, py + 14, 28, Math.PI, 0); ctx.fill();
            ctx.globalCompositeOperation = 'lighter'; circle(ctx, px + 24, py + 10, 46 + Math.sin(time * 2) * 4, 'rgba(127,211,255,0.14)'); ctx.globalCompositeOperation = 'source-over';
        }
        if (t === 'c') { rrect(ctx, px + 4, py + 8, 40, 34, 3, '#6a4a2a'); ctx.strokeStyle = '#4a3018'; ctx.lineWidth = 3; ctx.strokeRect(px + 6, py + 10, 36, 30); }
        if (t === 'L') { ctx.fillStyle = '#3a3a44'; ctx.fillRect(px + 22, py + 6, 4, 36); circle(ctx, px + 24, py + 8, 7, '#ffd27a'); ctx.globalCompositeOperation = 'lighter'; circle(ctx, px + 24, py + 8, 50, 'rgba(255,200,120,0.08)'); ctx.globalCompositeOperation = 'source-over'; }
    },
};

// ============================================================
// GRANNY: standing in front of a little girl and her bunny, holding a ROLLING PIN.
// (Nobody gets past Granny. Nobody.)
class GrannyNPC extends NPC {
    constructor(x, y) { super(x, y, 'granny'); this.tied = true; }        // (tied = "on guard", until you beat the Warden)
    update(dt, game) { this.t += dt; if (!this.tied) super.update(dt, game); else if (game.boss && !game.boss.dead) this.facing = angleTo(this, game.boss); }
    draw(ctx, time) {
        drawPerson(ctx, this.x, this.y, this.look, { facing: this.facing, moving: this.moving, walkT: this.walkT });
        if (this.tied) {
            // her rolling pin, held up high
            ctx.save(); ctx.translate(this.x + 12, this.y - 18 + Math.sin(time * 4) * 2); ctx.rotate(-0.6);
            rrect(ctx, -14, -3, 28, 6, 3, '#c9a27a'); ctx.fillStyle = '#8a6a4a'; ctx.fillRect(-20, -1.5, 6, 3); ctx.fillRect(14, -1.5, 6, 3);
            ctx.restore();
            if (Math.sin(time * 1.3) > 0.7) outlinedText(ctx, 'Stay behind me, dear.', this.x, this.y - 48, 12, '#ffffff');
        }
        if (this.throwFx > 0) { this.throwFx -= 1 / 60; outlinedText(ctx, 'HOT SOUP!', this.x, this.y - 52, 14, '#ffb347'); }
    }
}

// CLOVER the bunny: soft white with a little brown patch, and a clover-leaf on her collar
function drawClover(ctx, x, y, time, facing = 1, s = 1.6) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * facing, s);
    // a dark outline so she shows up on anything
    ctx.fillStyle = '#3a2a35'; ctx.beginPath(); ctx.ellipse(0, 0, 10.5, 8.5, 0, 0, 7); ctx.fill(); circle(ctx, 8, -5, 7, '#3a2a35');
    ctx.beginPath(); ctx.ellipse(6, -14, 3.4, 7.4, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(10, -14, 3.4, 7.4, 0, 0, 7); ctx.fill();
    ellipse(ctx, 0, 0, 9, 7, '#ffffff'); circle(ctx, 8, -5, 5.5, '#ffffff');
    ellipse(ctx, -3, -2, 4, 3, '#c9a27a');                                  // her brown patch
    ellipse(ctx, 6, -14, 2, 6, '#ffffff'); ellipse(ctx, 10, -14, 2, 6, '#ffffff');
    ellipse(ctx, 6, -14, 1, 4, '#ffb3c8'); ellipse(ctx, 10, -14, 1, 4, '#ffb3c8');
    circle(ctx, 10, -6, 1.3, '#1b1b2f'); circle(ctx, 13, -4 + Math.sin(time * 12) * 0.4, 1, '#ff8fa3');   // (her nose wiggles)
    circle(ctx, -9, -2, 3, '#f2f2f2');
    ctx.fillStyle = '#6fdc5a'; for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + i * 2.1; circle(ctx, 4 + Math.cos(a) * 1.6, 1 + Math.sin(a) * 1.6, 1.4, '#6fdc5a'); }
    ctx.restore();
}

// a little girl with curly orange hair, holding her bunny, CLOVER. (Nora's idea!)
const BUNNY_GIRL_LOOK = { skin: '#ffdbb5', hair: '#ff7b2e', hairStyle: 'curly', outfit: 'hoodie', shirt: '#6fdc5a', accent: '#ffffff', pants: '#2f80ed', shoes: '#ff6fd8', hat: 'none' };
class BunnyGirl extends NPC {
    constructor(x, y) { super(x, y, 'bunnygirl'); }
    draw(ctx, time) {
        drawPerson(ctx, this.x, this.y, this.look, { facing: this.facing, moving: this.moving, walkT: this.walkT });
        // CLOVER, held up in her arms (big enough to see!)
        drawClover(ctx, this.x + 14, this.y + 2, time, Math.cos(this.facing) < 0 ? -1 : 1, 1.5);
        if (game.granny && game.granny.tied && Math.sin(time * 1.7 + 1) > 0.8) outlinedText(ctx, '*hugs Clover tight*', this.x, this.y - 42, 11, '#ffd0a8');
    }
}

// ============================================================
// WARDEN KNUCKLES - one last time. He brought every guard he has.
// He thinks he's the good guy. (He's wrong. But he's not EVIL.)
//   BATON SWING  - a red wedge in front of him
//   CHARGE       - he lines up and RUNS. Make him hit a wall: he gets dizzy!
//   HANDCUFFS    - he throws cuffs. Get caught = stuck for a second (mash SPACE)
//   WHISTLE      - two guards come running
//   ...and once he's hurt, GRANNY starts helping. With HOT SOUP.
class WardenFinal extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 24; this.hp = this.maxHp = SETTINGS.wardenFinalHealth;
        this.isBoss = true; this.knockResist = 0.12; this.coinDrop = [16, 22]; this.countsForGate = false; this.touchDamage = 0;
        this.awake = false; this.dizzy = false; this.state = 'walk'; this.timer = 1; this.cd = 1.4; this.facing = Math.PI; this.walkT = 0; this.calls = 0; this.soupT = 2.5; this.cuffs = [];
    }
    canBeHit() { return !this.dead && this.awake && !this.dizzy; }
    canTouch() { return !this.dead && this.awake && !this.dizzy && this.state === 'charge'; }
    die(game) { this.dizzy = true; this.hp = 0; this.state = 'beaten'; this.vx = this.vy = 0; this.cuffs = []; sparkleBurst(this.x, this.y - 40, '#ffe066', 18); Sound.play('bonk'); game.shake = 10; game.dropLoot(this); }
    update(dt, game) {
        this.t += dt; this.flash -= dt;
        if (!this.awake || this.dizzy) { this.vx = this.vy = 0; this.physics(dt, game); return; }
        const p = game.player, a = angleTo(this, p), k = this.hp / this.maxHp;
        this.cd -= dt; this.timer -= dt;
        // the handcuffs in the air
        for (const c of this.cuffs) {
            c.x += c.vx * dt; c.y += c.vy * dt; c.life -= dt;
            if (dist(c, p) < 22 && !(p.netT > 0)) { c.life = 0; p.netT = 1.2; FloatText.add(p.x, p.y - 50, 'CUFFED! Mash SPACE!', '#9be7ff', 16); Sound.play('clank'); }
            if (game.level.isSolid(Math.floor(c.x / TILE), Math.floor(c.y / TILE))) c.life = 0;
        }
        this.cuffs = this.cuffs.filter((c) => c.life > 0);
        // whistle for backup
        if ((this.calls === 0 && k < 0.66) || (this.calls === 1 && k < 0.33)) {
            this.calls++; Sound.play('whistle'); FloatText.add(this.x, this.y - 90, '*TWEEEET!* GUARDS!', '#ffb347', 18);
            for (const dy of [-1, 1]) { const g = new JailGuard(42.6 * TILE, (10.5 + dy * 2.5) * TILE); g.aggro = true; game.enemies.push(g); poof(g.x, g.y, 0.5); }
        }
        // Granny helps (once he's hurt): HOT SOUP to the face
        if (k < 0.5) {
            this.soupT -= dt;
            if (this.soupT <= 0 && this.state !== 'charge') {
                if (this.state !== 'walk') { this.state = 'walk'; this.cd = 0.6; }
                this.soupT = rand(7, 10); this.stunT = 1.6;
                const gr = game.granny; if (gr) gr.throwFx = 1;
                for (let i = 0; i < 16; i++) Particles.add({ x: this.x + rand(-20, 20), y: this.y - 40, vx: rand(-120, 120), vy: rand(-160, 0), life: 0.7, size: 5, color: pick(['#c98a3c', '#e8a87c', '#ffffff']), drag: 2 });
                FloatText.add(this.x, this.y - 90, pick(['SPLASH! OW! Hot hot HOT!', 'Is that... MUSHROOM SOUP?!', 'Ma\'am! PLEASE!']), '#ffb347', 16); Sound.play('steam');
            }
        }
        this.vx = this.vy = 0;
        switch (this.state) {
            case 'walk':
                this.facing = a; this.walkT += dt;
                this.vx = Math.cos(a) * 85; this.vy = Math.sin(a) * 85;
                if (this.cd <= 0) {
                    const d = dist(this, p), m = pick(d < 170 ? ['baton', 'baton', 'charge', 'cuffs'] : ['charge', 'cuffs', 'cuffs']);
                    if (m === 'baton') { this.state = 'batonWarn'; this.timer = 0.7; this.atkA = a; }
                    if (m === 'charge') { this.state = 'chargeWarn'; this.timer = 0.9; this.atkA = a; Sound.play('grumble'); }
                    if (m === 'cuffs') { this.state = 'cuffWarn'; this.timer = 0.6; }
                }
                break;
            case 'batonWarn':
                if (this.timer <= 0) { this.state = 'walk'; this.cd = rand(1.0, 1.5); Sound.play('swing'); hitArc(game, this.x, this.y, 130, this.atkA, 1.8, 1); this.swingFx = 0.25; }
                break;
            case 'chargeWarn':
                if (this.timer > 0.3) this.atkA = angleTo(this, p);
                this.facing = this.atkA;
                if (this.timer <= 0) { this.state = 'charge'; this.timer = 1.0; Sound.play('swing'); }
                break;
            case 'charge': {
                this.vx = Math.cos(this.atkA) * 480; this.vy = Math.sin(this.atkA) * 480; this.walkT += dt * 2;
                if (Math.random() < 0.5) dust(this.x, this.y + 14, 1);
                if (dist(this, p) < this.r + p.r) p.hurt(1, this.x, this.y, game);
                const hit = this.physics(dt, game);
                if (hit) { this.state = 'bonked'; this.timer = 2.2; game.shake = 10; Sound.play('bonk'); FloatText.add(this.x, this.y - 70, 'BONK! He\'s dizzy: HIT HIM!', '#ffe066', 16); }
                else if (this.timer <= 0) { this.state = 'walk'; this.cd = 1.0; }
                return;
            }
            case 'bonked': if (this.timer <= 0) { this.state = 'walk'; this.cd = 0.8; } break;
            case 'cuffWarn':
                this.facing = a;
                if (this.timer <= 0) {
                    const n = k < 0.5 ? 3 : 2;
                    for (let i = 0; i < n; i++) { const q = a + (i - (n - 1) / 2) * 0.28; this.cuffs.push({ x: this.x, y: this.y - 20, vx: Math.cos(q) * 300, vy: Math.sin(q) * 300, life: 2, spin: 0 }); }
                    Sound.play('swing'); this.state = 'walk'; this.cd = rand(1.2, 1.7);
                }
                break;
        }
        this.swingFx = (this.swingFx || 0) - dt;
        this.physics(dt, game);
    }
    drawGround(ctx, time) {
        if (this.dizzy) return;
        if (this.state === 'batonWarn') drawWarnWedge(ctx, this.x, this.y, 130, this.atkA, 1.8, time);
        if (this.state === 'chargeWarn') { ctx.strokeStyle = `rgba(255,60,40,${0.35 + Math.sin(time * 20) * 0.2})`; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(this.x + Math.cos(this.atkA) * 600, this.y + Math.sin(this.atkA) * 600); ctx.stroke(); }
    }
    draw(ctx, time) {
        for (const c of this.cuffs) { ctx.strokeStyle = '#c9c9d9'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(c.x - 6, c.y, 6, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(c.x + 6, c.y, 6, 0, 7); ctx.stroke(); }
        ctx.save(); ctx.translate(this.x, this.y + 6); ctx.scale(1.5, 1.5);
        if (this.dizzy) ctx.rotate(0.12);
        drawPerson(ctx, 0, 0, WARDEN_LOOK, { facing: this.dizzy ? Math.PI / 2 : this.facing, moving: this.state === 'walk' || this.state === 'charge', walkT: this.walkT });
        // his baton
        const ba = this.state === 'batonWarn' ? this.atkA - 1.4 : this.swingFx > 0 ? this.atkA + 1 : this.facing + 0.8;
        ctx.save(); ctx.translate(Math.cos(this.facing + 0.6) * 10, -4); ctx.rotate(ba); ctx.fillStyle = '#1b1b22'; ctx.fillRect(0, -2, 22, 4); ctx.restore();
        ctx.restore();
        if (this.stunT > 0) outlinedText(ctx, '*soup in the eyes*', this.x, this.y - 70, 13, '#ffb347');
        if (this.state === 'batonWarn' || this.state === 'chargeWarn') outlinedText(ctx, '!', this.x, this.y - 66, 26, '#ff5e3a');
        if (this.state === 'bonked' || this.dizzy) drawDizzyStars(ctx, this.x, this.y - 64, time);
        this.drawFlash(ctx, 22, 34);
    }
}

// ============================================================
// THE TUNNEL SHADES: they just want to get past you... to GRANNY'S DOOR.
const RUNNER_SHADE_LOOK = { ...SHADE_LOOK, shirt: '#5a1f6a', accent: '#ff6fd8' };       // the runners are a little pinker (and FAST)
class TunnelShade extends Monster {
    // big = a BRUTE shade: slow, tough, and it SLAMS the door hard
    // runner = a quick little Shade that IGNORES you and goes straight for the door
    constructor(x, y, big, runner) {
        super(x, y);
        this.big = !!big; this.runner = !big && !!runner;
        this.r = big ? 20 : 13; this.hp = this.maxHp = big ? SETTINGS.grannyBruteHp : runner ? 2 : 4;
        this.coinDrop = [0, 1]; this.countsForGate = false; this.touchDamage = 1; this.facing = 0;
        this.orbCD = rand(1.5, 3.5); this.wob = rand(0, 6); this.knockResist = big ? 0.2 : 0.7;
        this.state = 'go'; this.timer = 0; this.dashCD = rand(2, 4);
    }
    die(game) { this.dead = true; poof(this.x, this.y, this.big ? 1.4 : 0.7, ['#8e44ff', '#2b1d40', '#b48cff']); Sound.play('poof'); if (Math.random() < (this.big ? 0.8 : 0.12)) game.pickups.push(makePickup(Math.random() < 0.4 ? 'heart' : 'coin', this.x, this.y)); }
    update(dt, game) {
        const p = game.player, door = game.grannyDoor;
        this.orbCD -= dt; this.dashCD -= dt; this.timer -= dt;
        const toP = dist(this, p);
        // the little ones go for YOU (and your friends) when you're close... the big ones only want the DOOR
        let tx = door.x + TILE, ty = door.y;
        if (this.x < 25 * TILE) ty = 10.5 * TILE + Math.sin(this.t + this.wob) * TILE * 0.8;      // funnel into the narrow tunnel
        if (!this.big && !this.runner) {
            let tgt = toP < 240 ? p : null;
            if (!tgt) for (const f of partyFriends(game)) if (dist(this, f) < 140) { tgt = f; break; }
            if (tgt) { tx = tgt.x; ty = tgt.y; }
        }
        if (this.state === 'windup') {            // ...about to LUNGE (watch for the flash)
            this.vx = this.vy = 0;
            if (this.timer <= 0) { this.state = 'lunge'; this.timer = 0.35; this.lungeA = angleTo(this, p); Sound.play('swing'); }
            this.physics(dt, game); return;
        }
        if (this.state === 'lunge') {
            this.vx = Math.cos(this.lungeA) * 430; this.vy = Math.sin(this.lungeA) * 430;
            if (this.timer <= 0) { this.state = 'go'; this.dashCD = rand(2.2, 3.5); }
            this.physics(dt, game); this.checkDoor(game); return;
        }
        if (!this.big && !this.runner && toP < 170 && this.dashCD <= 0) { this.state = 'windup'; this.timer = 0.45; }
        const a = Math.atan2(ty - this.y, tx - this.x);
        this.facing = a;
        const sp = this.big ? 85 : this.runner ? 195 : (this.x > 25 * TILE ? 150 : 125);
        this.vx = Math.cos(a) * sp; this.vy = Math.sin(a) * sp + Math.sin(this.t * 4 + this.wob) * 30;
        if (this.orbCD <= 0 && toP < 420) {
            this.orbCD = this.big ? rand(2.5, 3.5) : rand(2, 3.5);
            const n = this.big ? 3 : 1;
            for (let i = 0; i < n; i++) game.shots.push(new Shot(this.x, this.y - 14, angleTo(this, p) + (i - (n - 1) / 2) * 0.25, { speed: 230, team: 'bad', damage: 1, kind: 'orb', r: 7, life: 2.5 }));
            Sound.play('orb');
        }
        this.physics(dt, game);
        this.checkDoor(game);
    }
    checkDoor(game) {
        const door = game.grannyDoor;
        if (this.y < 0 || this.y > game.level.h * TILE || this.x < 0) { this.dead = true; return; }      // (lost in the rock? gone)
        if (this.x <= door.x - 6) return;
        this.dead = true;
        const dmg = this.big ? 3 : 1;
        game.swarmDef.door -= dmg;
        poof(this.x, this.y, 0.8, ['#8e44ff', '#2b1d40']); Sound.play('crash'); game.shake = this.big ? 14 : 7;
        FloatText.add(door.x, door.y - 60, this.big ? 'SLAM!!! The door CRACKS!' : 'BANG! The door!', '#ff8fa3', this.big ? 20 : 16);
    }
    draw(ctx, time) {
        if (this.state === 'windup') { ctx.globalCompositeOperation = 'lighter'; circle(ctx, this.x, this.y - 10, 26, `rgba(255,80,200,${0.3 + Math.sin(time * 40) * 0.2})`); ctx.globalCompositeOperation = 'source-over'; }
        ctx.globalAlpha = 0.92;
        if (this.big) { ctx.save(); ctx.translate(this.x, this.y); ctx.scale(1.6, 1.6); drawPerson(ctx, 0, Math.sin(this.t * 3) * 1.5, SHADE_LOOK, { facing: this.facing, glowEyes: true }); ctx.restore(); }
        else drawPerson(ctx, this.x, this.y + Math.sin(this.t * 5) * 2, this.runner ? RUNNER_SHADE_LOOK : SHADE_LOOK, { facing: this.facing, glowEyes: true, moving: this.runner, walkT: this.t * 2 });
        if (this.runner && Math.random() < 0.3) Particles.add({ x: this.x - Math.cos(this.facing) * 12, y: this.y - 8, life: 0.3, size: 4, color: '#ff6fd8', glow: true });
        ctx.globalAlpha = 1;
        if (this.big && this.hp < this.maxHp) { rrect(ctx, this.x - 20, this.y - 58, 40, 5, 2, 'rgba(0,0,0,0.6)'); rrect(ctx, this.x - 20, this.y - 58, 40 * this.hp / this.maxHp, 5, 2, '#b48cff'); }
        this.drawFlash(ctx, this.big ? 18 : 12, this.big ? 26 : 18);
    }
}

// ============================================================
// GRANNY'S TUNNEL + HOME - the rules
const GRANNY_AREA = {
    node: 'home',
    map: 'surface',
    look: 'dark',
    noEmbers: true,
    get music() { return game.bossFight || game.swarmDef ? 'boss' : 'cozy'; },

    spot(game, key) {
        if (key === 'home') return { x: 50.5 * TILE, y: 15.5 * TILE };
        if (key === 'door') return { x: 39.5 * TILE, y: 10.5 * TILE };
        return { x: 3 * TILE, y: 10.5 * TILE };
    },

    setup(game) {
        const L = game.level = new Level(GRANNY_1, GRANNY_THEME);
        const pr = game.progress;
        game.boss = null; game.bossFight = false; game.swarmDef = null; game.bubble = null; game.mossCall = null;
        if (game.entry !== 'door') game.swarmHalf = false;
        L.arena = { x1: 42 * TILE, y1: 3 * TILE, x2: 63 * TILE, y2: 19 * TILE };
        game.grannyDoor = { x: 41 * TILE, y: 10.5 * TILE };
        const chair = tilesCenter(findTiles(L, 'g'));
        game.granny = new GrannyNPC(chair.x - TILE * 0.9, chair.y + TILE * 1.2); game.granny.tied = !pr.seen.wardenBeaten; game.npcs.push(game.granny);
        game.bunnyGirl = new BunnyGirl(chair.x + TILE * 0.3, chair.y + TILE * 1.4); game.npcs.push(game.bunnyGirl);
        game.mushroomPhone = tilesCenter(findTiles(L, 'M'));
        game.soupPot = tilesCenter(findTiles(L, 'p'));
        game.bed = tilesCenter(findTiles(L, 'e')); game.night = null;
        if (!pr.seen.wardenBeaten) {
            for (const m of L.monsterSpawns) {
                let e = null;
                if (m.kind === '1') e = new JailGuard(m.x, m.y);
                if (m.kind === '2') e = new RiotGuard(m.x, m.y);
                if (e) { e.countsForGate = false; e.home = { x: m.x, y: m.y }; game.enemies.push(e); }
            }
            game.boss = new WardenFinal(L.bossSpawn.x, L.bossSpawn.y); game.enemies.push(game.boss);
        }
        game.pickups = L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
        L.playerStart = this.spot(game, game.entry);
        game.campCheckpoint = this.spot(game, game.entry === 'home' ? 'home' : 'west');
    },

    onEnter(game) {
        const pr = game.progress;
        if (game.entry === 'home' && pr.seen.flashback && !pr.seen.flashAfter) {
            game.cinematic = true;
            Dialog.start(STORY.flashAfter, () => { pr.seen.flashAfter = true; game.save(); this.startSwarm(game, true); });
            return;
        }
        if (pr.seen.flashAfter && !pr.seen.swarmHeld) { this.startSwarm(game, false); return; }
        if (pr.seen.swarmHeld && !pr.done.granny) { this.afterSwarm(game); return; }
        if (!pr.seen.grannyRaid) { pr.seen.grannyRaid = true; game.save(); game.cinematic = true; Dialog.start(STORY.grannyRaidArrive, () => { game.cinematic = false; game.showBanner('SAVE GRANNY!', 'Get to her house at the end of the tunnel!', 3.5); }); return; }
        if (!pr.seen.wardenBeaten) { game.showBanner('SAVE GRANNY!', 'Her house is at the end of the tunnel.', 2.5); return; }
        game.showBanner('GRANNY\'S HOME', 'Soup\'s on.', 2.5);
    },

    retry(game) {
        const pr = game.progress, old = game.player;
        game.shots = []; Particles.list = []; FloatText.list = [];
        if (game.bossFight && game.boss) {
            game.makeHero({ x: 44 * TILE, y: 10.5 * TILE });
            game.enemies = game.enemies.filter((e) => !(e instanceof WardenFinal) && !(e instanceof JailGuard));
            game.boss = new WardenFinal(52.5 * TILE, 8 * TILE); game.boss.awake = true; game.enemies.push(game.boss);
            game.showBanner('TRY AGAIN!', 'Make him CHARGE into a wall... then hit him!', 3);
        } else if (game.swarmDef) {
            game.makeHero(this.spot(game, 'door'));
            this.startSwarm(game, false, true);
        } else game.makeHero(game.campCheckpoint);
        game.player.special = old.special;
        for (const a of game.allies) a.teleportTo(game.player);
        game.snapCamera(); game.state = 'play';
        return true;
    },

    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, B = game.boss, S = game.swarmDef;
        if (game.night) { this.updateNight(game, dt); return; }
        if (game.waitWalk) {          // waiting for Granny and Nora to walk over (then the talk starts)
            const W = game.waitWalk; W.t += dt;
            if (W.t > 4 || W.who.every((n) => !n.walkTo)) { game.waitWalk = null; W.then(); }
            return;
        }
        if (game.bubble) { this.updateBubble(game, dt); }
        if (game.cinematic) return;
        leashMonsters(game, dt);
        // ---- WARDEN KNUCKLES ----
        if (B && !pr.seen.wardenBeaten && !game.bossFight && p.x > 42.6 * TILE) {
            game.cinematic = true;
            setTiles(L, findTiles(L, 'O'), 'Z'); Sound.play('clank');
            Dialog.start(STORY.wardenFinalMeet, () => {
                game.cinematic = false; game.bossFight = true; B.awake = true; game.checkpoint = 'boss';
                game.showBanner('WARDEN KNUCKLES', 'Make him CHARGE into a wall. Watch out for the handcuffs!', 4);
            });
            return;
        }
        if (game.bossFight && B && B.dizzy) {
            game.bossFight = false; game.cinematic = true;
            for (const e of game.enemies) if (e instanceof JailGuard && !e.dizzy) e.die(game);
            Dialog.start(STORY.wardenFinalWin, () => {
                pr.seen.wardenBeaten = true; game.save();
                setTiles(L, findTiles(L, 'Z'), 'O');
                // he trudges out the door... and he's gone
                B.dead = true; poof(B.x, B.y, 1, ['#5a4a3a', '#ffffff']);
                for (const e of game.enemies) if (e instanceof JailGuard) { e.dead = true; poof(e.x, e.y, 0.6, ['#ffffff']); }
                game.granny.tied = false;
                Sound.play('freed');
                Dialog.start(STORY.grannyReunion, () => {
                    pr.soup = Math.max(pr.soup, 3); game.save(); Sound.play('heart');
                    game.showBanner('GRANNY IS SAFE!', 'Healing Soup filled up!', 3);
                    Dialog.start(STORY.grannyStory, () => { game.save(); game.enterArea('flashback'); });
                });
            });
            return;
        }
        if (game.bossFight) return;
        // ---- HOLD THE TUNNEL ----
        if (S) { this.updateSwarm(game, dt); return; }
        if (L.tileAt(p.x, p.y) === 'X') { game.save(); pr.mapId = 'surface'; pr.mapNode = 'home'; game.goToMap(); return; }
        if (Input.hit('t')) { game.fastTravel(); return; }
        // ---- the planning (Jupiter's spell + the Mossbeard call) ----
        if (game.bubble) return;
        game.prompt = null;
        if (pr.done.granny || pr.seen.wardenBeaten) {
            if (dist(game.bunnyGirl, p) < 64) {
                game.prompt = { x: game.bunnyGirl.x, y: game.bunnyGirl.y - 52, text: `ENTER = talk to ${SETTINGS.bunnyGirlName} (and Clover)` };
                if (Input.hit('enter')) Dialog.start(STORY.bunnyGirlTalk);
                return;
            }
            if (!game.granny.tied && dist(game.granny, p) < 64) {
                game.prompt = { x: game.granny.x, y: game.granny.y - 52, text: 'ENTER = talk to Granny' };
                if (Input.hit('enter')) Dialog.start(STORY.grannyHomeTalk);
                return;
            }
            // the night before the capital: sleep... then Mossbeard's roots
            if (pr.done.granny && !pr.seen.grannySlept && dist(game.bed, p) < 100) {
                game.prompt = { x: game.bed.x, y: game.bed.y - 50, text: 'ENTER = get some sleep (big day tomorrow)' };
                if (Input.hit('enter')) Dialog.start(STORY.grannyBedAsk, () => this.startNight(game));
                return;
            }
            if (pr.seen.grannySlept && dist(game.mushroomPhone, p) < 90) {
                game.prompt = { x: game.mushroomPhone.x, y: game.mushroomPhone.y - 60, text: pr.seen.rootRun ? 'ENTER = ride MOSSBEARD\'S ROOT CHUTE (to the capital)' : 'ENTER = the roots are MOVING...' };
                if (Input.hit('enter')) {
                    game.save();
                    if (!pr.seen.rootChute) Dialog.start(STORY.rootChuteStart, () => { pr.seen.rootChute = true; game.save(); RootRun.start(game); });
                    else RootRun.start(game);
                }
                return;
            }
            if (dist(game.soupPot, p) < 80) {
                game.prompt = { x: game.soupPot.x, y: game.soupPot.y - 50, text: pr.soup < 3 ? 'ENTER = fill up on Granny\'s soup' : 'Granny\'s soup pot (you\'re full)' };
                if (Input.hit('enter') && pr.soup < 3) { pr.soup = 3; game.save(); Sound.play('heart'); FloatText.add(p.x, p.y - 50, 'Healing Soup: FULL!', '#ff8fa3', 16); }
            }
        }
    },

    // ---- the night before the capital ----
    startNight(game) {
        const p = game.player; game.cinematic = true; game.prompt = null;
        game.night = { t: 0, dark: 0, stage: 'dusk', fire: { x: 52 * TILE, y: 3.6 * TILE } };
    },
    updateNight(game, dt) {
        const N = game.night, pr = game.progress;
        N.t += dt;
        if (N.stage === 'dusk') { N.dark = N.t / 1.6; if (N.t > 1.6) { N.stage = 'talk'; Dialog.start(STORY.grannyNight, () => { N.stage = 'sleep'; N.t = 0; N.zzz = true; Sound.play('snore'); }); } return; }
        if (N.stage === 'sleep') { if (N.t > 2) { N.stage = 'cut'; N.zzz = false; N.pic = drawMegaCopCut; Dialog.start(STORY.megacopLog, () => { N.pic = null; N.stage = 'sleep2'; N.t = 0; N.zzz = true; }); } return; }
        if (N.stage === 'sleep2') { if (N.t > 1.4) { N.stage = 'dawn'; N.t = 0; N.zzz = false; } return; }
        if (N.stage === 'dawn') {
            N.dark = 1 - N.t / 1.6;
            if (N.t > 1.6 && !N.done) {
                N.done = true; N.dark = 0; game.player.hp = game.player.maxHp; reviveParty(game);
                Dialog.start(STORY.grannyMorning, () => {
                    game.night = null; game.cinematic = false; pr.seen.grannySlept = true; game.save();
                    game.showBanner('MOSSBEARD\'S ROOT TUNNEL', 'Behind Granny\'s giant mushroom. To the capital!', 4);
                });
            }
        }
    },

    // ---- 50 SHADES, ONE NARROW TUNNEL ----
    startSwarm(game, first, quiet) {
        const pr = game.progress;
        game.enemies = game.enemies.filter((e) => !(e instanceof TunnelShade));
        // (halfway there? You start from the halfway CHECKPOINT)
        const max = game.swarmHalf ? Math.ceil(SETTINGS.grannySwarm / 2) : SETTINGS.grannySwarm;
        game.swarmDef = { left: max, spawned: 0, door: SETTINGS.grannyDoorHP, spawnT: 2, max };
        game.shots = [];
        if (first) {
            game.cinematic = true;
            const gw = new GloomWatcher(4 * TILE, 10.5 * TILE); game.npcs.push(gw); game.gloomPeek = gw;
            game.focus = gw;
            Dialog.start(STORY.swarmStart, () => {
                gw.leaving = true; game.cinematic = false;
                game.showBanner('HOLD THE TUNNEL!', `${SETTINGS.grannySwarm} Shades. Don't let them reach Granny's door!`, 4);
            });
        } else if (!quiet) game.showBanner('HOLD THE TUNNEL!', 'Don\'t let them reach Granny\'s door!', 3);
        game.campCheckpoint = this.spot(game, 'door');
    },
    updateSwarm(game, dt) {
        const S = game.swarmDef, pr = game.progress;
        if (game.gloomPeek && game.gloomPeek.alpha <= 0 && game.gloomPeek.leaving) { game.npcs = game.npcs.filter((n) => n !== game.gloomPeek); game.gloomPeek = null; }
        const alive = game.enemies.filter((e) => e instanceof TunnelShade && !e.dead).length;
        S.spawnT -= dt;
        if (S.spawnT <= 0 && S.spawned < S.max && alive < SETTINGS.grannySwarmAtOnce) {
            S.spawnT = rand(0.25, 0.55);
            const n = S.spawned, big = n % SETTINGS.grannyBruteEvery === SETTINGS.grannyBruteEvery - 1, runner = !big && n % 3 === 1;
            // ...and some burst right out of CRACKS in the narrow tunnel walls (close to the door!)
            const crack = !big && n > 4 && Math.random() < 0.3;
            const e = crack ? new TunnelShade(rand(28, 36) * TILE, (Math.random() < 0.5 ? 9.6 : 11.4) * TILE, false, runner)
                            : new TunnelShade(rand(2, 6) * TILE, rand(5, 16) * TILE, big, runner);
            if (crack) { poof(e.x, e.y, 0.9, ['#8e44ff', '#2b1d40', '#000000']); Sound.play('crunch'); FloatText.add(e.x, e.y - 40, 'out of the WALL!', '#d8b4ff', 13); }
            S.spawned++;
            game.enemies.push(e); poof(e.x, e.y, 0.5, ['#8e44ff', '#2b1d40']);
        }
        S.left = S.max - S.spawned + alive;
        if (!game.swarmHalf && S.max === SETTINGS.grannySwarm && S.left <= SETTINGS.grannySwarm / 2) { game.swarmHalf = true; Sound.play('heart'); reviveParty(game); game.showBanner('HALFWAY!', 'Checkpoint! (Your friends are back on their feet.)', 2.5); }
        if (S.door <= 0) {
            Sound.play('down'); game.shake = 12;
            game.showBanner('THEY GOT IN!', 'Granny chased them out with a rolling pin... but they\'re back. Again!', 4);
            const p = game.player, sp = this.spot(game, 'door'); p.x = sp.x; p.y = sp.y;
            this.startSwarm(game, false, true);
            return;
        }
        if (S.spawned >= S.max && alive === 0) {
            game.swarmDef = null; pr.seen.swarmHeld = true; game.save();
            Sound.play('win');
            this.afterSwarm(game);
        }
    },
    // after the fight: the walkie... then the PLAN
    afterSwarm(game) {
        const pr = game.progress;
        game.cinematic = true;
        const chain = [];
        if (!pr.seen.swarmWon) chain.push(['swarmWin', () => { pr.seen.swarmWon = true; }]);
        if (!pr.seen.megacopIntercept) chain.push(['megacopIntercept', () => { pr.seen.megacopIntercept = true; }]);
        chain.push(['spellPlan', () => {}]);
        const next = () => {
            const c = chain.shift();
            if (!c) {
                // Jupiter casts the spell... the clock is ticking
                game.save(); game.cinematic = false;
                game.bubble = { t: SETTINGS.spellSeconds, max: SETTINGS.spellSeconds };
                Sound.play('powerup');
                game.showBanner('THE BLOCKING SPELL', 'Gloom can\'t hear us. Quick: talk to Mossbeard through Granny\'s giant mushroom!', 4);
                return;
            }
            Dialog.start(STORY[c[0]], () => { c[1](); game.save(); next(); });
        };
        // Granny and Nora (with Clover) come out and walk over to everybody first
        const p = game.player, who = game.npcs.filter((n) => n === game.granny || n instanceof BunnyGirl);
        who.forEach((n, i) => { n.walkTo = { x: p.x + 60 + i * 44, y: p.y + (i ? 30 : -20) }; });
        if (who.length) game.waitWalk = { t: 0, who, then: next }; else next();
    },
    updateBubble(game, dt) {
        const B = game.bubble, p = game.player, pr = game.progress;
        if (B.calling || Dialog.active) return;
        B.t -= dt;
        if (B.t <= 0) {            // the bubble pops before you made the call! Jupiter tries again
            game.cinematic = true;
            Dialog.start(STORY.bubblePopped, () => { game.cinematic = false; B.t = B.max; Sound.play('powerup'); });
            return;
        }
        const m = game.mushroomPhone;
        if (dist(p, m) < 90) {
            game.prompt = { x: m.x, y: m.y - 60, text: 'ENTER = talk to Mossbeard (through the mushroom)' };
            if (Input.hit('enter')) {
                B.calling = true; B.callStart = B.t; game.cinematic = true;
                Dialog.start(STORY.mossCall, () => {
                    game.bubble = null; Sound.play('freed');
                    Dialog.start(STORY.theLeak, () => {
                        pr.done.granny = true; game.save(); game.cinematic = false;
                        game.showBanner('TOMORROW: THE CAPITAL', 'Get some sleep first. (Granny\'s bed)', 5);
                    });
                });
            }
        }
    },

    drawGround(ctx, game) {
        if (game.boss && !game.boss.dead && game.bossFight) game.boss.drawGround(ctx, game.time);
    },
    drawAbove(ctx, game) {
        const pr = game.progress, m = game.mushroomPhone;
        if (pr.seen.grannySlept && !pr.done.capital && m) {
            const bob = Math.sin(game.time * 3) * 4;
            rrect(ctx, m.x - 90, m.y - 110 + bob, 180, 34, 8, 'rgba(20,60,20,0.85)');
            outlinedText(ctx, 'TO THE CAPITAL!', m.x, m.y - 93 + bob, 18, '#b6ff9e');
            outlinedText(ctx, 'v', m.x, m.y - 64 + bob, 20, '#b6ff9e');
        }
        if (pr.done.granny && !pr.seen.grannySlept && game.bed && !game.night) outlinedText(ctx, 'zzz... (sleep here)', game.bed.x, game.bed.y - 40 + Math.sin(game.time * 3) * 3, 14, '#ffd27a');
    },
    drawOverlay(ctx, game) {
        const px = game.player.x - game.cam.x, py = game.player.y - game.cam.y;
        const g = ctx.createRadialGradient(px, py, 220, px, py, 700);
        g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(5,3,10,0.55)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        const B = game.bubble;
        if (B) {
            // inside Jupiter's bubble: everything is a little purple and wobbly
            ctx.fillStyle = `rgba(150,90,255,${0.12 + Math.sin(game.time * 3) * 0.03})`; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
            ctx.strokeStyle = 'rgba(216,180,255,0.5)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(VIEW_W / 2, VIEW_H / 2, VIEW_W / 2 - 10 + Math.sin(game.time * 2) * 6, VIEW_H / 2 - 10, 0, 0, Math.PI * 2); ctx.stroke();
            let left = B.t;
            if (B.calling && Dialog.active) { const n = Dialog.lines.length; left = Math.max(1, B.callStart - (B.callStart - 2) * (Dialog.i / Math.max(1, n - 1))); }
            const s = Math.max(0, Math.ceil(left));
            rrect(ctx, VIEW_W / 2 - 90, 10, 180, 44, 10, 'rgba(40,10,60,0.85)');
            outlinedText(ctx, `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, VIEW_W / 2, 32, 30, s <= 10 ? '#ff8fa3' : '#d8b4ff');
        }
    },
    goal(game) {
        const pr = game.progress, S = game.swarmDef;
        if (game.bossFight) return 'Beat WARDEN KNUCKLES!';
        if (S) return 'HOLD THE TUNNEL!';
        if (game.bubble) return 'Quick! Talk to Mossbeard through the GIANT MUSHROOM!';
        if (!pr.seen.wardenBeaten) return 'SAVE GRANNY! (her house is at the end of the tunnel)';
        if (pr.done.granny && !pr.seen.grannySlept) return 'Get some sleep (Granny\'s bed). Big day tomorrow.';
        if (pr.seen.grannySlept && !pr.done.capital) return 'Into MOSSBEARD\'S ROOT TUNNEL (the giant mushroom)';
        return 'Granny\'s home';
    },
    drawHud(ctx, game) {
        const B = game.boss, S = game.swarmDef, pr = game.progress;
        if (game.bossFight && B && !B.dizzy) drawBossBar(ctx, 'WARDEN KNUCKLES', Math.max(0, B.hp), B.maxHp, '#ffb347');
        if (S) {
            outlinedText(ctx, `SHADES LEFT: ${S.left}`, VIEW_W / 2, VIEW_H - 64, 20, '#d8b4ff');
            rrect(ctx, VIEW_W / 2 - 150, VIEW_H - 46, 300, 18, 6, 'rgba(0,0,0,0.6)');
            rrect(ctx, VIEW_W / 2 - 148, VIEW_H - 44, Math.max(4, 296 * S.door / SETTINGS.grannyDoorHP), 14, 4, S.door > 4 ? '#c98a3c' : '#ff4d6d');
            outlinedText(ctx, 'GRANNY\'S DOOR', VIEW_W / 2, VIEW_H - 37, 11, '#ffffff');
            if (!game.cinematic) drawPointer(ctx, game, game.grannyDoor, 'Granny\'s door', '#ffd27a');
        }
        if (game.bubble && !game.bubble.calling && !game.cinematic) drawPointer(ctx, game, game.mushroomPhone, 'Giant mushroom', '#7fd3ff');
        if (pr.done.granny && !pr.seen.grannySlept && !game.cinematic && !game.night) drawPointer(ctx, game, game.bed, 'Bed', '#ffd27a');
        if (pr.seen.grannySlept && !pr.done.capital && !game.cinematic) drawPointer(ctx, game, game.mushroomPhone, 'Root tunnel', '#b6ff9e');
        if (!pr.seen.wardenBeaten && !game.bossFight && !game.cinematic) drawPointer(ctx, game, game.grannyDoor, 'Granny\'s house', '#ffd27a');
    },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// THE FLASHBACK: EMBERFIELD, LONG AGO. You're YOUNG GRANNY.
//    v  the mountain (it's a volcano... nobody thinks about that)
//    G  Gideon's house   H  houses   w  the well   T  the deep tunnel
//    1  Gideon   t  trees   f  fence
const YOUNG_HAZEL = { skin: '#f2c18d', hair: '#6b3e1f', hairStyle: 'bun', outfit: 'hoodie', shirt: '#7a4a8a', accent: '#ffd23f', pants: '#4a3a2a', shoes: '#2b1d12', hat: 'none' };
const YOUNG_GIDEON = { skin: '#e0ac7e', hair: '#2b1d12', hairStyle: 'short', outfit: 'jacket', shirt: '#5a7a9a', accent: '#c9a24a', pants: '#3a3a4a', shoes: '#2b1d12', hat: 'none', glasses: true };
const FLASH_THEME = {
    tileChars: '#.,vGHwTtf',
    solid: '#vGHwtf',
    floor: '.',
    groundChars: '.,',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty), F = game.flash || {};
        if (t === '#') { ctx.fillStyle = '#4a3e36'; ctx.fillRect(px, py, TILE, TILE); return; }
        if (t === 'v') {
            ctx.fillStyle = ['#6a4a3a', '#644636', '#6e4e3e'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
            if (F.erupted && v % 4 === 0) { ctx.strokeStyle = `rgba(255,${120 + Math.sin(time * 6 + v) * 60},40,0.9)`; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px + 6, py + 4); ctx.lineTo(px + 24, py + 26); ctx.lineTo(px + 40, py + 44); ctx.stroke(); }
            return;
        }
        ctx.fillStyle = t === ',' ? ['#b89a6a', '#b39566', '#bd9f6e'][v % 3] : ['#7a9a4a', '#76964a', '#7e9e4e'][v % 3];
        ctx.fillRect(px, py, TILE, TILE);
        if (t === '.' && v % 5 === 0) { ctx.fillStyle = '#5a7a3a'; ctx.fillRect(px + (v % 30), py + 20, 3, 6); }
        if (t === 'H' || t === 'G') {
            const burning = t === 'G' && F.erupted;
            ctx.fillStyle = burning && F.years ? '#3a3030' : '#c9a27a'; ctx.fillRect(px, py, TILE, TILE);
            if (L.tile(tx, ty - 1) !== t) { ctx.fillStyle = burning ? '#2a2020' : '#a0522d'; ctx.fillRect(px - 2, py - 10, TILE + 4, 16); }
            if (L.tile(tx, ty + 1) !== t && L.tile(tx - 1, ty) === t && L.tile(tx + 1, ty) === t) rrect(ctx, px + 14, py + 18, 20, 30, 3, '#5a3a22');
            if (burning && !F.years) { const f = 18 + Math.sin(time * 9 + tx) * 7; ctx.fillStyle = '#ff9f1c'; ctx.beginPath(); ctx.moveTo(px + 4, py + 10); ctx.quadraticCurveTo(px + 24, py - f * 2, px + 44, py + 10); ctx.fill(); ctx.fillStyle = '#ffe066'; ctx.beginPath(); ctx.moveTo(px + 14, py + 10); ctx.quadraticCurveTo(px + 24, py - f, px + 34, py + 10); ctx.fill(); }
        }
        if (t === 'w') { circle(ctx, px + 24, py + 26, 18, '#8a8a94'); circle(ctx, px + 24, py + 26, 12, '#2a4a6a'); ctx.fillStyle = '#5a3a22'; ctx.fillRect(px + 8, py - 8, 4, 30); ctx.fillRect(px + 36, py - 8, 4, 30); ctx.fillRect(px + 6, py - 10, 36, 5); }
        if (t === 't') { ctx.fillStyle = '#5a3a22'; ctx.fillRect(px + 20, py + 24, 8, 20); circle(ctx, px + 24, py + 16, 20, '#3f6a2a'); circle(ctx, px + 16, py + 22, 12, '#4a7a32'); }
        if (t === 'f') { ctx.fillStyle = '#8a6a4a'; ctx.fillRect(px, py + 20, TILE, 4); ctx.fillRect(px + 4, py + 12, 4, 26); ctx.fillRect(px + 28, py + 12, 4, 26); }
        if (t === 'T') { ctx.fillStyle = '#05030a'; ctx.beginPath(); ctx.arc(px + (L.tile(tx - 1, ty) === 'T' ? 0 : TILE), py + TILE, TILE * 0.9, Math.PI, 0); ctx.fill(); }
    },
};
// a Shade that just... follows him around. (Not his shadow. OTHER shadows.)
class ShadeDecor {
    constructor(x, y) { this.x = x; this.y = y; this.r = 1; this.t = rand(0, 6); this.alpha = 0.85; }
    update(dt) { this.t += dt; this.alpha = Math.min(0.85, this.alpha + dt * 0.6); }
    draw(ctx, time) { ctx.globalAlpha = this.alpha; drawPerson(ctx, this.x + Math.sin(this.t * 1.3) * 6, this.y + Math.sin(this.t * 2) * 3, SHADE_LOOK, { facing: Math.PI / 2, glowEyes: true }); ctx.globalAlpha = 1; }
}
class Gideon extends NPC {
    constructor(x, y) { super(x, y, 'gideon'); this.target = null; this.speed = 0; this.walkT = 0; this.moving = false; this.grown = false; }
    update(dt, game) {
        this.t += dt;
        if (this.target) {
            const d = dist(this, this.target);
            this.moving = d > 6;
            if (this.moving) { const a = angleTo(this, this.target), s = Math.min(this.speed, d / dt); this.x += Math.cos(a) * s * dt; this.y += Math.sin(a) * s * dt; this.facing = a; this.walkT += dt; }
        } else { this.moving = false; super.update(dt, game); }
    }
    draw(ctx, time) {
        if (this.gone) return;
        if (this.grown) {          // years later...
            ctx.globalCompositeOperation = 'lighter'; circle(ctx, this.x, this.y - 10, 44, 'rgba(142,68,255,0.2)'); ctx.globalCompositeOperation = 'source-over';
            ctx.save(); ctx.translate(this.x, this.y); ctx.scale(1.3, 1.3); drawPerson(ctx, 0, 0, { ...GLOOM_LOOK, hat: 'none' }, { facing: Math.PI / 2, glowEyes: true, noShadow: true }); ctx.restore();
            return;
        }
        drawPerson(ctx, this.x, this.y, this.look, { facing: this.facing, moving: this.moving, walkT: this.walkT });
        if (!this.target && this.mark) outlinedText(ctx, '!', this.x, this.y - 50 + Math.sin(time * 5) * 3, 22, '#ffe066');
    }
}
const FLASH_AREA = {
    node: 'home',
    map: 'surface',
    look: 'flash',
    noEmbers: true,
    noNudge: true,
    noHud: true,
    get music() { return game.flash && game.flash.erupted && !game.flash.years ? 'boss' : game.flash && game.flash.years ? 'spooky' : 'cozy'; },

    setup(game) {
        const L = game.level = new Level(FLASH_1, FLASH_THEME);
        game.flash = { stage: 'find', erupted: false, years: false, fadeT: 0 };
        for (const m of L.monsterSpawns) if (m.kind === '1') { game.gideon = new Gideon(m.x, m.y); game.gideon.mark = true; game.npcs.push(game.gideon); }
        game.well = tilesCenter(findTiles(L, 'w'));
        game.tunnelMouth = tilesCenter(findTiles(L, 'T'));
        game.gideonHome = { x: 12.5 * TILE, y: 11.6 * TILE };
        game.shadesDecor = [];
    },
    onEnter(game) {
        // you are young Granny now. No dog, no friends, no sword. Just a girl in a little town.
        game.player.look = YOUNG_HAZEL; game.player.noWeapon = true;
        game.dog.away = true; game.allies = [];
        game.cinematic = true;
        Dialog.start(STORY.flashIntro, () => { game.cinematic = false; });
    },
    retry(game) { game.enterArea('flashback'); return true; },
    update(game, dt) {
        const F = game.flash, p = game.player, gd = game.gideon;
        if (F.fadeT > 0) {
            F.fadeT -= dt;
            if (F.fadeT <= 1 && F.then) { const f = F.then; F.then = null; f(); }
            return;
        }
        if (F.erupted && !F.years) { if (Math.random() < dt * 3) game.shake = Math.max(game.shake, 3); if (Math.random() < dt * 30) Particles.add({ x: game.cam.x + rand(0, VIEW_W), y: game.cam.y - 10, vy: rand(80, 160), vx: rand(-20, 20), life: 4, size: rand(2, 4), color: pick(['#ff9f1c', '#ffe066', '#ff6a3a']), glow: true }); }
        if (game.cinematic) return;
        game.prompt = null;
        if (F.stage === 'find') {
            if (dist(gd, p) < 70) {
                game.prompt = { x: gd.x, y: gd.y - 52, text: 'ENTER = talk to Gideon' };
                if (Input.hit('enter')) { gd.mark = false; Dialog.start(STORY.flashGideon, () => { F.stage = 'walk'; }); }
            }
            return;
        }
        if (F.stage === 'walk') {
            // Gideon walks with you
            const b = { x: p.x - Math.cos(p.facing) * 50, y: p.y - Math.sin(p.facing) * 50 };
            gd.target = b; gd.speed = 240;
            if (dist(p, game.well) < 140) {
                game.cinematic = true; gd.target = null;
                Dialog.start(STORY.flashSquare, () => {
                    // the ground SHAKES... and the mountain wakes up
                    F.erupted = true; game.shake = 20; Sound.play('rumble'); Sound.play('crash');
                    Dialog.start(STORY.flashEruption, () => {
                        gd.target = game.gideonHome; gd.speed = 300;
                        F.stage = 'run'; game.cinematic = false;
                    });
                });
            }
            return;
        }
        if (F.stage === 'run') {
            if (dist(gd, p) < 80 && dist(gd, game.gideonHome) < 20) {
                game.cinematic = true;
                Dialog.start(STORY.flashLoss, () => {
                    gd.target = { x: game.tunnelMouth.x, y: game.tunnelMouth.y + TILE * 1.4 }; gd.speed = 150;
                    F.stage = 'follow'; game.cinematic = false;
                });
            }
            return;
        }
        if (F.stage === 'follow') {
            if (dist(gd, gd.target) < 10 && dist(p, gd) < 120) {
                game.cinematic = true;
                Dialog.start(STORY.flashTunnel, () => {
                    gd.target = { x: game.tunnelMouth.x, y: game.tunnelMouth.y - 10 }; gd.speed = 80;
                    F.fadeT = 3; F.then = () => this.yearsLater(game);
                });
            }
        }
    },
    // ...years later.
    yearsLater(game) {
        const F = game.flash, gd = game.gideon, p = game.player;
        F.years = true; F.erupted = true;
        p.x = game.well.x; p.y = game.well.y + TILE * 2.2; p.facing = -Math.PI / 2; game.snapCamera();
        gd.target = null; gd.grown = true; gd.x = game.well.x + TILE * 1.6; gd.y = game.well.y - TILE * 0.6; gd.facing = Math.PI / 2;
        for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2, s = new ShadeDecor(gd.x + Math.cos(a) * 90, gd.y + Math.sin(a) * 55 + 10); game.npcs.push(s); game.shadesDecor.push(s); }
        game.cinematic = true;
        Dialog.start(STORY.flashReturn, () => {
            F.fadeT = 2.5; F.then = () => { game.player.noWeapon = false; game.progress.seen.flashback = true; game.save(); game.enterArea('granny', 'home'); };
        });
    },
    // Gideon's yard: you can tell it's HIS. (He measures EVERYTHING.) Plus signposts along the road.
    drawGround(ctx, game) {
        const F = game.flash, T = TILE, time = game.time;
        const sign = (tx, ty, lines) => {
            const x = tx * T, y = ty * T;
            ctx.fillStyle = '#6a4a2a'; ctx.fillRect(x - 2, y - 6, 5, 34);
            rrect(ctx, x - 62, y - 30, 124, 14 + lines.length * 13, 4, '#a07a4a');
            lines.forEach((l, i) => outlinedText(ctx, l, x, y - 21 + i * 13, 11, '#fff2d8'));
        };
        sign(13, 24, ['THE SQUARE  ->', 'GIDEON\'S HOUSE  ->']);
        sign(24.5, 14.2, ['<- GIDEON\'S HOUSE', 'THE WELL  v']);
        sign(19.5, 12.1, ['<- GIDEON\'S HOUSE']);
        if (F.years) return;
        // a little fence around his yard
        ctx.fillStyle = '#8a6a4a';
        for (let i = 0; i < 4; i++) { ctx.fillRect(9.2 * T + i * 26, 12.35 * T, 4, 22); }
        ctx.fillRect(9.2 * T, 12.5 * T, 82, 4);
        // his mailbox: LOOM
        ctx.fillStyle = '#5a3a22'; ctx.fillRect(9.4 * T, 10.9 * T, 4, 34); rrect(ctx, 9.4 * T - 14, 10.9 * T - 16, 32, 20, 6, '#c0392b');
        outlinedText(ctx, 'LOOM', 9.4 * T + 2, 10.9 * T - 6, 9, '#ffffff');
        // a GIANT thermometer stuck in the ground (the red line keeps going up...)
        const tx = 14.7 * T, ty = 10.2 * T;
        rrect(ctx, tx - 7, ty - 70, 14, 78, 7, '#f2efe6'); circle(ctx, tx, ty + 8, 11, '#c0392b');
        const lvl = F.erupted ? 70 : 44 + Math.sin(time * 0.8) * 4;
        ctx.fillStyle = '#c0392b'; ctx.fillRect(tx - 3, ty + 4 - lvl, 6, lvl);
        for (let i = 0; i < 6; i++) ctx.fillRect(tx + 7, ty - 60 + i * 11, 5, 2);
        // his little ground-temperature station: a tripod, a dial, and a notebook full of lines going UP
        const sx = 15.6 * T, sy = 11.6 * T;
        ctx.strokeStyle = '#5a5a64'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx - 12, sy + 14); ctx.lineTo(sx, sy - 10); ctx.lineTo(sx + 12, sy + 14); ctx.moveTo(sx, sy - 10); ctx.lineTo(sx, sy + 14); ctx.stroke();
        circle(ctx, sx, sy - 14, 9, '#e8e2d0'); ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx, sy - 14); ctx.lineTo(sx + Math.cos(-0.4 + Math.sin(time * 3) * 0.1) * 7, sy - 14 + Math.sin(-0.4) * 7); ctx.stroke();
        rrect(ctx, sx + 16, sy + 4, 20, 14, 2, '#f2efe6'); ctx.strokeStyle = '#2f80ed'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(sx + 18, sy + 15); ctx.lineTo(sx + 25, sy + 11); ctx.lineTo(sx + 34, sy + 6); ctx.stroke();
        if (F.stage === 'find' && Math.sin(time * 2) > 0) outlinedText(ctx, '"...warmer again."', 12.5 * T, 9.3 * T, 12, '#ffffff');
    },
    drawOverlay(ctx, game) {
        const F = game.flash;
        // an old memory: warm, faded, sepia
        ctx.fillStyle = F.years ? 'rgba(60,20,90,0.3)' : F.erupted ? 'rgba(180,50,20,0.28)' : 'rgba(150,110,60,0.3)';
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        const g = ctx.createRadialGradient(VIEW_W / 2, VIEW_H / 2, 200, VIEW_W / 2, VIEW_H / 2, 620);
        g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(40,20,5,0.6)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        outlinedText(ctx, F.years ? 'YEARS LATER...' : 'LONG AGO...  (Granny\'s memory)', VIEW_W / 2, 22, 18, '#ffe8c0');
        if (!game.cinematic && !Dialog.active) {
            const goal = { find: 'Find Gideon (his house is up the hill, by the mountain)', walk: 'Walk with Gideon to the town square (the well)', run: 'Find Gideon!', follow: 'Follow Gideon...' }[F.stage];
            if (goal) outlinedText(ctx, goal, VIEW_W / 2, 48, 15, '#ffffff');
            // an arrow at the edge of the screen pointing the way
            const gd = game.gideon;
            if (F.stage === 'find' || F.stage === 'run' || F.stage === 'follow') drawPointer(ctx, game, gd, 'Gideon', '#ffe066');
            if (F.stage === 'walk') drawPointer(ctx, game, game.well, 'The well', '#ffe066');
        }
        if (F.fadeT > 0) { ctx.fillStyle = `rgba(0,0,0,${Math.min(1, (F.fadeT > 1 ? 3 - F.fadeT : F.fadeT) * 1.2)})`; ctx.fillRect(0, 0, VIEW_W, VIEW_H); }
    },
    goal() { return ''; },
    win() { return { title: '', lines: [] }; },
};
