// ============================================================
//  TRAIN.JS - THE CLOCKVILLE EXPRESS
//  (between the bottom of the mountain and Clockville)
//
//  Three cars: the PASSENGER car (your seats are here), the DINING
//  car (Cass's rolling store), and the OBSERVATION car at the back.
//  Walk around, talk to people, shop... then sit down and REST.
//  When everybody's had a nap, the train pulls in.
// ============================================================

function makeTrain() {
    const W = 66, rows = [];
    for (let y = 0; y < 9; y++) {
        let r = '';
        for (let x = 0; x < W; x++) {
            let t = '.';
            if (y === 0 || y === 8 || x === 0 || x === W - 1) t = '#';
            else if (y === 1 || y === 7) t = (x % 4 === 1 || x % 4 === 2) && ![21, 43].includes(x) ? 'w' : '#';
            else if (x === 21 || x === 43) t = (y >= 3 && y <= 5) ? 'd' : '|';
            else if (x < 21 && (y === 2 || y === 6) && x % 3 !== 0) t = 's';            // passenger car: rows of seats
            else if (x > 21 && x < 43 && y === 2 && x > 25 && x < 39) t = 'c';          // dining car: the counter
            else if (x > 21 && x < 43 && y === 6 && x % 4 === 0) t = 's';               // ...and little tables
            else if (x > 43 && (y === 2 || y === 6) && x % 5 === 1) t = 's';            // observation car: a few comfy chairs
            r += t;
        }
        rows.push(r);
    }
    const put = (x, y, ch) => { rows[y] = rows[y].slice(0, x) + ch + rows[y].slice(x + 1); };
    put(4, 4, 'P');
    put(8, 3, 'k');    // the conductor
    put(14, 5, 'n');   // the man with the newspaper
    put(17, 3, 'm'); put(18, 4, 'b');   // a mom and her kid
    put(31, 3, 'f');   // Cass (the rolling store)
    put(37, 5, 'u');   // somebody eating soup
    put(52, 3, 'o');   // an old traveler
    put(60, 5, 'g');   // a sleeping prison guard
    return rows;
}
const TRAIN_THEME = {
    tileChars: '#.ws|dc',
    solid: '#ws|c',
    floor: '.',
    groundChars: '.d',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === 'w') {
            // a window: the world rushing by outside
            ctx.fillStyle = '#5a3a2a'; ctx.fillRect(px, py, TILE, TILE);
            ctx.save(); ctx.beginPath(); ctx.rect(px + 4, py + 6, TILE - 8, TILE - 12); ctx.clip();
            const g = ctx.createLinearGradient(0, py, 0, py + TILE); g.addColorStop(0, '#ff8a3a'); g.addColorStop(1, '#ffd27a'); ctx.fillStyle = g; ctx.fillRect(px, py, TILE, TILE);
            const k = game.trainK || 0;          // how far along (snow -> pines -> hills)
            const scroll = (time * 420 + px * 1) % 400;
            for (let i = -1; i < 3; i++) {
                const hx = px - scroll + i * 200 + (v % 40);
                ctx.fillStyle = k < 0.35 ? '#e8eef5' : k < 0.7 ? '#3a5a3a' : '#7a6a4a';
                ctx.beginPath(); ctx.moveTo(hx, py + TILE); ctx.lineTo(hx + 60, py + 14 + (i & 1) * 8); ctx.lineTo(hx + 120, py + TILE); ctx.fill();
            }
            const fast = (time * 900 + px) % 120; ctx.fillStyle = 'rgba(40,30,20,0.6)'; ctx.fillRect(px + 60 - fast, py + 20, 4, 30);   // a pole zipping by
            ctx.restore();
            ctx.strokeStyle = '#3a2418'; ctx.lineWidth = 4; ctx.strokeRect(px + 4, py + 6, TILE - 8, TILE - 12);
            return;
        }
        if (t === '#' || t === '|') {
            ctx.fillStyle = t === '|' ? '#6a3a24' : '#5a3a2a'; ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = 'rgba(255,220,160,0.08)'; ctx.fillRect(px, py + 20, TILE, 4);
            return;
        }
        // the carpet (red, with a gold stripe)
        ctx.fillStyle = (tx > 21 && tx < 43) ? '#5a2a3a' : '#7a2a2a'; ctx.fillRect(px, py, TILE, TILE);
        if (ty === 4) { ctx.fillStyle = '#c9a24a'; ctx.fillRect(px, py + 22, TILE, 4); }
        if (t === 'd') { ctx.fillStyle = '#3a2418'; ctx.fillRect(px + 6, py, TILE - 12, TILE); ctx.fillStyle = '#c9a24a'; ctx.fillRect(px + 20, py + 18, 6, 6); }
        if (t === 's') { rrect(ctx, px + 4, py + 4, TILE - 8, TILE - 8, 8, (tx > 43) ? '#4a6a8a' : '#2f5a4a'); rrect(ctx, px + 8, py + (ty === 2 ? 4 : TILE - 18), TILE - 16, 14, 5, (tx > 43) ? '#5a7a9a' : '#3f6a5a'); }
        if (t === 'c') { rrect(ctx, px, py + 8, TILE, TILE - 8, 4, '#8a5a3a'); ctx.fillStyle = '#c9a24a'; ctx.fillRect(px, py + 8, TILE, 5); if (v % 3 === 0) { circle(ctx, px + 16, py + 24, 6, '#ffe066'); circle(ctx, px + 32, py + 26, 5, '#ff8fa3'); } }
    },
};
const TRAIN_FOLKS = { k: 'conductor', n: 'newsman', m: 'trainmom', b: 'trainkid', f: 'cass', u: 'souper', o: 'oldtrav', g: 'sleepguard' };
const TRAIN_AREA = {
    node: 'exit', map: 'tunnels', look: 'city', noEmbers: true,
    get music() { return 'cozy'; },
    setup(game) {
        const L = game.level = new Level(makeTrain(), TRAIN_THEME);
        game.trainFolks = {};
        for (const m of L.monsterSpawns) {
            const who = TRAIN_FOLKS[m.kind]; if (!who) continue;
            const n = new NPC(m.x, m.y, who); n.facing = Math.PI / 2; game.npcs.push(n); game.trainFolks[who] = n;
        }
        game.trainSeats = { x: 4 * TILE, y: 3.5 * TILE };
        game.trainK = 0; game.cutPic = null;
        game.trainDest = game.entry === 'toMount' ? 'mountain' : 'clockville';
        game.campCheckpoint = L.playerStart;
    },
    onEnter(game) {
        const pr = game.progress;
        Sound.play('whistle');
        // a quick little scene first: the platform, the train, everybody climbing aboard
        game.cinematic = true; game.cutPic = drawTrainBoardCut;
        Dialog.start(STORY[game.trainDest === 'clockville' ? 'trainBoardMount' : 'trainBoardClock'], () => { game.cutPic = null; game.cinematic = false; this.showBanner(game); });
    },
    showBanner(game) {
        const pr = game.progress;
        if (!pr.seen.trainFirst) game.showBanner('THE CLOCKVILLE EXPRESS', 'Walk around. Visit the dining car. Then find your SEATS and rest.', 4.5);
        else game.showBanner('THE CLOCKVILLE EXPRESS', game.trainDest === 'clockville' ? 'To Clockville! (Sit down to ride.)' : 'Back to the mountain. (Sit down to ride.)', 3.5);
    },
    retry(game) { game.enterArea('train', game.entry); return true; },
    update(game, dt) {
        const p = game.player, pr = game.progress;
        game.trainK = Math.min(1, game.trainK + dt / 120);
        if (game.cinematic) return;
        if (Math.random() < dt * 0.6) game.shake = Math.max(game.shake, 1.2);       // the train rocks a little
        game.prompt = null;
        // talk to people
        for (const [who, n] of Object.entries(game.trainFolks)) {
            if (dist(n, p) > 70) continue;
            game.prompt = { x: n.x, y: n.y - 52, text: who === 'cass' ? 'ENTER = Cass\'s rolling store' : 'ENTER = talk' };
            if (Input.hit('enter')) {
                if (who === 'cass') { if (!pr.seen.cassMet) { pr.seen.cassMet = true; Dialog.start(STORY.cassMeet, () => game.openShop()); } else game.openShop(); }
                else Dialog.start(STORY[who + (pr.seen[who + 'Talked'] && STORY[who + 'Again'] ? 'Again' : 'Talk')], () => { pr.seen[who + 'Talked'] = true; });
            }
            return;
        }
        // your seats: sit down, rest... and ride
        if (dist(p, game.trainSeats) < 80) {
            game.prompt = { x: game.trainSeats.x, y: game.trainSeats.y - 40, text: 'ENTER = sit down and rest' };
            if (Input.hit('enter')) {
                game.cinematic = true; game.prompt = null;
                const arrive = () => {
                    game.cutPic = drawTrainArriveCut;
                    Dialog.start(STORY[game.trainDest === 'clockville' ? 'trainArriveClock' : 'trainArriveMount'], () => {
                        game.cutPic = null; game.save();
                        if (game.trainDest === 'clockville') game.enterArea('clockville', 'road'); else { game.enterArea('mountain', 'road'); if (pr.seen.hushMap && !pr.done.hush) game.showBanner('SNOWCAP STATION', 'Hush City: down the trail SOUTH to the Wide Open, then EAST along the Burrowtown road', 5); }
                    });
                };
                if (!pr.seen.trainFirst) {
                    game.cutPic = drawTrainRestCut;
                    Dialog.start(STORY.trainRest, () => {
                        pr.seen.trainFirst = true; pr.rested = true;
                        reviveParty(game); game.player.hp = game.player.maxHp;
                        Sound.play('heart'); arrive();
                    });
                } else if (game.trainDest === 'mountain' && pr.seen.hushMap && !pr.done.hush && !pr.seen.hushTrain) {
                    // the ride back toward Hush City (hats pulled low: the Bongo posters are everywhere now)
                    game.cutPic = drawTrainRestCut;
                    Dialog.start(STORY.trainHushRide, () => { pr.seen.hushTrain = true; reviveParty(game); game.player.hp = game.player.maxHp; arrive(); });
                } else { game.cutPic = drawTrainRestCut; Dialog.start(STORY.trainRideAgain, () => { reviveParty(game); arrive(); }); }
            }
        }
    },
    drawAbove(ctx, game) {
        if (!game.cinematic && game.trainSeats && !game.progress.seen.trainFirst) drawGroundArrow(ctx, game.trainSeats.x + 70, game.trainSeats.y + 24, Math.PI, game.time);
        // a little sign over each car
        outlinedText(ctx, 'PASSENGER CAR', 10 * TILE, 1.5 * TILE + 6, 12, '#ffe066');
        outlinedText(ctx, 'DINING CAR', 32 * TILE, 1.5 * TILE + 6, 12, '#ffe066');
        outlinedText(ctx, 'OBSERVATION CAR', 54 * TILE, 1.5 * TILE + 6, 12, '#ffe066');
    },
    drawOverlay(ctx, game) {
        ctx.fillStyle = 'rgba(255,200,120,0.06)'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        if (game.cutPic && Dialog.active) game.cutPic(ctx, game.time);
    },
    cameraTarget(game) { const L = game.level, p = game.player; return { x: clamp(p.x - VIEW_W / 2, 0, L.w * TILE - VIEW_W), y: (L.h * TILE - VIEW_H) / 2 + 40 }; },
    goal(game) { return game.progress.seen.trainFirst ? 'Sit down to ride (your seats, front car)' : 'Look around... then sit in your SEATS (front car) and rest'; },
    win() { return { title: '', lines: [] }; },
};

// ---- picture scenes for the train ----
function drawTrainBoardCut(ctx, time) {
    const i = Dialog.i, fromMount = game.trainDest === 'clockville';
    const g = ctx.createLinearGradient(0, 0, 0, 450); g.addColorStop(0, '#ff8a3a'); g.addColorStop(1, fromMount ? '#f2f6fa' : '#c9a27a'); ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, 450);
    if (fromMount) { ctx.fillStyle = '#e8eef5'; ctx.beginPath(); ctx.moveTo(0, 200); ctx.lineTo(180, 80); ctx.lineTo(380, 210); ctx.lineTo(560, 100); ctx.lineTo(760, 220); ctx.lineTo(960, 120); ctx.lineTo(960, 260); ctx.lineTo(0, 260); ctx.fill(); }
    else { for (let k = 0; k < 4; k++) rrect(ctx, 600 + k * 90, 150 - (k % 2) * 30, 70, 170 + (k % 2) * 30, 6, ['#c9a27a', '#b8926a'][k % 2]); drawClockFace(ctx, 820, 110, 30, '#5a3a22'); }
    ctx.fillStyle = fromMount ? '#dfe8f0' : '#8a6a5a'; ctx.fillRect(0, 330, VIEW_W, 120);
    ctx.fillStyle = '#5a5a64'; ctx.fillRect(0, 322, VIEW_W, 10);
    rrect(ctx, 60, 120, 240, 46, 8, '#2b2b33'); outlinedText(ctx, fromMount ? 'SNOWCAP STATION' : 'CLOCKVILLE STATION', 180, 143, 18, '#ffe066');
    // the CLOCKVILLE EXPRESS, hissing steam
    rrect(ctx, 260, 210, 700, 120, 14, '#7a2a2a'); for (let k = 0; k < 5; k++) rrect(ctx, 300 + k * 120, 230, 80, 48, 6, '#ffd27a');
    rrect(ctx, 520, 236, 60, 94, 4, '#3a1a14');                                   // the open door
    ctx.fillStyle = '#2b2b33'; ctx.fillRect(260, 320, 700, 14);
    for (let k = 0; k < 8; k++) { ctx.globalAlpha = 0.45; circle(ctx, 280 - k * 10, 200 - k * 16 + Math.sin(time * 3 + k) * 4, 14 + k * 4, '#ffffff'); ctx.globalAlpha = 1; }
    outlinedText(ctx, 'THE CLOCKVILLE EXPRESS', 640, 200, 16, '#ffe066');
    cutPerson(ctx, 'conductor', 640, 420, 2, Math.PI);
    // the gang walks up... and climbs aboard, one by one
    const list = ['hero', 'dog', 'dana', 'lizard', 'jupiter', 'doc'].filter((w) => w === 'hero' || w === 'dog' || game.progress.party.includes(w));
    const q = i === 0 ? Math.min(1, (time % 3) / 2.5) : 1;
    list.forEach((w, k) => {
        const boarded = i >= 1 && k < Math.floor(((time * 2) % (list.length + 2)));
        if (boarded) return;
        const x = 120 + q * 300 + k * 52 - (i >= 1 ? 0 : 0);
        if (w === 'dog') cutDog(ctx, x, 400, 1.8, time, { facing: 0, moving: true });
        else if (w === 'lizard') cutLizard(ctx, x, 400, 1.6, time, 0);
        else cutPerson(ctx, w, x, 420, 1.8, 0, { moving: true, walkT: time });
    });
    if (i >= 1) outlinedText(ctx, 'ALL ABOARD!', 640, 120, 28, '#ffffff');
}
function drawTrainWindow(ctx, x, y, w, h, time, k) {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#ff8a3a'); g.addColorStop(1, '#ffd9a0'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    for (let layer = 0; layer < 3; layer++) {
        const sp = [40, 120, 400][layer], col = k < 0.5 ? ['#c9d4e8', '#e8eef5', '#ffffff'][layer] : ['#6a7a5a', '#3a5a3a', '#2a4a2a'][layer];
        const base = y + h * (0.45 + layer * 0.18), off = (time * sp) % 300;
        ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y + h);
        for (let i = -1; i < w / 150 + 3; i++) { const hx = x - off + i * 150; ctx.lineTo(hx, base); ctx.lineTo(hx + 75, base - 50 + layer * 12 - (i % 2) * 20); }
        ctx.lineTo(x + w, y + h); ctx.fill();
    }
    for (let i = 0; i < 3; i++) { const px = x + w - ((time * 700 + i * 260) % (w + 100)); ctx.fillStyle = '#3a2418'; ctx.fillRect(px, y, 8, h); }   // poles zipping past
    ctx.restore();
    ctx.strokeStyle = '#3a2418'; ctx.lineWidth = 12; ctx.strokeRect(x, y, w, h);
}
function drawTrainRestCut(ctx, time) {
    const i = Dialog.i;
    ctx.fillStyle = '#5a3a2a'; ctx.fillRect(0, 0, VIEW_W, 450);
    drawTrainWindow(ctx, 180, 40, 600, 230, time, Math.min(1, i / 12));
    const rock = Math.sin(time * 9) * 1.5;
    // two seats facing each other
    rrect(ctx, 60, 250, 260, 200, 20, '#2f5a4a'); rrect(ctx, 640, 250, 260, 200, 20, '#2f5a4a');
    ctx.save(); ctx.translate(0, rock);
    cutPerson(ctx, 'hero', 150, 420, 2.4, 0);
    cutDog(ctx, 175, 375, 1.8, time, { facing: 0 });
    if (i >= 3) outlinedText(ctx, 'z', 205, 330 - ((time * 20) % 20), 14, '#ffffff');
    cutPerson(ctx, 'dana', 820, 420, 2.4, Math.PI);
    if (i >= 8 && i <= 11) cutLizard(ctx, 480, 300, 2.6, time, -Math.PI / 2);        // face squished on the window
    else cutLizard(ctx, 250, 410, 2.2, time, 0);
    ctx.restore();
    if (i >= 9 && i <= 11) { ctx.globalAlpha = 0.85; ellipse(ctx, 440, 90, 50, 22, '#ffffff'); ellipse(ctx, 480, 80, 40, 22, '#ffffff'); ellipse(ctx, 520, 92, 46, 18, '#ffffff'); ctx.globalAlpha = 1; outlinedText(ctx, '(a sandwich cloud)', 480, 130, 12, '#7a5a3a'); }
    if (i >= 15) { ctx.fillStyle = 'rgba(10,10,30,0.45)'; ctx.fillRect(0, 0, VIEW_W, 450); }
}
function drawTrainArriveCut(ctx, time) {
    const toClock = game.trainDest === 'clockville';
    const g = ctx.createLinearGradient(0, 0, 0, 450); g.addColorStop(0, '#ff8a3a'); g.addColorStop(1, toClock ? '#c9a27a' : '#e8eef5'); ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, 450);
    ctx.fillStyle = toClock ? '#8a6a5a' : '#dfe8f0'; ctx.fillRect(0, 330, VIEW_W, 120);
    if (toClock) { for (let k = 0; k < 4; k++) rrect(ctx, 520 + k * 100, 160 - (k % 2) * 30, 80, 170 + (k % 2) * 30, 6, ['#c9a27a', '#b8926a'][k % 2]); drawClockFace(ctx, 760, 120, 36, '#5a3a22'); }
    // the platform sign
    rrect(ctx, 300, 120, 220, 50, 8, '#2b2b33'); outlinedText(ctx, toClock ? 'CLOCKVILLE' : 'SNOWCAP STATION', 410, 145, 20, '#ffe066');
    if (toClock) { drawClockFace(ctx, 410, 220, 30, '#5a3a22'); outlinedText(ctx, '7:42', 410, 268, 14, '#ffffff'); }
    // the train, sighing to a stop
    rrect(ctx, -40, 250, 520, 120, 14, '#7a2a2a'); for (let k = 0; k < 4; k++) rrect(ctx, k * 120, 270, 80, 50, 6, '#ffd27a');
    ctx.fillStyle = '#2b2b33'; ctx.fillRect(-40, 360, 520, 14);
    for (let k = 0; k < 8; k++) { ctx.globalAlpha = 0.5; circle(ctx, 470 + k * 14, 330 - k * 10 + Math.sin(time * 3 + k) * 4, 16 + k * 3, '#ffffff'); ctx.globalAlpha = 1; }
    cutPerson(ctx, 'conductor', 560, 440, 2.2, Math.PI);
}
