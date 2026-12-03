// ============================================================
//  CLOCKVILLE.JS - the old town full of clocks
//
//  Every clock in Clockville stopped at the very same second:
//  the second the sky caught fire. 7:42. All of them.
//  Old Mr. Clockrete SAW what happened... and nobody believes him.
//
//    #  houses          .  cobblestone street    ,  the plaza
//    w  canal           =  bridge                g  flower bed
//    o  fountain        l  lamp post             T  THE CLOCK TOWER
//    f  burning rubble (OUCH)   v  gas pipe (FWOOSH)
//    W  a WANTED poster (ENTER to tear it down)
//    E  Mr. Clockrete's clock shop    S  Flint's shop
//    B  the bunker hatch    K  an ANCIENT CARVING
//    Q  the road back to Mt. Mushroom
//    z  where the SHADOW WALLS pop up during the boss fight
//
//  Creatures: b robber   k scorch crow   a cinder rat   G Warden goon
//  People:    1 Baker Brigitte  2 Mayor Tock  3 Otto  4 Mrs. Natter
//             5 people waiting for the bunker   6 Lukas (bunker guard)
// ============================================================

const CLOCK_1 = [
    '##########################################################',
    '##########################################################',
    '##############################TTTTT#######################',
    '################ww############TTTTT#######################',
    '##..............ww############TTTTT#######################',
    '##......$.......ww############TTTTT##############A##W#####',
    '######...#######ww####,,,,,,,,,,,,,,,,,,,,,,####........##',
    '####W#...#######ww####,,,,,,,,,,,,,,,,,,,,,,####......$.##',
    '##..............ww####,,l,,,,,,,,,,,,,,,,l,,####........##',
    '##........f.b...ww####,,,,,,,,,,,,,,,,,,,,,,####...#######',
    '##..............ww####,,,,gg,,,,,,,,,,gg,,,,####..k#######',
    '######...#######ww####,,,,gg,,,,,,,,,,gg,,,,####...#######',
    '######..........==...z,,,,,,,,,,!,,,,,,,,,,,z......#######',
    '######.v........==...z,,,,,2,,,,,,,,,,,,,,,,z......#######',
    '######..........==...z,,,,,,,,,,oo,,,,,,,,,,z......#######',
    '######...#######ww####,,,,,,,,,,oo,,,,,,,,,,####...#######',
    '######...#######ww####,,,,,,,,,,,,,,,,,,,,,,####...#######',
    '######...###W###ww####,,,,gg,,,,,,,,,,gg,,,,####v..#######',
    '##..............ww####,,,,gg,,,,,,,,,,gg,,,,####...#######',
    '##.f.....1......ww####,,l,,,,,,,,,,,3,,,,l,,####...#######',
    '##..............ww####,,,,,,,,,,,,,,,,,,,,,,####...##E####',
    '######...#######ww####,,,,,,,,,,,,,,,,,,,,,,#...........##',
    '######..b#######ww#############zzz###########.4........h##',
    '######...#######ww#############...##############...#######',
    '######...#######ww#############...##############...#######',
    '######...#######ww#############...##############..f#######',
    '######...#######ww#############...##############...#######',
    '######...S#W####ww##########W##...######W#####W#...#######',
    '#Q..............==......................................##',
    '#Q.P............==.......G..............................##',
    '#Q..............==..................f...............6...##',
    '#...............ww.....................................###',
    '#..k.........f..ww......K.....a.....,,,,,.######.......###',
    '#.v..######.....ww..#######.........55,55.######....G..###',
    '#....######.....ww..#######.........,,,,,.######.......###',
    '#....######....$ww.k#######.######...#B#..######.......###',
    '#....######.....ww..#######.######v.........b..........###',
    '#.h.............ww....f....$######..............$...f..###',
    '#.............a.ww..........######.....................###',
    '################ww########################################',
    '##########################################################',
    '##########################################################'
];

// Mr. Clockrete's clock shop (inside)
//    #  wall (covered in clocks)   .  floor   r  rug
//    d  workbench   c  grandfather clock   X  the door out
//    M  Mr. Clockrete   J  Jupiter
const CLOCKSHOP_1 = [
    '####################',
    '#c...c....c....c...#',
    '#..................#',
    '#..dddd......M.....#',
    '#.........J........#',
    '#....rrrrrrrrr.....#',
    '#....rrrrrrrrr...c.#',
    '#c.................#',
    '#........P.........#',
    '#########XX#########',
];

const CLOCK_PEOPLE = { 1: 'brigitte', 2: 'tock', 3: 'otto', 4: 'natter', 5: 'liner', 6: 'lukas' };
const STOPPED_H = 7, STOPPED_M = 42;       // 7:42. The second the sky caught fire.

// a little clock face. Every clock in town shows the SAME time.
function drawClockFace(ctx, x, y, r, rim = '#5a3a22', ticking = false, time = 0) {
    circle(ctx, x, y, r + 2, rim);
    circle(ctx, x, y, r, '#f6efdc');
    ctx.strokeStyle = '#2b1d12'; ctx.lineCap = 'round';
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.lineWidth = r > 20 ? 2 : 1;
        ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78); ctx.lineTo(x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9); ctx.stroke();
    }
    const m = ticking ? time * 6 : STOPPED_M, h = ticking ? time * 0.5 : STOPPED_H + STOPPED_M / 60;
    const ma = (m / 60) * Math.PI * 2 - Math.PI / 2, ha = (h / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.lineWidth = Math.max(1.5, r * 0.12);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ha) * r * 0.5, y + Math.sin(ha) * r * 0.5); ctx.stroke();
    ctx.lineWidth = Math.max(1, r * 0.07);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ma) * r * 0.78, y + Math.sin(ma) * r * 0.78); ctx.stroke();
    circle(ctx, x, y, Math.max(1.5, r * 0.08), '#2b1d12');
}

const CLOCK_HOUSES = [
    { wall: '#efe2c4', beam: '#5a3a22', roof: '#b0472e' }, { wall: '#e8d0b0', beam: '#4a2e1a', roof: '#8a3a2a' },
    { wall: '#f2e8d8', beam: '#6a4a2a', roof: '#a0522d' }, { wall: '#dcc9a8', beam: '#3a2414', roof: '#7a3a3a' },
];

const CLOCK_THEME = {
    tileChars: '#.,w=fvTolgWRSBKEzZQA',
    solid: '#wTolWRBKZA',
    floor: '.',
    groundChars: '.,',
    prepare(L) { L.region = L.tiles.map((r) => r.map(() => 0)); },     // (so the city fire code works here too)

    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#' || t === 'W' || t === 'R' || t === 'E' || t === 'A') {
            this.drawHouse(ctx, L, tx, ty, px, py, time, v);
            if (t === 'W' || t === 'R') WIDE_THEME.drawPoster(ctx, px, py, t === 'R', v);
            if (t === 'E') this.drawClockShopDoor(ctx, px, py, time);
            return;
        }
        if (t === 'T') return;                 // (the tower is drawn in drawOver, after all the tiles)
        if (t === 'S') { CITY_THEME.drawShopDoor(ctx, L, tx, ty, px, py, time); return; }
        if (t === 'w' || t === '=') { WIDE_THEME.drawWater(ctx, px, py, time, tx, ty); if (t === '=') this.drawBridge(ctx, L, tx, ty, px, py); return; }

        // ---- the ground ----
        if (t === ',' || t === 'o' || t === 'l' || t === 'g' || t === 'z' || t === 'Z') {
            ctx.fillStyle = (tx + ty) % 2 ? '#a89a88' : '#b3a593'; ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = 'rgba(0,0,0,0.1)'; ctx.fillRect(px, py, TILE, 2); ctx.fillRect(px, py, 2, TILE);
        } else {
            ctx.fillStyle = ['#6f6660', '#6a625c', '#746b64'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = 'rgba(0,0,0,0.18)';            // cobblestones
            for (let i = 0; i < 3; i++) { ctx.fillRect(px, py + i * 16, TILE, 2); ctx.fillRect(px + ((i % 2) ? 8 : 24), py + i * 16, 2, 16); ctx.fillRect(px + ((i % 2) ? 32 : 0), py + i * 16, 2, 16); }
        }
        if ('#WRE'.includes(L.tile(tx, ty - 1))) { ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(px, py, TILE, 10); }

        if (t === 'f') CITY_THEME.drawRubble(ctx, px, py, time, v);
        if (t === 'v') CITY_THEME.drawVent(ctx, px, py);
        if (t === 'g') this.drawFlowers(ctx, px, py, v);
        if (t === 'l') this.drawLamp(ctx, px, py, time);
        if (t === 'B') this.drawBunker(ctx, px, py, time);
        if (t === 'K') this.drawStone(ctx, px, py, time);
        if (t === 'Q' && L.tile(tx, ty - 1) !== 'Q' && L.tile(tx, ty + 1) === 'Q') this.drawRoadSign(ctx, px, py, time);
        if (t === 'Z') this.drawShadowWall(ctx, px, py, time, v);
    },

    drawHouse(ctx, L, tx, ty, px, py, time, v) {
        const below = L.tile(tx, ty + 1);
        const pal = CLOCK_HOUSES[tileHash(Math.floor(tx / 4), Math.floor(ty / 5)) % CLOCK_HOUSES.length];
        if ('#WRE'.includes(below) || ty >= L.h - 1) {
            // a clay-tile roof
            ctx.fillStyle = pal.roof; ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = 'rgba(0,0,0,0.18)';
            for (let i = 0; i < 4; i++) ctx.fillRect(px + ((i % 2) ? 0 : 12), py + i * 12 + 9, TILE, 3);
            if (v % 23 === 0) {      // smoldering
                ctx.globalCompositeOperation = 'lighter';
                circle(ctx, px + 24, py + 24, 18, `rgba(255,110,30,${0.18 + Math.sin(time * 5 + v) * 0.08})`);
                ctx.globalCompositeOperation = 'source-over';
            }
            return;
        }
        // the front of a half-timbered house
        ctx.fillStyle = pal.roof; ctx.fillRect(px, py, TILE, 12);
        ctx.fillStyle = pal.wall; ctx.fillRect(px, py + 12, TILE, TILE - 12);
        ctx.fillStyle = pal.beam;
        ctx.fillRect(px, py + 12, TILE, 3); ctx.fillRect(px, py + TILE - 4, TILE, 4);
        ctx.fillRect(px, py + 12, 3, TILE - 12);
        if (v % 3 === 0) { ctx.save(); ctx.strokeStyle = pal.beam; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px + 3, py + 14); ctx.lineTo(px + 22, py + TILE - 4); ctx.stroke(); ctx.restore(); }
        if (v % 4 === 1) drawClockFace(ctx, px + 24, py + 28, 9);            // a clock on the wall. Stopped.
        else if (v % 3 !== 0) {
            rrect(ctx, px + 14, py + 18, 20, 18, 2, '#3a4a5a');
            ctx.fillStyle = `rgba(255,200,110,${0.25 + (v % 2) * 0.3})`; ctx.fillRect(px + 16, py + 20, 16, 14);
            ctx.fillStyle = pal.beam; ctx.fillRect(px + 23, py + 18, 2, 18);
            ctx.fillStyle = '#6a3a1a'; ctx.fillRect(px + 12, py + 36, 24, 4);         // flower box
            for (let i = 0; i < 4; i++) circle(ctx, px + 15 + i * 6, py + 35, 2.5, ['#ff6fd8', '#ffd23f', '#ff4d3a', '#ffffff'][(v + i) % 4]);
        }
    },

    drawBridge(ctx, L, tx, ty, px, py) {
        ctx.fillStyle = '#8a7e70'; ctx.fillRect(px, py + 2, TILE, TILE - 4);
        ctx.fillStyle = 'rgba(0,0,0,0.15)'; for (let i = 0; i < 4; i++) ctx.fillRect(px + i * 12, py + 2, 2, TILE - 4);
        if (L.tile(tx, ty - 1) !== '=') { ctx.fillStyle = '#5a5048'; ctx.fillRect(px, py, TILE, 6); }
        if (L.tile(tx, ty + 1) !== '=') { ctx.fillStyle = '#5a5048'; ctx.fillRect(px, py + TILE - 6, TILE, 6); }
    },

    // big things that cover more than one tile go on AFTER all the tiles (so no tile cuts them off)
    drawOver(ctx, L, t, tx, ty, px, py, time) {
        if (t === 'T' && L.tile(tx - 1, ty) !== 'T' && L.tile(tx, ty - 1) !== 'T') this.drawTower(ctx, px, py, time);
        if (t === 'o' && L.tile(tx - 1, ty) !== 'o' && L.tile(tx, ty - 1) !== 'o') this.drawFountain(ctx, px, py, time);
        if (t === 'A') this.drawStadium(ctx, px, py, time, game.progress.done.clockville);
    },
    // ---- THE COGS STADIUM (back corner of town): the big wall, the flags, the gate ----
    drawStadium(ctx, px, py, time, open) {
        const x0 = px - TILE * 2, x1 = px + TILE * 3, top = py - TILE * 3 - 10, bot = py + TILE;
        // the curved outer wall
        ctx.fillStyle = '#b8926a'; ctx.beginPath(); ctx.moveTo(x0, bot); ctx.lineTo(x0, top + 30); ctx.quadraticCurveTo((x0 + x1) / 2, top - 20, x1, top + 30); ctx.lineTo(x1, bot); ctx.fill();
        ctx.fillStyle = '#9a7650'; ctx.fillRect(x0, top + 54, x1 - x0, 8); ctx.fillRect(x0, bot - 16, x1 - x0, 16);
        // a row of arches (and a few fans peeking out)
        for (let i = 0; i < 6; i++) {
            const ax = x0 + 22 + i * 38; if (Math.abs(ax + 14 - (px + 24)) < 30) continue;
            ctx.fillStyle = '#3a2a1e'; ctx.beginPath(); ctx.moveTo(ax, top + 110); ctx.lineTo(ax, top + 82); ctx.arc(ax + 14, top + 82, 14, Math.PI, 0); ctx.lineTo(ax + 28, top + 110); ctx.fill();
            if (open && i % 2 === 0) circle(ctx, ax + 14, top + 92 + Math.abs(Math.sin(time * 5 + i)) * -4, 6, ['#f2c18d', '#8d5524', '#ffdbb5'][i % 3]);
        }
        // flags along the top
        for (let i = 0; i < 5; i++) {
            const fx = x0 + 24 + i * 48, fy = top + 26 - Math.sin((i / 4) * Math.PI) * 30;
            ctx.fillStyle = '#5a4a3a'; ctx.fillRect(fx, fy - 26, 3, 28);
            ctx.fillStyle = i % 2 ? '#c9a24a' : '#2f80ed'; ctx.beginPath(); ctx.moveTo(fx + 3, fy - 26); ctx.lineTo(fx + 22 + Math.sin(time * 6 + i) * 3, fy - 20); ctx.lineTo(fx + 3, fy - 14); ctx.fill();
        }
        // the sign
        rrect(ctx, px - 50, top + 30, 148, 30, 6, '#2b2b33'); outlinedText(ctx, 'COGS STADIUM', px + 24, top + 45, 14, '#ffe066');
        drawClockFace(ctx, px - 64, top + 45, 13, '#5a3a22'); drawClockFace(ctx, px + 112, top + 45, 13, '#5a3a22');
        // the big gate
        ctx.fillStyle = open ? '#4a7a3a' : '#1b1410'; ctx.beginPath(); ctx.moveTo(px + 2, bot); ctx.lineTo(px + 2, py - 2); ctx.arc(px + 24, py - 2, 22, Math.PI, 0); ctx.lineTo(px + 46, bot); ctx.fill();
        if (open) { ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px + 6, py + 30); ctx.lineTo(px + 42, py + 30); ctx.stroke(); }
        else { ctx.strokeStyle = '#5a5a64'; ctx.lineWidth = 3; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(px + 8 + i * 8, py - 18); ctx.lineTo(px + 8 + i * 8, bot); ctx.stroke(); } }
        ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(px + 2, bot); ctx.lineTo(px + 2, py - 2); ctx.arc(px + 24, py - 2, 22, Math.PI, 0); ctx.lineTo(px + 46, bot); ctx.stroke();
    },
    drawFlowers(ctx, px, py, v) {
        ctx.fillStyle = '#4a6a3a'; ctx.fillRect(px + 2, py + 2, TILE - 4, TILE - 4);
        for (let i = 0; i < 6; i++) circle(ctx, px + 8 + ((v >> i) % 32), py + 8 + ((v >> (i + 3)) % 32), 3, ['#ff6fd8', '#ffd23f', '#ffffff', '#c0392b'][(v + i) % 4]);
    },

    drawLamp(ctx, px, py, time) {
        ellipse(ctx, px + 24, py + 42, 8, 3, 'rgba(0,0,0,0.3)');
        ctx.fillStyle = '#2b2b33'; ctx.fillRect(px + 22, py - 6, 4, 48);
        rrect(ctx, px + 16, py - 16, 16, 14, 3, '#2b2b33');
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, px + 24, py - 9, 22, `rgba(255,200,110,${0.2 + Math.sin(time * 3) * 0.05})`);
        ctx.globalCompositeOperation = 'source-over';
        circle(ctx, px + 24, py - 9, 5, '#ffe9a8');
    },

    drawFountain(ctx, px, py, time) {
        ellipse(ctx, px + 48, py + 52, 44, 30, '#8a7e70');
        ellipse(ctx, px + 48, py + 50, 38, 25, '#3d6a8a');
        for (let i = 0; i < 4; i++) ellipse(ctx, px + 48, py + 50, 10 + ((time * 14 + i * 9) % 34), 6 + ((time * 9 + i * 6) % 22), 'rgba(200,240,255,0.08)');
        ctx.fillStyle = '#9a8e80'; ctx.fillRect(px + 44, py + 20, 8, 30);
        drawClockFace(ctx, px + 48, py + 18, 12, '#6a6058');                // even the fountain has a clock. Stopped.
    },

    drawBunker(ctx, px, py, time) {
        rrect(ctx, px + 4, py + 8, 40, 34, 5, '#55606a');
        ctx.fillStyle = '#3a444c'; ctx.fillRect(px + 8, py + 22, 32, 4);
        circle(ctx, px + 24, py + 24, 7, '#6a7580');
        rrect(ctx, px - 20, py - 22, 88, 22, 5, '#ffd23f');
        outlinedText(ctx, 'BUNKER  ->  DOWN', px + 24, py - 11, 11, '#2b1d12');
    },

    drawStone(ctx, px, py, time) {
        ellipse(ctx, px + 24, py + 42, 18, 5, 'rgba(0,0,0,0.3)');
        rrect(ctx, px + 8, py - 14, 32, 56, 10, '#7a7268');
        WIDE_THEME.drawCarving(ctx, px, py - 8, time);
    },

    drawRoadSign(ctx, px, py, time) {
        const bob = Math.sin(time * 4) * 4;
        ctx.fillStyle = 'rgba(255,224,102,0.85)';
        ctx.beginPath(); ctx.moveTo(px + 30 + bob, py + 34); ctx.lineTo(px + 30 + bob, py + 58); ctx.lineTo(px + 14 + bob, py + 46); ctx.fill();
        outlinedText(ctx, 'TO MT. MUSHROOM', px + 60, py + 14, 12, '#ffe066', 'left');
    },

    drawClockShopDoor(ctx, px, py, time) {
        const pr = game.progress;
        this.drawHeadStatue(ctx, px + 24, py - 84, time);      // (Clockrete LOVES Clockrete)
        if (pr.seen.clockDoorBurned) {
            // Sparky's work: a burned-out hole where the door used to be
            rrect(ctx, px + 8, py + 12, 32, 36, 3, '#1a1210');
            ctx.fillStyle = '#050302';
            ctx.beginPath(); ctx.moveTo(px + 12, py + 48); ctx.lineTo(px + 12, py + 22); ctx.lineTo(px + 17, py + 17); ctx.lineTo(px + 22, py + 21);
            ctx.lineTo(px + 27, py + 15); ctx.lineTo(px + 32, py + 20); ctx.lineTo(px + 36, py + 18); ctx.lineTo(px + 36, py + 48); ctx.fill();
            ctx.globalCompositeOperation = 'lighter';
            for (let i = 0; i < 4; i++) circle(ctx, px + 11 + i * 9, py + 45 - (i % 2) * 4, 2.5, `rgba(255,120,30,${0.4 + Math.sin(time * 5 + i * 2) * 0.3})`);   // embers
            ctx.globalCompositeOperation = 'source-over';
        } else {
            rrect(ctx, px + 10, py + 14, 28, 34, 3, '#5a3a22');
            ctx.fillStyle = `rgba(255,220,120,${0.6 + Math.sin(time * 3) * 0.15})`; ctx.fillRect(px + 15, py + 19, 18, 12);
            if (!pr.seen.clockreteMet) {       // LOCKED. A grumpy little sign.
                rrect(ctx, px + 9, py + 32, 30, 11, 2, '#f6efdc');
                outlinedText(ctx, 'CLOSED', px + 24, py + 37, 8, '#7a1f1f');
                circle(ctx, px + 33, py + 30, 3, '#c9a24a');
            }
        }
        rrect(ctx, px - 70, py - 36, 188, 34, 6, '#2b1d12');
        rrect(ctx, px - 68, py - 34, 184, 30, 5, '#c9a24a');
        outlinedText(ctx, 'CLOCKRETE\'S', px + 24, py - 27, 10, '#2b1d12');
        outlinedText(ctx, 'TICK TOCK TIME SHOP', px + 24, py - 14, 12, '#7a1f1f');
        drawClockFace(ctx, px + 24, py - 50, 13);
    },

    // A GIANT GOLDEN STATUE OF MR. CLOCKRETE'S OWN HEAD, on top of his own shop. (Raf's idea.)
    drawHeadStatue(ctx, x, y, time) {
        rrect(ctx, x - 28, y - 2, 56, 16, 3, '#8a7e70');                 // the stand
        ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x - 28, y + 10, 56, 4);
        outlinedText(ctx, 'ME!', x, y + 6, 10, '#ffe066');
        rrect(ctx, x - 10, y - 14, 20, 14, 3, '#b8892a');                  // neck
        const hy = y - 44;
        const g = ctx.createRadialGradient(x - 10, hy - 12, 4, x, hy, 36);
        g.addColorStop(0, '#fff3b0'); g.addColorStop(0.5, '#e0b43c'); g.addColorStop(1, '#9a6c14');
        circle(ctx, x - 29, hy + 2, 7, '#c9982c'); circle(ctx, x + 29, hy + 2, 7, '#c9982c');   // ears
        ellipse(ctx, x, hy, 28, 32, g);                                     // the big shiny head
        circle(ctx, x - 25, hy - 12, 8, '#d9a838'); circle(ctx, x + 25, hy - 12, 8, '#d9a838');  // fluffy side hair
        ctx.fillStyle = '#7a5410';
        ctx.fillRect(x - 19, hy - 14, 13, 4); ctx.fillRect(x + 6, hy - 14, 13, 4);   // bushy eyebrows
        circle(ctx, x - 11, hy - 5, 3, '#7a5410'); circle(ctx, x + 11, hy - 5, 3, '#7a5410');
        ctx.strokeStyle = '#fff3b0'; ctx.lineWidth = 2;                     // a fancy monocle
        ctx.beginPath(); ctx.arc(x + 11, hy - 5, 7, 0, Math.PI * 2); ctx.stroke();
        ellipse(ctx, x, hy + 5, 5, 7, '#c9982c');                           // nose
        ellipse(ctx, x - 9, hy + 14, 11, 5, '#a87a1c'); ellipse(ctx, x + 9, hy + 14, 11, 5, '#a87a1c');  // BIG mustache
        ctx.strokeStyle = '#7a5410'; ctx.lineWidth = 2;                     // a smug little smile
        ctx.beginPath(); ctx.arc(x, hy + 17, 7, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke();
        const tw = 0.5 + Math.sin(time * 3) * 0.5;                          // *ting!*
        ctx.fillStyle = `rgba(255,255,255,${tw})`;
        ctx.save(); ctx.translate(x + 17, hy - 22); ctx.rotate(time);
        ctx.fillRect(-7, -1, 14, 2); ctx.fillRect(-1, -7, 2, 14); ctx.restore();
    },

    drawShadowWall(ctx, px, py, time, v) {
        const a = 0.55 + Math.sin(time * 4 + v) * 0.2;
        ctx.fillStyle = `rgba(40,10,70,${0.85})`; ctx.fillRect(px, py, TILE, TILE);
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = `rgba(142,68,255,${a * 0.4})`; ctx.fillRect(px, py, TILE, TILE);
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = `rgba(200,140,255,${a})`; ctx.lineWidth = 2;
        for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(px + 6 + i * 16, py + TILE); ctx.quadraticCurveTo(px + 14 + i * 16 + Math.sin(time * 6 + i) * 6, py + 24, px + 6 + i * 16, py); ctx.stroke(); }
    },

    // THE CLOCK TOWER (5 tiles wide). Its big clock is where the Shades are hiding...
    drawTower(ctx, px, py, time) {
        const w = 5 * TILE, cx = px + w / 2;
        ctx.fillStyle = '#7a7268'; ctx.fillRect(px + 10, py - 150, w - 20, 4 * TILE + 150);
        ctx.fillStyle = 'rgba(0,0,0,0.15)';
        for (let i = 0; i < 12; i++) ctx.fillRect(px + 10, py - 150 + i * 28, w - 20, 3);
        ctx.fillStyle = '#4a2420';
        ctx.beginPath(); ctx.moveTo(px - 4, py - 148); ctx.lineTo(cx, py - 250); ctx.lineTo(px + w + 4, py - 148); ctx.fill();
        // the balcony (where someone could stand and watch...)
        ctx.fillStyle = '#5a5048'; ctx.fillRect(px - 6, py - 64, w + 12, 10);
        for (let i = 0; i < 12; i++) ctx.fillRect(px - 2 + i * 21, py - 84, 4, 22);
        ctx.fillRect(px - 6, py - 86, w + 12, 4);
        // the big clock
        const fy = py + 60;
        if (!game.clockFallen) {
            drawClockFace(ctx, cx, fy, 66, '#3a2414');
            if (game.clockWobble) { const k = game.clockWobble; ctx.strokeStyle = `rgba(190,120,255,${k})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, fy, 70, 0, 7); ctx.stroke(); }
        } else {
            // a dark, round hole... with purple light inside
            circle(ctx, cx, fy, 68, '#3a2414');
            circle(ctx, cx, fy, 62, '#140820');
            ctx.globalCompositeOperation = 'lighter';
            circle(ctx, cx, fy, 58, `rgba(142,68,255,${0.3 + Math.sin(time * 4) * 0.1})`);
            ctx.globalCompositeOperation = 'source-over';
        }
        // the door at the bottom
        rrect(ctx, cx - 22, py + 4 * TILE - 56, 44, 56, 6, '#3a2414');
    },
};

// ------------------------------------------------------------
// the falling clock face (it ROLLS across the plaza!)
class FallingClock {
    constructor(x, y, toY) { this.x = x; this.y = y; this.toY = toY; this.vy = 0; this.t = 0; this.rot = 0; this.landed = false; this.r = 60; }
    update(dt, game) {
        this.t += dt;
        if (!this.landed) {
            this.vy += 1400 * dt; this.y += this.vy * dt; this.rot += dt * 1.5;
            if (this.y >= this.toY) {
                this.y = this.toY; this.landed = true;
                game.shake = 18; Sound.play('crash'); Sound.play('clang');
                dust(this.x, this.y + 40, 30);
                FloatText.add(this.x, this.y - 90, 'KA-BOOOM!', '#ffe066', 30);
            }
        }
    }
    draw(ctx) {
        ellipse(ctx, this.x, this.toY + 50, 70, 14, 'rgba(0,0,0,0.3)');
        ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.rot);
        drawClockFace(ctx, 0, 0, 62, '#3a2414');
        ctx.restore();
    }
}

// a SHADE from the swarm: small, fast, and there are LOTS of them
class SwarmShade extends Shade {
    constructor(x, y, spot) {
        super(x, y);
        this.r = 13; this.hp = this.maxHp = 2;
        this.coinDrop = [0, 1];
        this.countsForGate = false;
        this.mode = 'emerge'; this.from = { x, y }; this.spot = spot; this.mt = 0;
        this.shootCD = rand(2, 5);
    }
    canTouch() { return !this.dead && this.mode !== 'emerge'; }
    canBeHit() { return !this.dead && this.mode !== 'emerge'; }
    update(dt, game) {
        const S = game.swarm, p = game.player;
        this.t += dt; this.mt += dt; this.flash -= dt;
        if (this.mode === 'emerge') {              // flying out of the clock tower
            const k = Math.min(1, this.mt / 0.9);
            this.x = this.from.x + (this.spot.x - this.from.x) * k;
            this.y = this.from.y + (this.spot.y - this.from.y) * k - Math.sin(k * Math.PI) * 80;
            if (k >= 1) { this.mode = 'chase'; this.mt = 0; }
            return;
        }
        // lost outside the square? Back in you go.
        const A = game.plaza;
        if (this.x < A.x1 - 10 || this.x > A.x2 + 10 || this.y < A.y1 - 10 || this.y > A.y2 + 10) { const sp = plazaSpot(game); this.x = sp.x; this.y = sp.y; poof(this.x, this.y, 0.5, ['#8e44ff', '#2b1d40']); }
        let tx = p.x, ty = p.y, speed = 105;
        if (this.mode === 'ring') {                // SURROUND! get into a circle around the hero...
            tx = this.ringPos.x; ty = this.ringPos.y; speed = 260;
            if (this.mt > 1.3) { this.mode = 'dash'; this.mt = 0; this.dashA = angleTo(this, p); }
        } else if (this.mode === 'dash') {         // ...then everybody rushes in!
            tx = this.x + Math.cos(this.dashA) * 100; ty = this.y + Math.sin(this.dashA) * 100; speed = 360;
            if (this.mt > 0.6) { this.mode = 'chase'; this.mt = 0; }
        } else if (S && S.order === 'dog' && game.dog && !game.dog.down && !game.dog.away) {
            tx = game.dog.x; ty = game.dog.y; speed = 140;
        }
        const a = Math.atan2(ty - this.y, tx - this.x), d = Math.hypot(tx - this.x, ty - this.y);
        this.facing = a;
        const sp = this.mode === 'ring' ? Math.min(speed, d * 5) : speed;
        this.vx = Math.cos(a) * sp; this.vy = Math.sin(a) * sp;
        // zap the dog with shadow, if Gloom says so
        if (S && S.order === 'dog' && game.dog && !game.dog.down && dist(this, game.dog) < this.r + 14 && game.progress.partyHealth) hurtFriend(game.dog, 1, this.x, this.y, game);
        this.shootCD -= dt;
        if (this.mode === 'chase' && this.shootCD <= 0 && dist(this, p) < 360) {
            this.shootCD = rand(3.5, 6);
            game.shots.push(new Shot(this.x, this.y - 10, angleTo(this, p), { speed: 200, team: 'bad', damage: 1, kind: 'orb', r: 8, life: 3 }));
            Sound.play('badpew');
        }
        const hit = moveAndCollide(this, (this.vx + this.kx) * dt, (this.vy + this.ky) * dt, game.level);
        const decay = Math.exp(-9 * dt); this.kx *= decay; this.ky *= decay;
        if (hit && this.mode === 'dash') { this.mode = 'chase'; this.mt = 0; }
    }
    die(game) {
        super.die(game);
        if (game.swarm) game.swarm.killed++;
    }
    draw(ctx, time) {
        if (this.mode === 'emerge') ctx.globalAlpha = 0.85;
        super.draw(ctx, time);
        ctx.globalAlpha = 1;
    }
}

// Commander Gloom, up on the clock tower balcony. He doesn't fight.
// He WATCHES. And he gives the orders.
class GloomWatcher {
    constructor(x, y) { this.x = x; this.y = y; this.r = 1; this.t = 0; this.alpha = 0; this.leaving = false; this.point = 0; }
    update(dt) {
        this.t += dt; this.point -= dt;
        this.alpha = clamp(this.alpha + (this.leaving ? -1 : 1) * dt * 1.2, 0, 1);
    }
    draw(ctx, time) {
        if (this.alpha <= 0) return;
        ctx.globalAlpha = this.alpha;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, this.x, this.y - 10, 46, 'rgba(142,68,255,0.18)');
        ctx.globalCompositeOperation = 'source-over';
        drawPerson(ctx, this.x, this.y, GLOOM_LOOK, { facing: Math.PI / 2, glowEyes: true, noShadow: true });
        if (this.point > 0) {        // pointing down at you
            ctx.strokeStyle = '#2b1d40'; ctx.lineWidth = 5; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(this.x + 10, this.y - 16); ctx.lineTo(this.x + 26, this.y + 4); ctx.stroke();
        }
        ctx.globalAlpha = 1;
    }
}

// a random open spot in the plaza (not inside the fountain or a lamp post!)
function plazaSpot(game) {
    const A = game.plaza, L = game.level;
    for (let i = 0; i < 30; i++) {
        const x = rand(A.x1 + 60, A.x2 - 60), y = rand(A.y1 + 140, A.y2 - 50);
        const tx = Math.floor(x / TILE), ty = Math.floor(y / TILE);
        let ok = true;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (L.isSolid(tx + dx, ty + dy)) ok = false;
        if (ok) return { x, y };
    }
    return { x: (A.x1 + A.x2) / 2, y: A.y2 - 80 };
}

// THE SHADE SWARM - the boss fight! Beat every last Shade.
const GLOOM_ORDERS = [
    { id: 'surround', say: 'SURROUND THEM!' },
    { id: 'dog', say: 'GET THE DOG!' },
    { id: 'volley', say: 'FIRE AT WILL!' },
];
const GLOOM_TAUNTS = ['Is that the best you can do?', 'You can\'t beat a SWARM, little outlaws.', 'More! MORE!', 'The old man should have kept quiet.', 'Hmph.'];
class ShadeSwarm {
    constructor(game) {
        this.total = SETTINGS.swarmSize;
        this.killed = 0; this.spawned = 0;
        this.spawnT = 0; this.orderT = 5; this.orderI = 0; this.order = null; this.orderLeft = 0;
        this.tauntT = 9;
        this.hole = game.towerHole;
    }
    get left() { return this.total - this.killed; }
    update(dt, game) {
        const alive = game.enemies.filter((e) => e instanceof SwarmShade && !e.dead).length;
        this.spawnT -= dt;
        if (this.spawnT <= 0 && this.spawned < this.total && alive < SETTINGS.swarmAtOnce) {
            this.spawnT = this.spawned < 6 ? 0.25 : 1.1;
            const spot = plazaSpot(game);
            const s = new SwarmShade(this.hole.x + rand(-30, 30), this.hole.y + rand(-20, 20), spot);
            game.enemies.push(s); this.spawned++;
            Sound.play('boo');
        }
        // GLOOM GIVES THE ORDERS
        const G = game.gloomWatch;
        this.orderLeft -= dt;
        if (this.orderLeft <= 0) this.order = null;
        this.orderT -= dt;
        if (this.orderT <= 0 && alive >= 3) {
            const o = GLOOM_ORDERS[this.orderI++ % GLOOM_ORDERS.length];
            this.orderT = 8; this.order = o.id; this.orderLeft = 4.5;
            G.point = 1.2;
            FloatText.add(G.x, G.y - 70, o.say, '#d8b4ff', 24);
            Sound.play('shout');
            this.giveOrder(o.id, game);
        }
        this.tauntT -= dt;
        if (this.tauntT <= 0) { this.tauntT = rand(10, 15); FloatText.add(G.x, G.y - 60, pick(GLOOM_TAUNTS), '#b48cff', 16); }
    }
    giveOrder(id, game) {
        const p = game.player, list = game.enemies.filter((e) => e instanceof SwarmShade && !e.dead && e.mode !== 'emerge');
        if (id === 'surround') {
            this.ringAt = { x: p.x, y: p.y, t: 1.3 };
            list.forEach((s, i) => {
                const a = (i / list.length) * Math.PI * 2;
                s.mode = 'ring'; s.mt = 0; s.ringPos = { x: p.x + Math.cos(a) * 230, y: p.y + Math.sin(a) * 230 };
            });
        } else if (id === 'volley') {
            list.forEach((s, i) => { s.shootCD = 0.3 + i * 0.25; });
        }
    }
    // the warning circle for SURROUND
    drawGround(ctx, game) {
        const R = this.ringAt;
        if (!R) return;
        R.t -= 1 / 60;
        if (R.t <= 0) { this.ringAt = null; return; }
        ctx.strokeStyle = `rgba(255,60,40,${0.4 + Math.sin(game.time * 20) * 0.3})`; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(R.x, R.y, 230, 0, Math.PI * 2); ctx.stroke();
    }
}

// ============================================================
// CLOCKVILLE - the rules for this place
const CLOCK_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'city',
    get music() { return game.swarm || game.towerScene ? null : 'clock'; },

    spot(game, key) {
        const s = game.clockSpots;
        if (key === 'road' && s.road) return { x: s.road.x + TILE * 1.5, y: s.road.y };
        if (key === 'shop' && s.door) return { x: s.door.x, y: s.door.y + TILE };
        if (key === 'plaza' && s.plazaStart) return { ...s.plazaStart };
        if (key === 'bunker' && s.bunker) return { x: s.bunker.x, y: s.bunker.y + TILE };
        return null;
    },

    setup(game) {
        const L = game.level = new Level(CLOCK_1, CLOCK_THEME);
        const pr = game.progress;
        game.hazards = new CityHazards(L);
        game.posterSpots = [];
        game.swarm = null; game.towerScene = null; game.fallingClock = null; game.clockWobble = 0; game.doorBurn = null;
        game.clockFallen = !!pr.done.clockville;
        const s = game.clockSpots = {};
        const roads = [], towers = [];
        for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) {
            const t = L.tiles[ty][tx], x = (tx + 0.5) * TILE, y = (ty + 0.5) * TILE;
            if (t === 'Q') roads.push({ tx, ty });
            if (t === 'T') towers.push({ tx, ty });
            if (t === 'E') s.door = { x, y };
            if (t === 'A') s.stadium = { x, y };
            if (t === 'S') s.shop = { x, y };
            if (t === 'K') s.carving = { x, y };
            if (t === 'B') s.bunker = { x, y };
            if (t === 'W') {
                const id = `clock:${tx},${ty}`;
                if (pr.posters.includes(id)) L.tiles[ty][tx] = 'R';
                game.posterSpots.push({ x, y, tx, ty, id });
            }
        }
        s.road = tilesCenter(roads);
        const tc = tilesCenter(towers), ttop = Math.min(...towers.map((t) => t.ty));
        game.towerHole = { x: tc.x, y: ttop * TILE + 60 };
        game.gloomWatch = new GloomWatcher(tc.x, ttop * TILE + 100);     // standing in the hole where the clock was
        // the plaza (where the boss fight happens)
        // the plaza = the paved square right under the tower
        const pav = findTiles(L, ',').filter((t) => t.ty < ttop + 22);
        game.plaza = { x1: Math.min(...pav.map((t) => t.tx)) * TILE, x2: (Math.max(...pav.map((t) => t.tx)) + 1) * TILE,
                       y1: Math.min(...pav.map((t) => t.ty)) * TILE, y2: (Math.max(...pav.map((t) => t.ty)) + 1) * TILE };
        for (const m of L.monsterSpawns) {
            const who = CLOCK_PEOPLE[m.kind];
            if (who) { const n = new NPC(m.x, m.y, who); if (who === 'liner') n.k = game.npcs.length; game.npcs.push(n); continue; }
            if (m.kind === '!') { s.plazaStart = { x: m.x, y: m.y + TILE * 4 }; s.trigger = { x: m.x, y: m.y }; continue; }
            let e = null;
            if (m.kind === 'G') { e = new JailGuard(m.x, m.y); e.isGoon = true; }
            else if (MONSTER_TYPES[m.kind]) e = new MONSTER_TYPES[m.kind](m.x, m.y);
            if (e) { e.home = { x: m.x, y: m.y }; e.countsForGate = false; game.enemies.push(e); }
        }
        game.pickups = L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
        // after the swarm: the Clockville Cogs want a soccer game in the square
        game.cogs = null;
        if (pr.done.clockville && s.stadium) { game.cogs = new NPC(s.stadium.x + TILE * 1.6, s.stadium.y + TILE * 1.3, 'cogcap'); game.cogs.facing = Math.PI; game.npcs.push(game.cogs); }
        const start = this.spot(game, game.entry || 'road');
        if (start) L.playerStart = start;
        game.campCheckpoint = this.spot(game, 'road');
    },

    onEnter(game) {
        const pr = game.progress;
        if (game.entry === 'shop' || game.entry === 'plaza' || game.entry === 'bunker') return;
        const banner = () => game.showBanner('CLOCKVILLE', pr.done.clockville ? 'The clocks are still stopped. 7:42.' : 'Find Clockrete\'s Tick Tock Time Shop!', 3);
        if (!pr.seen.clockArrive) { pr.seen.clockArrive = true; game.save(); Dialog.start(STORY.clockArrive, banner); }
        else banner();
    },

    retry(game) {
        const pr = game.progress;
        // toasted during the swarm? Start the fight over, right in the plaza.
        if (game.swarm) {
            game.enemies = game.enemies.filter((e) => !(e instanceof SwarmShade));
            game.makeHero(this.spot(game, 'plaza'));
            for (const a of game.allies) a.teleportTo(game.player);
            game.shots = []; Particles.list = []; FloatText.list = [];
            game.swarm = new ShadeSwarm(game);
            game.snapCamera(); game.state = 'play';
            game.showBanner('TRY AGAIN!', `Beat all ${SETTINGS.swarmSize} Shades!`, 2.5);
            return true;
        }
        if (!game.campCheckpoint) return false;
        const old = game.player;
        game.makeHero(pr.seen.clockreteMet ? this.spot(game, 'shop') : game.campCheckpoint);
        game.player.special = old.special;
        for (const a of game.allies) a.teleportTo(game.player);
        for (const e of game.enemies) if (e.home && !e.dead) { e.x = e.home.x; e.y = e.home.y; e.aggro = false; e.goingHome = false; }
        game.shots = []; Particles.list = []; FloatText.list = [];
        game.snapCamera(); game.state = 'play';
        game.showBanner('BACK ON YOUR FEET!', 'Watch out for falling fire!', 2.5);
        return true;
    },

    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, s = game.clockSpots;
        game.hazards.update(dt, game);
        if (game.fallingClock) game.fallingClock.update(dt, game);
        if (game.towerScene) { this.updateTowerScene(game, dt); return; }
        if (game.doorBurn) { this.updateDoorBurn(game, dt); return; }
        if (game.cinematic) return;
        if (game.swarm) {
            game.swarm.update(dt, game);
            if (game.swarm.left <= 0) this.swarmBeaten(game);
            return;
        }
        leashMonsters(game, dt);
        // THE COGS STADIUM: closed until the swarm is beaten
        if (s.stadium && dist(p, { x: s.stadium.x, y: s.stadium.y + TILE }) < 50 && !pr.done.clockville) {
            game.prompt = { x: s.stadium.x, y: s.stadium.y - 30, text: 'CLOSED: Big game postponed (the sky is on fire)' };
            return;
        }
        if (game.cogs && (dist(game.cogs, p) < 80 || dist(p, { x: s.stadium.x, y: s.stadium.y + TILE }) < 50)) {
            game.prompt = { x: s.stadium.x + 24, y: s.stadium.y - 40, text: 'ENTER = COGS STADIUM: SOCCER! (vs the Clockville Cogs)' };
            if (Input.hit('enter')) Dialog.start(STORY[pr.seen.soccerAsk ? 'soccerAgain' : 'soccerAsk'], () => { pr.seen.soccerAsk = true; Soccer.start(game); });
            return;
        }

        // the boss fight starts when you walk into the plaza (after hearing the bell)
        if (pr.seen.clockreteMet && !pr.done.clockville && s.trigger && dist(p, s.trigger) < 330) { this.startTowerScene(game); return; }

        const tile = L.tileAt(p.x, p.y);
        if (tile === 'Q') {        // the train back to the mountain (asks first)
            p.x += 50;
            Choice.open('Board the train? (back to the mountain)', [{ label: 'Yes, all aboard!', fn: () => { game.save(); game.enterArea('train', 'toMount'); } }, { label: 'Not yet', fn: () => {} }]);
            return;
        }
        if (L.tileAt(p.x, p.y - 12) === 'E') {
            if (!this.doorLocked(game)) { game.save(); game.enterArea('clockshop'); return; }
            p.y = s.door.y + TILE * 0.95;          // BONK. It's locked.
            if (!pr.seen.clockDoorLocked) { pr.seen.clockDoorLocked = true; game.save(); Dialog.start(STORY.clockDoorLocked); }
            else FloatText.add(s.door.x, s.door.y - 10, 'LOCKED!', '#ffd0a8', 16);
            return;
        }
        if (L.tileAt(p.x, p.y - 12) === 'S') { game.openShop(); return; }

        if (Input.hit('t')) {
            game.save();
            pr.mapId = 'surface'; pr.mapNode = 'backtunnel';
            game.goToMap();
            WorldMap.msg = { text: 'Fast travel: Granny\'s Back Tunnel! (Press T to zip back.)', t: 3 };
            Sound.play('whoosh');
            return;
        }
        this.handleTalk(game);
    },

    handleTalk(game) {
        const p = game.player, pr = game.progress, s = game.clockSpots;
        game.prompt = null;
        for (const n of game.npcs) {
            if (!n.who || dist(n, p) > 64) continue;
            game.prompt = { x: n.x, y: n.y - 52, text: 'ENTER = talk' };
            if (Input.hit('enter')) {
                if (n.who === 'liner') Dialog.start(STORY['linerTalk' + ((n.k % 3) + 1)]);
                else Dialog.start(STORY[n.who + (pr.done.clockville && STORY[n.who + 'After'] ? 'After' : 'Talk')]);
            }
            return;
        }
        const near = (t, r = 80) => t && dist(t, p) < r;
        // Clockrete's door is LOCKED... but you have a FIRE DOG.
        if (this.doorLocked(game) && pr.seen.clockDoorLocked && s.door && near({ x: s.door.x, y: s.door.y + TILE }, 80)) {
            const d = game.dog;
            if (d && !d.away) {
                game.prompt = { x: s.door.x, y: s.door.y - 20, text: d.down ? `${SETTINGS.dogName} is knocked out! Wait for him...` : `ENTER = ${SETTINGS.dogName}, BURN THE DOOR DOWN!` };
                if (!d.down && Input.hit('enter')) this.burnDoor(game);
                return;
            }
        }
        for (const sp of game.posterSpots) {
            if (pr.posters.includes(sp.id) || !near({ x: sp.x, y: sp.y + TILE * 0.6 }, 70)) continue;
            game.prompt = { x: sp.x, y: sp.y + 50, text: 'ENTER = tear down the poster!' };
            if (Input.hit('enter')) MOUNT_AREA.tearPoster(game, sp);
            return;
        }
        if (near(s.carving, 85)) {
            game.prompt = { x: s.carving.x, y: s.carving.y + 40, text: 'ENTER = look at the old stone' };
            if (Input.hit('enter')) readCarving(game, 'carving6');
            return;
        }
        if (near(s.bunker, 80)) {
            game.prompt = { x: s.bunker.x, y: s.bunker.y - 50, text: pr.done.clockville ? 'ENTER = climb down (the Low Road to Harbor Town)' : 'ENTER = look at the bunker' };
            if (Input.hit('enter')) {
                if (pr.done.clockville) { game.save(); game.enterArea('lowroad', 'bunker'); }
                else Dialog.start(STORY.clockBunker);
            }
        }
    },

    // ---- SPARKY BURNS DOWN CLOCKRETE'S DOOR ----
    doorLocked(game) { const pr = game.progress; return !pr.seen.clockreteMet && !pr.seen.clockDoorBurned && !!game.dog; },
    burnDoor(game) {
        const d = game.dog, s = game.clockSpots;
        game.doorBurn = { t: 0, done: false };
        game.cinematic = true;
        game.prompt = null;
        game.player.moving = false;
        d.startBreath(angleTo(d, s.door), true, null);
        FloatText.add(d.x, d.y - 34, 'WOOF!', '#ffb347', 18);
        Sound.play('bigfire');
    },
    updateDoorBurn(game, dt) {
        const B = game.doorBurn, s = game.clockSpots, pr = game.progress;
        B.t += dt;
        if (B.t < 1.5) for (let i = 0; i < 2; i++) flame(s.door.x + (Math.random() - 0.5) * 30, s.door.y + 14, -Math.PI / 2, 110, 0.9);
        if (!B.done && B.t > 0.6) {
            B.done = true;
            pr.seen.clockDoorBurned = true;
            game.save();
            game.shake = 10;
            Sound.play('crash');
            poof(s.door.x, s.door.y + 10, 1.2, ['#ff7a2a', '#ffd23f', '#3a2a20', '#1a1210']);
            FloatText.add(s.door.x, s.door.y - 40, 'FWOOOOSH!', '#ff7a2a', 26);
        }
        if (B.t > 1.8) {
            game.doorBurn = null;
            game.cinematic = false;
            game.save();
            game.enterArea('clockshop');
        }
    },

    // ---- THE CLOCK FALLS ----
    startTowerScene(game) {
        game.towerScene = { step: 'talk', t: 0 };
        game.cinematic = true;
        game.player.moving = false;
        Dialog.start(STORY.towerArrive, () => { game.towerScene.step = 'wobble'; game.towerScene.t = 0; Sound.play('rumble'); });
    },
    updateTowerScene(game, dt) {
        const S = game.towerScene;
        S.t += dt;
        if (S.step === 'wobble') {
            game.clockWobble = 0.5 + Math.sin(S.t * 30) * 0.5;
            game.shake = Math.max(game.shake, 4);
            if (S.t > 1.6) {
                S.step = 'fall'; S.t = 0;
                game.clockWobble = 0; game.clockFallen = true;
                const h = game.towerHole;
                game.fallingClock = new FallingClock(h.x, h.y, h.y + TILE * 4.5);
                game.npcs.push(game.fallingClock);
            }
        } else if (S.step === 'fall' && S.t > 1.2) {
            S.step = 'gloom'; S.t = 0;
            game.npcs.push(game.gloomWatch);
            Sound.play('moan');
        } else if (S.step === 'gloom' && S.t > 1.3) {
            S.step = 'talk2';
            game.focus = game.gloomWatch;
            Dialog.start(STORY.towerGloom, () => this.startSwarm(game));
        }
    },
    startSwarm(game) {
        const L = game.level;
        game.towerScene = null;
        game.cinematic = false;
        // the shadow walls close the plaza: NO running from a boss!
        for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) if (L.tiles[ty][tx] === 'z') L.tiles[ty][tx] = 'Z';
        game.npcs = game.npcs.filter((n) => n !== game.fallingClock);
        game.fallingClock = null;
        game.enemies = game.enemies.filter((e) => !e.home);         // the town's robbers run and hide
        const A = game.plaza;                                         // ...and so do the people in the square
        game.hiddenNpcs = game.npcs.filter((n) => n.who && n.x > A.x1 && n.x < A.x2 && n.y > A.y1 && n.y < A.y2);
        game.npcs = game.npcs.filter((n) => !game.hiddenNpcs.includes(n));
        game.swarm = new ShadeSwarm(game);
        game.bossFight = true;
        game.showBanner('THE SHADE SWARM!', `Beat all ${SETTINGS.swarmSize} Shades! (Gloom is giving orders...)`, 3.5);
    },
    swarmBeaten(game) {
        const pr = game.progress, L = game.level;
        game.swarm = null; game.bossFight = false;
        game.cinematic = true;
        for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) if (L.tiles[ty][tx] === 'Z') L.tiles[ty][tx] = 'z';
        for (const e of game.enemies) if (e instanceof SwarmShade && !e.dead) e.die(game);
        if (game.hiddenNpcs) { game.npcs.push(...game.hiddenNpcs); game.hiddenNpcs = null; }
        Sound.play('win');
        Dialog.start(STORY.clockWin, () => {
            game.gloomWatch.leaving = true;
            poof(game.gloomWatch.x, game.gloomWatch.y, 2, ['#8e44ff', '#2b1d40', '#b48cff']);
            Dialog.start(STORY.jupiterJoins, () => {
                pr.done.clockville = true;
                if (!pr.party.includes('jupiter')) pr.party.push('jupiter');
                game.save();
                const st = game.player;
                game.allies.push(makeAlly('jupiter', st.x + 40, st.y + 30, game.allies.length));
                poof(st.x + 40, st.y + 30, 1, ['#d8b4ff', '#ffe066', '#ffffff']);
                Sound.play('powerup');
                game.cinematic = false;
                game.showBanner('JUPITER JOINED YOUR PARTY!', 'V = MOONBEAM.  Friend knocked out? V = WAKE-UP SPELL (once per place)', 4.5);
                Dialog.start(STORY.clockDone);
            });
        });
    },

    drawGround(ctx, game) {
        game.hazards.drawGround(ctx, game.time);
        if (game.swarm) game.swarm.drawGround(ctx, game);
    },
    drawAbove(ctx, game) { game.hazards.drawAbove(ctx, game.time); },

    cameraTarget(game) {
        if (!game.towerScene) return null;
        const L = game.level, h = game.towerHole;
        return { x: clamp(h.x - VIEW_W / 2, 0, L.w * TILE - VIEW_W), y: clamp(h.y + 120 - VIEW_H / 2, 0, L.h * TILE - VIEW_H) };
    },

    drawOverlay(ctx, game) { game.drawCityHaze(); },

    goal(game) {
        const pr = game.progress;
        if (game.swarm) return `Beat the Shade swarm! Shades left: ${game.swarm.left}`;
        if (!pr.seen.clockreteMet) return 'Find Clockrete\'s Tick Tock Time Shop (east side of town)';
        if (!pr.done.clockville) return 'The clock tower! Go to the town square!';
        if (!pr.done.harbor) return 'Climb down the BUNKER hatch: the Low Road goes to Harbor Town';
        if (pr.seen.hushMap && !pr.done.hush) return 'HUSH CITY: take the TRAIN back to the mountain (the station, west side)';
        return pr.seen.soccerWon ? 'Explore Clockville!' : 'Explore Clockville! (The COGS STADIUM is in the northeast corner)';
    },

    drawHud(ctx, game) {
        const pr = game.progress, s = game.clockSpots;
        if (game.swarm) { drawBossBar(ctx, 'THE SHADE SWARM', game.swarm.left, game.swarm.total, '#8e44ff'); return; }
        const left = game.posterSpots.filter((sp) => !pr.posters.includes(sp.id)).length;
        outlinedText(ctx, `WANTED posters torn down: ${game.posterSpots.length - left} / ${game.posterSpots.length}`, VIEW_W - 16, VIEW_H - 40, 13, left ? '#ffd0a8' : '#b6ff9e', 'right');
        if (game.playTime > 15) outlinedText(ctx, 'T = fast travel to Granny\'s Back Tunnel', VIEW_W - 16, VIEW_H - 18, 12, 'rgba(216,208,232,0.75)', 'right');
        if (game.cinematic) return;
        if (!pr.seen.clockreteMet && s.door) drawPointer(ctx, game, s.door, 'Tick Tock Time Shop', '#ffe066');
        else if (!pr.done.clockville && s.trigger) drawPointer(ctx, game, s.trigger, 'Clock tower', '#d8b4ff');
        else if (pr.done.clockville && !pr.seen.lowArrive && s.bunker) drawPointer(ctx, game, s.bunker, 'Bunker hatch', '#ffe066');
    },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// MR. CLOCKRETE'S CLOCK SHOP (and the FLASHBACK)
const CLOCKSHOP_THEME = {
    tileChars: '#.rdcX',
    solid: '#dc',
    floor: '.',
    groundChars: '.r',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#') {
            ctx.fillStyle = '#2b1d16'; ctx.fillRect(px, py, TILE, TILE);
            const b = L.tile(tx, ty + 1);
            if (b !== '#' && b !== 'X' && ty < L.h - 1) {
                ctx.fillStyle = '#4a3a2a'; ctx.fillRect(px, py + 6, TILE, TILE - 6);
                drawClockFace(ctx, px + 24, py + 26, 8 + (v % 4) * 2, ['#5a3a22', '#c9a24a', '#2b2b33'][v % 3]);   // clocks, clocks, clocks
            }
            return;
        }
        ctx.fillStyle = ['#7a5236', '#74502f', '#7e5538'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(px, py + 15, TILE, 2); ctx.fillRect(px, py + 31, TILE, 2);
        if (t === 'r') { ctx.fillStyle = '#2f4a6a'; ctx.fillRect(px, py, TILE, TILE); if ((tx + ty) % 2 === 0) circle(ctx, px + 24, py + 24, 5, '#c9a24a'); }
        if (t === 'd') {      // the workbench, covered in tiny gears
            rrect(ctx, px, py + 6, TILE, 36, 3, '#5a3a22');
            for (let i = 0; i < 3; i++) { circle(ctx, px + 10 + i * 14, py + 16 + (i % 2) * 8, 5, '#c9a24a'); circle(ctx, px + 10 + i * 14, py + 16 + (i % 2) * 8, 2, '#5a3a22'); }
        }
        if (t === 'c') {      // a grandfather clock
            rrect(ctx, px + 12, py - 30, 24, 74, 4, '#5a3a22');
            drawClockFace(ctx, px + 24, py - 16, 9, '#c9a24a');
            ctx.fillStyle = '#c9a24a'; ctx.fillRect(px + 23, py + 2, 2, 24); circle(ctx, px + 24, py + 28, 4, '#c9a24a');   // the pendulum. Not swinging.
        }
        if (t === 'X') { rrect(ctx, px + 4, py + 10, 40, 30, 4, '#5a3a22'); outlinedText(ctx, 'EXIT', px + 24, py + 25, 11, '#ffe066'); }
    },
};

const CLOCKSHOP_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'inn',
    get music() { return game.flashback ? null : 'cozy'; },

    setup(game) {
        const L = game.level = new Level(CLOCKSHOP_1, CLOCKSHOP_THEME);
        const pr = game.progress;
        game.flashback = null;
        for (const m of L.monsterSpawns) {
            if (m.kind === 'M') game.npcs.push(new NPC(m.x, m.y, 'clockrete'));
            if (m.kind === 'J' && !pr.party.includes('jupiter')) game.npcs.push(new NPC(m.x, m.y, 'jupiter'));
        }
    },

    onEnter(game) {
        const pr = game.progress;
        if (pr.seen.clockreteMet) return;
        game.cinematic = true;
        const M = STORY.clockreteMeet;      // (burned the door? Then he's got something to say about THAT first.)
        const meet = pr.seen.clockDoorBurned ? [M[0], ...STORY.clockreteDoor, ...M.slice(1)] : M;
        Dialog.start(meet, () => {
            game.flashback = { stage: 0, t: 0 };
            Sound.play('moan');
            Dialog.start(STORY.clockFlashback, () => {
                game.flashback = null;
                Dialog.start(STORY.clockreteAfter, () => {
                    pr.seen.clockreteMet = true;
                    game.save();
                    // ...and then, for the first time in a month: BONNNNG.
                    game.shake = 12;
                    Sound.play('clang'); Sound.play('rumble');
                    Dialog.start(STORY.towerBong, () => {
                        game.cinematic = false;
                        game.showBanner('TO THE CLOCK TOWER!', 'Go to the town square!', 3);
                    });
                });
            });
        });
    },

    update(game, dt) {
        const p = game.player, L = game.level, F = game.flashback;
        if (F) return;      // (the flashback runs itself while Mr. Clockrete talks: see drawOverlay)
        if (game.cinematic) return;
        if (L.tileAt(p.x, p.y) === 'X') { game.save(); game.enterArea('clockville', 'shop'); return; }
        game.prompt = null;
        for (const n of game.npcs) {
            if (dist(n, p) > 70) continue;
            game.prompt = { x: n.x, y: n.y - 52, text: 'ENTER = talk' };
            if (Input.hit('enter')) {
                const pr = game.progress;
                Dialog.start(STORY[n.who === 'jupiter' ? 'jupiterShopTalk' : pr.done.clockville ? 'clockreteAfterWin' : 'clockreteTalk']);
            }
            return;
        }
    },

    // the shop is small, so the camera keeps it in the middle of the screen
    cameraTarget(game) {
        const L = game.level;
        return { x: (L.w * TILE - VIEW_W) / 2, y: (L.h * TILE - VIEW_H) / 2 };
    },

    drawOverlay(ctx, game) {
        const F = game.flashback;
        if (F) {
            // the world is paused while someone talks, so the flashback keeps its own clock
            const now = performance.now() / 1000;
            const stage = Dialog.active ? Dialog.i : F.stage;
            if (F.start === undefined || stage !== F.stage) { F.stage = stage; F.start = now; if (stage === 5) Sound.play('clang'); }
            F.t = now - F.start;
            drawFlashback(ctx, F, now);
            return;
        }
        INN_AREA.drawOverlay(ctx, game);
    },

    goal(game) { return game.progress.seen.clockreteMet ? 'Clockrete\'s Tick Tock Time Shop' : 'Talk to Mr. Clockrete'; },
    win() { return { title: '', lines: [] }; },
};

// ------------------------------------------------------------
// THE FLASHBACK: what Mr. Clockrete saw, the night the sky caught fire.
// (Old-photo colors. Each speech bubble shows the next part.)
//   0 a normal evening   1 the ground splits open   2 the Shades pour out
//   3 they carry FIRE up out of the earth   4 the sky catches   5 the clocks stop
function drawFlashback(ctx, F, time) {
    const st = F.stage, t = F.t, W = VIEW_W, H = VIEW_H, groundY = 430;
    const sep = (r, g, b, a = 1) => `rgba(${r},${g},${b},${a})`;
    // the sky
    const fire = st >= 4 ? Math.min(1, st > 4 ? 1 : t / 3) : 0;
    const g = ctx.createLinearGradient(0, 0, 0, groundY);
    g.addColorStop(0, sep(70 + fire * 150, 55 + fire * 40, 45, 1)); g.addColorStop(1, sep(150 + fire * 80, 120 + fire * 30, 90, 1));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (fire > 0) {      // fire spreading out across the sky from the middle
        const r = fire * 900;
        const fg = ctx.createRadialGradient(W * 0.62, 40, 10, W * 0.62, 40, r);
        fg.addColorStop(0, 'rgba(255,200,90,0.95)'); fg.addColorStop(0.6, 'rgba(255,120,40,0.7)'); fg.addColorStop(1, 'rgba(255,120,40,0)');
        ctx.fillStyle = fg; ctx.fillRect(0, 0, W, groundY);
        for (let i = 0; i < 18; i++) {
            const x = (i * 59 + time * 30) % W, y = 20 + (i * 37) % 160;
            if (Math.hypot(x - W * 0.62, y - 40) < r) { ctx.fillStyle = 'rgba(255,230,150,0.6)'; ctx.beginPath(); ctx.moveTo(x - 10, y + 10); ctx.quadraticCurveTo(x, y - 20 - Math.sin(time * 7 + i) * 8, x + 10, y + 10); ctx.fill(); }
        }
    }
    // Clockville's rooftops
    ctx.fillStyle = sep(60, 45, 35);
    for (let i = 0; i < 14; i++) {
        const x = i * 72, h = 70 + (i * 37) % 60;
        ctx.fillRect(x, groundY - h, 64, h);
        ctx.beginPath(); ctx.moveTo(x - 4, groundY - h); ctx.lineTo(x + 32, groundY - h - 34); ctx.lineTo(x + 68, groundY - h); ctx.fill();
        ctx.fillStyle = sep(200, 160, 100, 0.5); ctx.fillRect(x + 20, groundY - h + 20, 10, 12); ctx.fillStyle = sep(60, 45, 35);
    }
    // the clock tower
    ctx.fillRect(W * 0.2 - 30, groundY - 260, 60, 260);
    ctx.beginPath(); ctx.moveTo(W * 0.2 - 36, groundY - 260); ctx.lineTo(W * 0.2, groundY - 320); ctx.lineTo(W * 0.2 + 36, groundY - 260); ctx.fill();
    circle(ctx, W * 0.2, groundY - 220, 20, sep(220, 200, 160));
    ctx.fillStyle = sep(90, 70, 55); ctx.fillRect(0, groundY, W, H - groundY);
    // the ground splits open...
    const cx = W * 0.62;
    if (st >= 1) {
        const k = st > 1 ? 1 : Math.min(1, t / 1.5);
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, cx, groundY + 20, 120 * k, 'rgba(255,130,40,0.35)');
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = sep(255, 150, 60);
        ctx.beginPath(); ctx.moveTo(cx - 140 * k, groundY + 26); ctx.lineTo(cx - 40 * k, groundY + 10); ctx.lineTo(cx, groundY + 30); ctx.lineTo(cx + 50 * k, groundY + 8); ctx.lineTo(cx + 150 * k, groundY + 24);
        ctx.lineTo(cx + 50 * k, groundY + 40); ctx.lineTo(cx, groundY + 34); ctx.lineTo(cx - 40 * k, groundY + 44); ctx.fill();
    }
    // ...the Shades pour out...
    if (st >= 2) {
        const n = st > 2 ? 22 : Math.min(22, Math.floor(t * 8));
        for (let i = 0; i < n; i++) {
            let x, y;
            if (st >= 3) {      // spiraling UP around the column of fire
                const a = time * 2 + i * 0.9, up = ((time * 60 + i * 41) % 380);
                x = cx + Math.cos(a) * (50 + (i % 3) * 14); y = groundY - up;
            } else { const a = i * 2.4; x = cx + Math.cos(a) * (40 + i * 9); y = groundY - 10 - (i % 5) * 18 - Math.sin(time * 3 + i) * 6; }
            ctx.fillStyle = 'rgba(30,15,45,0.9)';
            ctx.beginPath(); ctx.ellipse(x, y, 9, 14, 0, 0, 7); ctx.fill();
            circle(ctx, x - 3, y - 5, 1.8, '#d8a0ff'); circle(ctx, x + 3, y - 5, 1.8, '#d8a0ff');
        }
    }
    // ...carrying FIRE up out of the earth, into the sky
    if (st >= 3) {
        const k = st > 3 ? 1 : Math.min(1, t / 2.2);
        const top = groundY - (groundY + 40) * k;
        ctx.globalCompositeOperation = 'lighter';
        const cg = ctx.createLinearGradient(0, groundY, 0, top);
        cg.addColorStop(0, 'rgba(255,170,60,0.9)'); cg.addColorStop(1, 'rgba(255,90,30,0.6)');
        ctx.fillStyle = cg;
        ctx.beginPath(); ctx.moveTo(cx - 34, groundY + 20);
        for (let y = groundY; y > top; y -= 20) ctx.lineTo(cx - 26 - Math.sin(time * 6 + y * 0.05) * 10, y);
        ctx.lineTo(cx, top - 20);
        for (let y = top; y < groundY; y += 20) ctx.lineTo(cx + 26 + Math.sin(time * 6 + y * 0.05 + 1) * 10, y);
        ctx.lineTo(cx + 34, groundY + 20); ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
    }
    // the clocks stop
    if (st >= 5) {
        const tick = st > 5 || t > 1.4;
        ctx.fillStyle = 'rgba(20,12,8,0.45)'; ctx.fillRect(0, 0, W, H);
        drawClockFace(ctx, W / 2, H / 2 - 40, 120, '#5a3a22', !tick, time * 4);
        if (tick) outlinedText(ctx, '7:42', W / 2, H / 2 + 110, 36, '#ffe066');
    }
    // old-photo look: brown tint, dark edges, little scratches
    ctx.fillStyle = 'rgba(112,66,20,0.22)'; ctx.fillRect(0, 0, W, H);
    const v = ctx.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 620);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(20,10,0,0.75)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,240,200,0.12)';
    for (let i = 0; i < 4; i++) ctx.fillRect(((time * 400 + i * 260) % W), 0, 1.5, H);
    outlinedText(ctx, 'FLASHBACK', 70, 28, 18, '#ffe9b0');
}
