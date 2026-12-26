// ============================================================
//  BLVD.JS - PUBLIC SAFETY BOULEVARD (a street in Cinder City)
//
//  Walk east out of Cinder City and you're on it. POLICE HQ on
//  one side (red and blue lights on the roof), CINDER CITY JAIL
//  right across the street (fence, guard tower, bars).
//
//    #  city buildings    .  road     ,  sidewalk
//    H  POLICE HQ (D = its front doors)
//    J  CINDER CITY JAIL  F  the fence  g  the front gate (LOCKED)
//    _  the jail yard     T  the guard tower
//    G  a sewer grate in the alley (down to the sewers, and up into the jail: sewer.js)
//    c  a parked police cruiser    l  a street lamp
//    Q  back to the Cinder City streets      P  where you start
//    n  Hot Dog Hank (after they take Sparky away)
// ============================================================

const BLVD_1 = [
    '####################################',
    '#########HHHHHHHHHHHHHHHH###########',
    '#########HHHHHHHHHHHHHHHH###########',
    '#########HHHHHHHHHHHHHHHH###########',
    '#########HHHHHHHHHHHHHHHH###########',
    '#########HHHHHHHHHHHHHHHH###########',
    '#########HHHHHHHHHHHHHHHH###########',
    '#,,,l,,,,,,,,,,,DD,,,,,,,,,,l,,,,,,#',
    '##.........c.........c.............#',
    'Q.P................................#',
    'Q..................................#',
    '##.............................c...#',
    '#,,,l,,,,,,,,n,,,,,,,,,,,,,,,,,l,,,#',
    '#######FFFFFFFFFggFFFFFFFFF,,#######',
    '#######F________________T_F,,#######',
    '#######F__JJJJJJJJJJJJJJ__F,,#######',
    '#######F__JJJJJJJJJJJJJJ__FG,#######',
    '#######F__JJJJJJJJJJJJJJ__F,,#######',
    '#######F__JJJJJJJJJJJJJJ__F,,#######',
    '#######F__JJJJJJJJJJJJJJ__F,,#######',
    '#######FFFFFFFFFFFFFFFFFFFF,,#######',
    '####################################',
];

Object.assign(STORY, {
    blvdArrive: [
        ['narrator', 'PUBLIC SAFETY BOULEVARD. Police HQ on one side. Cinder City Jail right across the street.'],
        ['hero', 'So THAT\'s where Dana works. And that\'s the jail. Right across the street.'],
        ['dog', '*sniffs the jail fence, then backs away slowly*'],
    ],
    blvdHqLocked: [
        ['narrator', 'The doors to Police HQ are shut tight. Purple light flickers behind the glass.'],
        ['hero', 'We\'re not getting in there until the streets are clear of Shades.'],
    ],
    blvdGateBefore: [
        ['narrator', 'CINDER CITY JAIL. The gate is locked. A guard in the tower yawns.'],
        ['hero', 'Let\'s hope we never have to go in THERE.'],
    ],
    blvdGateLocked: [
        ['narrator', 'The front gate is locked tight, and the guard in the tower is wide awake now.'],
        ['hero', 'Not the front. There has to be another way in.'],
    ],
    blvdGateAfter: [
        ['narrator', 'The front gate of Cinder City Jail. There\'s a {dog}-shaped hole in the back wall now.'],
        ['dog', 'Woof. (Never again.)'],
    ],
    blvdGrate: [
        ['narrator', 'A rusty sewer grate. It smells TERRIBLE down there.'],
    ],
    blvdHank: [
        ['hotdog', 'Psst. Kid. Over here. Act natural. I\'m just selling hot dogs.'],
        ['hotdog', 'Don\'t even TRY the front gate. Guards everywhere.'],
        ['hotdog', 'But that sewer grate in the alley, next to the fence? Goes right under the jail.'],
        ['hotdog', 'I never told you that. I\'m a hot dog man. I know NOTHING.'],
        ['hero', 'Thanks, Hank.'],
        ['hotdog', 'Bring that good boy back. He still owes me a polite thank-you for that hot dog.'],
    ],
    blvdHankAgain: [
        ['hotdog', 'The grate. In the alley. By the fence. ...I said nothing.'],
    ],
});

const BLVD_THEME = {
    tileChars: '#.,HJF_gGTDQcl',
    solid: '#HJFgTcl',
    floor: '.',
    groundChars: '.,',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === 'H' || t === 'J') { ctx.fillStyle = t === 'H' ? '#4a5870' : '#5a5248'; ctx.fillRect(px, py, TILE, TILE); return; }     // (the buildings are drawn whole, in drawGround)
        if (t === '#') { this.drawCityBlock(ctx, L, tx, ty, px, py, v); return; }
        // ---- the ground ----
        if (t === ',' || t === 'l' || t === 'D' || t === 'G') {
            ctx.fillStyle = ['#7a736b', '#767067', '#7e776f'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = 'rgba(0,0,0,0.16)'; ctx.fillRect(px, py, TILE, 2); ctx.fillRect(px, py, 2, TILE);
            ctx.fillRect(px + 24, py, 1, TILE); ctx.fillRect(px, py + 24, TILE, 1);
        } else if (t === '_' || t === 'T') {
            ctx.fillStyle = ['#5a5248', '#564e44', '#5e564c'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        } else {
            ctx.fillStyle = ['#3a3635', '#373332', '#3d3938'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
            if (ty === 9 && tx % 3 === 0) { ctx.fillStyle = 'rgba(240,240,240,0.55)'; ctx.fillRect(px + 6, py + 44, 30, 5); }     // white dashes down the middle
        }
        if (L.tile(tx, ty - 1) === '#' || L.tile(tx, ty - 1) === 'H') { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px, py, TILE, 12); }
        if (t === 'F' || t === 'g') this.drawFence(ctx, L, tx, ty, px, py, t === 'g');
        if (t === 'c') this.drawCruiser(ctx, px, py, time, v);
        if (t === 'l') this.drawLamp(ctx, px, py, time);
        if (t === 'G') this.drawGrate(ctx, px, py, time);
        if (t === 'T') this.drawTower(ctx, px, py, time);
        if (t === 'Q' && L.tile(tx, ty - 1) !== 'Q') outlinedText(ctx, '◀ CINDER CITY', px + 52, py + 40, 12, '#ffe9b0');
    },
    drawCityBlock(ctx, L, tx, ty, px, py, v) {
        ctx.fillStyle = ['#2e2626', '#2a2323', '#322828'][(tx >> 2) % 3]; ctx.fillRect(px, py, TILE, TILE);
        if (v % 3 === 0) { ctx.fillStyle = v % 2 ? 'rgba(255,190,90,0.35)' : 'rgba(20,16,16,0.8)'; ctx.fillRect(px + 12, py + 12, 14, 16); }
        if (L.tile(tx, ty + 1) !== '#' && L.tile(tx, ty + 1) !== 'H' && ty < L.h - 1) { ctx.fillStyle = '#4a3e3a'; ctx.fillRect(px, py + TILE - 10, TILE, 10); }
    },
    // POLICE HQ: blue-gray concrete, a big badge, glass doors... and the LIGHT BAR on the roof
    drawHQ(ctx, px, py, time) {
        const w = 16 * TILE, h = 6 * TILE;
        rrect(ctx, px, py + 30, w, h - 30, 4, '#5a6a82');
        ctx.fillStyle = '#4a5870'; ctx.fillRect(px, py + h - 70, w, 70);                       // the darker ground floor
        ctx.fillStyle = '#3a465a'; ctx.fillRect(px - 6, py + 24, w + 12, 14);                   // the roof edge
        // windows (two rows)
        for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) {
            const wx = px + 28 + i * 62, wy = py + 60 + r * 58;
            if (i === 5 || i === 6) continue;              // (the badge goes here)
            rrect(ctx, wx, wy, 40, 34, 3, '#2a3446');
            ctx.fillStyle = `rgba(150,200,255,${0.25 + ((i + r) % 3) * 0.08})`; ctx.fillRect(wx + 4, wy + 4, 32, 26);
            ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(wx + 6, wy + 6, 6, 18);
        }
        // the big gold BADGE
        const bx = px + w / 2, by = py + 100;
        ctx.fillStyle = '#ffd23f';
        ctx.beginPath(); for (let i = 0; i < 14; i++) { const a = -Math.PI / 2 + i * Math.PI / 7, r = i % 2 ? 30 : 42; ctx.lineTo(bx + Math.cos(a) * r, by + Math.sin(a) * r); } ctx.closePath(); ctx.fill();
        circle(ctx, bx, by, 22, '#e0a820'); circle(ctx, bx, by, 16, '#2a3a6a');
        outlinedText(ctx, '★', bx, by + 1, 18, '#ffd23f');
        // the sign
        rrect(ctx, px + w / 2 - 130, py + h - 104, 260, 34, 6, '#1d2a4a');
        outlinedText(ctx, 'POLICE HQ', px + w / 2, py + h - 87, 22, '#ffffff');
        // glass front doors (right above the D tiles)
        const dx = px + 7 * TILE + 4, dw = 2 * TILE - 8;
        rrect(ctx, dx - 6, py + h - 66, dw + 12, 66, 4, '#2a3446');
        ctx.fillStyle = 'rgba(160,210,255,0.55)'; ctx.fillRect(dx, py + h - 60, dw / 2 - 2, 60); ctx.fillRect(dx + dw / 2 + 2, py + h - 60, dw / 2 - 2, 60);
        ctx.fillStyle = '#c8d0dc'; ctx.fillRect(dx + dw / 2 - 8, py + h - 32, 4, 12); ctx.fillRect(dx + dw / 2 + 4, py + h - 32, 4, 12);
        // little flags by the doors
        for (const fx of [dx - 40, dx + dw + 34]) {
            ctx.fillStyle = '#9aa0aa'; ctx.fillRect(fx, py + h - 110, 3, 110);
            ctx.fillStyle = '#2a4a9a'; ctx.fillRect(fx + 3, py + h - 108 + Math.sin(time * 4 + fx) * 2, 22, 14);
        }
        // THE LIGHT BAR: red, blue, red, blue... (it never stops)
        const on = Math.floor(time * 4) % 2;
        const lx = px + w / 2 - 70, ly = py + 6;
        rrect(ctx, lx - 6, ly + 8, 152, 14, 4, '#20242c');
        rrect(ctx, lx, ly, 68, 18, 6, on ? '#ff3a3a' : '#5a1a1a');
        rrect(ctx, lx + 72, ly, 68, 18, 6, on ? '#1a2a5a' : '#3a8aff');
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const glow = (x, color) => { const g = ctx.createRadialGradient(x, ly + 9, 0, x, ly + 9, 120); g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x - 120, ly - 110, 240, 230); };
        glow(on ? lx + 34 : lx + 106, on ? 'rgba(255,60,60,0.55)' : 'rgba(60,140,255,0.55)');
        ctx.restore();
        // (before you beat HQ: something purple is going on in there...)
        if (!game.progress.done.hq) { ctx.fillStyle = `rgba(160,80,255,${0.12 + Math.sin(time * 3) * 0.06})`; ctx.fillRect(px + 20, py + 50, w - 40, 120); }
    },
    // CINDER CITY JAIL: gray stone, tiny barred windows, a heavy sign
    drawJail(ctx, px, py, time) {
        const w = 14 * TILE, h = 5 * TILE;
        ctx.fillStyle = '#6a6a6e'; ctx.fillRect(px, py - 20, w, h + 20);
        ctx.fillStyle = '#4a4a50'; ctx.fillRect(px - 6, py - 26, w + 12, 12);
        ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 1;          // the big stone blocks
        for (let r = 0; r < 9; r++) { const y = py - 14 + r * 28; ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px + w, y); ctx.stroke(); for (let i = 0; i < 14; i++) { const x = px + i * 48 + (r % 2) * 24; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 28); ctx.stroke(); } }
        for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) {         // barred windows
            const wx = px + 30 + i * 72, wy = py + 10 + r * 80;
            ctx.fillStyle = '#1a1a20'; ctx.fillRect(wx, wy, 30, 36);
            ctx.fillStyle = '#9aa0aa'; for (let b = 0; b < 4; b++) ctx.fillRect(wx + 3 + b * 8, wy, 3, 36);
        }
        rrect(ctx, px + w / 2 - 150, py + h - 66, 300, 34, 4, '#2a2a2e');
        outlinedText(ctx, 'CINDER CITY JAIL', px + w / 2, py + h - 49, 20, '#ffd0a8');
        ctx.fillStyle = '#3a3a40'; ctx.fillRect(px + w / 2 - 30, py - 20, 60, 30);      // the big steel door (it faces the yard)
        ctx.fillStyle = '#8a8a90'; for (let b = 0; b < 5; b++) ctx.fillRect(px + w / 2 - 26 + b * 12, py - 18, 3, 26);
        if (game.progress.done.jail) {      // a dog-sized hole in the side wall. (Never again.)
            ellipse(ctx, px + w - 40, py + h - 30, 26, 22, '#1a1414');
            for (let i = 0; i < 6; i++) circle(ctx, px + w - 40 + Math.cos(i) * 30, py + h - 30 + Math.sin(i) * 24, 5, '#5a5a5e');
        }
    },
    drawFence(ctx, L, tx, ty, px, py, gate) {
        const horiz = L.tile(tx - 1, ty) === 'F' || L.tile(tx + 1, ty) === 'F' || L.tile(tx - 1, ty) === 'g' || L.tile(tx + 1, ty) === 'g';
        ctx.strokeStyle = gate ? '#8a8a90' : 'rgba(190,195,205,0.8)'; ctx.lineWidth = 1.2;
        if (horiz && (L.tile(tx, ty - 1) !== 'F' || ty === 13)) {
            const y0 = py + 4, y1 = py + 40;
            ctx.fillStyle = 'rgba(40,40,46,0.25)'; ctx.fillRect(px, y0, TILE, y1 - y0);
            for (let i = -36; i < TILE; i += 8) { ctx.beginPath(); ctx.moveTo(px + Math.max(0, i), y0 + Math.max(0, -i)); ctx.lineTo(px + Math.min(TILE, i + 36), y0 + Math.min(36, TILE - i)); ctx.stroke(); }
            ctx.fillStyle = '#7a7a80'; ctx.fillRect(px, y0, TILE, 3); ctx.fillRect(px, y1, TILE, 3); ctx.fillRect(px, y0, 3, y1 - y0);
            ctx.strokeStyle = '#b0b4bc'; ctx.lineWidth = 1.5;       // a curly wire on top
            ctx.beginPath(); for (let i = 0; i <= 6; i++) ctx.arc(px + 4 + i * 8, y0 - 2, 4, Math.PI, 0); ctx.stroke();
            if (gate) { ctx.fillStyle = '#5a5a60'; ctx.fillRect(px, y0, TILE, y1 - y0); ctx.fillStyle = '#9aa0aa'; for (let b = 0; b < 5; b++) ctx.fillRect(px + 4 + b * 9, y0, 3, y1 - y0); if (L.tile(tx + 1, ty) !== 'g') { rrect(ctx, px - 24, py + 14, 48, 16, 3, '#c0392b'); outlinedText(ctx, 'NO ENTRY', px, py + 22, 9, '#fff'); } }
        } else {
            ctx.fillStyle = '#7a7a80'; ctx.fillRect(px + 22, py, 4, TILE);
            for (let i = 0; i < TILE; i += 10) { ctx.beginPath(); ctx.moveTo(px + 16, py + i); ctx.lineTo(px + 32, py + i + 10); ctx.stroke(); }
        }
    },
    drawCruiser(ctx, px, py, time, v) {
        const x = px - 10, y = py + 6, w = 68, h = 34;
        rrect(ctx, x, y, w, h, 8, '#f2f2f2');
        ctx.fillStyle = '#1d2a4a'; ctx.fillRect(x, y + 12, w, 10);                    // the stripe
        rrect(ctx, x + 16, y + 3, 36, 10, 3, '#3a5a8a');                              // windshield
        outlinedText(ctx, 'POLICE', x + w / 2, y + 17, 8, '#ffffff');
        const on = Math.floor(time * 3 + v) % 2;
        ctx.fillStyle = on ? '#ff3a3a' : '#3a8aff'; ctx.fillRect(x + 26, y - 4, 8, 5);
        ctx.fillStyle = on ? '#3a8aff' : '#ff3a3a'; ctx.fillRect(x + 34, y - 4, 8, 5);
        for (const wx of [x + 10, x + w - 14]) { circle(ctx, wx, y + h, 6, '#111'); circle(ctx, wx, y + h, 2.5, '#888'); }
    },
    drawLamp(ctx, px, py, time) {
        ctx.fillStyle = '#4a4a50'; ctx.fillRect(px + 22, py - 40, 4, 76);
        ctx.fillRect(px + 22, py - 40, 16, 3);
        circle(ctx, px + 38, py - 36, 5, '#ffe9a0');
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const g = ctx.createRadialGradient(px + 38, py - 30, 0, px + 38, py - 30, 70); g.addColorStop(0, 'rgba(255,220,140,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.fillRect(px - 32, py - 100, 140, 160); ctx.restore();
    },
    drawGrate(ctx, px, py, time) {
        rrect(ctx, px + 6, py + 8, 36, 32, 4, '#2a2a2e');
        ctx.fillStyle = '#5a5a60'; for (let i = 0; i < 5; i++) ctx.fillRect(px + 9 + i * 7, py + 10, 3, 28);
        const s = (time * 0.6) % 1;      // a little stinky steam
        circle(ctx, px + 24 + Math.sin(time * 2) * 4, py + 16 - s * 26, 4 + s * 4, `rgba(170,200,140,${0.35 * (1 - s)})`);
    },
    drawTower(ctx, px, py, time) {
        ctx.fillStyle = '#5a5a60'; ctx.fillRect(px + 10, py - 70, 28, 110);
        rrect(ctx, px - 4, py - 96, 56, 30, 4, '#4a4a50');
        ctx.fillStyle = '#2a2a30'; ctx.fillRect(px + 4, py - 90, 40, 14);
        // the searchlight sweeps back and forth across the yard
        const a = Math.PI / 2 + Math.sin(time * 0.8) * 1.1;
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(255,250,200,0.14)';
        ctx.beginPath(); ctx.moveTo(px + 24, py - 82); ctx.lineTo(px + 24 + Math.cos(a - 0.18) * 260, py - 82 + Math.sin(a - 0.18) * 260); ctx.lineTo(px + 24 + Math.cos(a + 0.18) * 260, py - 82 + Math.sin(a + 0.18) * 260); ctx.closePath(); ctx.fill();
        ctx.restore();
        circle(ctx, px + 24, py - 82, 5, '#fff6c8');
    },
};

const BLVD_AREA = {
    node: 'city', look: 'city',
    music: 'wander',
    setup(game) {
        const L = game.level = new Level(BLVD_1, BLVD_THEME);
        const pr = game.progress;
        const B = game.blvd = { doors: tilesCenter(findTiles(L, 'D')), gate: tilesCenter(findTiles(L, 'g')), grate: tilesCenter(findTiles(L, 'G')), west: tilesCenter(findTiles(L, 'Q')) };
        for (const m of L.monsterSpawns) {
            if (m.kind === 'n' && pr.sparkyJailed && !pr.done.jail) { const h = new NPC(m.x, m.y, 'hotdog'); game.npcs.push(B.hank = h); }
        }
        const at = { hq: { x: B.doors.x, y: B.doors.y + TILE * 1.3 }, jail: { x: B.grate.x - TILE, y: B.grate.y }, west: { x: B.west.x + TILE * 1.5, y: B.west.y } }[game.entry];
        if (at) L.playerStart = at;
        game.campCheckpoint = L.playerStart;
    },
    onEnter(game) {
        const pr = game.progress;
        // the morning after Police HQ... the whole city blames Sparky
        if (pr.done.hq && !pr.seen.arrest) {
            pr.seen.arrest = true;
            game.save();
            Dialog.start(STORY.sparkyArrested, () => {
                pr.sparkyJailed = true;
                if (game.dog) { poof(game.dog.x, game.dog.y, 0.6); game.dog.away = true; }
                const spot = game.level.monsterSpawns.find((m) => m.kind === 'n');
                if (spot && !game.blvd.hank) game.npcs.push(game.blvd.hank = new NPC(spot.x, spot.y, 'hotdog'));
                game.save();
                game.showBanner('CINDER CITY JAIL', `They took ${SETTINGS.dogName} across the street...`, 3.5);
            });
            return;
        }
        if (!pr.seen.blvdArrive) { pr.seen.blvdArrive = true; Dialog.start(STORY.blvdArrive, () => game.showBanner('PUBLIC SAFETY BLVD', 'Police HQ + Cinder City Jail', 3)); return; }
        game.showBanner('PUBLIC SAFETY BLVD', this.goal(game), 2.5);
    },
    retry(game) { game.enterArea('blvd', game.entry || 'west'); return true; },
    update(game, dt) {
        const pr = game.progress, p = game.player, L = game.level, B = game.blvd;
        if (L.tileAt(p.x, p.y) === 'Q') { game.save(); Sound.play('gate'); game.enterArea('city', 'blvd'); return; }
        if (game.cinematic || Dialog.active || Choice.active) return;
        game.prompt = null;
        const near = (s, r) => s && dist(s, p) < r;
        if (B.hank && near(B.hank, 64)) {
            game.prompt = { x: B.hank.x, y: B.hank.y - 52, text: 'ENTER = talk' };
            if (Input.hit('enter')) { const first = !pr.seen.blvdHank; pr.seen.blvdHank = true; Dialog.start(STORY[first ? 'blvdHank' : 'blvdHankAgain']); }
            return;
        }
        if (near({ x: B.doors.x, y: B.doors.y + 10 }, 60)) {
            const open = pr.done.city || SETTINGS.unlockEverything;
            game.prompt = { x: B.doors.x, y: B.doors.y - 40, text: open ? 'ENTER = go into POLICE HQ' + (pr.done.hq ? ' (done!)' : '') : 'Police HQ: locked' };
            if (Input.hit('enter')) {
                if (!open) Dialog.start(STORY.blvdHqLocked);
                else if (pr.sparkyJailed && !pr.done.jail) Dialog.start([['hero', 'Not HQ. {dog} is in the JAIL. Across the street!']]);
                else { game.save(); Sound.play('gate'); game.enterArea('hq'); }
            }
            return;
        }
        if (near({ x: B.gate.x, y: B.gate.y - 10 }, 70)) {
            game.prompt = { x: B.gate.x, y: B.gate.y - 40, text: 'ENTER = the jail gate' };
            if (Input.hit('enter')) Dialog.start(STORY[pr.done.jail ? 'blvdGateAfter' : pr.sparkyJailed ? 'blvdGateLocked' : 'blvdGateBefore']);
            return;
        }
        if (near(B.grate, 56)) {
            const canGo = (pr.done.hq && pr.seen.arrest) || SETTINGS.unlockEverything;
            game.prompt = { x: B.grate.x, y: B.grate.y - 40, text: canGo ? 'ENTER = climb down into the SEWERS (the jail is on the other side)' + (pr.done.jail ? ' (done!)' : '') : 'ENTER = look at the grate' };
            if (Input.hit('enter')) {
                if (!canGo) Dialog.start(STORY.blvdGrate);
                else { game.save(); Sound.play('gate'); game.enterArea('sewer'); }
            }
        }
    },
    goal(game) {
        const pr = game.progress;
        if (!pr.done.hq) return 'POLICE HQ: something is wrong in there...';
        if (pr.sparkyJailed && !pr.done.jail) return `Get ${SETTINGS.dogName} out of CINDER CITY JAIL!`;
        return 'Public Safety Boulevard';
    },
    drawHud(ctx, game) {
        const pr = game.progress, B = game.blvd;
        if (Dialog.active) return;
        if (!pr.done.hq) drawPointer(ctx, game, B.doors, 'Police HQ', '#9fc0ff');
        else if (pr.sparkyJailed && !pr.done.jail) drawPointer(ctx, game, pr.seen.blvdHank ? B.grate : B.hank || B.grate, pr.seen.blvdHank ? 'the grate' : 'Hank', '#ffd0a8');
    },
    // the two big buildings, drawn whole (so they show up even when their corner is off screen)
    drawGround(ctx, game) {
        const L = game.level;
        if (!this.spots || this.spots.L !== L) this.spots = { L, H: findTiles(L, 'H'), J: findTiles(L, 'J') };
        const corner = (list) => list.reduce((a, b) => (b.tx + b.ty < a.tx + a.ty ? b : a));
        const h = corner(this.spots.H), j = corner(this.spots.J);
        BLVD_THEME.drawHQ(ctx, h.tx * TILE, h.ty * TILE, game.time);
        BLVD_THEME.drawJail(ctx, j.tx * TILE, j.ty * TILE, game.time);
    },
    drawOverlay(ctx, game) { game.drawVignette(); },
};
AREAS.blvd = BLVD_AREA;
