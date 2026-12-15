// ============================================================
//  CAPITAL.JS - THE CAPITAL
//
//  MOSSBEARD'S ROOT TUNNEL - from Granny's giant mushroom to the old drain
//  THE FACTORY (sub-level 9) - MEGA-COP, strapped to a table. Unplug the clamps!
//  MEGA-COP vs 9 TRILLION   - YOU drive MEGA-COP (robot vs robot, in the plaza)
//  THE CAPITAL STREETS      - neon, Shades AND thugs, FL1NT-3000's shop
//  THE TOWER ROOF           - PRESIDENT GRANDLY (and Chief Brickley, halfway through)
//
//  Then: the truth on every screen in the world.
// ============================================================
const ROOTS_1 = [
    '############################################################',
    '############################################################',
    '###################################..............###########',
    '#############............##########..j........j..###########',
    '#############..j.......j.##########..............###########',
    '#........................##########....q...................#',
    'X.......q........g...........................g.......q.....#',
    'X.P...........................q........................M.D.#',
    'X.................q.....................j..............q...#',
    '#....................g...##########............z...........#',
    '#############............##########...g....q.....###########',
    '#############.......j....##########.z............###########',
    '#############............##########.........j....###########',
    '###################################..............###########',
    '############################################################',
    '############################################################'
];
const FACTORY_1 = [
    '##########################################################',
    '##########################################################',
    '#########################...............................##',
    '#########################...........nnnnnnn.............##',
    '#########################..r........nnnnnnn..........r..##',
    '#########################...........nnnnnnn.............##',
    '#########################...........nnnnnnn.............##',
    '#########################...........nnnnnnn.............##',
    '#########################...........nnnnnnn.............##',
    '#########################...............................##',
    '#########################.$......d......................##',
    '#..................######...............................##',
    '#...c.........c....######.....r.................r.......##',
    '#.........x........######...............................##',
    '#..................######...............................##',
    '#......g.............................mmmmm..............##',
    'X.....................x..............mmmmm............h.##',
    'X.=P==============......................................##',
    'X.......................................................##',
    '#..............g........................................##',
    '#.....c............######......k...............k........##',
    '#...........x...c..######...............................##',
    '#........c.........######...p.....................p.....##',
    '#..................######...............................##',
    '#########################...............................##',
    '#########################..............k................##',
    '#########################...............................##',
    '#########################....................d..........##',
    '#########################...............................##',
    '#########################..r.........................r..##',
    '#########################...............................##',
    '#########################...............................##',
    '##########################################################',
    '##########################################################'
];
const CAPITAL_1 = [
    '################################################################',
    '#........................TTTTTTTTTTTTTTT.......................#',
    '#........................TTTTTTTTTTTTTTT.......................#',
    '#..##########.########...TTTTTTTTTTTTTTT...########.#########..#',
    '#..##########.########...TTTTTTTTTTTTTTT...########.#########..#',
    '#..##########.########...TTTTTTTTTTTTTTT...########.#########..#',
    '#..##########.########...TTTTTTTTTTTTTTT...########.#########..#',
    '#..##########.########...TTTTTTTTTTTTTTT...########.#########..#',
    '#..##########.########...TTTTTTTTTTTTTTT...########.#########..#',
    '#..##########.########...TTTTTTTETTTTTTT...########.#########..#',
    '#..#####W####.########.....................########.####W####..#',
    '#..............................................................#',
    '#...............x.....p.................4.............g........#',
    '#..............................................................#',
    '#..##########.....L,,,,,,,,,,,,,,,,,,,,,,,,,,,L.....#########..#',
    '#..##########.....,,,,,,,,,,,,,,,,,,,,,,,,,,,,,.....#########..#',
    '#..##########.....,,,,,,,,,,,,,,,,,,,,,,,,,,,,,.....#########..#',
    '#..##########.....,,,,,,,,,,,,,,,,,,,,,,,,,,,,,.....#########..#',
    '#..##########.....,,,,,,,,,,,,,,,,,,,,,,,,,,,,,.....#########..#',
    '#..##########.....,,,,,,,,,,,,,,,,,,,,,,,,,,,,,.....#########..#',
    '#..##########.....,,,,,,,,,,,,,,,,,,,,,,,,,,,,,.....#########..#',
    '#..##########...S.,,,,,,,,,,,,,,,,,,,,,,,,,,,,,.....#########..#',
    '#.................,,,,,,,,,,,,,,,,,,,,,,,,,,,,,................#',
    '#.........g.......,,,,,,,,,,,,,,,,,,,,,,,,,,,,,................#',
    '#.............1...,,,,,,,,,,,,,,,,,,,,,,,,,,,,,..2.......x.....#',
    '#..##########.....,,,,,,,,,,,,,,,,,,,,,,,,,,,,,.....#########..#',
    '#..##########.....,,,,,,,,,,,,,,,,,,,,,,,,,,,,,.....#########..#',
    '#..##########.....,,,,,,,,,,,,,,,,,,,,,,,,,,,,,.....#########..#',
    '#..##########.....,,,,,,,,,,,,,,,,,,,,,,,,,,,,,.....#########..#',
    '#..##########.....,,,,,,,,,,,,,,,,,,,,,,,,,,,,,.....#########..#',
    '#..##########.....,,,,,,,,,,,,,,O,,,,,,,,,,,,,,.x...#########..#',
    '#..##########.....,,,,,,,,,,,,,,,,,,,,,,,,,,,,,.....#########..#',
    '#..#####W####.....,,,,,,,,,,,,,,P,,,,,,,,,,,,,,.....#########..#',
    '#.................,,,,,,,,,,,,,,,,,,,,,,,,,,,,,................#',
    '#.....p...........L,,,,,,,,,,,,,,,,,,,,,,,,,,,L...........d....#',
    '#..............................................................#',
    '#..##########.................d.....................#########..#',
    '#..##########.########.....................########.#########..#',
    '#..##########.########.....................########.#########..#',
    '#..##########.########.....................########.#########..#',
    '#..##########.########..3..................#p######.#########..#',
    '#..##########.########.....................########.#########..#',
    '#..##########.########....x................####W###.#########..#',
    '#.....................................g........................#',
    '#..............................................................#',
    '################################################################'
];
const ROOF_1 = [
    '############################',
    '#..........................#',
    '#...........BBBB...........#',
    '#..a....................a..#',
    '#................HHHHH.....#',
    '#................HHHHH.....#',
    '#................HHHHH.....#',
    '#................HHHHH.....#',
    '#..........................#',
    '#..........................#',
    '#............F.............#',
    '#..........................#',
    '#..........................#',
    '#..........................#',
    '#..........................#',
    '#..........................#',
    '#..........................#',
    '#..........................#',
    '#..a.........P..........a..#',
    '#..........................#',
    '#..........................#',
    '############XXXX############'
];


// a big glowing arrow on the ground, pointing the way (so you can't get lost)
function drawGroundArrow(ctx, x, y, angle, time, color = '255,224,102') {
    const a = 0.35 + Math.sin(time * 4 - x * 0.01) * 0.3;
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
    ctx.fillStyle = `rgba(${color},${a})`;
    ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(-6, -14); ctx.lineTo(-6, -6); ctx.lineTo(-18, -6); ctx.lineTo(-18, 6); ctx.lineTo(-6, 6); ctx.lineTo(-6, 14); ctx.closePath(); ctx.fill();
    ctx.restore();
}

// ============================================================
// CUTAWAY PICTURES (little "movie" frames while the narrator talks)
// MEANWHILE, in the factory: MEGA-COP, strapped down... and PROJECT 9 TRILLION behind him
function drawMegaCopCut(ctx, time) {
    const W = VIEW_W;
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#121018'; ctx.fillRect(0, 0, W, 450);
    for (let i = 0; i < 8; i++) { ctx.fillStyle = '#1b1822'; ctx.fillRect(i * 130, 0, 40, 450); }
    // 9 Trillion: HUGE, dark, unfinished. A hole where its heart should be.
    drawNineTrillion(ctx, 740, 430, 1.15, { hatch: true, eyes: '#3a2a4a' }, time, -1);
    // cables from its chest... to MEGA-COP's
    ctx.strokeStyle = '#3a3a44'; ctx.lineWidth = 6;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(740, 290 + i * 8); ctx.quadraticCurveTo(450, 380 + i * 10, 300, 330 + i * 6); ctx.stroke(); }
    const pulse = (time * 0.7) % 1;
    ctx.globalCompositeOperation = 'lighter'; circle(ctx, 300 + (740 - 300) * pulse, 330 - Math.sin(pulse * Math.PI) * 60, 6, 'rgba(255,140,40,0.8)'); ctx.globalCompositeOperation = 'source-over';
    // MEGA-COP, lying on the table
    rrect(ctx, 120, 360, 360, 30, 6, '#4a4a54');
    ctx.save(); ctx.translate(300, 350); ctx.rotate(-Math.PI / 2);
    drawRobot(ctx, 0, 0, 0.85, { core: 0.35 + Math.sin(time * 2) * 0.1, eyes: '#4a7aa0' }, time);
    ctx.restore();
    ctx.strokeStyle = '#c9c9d9'; ctx.lineWidth = 4; for (const x of [200, 300, 400]) { ctx.beginPath(); ctx.moveTo(x, 300); ctx.lineTo(x, 392); ctx.stroke(); }      // the straps
    rrect(ctx, W / 2 - 160, 8, 320, 28, 8, 'rgba(0,0,0,0.6)');
    outlinedText(ctx, 'MEANWHILE... the capital. Sub-level 9.', W / 2, 22, 15, '#ffe066');
}
// MEANWHILE, at the capital's front gates: everybody is waiting... in the WRONG place
function drawGatesCut(ctx, time) {
    const W = VIEW_W;
    const g = ctx.createLinearGradient(0, 0, 0, 450); g.addColorStop(0, '#ff7b2e'); g.addColorStop(1, '#3a1a20');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 450);
    ctx.fillStyle = '#2a2430'; ctx.fillRect(0, 150, W, 200);                       // the city wall
    for (let i = 0; i < 24; i++) ctx.fillRect(i * 42, 130, 26, 22);                 // battlements
    rrect(ctx, W / 2 - 90, 190, 180, 160, 8, '#4a3a2a');                            // THE GATES
    ctx.fillStyle = '#2a1a10'; ctx.fillRect(W / 2 - 2, 190, 4, 160);
    ctx.fillStyle = '#3a3a44'; ctx.fillRect(0, 350, W, 100);
    for (let i = 0; i < 9; i++) drawPerson(ctx, 140 + i * 80, 400, guardLook(), { facing: -Math.PI / 2 });           // guards, waiting
    drawPerson(ctx, W / 2, 420, WARDEN_LOOK, { facing: -Math.PI / 2 });                                               // the Warden (grumpy)
    for (let i = 0; i < 5; i++) { ctx.globalAlpha = 0.85; drawPerson(ctx, 300 + i * 90, 120 + Math.sin(time * 2 + i) * 4, SHADE_LOOK, { glowEyes: true }); ctx.globalAlpha = 1; }
    ctx.save(); ctx.translate(W / 2, 112); ctx.scale(1.4, 1.4); drawPerson(ctx, 0, 0, GLOOM_LOOK, { glowEyes: true, noShadow: true }); ctx.restore();
    rrect(ctx, W / 2 - 160, 8, 320, 28, 8, 'rgba(0,0,0,0.6)');
    outlinedText(ctx, 'MEANWHILE... the front gates. Dawn.', W / 2, 22, 15, '#ffe066');
}
// THE BROADCAST: every screen in the world shows what MEGA-COP saw
// THE ELEVATOR: everybody riding up, SO excited... then *DING*, and he's right there.
function drawElevatorCut(ctx, time) {
    const W = VIEW_W, H = 450, stage = Dialog.i;
    ctx.fillStyle = '#2a2018'; ctx.fillRect(0, 0, W, H);
    // brass walls + a handrail
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8a6a3a'); g.addColorStop(1, '#4a3a22');
    ctx.fillStyle = g; ctx.fillRect(40, 20, W - 80, H - 20);
    for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(60 + i * 145, 40, 120, 260); }
    ctx.fillStyle = '#c9a24a'; ctx.fillRect(40, 250, W - 80, 8);
    // the floor counter
    const fl = stage >= 6 ? 100 : Math.min(99, 12 + stage * 15 + Math.floor((time * 6) % 15));
    rrect(ctx, W / 2 - 70, 30, 140, 44, 8, '#111'); outlinedText(ctx, stage >= 6 ? 'ROOF' : `FLOOR ${fl}`, W / 2, 52, 20, '#ff9f1c');
    outlinedText(ctx, '▲', W / 2 + 90, 52, 18, stage >= 6 ? '#555' : (Math.floor(time * 4) % 2 ? '#ffe066' : '#7a5a2a'));
    // the doors (they open on the *DING*)
    if (stage >= 6 && drawElevatorCut.openAt == null) drawElevatorCut.openAt = time;
    const open = drawElevatorCut.openAt == null ? 0 : Math.min(1, (time - drawElevatorCut.openAt) / 1.4);
    const dx = 260, dw = 440, dy = 90, dh = 330;
    if (open > 0) {
        // behind the doors: the roof, the burning sky... and HIM
        const sk = ctx.createLinearGradient(0, dy, 0, dy + dh); sk.addColorStop(0, '#ff5e1a'); sk.addColorStop(1, '#5a1a10');
        ctx.fillStyle = sk; ctx.fillRect(dx, dy, dw, dh);
        for (let i = 0; i < 9; i++) { const f = 26 + Math.sin(time * 5 + i) * 10; ctx.fillStyle = '#ffb347'; ctx.beginPath(); ctx.moveTo(dx + i * 50, dy + 140); ctx.quadraticCurveTo(dx + 25 + i * 50, dy + 140 - f * 2, dx + 50 + i * 50, dy + 140); ctx.fill(); }
        ctx.fillStyle = '#3a3a44'; ctx.fillRect(dx, dy + 230, dw, dh - 230);
        if (stage >= 8) { ctx.save(); ctx.translate(W / 2, dy + 215); ctx.scale(3, 3); drawPerson(ctx, 0, 0, PRES_LOOK, { facing: Math.PI / 2, noShadow: true }); ctx.restore(); }
    }
    const half = (dw / 2) * (1 - open);
    ctx.fillStyle = '#b8b8c4'; ctx.fillRect(dx, dy, half, dh); ctx.fillRect(dx + dw - half, dy, half, dh);
    ctx.fillStyle = '#9a9aa6'; if (half > 2) { ctx.fillRect(dx + half - 3, dy, 3, dh); ctx.fillRect(dx + dw - half, dy, 3, dh); }
    ctx.strokeStyle = '#6a6a76'; ctx.lineWidth = 6; ctx.strokeRect(dx, dy, dw, dh);
    if (stage === 6) outlinedText(ctx, '*DING!*', W / 2, dy - 8, 26, '#ffe066');
    // the whole gang, bouncing with excitement (until the doors open...)
    const hop = (i) => (stage < 6 ? Math.abs(Math.sin(time * 6 + i * 1.3)) * 10 : 0);
    const S = 1.9, y0 = 430;
    const cast = ['dana', 'hero', 'lizard', 'jupiter', 'doc'];
    const xs = [150, 330, 480, 640, 810];
    cast.forEach((w, i) => {
        if (w === 'lizard') { ctx.save(); ctx.translate(xs[i], y0 - 20 - hop(i)); ctx.scale(S, S); drawLizard(ctx, 0, 0, { facing: -Math.PI / 2 }, time); ctx.restore(); return; }
        const look = w === 'hero' ? game.progress.look : SPEAKERS[w].look;
        ctx.save(); ctx.translate(xs[i], y0 - hop(i)); ctx.scale(S, S); drawPerson(ctx, 0, 0, look, { facing: -Math.PI / 2, noShadow: true }); ctx.restore();
    });
    const D = drawElevatorCut.dog || (drawElevatorCut.dog = new Dog(0, 0)); D.x = 560; D.y = 400 - hop(9); D.facing = -Math.PI / 2; D.moving = false; D.breathTime = 0;
    ctx.save(); ctx.translate(560, 400); ctx.scale(1.6, 1.6); ctx.translate(-560, -400); D.drawBody(ctx, time); ctx.restore();
    if (stage >= 8) outlinedText(ctx, '!', 560, 330, 34, '#ff5e3a');
}
function drawBroadcastCut(ctx, time) {
    const W = VIEW_W;
    ctx.fillStyle = '#0e0c14'; ctx.fillRect(0, 0, W, 450);
    rrect(ctx, 150, 40, 660, 380, 14, '#2b2b33');
    const g = ctx.createLinearGradient(0, 60, 0, 400); g.addColorStop(0, '#ff7b2e'); g.addColorStop(1, '#2a1030');
    ctx.fillStyle = g; ctx.fillRect(170, 60, 620, 340);
    // the footage: shadows pushing the fire UP into the sky. No dog anywhere.
    for (let i = 0; i < 7; i++) { const x = 220 + i * 85, y = 300 + Math.sin(time * 3 + i) * 6; ctx.globalAlpha = 0.9; drawPerson(ctx, x, y, SHADE_LOOK, { glowEyes: true, facing: -Math.PI / 2 }); ctx.globalAlpha = 1; ctx.strokeStyle = 'rgba(180,120,255,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - 30); ctx.lineTo(x + Math.sin(time + i) * 10, 120); ctx.stroke(); }
    for (let i = 0; i < 12; i++) { const f = 20 + Math.sin(time * 6 + i) * 8; ctx.fillStyle = '#ffb347'; ctx.beginPath(); ctx.moveTo(190 + i * 50, 110); ctx.quadraticCurveTo(215 + i * 50, 110 - f * 2, 240 + i * 50, 110); ctx.fill(); }
    ctx.save(); ctx.translate(480, 360); ctx.scale(1.3, 1.3); drawPerson(ctx, 0, 0, GLOOM_LOOK, { glowEyes: true, noShadow: true }); ctx.restore();
    rrect(ctx, 170, 370, 120, 24, 4, '#c0392b'); outlinedText(ctx, '● LIVE', 230, 382, 14, '#ffffff');
    outlinedText(ctx, 'RECORDED BY: MEGA-COP 9000', 640, 382, 12, '#cfe8ff');
    ctx.fillStyle = `rgba(255,255,255,${0.03 + Math.random() * 0.04})`; ctx.fillRect(170, 60, 620, 340);
}

// ============================================================
// MOSSBEARD'S ROOT TUNNEL (from Granny's giant mushroom to the capital's old drain)
const ROOTS_THEME = {
    tileChars: '#.XjqD',
    solid: '#jq',
    floor: '.',
    groundChars: '.',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#') { drawWall(ctx, L, tx, ty, px, py, v); if (v % 4 === 0 && L.tile(tx, ty + 1) !== '#') { ctx.strokeStyle = '#6a5a3a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px + 6, py + 20); ctx.quadraticCurveTo(px + 24, py + 50, px + 42, py + 30); ctx.stroke(); } return; }
        ctx.fillStyle = ['#2e2a24', '#2b2721', '#302c26'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        if (v % 5 === 0) { ctx.strokeStyle = 'rgba(150,120,70,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, py + 10 + v % 20); ctx.quadraticCurveTo(px + 24, py + 30, px + 48, py + 8 + v % 30); ctx.stroke(); }
        if (L.tile(tx, ty - 1) === '#') { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px, py, TILE, 10); }
        if (t === 'j') { ctx.fillStyle = '#5a4a2a'; ctx.beginPath(); ctx.ellipse(px + 24, py + 24, 22, 14, v % 3 - 1, 0, 7); ctx.fill(); ctx.strokeStyle = '#7a6a3a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px + 6, py + 24); ctx.lineTo(px + 42, py + 22); ctx.stroke(); }
        if (t === 'q') { ctx.fillStyle = '#e8e2d8'; ctx.fillRect(px + 21, py + 22, 6, 18); ctx.fillStyle = '#7fd3ff'; ctx.beginPath(); ctx.arc(px + 24, py + 24, 14, Math.PI, 0); ctx.fill(); ctx.globalCompositeOperation = 'lighter'; circle(ctx, px + 24, py + 20, 40, `rgba(127,211,255,${0.1 + Math.sin(time * 2 + v) * 0.04})`); ctx.globalCompositeOperation = 'source-over'; }
        if (t === 'D') { rrect(ctx, px + 4, py + 2, 40, 44, 4, '#3a3a44'); ctx.fillStyle = '#5a5a64'; for (let i = 0; i < 5; i++) ctx.fillRect(px + 8 + i * 8, py + 6, 3, 36); outlinedText(ctx, 'OLD DRAIN', px + 24, py - 8, 10, '#cfe8ff'); }
        if (t === 'X' && L.tile(tx, ty - 1) !== 'X') outlinedText(ctx, '<- Granny\'s', px + 6, py + 14, 11, '#9be7ff', 'left');
    },
};
class SlowMossbeard extends NPC {
    constructor(x, y) { super(x, y, 'mossbeard'); }
    draw(ctx, time) { drawPerson(ctx, this.x, this.y, this.look, { facing: this.facing }); if (Math.sin(time * 0.8) > 0.6) outlinedText(ctx, '...hello......', this.x, this.y - 46, 11, '#b6ff9e'); }
}
const ROOTS_AREA = {
    node: 'home', map: 'surface', look: 'dark', noEmbers: true,
    get music() { return 'spooky'; },
    setup(game) {
        const L = game.level = new Level(ROOTS_1, ROOTS_THEME);
        for (const m of L.monsterSpawns) {
            let e = null;
            if (m.kind === 'g') e = new Glooblet(m.x, m.y);
            if (m.kind === 'z') e = new Zipwing(m.x, m.y);
            if (m.kind === 'M') { game.moss = new SlowMossbeard(m.x, m.y); game.npcs.push(game.moss); }
            if (e) { e.home = { x: m.x, y: m.y }; e.countsForGate = false; game.enemies.push(e); }
        }
        game.drain = tilesCenter(findTiles(L, 'D'));
        game.cutPic = null;
        // came down the ROOT CHUTE? It drops you right by Mossbeard, at the old drain
        if (game.entry === 'end' && game.moss) L.playerStart = { x: game.moss.x - TILE * 3, y: game.moss.y + TILE };
        game.campCheckpoint = L.playerStart;
    },
    onEnter(game) {
        const pr = game.progress;
        if (game.entry === 'end' && !pr.seen.rootRunArrive) { pr.seen.rootRunArrive = true; pr.seen.rootsArrive = true; game.save(); Dialog.start(STORY.rootRunArrive, () => game.showBanner('UNDER THE CAPITAL WALLS', 'Talk to Mossbeard.', 3)); return; }
        if (!pr.seen.rootsArrive) { pr.seen.rootsArrive = true; game.save(); Dialog.start(STORY.rootsArrive, () => game.showBanner('MOSSBEARD\'S ROOT TUNNEL', 'Under the world... to the capital.', 3)); }
        else game.showBanner('MOSSBEARD\'S ROOT TUNNEL', '', 2);
    },
    retry(game) { game.makeHero(game.campCheckpoint); for (const a of game.allies) a.teleportTo(game.player); game.snapCamera(); game.state = 'play'; return true; },
    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress;
        if (game.cinematic) return;
        leashMonsters(game, dt);
        if (L.tileAt(p.x, p.y) === 'X') { game.save(); game.enterArea('granny', 'home'); return; }
        game.prompt = null;
        if (dist(game.moss, p) < 70 && !(pr.seen.mossDrain && dist(game.drain, p) < 70)) {
            game.prompt = { x: game.moss.x, y: game.moss.y - 52, text: 'ENTER = talk to Mossbeard' };
            if (Input.hit('enter')) {
                if (!pr.seen.mossDrain) {
                    game.cinematic = true;
                    Dialog.start(STORY.mossDrain, () => {
                        game.cutPic = drawGatesCut;
                        Dialog.start(STORY.gatesCut, () => { game.cutPic = null; pr.seen.mossDrain = true; game.save(); game.cinematic = false; game.showBanner('THE OLD DRAIN', 'Into the factory. Sub-level 9.', 3); });
                    });
                } else Dialog.start(STORY.mossAgain);
            }
            return;
        }
        if (dist(game.drain, p) < 70) {
            game.prompt = { x: game.drain.x, y: game.drain.y - 50, text: pr.seen.mossDrain ? 'ENTER = squeeze through the old drain' : 'A rusty grate. (Talk to Mossbeard first)' };
            if (Input.hit('enter') && pr.seen.mossDrain) { game.save(); Sound.play('clank'); game.enterArea('factory'); }
        }
    },
    drawGround(ctx, game) {
        // glowing arrows along the path: THIS WAY!
        const pts = [[6, 7], [10, 7], [15, 7.5], [19, 7.5], [23, 7.5], [27, 7], [31, 7], [35, 7], [39, 7.5], [43, 7.5], [47, 7], [51, 7]];
        for (const [x, y] of pts) drawGroundArrow(ctx, x * TILE, y * TILE + 20, 0, game.time, '182,255,158');
    },
    drawOverlay(ctx, game) { game.drawVignette(); if (game.cutPic && Dialog.active) game.cutPic(ctx, game.time); },
    goal(game) { return game.progress.seen.mossDrain ? 'Through the OLD DRAIN (into the factory)' : 'Follow the glowing arrows to Mossbeard'; },
    drawHud(ctx, game) {
        if (game.cinematic) return;
        if (!game.progress.seen.mossDrain) drawPointer(ctx, game, game.moss, 'Mossbeard', '#b6ff9e');
        else drawPointer(ctx, game, game.drain, 'THE DRAIN', '#ffe066');
    },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// THE FACTORY - SUB-LEVEL 9
//    =  conveyor   c  crates   n  PROJECT 9 TRILLION (dark... for now)   m  MEGA-COP on the table
//    k  a power clamp (unplug all three!)   r  robot parts
//    x Shade  g thug  p police (taken over)  d drone
const FACTORY_THEME = {
    tileChars: '#.X=cnmkr',
    solid: '#cnmkr',
    floor: '.',
    groundChars: '.=',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#') { ctx.fillStyle = '#1a1c22'; ctx.fillRect(px, py, TILE, TILE); if (L.tile(tx, ty + 1) !== '#' && ty < L.h - 1) { ctx.fillStyle = '#3a3e4a'; ctx.fillRect(px, py + 14, TILE, 34); ctx.fillStyle = '#5a5e6a'; ctx.fillRect(px, py + 22, TILE, 3); if (v % 5 === 0) { circle(ctx, px + 24, py + 36, 4, Math.floor(time * 2 + v) % 2 ? '#ff4d3a' : '#5a1a1a'); } } return; }
        ctx.fillStyle = ['#3a3d45', '#383b43', '#3c3f47'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(px, py, TILE, 2); ctx.fillRect(px, py, 2, TILE);
        if (L.tile(tx, ty - 1) === '#') { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px, py, TILE, 10); }
        if (t === '=') { ctx.fillStyle = '#2a2a30'; ctx.fillRect(px, py + 8, TILE, 32); ctx.fillStyle = '#5a5a64'; for (let i = 0; i < 3; i++) ctx.fillRect(px + ((time * 40 + i * 16) % TILE), py + 10, 4, 28); }
        if (t === 'c') { rrect(ctx, px + 3, py + 6, 42, 38, 3, '#5a5a64'); ctx.fillStyle = '#ffd23f'; ctx.fillRect(px + 3, py + 20, 42, 6); }
        if (t === 'r') { circle(ctx, px + 24, py + 26, 16, '#6a6e7a'); rrect(ctx, px + 8, py + 10, 14, 24, 4, '#8a8e9a'); circle(ctx, px + 30, py + 18, 6, '#4a4e5a'); }
        if (t === 'k') {        // a power clamp
            const K = game.clamps && game.clamps.find((c) => c.tx === tx && c.ty === ty);
            rrect(ctx, px + 4, py + 4, 40, 40, 5, '#2b2b33');
            const on = !K || !K.off;
            circle(ctx, px + 24, py + 24, 12, on ? '#ff9f1c' : '#3a3a44');
            if (on) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, px + 24, py + 24, 26 + Math.sin(time * 8) * 3, 'rgba(255,160,40,0.25)'); ctx.globalCompositeOperation = 'source-over'; }
            if (K && K.prog > 0 && on) { rrect(ctx, px, py - 10, TILE, 6, 2, 'rgba(0,0,0,0.6)'); rrect(ctx, px, py - 10, TILE * K.prog, 6, 2, '#7fd3ff'); }
        }
        // the cables from every clamp up to the table
        if ((t === 'n' || t === 'm') && L.tile(tx - 1, ty) !== t && L.tile(tx, ty - 1) !== t) {
            if (t === 'm') {
                rrect(ctx, px - 6, py + 30, 5 * TILE + 12, 36, 6, '#4a4a54');
                if (!game.megaFreed) { ctx.save(); ctx.translate(px + 2.5 * TILE, py + 34); ctx.rotate(-Math.PI / 2); drawRobot(ctx, 0, 0, 0.55, { core: 0.3 + Math.sin(time * 2) * 0.1, eyes: '#4a7aa0' }, time); ctx.restore(); }
            }
        }
    },
};
// the factory WORKERS: the Shades got into their heads. They build Project 9 Trillion
// all day and night without knowing what it is. (When it wakes up, they snap out of it and RUN.)
class FactoryWorker {
    constructor(x, y, k) {
        this.x = x; this.y = y; this.r = 14; this.k = k; this.t = rand(0, 5); this.noWhisper = true; this.facing = -Math.PI / 2;
        this.look = { skin: pick(['#f2c18d', '#8d5524', '#ffdbb5', '#b5774a']), hair: pick(['#1b1b1b', '#6b3e1f', '#e8c15a']), hairStyle: pick(['short', 'curly', 'bun']), outfit: 'jacket', shirt: '#c98a2a', accent: '#5a5a64', pants: '#3a3a4a', shoes: '#111', hat: 'cap', hatColor: '#e8c84a' };
    }
    update(dt, game) {
        this.t += dt;
        if (game.nineAwake && !this.free) { this.free = true; this.freeT = 0; FloatText.add(this.x, this.y - 50, pick(['...huh? Where am I?', 'Why am I holding a wrench?', 'Is that thing MOVING?!']), '#ffffff', 13); }
        if (this.free) { this.freeT += dt; if (this.freeT > 1.2) { this.x -= 260 * dt; this.facing = Math.PI; } if (this.x < 26 * TILE) this.gone = true; }
    }
    draw(ctx, time) {
        if (this.gone) return;
        drawPerson(ctx, this.x, this.y, this.look, { facing: this.facing, glowEyes: !this.free, moving: this.free && this.freeT > 1.2, walkT: this.t });
        if (!this.free) {
            const swing = Math.sin(this.t * 7 + this.k) > 0;            // tap... tap... tap...
            ctx.strokeStyle = '#9a9aa8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(this.x + 10, this.y - 20); ctx.lineTo(this.x + 16, this.y - (swing ? 38 : 30)); ctx.stroke();
            if (!swing && Math.random() < 0.3) Particles.add({ x: this.x + 16, y: this.y - 34, vx: rand(-60, 60), vy: rand(-90, -20), life: 0.3, size: 2, color: '#ffe066', glow: true });
        }
    }
}
const FACTORY_AREA = {
    node: 'home', map: 'surface', look: 'dark', noEmbers: true,
    get music() { return game.clampFight ? 'boss' : 'hush'; },
    setup(game) {
        const L = game.level = new Level(FACTORY_1, FACTORY_THEME);
        game.clamps = findTiles(L, 'k').map((t) => ({ tx: t.tx, ty: t.ty, x: (t.tx + 0.5) * TILE, y: (t.ty + 0.5) * TILE, prog: 0, off: false }));
        game.megaFreed = false; game.nineAwake = false; game.clampFight = false; game.cutPic = null;
        game.table = { x: 39.5 * TILE, y: 17 * TILE };
        for (const m of L.monsterSpawns) {
            let e = null;
            if (m.kind === 'x') e = new Shade(m.x, m.y);
            if (m.kind === 'g') e = new HushThug(m.x, m.y);
            if (m.kind === 'p') e = new Police(m.x, m.y, true);
            if (m.kind === 'd') e = new PatrolDrone(m.x, m.y);
            if (e) { e.home = { x: m.x, y: m.y }; e.countsForGate = false; if (e instanceof HushThug) e.aggro = false; game.enemies.push(e); }
        }
        game.pickups = L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
        game.campCheckpoint = L.playerStart;
        game.hallSpot = { x: 30 * TILE, y: 17 * TILE };
        [[36, 9.4], [39, 9.4], [42, 9.4], [44.4, 9.4], [35.2, 5.5], [45, 6.5]].forEach(([x, y], k) => game.npcs.push(new FactoryWorker(x * TILE, y * TILE, k)));
    },
    onEnter(game) {
        const pr = game.progress;
        if (!pr.seen.factoryIn) { pr.seen.factoryIn = true; game.save(); game.cinematic = true; Dialog.start(STORY.factoryArrive, () => { game.cinematic = false; game.showBanner('SUB-LEVEL 9', 'Find MEGA-COP.', 3); }); }
        else game.showBanner('SUB-LEVEL 9', '', 2);
    },
    retry(game) {
        game.makeHero(game.megaSeen ? game.hallSpot : game.campCheckpoint);
        for (const a of game.allies) a.teleportTo(game.player);
        for (const c of game.clamps) if (!c.off) c.prog = 0;
        game.shots = []; game.snapCamera(); game.state = 'play'; return true;
    },
    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress;
        for (const e of game.enemies) if (e instanceof HushThug && !e.aggro && dist(e, p) < 300) e.aggro = true;
        if (game.cinematic) return;
        leashMonsters(game, dt);
        if (L.tileAt(p.x, p.y) === 'X') { game.save(); game.enterArea('roots'); return; }
        // walk into the hall: there he is.
        if (!game.megaSeen && p.x > 26 * TILE) {
            game.megaSeen = true; game.cinematic = true;
            Dialog.start(STORY.megaFound, () => {
                game.cinematic = false; game.clampFight = true;
                game.showBanner('UNPLUG THE CLAMPS!', 'Stand at each glowing clamp and hold ENTER. (They\'ll try to stop you!)', 4);
                for (const s of [[27, 3], [54, 3], [27, 30], [54, 30]]) { const e = new Shade(s[0] * TILE, s[1] * TILE); e.aggro = true; game.enemies.push(e); }
            });
            return;
        }
        // unplugging the clamps (hold ENTER while you stand there)
        game.prompt = null;
        if (game.clampFight) {
            for (const c of game.clamps) {
                if (c.off || dist(c, p) > 80) continue;
                game.prompt = { x: c.x, y: c.y - 54, text: 'HOLD ENTER = unplug!' };
                if (Input.down('enter')) {
                    c.prog += dt / SETTINGS.clampTime;
                    if (Math.random() < dt * 20) sparkleBurst(c.x, c.y, '#7fd3ff', 1);
                    if (c.prog >= 1) {
                        c.off = true; Sound.play('powerdown'); game.shake = 8;
                        const left = game.clamps.filter((k) => !k.off).length;
                        FloatText.add(c.x, c.y - 60, left ? `UNPLUGGED! (${left} left)` : 'ALL UNPLUGGED!', '#7fd3ff', 18);
                        // the factory sends more guards every time
                        for (let i = 0; i < 2; i++) { const e = i ? new HushThug(c.x + rand(-300, 300), c.y + 250) : new Shade(c.x + rand(-300, 300), c.y - 250); e.aggro = true; if (!L.isSolid(Math.floor(e.x / TILE), Math.floor(e.y / TILE))) game.enemies.push(e); }
                        if (!left) this.allUnplugged(game);
                    }
                } else c.prog = Math.max(0, c.prog - dt * 0.3);
                break;
            }
        }
    },
    allUnplugged(game) {
        const pr = game.progress;
        game.clampFight = false; game.cinematic = true; game.megaFreed = true;
        for (const e of game.enemies) if (!e.dead && !(e instanceof Police)) { e.dead = true; poof(e.x, e.y, 0.6); }
        Dialog.start(STORY.megaFreed, () => {
            // ...the transfer had already started. 9 TRILLION WAKES UP.
            game.nineAwake = true; game.shake = 24; Sound.play('rumble'); Sound.play('powerup');
            Dialog.start(STORY.nineWakes, () => { pr.seen.megaFreed = true; game.save(); game.enterArea('capital', 'brawl'); });
        });
    },
    drawGround(ctx, game) {
        // 9 TRILLION, asleep in the middle of the hall (drawn here, not with the floor tiles, so it never pops in and out)
        const L = game.level, n = L._nine !== undefined ? L._nine : (L._nine = findTiles(L, 'n')[0] || null);
        if (n) drawNineTrillion(ctx, (n.tx + 3.5) * TILE, (n.ty + 6) * TILE, 1.0, { hatch: !game.nineAwake, core: game.nineAwake ? 0.8 : 0, eyes: game.nineAwake ? '#c77dff' : '#2a2a34' }, game.time, -1);
        if (game.megaSeen) return;
        for (const [x, y] of [[5, 17.5], [9, 17.5], [13, 17.5], [17, 17.5], [21, 17], [24, 17], [28, 17], [32, 17]]) drawGroundArrow(ctx, x * TILE, y * TILE, 0, game.time, '127,211,255');
    },
    drawOverlay(ctx, game) { game.drawVignette(); if (game.nineAwake) { ctx.fillStyle = `rgba(140,60,255,${0.12 + Math.sin(game.time * 10) * 0.06})`; ctx.fillRect(0, 0, VIEW_W, VIEW_H); } },
    goal(game) { if (game.clampFight) return `Unplug the clamps! (${game.clamps.filter((c) => !c.off).length} left)`; return game.megaSeen ? 'MEGA-COP!' : 'Find MEGA-COP (the big hall, east)'; },
    drawHud(ctx, game) {
        if (game.cinematic) return;
        if (game.clampFight) { const c = game.clamps.find((k) => !k.off); if (c) drawPointer(ctx, game, c, 'Clamp', '#7fd3ff'); }
        else if (!game.megaSeen) drawPointer(ctx, game, game.table, 'MEGA-COP', '#7fd3ff');
    },
    win() { return { title: '', lines: [] }; },
};

// DEBRIS! (concrete chunks and broken glass, flying everywhere)
function debrisBurst(game, x, y, n = 10, power = 1) {
    for (let i = 0; i < n; i++) {
        const a = rand(0, Math.PI * 2), sp = rand(120, 360) * power;
        Particles.add({ x, y: y - rand(0, 40), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - rand(100, 260), life: rand(0.6, 1.2), size: rand(3, 8), color: pick(['#6a6e7a', '#8a8e9a', '#4a4e5a', '#7fd3ff', '#c9c9d9']), drag: 1.5 });
    }
    // and some of it stays on the ground
    const R = game.rubble || (game.rubble = []);
    for (let i = 0; i < Math.ceil(n / 4); i++) { R.push({ x: x + rand(-60, 60), y: y + rand(-30, 40), r: rand(5, 14), rot: rand(0, 6), c: pick(['#5a5e6a', '#6a6e7a', '#4a4e5a']) }); }
    if (R.length > 160) R.splice(0, R.length - 160);
}

// ============================================================
// YOU DRIVE MEGA-COP 9000 (robot vs robot!)
//    WASD = stomp around   SPACE = PUNCH   F = ROCKET FIST   Q = SHOULDER CHARGE
class RocketFist {
    constructor(x, y, a) { this.x = x; this.y = y; this.a = a; this.vx = Math.cos(a) * 620; this.vy = Math.sin(a) * 620; this.life = 1.2; this.dead = false; this.team = 'police'; this.r = 14; }
    update(dt, game) {
        this.x += this.vx * dt; this.y += this.vy * dt; this.life -= dt;
        if (Math.random() < 0.7) Particles.add({ x: this.x - Math.cos(this.a) * 14, y: this.y, life: 0.3, size: 5, color: pick(['#ff9f1c', '#ffe066']), glow: true });
        for (const e of game.enemies) if (isHostile(e) && dist(this, e) < e.r + this.r) { e.takeHit(SETTINGS.mechRocketDamage, this.a, 200, game); this.dead = true; poof(this.x, this.y, 1.4, ['#ff9f1c', '#ffffff', '#ffe066']); debrisBurst(game, this.x, this.y, 20, 1.5); game.shake = 14; FloatText.add(this.x, this.y - 60, 'KA-BOOM!', '#ff9f1c', 26); Sound.play('crash'); game.shake = 8; return; }
        if (this.life <= 0 || game.level.isSolid(Math.floor(this.x / TILE), Math.floor(this.y / TILE))) { this.dead = true; poof(this.x, this.y, 0.5); }
    }
    draw(ctx) { ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.a); rrect(ctx, -14, -9, 28, 18, 6, '#8a93a3'); rrect(ctx, 8, -10, 10, 20, 4, '#22262e'); ctx.restore(); }
}
class MechPlayer extends Player {
    constructor(x, y, look) {
        super(x, y, look);
        this.r = 36; this.maxHp = this.hp = SETTINGS.mechHearts; this.isMech = true;
        this.punchCD = 0; this.punchT = 0; this.rocketCD = 0; this.chargeCD = 0; this.chargeT = 0; this.step = 0; this.sirenCD = 0; this.sirenT = 0;
        this.tongueCD = 0; this.tongue = null; this.steveSayT = 4;
        this.flyT = 0; this.flyCD = 0; this.lift = 0;       // THRUSTERS (Raf's idea!)
    }
    get weapon() { return WEAPONS.sword; }
    update(dt, game) {
        let mx = 0, my = 0;
        if (Input.down('a', 'arrowleft')) mx -= 1; if (Input.down('d', 'arrowright')) mx += 1;
        if (Input.down('w', 'arrowup')) my -= 1; if (Input.down('s', 'arrowdown')) my += 1;
        this.moving = !!(mx || my);
        if (this.moving && this.chargeT <= 0) { const l = Math.hypot(mx, my); mx /= l; my /= l; this.facing = Math.atan2(my, mx); this.walkT += dt; }
        this.invuln -= dt; this.punchCD -= dt; this.punchT -= dt; this.rocketCD -= dt; this.chargeCD -= dt; this.chargeT -= dt; this.sirenCD -= dt; this.sirenT -= dt;
        this.flyT -= dt; this.flyCD -= dt;
        if (Input.hit('e') && this.flyCD <= 0 && this.chargeT <= 0) {
            this.flyT = SETTINGS.mechFlyTime; this.flyCD = SETTINGS.mechFlyCooldown; Sound.play('whoosh'); game.shake = 6;
            FloatText.add(this.x, this.y - 130, pick(['THRUSTERS!', 'WHOOOOSH!', 'Steve: "WE\'RE FLYING!!!"']), '#7fd3ff', 18);
        }
        const wasUp = this.lift > 5;
        this.lift += ((this.flyT > 0 ? 70 : 0) - this.lift) * Math.min(1, dt * 8);
        if (wasUp && this.lift <= 5 && this.flyT <= 0) { Sound.play('thud'); game.shake = 9; dust(this.x, this.y + 10, 14); FloatText.add(this.x, this.y - 100, 'THUD!', '#ffffff', 16); }
        let vx = mx * (this.flyT > 0 ? 300 : 175), vy = my * (this.flyT > 0 ? 300 : 175);
        if (this.chargeT > 0) {
            vx = Math.cos(this.facing) * 620; vy = Math.sin(this.facing) * 620;
            for (const e of game.enemies) if (isHostile(e) && !this.chargeHits.has(e) && dist(this, e) < e.r + this.r + 10) { this.chargeHits.add(e); e.takeHit(SETTINGS.mechChargeDamage, this.facing, 300, game); Sound.play('crash'); game.shake = 12; }
        }
        if (moveAndCollide(this, (vx + this.kx) * dt, (vy + this.ky) * dt, game.level) && this.chargeT > 0) { this.chargeT = 0; game.shake = 8; Sound.play('bonk'); }
        const decay = Math.exp(-10 * dt); this.kx *= decay; this.ky *= decay;
        if (this.moving && Math.floor(this.walkT * 4) !== this.step) { this.step = Math.floor(this.walkT * 4); Sound.play('thud'); dust(this.x, this.y + 10, 2); }
        // PUNCH
        if (Input.hit(' ', 'j') && this.punchCD <= 0) {
            this.punchCD = 0.42; this.punchT = 0.2; Sound.play('heavy');
            for (const e of game.enemies) { if (!isHostile(e)) continue; const d = dist(this, e); if (d < 115 + e.r && Math.abs(angleDiff(this.facing, angleTo(this, e))) < 1.0) { e.takeHit(SETTINGS.mechPunchDamage, this.facing, 260, game); sparkleBurst(e.x, e.y - 30, '#ffe066', 12); debrisBurst(game, e.x, e.y - 40, 12, 1.3); game.shake = 10; FloatText.add(e.x + rand(-30, 30), e.y - 120, pick(['POW!', 'WHAM!', 'BOOM!', 'KA-POW!']), '#ffe066', 22); } }
        }
        // ROCKET FIST
        if (Input.hit('f') && this.rocketCD <= 0) { this.rocketCD = 2.2; game.shots.push(new RocketFist(this.x + Math.cos(this.facing) * 40, this.y - 40, this.facing)); Sound.play('rang'); FloatText.add(this.x, this.y - 110, 'ROCKET FIST!', '#ffb347', 16); }
        // STEVE'S TONGUE (G): SHLURP! It lashes way out. Drones get yanked in and SMASHED. 9 Trillion gets SLIMED.
        this.tongueCD -= dt; this.steveSayT -= dt;
        if (this.steveSayT <= 0) { this.steveSayT = rand(6, 10); FloatText.add(this.x + 30, this.y - 130, pick(['WHEEE!', 'I\'m a ROBOT now!', 'Left! No, MY left!', 'Mega, you smell like a toaster. I love it.', 'PUNCH HIM! Punch him again!', '*licks MEGA-COP* ...metal.']), '#b6ff9e', 13); }
        if (Input.hit('g') && this.tongueCD <= 0) {
            this.tongueCD = 2.6; Sound.play('tongue');
            let tgt = null, best = 360;
            for (const e of game.enemies) { if (!isHostile(e)) continue; const d = dist(this, e) - e.r; if (d < best && Math.abs(angleDiff(this.facing, angleTo(this, e))) < 1.2) { best = d; tgt = e; } }
            this.tongue = { t: 0, a: tgt ? angleTo(this, tgt) : this.facing, len: tgt ? Math.max(40, dist(this, tgt) - tgt.r * 0.3) : 300, tgt };
        }
        if (this.tongue) {
            const T = this.tongue; T.t += dt;
            if (T.t > 0.18 && !T.hit) {
                T.hit = true;
                if (T.tgt && !T.tgt.dead) {
                    if (T.tgt instanceof NineTrillion) { T.tgt.takeHit(SETTINGS.mechTongueDamage, T.a, 0, game); T.tgt.stunT = 0.8; FloatText.add(T.tgt.x, T.tgt.y - 180, 'SLIMED!', '#b6ff9e', 22); Sound.play('squeak'); }
                    else { T.tgt.takeHit(99, T.a + Math.PI, 300, game); FloatText.add(T.tgt.x, T.tgt.y - 40, '*SHLURP* SMASH!', '#b6ff9e', 16); debrisBurst(game, T.tgt.x, T.tgt.y, 6); }
                } else FloatText.add(this.x + 30, this.y - 120, pick(['*SHLURP* ...missed.', '*SHLURP* ...got a pigeon. Sorry, pigeon.']), '#b6ff9e', 13);
            }
            if (T.t > 0.4) this.tongue = null;
        }
        // SIREN BLAST: WEE-OOO WEE-OOO! A giant shockwave all around him. (Drones fall right out of the sky.)
        if (Input.hit('r') && this.sirenCD <= 0) {
            this.sirenCD = 7; this.sirenT = 0.6; game.shake = 10; Sound.play('whistle'); Sound.play('flare');
            FloatText.add(this.x, this.y - 120, 'WEE-OOO! SIREN BLAST!', '#ff4d6d', 18);
            for (const e of game.enemies) {
                if (!isHostile(e) || dist(this, e) > 230 + e.r) continue;
                e.takeHit(e instanceof NineTrillion ? 5 : 99, angleTo(this, e), 400, game);
                if (e instanceof NineTrillion) e.stunT = 1.2;
            }
        }
        // SHOULDER CHARGE
        if (Input.hit('q', 'e', 'k') && this.chargeCD <= 0) { this.chargeCD = 4; this.chargeT = 0.4; this.chargeHits = new Set(); Sound.play('charge'); FloatText.add(this.x, this.y - 110, 'SHOULDER CHARGE!', '#7fd3ff', 16); }
    }
    hurt(amount, fromX, fromY, game) {
        if (this.invuln > 0 || this.hp <= 0) return;
        if (this.lift > 25) { if (!(this.missT > game.time)) { this.missT = game.time + 0.8; FloatText.add(this.x, this.y - 150, 'MISSED! (flying!)', '#7fd3ff', 13); } return; }      // up in the air: lasers, stomps and debris can't reach him
        this.hp -= amount; this.invuln = 0.7;
        const a = Math.atan2(this.y - fromY, this.x - fromX); this.kx = Math.cos(a) * 200; this.ky = Math.sin(a) * 200;
        Sound.play('clank'); game.shake = Math.max(game.shake, 10);
        FloatText.add(this.x, this.y - 110, pick(['CLANG!', 'DAMAGE!', 'WARNING!']), '#ff8fa3', 16);
        if (this.hp <= 0) game.playerDown();
    }
    draw(ctx, time) {
        if (this.invuln > 0 && Math.floor(time * 16) % 2 === 0) ctx.globalAlpha = 0.6;
        const flip = Math.cos(this.facing) < 0 ? -1 : 1;
        if (this.lift > 1) {
            // his shadow stays on the ground... and the thruster flames roar out of his feet
            ellipse(ctx, this.x, this.y + 14, 50 - this.lift * 0.2, 12, 'rgba(0,0,0,0.3)');
            ctx.save(); ctx.translate(0, -this.lift);
            for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const fl = 18 + Math.random() * 16; ctx.fillStyle = k === 0 ? '#ff8a1c' : k === 1 ? '#ffd23f' : '#ffffff'; ctx.beginPath(); ctx.moveTo(this.x + sd * 16 - 7 + k * 2, this.y + 14); ctx.lineTo(this.x + sd * 16 + 7 - k * 2, this.y + 14); ctx.lineTo(this.x + sd * 16, this.y + 14 + fl - k * 6); ctx.fill(); }
        }
        drawRobot(ctx, this.x, this.y + 12, 0.72, { core: 0.5 + this.hp / this.maxHp * 0.5, step: this.moving ? Math.sin(this.walkT * 8) : 0 }, time);
        // the punch
        if (this.punchT > 0) { const k = this.punchT / 0.2; ctx.strokeStyle = `rgba(255,255,255,${k})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(this.x, this.y - 50, 95, this.facing - 0.8, this.facing + 0.8); ctx.stroke(); }
        if (this.chargeT > 0) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, this.x, this.y - 40, 50, 'rgba(127,211,255,0.35)'); ctx.globalCompositeOperation = 'source-over'; }
        if (this.sirenT > 0) { const k = 1 - this.sirenT / 0.6; ctx.strokeStyle = Math.floor(time * 12) % 2 ? `rgba(255,60,60,${1 - k})` : `rgba(60,120,255,${1 - k})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(this.x, this.y - 30, 40 + k * 200, 0, 7); ctx.stroke(); }
        // STEVE, riding on his shoulder (steering. And licking things.)
        drawLizard(ctx, this.x + flip * 36, this.y - 96, { facing: this.facing }, time);
        if (this.tongue) {
            const T = this.tongue, k = T.t < 0.18 ? T.t / 0.18 : Math.max(0, 1 - (T.t - 0.18) / 0.22), sx = this.x + flip * 36, sy = this.y - 114;
            const ex = sx + Math.cos(T.a) * T.len * k, ey = sy + Math.sin(T.a) * T.len * k;
            ctx.strokeStyle = '#ff6f91'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); circle(ctx, ex, ey, 9, '#ff8fa3');
        }
        if (this.lift > 1) ctx.restore();
        ctx.globalAlpha = 1;
    }
}

// ------------------------------------------------------------
// HOW 9 TRILLION LOOKS (Raf's drawing): a giant four-legged walker.
// A long ribbed back, four striped legs with claw feet, THREE towers
// on top (the middle one is its face), and a big barbed lance on the
// front. Dark steel, purple lights.
//   (x, y) = where its feet touch the ground.   dir = 1 faces right, -1 left
//   o: core (0-1), eyes (color), step (-1..1 walking), tilt, hatch (unfinished)
function drawNineTrillion(ctx, x, y, s, o = {}, time = 0, dir = 1) {
    // RAF'S DRAWING of 9 Trillion (js/raf_art.js), in the game's dark metal. His picture faces LEFT,
    // so it flips to face whichever way the boss is facing (dir 1 = right).
    const eye = o.eyes || '#c77dff', hatch = o.hatch, step = o.step || 0;
    ellipse(ctx, x, y + 4 * s, 130 * s, 20 * s, 'rgba(0,0,0,0.4)');
    ctx.save();
    ctx.translate(x, y - Math.abs(step) * 5 * s); ctx.rotate(o.tilt || 0);
    const u = 0.162 * s;
    ctx.scale(-dir * u, u); ctx.translate(-760, -1890);            // (now we're in Raf's paper pixels, feet at the bottom)
    if (!drawRafArt(ctx, 'nine', 0, 0, 1, 0, 0)) { ctx.restore(); return; }
    // his three crossed rods are the MISSILES: red noses on the ends
    for (const [tx, ty, bx, by] of [[40, 905, 370, 975], [40, 1145, 350, 1165], [25, 1490, 370, 1370]]) {
        const a = Math.atan2(ty - by, tx - bx);
        ctx.save(); ctx.translate(tx, ty); ctx.rotate(a);
        ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.moveTo(-6, -26); ctx.lineTo(60, 0); ctx.lineTo(-6, 26); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ff6f5e'; ctx.fillRect(-6, -26, 14, 52);
        ctx.restore();
    }
    // the eyes (Raf's little marks on the middle tower) glow purple... unless it's asleep
    ctx.globalCompositeOperation = 'lighter';
    for (const [ex, ey] of [[1002, 490], [1032, 486]]) {
        if (!hatch) circle(ctx, ex, ey, 34 + Math.sin(time * 6) * 4, eye + '55');
        circle(ctx, ex, ey, 15, hatch ? '#3a2a4a' : eye);
    }
    // the core: the little dome between the towers
    const c = hatch ? 0 : (o.core || 0.25);
    if (c > 0) { circle(ctx, 840, 718, 46 + Math.sin(time * 20) * 6, `rgba(200,120,255,${0.45 * c})`); circle(ctx, 840, 718, 20, `rgba(230,200,255,${0.6 * c})`); }
    ctx.globalCompositeOperation = 'source-over';
    ctx.restore();
}

// PROJECT 9 TRILLION - half-powered, and VERY angry about it
//   STOMP    - a big red ring. Get out!
//   MISSILES - red circles on the ground. Don't stand in them.
//   LASER    - a beam that sweeps across the plaza
//   DRONES   - little helpers
class NineTrillion extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 62; this.hp = this.maxHp = SETTINGS.nineTrillionHealth;
        this.isBoss = true; this.knockResist = 0; this.coinDrop = [25, 35]; this.countsForGate = false; this.touchDamage = 2;
        this.awake = false; this.state = 'walk'; this.timer = 0; this.cd = 2; this.facing = Math.PI / 2; this.walkT = 0; this.marks = []; this.broken = false; this.droneCalls = 0;
    }
    canBeHit() { return !this.dead && this.awake && !this.broken; }
    canTouch() { return !this.dead && this.awake && !this.broken; }
    die(game) { this.broken = true; this.hp = 0; this.marks = []; Sound.play('powerdown'); game.shake = 20; debrisBurst(game, this.x, this.y - 60, 40, 1.6); game.dropLoot(this); }
    update(dt, game) {
        this.t += dt; this.flash -= dt;
        if (!this.awake || this.broken) { if (this.broken && Math.random() < dt * 10) Particles.add({ x: this.x + rand(-40, 40), y: this.y - rand(40, 150), vx: rand(-80, 80), vy: rand(-160, -40), life: 0.6, size: 4, color: pick(['#ffe066', '#c77dff', '#ffffff']), glow: true }); return; }
        const p = game.player, a = angleTo(this, p), k = this.hp / this.maxHp, fast = k < 0.5 ? 0.75 : 1;
        this.cd -= dt; this.timer -= dt;
        for (const m of this.marks) { m.t -= dt; if (m.t <= 0 && !m.hit) { m.hit = true; Sound.play('crash'); game.shake = 8; poof(m.x, m.y, 1, ['#ff9f1c', '#ffe066', '#c77dff']); debrisBurst(game, m.x, m.y, 10); hitCircle(game, m.x, m.y, m.r, 2); } }
        this.marks = this.marks.filter((m) => m.t > -0.3);
        if ((this.droneCalls === 0 && k < 0.7) || (this.droneCalls === 1 && k < 0.35)) { this.droneCalls++; for (const s of [-1, 1]) { const d = new PatrolDrone(this.x + s * 120, this.y - 80); d.aggro = true; d.countsForGate = false; game.enemies.push(d); } FloatText.add(this.x, this.y - 200, 'DEPLOYING SUPPORT UNITS.', '#c77dff', 16); }
        this.vx = this.vy = 0;
        switch (this.state) {
            case 'walk':
                this.facing = a; this.walkT += dt;
                this.vx = Math.cos(a) * 55; this.vy = Math.sin(a) * 55;
                if (this.cd <= 0) {
                    const m = pick(dist(this, p) < 220 ? ['stomp', 'stomp', 'laser', 'missiles'] : ['missiles', 'laser', 'missiles']);
                    if (m === 'stomp') { this.state = 'stompWarn'; this.timer = 1.0 * fast; Sound.play('charge'); }
                    if (m === 'missiles') { this.state = 'missiles'; this.timer = 0.6; const n = k < 0.5 ? 6 : 4; for (let i = 0; i < n; i++) this.marks.push({ x: p.x + (i ? rand(-220, 220) : 0), y: p.y + (i ? rand(-160, 160) : 0), r: 64, t: 1.3 + i * 0.12, max: 1.3 + i * 0.12 }); Sound.play('beep'); }
                    if (m === 'laser') { this.state = 'laserWarn'; this.timer = 0.9 * fast; this.beamDir = Math.random() < 0.5 ? 1 : -1; this.beamA = a - this.beamDir * 1.2; Sound.play('charge'); }
                }
                break;
            case 'stompWarn':
                if (this.timer <= 0) { this.state = 'walk'; this.cd = rand(1.4, 2) * fast; Sound.play('thud'); Sound.play('crash'); game.shake = 18; dust(this.x, this.y + 20, 20); debrisBurst(game, this.x, this.y + 20, 24, 1.4); hitCircle(game, this.x, this.y, 190, 2); }
                break;
            case 'missiles': if (this.timer <= 0) { this.state = 'walk'; this.cd = rand(1.6, 2.2) * fast; } break;
            case 'laserWarn': if (this.timer <= 0) { this.state = 'laser'; this.timer = 1.6; Sound.play('laser'); } break;
            case 'laser': {
                this.beamA += this.beamDir * dt * 1.5;
                const len = rayLength(game.level, this.x, this.y - 204, this.beamA, 700), end = { x: this.x + Math.cos(this.beamA) * len, y: this.y - 204 + Math.sin(this.beamA) * len };
                if (distToSegment(p, { x: this.x, y: this.y - 204 }, end) < p.r + 8) p.hurt(2, this.x, this.y, game);
                if (this.timer <= 0) { this.state = 'walk'; this.cd = rand(1.4, 2) * fast; }
                break;
            }
        }
        this.physics(dt, game);
    }
    drawGround(ctx, time) {
        for (const m of this.marks) if (!m.hit) { drawWarnCircle(ctx, m.x, m.y, m.r * (0.4 + 0.6 * (1 - m.t / m.max)), time); ctx.strokeStyle = 'rgba(255,60,40,0.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, 7); ctx.stroke(); }
        if (this.state === 'stompWarn') drawWarnCircle(ctx, this.x, this.y, 190, time);
    }
    draw(ctx, time) {
        if (this.state === 'laserWarn' || this.state === 'laser') {
            const len = this.state === 'laser' ? rayLength(game.level, this.x, this.y - 204, this.beamA, 700) : 700;
            ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = this.state === 'laser' ? 'rgba(200,120,255,0.9)' : `rgba(200,120,255,${0.15 + Math.sin(time * 25) * 0.1})`; ctx.lineWidth = this.state === 'laser' ? 16 : 3; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(this.x, this.y - 204); ctx.lineTo(this.x + Math.cos(this.beamA) * len, this.y - 204 + Math.sin(this.beamA) * len); ctx.stroke(); ctx.restore();
        }
        drawNineTrillion(ctx, this.x, this.y + 20, 0.9, { core: this.broken ? 0 : 0.5 + Math.sin(time * 8) * 0.3, eyes: this.broken ? '#2a2a34' : '#c77dff', step: this.state === 'walk' ? Math.sin(this.walkT * 4) : 0, tilt: this.broken ? 0.18 : 0 }, time, Math.cos(this.facing) < 0 ? -1 : 1);
        if (!this.broken) outlinedText(ctx, '9 TRILLION', this.x, this.y - 292, 13, '#c77dff');
        if (this.state === 'stompWarn' || this.state === 'laserWarn') outlinedText(ctx, '!', this.x, this.y - 314, 34, '#ff5e3a');
        this.drawFlash(ctx, 60, 90);
    }
}

// ============================================================
// THE CAPITAL - neon, robots, and Shades AND thugs on every corner
const CAPITAL_PEOPLE = { 1: 'capcit1', 2: 'capcit2', 3: 'capcit3', 4: 'capcit4' };
const CAPITAL_THEME = {
    tileChars: '#.,TELSWRO',
    solid: '#TLSWR',
    floor: '.',
    groundChars: '.,',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#' || t === 'T' || t === 'S' || t === 'W' || t === 'R') {
            const front = !'#TSWRE'.includes(L.tile(tx, ty + 1));
            ctx.fillStyle = t === 'T' ? (front ? '#2a2a40' : '#1a1a2a') : (front ? '#24263a' : '#15161f'); ctx.fillRect(px, py, TILE, TILE);
            if (!front && (tx + ty) % 2 === 0) { const c = ['#ff6fd8', '#7fd3ff', '#b6ff9e', '#ffe066'][v % 4]; ctx.fillStyle = v % 3 ? '#0e0f16' : c; ctx.fillRect(px + 12, py + 12, 24, 18); }
            if (front && t !== 'T') { ctx.strokeStyle = ['#ff6fd8', '#7fd3ff'][tx % 2]; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px, py + 6); ctx.lineTo(px + TILE, py + 6); ctx.stroke(); }
            if (t === 'T' && front && tx === 32) { outlinedText(ctx, 'THE PRESIDENT\'S TOWER', px + 24, py - 24, 16, '#ffe066'); }
            if (t === 'S') { rrect(ctx, px + 6, py + 8, 36, 40, 3, '#3a3a44'); rrect(ctx, px - 56, py - 26, 160, 22, 5, '#7fd3ff'); outlinedText(ctx, 'FL1NT-3000 (robo shop)', px + 24, py - 15, 10, '#0e0f16'); }
            if (t === 'W' || t === 'R') WIDE_THEME.drawPoster(ctx, px, py, t === 'R', v);
            return;
        }
        ctx.fillStyle = t === ',' ? ((tx + ty) % 2 ? '#2e2f42' : '#2a2b3d') : ['#1e1f2c', '#1c1d2a', '#20212e'][v % 3];
        ctx.fillRect(px, py, TILE, TILE);
        if (t === ',' && v % 7 === 0) { ctx.strokeStyle = 'rgba(127,211,255,0.25)'; ctx.lineWidth = 1; ctx.strokeRect(px + 4, py + 4, 40, 40); }
        if (t === 'E') { rrect(ctx, px + 4, py, 40, 46, 4, '#ffe066'); ctx.fillStyle = '#2a2a40'; ctx.fillRect(px + 22, py, 4, 46); }
        if (t === 'L') { ctx.fillStyle = '#3a3a44'; ctx.fillRect(px + 22, py - 30, 4, 70); circle(ctx, px + 24, py - 32, 7, '#7fd3ff'); ctx.globalCompositeOperation = 'lighter'; circle(ctx, px + 24, py - 20, 70, 'rgba(127,211,255,0.08)'); ctx.globalCompositeOperation = 'source-over'; }
        if (t === 'O') { ctx.fillStyle = '#07060b'; ctx.beginPath(); ctx.ellipse(px + 24, py + 24, 46, 30, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#5a5a64'; ctx.lineWidth = 4; ctx.stroke(); }
    },
};
const CAPITAL_AREA = {
    node: 'home', map: 'surface', look: 'dark', noEmbers: false,
    get music() { return game.sadMusic ? 'sad' : game.brawl || game.bossFight ? 'boss' : 'hush'; },
    get noHud() { return !!game.brawl; },
    spot(game, key) { if (key === 'tower') return { x: 32.5 * TILE, y: 11 * TILE }; return { x: 32.5 * TILE, y: 26 * TILE }; },
    setup(game) {
        const L = game.level = new Level(CAPITAL_1, CAPITAL_THEME);
        const pr = game.progress;
        game.policeN = 0;
        game.brawl = !pr.seen.brawlWon; game.boss = null; game.bossFight = false; game.cutPic = null; game.rubble = []; game.falling = []; game.debrisT = 1.5;
        game.batteries = []; game.batt1 = game.batt2 = game.batt3 = game.battSOS = false;
        game.posterSpots = []; game.towerDoor = null; game.shopSpot = null;
        for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) {
            const t = L.tiles[ty][tx], x = (tx + 0.5) * TILE, y = (ty + 0.5) * TILE;
            if (t === 'E') game.towerDoor = { x, y };
            if (t === 'S') game.shopSpot = { x, y };
            if (t === 'W') { const id = `capital:${tx},${ty}`; if (pr.posters.includes(id)) L.tiles[ty][tx] = 'R'; game.posterSpots.push({ x, y, tx, ty, id }); }
        }
        if (game.brawl) {
            game.boss = new NineTrillion(32.5 * TILE, 21 * TILE); game.enemies.push(game.boss);
            L.playerStart = { x: 32.5 * TILE, y: 29 * TILE };
        } else {
            for (const m of L.monsterSpawns) {
                const who = CAPITAL_PEOPLE[m.kind];
                if (who) { game.npcs.push(new NPC(m.x, m.y, who)); continue; }
                let e = null;
                if (m.kind === 'x') e = new Shade(m.x, m.y);
                if (m.kind === 'g') e = new HushThug(m.x, m.y);
                // police: some are just police... and some the Shades have already taken over
                if (m.kind === 'p') { e = new Police(m.x, m.y, game.policeN++ % 2 === 0); }
                if (m.kind === 'd') e = new PatrolDrone(m.x, m.y);
                if (e) { e.home = { x: m.x, y: m.y }; e.countsForGate = false; if (e instanceof HushThug) e.aggro = false; game.enemies.push(e); }
            }
            // ...and a few more plain police on patrol (the Shades WILL try to take them over)
            for (const [x, y] of [[24, 24], [40, 26], [30, 40]]) { const e = new Police((x + 0.5) * TILE, (y + 0.5) * TILE, false); e.home = { x: e.x, y: e.y }; e.countsForGate = false; game.enemies.push(e); }
            L.playerStart = this.spot(game, game.entry);
        }
        game.campCheckpoint = L.playerStart;
    },
    onEnter(game) {
        const pr = game.progress;
        if (game.brawl) {
            // you climb onto MEGA-COP's shoulder. Your friends hang back (this fight is too big for them).
            const old = game.player;
            game.player = new MechPlayer(old.x, old.y, pr.look); game.player.facing = -Math.PI / 2;     // (Steve's at the controls!)
            game.dog.away = true; game.allies = [];
            game.cinematic = true;
            Dialog.start(STORY.brawlStart, () => {
                game.cinematic = false; game.bossFight = true; game.boss.awake = true; game.checkpoint = 'boss';
                game.showBanner('MEGA-COP 9000 vs 9 TRILLION', 'SPACE punch  F rocket  Q charge  R siren  G tongue  E THRUSTERS', 4.5);
            });
            return;
        }
        if (!pr.seen.capitalArrive) { pr.seen.capitalArrive = true; game.save(); }
        game.showBanner('THE CAPITAL', pr.done.capital ? 'The screens all say the same thing now. The TRUTH.' : 'The President\'s Tower. North.', 3);
    },
    retry(game) {
        if (game.brawl) { game.enterArea('capital', 'brawl'); return true; }
        const old = game.player; game.makeHero(game.campCheckpoint); game.player.special = old.special;
        for (const a of game.allies) a.teleportTo(game.player);
        for (const e of game.enemies) if (e.home && !e.dead) { e.x = e.home.x; e.y = e.home.y; e.aggro = false; e.goingHome = false; }
        game.shots = []; game.snapCamera(); game.state = 'play'; return true;
    },
    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, B = game.boss;
        if (game.cinematic) return;
        if (game.brawl) {
            if (game.bossFight && B && !B.broken) {
                // DOC'S BATTERIES: he throws one in from the side of the plaza (twice... and once more if things get bad)
                const k = B.hp / B.maxHp;
                const toss = (why) => {
                    const bx = clamp(p.x + rand(-180, 180), 20 * TILE, 45 * TILE), by = clamp(p.y + rand(-60, 120), 16 * TILE, 33 * TILE);
                    (game.batteries || (game.batteries = [])).push({ x: bx, y: by, t: 0, fromX: 19 * TILE, fromY: 34 * TILE });
                    FloatText.add(p.x, p.y - 140, why, '#b6ff9e', 16); Sound.play('rang');
                };
                if (!game.batt1 && k <= 0.7) { game.batt1 = true; toss('Doc: "CATCH! A fresh power cell!"'); }
                if (!game.batt2 && k <= 0.4) { game.batt2 = true; toss('Doc: "Another one! Go, go!"'); }
                if (!game.batt3 && k <= 0.15) { game.batt3 = true; toss('Doc: "Last one! FINISH HIM!"'); }
                if (!game.battSOS && p.hp <= p.maxHp * 0.25) { game.battSOS = true; toss('Doc: "EMERGENCY BATTERY!"'); }
                for (const b of game.batteries || []) {
                    b.t += dt;
                    if (b.t > 0.7 && dist(b, p) < p.r + 26) {
                        b.got = true; p.hp = Math.min(p.maxHp, p.hp + SETTINGS.mechBatteryCharge);
                        Sound.play('powerup'); game.shake = 4;
                        FloatText.add(p.x, p.y - 120, `RECHARGED! +${SETTINGS.mechBatteryCharge}`, '#6fdc5a', 20);
                        for (let i = 0; i < 24; i++) Particles.add({ x: p.x + rand(-30, 30), y: p.y - rand(0, 90), vy: rand(-160, -40), life: 0.8, size: 4, color: pick(['#6fdc5a', '#ffe066', '#ffffff']), glow: true });
                    }
                }
                game.batteries = (game.batteries || []).filter((b) => !b.got);
                game.debrisT = (game.debrisT || 1.5) - dt;
                if (game.debrisT <= 0) {
                    game.debrisT = rand(1.1, 1.9);
                    const roll = Math.random(), near = roll < 0.4, onBoss = !near && roll < 0.7;      // some land near you... some land near HIM
                    const x = near ? p.x + rand(-160, 160) : onBoss ? B.x + rand(-90, 90) : rand(19 * TILE, 46 * TILE);
                    const y = near ? p.y + rand(-120, 120) : onBoss ? B.y + rand(-60, 60) : rand(15 * TILE, 34 * TILE);
                    (game.falling || (game.falling = [])).push({ x, y, t: 1.3, max: 1.3, r: rand(30, 48), rot: rand(0, 6), glass: Math.random() < 0.3 });
                }
                for (const f of game.falling || []) {
                    f.t -= dt; f.rot += dt * 4;
                    if (f.t <= 0 && !f.hit) {
                        f.hit = true; Sound.play('crash'); game.shake = Math.max(game.shake, 8); debrisBurst(game, f.x, f.y, 12);
                        if (dist(f, p) < f.r + p.r) p.hurt(1, f.x, f.y, game);
                        if (!B.broken && dist(f, B) < f.r + B.r) { B.takeHit(SETTINGS.debrisBossDamage, 0, 0, game); FloatText.add(B.x, B.y - 200, pick(['CLONK!', 'BONK! (a whole BUILDING!)', 'Right on the head!']), '#ffe066', 22); }
                    }
                }
                game.falling = (game.falling || []).filter((f) => !f.hit);
            }
            if (B && B.broken && game.bossFight) {
                game.bossFight = false; game.cinematic = true;
                for (const e of game.enemies) if (e instanceof PatrolDrone) { e.dead = true; poof(e.x, e.y, 0.5); }
                Dialog.start(STORY.brawlWin, () => {
                    // MEGA-COP's last moments. (He gave everything he had left.)
                    game.sadMusic = true;
                    Dialog.start(STORY.megaFarewell, () => {
                        game.sadMusic = false;
                        pr.seen.brawlWon = true; pr.recording = true; game.save();
                        game.enterArea('capital', 'plaza');
                        game.showBanner('YOU GOT MEGA-COP\'S RECORDING', 'Get it on every screen: the PRESIDENT\'S TOWER (north).', 5);
                    });
                });
            }
            return;
        }
        leashMonsters(game, dt);
        for (const e of game.enemies) if (e instanceof HushThug && !e.aggro && dist(e, p) < 280) e.aggro = true;
        game.prompt = null;
        if (Input.hit('t')) { game.fastTravel(); return; }
        for (const n of game.npcs) {
            if (!n.who || dist(n, p) > 64) continue;
            game.prompt = { x: n.x, y: n.y - 52, text: 'ENTER = talk' };
            if (Input.hit('enter')) Dialog.start(STORY[n.who + (pr.done.capital && STORY[n.who + 'After'] ? 'After' : 'Talk')]);
            return;
        }
        for (const sp of game.posterSpots) {
            if (pr.posters.includes(sp.id) || dist({ x: sp.x, y: sp.y + TILE * 0.6 }, p) > 70) continue;
            game.prompt = { x: sp.x, y: sp.y + 50, text: 'ENTER = tear down the poster!' };
            if (Input.hit('enter')) HUSH_AREA.tearPoster(game, sp);
            return;
        }
        if (game.shopSpot && dist(p, game.shopSpot) < 80) {
            game.prompt = { x: game.shopSpot.x, y: game.shopSpot.y + 40, text: 'ENTER = FL1NT-3000\'s robo shop' };
            if (Input.hit('enter')) { if (!pr.seen.robotFlint) { pr.seen.robotFlint = true; Dialog.start(STORY.robotFlint, () => game.openShop()); } else game.openShop(); }
            return;
        }
        if (game.towerDoor && dist(p, game.towerDoor) < 80) {
            game.prompt = { x: game.towerDoor.x, y: game.towerDoor.y + 40, text: pr.done.capital ? 'ENTER = up to the roof' : 'ENTER = up the tower (to the BROADCAST room)' };
            if (Input.hit('enter')) {
                if (!pr.seen.towerUp) { game.cutPic = drawElevatorCut; drawElevatorCut.openAt = null; Dialog.start(STORY.towerUp, () => { game.cutPic = null; pr.seen.towerUp = true; game.save(); game.enterArea('rooftop'); }); }
                else { game.save(); game.enterArea('rooftop'); }
            }
        }
    },
    cameraTarget(game) {
        if (!game.brawl || !game.boss) return null;
        const p = game.player, B = game.boss, L = game.level;
        const mx = (p.x + B.x) / 2, my = (p.y + B.y - 120) / 2;
        return { x: clamp(mx - VIEW_W / 2, 0, L.w * TILE - VIEW_W), y: clamp(my - VIEW_H / 2, 0, L.h * TILE - VIEW_H) };
    },
    drawGround(ctx, game) {
        if (!game.brawl && !game.progress.done.capital) for (let y = 30; y >= 12; y -= 4) drawGroundArrow(ctx, 32.5 * TILE, y * TILE, -Math.PI / 2, game.time);
        // rubble everywhere (it piles up as the fight goes on)
        for (const r of game.rubble || []) { ctx.save(); ctx.translate(r.x, r.y); ctx.rotate(r.rot); ctx.fillStyle = r.c; ctx.fillRect(-r.r, -r.r * 0.6, r.r * 2, r.r * 1.2); ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(-r.r, -r.r * 0.6, r.r * 2, 2); ctx.restore(); }
        for (const f of game.falling || []) { const k = 1 - f.t / f.max; drawWarnCircle(ctx, f.x, f.y, f.r * (0.4 + 0.6 * k), game.time); }
        if (game.boss && !game.boss.dead && game.brawl) game.boss.drawGround(ctx, game.time);
    },
    drawAbove(ctx, game) {
        for (const b of game.batteries || []) {
            const q = Math.min(1, b.t / 0.7), x = b.fromX + (b.x - b.fromX) * q, y = b.fromY + (b.y - b.fromY) * q - Math.sin(q * Math.PI) * 200;
            if (q >= 1) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, x, y, 34 + Math.sin(game.time * 6) * 4, 'rgba(111,220,90,0.3)'); ctx.globalCompositeOperation = 'source-over'; outlinedText(ctx, 'BATTERY!', x, y - 34 + Math.sin(game.time * 4) * 3, 12, '#b6ff9e'); }
            rrect(ctx, x - 10, y - 16, 20, 32, 4, '#2b2b33'); rrect(ctx, x - 5, y - 21, 10, 6, 2, '#8a8a94');
            rrect(ctx, x - 7, y - 12, 14, 24, 3, '#6fdc5a'); outlinedText(ctx, '+', x, y, 14, '#ffffff');
        }
        // the chunks on their way down
        for (const f of game.falling || []) {
            const k = f.t / f.max, y = f.y - k * 520;
            ctx.save(); ctx.translate(f.x, y); ctx.rotate(f.rot);
            if (f.glass) { ctx.fillStyle = 'rgba(160,220,255,0.75)'; ctx.beginPath(); ctx.moveTo(-f.r * 0.6, -f.r * 0.5); ctx.lineTo(f.r * 0.7, -f.r * 0.2); ctx.lineTo(-f.r * 0.1, f.r * 0.6); ctx.fill(); }
            else { rrect(ctx, -f.r * 0.6, -f.r * 0.45, f.r * 1.2, f.r * 0.9, 4, '#6a6e7a'); ctx.fillStyle = '#4a4e5a'; ctx.fillRect(-f.r * 0.6, 0, f.r * 1.2, 4); }
            ctx.restore();
        }
    },
    drawOverlay(ctx, game) {
        ctx.fillStyle = 'rgba(20,10,50,0.22)'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        const g = ctx.createLinearGradient(0, 0, 0, VIEW_H); g.addColorStop(0, 'rgba(255,100,40,0.18)'); g.addColorStop(0.4, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        if (game.cutPic && Dialog.active) game.cutPic(ctx, game.time);
    },
    goal(game) {
        const pr = game.progress;
        if (game.brawl) return 'BEAT 9 TRILLION!';
        if (pr.done.capital) return 'The capital (the truth is out!)';
        return 'Get MEGA-COP\'s recording on the air: THE PRESIDENT\'S TOWER (north)';
    },
    drawHud(ctx, game) {
        const B = game.boss, p = game.player;
        if (game.brawl) {
            if (B && !B.broken && game.bossFight) {         // 9 Trillion's health (top right, so it never hides behind your buttons)
                rrect(ctx, 520, 10, 430, 64, 12, 'rgba(20,10,30,0.8)');
                outlinedText(ctx, 'PROJECT 9 TRILLION', 940, 24, 15, '#c77dff', 'right');
                rrect(ctx, 530, 36, 410, 26, 8, 'rgba(0,0,0,0.7)');
                rrect(ctx, 532, 38, Math.max(6, 406 * Math.max(0, B.hp) / B.maxHp), 22, 6, '#c77dff');
            }
            // MEGA-COP's face + his BIG health bar
            rrect(ctx, 10, 10, 410, 64, 12, 'rgba(10,14,30,0.8)');
            ctx.save(); ctx.beginPath(); ctx.arc(42, 42, 26, 0, 7); ctx.clip(); circle(ctx, 42, 42, 26, '#2f4f8a'); drawRobot(ctx, 42, 120, 0.42, { core: 0.8 }, game.time); ctx.restore();
            ctx.strokeStyle = '#7fd3ff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(42, 42, 26, 0, 7); ctx.stroke();
            outlinedText(ctx, 'MEGA-COP 9000', 80, 24, 15, '#ffe066', 'left');
            const k = Math.max(0, p.hp / p.maxHp);
            rrect(ctx, 80, 36, 330, 26, 8, 'rgba(0,0,0,0.7)');
            rrect(ctx, 82, 38, Math.max(6, 326 * k), 22, 6, k > 0.5 ? '#6fdc5a' : k > 0.25 ? '#ffd23f' : '#ff4d6d');
            outlinedText(ctx, `${Math.ceil(p.hp)} / ${p.maxHp}`, 245, 49, 13, '#ffffff');
            // the ABILITY buttons (they fill back up as they recharge)
            const abil = [['SPACE', 'PUNCH', p.punchCD, 0.42, '#ffffff'], ['F', 'ROCKET FIST', p.rocketCD, 2.2, '#ffb347'], ['Q', 'CHARGE', p.chargeCD, 4, '#7fd3ff'], ['R', 'SIREN BLAST', p.sirenCD, 7, '#ff6f91'], ['G', 'STEVE\'S TONGUE', p.tongueCD, 2.6, '#b6ff9e'], ['E', 'THRUSTERS', p.flyCD, SETTINGS.mechFlyCooldown, '#7fd3ff']];
            abil.forEach(([key, name, cd, max, col], i) => {
                const x = 16 + i * 128, y = VIEW_H - 74, ready = cd <= 0;
                rrect(ctx, x, y, 120, 58, 10, ready ? 'rgba(20,30,60,0.9)' : 'rgba(20,20,28,0.85)');
                if (!ready) rrect(ctx, x, y + 58 * (cd / max), 120, 58 * (1 - cd / max), 10, 'rgba(255,255,255,0.12)');
                ctx.strokeStyle = ready ? col : '#4a4a54'; ctx.lineWidth = ready ? 3 + Math.sin(game.time * 6) : 2; ctx.strokeRect(x + 1, y + 1, 118, 56);
                outlinedText(ctx, key, x + 60, y + 18, 16, ready ? col : '#8a8a94');
                outlinedText(ctx, name, x + 60, y + 40, 12, ready ? '#ffffff' : '#8a8a94');
            });
            return;
        }
        if (!game.cinematic && !game.progress.done.capital && game.towerDoor) drawPointer(ctx, game, game.towerDoor, 'The Tower', '#ffe066');
        if (game.playTime > 15) outlinedText(ctx, 'T = fast travel to the Wide Open', VIEW_W - 16, VIEW_H - 18, 12, 'rgba(216,208,232,0.75)', 'right');
    },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// THE TOWER ROOF - PRESIDENT GRANDLY
//    a  antennas (he hooks onto them and SWINGS)   H  the helipad   B  the broadcast console
const ROOF_THEME = {
    tileChars: '#.aHBX',
    solid: '#aB',
    floor: '.',
    groundChars: '.H',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#') {
            // the edge of the roof... and the burning city far below
            const g = ctx.createLinearGradient(0, py, 0, py + TILE); g.addColorStop(0, '#3a1a10'); g.addColorStop(1, '#ff7b2e');
            ctx.fillStyle = g; ctx.fillRect(px, py, TILE, TILE);
            if (v % 3 === 0) { ctx.fillStyle = 'rgba(255,220,120,0.6)'; ctx.fillRect(px + v % 40, py + 20 + v % 20, 3, 3); }
            const inside = (dx, dy) => !'#'.includes(L.tile(tx + dx, ty + dy));
            ctx.fillStyle = '#8a8a94';
            if (inside(0, 1)) ctx.fillRect(px, py + TILE - 6, TILE, 6); if (inside(0, -1)) ctx.fillRect(px, py, TILE, 6);
            if (inside(1, 0)) ctx.fillRect(px + TILE - 6, py, 6, TILE); if (inside(-1, 0)) ctx.fillRect(px, py, 6, TILE);
            return;
        }
        ctx.fillStyle = ['#4a4a54', '#47474f', '#4d4d57'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(px, py, TILE, 2); ctx.fillRect(px, py, 2, TILE);
        if (t === 'H') { ctx.fillStyle = '#3a3a44'; ctx.fillRect(px, py, TILE, TILE); if (L.tile(tx - 1, ty) !== 'H' && L.tile(tx, ty - 1) !== 'H') { ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(px + 2.5 * TILE, py + 2 * TILE, 70, 0, 7); ctx.stroke(); outlinedText(ctx, 'H', px + 2.5 * TILE, py + 2 * TILE, 60, '#ffe066'); } }
        if (t === 'a') { ctx.fillStyle = '#8a8a94'; ctx.fillRect(px + 21, py - 40, 6, 84); circle(ctx, px + 24, py - 42, 6, Math.floor(time * 2 + tx) % 2 ? '#ff4d3a' : '#5a1a1a'); ctx.strokeStyle = '#8a8a94'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px + 10, py - 20); ctx.lineTo(px + 38, py - 20); ctx.stroke(); }
        if (t === 'B') { rrect(ctx, px, py + 4, TILE, 40, 4, '#2b2b33'); if (L.tile(tx - 1, ty) !== 'B') { outlinedText(ctx, 'BROADCAST', px + 2 * TILE, py - 8, 12, '#7fd3ff'); } circle(ctx, px + 24, py + 20, 5, Math.floor(time * 3 + tx) % 2 ? '#ff4d3a' : '#7fd3ff'); }
        if (t === 'X' && L.tile(tx - 1, ty) !== 'X') outlinedText(ctx, 'STAIRS', px + 96, py + 24, 12, '#cfe8ff');
    },
};
const PRES_LOOK = PRESIDENT_LOOK;
// CHIEF BRICKLEY (the President calls him in halfway through)
class BrickleyMini extends Monster {
    constructor(x, y) { super(x, y); this.r = 18; this.hp = this.maxHp = SETTINGS.brickleyRoofHealth; this.isBoss = true; this.knockResist = 0.3; this.coinDrop = [8, 12]; this.countsForGate = false; this.touchDamage = 0; this.state = 'walk'; this.cd = 1.2; this.timer = 0; this.facing = Math.PI / 2; this.walkT = 0; this.dizzy = false; this.awake = false; }
    canBeHit() { return !this.dead && this.awake && !this.dizzy; }
    canTouch() { return !this.dead && this.awake && !this.dizzy && this.state === 'tackle'; }
    die(game) { this.dizzy = true; this.hp = 0; this.state = 'beaten'; sparkleBurst(this.x, this.y - 30, '#ffe066', 14); Sound.play('bonk'); game.dropLoot(this); }
    update(dt, game) {
        this.t += dt; this.flash -= dt; this.vx = this.vy = 0;
        if (!this.awake || this.dizzy) { this.physics(dt, game); return; }
        const p = game.player, a = angleTo(this, p); this.cd -= dt; this.timer -= dt;
        if (this.state === 'walk') {
            this.facing = a; this.walkT += dt; this.vx = Math.cos(a) * 90; this.vy = Math.sin(a) * 90;
            if (this.cd <= 0) { if (Math.random() < 0.5) { this.state = 'megaWarn'; this.timer = 0.6; } else { this.state = 'tackleWarn'; this.timer = 0.8; this.tA = a; Sound.play('grumble'); } }
        } else if (this.state === 'megaWarn') {
            if (this.timer <= 0) { for (let i = -2; i <= 2; i++) game.shots.push(new Shot(this.x, this.y - 20, a + i * 0.22, { speed: 240, team: 'bad', damage: 1, kind: 'word', text: pick(CHIEF_WORDS), r: 12, life: 2.4 })); Sound.play('shout'); this.state = 'walk'; this.cd = rand(1.2, 1.8); }
        } else if (this.state === 'tackleWarn') {
            if (this.timer > 0.3) this.tA = a;
            if (this.timer <= 0) { this.state = 'tackle'; this.timer = 0.7; Sound.play('swing'); }
        } else if (this.state === 'tackle') {
            this.vx = Math.cos(this.tA) * 470; this.vy = Math.sin(this.tA) * 470;
            if (dist(this, p) < this.r + p.r) p.hurt(1, this.x, this.y, game);
            if (this.physics(dt, game) || this.timer <= 0) { this.state = 'walk'; this.cd = 1.4; }
            return;
        }
        this.physics(dt, game);
    }
    drawGround(ctx, time) { if (this.state === 'tackleWarn') { ctx.strokeStyle = `rgba(255,60,40,${0.35 + Math.sin(time * 20) * 0.2})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(this.x + Math.cos(this.tA) * 420, this.y + Math.sin(this.tA) * 420); ctx.stroke(); } }
    draw(ctx, time) {
        ctx.save(); ctx.translate(this.x, this.y); ctx.scale(1.25, 1.25); if (this.dizzy) ctx.rotate(0.12);
        drawPerson(ctx, 0, 0, SPEAKERS.chief.look, { facing: this.dizzy ? Math.PI / 2 : this.facing, moving: this.state === 'walk', walkT: this.walkT }); ctx.restore();
        if (this.state === 'megaWarn') outlinedText(ctx, 'HEY!', this.x + 16, this.y - 40, 14, '#ffffff');
        if (this.dizzy) drawDizzyStars(ctx, this.x, this.y - 54, time);
        this.drawFlash(ctx, 16, 26);
    }
}
// PRESIDENT GRANDLY - the hardest fight yet.
//   GRAPPLE YANK  - a dotted line at you... then the hook flies. Get caught = YANKED over to him!
//   GRAPPLE SWING - he hooks an antenna and SWINGS across the roof
//   THE ADDRESS   - "MY FELLOW CITIZENS!" (a big red ring)
//   ...and when he's losing, the burning sky starts dropping chunks of fire on the roof.
class PresidentBoss extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 18; this.hp = this.maxHp = SETTINGS.presidentHealth;
        this.isBoss = true; this.knockResist = 0.2; this.coinDrop = [30, 40]; this.countsForGate = false; this.touchDamage = 0;
        this.awake = false; this.state = 'walk'; this.timer = 0; this.cd = 1.2; this.facing = Math.PI / 2; this.walkT = 0; this.away = false; this.beaten = false; this.marks = []; this.calledChief = false;
    }
    canBeHit() { return !this.dead && this.awake && !this.away && !this.beaten && this.state !== 'swing'; }
    canTouch() { return !this.dead && this.awake && !this.beaten && this.state === 'swing'; }
    die(game) { this.beaten = true; this.hp = 0; this.marks = []; this.state = 'beaten'; Sound.play('thud'); game.shake = 12; game.dropLoot(this); }
    update(dt, game) {
        this.t += dt; this.flash -= dt; this.vx = this.vy = 0;
        if (!this.awake || this.beaten || this.away) { this.physics(dt, game); return; }
        const p = game.player, a = angleTo(this, p), k = this.hp / this.maxHp, fast = k < 0.35 ? 0.75 : 1;
        this.cd -= dt; this.timer -= dt;
        for (const m of this.marks) { m.t -= dt; if (m.t <= 0 && !m.hit) { m.hit = true; Sound.play('crash'); poof(m.x, m.y, 1, ['#ff9f1c', '#ffe066']); hitCircle(game, m.x, m.y, 56, 1); } }
        this.marks = this.marks.filter((m) => m.t > -0.3);
        // halfway-ish: he calls in CHIEF BRICKLEY
        if (!this.calledChief && k <= 0.6) { this.calledChief = true; game.area.callChief(game); return; }
        // losing: the burning sky starts falling
        if (k < 0.35 && !this.finalTerm) { this.finalTerm = true; game.showBanner('FINAL TERM!', 'He\'s throwing EVERYTHING now. Hooks come in threes!', 3.5); Sound.play('shout'); game.shake = 14; FloatText.add(this.x, this.y - 70, 'I DO NOT LOSE ELECTIONS. AND I DO NOT LOSE FIGHTS.', '#ffe066', 15); }
        if (k < 0.35 && Math.random() < dt * 0.7) { this.marks.push({ x: p.x + rand(-200, 200), y: p.y + rand(-150, 150), t: 1.4, max: 1.4 }); }
        switch (this.state) {
            case 'walk':
                this.facing = a; this.walkT += dt; this.vx = Math.cos(a) * 95; this.vy = Math.sin(a) * 95;
                if (this.cd <= 0) {
                    const m = pick(['yank', 'yank', 'swing', 'address']);
                    if (m === 'yank') { this.state = 'yankWarn'; this.timer = 0.75 * fast; Sound.play('charge'); }
                    if (m === 'swing') { const ants = game.antennas; this.ant = ants.reduce((b, x) => (dist(x, this) > dist(b, this) ? x : b), ants[0]); this.state = 'swingWarn'; this.timer = 0.7 * fast; Sound.play('creak'); }
                    if (m === 'address') { this.state = 'addressWarn'; this.timer = 1.0 * fast; FloatText.add(this.x, this.y - 70, 'MY FELLOW CITIZENS...', '#ffe066', 16); }
                }
                break;
            case 'yankWarn':
                if (this.timer > 0.25) this.hookA = angleTo(this, p);
                if (this.timer <= 0) {
                    Sound.play('rang');
                    const end = { x: this.x + Math.cos(this.hookA) * 520, y: this.y + Math.sin(this.hookA) * 520 };
                    if (distToSegment(p, this, end) < p.r + 10) {
                        // GOT YOU. *YANK*
                        const d = dist(this, p) - 50; p.x -= Math.cos(this.hookA) * Math.max(0, d) * 0.9; p.y -= Math.sin(this.hookA) * Math.max(0, d) * 0.9;
                        moveAndCollide(p, 0, 0, game.level); p.hurt(1, this.x, this.y, game); FloatText.add(p.x, p.y - 50, 'YANKED!', '#ff8fa3', 18);
                    }
                    this.hookFx = 0.3;
                    if (this.finalTerm && (this.yanks || 0) < 2) { this.yanks = (this.yanks || 0) + 1; this.state = 'yankWarn'; this.timer = 0.5; Sound.play('charge'); break; }
                    this.yanks = 0; this.state = 'walk'; this.cd = rand(1.2, 1.8) * fast;
                }
                break;
            case 'swingWarn':
                if (this.timer <= 0) { this.state = 'swing'; this.timer = 1.0; this.swingFrom = { x: this.x, y: this.y }; this.swingTo = { x: 2 * this.ant.x - this.x, y: 2 * this.ant.y - this.y }; Sound.play('whoosh'); }
                break;
            case 'swing': {
                const q = 1 - Math.max(0, this.timer) / 1.0;
                const cx = this.ant.x, cy = this.ant.y, r = dist(this.swingFrom, this.ant), a0 = angleTo(this.ant, this.swingFrom);
                const ang = a0 + q * Math.PI * (this.swingDir || 1);
                const nx = cx + Math.cos(ang) * r, ny = cy + Math.sin(ang) * r;
                const A = game.level.arena; this.x = clamp(nx, A.x1 + 40, A.x2 - 40); this.y = clamp(ny, A.y1 + 40, A.y2 - 40);
                if (dist(this, p) < this.r + p.r + 8) p.hurt(1, this.x, this.y, game);
                for (const f of partyFriends(game)) if (dist(this, f) < this.r + f.r + 8) hurtFriend(f, 1, this.x, this.y, game);
                if (this.timer <= 0) { this.state = 'walk'; this.cd = rand(1.3, 1.9) * fast; this.swingDir = -(this.swingDir || 1); FloatText.add(this.x, this.y - 60, '*lands like a gymnast*', '#ffffff', 13); }
                return;
            }
            case 'addressWarn':
                if (this.timer <= 0) { Sound.play('shout'); game.shake = 12; hitCircle(game, this.x, this.y, 210, 1); for (const w of [p, ...partyFriends(game)]) if (dist(this, w) < 260) { const q = angleTo(this, w); w.kx = Math.cos(q) * 600; w.ky = Math.sin(q) * 600; } FloatText.add(this.x, this.y - 70, '...I WILL CATCH THAT DOG!', '#ff8fa3', 18); this.state = 'walk'; this.cd = rand(1.3, 1.9) * fast; }
                break;
        }
        this.hookFx = (this.hookFx || 0) - dt;
        this.physics(dt, game);
    }
    drawGround(ctx, time) {
        for (const m of this.marks) if (!m.hit) { drawWarnCircle(ctx, m.x, m.y, 56 * (0.4 + 0.6 * (1 - m.t / m.max)), time); }
        if (this.state === 'addressWarn') drawWarnCircle(ctx, this.x, this.y, 210, time);
        if (this.state === 'yankWarn') { ctx.setLineDash([10, 8]); ctx.strokeStyle = `rgba(255,80,60,${0.5 + Math.sin(time * 30) * 0.3})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(this.x + Math.cos(this.hookA) * 520, this.y + Math.sin(this.hookA) * 520); ctx.stroke(); ctx.setLineDash([]); }
        if (this.state === 'swingWarn' && this.ant) { ctx.strokeStyle = `rgba(255,80,60,${0.4 + Math.sin(time * 25) * 0.2})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(this.ant.x, this.ant.y, dist(this, this.ant), 0, 7); ctx.stroke(); }
    }
    draw(ctx, time) {
        for (const m of this.marks) if (!m.hit) { const k = m.t / m.max; flame(m.x + rand(-4, 4), m.y - k * 300, Math.PI / 2, 10, 0.6); }
        if ((this.state === 'swing' || this.state === 'swingWarn') && this.ant) { ctx.strokeStyle = '#2b2b33'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(this.x, this.y - 30); ctx.lineTo(this.ant.x, this.ant.y - 30); ctx.stroke(); }
        if (this.hookFx > 0) { ctx.strokeStyle = '#2b2b33'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(this.x, this.y - 20); ctx.lineTo(this.x + Math.cos(this.hookA) * 520, this.y - 20 + Math.sin(this.hookA) * 520); ctx.stroke(); }
        ctx.save(); ctx.translate(this.x, this.y); ctx.scale(1.3, 1.3); if (this.beaten) ctx.rotate(0.1);
        drawPerson(ctx, 0, 0, PRES_LOOK, { facing: this.beaten ? Math.PI / 2 : this.facing, moving: this.state === 'walk', walkT: this.walkT });
        // the grappling-hook launcher on his wrist
        rrect(ctx, 8, -8, 8, 6, 2, '#2b2b33');
        ctx.restore();
        if (this.away) outlinedText(ctx, 'CHIEF! GET THEM!', this.x, this.y - 54, 14, '#ffe066');
        if (this.state === 'yankWarn' || this.state === 'swingWarn') outlinedText(ctx, '!', this.x, this.y - 56, 26, '#ff5e3a');
        if (this.beaten) drawDizzyStars(ctx, this.x, this.y - 54, time);
        this.drawFlash(ctx, 16, 26);
    }
}
// Chief Brickley, done fighting: he walks to the corner and sits on a crate to watch
class SittingChief {
    constructor(x, y) { this.x = x; this.y = y; this.r = 14; this.look = SPEAKERS.chief.look; this.noWhisper = true; this.seat = { x: 1.9 * TILE, y: 2.2 * TILE }; this.facing = Math.PI; this.walkT = 0; }
    update(dt) {
        const d = dist(this, this.seat);
        if (d > 4) { const a = angleTo(this, this.seat), sp = Math.min(d, 110 * dt); this.x += Math.cos(a) * sp; this.y += Math.sin(a) * sp; this.facing = a; this.walkT += dt; }
        else this.facing = Math.PI / 2;
    }
    draw(ctx, time) {
        const sitting = dist(this, this.seat) <= 4;
        if (!sitting) { drawPerson(ctx, this.x, this.y, this.look, { facing: this.facing, moving: true, walkT: this.walkT }); return; }
        rrect(ctx, this.seat.x - 18, this.seat.y - 4, 36, 22, 3, '#7a5a3a');                       // the crate
        drawPerson(ctx, this.seat.x, this.seat.y - 6, this.look, { facing: Math.PI / 2, noShadow: true });
        rrect(ctx, this.seat.x - 18, this.seat.y + 4, 36, 16, 3, '#6a4a2a');                        // (the crate hides his legs: he's sitting)
        ctx.strokeStyle = '#4a3018'; ctx.lineWidth = 2; ctx.strokeRect(this.seat.x - 16, this.seat.y + 6, 32, 12);
    }
}
const ROOF_AREA = {
    node: 'home', map: 'surface', look: 'dark', noEmbers: false,
    get music() { return game.bossFight ? 'boss' : null; },
    setup(game) {
        const L = game.level = new Level(ROOF_1, ROOF_THEME);
        const pr = game.progress;
        L.arena = { x1: TILE, y1: TILE, x2: (L.w - 1) * TILE, y2: (L.h - 1) * TILE };
        game.antennas = findTiles(L, 'a').map((t) => ({ x: (t.tx + 0.5) * TILE, y: (t.ty + 0.5) * TILE }));
        game.helipad = { x: 19.5 * TILE, y: 5.5 * TILE };
        game.roofFire = { x: 8.5 * TILE, y: 13.5 * TILE };
        game.console = { x: 14 * TILE, y: 2.5 * TILE };
        game.boss = null; game.chief = null; game.bossFight = false; game.cutPic = null;
        if (!pr.done.capital) { game.boss = new PresidentBoss(L.bossSpawn.x, L.bossSpawn.y); game.enemies.push(game.boss); if (game.presCheck) { game.boss.hp = Math.ceil(game.boss.maxHp * 0.6); game.boss.calledChief = true; } }
        game.campCheckpoint = L.playerStart;
    },
    onEnter(game) {
        const pr = game.progress;
        if (pr.done.capital) { game.showBanner('THE TOWER ROOF', 'The fire in the sky. And a crack in it...', 3); return; }
        game.cinematic = true;
        Dialog.start(STORY[pr.seen.presMet ? 'presAgain' : 'presMeet'], () => {
            pr.seen.presMet = true; game.save();
            game.cinematic = false; game.bossFight = true; game.boss.awake = true; game.checkpoint = 'boss';
            game.showBanner('PRESIDENT GRANDLY', 'Dotted line = the HOOK is coming. Dodge it!', 4);
        });
    },
    retry(game) { game.enterArea('rooftop'); return true; },
    takeOff(game) {
        game.cinematic = true; game.cutPic = drawHeliBoardCut;
        Dialog.start(STORY.heliIntro, () => { game.cutPic = null; game.cinematic = false; Heli.start(game); });
    },
    callChief(game) {
        const B = game.boss, pr = game.progress;
        B.away = true; B.state = 'away'; B.marks = [];
        poof(B.x, B.y, 1); B.x = game.helipad.x; B.y = game.helipad.y; poof(B.x, B.y, 1);
        game.cinematic = true;
        const C = game.chief = new BrickleyMini(13.5 * TILE, 20 * TILE); game.enemies.push(C);
        game.focus = C;
        Dialog.start(STORY.chiefArrives, () => { game.cinematic = false; C.awake = true; game.showBanner('CHIEF BRICKLEY', 'He doesn\'t want to do this. Neither do you.', 3.5); });
    },
    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, B = game.boss, C = game.chief;
        if (game.cinematic) return;
        if (C && C.dizzy && B && B.away) {
            game.cinematic = true;
            Dialog.start(STORY.chiefDown, () => {
                C.dead = true; game.npcs.push(new SittingChief(C.x, C.y)); game.chief = null; game.presCheck = true;
                B.away = false; B.state = 'walk'; B.cd = 1; B.x = game.helipad.x; B.y = game.helipad.y + TILE * 2;
                game.cinematic = false; game.showBanner('CHECKPOINT!', 'Back to the President!', 2.5); Sound.play('heart');
            });
            return;
        }
        if (game.bossFight && B && B.beaten) {
            game.bossFight = false; game.cinematic = true;
            this.finale(game);
            return;
        }
        if (game.bossFight) return;
        game.prompt = null;
        // one last campfire (the President built it. He was a scout.) Cook EVERYTHING.
        const F = game.roofFire;
        if (pr.done.capital && !pr.done.crack && F && dist(p, F) < 90) {
            const n = pr.mushrooms, soups = Math.ceil(n / SETTINGS.mushroomsPerSoup);
            game.prompt = { x: F.x, y: F.y - 56, text: n > 0 ? `ENTER = cook ALL ${n} mushrooms (${soups} Homemade Soup${soups > 1 ? 's' : ''})` : 'The last campfire (no mushrooms left to cook)' };
            if (Input.hit('enter') && n > 0) {
                pr.mushrooms = 0; pr.homeSoup += soups; game.save(); Sound.play('buy');
                for (let i = 0; i < 24; i++) Particles.add({ x: F.x + rand(-12, 12), y: F.y - 10, vx: rand(-30, 30), vy: rand(-130, -50), life: 1.1, size: 5, color: 'rgba(255,255,255,0.5)', drag: 1 });
                FloatText.add(F.x, F.y - 70, `+${soups} Homemade Soup! (H = drink)`, '#ffd0a8', 18);
                if (pr.party.includes('president')) FloatText.add(p.x, p.y - 80, 'Eagle Scout. Three years running.', '#ffe066', 14);
            }
            return;
        }
        if (pr.done.capital && !pr.done.crack && dist(p, game.helipad) < 120) {
            game.prompt = { x: game.helipad.x, y: game.helipad.y - 60, text: 'ENTER = the helicopter (UP, to the crack!)' };
            if (Input.hit('enter')) { if (!pr.party.includes('president')) pr.party.push('president'); this.takeOff(game); }
        }
        if (L.tileAt(p.x, p.y) === 'X') {
            if (pr.done.capital) { p.y -= TILE * 0.6; FloatText.add(p.x, p.y - 50, 'No going back down now. The helicopter is waiting!', '#ffe066', 14); }
            else { game.save(); game.enterArea('capital', 'tower'); }
        }
    },
    // ---- the truth comes out ----
    finale(game) {
        const pr = game.progress;
        Dialog.start(STORY.presDown, () => {
            game.cutPic = drawBroadcastCut;
            Dialog.start(STORY.broadcast, () => {
                game.cutPic = null;
                game.truthPic = true;          // (each line: a picture of THAT place, as the truth comes out)
                Dialog.start(STORY.truthReactions, () => {
                    game.truthPic = false;
                    Dialog.start(STORY.gloomFlees, () => {
                        pr.done.capital = true; pr.nameCleared = true; game.presCheck = false; game.save();
                        // the President joins the party... and fires up his helicopter
                        Dialog.start(STORY.presJoins, () => {
                            if (!pr.party.includes('president')) pr.party.push('president');
                            game.save(); game.cinematic = false;
                            game.showBanner('ONE LAST CAMPFIRE', 'Cook ALL your mushrooms into soup. Then: the helicopter!', 5);
                        });
                    });
                });
            });
        });
    },
    drawGround(ctx, game) {
        if (game.boss && !game.boss.dead && game.bossFight) game.boss.drawGround(ctx, game.time);
        if (game.chief && !game.chief.dizzy) game.chief.drawGround(ctx, game.time);
        if (game.roofFire && game.progress.done.capital && !game.progress.done.crack) { const F = game.roofFire; WIDE_THEME.drawCampfire(ctx, F.x - TILE / 2, F.y - TILE / 2, game.time); }
    },
    drawOverlay(ctx, game) {
        // the burning sky, all around (and once the truth is out: a CRACK in it)
        const g = ctx.createLinearGradient(0, 0, 0, VIEW_H); g.addColorStop(0, 'rgba(255,90,30,0.3)'); g.addColorStop(1, 'rgba(60,10,0,0.2)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        if (game.progress.done.capital || (Dialog.active && Dialog.lines.some((l) => l.text.includes('crack')))) {
            ctx.strokeStyle = `rgba(230,200,255,${0.6 + Math.sin(game.time * 4) * 0.3})`; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(VIEW_W / 2 - 120, 0); ctx.lineTo(VIEW_W / 2 - 60, 40); ctx.lineTo(VIEW_W / 2 - 90, 70); ctx.lineTo(VIEW_W / 2 + 10, 110); ctx.lineTo(VIEW_W / 2 - 10, 130); ctx.stroke();
        }
        if (game.cutPic && Dialog.active) game.cutPic(ctx, game.time);
        if (game.truthPic && Dialog.active) drawTruthMontage(ctx, Dialog.i, game.time);
    },
    goal(game) {
        const B = game.boss;
        if (game.chief && !game.chief.dizzy) return 'CHIEF BRICKLEY!';
        if (game.bossFight) return 'Beat PRESIDENT GRANDLY!';
        const pr = game.progress;
        if (pr.done.capital && !pr.done.crack) return pr.mushrooms > 0 ? 'Cook your mushrooms at the CAMPFIRE, then the HELICOPTER!' : 'The HELICOPTER (on the helipad): UP to the crack!';
        return pr.done.capital ? 'The roof (look up: the crack in the sky...)' : 'The roof';
    },
    drawHud(ctx, game) {
        const B = game.boss, C = game.chief;
        if (C && !C.dizzy && C.awake) drawBossBar(ctx, 'CHIEF BRICKLEY', Math.max(0, C.hp), C.maxHp, '#7fd3ff');
        else if (game.bossFight && B && !B.beaten) drawBossBar(ctx, 'PRESIDENT GRANDLY', Math.max(0, B.hp), B.maxHp, '#c0392b');
    },
    win() { return { title: '', lines: [] }; },
};
