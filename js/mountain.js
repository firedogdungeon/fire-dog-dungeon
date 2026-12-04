// ============================================================
//  MOUNTAIN.JS - MT. MUSHROOM!
//
//  Granny's letter said: "An old friend in the mountains can
//  hide you." So up you go. Snow on the ground, fire in the sky.
//
//  THE MOUNTAIN      - a big region to roam (open world rules:
//                      you can always run away from monsters)
//  MOSSBEARD'S HOLLOW - the secret hideout inside the mountain
//  THE FIRE-SKI RUN  - the great escape! Ski down the mountain
//                      with Warden Knuckles right behind you.
//
//    #  cliff          .  snow           ,  trail
//    ~  DEEP snow (makes you slow)       m  glowing mushrooms
//    A  burning pine   t  snowy pine     o  boulder
//    O  hot spring (the CHECKPOINT is next to it)
//    W  a WANTED poster (ENTER to tear it down)
//    Y  signpost       Q  the trail back down to the Wide Open
//    H  the round door into Mossbeard's Hollow
//    T  the ranger's fire tower
//    L  the Summit Lodge (closed)   S  ski rack
//    X  the START of the Fire-Ski Run   V  the chimney back down
//
//  Creatures: s Snowpuff   b Cinderhorn   G one of the Warden's goons
//  People:    1 Ranger Rosa  2 Benny  3 Yeti Kevin  4 Cocoa Carl
//             5 Mrs. Snowberry
//  Secrets:   Z Benny's lost bunny   f the hot spring checkpoint
// ============================================================

const MOUNTAIN_1 = [
    '############################################',
    '####...A.........LLLLLLLL.........A....#####',
    '###..........t...LLLLLLLL..t............####',
    '###...t..........LLLLLLLL...............####',
    '###.......SSS.........$..........t......####',
    '###..A.........X.....................A..####',
    '###.........V..............$............####',
    '####....t..........t...........t.......#####',
    '######.......A.................A....########',
    '############################################',
    '############################################',
    '####################H#########W#############',
    '############A..m...,,,..m..A...$############',
    '##########..m..m...,,,...m..m.....##########',
    '########.....t.....,,,......t.....##########',
    '#######..A...~~....,,,.....~~~...A.#########',
    '######......~~~~...,,,....~~~~......########',
    '#####...s..........,,,..........s....#######',
    '####......t...,,,,,,,,,,,,,,......t...######',
    '####..........,..........b...,.........#####',
    '###...A.......,...t.......A..,.....A....####',
    '###.....~~~...,..........G...,....~~~...####',
    '##W.....~~~~..,,,,,,,,,,,,,,,,.....~~~...W##',
    '##.......~~.........t.........,.........$.##',
    '#####.....................A...,.....b.....##',
    '######.A....s....t............,..........###',
    '#####h#...........~~~~........,,,,,,,,,..###',
    '####3..#....b.....~~~~....t.........,.TT.###',
    '####Z...#..............A............,.TT.1##',
    '####.....,,,,,,,,,,,,,,,,,,,,,,,,,,,,..f.OO#',
    '#####.......,.....t.........A.......,....OO#',
    '######..A...,..........s..........t.,....OO#',
    '#######.....,....~~~.............A..,.....##',
    '######W.....,...~~~~~....b..........,....###',
    '#####.......,....~~~.......t........,...####',
    '####..t.....,,,,,,,,,,,,,,,,,,,,,,,,,.A.####',
    '###......A.......................,......####',
    '###...~~~.........G..........t...,.......###',
    '##...~~~~~.....t......A..........,....s..###',
    '##.....~~.......................,,..~~~..W##',
    '###..........b.....,,,,,,,,,,,,,,..~~~~...##',
    '####W....A.........,....A..............t.###',
    '####...............,.......t.............###',
    '#####.....t........,...G..........A....#####',
    '######.............,.....IIIIIII......######',
    '#######...A........,.....IIIIIIIt...########',
    '########...........,.....IIIEIII...#########',
    '#########....4.....,......5........#########',
    '#########..........,.......$...............J',
    '##########...Y....,,,..2...................J',
    '###########.......,P,.............##########',
    '############......,,,.........##############',
    '##############....QQQ.....##################',
    '############################################'
];

// MOSSBEARD'S HOLLOW (inside the mountain)
//    .  moss floor   c  glowing mushrooms   T  giant mushroom
//    b  moss bed (ENTER = free nap)   K  an ANCIENT CARVING
//    U  the chimney up to the summit (roots block it at first)
//    X  the front door   M  Mossbeard
const HOLLOW_1 = [
    '########K###U#######',
    '#c.....c.......c...#',
    '#.bb.............bb#',
    '#..........M.......#',
    '#c...T........T...c#',
    '#..................#',
    '#........P.........#',
    '#c................c#',
    '#########XX#########',
];

const MOUNT_PEOPLE = { 1: 'rosa', 2: 'benny', 3: 'kevin', 4: 'carl', 5: 'snowberry' };

// ------------------------------------------------------------
// how the mountain looks
function drawCliff(ctx, L, tx, ty, px, py, v) {
    ctx.fillStyle = '#2a2b38';
    ctx.fillRect(px, py, TILE, TILE);
    if (v % 4 === 0) { ctx.fillStyle = '#e8eef7'; ctx.fillRect(px + (v % 20) + 4, py + 6 + (v % 9), 10, 3); }  // snow in the cracks
    const below = L.tile(tx, ty + 1);
    if ('#WRKLT'.includes(below) || below === 'H') return;
    const fy = py + TILE * 0.45;
    ctx.fillStyle = '#5b6072'; ctx.fillRect(px, fy, TILE, TILE * 0.55);
    ctx.fillStyle = '#eef3fa'; ctx.fillRect(px, fy - 2, TILE, 6);                // snow on the ledge
    ctx.beginPath(); ctx.arc(px + 12 + (v % 20), fy + 3, 5, 0, Math.PI); ctx.fill();   // an icicle-y lump
    ctx.fillStyle = '#474b5c'; ctx.fillRect(px + (v % 3) * 12 + 4, fy + 12, 12, 3);
}

function drawSnow(ctx, px, py, v) {
    ctx.fillStyle = ['#dbe4ef', '#d8e1ec', '#dee7f1', '#d5dfea'][v % 4];
    ctx.fillRect(px, py, TILE, TILE);
    if (v % 5 === 0) circle(ctx, px + (v % 30) + 8, py + ((v >> 3) % 30) + 8, 2, '#ffffff');
    if (v % 7 === 0) { ctx.fillStyle = 'rgba(120,90,80,0.25)'; ctx.fillRect(px + (v % 28) + 6, py + ((v >> 4) % 28) + 6, 3, 3); }   // a speck of ash
}

function drawPine(ctx, px, py, time, v, burning) {
    ellipse(ctx, px + 24, py + 42, 16, 5, 'rgba(0,0,0,0.25)');
    ctx.fillStyle = '#5a3a22'; ctx.fillRect(px + 21, py + 30, 6, 14);
    const greens = burning ? ['#2c4a32', '#365a3a', '#40683f'] : ['#2f5a3c', '#3a6b45', '#467a4f'];
    for (let i = 0; i < 3; i++) {
        const w = 22 - i * 5, y = py + 32 - i * 11;
        ctx.fillStyle = greens[i];
        ctx.beginPath(); ctx.moveTo(px + 24 - w, y); ctx.lineTo(px + 24, y - 16); ctx.lineTo(px + 24 + w, y); ctx.fill();
        if (!burning) { ctx.fillStyle = '#f2f6fb'; ctx.beginPath(); ctx.moveTo(px + 24 - w * 0.5, y - 8); ctx.lineTo(px + 24, y - 16); ctx.lineTo(px + 24 + w * 0.5, y - 8); ctx.fill(); }
    }
    if (burning) {
        const g = 0.8 + Math.sin(time * 9 + v) * 0.2;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, px + 24, py - 4, 26, `rgba(255,120,40,${0.18 * g})`);
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = '#ff9f1c';
        ctx.beginPath(); ctx.moveTo(px + 14, py + 4); ctx.quadraticCurveTo(px + 24, py - 26 - g * 6, px + 34, py + 4); ctx.fill();
        ctx.fillStyle = '#ffe066';
        ctx.beginPath(); ctx.moveTo(px + 19, py + 4); ctx.quadraticCurveTo(px + 24, py - 12 - g * 4, px + 29, py + 4); ctx.fill();
    }
}

const MOUNT_THEME = {
    tileChars: '#.,~AtoOWRYQHLSXVTmIEJ',
    solid: '#AtoOWRYLSXTI',
    floor: '.',
    groundChars: '.,',

    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#') {
            drawCliff(ctx, L, tx, ty, px, py, v);
            // ...melting: ICICLES along the bottom edge, dripping
            if (L.tile(tx, ty + 1) !== '#' && v % 2 === 0) {
                ctx.fillStyle = 'rgba(210,235,255,0.85)';
                for (let k = 0; k < 3; k++) { const ix = px + 8 + k * 15 + (v % 5), len = 7 + ((v >> k) % 8); ctx.beginPath(); ctx.moveTo(ix - 3, py + TILE - 2); ctx.lineTo(ix + 3, py + TILE - 2); ctx.lineTo(ix, py + TILE - 2 + len); ctx.fill(); }
                const dq = ((time * 0.9 + v * 0.13) % 1); circle(ctx, px + 23 + (v % 5), py + TILE + 6 + dq * 26, 1.8, `rgba(150,200,255,${1 - dq})`);
            }
            return;
        }
        if (t === 'W' || t === 'R') { drawCliff(ctx, L, tx, ty, px, py, v); WIDE_THEME.drawPoster(ctx, px, py, t === 'R', v); return; }
        if (t === 'H') { drawCliff(ctx, L, tx, ty, px, py, v); this.drawHollowDoor(ctx, px, py, time); return; }
        if (t === 'T') { if (L.tile(tx - 1, ty) !== 'T' && L.tile(tx, ty - 1) !== 'T') this.drawTower(ctx, px, py, time); return; }
        if (t === 'L') { if (L.tile(tx - 1, ty) !== 'L' && L.tile(tx, ty - 1) !== 'L') this.drawLodge(ctx, L, tx, ty, px, py, time); return; }
        if (t === 'I') {
            WIDE_THEME.drawInn(ctx, L, tx, ty, px, py, time, v);
            if (L.tile(tx, ty - 1) !== 'I') { ctx.fillStyle = '#f2f6fb'; ctx.fillRect(px, py, TILE, 9); }      // snow on the roof
            return;
        }
        if (t === 'E') { this.drawInnDoor(ctx, px, py, time); return; }

        // ---- the ground ----
        if (t === ',' || t === 'Q' || t === 'J') {
            ctx.fillStyle = ['#bdb2a4', '#b8ad9f', '#c2b7a9'][v % 3];
            ctx.fillRect(px, py, TILE, TILE);
            if (v % 3 === 0) circle(ctx, px + (v % 34) + 6, py + ((v >> 4) % 34) + 6, 2.5, '#a39784');
        } else if (t === '~') {
            ctx.fillStyle = '#f3f7fc'; ctx.fillRect(px, py, TILE, TILE);
            ellipse(ctx, px + 14 + (v % 12), py + 30, 14, 6, '#ffffff');
            ellipse(ctx, px + 32, py + 16 + (v % 10), 12, 5, '#e6eef8');
        } else {
            drawSnow(ctx, px, py, v);
            // ...but it's MELTING. The sky is on fire, after all.
            const mh = (Math.imul(v ^ (v >>> 15), 2246822519) >>> 0) >>> 8;      // (a well-mixed number, so the melt looks random)
            if (mh % 9 === 1) { ctx.fillStyle = 'rgba(150,135,118,0.75)'; ctx.beginPath(); ctx.ellipse(px + 16 + (v % 14), py + 22 + (v % 10), 12, 7, (v % 3) * 0.4, 0, 7); ctx.fill(); }        // bare wet ground showing through
            if (mh % 8 === 3) {                                                                                                                                              // a slushy puddle (with the fire reflected in it)
                ellipse(ctx, px + 24, py + 30, 15, 6, 'rgba(120,150,180,0.55)');
                ellipse(ctx, px + 20 + Math.sin(time * 2 + v) * 3, py + 29, 6, 2, `rgba(255,150,60,${0.35 + Math.sin(time * 3 + v) * 0.15})`);
            }
            if (mh % 15 === 6) { for (let k = 0; k < 3; k++) { const q = (time * 0.35 + k / 3 + v * 0.07) % 1; circle(ctx, px + 24 + Math.sin(q * 6 + v) * 5, py + 30 - q * 34, 4 + q * 5, `rgba(255,255,255,${0.28 * (1 - q)})`); } }   // steam wisps
            ctx.fillStyle = 'rgba(255,140,60,0.08)'; ctx.fillRect(px, py, TILE, TILE);                                                                                 // the orange glow of the sky on everything
        }
        if (t === ',' && v % 6 === 0) { ellipse(ctx, px + 22, py + 26, 13, 5, 'rgba(110,130,150,0.5)'); ellipse(ctx, px + 18, py + 25, 5, 1.6, 'rgba(255,150,60,0.35)'); }    // muddy melt-water on the trail
        if ('#WRH'.includes(L.tile(tx, ty - 1))) { ctx.fillStyle = 'rgba(30,40,70,0.25)'; ctx.fillRect(px, py, TILE, 10); }

        // ---- things on the ground ----
        if (t === 'A' || t === 't') drawPine(ctx, px, py, time, v, t === 'A');
        if (t === 'o') this.drawBoulder(ctx, px, py, v);
        if (t === 'O') this.drawSpring(ctx, L, tx, ty, px, py, time);
        if (t === 'm') WIDE_THEME.drawMushrooms(ctx, px, py, time, v);
        if (t === 'Y') WIDE_THEME.drawSignpost(ctx, px, py);
        if (t === 'Q' && L.tile(tx - 1, ty) === 'Q' && L.tile(tx + 1, ty) === 'Q') this.drawTrailDown(ctx, px, py, time);
        if (t === 'S') this.drawSkiRack(ctx, px, py);
        if (t === 'J' && L.tile(tx, ty - 1) !== 'J') { const b = Math.sin(time * 4) * 4; ctx.fillStyle = 'rgba(255,224,102,0.85)'; ctx.beginPath(); ctx.moveTo(px + 14 + b, py + 34); ctx.lineTo(px + 14 + b, py + 58); ctx.lineTo(px + 30 + b, py + 46); ctx.fill(); outlinedText(ctx, 'TRAIN STATION (to Clockville)', px - 10, py + 16, 12, '#ffe066', 'right'); }
        if (t === 'X') this.drawStartGate(ctx, px, py, time);
        if (t === 'V') this.drawChimneyHole(ctx, px, py, time);
    },

    drawInnDoor(ctx, px, py, time) {
        ctx.fillStyle = '#7a5236'; ctx.fillRect(px, py, TILE, TILE);
        rrect(ctx, px + 10, py + 10, 28, 38, 4, '#3a2414');
        ctx.fillStyle = `rgba(255,210,120,${0.75 + Math.sin(time * 3) * 0.15})`; ctx.fillRect(px + 14, py + 14, 20, 30);
        rrect(ctx, px - 50, py - 36, TILE + 100, 26, 6, '#2b1d12');
        rrect(ctx, px - 48, py - 34, TILE + 96, 22, 5, '#5a8ab8');
        outlinedText(ctx, 'THE SNOWCAP INN', px + 24, py - 23, 14, '#ffffff');
    },

    drawBoulder(ctx, px, py, v) {
        ellipse(ctx, px + 24, py + 38, 20, 6, 'rgba(0,0,0,0.25)');
        ellipse(ctx, px + 24, py + 26, 20, 16, '#7b8090');
        ellipse(ctx, px + 20, py + 16, 14, 6, '#f2f6fb');
    },

    drawSpring(ctx, L, tx, ty, px, py, time) {
        ctx.fillStyle = '#3d8fa0'; ctx.fillRect(px, py, TILE, TILE);
        for (let i = 0; i < 3; i++) {
            const y = py + ((i * 17 + time * 12 + tx * 7) % TILE);
            ctx.fillStyle = 'rgba(200,250,255,0.25)'; ctx.fillRect(px + 6 + i * 12, y, 10, 2);
        }
        ctx.fillStyle = '#8a8fa0';     // stones around the edge
        if (L.tile(tx - 1, ty) !== 'O') ctx.fillRect(px, py, 5, TILE);
        if (L.tile(tx + 1, ty) !== 'O') ctx.fillRect(px + TILE - 5, py, 5, TILE);
        if (L.tile(tx, ty - 1) !== 'O') ctx.fillRect(px, py, TILE, 5);
        if (L.tile(tx, ty + 1) !== 'O') ctx.fillRect(px, py + TILE - 5, TILE, 5);
    },

    drawTrailDown(ctx, px, py, time) {
        ellipse(ctx, px + 24, py + 30, 60, 18, '#2a1f18');
        const bob = Math.sin(time * 4) * 4;
        ctx.fillStyle = 'rgba(255,224,102,0.85)';
        ctx.beginPath(); ctx.moveTo(px + 12, py + 6 + bob); ctx.lineTo(px + 36, py + 6 + bob); ctx.lineTo(px + 24, py + 22 + bob); ctx.fill();
        outlinedText(ctx, 'TO THE WIDE OPEN', px + 24, py - 6, 12, '#ffe066');
    },

    drawHollowDoor(ctx, px, py, time) {
        ellipse(ctx, px + 24, py + 30, 22, 26, '#2f4a2a');
        ellipse(ctx, px + 24, py + 32, 16, 20, '#6a4a2a');
        ctx.fillStyle = '#4a3220'; ctx.fillRect(px + 23, py + 14, 2, 36);
        circle(ctx, px + 32, py + 34, 2.5, '#ffd23f');
        const g = 0.7 + Math.sin(time * 2) * 0.3;
        for (const [ox, oy, c] of [[-20, 6, '120,255,170'], [18, 0, '120,200,255'], [-14, -14, '255,120,200']]) {
            circle(ctx, px + 24 + ox, py + 24 + oy, 6, `rgba(${c},${0.55 + g * 0.35})`);
        }
    },

    drawTower(ctx, px, py, time) {
        // the ranger's fire tower: four legs and a little cabin on top (2x2 tiles)
        for (let i = 0; i < 4; i++) drawSnow(ctx, px + (i % 2) * TILE, py + Math.floor(i / 2) * TILE, tileHash(i, 7));
        ellipse(ctx, px + 48, py + 90, 40, 8, 'rgba(0,0,0,0.25)');
        ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(px + 14, py + 92); ctx.lineTo(px + 26, py + 10); ctx.moveTo(px + 82, py + 92); ctx.lineTo(px + 70, py + 10);
        ctx.moveTo(px + 18, py + 62); ctx.lineTo(px + 78, py + 62); ctx.moveTo(px + 22, py + 36); ctx.lineTo(px + 74, py + 36);
        ctx.stroke();
        rrect(ctx, px + 12, py - 34, 72, 44, 4, '#8a5a32');
        ctx.fillStyle = `rgba(255,200,110,${0.7 + Math.sin(time * 2) * 0.1})`; ctx.fillRect(px + 20, py - 26, 56, 20);
        ctx.fillStyle = '#5a2e2a';
        ctx.beginPath(); ctx.moveTo(px + 4, py - 34); ctx.lineTo(px + 48, py - 58); ctx.lineTo(px + 92, py - 34); ctx.fill();
        ctx.fillStyle = '#f2f6fb'; ctx.fillRect(px + 20, py - 50, 56, 5);
        outlinedText(ctx, 'FIRE WATCH', px + 48, py - 16, 10, '#5a2e2a');
    },

    drawLodge(ctx, L, tx, ty, px, py, time) {
        let w = 0; while (L.tile(tx + w, ty) === 'L') w++;
        let h = 0; while (L.tile(tx, ty + h) === 'L') h++;
        const W = w * TILE, H = h * TILE;
        for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) drawSnow(ctx, px + i * TILE, py + j * TILE, tileHash(tx + i, ty + j));
        rrect(ctx, px + 6, py + 40, W - 12, H - 40, 4, '#7a5236');
        ctx.fillStyle = '#5a3a22';
        for (let i = 0; i < 6; i++) ctx.fillRect(px + 6, py + 50 + i * 15, W - 12, 2);
        ctx.fillStyle = '#4a2420';
        ctx.beginPath(); ctx.moveTo(px - 6, py + 44); ctx.lineTo(px + W / 2, py - 14); ctx.lineTo(px + W + 6, py + 44); ctx.fill();
        ctx.fillStyle = '#f2f6fb';
        ctx.beginPath(); ctx.moveTo(px + 30, py + 26); ctx.lineTo(px + W / 2, py - 10); ctx.lineTo(px + W - 30, py + 26); ctx.fill();
        for (let i = 0; i < 4; i++) {
            const wx = px + 30 + i * (W - 80) / 3;
            rrect(ctx, wx, py + 70, 30, 26, 3, '#2b1d12');
            ctx.fillStyle = '#3a4a5a'; ctx.fillRect(wx + 3, py + 73, 24, 20);
        }
        rrect(ctx, px + W / 2 - 18, py + H - 46, 36, 46, 3, '#3a2414');
        rrect(ctx, px + W / 2 - 90, py + 44, 180, 22, 5, '#2b1d12');
        outlinedText(ctx, 'SUMMIT LODGE  -  CLOSED (FIRE)', px + W / 2, py + 55, 12, '#ffd0a8');
    },

    drawSkiRack(ctx, px, py) {
        ctx.fillStyle = '#6a4a2a'; ctx.fillRect(px + 2, py + 18, 44, 5); ctx.fillRect(px + 4, py + 18, 4, 26); ctx.fillRect(px + 40, py + 18, 4, 26);
        const cols = ['#ff4d3a', '#2f80ed', '#ffd23f', '#27ae60'];
        for (let i = 0; i < 4; i++) { ctx.fillStyle = cols[i]; ctx.fillRect(px + 10 + i * 8, py - 6, 4, 46); }
    },

    drawStartGate(ctx, px, py, time) {
        ctx.fillStyle = '#6a4a2a'; ctx.fillRect(px - 20, py - 10, 6, 54); ctx.fillRect(px + 62, py - 10, 6, 54);
        rrect(ctx, px - 26, py - 30, 100, 24, 4, '#c0392b');
        outlinedText(ctx, 'FIRE-SKI RUN', px + 24, py - 18, 12, '#ffe066');
        for (let i = 0; i < 5; i++) {
            ctx.fillStyle = i % 2 ? '#ffe066' : '#ff4d3a';
            const fx = px - 14 + i * 16;
            ctx.beginPath(); ctx.moveTo(fx, py - 6); ctx.lineTo(fx + 12, py - 6); ctx.lineTo(fx + 6, py + 4 + Math.sin(time * 6 + i) * 2); ctx.fill();
        }
        const bob = Math.sin(time * 5) * 3;
        ctx.fillStyle = 'rgba(255,224,102,0.85)';
        ctx.beginPath(); ctx.moveTo(px + 14, py + 50 + bob); ctx.lineTo(px + 34, py + 50 + bob); ctx.lineTo(px + 24, py + 38 + bob); ctx.fill();
    },

    drawChimneyHole(ctx, px, py, time) {
        ellipse(ctx, px + 24, py + 26, 20, 14, '#140f0a');
        ctx.strokeStyle = '#5a7a3a'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(px + 24, py + 26, 20, 14, 0, 0, Math.PI * 2); ctx.stroke();
        outlinedText(ctx, 'DOWN', px + 24, py - 4 + Math.sin(time * 4) * 3, 11, '#9be7ff');
    },
};

// ------------------------------------------------------------
// the inside of Mossbeard's Hollow
const HOLLOW_THEME = {
    tileChars: '#.cTbKUuX',
    solid: '#TbKu',
    floor: '.',
    groundChars: '.c',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if ('#Kuu'.includes(t) || t === 'u') {
            ctx.fillStyle = '#1f1a14'; ctx.fillRect(px, py, TILE, TILE);
            const below = L.tile(tx, ty + 1);
            if (!'#KuU'.includes(below) && ty < L.h - 1) {
                const fy = py + TILE * 0.35;
                ctx.fillStyle = '#4a3a2a'; ctx.fillRect(px, fy, TILE, TILE * 0.65);
                ctx.strokeStyle = '#6a8a3a'; ctx.lineWidth = 3;     // roots growing down the wall
                ctx.beginPath(); ctx.moveTo(px + (v % 30) + 8, fy); ctx.quadraticCurveTo(px + (v % 20) + 4, fy + 14, px + (v % 30) + 12, fy + 28); ctx.stroke();
            }
            if (t === 'K') this.drawCarving5(ctx, px, py, time);
            if (t === 'u') this.drawRoots(ctx, px, py);
            return;
        }
        // mossy floor
        ctx.fillStyle = ['#3a4a2a', '#36462a', '#3e4e2e'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        if (v % 4 === 0) circle(ctx, px + (v % 30) + 8, py + ((v >> 3) % 30) + 8, 3, '#4e6a36');
        if (L.tile(tx, ty - 1) === '#') { ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(px, py, TILE, 8); }
        if (t === 'c') WIDE_THEME.drawMushrooms(ctx, px, py, time, v);
        if (t === 'T') WIDE_THEME.drawBigMushroom(ctx, px, py, time, v);
        if (t === 'b') {                                   // a cozy moss bed
            rrect(ctx, px + 2, py + 10, TILE - 4, 32, 10, '#5a8a3a');
            rrect(ctx, px + 6, py + 12, 18, 12, 6, '#8ab86a');
        }
        if (t === 'U') {                                   // the chimney: a tunnel going UP
            ctx.fillStyle = '#140f0a'; ctx.fillRect(px + 6, py, TILE - 12, TILE);
            const bob = Math.sin(time * 5) * 3;
            ctx.fillStyle = 'rgba(155,231,255,0.85)';
            ctx.beginPath(); ctx.moveTo(px + 14, py + 30 + bob); ctx.lineTo(px + 34, py + 30 + bob); ctx.lineTo(px + 24, py + 16 + bob); ctx.fill();
            outlinedText(ctx, 'UP TO THE SUMMIT', px + 24, py + 44, 10, '#9be7ff');
        }
        if (t === 'X') { rrect(ctx, px + 4, py + 10, 40, 30, 4, '#5a3a22'); outlinedText(ctx, 'EXIT', px + 24, py + 25, 11, '#ffe066'); }
    },
    drawRoots(ctx, px, py) {
        ctx.strokeStyle = '#6a8a3a'; ctx.lineWidth = 5;
        for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(px + 6 + i * 12, py + 4); ctx.quadraticCurveTo(px + 24, py + 30, px + 42 - i * 12, py + 46); ctx.stroke(); }
    },
    // the fire dog on a mountaintop... and the SKY above it, cracked open like an egg
    drawCarving5(ctx, px, py, time) {
        const glow = 0.25 + Math.sin(time * 2) * 0.12;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, px + 24, py + 26, 26, `rgba(255,200,120,${glow * 0.4})`);
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = `rgba(255,210,150,${0.5 + glow})`; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(px + 8, py + 44); ctx.lineTo(px + 24, py + 28); ctx.lineTo(px + 40, py + 44); ctx.stroke();   // the mountain
        ctx.beginPath(); ctx.ellipse(px + 24, py + 25, 3, 2, 0, 0, 7); ctx.stroke();                                            // the little dog on top
        ctx.beginPath(); ctx.moveTo(px + 6, py + 10); ctx.lineTo(px + 16, py + 12); ctx.lineTo(px + 20, py + 6); ctx.lineTo(px + 26, py + 13);
        ctx.lineTo(px + 31, py + 7); ctx.lineTo(px + 42, py + 10); ctx.stroke();                                                  // the cracked sky
        ctx.beginPath(); ctx.moveTo(px + 24, py + 14); ctx.lineTo(px + 24, py + 21); ctx.stroke();
    },
};

// ------------------------------------------------------------
// SNOWPUFF: a grumpy little snowball creature. It's grumpy because
// the snow keeps MELTING. It throws snowballs that make you SLOW.
class SnowShot extends Shot {
    constructor(x, y, a) { super(x, y, a, { speed: 250, team: 'bad', damage: 1, kind: 'snow', r: 8, life: 2.5, color: '#ffffff' }); }
    update(dt, game) {
        const p = game.player;
        const hitYou = p.hp > 0 && p.invuln <= 0 && dist(this, p) < p.r + this.r - 2;
        super.update(dt, game);
        if (this.dead && hitYou) { p.slowT = 1.6; FloatText.add(p.x, p.y - 56, 'BRRR!', '#cfe8ff', 14); }
    }
    draw(ctx) {
        circle(ctx, this.x, this.y, this.r, '#ffffff');
        circle(ctx, this.x - 2, this.y - 2, this.r * 0.4, '#e6eef8');
    }
}
class Snowpuff extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 15; this.hp = this.maxHp = 3;
        this.coinDrop = [1, 3];
        this.throwCD = rand(1, 2.5); this.windup = 0; this.hop = 0; this.lookA = 0;
    }
    update(dt, game) {
        this.noticePlayer(game, 360);
        const p = game.player;
        this.lookA = angleTo(this, p);
        this.hop -= dt;
        if (this.windup > 0) {
            this.vx = this.vy = 0;
            this.windup -= dt;
            if (this.windup <= 0) { game.shots.push(new SnowShot(this.x, this.y - 8, angleTo(this, p))); Sound.play('swing'); this.throwCD = rand(1.8, 2.6); }
        } else if (this.aggro) {
            this.throwCD -= dt;
            const d = dist(this, p);
            if (this.throwCD <= 0 && d < 380) this.windup = 0.55;
            else if (this.hop <= 0) {
                const a = d < 170 ? this.lookA + Math.PI + rand(-0.6, 0.6) : this.lookA + rand(-1, 1);   // keeps its distance
                this.vx = Math.cos(a) * 120; this.vy = Math.sin(a) * 120; this.hop = 0.6;
            }
        } else if (this.hop <= 0) { const a = rand(0, 7); this.vx = Math.cos(a) * 40; this.vy = Math.sin(a) * 40; this.hop = 1.5; }
        const slow = Math.exp(-3 * dt); this.vx *= slow; this.vy *= slow;
        this.physics(dt, game);
    }
    draw(ctx, time) {
        const b = this.windup > 0 ? 3 : Math.sin(this.t * 7) * 1.5;
        ellipse(ctx, this.x, this.y + 13, 14, 4, 'rgba(0,0,0,0.25)');
        circle(ctx, this.x, this.y + 2 + b * 0.3, 15, '#f4f8fc');
        circle(ctx, this.x - 5, this.y - 4, 5, '#ffffff');
        ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 2;                           // twig arms
        const raise = this.windup > 0 ? -12 : 0;
        ctx.beginPath(); ctx.moveTo(this.x - 13, this.y); ctx.lineTo(this.x - 24, this.y - 8 + raise); ctx.moveTo(this.x + 13, this.y); ctx.lineTo(this.x + 24, this.y - 8); ctx.stroke();
        if (this.windup > 0) circle(ctx, this.x - 25, this.y - 21, 6, '#ffffff');   // the snowball, ready to throw!
        const ex = Math.cos(this.lookA) * 2, ey = Math.sin(this.lookA) * 1.5;
        ctx.fillStyle = '#1b1b2f'; ctx.fillRect(this.x - 7 + ex, this.y - 6 + ey, 4, 4); ctx.fillRect(this.x + 3 + ex, this.y - 6 + ey, 4, 4);
        ctx.strokeStyle = '#1b1b2f'; ctx.lineWidth = 2;                          // grumpy eyebrows
        ctx.beginPath(); ctx.moveTo(this.x - 9, this.y - 11); ctx.lineTo(this.x - 3, this.y - 9); ctx.moveTo(this.x + 9, this.y - 11); ctx.lineTo(this.x + 3, this.y - 9); ctx.stroke();
        circle(ctx, this.x - 9, this.y, 2.5, 'rgba(255,120,60,0.6)'); circle(ctx, this.x + 9, this.y, 2.5, 'rgba(255,120,60,0.6)');   // warm cheeks (it's MELTING)
        ctx.fillStyle = '#ff9f1c'; ctx.beginPath(); ctx.moveTo(this.x, this.y - 2); ctx.lineTo(this.x + 9, this.y); ctx.lineTo(this.x, this.y + 2); ctx.fill();   // carrot nose
        if (this.windup > 0) outlinedText(ctx, '!', this.x, this.y - 40, 22, '#9be7ff');
        this.drawFlash(ctx, 16, 16);
    }
}

// CINDERHORN: a mountain goat with glowing hot horns. It CHARGES
// in a straight line (watch for the red line!) and gets dizzy if
// it bonks into something. Just like a Grumblestone... but a goat.
class Cinderhorn extends Grumblestone {
    constructor(x, y) { super(x, y); this.r = 19; this.hp = this.maxHp = 5; this.coinDrop = [2, 3]; this.face = 1; }
    update(dt, game) {
        super.update(dt, game);
        const vx = this.state === 'windup' ? Math.cos(this.chargeA) : this.vx;
        if (Math.abs(vx) > 0.1) this.face = vx > 0 ? 1 : -1;
    }
    draw(ctx, time) {
        const x = this.x + (this.state === 'windup' ? Math.sin(time * 60) * 2 : 0), y = this.y, f = this.face;
        if (this.state === 'windup') {                     // the red line = where it's going to charge
            ctx.strokeStyle = `rgba(255,60,40,${0.35 + Math.sin(time * 20) * 0.2})`; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(this.x + Math.cos(this.chargeA) * 300, this.y + Math.sin(this.chargeA) * 300); ctx.stroke();
        }
        ellipse(ctx, this.x, y + 17, 20, 5, 'rgba(0,0,0,0.3)');
        const step = this.state === 'charge' ? Math.sin(time * 30) * 4 : Math.sin(this.t * 5) * 2;
        ctx.fillStyle = '#5a5560';
        for (const [lx, s] of [[-12, step], [-5, -step], [6, step], [13, -step]]) ctx.fillRect(x + lx * f - 2, y + 4 + s * 0.3, 4, 12);
        ellipse(ctx, x, y, 19, 12, '#e8e4dc');            // fluffy body
        ellipse(ctx, x - 4 * f, y - 4, 12, 6, '#f6f3ee');
        ellipse(ctx, x + 18 * f, y - 10, 8, 7, '#d8d2c8');  // head
        ctx.fillStyle = '#c9c0b0'; ctx.beginPath(); ctx.moveTo(x + 22 * f, y - 4); ctx.lineTo(x + 26 * f, y + 4); ctx.lineTo(x + 20 * f, y - 2); ctx.fill();   // beard
        const hot = this.state === 'windup' || this.state === 'charge';
        ctx.strokeStyle = hot ? '#ffe066' : '#ff8c3a'; ctx.lineWidth = 4; ctx.lineCap = 'round';   // glowing horns
        ctx.beginPath(); ctx.moveTo(x + 15 * f, y - 15); ctx.quadraticCurveTo(x + 8 * f, y - 30, x + 2 * f, y - 22); ctx.stroke();
        if (hot) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, x + 8 * f, y - 24, 14, 'rgba(255,140,40,0.3)'); ctx.globalCompositeOperation = 'source-over'; }
        circle(ctx, x + 20 * f, y - 12, 2, hot ? '#ff5e3a' : '#1b1b2f');
        if (this.state === 'windup') outlinedText(ctx, '!', x, y - 44, 26, '#ff5e3a');
        if (this.state === 'dizzy') drawDizzyStars(ctx, x, y - 34, time);
        this.drawFlash(ctx, 20, 14);
    }
}

// ------------------------------------------------------------
// FLUFFERNUTTER, Benny's lost bunny
function drawBunny(ctx, x, y, time, facing = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(facing, 1);
    ellipse(ctx, 0, 7, 10, 3, 'rgba(0,0,0,0.25)');
    const hop = Math.abs(Math.sin(time * 5)) * 2;
    ellipse(ctx, 0, -hop, 9, 7, '#ffffff');
    circle(ctx, 8, -5 - hop, 5.5, '#ffffff');
    ellipse(ctx, 6, -14 - hop, 2, 6, '#ffffff'); ellipse(ctx, 10, -14 - hop, 2, 6, '#ffffff');
    ellipse(ctx, 6, -14 - hop, 1, 4, '#ffb3c8'); ellipse(ctx, 10, -14 - hop, 1, 4, '#ffb3c8');
    circle(ctx, 10, -6 - hop, 1.2, '#1b1b2f'); circle(ctx, 13, -4 - hop, 1, '#ff8fa3');
    circle(ctx, -9, -2 - hop, 3, '#f2f2f2');
    ctx.restore();
}
class BunnyThing {
    constructor(x, y, home) { this.x = x; this.y = y; this.r = 9; this.home = home; this.t = rand(0, 5); this.isBunny = true; }
    update(dt) { this.t += dt; if (this.home) { this.x = this.home.x + Math.sin(this.t * 0.6) * 18; this.y = this.home.y + 6; } }
    draw(ctx, time) { drawBunny(ctx, this.x, this.y, time, this.home && Math.cos(this.t * 0.6) < 0 ? -1 : 1); }
}

// Cocoa Carl and his hot cocoa cart
class CocoaCarl extends NPC {
    constructor(x, y) { super(x, y, 'carl'); }
    draw(ctx, time) {
        super.draw(ctx, time);
        rrect(ctx, this.x + 16, this.y - 8, 34, 20, 3, '#8a4a2a');
        ctx.fillStyle = '#f2efe6'; ctx.fillRect(this.x + 16, this.y - 4, 34, 3);
        circle(ctx, this.x + 20, this.y + 14, 4, '#222'); circle(ctx, this.x + 46, this.y + 14, 4, '#222');
        rrect(ctx, this.x + 24, this.y - 22, 16, 14, 3, '#c0392b');
        for (let i = 0; i < 2; i++) {     // steam!
            const s = (time * 0.8 + i * 0.5) % 1;
            circle(ctx, this.x + 30 + i * 6 + Math.sin(time * 3 + i) * 3, this.y - 26 - s * 22, 3 + s * 3, `rgba(255,255,255,${0.5 * (1 - s)})`);
        }
        outlinedText(ctx, 'HOT COCOA', this.x + 33, this.y + 2, 7, '#ffe066');
    }
}

// Old Mossbeard... who can grow up out of the ground!
class MossNPC extends NPC {
    constructor(x, y) { super(x, y, 'mossbeard'); this.rise = 1; }
    update(dt, game) { if (this.rise >= 1) super.update(dt, game); else this.t += dt; }
    draw(ctx, time) {
        if (this.rise <= 0) return;
        const sink = (1 - this.rise) * 64;
        ctx.save();
        ctx.beginPath(); ctx.rect(this.x - 50, this.y - 120, 100, 132); ctx.clip();
        drawPerson(ctx, this.x, this.y + sink, this.look, { facing: this.facing, noShadow: this.rise < 1 });
        // little mushrooms growing on his shoulders
        circle(ctx, this.x - 13, this.y - 30 + sink, 4, '#9be7ff'); circle(ctx, this.x + 14, this.y - 32 + sink, 3, '#b6ff9e');
        ctx.restore();
        if (this.rise < 1) ellipse(ctx, this.x, this.y + 10, 24 * this.rise + 8, 6, 'rgba(90,140,60,0.8)');
    }
}

// ============================================================
// MT. MUSHROOM - the rules for this place
const MOUNT_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'mountain',
    music: 'mountain',

    spot(game, key) {
        const L = game.level, s = game.mountSpots;
        if (key === 'base' && s.down) return { x: s.down.x, y: s.down.y - TILE * 2 };
        if (key === 'hollow' && s.door) return { x: s.door.x, y: s.door.y + TILE * 1.2 };
        if (key === 'summit' && s.chimney) return { x: s.chimney.x + TILE * 1.2, y: s.chimney.y + TILE * 0.6 };
        if (key === 'spring' && s.spring) return { x: s.spring.x, y: s.spring.y + TILE };
        if (key === 'inn' && s.inn) return { x: s.inn.x, y: s.inn.y + TILE };
        if (key === 'road' && s.road) return { x: s.road.x - TILE * 1.5, y: s.road.y };
        return null;
    },

    setup(game) {
        const L = game.level = new Level(MOUNTAIN_1, MOUNT_THEME);
        const pr = game.progress;
        game.carrying = !!pr.carryBunny;
        game.posterSpots = [];
        const s = game.mountSpots = {};
        const downs = [];
        for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) {
            const t = L.tiles[ty][tx], x = (tx + 0.5) * TILE, y = (ty + 0.5) * TILE;
            if (t === 'H') s.door = { x, y };
            if (t === 'V') s.chimney = { x, y };
            if (t === 'X') s.gate = { x, y };
            if (t === 'Y') s.sign = { x, y };
            if (t === 'S') s.rack = { x, y };
            if (t === 'E') s.inn = { x, y };
            if (t === 'J') (s.roads = s.roads || []).push({ tx, ty });
            if (t === 'Q') downs.push({ tx, ty });
            if (t === 'W') {
                const id = `mount:${tx},${ty}`;
                if (pr.posters.includes(id)) L.tiles[ty][tx] = 'R';
                game.posterSpots.push({ x, y, tx, ty, id });
            }
        }
        s.down = tilesCenter(downs);
        if (s.roads) s.road = tilesCenter(s.roads);
        for (const m of L.monsterSpawns) {
            const who = MOUNT_PEOPLE[m.kind];
            if (who === 'carl') { game.npcs.push(new CocoaCarl(m.x, m.y)); continue; }
            if (who) { game.npcs.push(new NPC(m.x, m.y, who)); continue; }
            let e = null;
            switch (m.kind) {
                case 's': e = new Snowpuff(m.x, m.y); break;
                case 'b': e = new Cinderhorn(m.x, m.y); break;
                case 'G': e = new JailGuard(m.x, m.y); e.isGoon = true; break;
                case 'Z': if (!pr.carryBunny && !pr.pets.includes('fluff')) game.npcs.push(new BunnyThing(m.x + 20, m.y, { x: m.x + 20, y: m.y })); break;
                case 'f': s.spring = { x: m.x, y: m.y }; break;
            }
            if (e) { e.home = { x: m.x, y: m.y }; e.countsForGate = false; game.enemies.push(e); }
        }
        // Fluffernutter, back home with Benny
        const benny = game.npcs.find((n) => n.who === 'benny');
        if (benny && pr.pets.includes('fluff')) game.npcs.push(new BunnyThing(benny.x + 30, benny.y, { x: benny.x + 30, y: benny.y }));
        game.pickups = L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
        const start = this.spot(game, game.entry || 'base');
        if (start) L.playerStart = start;
        game.campCheckpoint = this.spot(game, game.entry === 'summit' ? 'summit' : (pr.mountCheck || 'base'));
    },

    onEnter(game) {
        const pr = game.progress;
        if (game.entry === 'summit') {
            if (!pr.done.mountain && !pr.seen.summitArrive) { pr.seen.summitArrive = true; game.save(); Dialog.start(STORY.summitArrive); }
            else game.showBanner('THE SUMMIT', pr.done.mountain ? 'Ski the Fire Run again? Go to the red gate!' : 'Grab some skis! GO GO GO!', 3);
            return;
        }
        if (game.entry === 'skiDone' || game.entry === 'inn' || game.entry === 'road') return;
        const banner = () => game.showBanner('MT. MUSHROOM', pr.seen.hollowArrive ? 'Snow on the ground. Fire in the sky.' : 'Find Granny\'s old friend!', 3);
        if (!pr.seen.mountArrive) { pr.seen.mountArrive = true; game.save(); Dialog.start(STORY.mountArrive, banner); }
        else if (game.entry !== 'hollow') banner();
    },

    retry(game) {
        if (!game.campCheckpoint) return false;
        const old = game.player;
        game.makeHero(game.campCheckpoint);
        game.player.special = old.special;
        for (const a of game.allies) a.teleportTo(game.player);
        for (const e of game.enemies) if (e.home && !e.dead) { e.x = e.home.x; e.y = e.home.y; e.aggro = false; e.goingHome = false; }
        game.shots = [];
        Particles.list = []; FloatText.list = [];
        game.snapCamera();
        game.state = 'play';
        game.showBanner('BACK ON YOUR FEET!', 'Brrr. Shake off the snow!', 2.5);
        return true;
    },

    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, s = game.mountSpots;
        if (game.cinematic) return;
        leashMonsters(game, dt);

        // the Warden's goons spot you!
        for (const e of game.enemies) {
            if (!e.isGoon || e.dizzy || !e.aggro || e.shouted) continue;
            e.shouted = true;
            FloatText.add(e.x, e.y - 50, pick(GOON_SHOUTS), '#ffb347', 16);
            Sound.play('whistle');
            if (!pr.seen.goonSpotted) { pr.seen.goonSpotted = true; Dialog.start(STORY.goonSpotted); return; }
        }
        for (const e of game.enemies) if (e.isGoon && !e.aggro) e.shouted = false;

        // DEEP snow is slow going
        if (L.tileAt(p.x, p.y) === '~') p.slowT = Math.max(p.slowT || 0, 0.1);
        // snow falling... and embers falling. At the same time.
        if (Math.random() < dt * 10) Particles.add({ x: game.cam.x + rand(0, VIEW_W), y: game.cam.y - 10, vx: rand(-20, 20), vy: rand(40, 80), life: 6, size: 2, color: '#ffffff', drag: 0 });
        // steam off the hot spring
        if (s.spring && Math.random() < dt * 6) Particles.add({ x: s.spring.x + rand(30, 110), y: s.spring.y + rand(-20, 60), vy: -30, life: 1.6, size: 6, color: 'rgba(255,255,255,0.35)', drag: 0 });

        // the hot spring = CHECKPOINT
        if (s.spring && dist(p, s.spring) < 120 && pr.mountCheck !== 'spring') {
            pr.mountCheck = 'spring';
            game.campCheckpoint = this.spot(game, 'spring');
            const back = reviveParty(game);
            game.save();
            game.showBanner('CHECKPOINT!', back ? 'Your knocked-out friends are back up!' : 'The hot spring. Toasty toes!', 2.5);
            Sound.play('heart');
        }

        // walk into the Hollow, or back down to the Wide Open
        const tile = L.tileAt(p.x, p.y - 10);
        if (tile === 'H') { game.save(); game.enterArea('hollow'); return; }
        if (L.tileAt(p.x, p.y) === 'E') { game.save(); game.enterArea('snowinn'); return; }
        if (L.tileAt(p.x + 10, p.y) === 'J') {
            if (pr.seen.clockRumor) {      // the Clockville Express (asks first)
                p.x -= 50;
                Choice.open('Board the Clockville Express? (to Clockville)', [{ label: 'Yes, all aboard!', fn: () => { game.save(); game.enterArea('train', 'toClock'); } }, { label: 'Not yet', fn: () => {} }]);
                return;
            }
            p.x -= 30;
            if (!game.roadMsgT || game.time > game.roadMsgT) { game.roadMsgT = game.time + 3; Dialog.start(STORY.clockRoadEarly); }
        }
        if (L.tileAt(p.x, p.y + 8) === 'Q') { game.save(); game.enterArea('wideopen', 'trail'); return; }

        // FAST TRAVEL to Granny's Back Tunnel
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
        const p = game.player, pr = game.progress, s = game.mountSpots;
        game.prompt = null;
        for (const n of game.npcs) {
            if (n.isBunny || !n.who || dist(n, p) > 64) continue;
            game.prompt = { x: n.x, y: n.y - 52, text: 'ENTER = talk' };
            if (Input.hit('enter')) this.talkTo(game, n);
            return;
        }
        const near = (t, r = 80) => t && dist(t, p) < r;
        for (const sp of game.posterSpots) {
            if (pr.posters.includes(sp.id) || !near({ x: sp.x, y: sp.y + TILE * 0.6 }, 70)) continue;
            game.prompt = { x: sp.x, y: sp.y + 50, text: 'ENTER = tear down the poster!' };
            if (Input.hit('enter')) this.tearPoster(game, sp);
            return;
        }
        if (near(s.sign, 70)) {
            game.prompt = { x: s.sign.x, y: s.sign.y - 44, text: 'ENTER = read the sign' };
            if (Input.hit('enter')) Dialog.start(STORY.mountSign);
            return;
        }
        if (near(s.chimney, 60)) {
            game.prompt = { x: s.chimney.x, y: s.chimney.y - 44, text: 'ENTER = climb down to Mossbeard\'s Hollow' };
            if (Input.hit('enter')) { game.save(); game.enterArea('hollow', 'chimney'); }
            return;
        }
        if (near(s.rack, 80) && !pr.done.mountain) {
            game.prompt = { x: s.rack.x, y: s.rack.y - 44, text: 'Skis! Go to the red START gate!' };
            return;
        }
        if (near(s.gate, 90)) {
            game.prompt = { x: s.gate.x, y: s.gate.y + 56, text: pr.done.mountain ? 'ENTER = ski the Fire Run again!' : 'ENTER = grab skis and GO!' };
            if (Input.hit('enter')) {
                if (!pr.done.mountain) Dialog.start(STORY.skiIntro, () => Ski.start(game, true));
                else {
                    const best = pr.skiBest ? `  (your best: ${Ski.timeText(pr.skiBest)})` : '';
                    Choice.open('Ski the Fire-Ski Run again?' + best, [
                        { label: 'GO! (the Warden is coming too)', fn: () => Ski.start(game, false) },
                        { label: 'Not right now', fn: () => {} },
                    ]);
                }
            }
        }
    },

    talkTo(game, n) {
        const pr = game.progress;
        switch (n.who) {
            case 'kevin':
                if (!pr.carryBunny && !pr.pets.includes('fluff')) {
                    Dialog.start(STORY.kevinTalk, () => {
                        game.npcs = game.npcs.filter((x) => !x.isBunny);
                        pr.carryBunny = true; game.carrying = true; game.save();
                        Sound.play('freed');
                        game.showBanner('YOU GOT FLUFFERNUTTER!', 'Take the bunny home to Benny (at the bottom of the mountain).', 3.5);
                    });
                } else Dialog.start(STORY.kevinAfter);
                break;
            case 'benny':
                if (pr.carryBunny) {
                    Dialog.start(STORY.bennyThanks, () => {
                        pr.carryBunny = false; game.carrying = false;
                        pr.pets.push('fluff');
                        pr.coins += SETTINGS.zoomReward;
                        game.npcs.push(new BunnyThing(n.x + 30, n.y, { x: n.x + 30, y: n.y }));
                        Sound.play('buy');
                        game.showBanner('LOST PET FOUND!', `Lost pets found: ${pr.pets.length}`, 3);
                        game.save();
                    });
                } else Dialog.start(pr.pets.includes('fluff') ? STORY.bennyAfter : STORY.bennyAsk);
                break;
            case 'carl':
                Dialog.start(STORY.carlTalk, () => Choice.open(`Cocoa for everybody? (${SETTINGS.cocoaPrice} coins a cup x ${this.cocoaCups(game)} of you)`, [
                    { label: `Yes please! (${this.cocoaPrice(game)} coins)`, fn: () => this.buyCocoa(game) },
                    { label: 'No thanks', fn: () => {} },
                ]));
                break;
            case 'rosa': Dialog.start(pr.seen.hollowArrive ? STORY.rosaAfter : STORY.rosaTalk); break;
            default: Dialog.start(STORY[n.who + 'Talk']);
        }
    },

    // one cup each: you, Sparky, and every friend in your party
    cocoaCups(game) { return 1 + (game.dog && !game.dog.away ? 1 : 0) + game.allies.length; },
    cocoaPrice(game) { return SETTINGS.cocoaPrice * this.cocoaCups(game); },

    buyCocoa(game) {
        const pr = game.progress, p = game.player;
        const cost = this.cocoaPrice(game);
        if (pr.coins < cost) { Sound.play('nope'); Dialog.start(STORY.carlBroke); return; }
        pr.coins -= cost;
        p.hp = p.maxHp;
        reviveParty(game);
        healFriends(game, 99, true);
        Sound.play('heart');
        FloatText.add(p.x, p.y - 44, 'Mmm... COCOA!', '#ffd0a8', 18);
        for (let i = 0; i < 12; i++) Particles.add({ x: p.x + rand(-12, 12), y: p.y - 10, vy: rand(-80, -40), life: 0.8, size: 4, color: '#c98a3c', glow: true });
        game.save();
    },

    postersLeft(game) { return game.posterSpots.filter((s) => !game.progress.posters.includes(s.id)).length; },

    tearPoster(game, s) {
        const pr = game.progress, L = game.level;
        pr.posters.push(s.id);
        L.tiles[s.ty][s.tx] = 'R';
        Sound.play('swing');
        for (let i = 0; i < 14; i++) Particles.add({ x: s.x + rand(-14, 14), y: s.y + rand(-4, 20), vx: rand(-120, 120), vy: rand(-140, 20), life: 0.8, size: 4, color: pick(['#efe4c8', '#c0392b', '#ffffff']), drag: 2 });
        const left = this.postersLeft(game);
        game.save();
        if (left === 0) {
            for (let i = 0; i < 10; i++) game.pickups.push(makePickup('coin', game.player.x, game.player.y));
            Sound.play('win');
            Dialog.start(STORY.mountPostersAll, () => game.showBanner('THE MOUNTAIN IS POSTER-FREE!', 'Every WANTED poster up here is gone!', 3.5));
            return;
        }
        const [who, text] = pick(POSTER_RIPS);
        const speaker = who === 'hero' ? game.player : who === 'dog' ? game.dog : game.allies.find((a) => a.id === who) || game.player;
        FloatText.add(speaker.x, speaker.y - 54, Dialog.fill(text), '#ffffff', 14);
        FloatText.add(s.x, s.y + 10, `Posters left: ${left}`, '#ffe066', 16);
    },

    // the bunny rides on Sparky's back
    drawAbove(ctx, game) {
        if (game.carrying && game.dog && !game.dog.away) {
            const d = game.dog, flip = Math.cos(d.facing) < 0 ? -1 : 1;
            drawBunny(ctx, d.x - flip * 2, d.y - 12, game.time, flip);
        }
    },

    // a cold, smoky sky... still burning
    drawOverlay(ctx, game) {
        const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
        g.addColorStop(0, 'rgba(255,100,40,0.20)'); g.addColorStop(0.45, 'rgba(255,120,60,0.03)'); g.addColorStop(1, 'rgba(40,60,110,0.18)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        const px = game.player.x - game.cam.x, py = game.player.y - game.cam.y;
        const v = ctx.createRadialGradient(px, py, 260, px, py, 720);
        v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(10,15,35,0.45)');
        ctx.fillStyle = v; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    },

    goal(game) {
        const pr = game.progress;
        if (pr.carryBunny) return 'Take Fluffernutter home to Benny (bottom of the mountain)!';
        if (!pr.seen.hollowArrive) return 'Find Granny\'s old friend! (Follow the trail UP)';
        if (!pr.done.mountain) return 'Get to the red START gate and SKI!';
        if (!pr.seen.clockRumor) return 'Go to the Snowcap Inn and listen for rumors!';
        if (!pr.done.clockville) return 'Take the road EAST to Clockville!';
        if (pr.seen.hushMap && !pr.done.hush) return 'HUSH CITY: check the map from Barnacle (press N)';
        return 'Explore the mountain! (Or ski the Fire Run again at the summit)';
    },

    drawHud(ctx, game) {
        const pr = game.progress, left = this.postersLeft(game), s = game.mountSpots;
        outlinedText(ctx, `WANTED posters torn down: ${game.posterSpots.length - left} / ${game.posterSpots.length}`, VIEW_W - 16, VIEW_H - 40, 13, left ? '#ffd0a8' : '#b6ff9e', 'right');
        if (game.playTime > 15) outlinedText(ctx, 'T = fast travel to Granny\'s Back Tunnel', VIEW_W - 16, VIEW_H - 18, 12, 'rgba(216,208,232,0.75)', 'right');
        if (pr.carryBunny) { const b = game.npcs.find((n) => n.who === 'benny'); if (b) drawPointer(ctx, game, b, 'Benny', '#b6ff9e'); }
        else if (!pr.seen.hollowArrive && s.door) drawPointer(ctx, game, s.door, 'Granny\'s friend?', '#ffe066');
        else if (!pr.done.mountain && s.gate && game.player.y < 10 * TILE) drawPointer(ctx, game, s.gate, 'START', '#ff8fa3');
        else if (pr.done.mountain && !pr.seen.clockRumor && s.inn) drawPointer(ctx, game, s.inn, 'Inn', '#ffe066');
        else if (pr.seen.clockRumor && !pr.done.clockville && s.road) drawPointer(ctx, game, s.road, 'Clockville', '#ffe066');
    },

    win() { return { title: '', lines: [] }; },
};

// ============================================================
// MOSSBEARD'S HOLLOW - the secret hideout inside the mountain
const HOLLOW_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'hollow',
    music: 'cozy',

    setup(game) {
        const L = game.level = new Level(HOLLOW_1, HOLLOW_THEME);
        const pr = game.progress;
        game.carrying = !!pr.carryBunny;
        game.hollowScene = null;
        for (const m of L.monsterSpawns) {
            if (m.kind !== 'M') continue;
            game.moss = new MossNPC(m.x, m.y);
            if (!pr.seen.hollowArrive) game.moss.rise = 0;
            game.npcs.push(game.moss);
        }
        const chim = findTiles(L, 'U')[0];
        game.chimney = { x: (chim.tx + 0.5) * TILE, y: (chim.ty + 0.5) * TILE, tx: chim.tx, ty: chim.ty };
        if (!pr.seen.hollowEscape) L.tiles[chim.ty][chim.tx] = 'u';
        game.carving5 = tilesCenter(findTiles(L, 'K'));
        game.beds = findTiles(L, 'b').map((b) => ({ x: (b.tx + 0.5) * TILE, y: (b.ty + 0.5) * TILE }));
        if (game.entry === 'chimney') L.playerStart = { x: game.chimney.x, y: game.chimney.y + TILE * 1.2 };
    },

    onEnter(game) {
        const pr = game.progress;
        if (!pr.seen.hollowArrive) {
            game.cinematic = true;
            game.hollowScene = { step: 'empty', t: 0 };
            Dialog.start(STORY.hollowEmpty, () => { game.hollowScene.step = 'sprout'; game.hollowScene.t = 0; Sound.play('rumble'); });
            return;
        }
        if (!pr.seen.hollowEscape) { this.wardenArrives(game); return; }      // (if you left in the middle of the scene)
        game.showBanner('MOSSBEARD\'S HOLLOW', 'A secret hideout. Shhh!', 2.5);
    },

    update(game, dt) {
        const p = game.player, L = game.level, pr = game.progress, S = game.hollowScene;
        if (S) { this.updateScene(game, dt); return; }
        if (game.cinematic) return;

        if (L.tileAt(p.x, p.y) === 'X') {
            if (pr.seen.hollowEscape && !pr.done.mountain) {
                p.y -= 30;
                FloatText.add(p.x, p.y - 50, 'Mushroom wall! The Warden is out there!', '#ffd0a8', 15);
                Sound.play('nope');
            } else { game.save(); game.enterArea('mountain', 'hollow'); return; }
        }
        if (L.tileAt(p.x, p.y - 20) === 'U') { game.save(); game.enterArea('mountain', 'summit'); return; }

        game.prompt = null;
        const m = game.moss;
        if (m && m.rise >= 1 && dist(m, p) < 70) {
            game.prompt = { x: m.x, y: m.y - 60, text: 'ENTER = talk' };
            if (Input.hit('enter')) Dialog.start(pr.done.mountain ? STORY.mossAfterSki : STORY.mossHurry);
            return;
        }
        if (game.carving5 && dist(p, game.carving5) < 85) {
            game.prompt = { x: game.carving5.x, y: game.carving5.y + 40, text: 'ENTER = look at the carving' };
            if (Input.hit('enter')) readCarving(game, 'carving5');
            return;
        }
        for (const b of game.beds) {
            if (dist(p, b) > 70) continue;
            game.prompt = { x: b.x, y: b.y - 40, text: 'ENTER = nap on the moss bed (free!)' };
            if (Input.hit('enter')) {
                p.hp = p.maxHp; reviveParty(game); healFriends(game, 99, true);
                Sound.play('heart');
                game.showBanner('ZZZ...', 'Everybody\'s hearts are full! Moss beds are the BEST.', 2.5);
                game.save();
            }
            return;
        }
    },

    // Mossbeard grows up out of the floor... then the Warden shows up
    updateScene(game, dt) {
        const S = game.hollowScene, m = game.moss, pr = game.progress;
        S.t += dt;
        if (S.step === 'sprout') {
            m.rise = Math.min(1, S.t / 1.6);
            game.shake = Math.max(game.shake, 3);
            if (Math.random() < dt * 20) Particles.add({ x: m.x + rand(-20, 20), y: m.y + 8, vx: rand(-60, 60), vy: rand(-90, -30), life: 0.6, size: 4, color: pick(['#6a8a3a', '#9be7ff', '#b6ff9e']), drag: 2 });
            if (S.t > 1.9) {
                S.step = 'talk';
                Dialog.start(STORY.hollowArrive, () => {
                    // a free nap for friends of Granny
                    game.player.hp = game.player.maxHp; reviveParty(game); healFriends(game, 99, true);
                    pr.seen.hollowArrive = true; pr.mountCheck = 'hollow';
                    game.save();
                    Sound.play('heart');
                    game.showBanner('SAFE AND SOUND', 'Everybody\'s hearts are full!', 2.5);
                    S.step = 'rest'; S.t = 0;
                });
            }
        } else if (S.step === 'rest' && S.t > 2.8) {
            game.hollowScene = null;
            this.wardenArrives(game);
        }
    },

    wardenArrives(game) {
        const pr = game.progress;
        game.cinematic = true;
        game.shake = 10;
        Sound.play('whistle');
        Dialog.start(STORY.hollowWarden, () => {
            pr.seen.hollowEscape = true;
            const c = game.chimney;
            game.level.tiles[c.ty][c.tx] = 'U';
            for (let i = 0; i < 20; i++) Particles.add({ x: c.x + rand(-20, 20), y: c.y + rand(0, 30), vx: rand(-120, 120), vy: rand(-60, 120), life: 0.8, size: 4, color: '#6a8a3a', drag: 2 });
            Sound.play('crunch');
            game.cinematic = false;
            game.save();
            game.showBanner('RUN!', 'Climb the chimney UP to the summit!', 3);
        });
    },

    // the hollow is small, so the camera keeps it in the middle of the screen
    cameraTarget(game) {
        const L = game.level;
        return { x: (L.w * TILE - VIEW_W) / 2, y: (L.h * TILE - VIEW_H) / 2 };
    },
    drawOverlay(ctx) {
        const g = ctx.createRadialGradient(VIEW_W / 2, VIEW_H / 2, 200, VIEW_W / 2, VIEW_H / 2, 620);
        g.addColorStop(0, 'rgba(120,255,170,0.05)'); g.addColorStop(1, 'rgba(5,15,5,0.6)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    },
    drawHud(ctx, game) {
        if (game.progress.seen.hollowEscape && !game.progress.done.mountain && game.chimney) drawPointer(ctx, game, game.chimney, 'UP!', '#9be7ff');
    },
    goal(game) {
        const pr = game.progress;
        if (pr.seen.hollowEscape && !pr.done.mountain) return 'Climb the chimney UP to the summit!';
        return 'Mossbeard\'s Hollow: rest up on the moss beds';
    },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// THE SNOWCAP INN (at the bottom of Mt. Mushroom)
//   sleep (for coins), and hear the gossip (free!)
//   H Hattie (the innkeeper)   w Dustin the mail carrier
//   g Sully (one of the Warden's guards, OFF DUTY)
// GUS: the Clockville Cogs' biggest fan. Jersey, scarf, foam finger. Lives for soccer.
class SuperFan extends NPC {
    constructor(x, y) { super(x, y, 'gus'); }
    draw(ctx, time) {
        super.draw(ctx, time);
        const x = this.x, y = this.y;
        // the striped scarf (gold and white), ends flapping
        ctx.fillStyle = '#c9a24a'; ctx.fillRect(x - 11, y - 31, 22, 6);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 5, y - 31, 4, 6); ctx.fillRect(x + 3, y - 31, 4, 6);
        ctx.fillStyle = '#c9a24a'; ctx.fillRect(x + 5, y - 27, 6, 14 + Math.sin(time * 3) * 2); ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 5, y - 20, 6, 3);
        // jersey number
        outlinedText(ctx, '9', x, y - 12, 10, '#ffffff');
        // the big foam finger
        const bob = Math.sin(time * 4 + 1) * 3;
        rrect(ctx, x + 14, y - 40 + bob, 10, 16, 3, '#c9a24a'); rrect(ctx, x + 16, y - 54 + bob, 6, 16, 3, '#c9a24a');
        if (Math.sin(time * 1.1) > 0.85) outlinedText(ctx, 'GO COGS!', x, y - 62, 11, '#ffe066');
    }
}
const SNOWINN_1 = [
    '####################',
    '#p.....ffff......pq#',
    '#.........w........#',
    '#...H..............#',
    '#.dddddd......z.z..#',
    '#.........rrrrrr...#',
    '#.g.......rrrrrr.u.#',
    '#.zzz.....rrrrrr...#',
    '#..................#',
    '#p.......P.......p.#',
    '#########XX#########',
];
const SNOWINN_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'inn',
    music: 'cozy',
    people: { H: 'hattie', w: 'dustin', g: 'sully', u: 'gus' },

    setup(game) {
        const L = game.level = new Level(SNOWINN_1, INN_THEME);
        game.carrying = !!game.progress.carryBunny;
        for (const m of L.monsterSpawns) {
            const who = this.people[m.kind];
            if (!who) continue;
            const n = who === 'gus' ? new SuperFan(m.x, m.y) : new NPC(m.x, m.y, who);
            if (who === 'hattie') n.talkRange = 110;       // you talk to her across the desk
            game.npcs.push(n);
        }
        game.fridge = tilesCenter(findTiles(L, 'q'));
    },

    onEnter(game) {
        if (!game.progress.seen.snowInnArrive) { game.progress.seen.snowInnArrive = true; Dialog.start(STORY.snowInnArrive); }
    },

    update(game, dt) {
        const p = game.player, L = game.level, pr = game.progress;
        if (L.tileAt(p.x, p.y) === 'X') { game.save(); game.enterArea('mountain', 'inn'); return; }
        game.prompt = null;
        for (const n of game.npcs) {
            if (dist(n, p) > (n.talkRange || 64)) continue;
            const rumor = n.who === 'dustin' && pr.done.mountain && !pr.seen.clockRumor;
            game.prompt = { x: n.x, y: n.y - 52, text: n.who === 'hattie' ? 'ENTER = talk (rooms!)' : rumor ? 'ENTER = talk (he looks like he KNOWS something...)' : 'ENTER = talk' };
            if (Input.hit('enter')) this.talkTo(game, n);
            return;
        }
        if (dist(game.fridge, p) < 75) {
            game.prompt = { x: game.fridge.x, y: game.fridge.y + 40, text: 'ENTER = open the mini fridge' };
            if (Input.hit('enter')) Dialog.start(STORY.snowInnFridge);
        }
    },

    talkTo(game, n) {
        const pr = game.progress;
        if (n.who === 'hattie') { Dialog.start(STORY.hattieHello, () => this.offerRoom(game)); return; }
        if (n.who === 'dustin') {
            if (!pr.done.mountain) { Dialog.start(STORY.dustinEarly); return; }
            Dialog.start(STORY.clockRumor, () => {
                if (pr.seen.clockRumor) return;
                pr.seen.clockRumor = true;
                game.save();
                Sound.play('powerup');
                game.showBanner('A LEAD!', 'Somebody SAW the fire start. Take the road EAST to Clockville!', 4.5);
            });
            return;
        }
        if (n.who === 'sully') { Dialog.start(pr.done.mountain ? STORY.sullyAfter : STORY.sullyTalk); return; }
        if (n.who === 'gus') { Dialog.start(pr.seen.soccerWon ? STORY.gusAfter : pr.done.clockville ? STORY.gusOn : STORY.gusTalk); return; }
    },

    offerRoom(game) {
        Choice.open('Spend the night at the Snowcap Inn?', [
            { label: `Sleep here (${SETTINGS.innPrice} coins)`, fn: () => this.sleep(game) },
            { label: 'No thanks, just looking', fn: () => Dialog.start(STORY.hattieNoThanks) },
        ]);
    },

    sleep(game) {
        const pr = game.progress, p = game.player;
        if (pr.coins < SETTINGS.innPrice) { Sound.play('nope'); Dialog.start(STORY.hattieBroke); return; }
        pr.coins -= SETTINGS.innPrice;
        pr.rested = 1;
        pr.mountCheck = 'inn';
        p.maxHp = SETTINGS.playerHearts + pr.bonusHearts + (pr.seen.dougScale ? 1 : 0) + 1;
        p.hp = p.maxHp;
        reviveParty(game);
        healFriends(game, 99, true);
        game.save();
        Sound.play('buy');
        Dialog.start(STORY.snowInnSleep, () => { Sound.play('powerup'); game.showBanner('GOOD MORNING!', 'Well rested: +1 bonus heart (the gold one)!', 3.5); });
    },

    cameraTarget(game) { return INN_AREA.cameraTarget(game); },
    drawOverlay(ctx, game) { INN_AREA.drawOverlay(ctx, game); },
    goal(game) {
        const pr = game.progress;
        if (pr.done.mountain && !pr.seen.clockRumor) return 'Listen for rumors! (Talk to everybody)';
        return 'The Snowcap Inn: talk to Hattie for a room';
    },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// THE FIRE-SKI RUN!
//   LEFT / RIGHT = steer     DOWN = tuck (FAST!)     UP = slow down
//   SPACE = hop (over rocks, flames, snowballs and fire cracks)
//   Hit a RAMP to fly over everything!
//   Warden Knuckles is right behind you on his SNOW-CRUISER.
//   Crash too much and he catches up...
// ============================================================
const SKI_LEN = 19000;          // how long the run is
const SKI_Y = 240;              // where you are on the screen (the rest of the hill is BELOW you)
const SKI_WARDEN_SPEED = 335;   // the Warden's speed. Go faster than this to get away!
const SKI_SAYS = {
    warden: ['STOP IN THE NAME OF... ME!', 'BISCUIT! SNIFF FASTER!', 'NOBODY OUTSKIS KNUCKLES!', 'This thing has HEATED SEATS, you know!', 'I\'M GAINING ON YOU!'],
    crash: [['lizard', 'Ooh, that looked like it hurt! Do it again!'], ['dana', 'Get UP! He\'s right behind us!'], ['dog', 'Woof! (Spit out the snow!)'], ['lizard', 'Ten out of ten. Beautiful wipeout.']],
    air: [['lizard', 'WHEEEEEEE!'], ['dana', 'WHOA!'], ['dog', 'WOOOF!'], ['lizard', 'I CAN SEE MY HOUSE! I don\'t have a house!']],
};

// a tiny dice-roller that always rolls the same numbers (so the run is the same every time)
function skiRng(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

const Ski = {
    // the edges of the run (it gets NARROW in the canyon)
    bounds(y) {
        if (y > 12800 && y < 16200) { const k = Math.min(1, (y - 12800) / 600, (16200 - y) / 600); return [70 + 150 * k, VIEW_W - 70 - 150 * k]; }
        return [70, VIEW_W - 70];
    },
    lane(y) {
        const [a, b] = this.bounds(y);
        return clamp(VIEW_W / 2 + Math.sin(y / 1100) * 230 + Math.sin(y / 370) * 40, a + 70, b - 70);
    },

    build() {
        const R = skiRng(4242), o = [];
        const cracks = [5300, 9800, 13700, 15700];
        const clear = (y) => cracks.some((c) => y > c - 320 && y < c + 160) || y > 17700;
        const kinds = (y) => (y < 3500 ? ['tree'] : y < 8000 ? ['tree', 'tree', 'rock', 'snowman'] : y < 12800 ? ['tree', 'rock', 'vent', 'vent', 'snowman'] : ['tree', 'tree', 'rock', 'vent']);
        let row = 0;
        for (let y = 800; y < 17600; y += 120 + R() * 60) {
            row++;
            if (clear(y)) continue;
            const [a, b] = this.bounds(y), lane = this.lane(y);
            const n = y < 3500 ? 1 : y < 8000 ? 2 : y < 12800 ? 2 + (R() < 0.4 ? 1 : 0) : 3;
            for (let i = 0; i < n; i++) {
                let x = 0, tries = 0;
                do { x = a + 20 + R() * (b - a - 40); tries++; } while (Math.abs(x - lane) < 100 && tries < 10);
                if (Math.abs(x - lane) < 100) continue;
                const k = kinds(y)[Math.floor(R() * kinds(y).length)];
                o.push({ type: k, x, y: y + R() * 40, r: k === 'tree' ? 18 : k === 'rock' ? 16 : k === 'vent' ? 20 : 16, ph: R() * 6 });
            }
            if (row % 3 === 0) o.push({ type: 'coin', x: lane, y: y + 60, r: 10 });
        }
        // FIRE CRACKS across the whole run, with ramps in front of them
        for (const c of cracks) {
            o.push({ type: 'crack', y: c, h: 60 });
            const lane = this.lane(c - 170), [a, b] = this.bounds(c - 170);
            o.push({ type: 'ramp', x: lane, y: c - 190, w: 96 });
            o.push({ type: 'ramp', x: lane < (a + b) / 2 ? lane + 260 : lane - 260, y: c - 190, w: 96 });
            for (let i = 0; i < 5; i++) o.push({ type: 'coin', x: lane, y: c - 120 + i * 50, r: 10, high: true });
            o.push({ type: 'sign', x: lane, y: c - 520 });
        }
        // SNOWPUFFS on the sides, throwing snowballs across the run
        for (let y = 8300; y < 12500; y += 950) o.push({ type: 'puff', x: (y / 950) % 2 < 1 ? 50 : VIEW_W - 50, y, thrown: false });
        // the BIG JUMP at the end (over a burnt-down cabin!)
        o.push({ type: 'sign', x: VIEW_W / 2, y: 17900, big: true });
        o.push({ type: 'ramp', x: VIEW_W / 2, y: 18250, w: VIEW_W - 140, big: true });
        o.push({ type: 'cabin', x: VIEW_W / 2, y: 18500 });
        for (let i = 0; i < 7; i++) o.push({ type: 'coin', x: VIEW_W / 2 - 150 + i * 50, y: 18420 + Math.abs(i - 3) * 20, r: 10, high: true });
        o.push({ type: 'finish', y: SKI_LEN });
        return o.sort((a, b) => a.y - b.y);
    },

    start(game, story) {
        this.game = game;
        this.story = story;
        this.objs = this.build();
        this.d = 0; this.x = VIEW_W / 2; this.speed = 0; this.z = 0; this.airT = 0; this.airMax = 1; this.bigAir = false;
        this.crashT = 0; this.safeT = 0; this.hopCD = 0;
        this.gap = 70; this.t = 0; this.time = 0; this.countdown = 2.4; this.coins = 0; this.crashes = 0;
        this.phase = 'run'; this.endT = 0; this.paused = false;
        this.trail = []; this.hist = []; this.says = 3; this.wardenSay = 4; this.steer = 0;
        this.party = game.progress.party.slice();
        this.dogDraw = new Dog(0, 0);
        this.wx = VIEW_W / 2;
        game.state = 'ski';
        Sound.play('gate');
    },

    timeText(t) { return `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}.${Math.floor((t % 1) * 10)}`; },

    say(who, text) {
        const pos = { hero: [this.x, SKI_Y - 60], dana: [this.hx(1) - 50, SKI_Y - 140], lizard: [this.hx(2) + 40, SKI_Y - 180], dog: [this.hx(0) + 50, SKI_Y - 100] }[who] || [this.x, SKI_Y - 60];
        if ((who === 'dana' || who === 'lizard') && !this.party.includes(who)) return;
        FloatText.add(pos[0], pos[1], Dialog.fill(text), who === 'lizard' ? '#b6ff9e' : who === 'dog' ? '#ffd0a8' : '#ffffff', 15);
    },
    // where your friends are (they follow where YOU were a moment ago)
    hx(i) { const h = this.hist; return h.length ? h[Math.max(0, h.length - 1 - (i + 1) * 10)] : this.x; },

    update(dt, game) {
        if (Input.hit('p', 'escape')) this.paused = !this.paused;
        if (this.paused) { if (Input.hit('x')) this.quit(game); return; }
        this.t += dt;
        Particles.update(dt);
        FloatText.update(dt);
        game.shake = Math.max(0, game.shake - 30 * dt);
        if (this.phase === 'caught') {
            this.endT += dt;
            if (this.endT > 1 && Input.hit('enter', ' ')) this.start(game, this.story);
            else if (this.endT > 1 && Input.hit('x')) this.quit(game);
            return;
        }
        if (this.phase === 'finish') { this.updateFinish(dt, game); return; }
        if (this.countdown > 0) {
            const before = Math.ceil(this.countdown);
            this.countdown -= dt;
            if (Math.ceil(this.countdown) !== before) Sound.play(this.countdown <= 0 ? 'ready' : 'select');
            if (this.countdown <= 0) this.speed = 220;
            return;
        }
        this.time = (this.time || 0) + dt;

        // ---- steering and speed ----
        const left = Input.down('a', 'arrowleft'), right = Input.down('d', 'arrowright');
        const tuck = Input.down('s', 'arrowdown'), brake = Input.down('w', 'arrowup');
        let target = tuck ? 470 : brake ? 200 : 340;
        if (this.crashT > 0) { this.crashT -= dt; target = 0; this.speed = Math.max(120, this.speed - 900 * dt); }
        else this.speed += clamp(target - this.speed, -500 * dt, 400 * dt);
        this.steer = this.crashT > 0 ? 0 : (right ? 1 : 0) - (left ? 1 : 0);
        const [a, b] = this.bounds(this.d);
        this.x = clamp(this.x + this.steer * (tuck ? 230 : 320) * dt, a + 16, b - 16);
        this.d += this.speed * dt;
        this.safeT -= dt; this.hopCD -= dt;
        this.hist.push(this.x); if (this.hist.length > 60) this.hist.shift();

        // ---- hopping and flying ----
        if (Input.hit(' ') && this.airT <= 0 && this.crashT <= 0 && this.hopCD <= 0) {
            this.airT = this.airMax = 0.5; this.bigAir = false; this.hopCD = 0.15; Sound.play('jump');
        }
        if (this.airT > 0) {
            this.airT -= dt;
            const k = 1 - Math.max(0, this.airT) / this.airMax;
            this.z = Math.sin(k * Math.PI) * (this.bigAir ? 90 : 26);
            if (this.airT <= 0) { this.z = 0; this.bigAir = false; dust(this.x, SKI_Y + 10, 6); Sound.play('thud'); }
        }
        if (this.z <= 0 && this.speed > 50 && Math.random() < 0.6) this.trail.push({ x: this.x, y: this.d });
        if (this.trail.length > 160) this.trail.shift();
        if (tuck && this.speed > 400 && Math.random() < dt * 20) Particles.add({ x: this.x + rand(-10, 10), y: SKI_Y + 12, vx: rand(-40, 40), vy: rand(-80, -20), life: 0.4, size: 3, color: '#ffffff', drag: 2 });

        // ---- the Warden ----
        this.gap = clamp(this.gap + (this.speed - SKI_WARDEN_SPEED) / 20 * dt, 0, 100);
        this.wx += (this.x - this.wx) * (1 - Math.exp(-1.5 * dt));
        this.wardenSay -= dt;
        if (this.wardenSay <= 0 && this.gap < 80) { this.wardenSay = rand(4, 7); FloatText.add(this.wx, this.wardenY() - 40, pick(SKI_SAYS.warden), '#ffb347', 15); Sound.play('whistle'); }
        if (this.gap <= 0) { this.phase = 'caught'; this.endT = 0; Sound.play('down'); game.save(); return; }
        this.says -= dt;

        // ---- bumping into things ----
        const flying = this.bigAir, hopping = this.z > 6;
        for (const o of this.objs) {
            if (o.y > this.d + 120) break;
            if (o.done || o.y < this.d - 120) continue;
            const dy = this.d - o.y;
            if (o.type === 'coin') {
                if (Math.abs(o.x - this.x) < 24 && Math.abs(dy) < 24) { o.done = true; this.coins++; game.progress.coins++; Sound.play('coin'); }
                continue;
            }
            if (o.type === 'puff') {
                if (!o.thrown && o.y - this.d < 330) {
                    o.thrown = true;
                    this.objs.push({ type: 'ball', x: o.x, y: o.y + 200, vx: o.x < VIEW_W / 2 ? 330 : -330, r: 10 });
                    this.objs.sort((m, n) => m.y - n.y);
                    Sound.play('swing');
                }
                continue;
            }
            if (o.type === 'ball') { o.x += o.vx * dt; if (o.x < -40 || o.x > VIEW_W + 40) o.done = true; }
            if (o.type === 'finish') { if (dy >= 0) this.finish(game); continue; }
            if (o.type === 'ramp') {
                if (this.z <= 0 && Math.abs(o.x - this.x) < o.w / 2 && dy >= 0 && dy < 34 && this.crashT <= 0) {
                    this.bigAir = true; this.airT = this.airMax = o.big ? 1.5 : 1.0; Sound.play('jump');
                    if (this.says <= 0 || o.big) { const [w, s] = pick(SKI_SAYS.air); this.say(w, s); this.says = 4; }
                }
                continue;
            }
            if (o.type === 'crack') {
                if (dy >= 0 && dy < o.h && !flying && !hopping && this.safeT <= 0) { this.crash(game, 'crack'); this.d = o.y + o.h + 20; }
                continue;
            }
            if (o.type === 'sign' || o.type === 'cabin' || flying || this.safeT > 0) continue;
            if (o.type === 'vent' && Math.sin(this.t * 2.2 + o.ph) < 0.1) continue;    // the flame is OFF right now
            if (hopping && o.type !== 'tree') continue;                                 // you can hop over everything but trees
            if (Math.abs(o.x - this.x) < o.r + 10 && Math.abs(dy) < o.r) {
                if (o.type === 'snowman') {
                    o.done = true; this.speed *= 0.75; poof(o.x, SKI_Y, 0.9, ['#ffffff', '#e6eef8', '#ff9f1c']);
                    this.coins += 3; game.progress.coins += 3; Sound.play('poof');
                    FloatText.add(o.x, SKI_Y - 30, 'SPLAT! +3', '#ffe066', 16);
                } else this.crash(game, o.type);
            }
        }
        this.objs = this.objs.filter((o) => !o.done || o.y > this.d - 200);
    },

    wardenY() { return SKI_Y - 60 - this.gap * 2.4; },

    crash(game, what) {
        this.crashT = 0.7; this.safeT = 1.7; this.crashes++; this.lastCrash = what;
        this.airT = 0; this.z = 0; this.bigAir = false;
        game.shake = 10;
        Sound.play('crash');
        poof(this.x, SKI_Y, 1, ['#ffffff', '#e6eef8', '#cfe8ff']);
        FloatText.add(this.x, SKI_Y - 50, 'WIPEOUT!', '#ff8fa3', 22);
        if (this.says <= 0) { const [w, s] = pick(SKI_SAYS.crash); this.say(w, s); this.says = 4; }
    },

    finish(game) {
        if (this.phase === 'finish') return;
        this.phase = 'finish'; this.endT = 0;
        this.cruiser = { x: this.wx, y: -80, rot: 0, sc: 1, landed: false };
        Sound.play('win');
    },

    // the Warden doesn't make the big jump...
    updateFinish(dt, game) {
        this.endT += dt;
        this.speed = Math.max(0, this.speed - 300 * dt);
        this.d += this.speed * dt;
        const C = this.cruiser, t = this.endT;
        if (t < 0.7) { C.y += 420 * dt; C.x += (VIEW_W / 2 - C.x) * dt * 3; }
        else if (t < 2.1) {
            const k = (t - 0.7) / 1.4;
            C.x = VIEW_W / 2 + k * 260; C.y = 220 + k * 220 - Math.sin(k * Math.PI) * 160; C.rot += dt * 7; C.sc = 1 + Math.sin(k * Math.PI) * 0.4;
        } else if (!C.landed) {
            C.landed = true; C.rot = Math.PI; C.sc = 1;
            game.shake = 14; Sound.play('crash');
            poof(C.x, C.y, 2, ['#ffffff', '#e6eef8', '#cfe8ff']);
            FloatText.add(C.x, C.y - 60, 'FLOOMP!', '#ffffff', 26);
        }
        if (t > 2.6 && !this.endTalked) {
            this.endTalked = true;
            const best = !game.progress.skiBest || this.time < game.progress.skiBest;
            if (best) game.progress.skiBest = this.time;
            game.save();
            if (this.story) Dialog.start(STORY.skiEscape, () => this.leave(game));
            else {
                Dialog.start([['narrator', `You made it! Time: ${this.timeText(this.time)}${best ? '  (NEW BEST!)' : ''}   Coins: ${this.coins}   Wipeouts: ${this.crashes}`],
                              ['warden', pick(['Not AGAIN!', 'Biscuit, get me OUT of here!', 'I demand a REMATCH!'])]], () => this.leave(game));
            }
        }
    },

    leave(game) {
        const pr = game.progress;
        this.endTalked = false;
        if (this.story) {
            pr.done.mountain = true;
            pr.mountCheck = 'base';
            game.save();
            game.enterArea('mountain', 'skiDone');
            game.player.x = game.mountSpots.down.x + 40; game.player.y = game.mountSpots.down.y - TILE * 3;
            for (const a of game.allies) a.teleportTo(game.player);
            game.dog.x = game.player.x - 40; game.dog.y = game.player.y;
            game.snapCamera();
            Dialog.start(STORY.mountainDone, () => game.showBanner('YOU ESCAPED!', 'Now go listen for rumors at the Snowcap Inn!', 4));
        } else {
            game.enterArea('mountain', 'summit');
        }
    },

    quit(game) { this.paused = false; this.endTalked = false; game.save(); game.enterArea('mountain', 'summit'); },

    // ---------- DRAWING ----------
    sy(y) { return SKI_Y + (y - this.d); },     // where something on the hill shows up on the screen

    draw(ctx, game) {
        const t = this.t;
        const sx = (Math.random() - 0.5) * game.shake, syk = (Math.random() - 0.5) * game.shake;
        ctx.save(); ctx.translate(sx, syk);
        // the snow
        ctx.fillStyle = '#e3ebf5'; ctx.fillRect(-20, -20, VIEW_W + 40, VIEW_H + 40);
        for (let i = -1; i < 16; i++) {                 // little bumps in the snow, sliding up past you
            const wy = Math.floor(this.d / 60) + i, y = this.sy(wy * 60);
            const h = tileHash(wy, 3);
            ellipse(ctx, (h % VIEW_W), y, 26, 6, '#d3deeb');
            ellipse(ctx, ((h >> 5) % VIEW_W), y + 30, 18, 4, '#f3f7fc');
        }
        // your ski tracks
        ctx.strokeStyle = 'rgba(150,170,200,0.5)'; ctx.lineWidth = 2;
        for (const side of [-5, 5]) {
            ctx.beginPath();
            this.trail.forEach((p, i) => { const y = this.sy(p.y); if (i) ctx.lineTo(p.x + side, y); else ctx.moveTo(p.x + side, y); });
            ctx.stroke();
        }
        // the forest along the edges
        for (let i = -2; i < 18; i++) {
            const wy = Math.floor(this.d / 48) * 48 + i * 48, y = this.sy(wy);
            const [a, b] = this.bounds(wy), h = tileHash(Math.floor(wy / 48), 9);
            ctx.fillStyle = '#3c5a44'; ctx.fillRect(-20, y, a - 6 + 20, 48); ctx.fillRect(b + 6, y, VIEW_W - b + 20, 48);
            drawPine(ctx, a - 40 - (h % 20), y - 10, t, h, h % 3 === 0);
            drawPine(ctx, b - 8 + (h % 20), y - 10, t, h >> 2, h % 4 === 0);
        }
        // everything on the hill
        for (const o of this.objs) {
            const y = this.sy(o.y);
            if (y < -140 || y > VIEW_H + 120 || o.done) continue;
            this.drawThing(ctx, o, y, t);
        }
        // the Warden, right behind you!
        if (this.phase !== 'finish') this.drawCruiser(ctx, this.wx, this.wardenY(), 0, 1, t);
        else this.drawCruiser(ctx, this.cruiser.x, this.cruiser.y, this.cruiser.rot, this.cruiser.sc, t, this.cruiser.landed);
        // your friends
        this.drawParty(ctx, t);
        // YOU
        this.drawHero(ctx, t);
        Particles.draw(ctx);
        FloatText.draw(ctx);
        ctx.restore();

        // the burning sky glow + embers
        const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
        g.addColorStop(0, 'rgba(255,90,30,0.28)'); g.addColorStop(0.3, 'rgba(255,90,30,0.04)'); g.addColorStop(1, 'rgba(30,50,90,0.12)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        game.drawEmbers();
        this.drawHud(ctx, game);
    },

    drawThing(ctx, o, y, t) {
        switch (o.type) {
            case 'tree': drawPine(ctx, o.x - 24, y - 30, t, Math.floor(o.y), Math.floor(o.y) % 3 === 0); break;
            case 'rock':
                ellipse(ctx, o.x, y + 8, 18, 5, 'rgba(0,0,0,0.2)');
                ellipse(ctx, o.x, y, 17, 12, '#7b8090'); ellipse(ctx, o.x - 3, y - 6, 11, 5, '#f2f6fb'); break;
            case 'snowman':
                ellipse(ctx, o.x, y + 10, 14, 4, 'rgba(0,0,0,0.2)');
                circle(ctx, o.x, y, 13, '#ffffff'); circle(ctx, o.x, y - 18, 9, '#ffffff');
                ctx.fillStyle = '#1b1b2f'; ctx.fillRect(o.x - 4, y - 21, 2, 2); ctx.fillRect(o.x + 2, y - 21, 2, 2);
                ctx.fillStyle = '#ff9f1c'; ctx.beginPath(); ctx.moveTo(o.x, y - 18); ctx.lineTo(o.x + 8, y - 16); ctx.lineTo(o.x, y - 15); ctx.fill();
                outlinedText(ctx, '$', o.x, y - 40 + Math.sin(t * 5) * 2, 12, '#ffe066'); break;
            case 'vent': {
                ellipse(ctx, o.x, y, 20, 9, '#3a2a28');
                ellipse(ctx, o.x, y, 14, 6, '#ff5e3a');
                const on = Math.sin(this.t * 2.2 + o.ph);
                if (on >= 0.1) {
                    const hgt = 30 + on * 30;
                    ctx.fillStyle = '#ff9f1c'; ctx.beginPath(); ctx.moveTo(o.x - 14, y); ctx.quadraticCurveTo(o.x, y - hgt * 2, o.x + 14, y); ctx.fill();
                    ctx.fillStyle = '#ffe066'; ctx.beginPath(); ctx.moveTo(o.x - 7, y); ctx.quadraticCurveTo(o.x, y - hgt, o.x + 7, y); ctx.fill();
                } else if (on > -0.3) outlinedText(ctx, '!', o.x, y - 24, 18, '#ff5e3a');
                break;
            }
            case 'crack': {
                const [a, b] = this.bounds(o.y);
                ctx.fillStyle = '#2a1410'; ctx.fillRect(a, y, b - a, o.h);
                ctx.fillStyle = '#ff5e3a'; ctx.fillRect(a, y + 10, b - a, o.h - 20);
                for (let x = a; x < b; x += 26) {
                    const f = 14 + Math.sin(t * 8 + x) * 8;
                    ctx.fillStyle = '#ffb347'; ctx.beginPath(); ctx.moveTo(x, y + 12); ctx.quadraticCurveTo(x + 13, y + 12 - f, x + 26, y + 12); ctx.fill();
                }
                break;
            }
            case 'ramp':
                ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(o.x - o.w / 2, y + 30, o.w, 8);
                rrect(ctx, o.x - o.w / 2, y, o.w, 34, 4, '#8a5a32');
                ctx.fillStyle = '#a8743f'; for (let i = 0; i < 4; i++) ctx.fillRect(o.x - o.w / 2, y + 4 + i * 8, o.w, 3);
                outlinedText(ctx, o.big ? 'BIG JUMP!' : 'RAMP', o.x, y + 17, 12, '#ffe066'); break;
            case 'sign':
                ctx.fillStyle = '#6a4a2a'; ctx.fillRect(o.x - 2, y - 10, 4, 24);
                rrect(ctx, o.x - 70, y - 34, 140, 26, 5, o.big ? '#c0392b' : '#ffd23f');
                outlinedText(ctx, o.big ? 'BIG JUMP AHEAD!' : 'FIRE CRACK AHEAD!', o.x, y - 21, 12, o.big ? '#ffffff' : '#5a2e2a'); break;
            case 'cabin': {
                rrect(ctx, o.x - 110, y - 40, 220, 80, 4, '#3a2a20');
                for (let i = 0; i < 6; i++) { const fx = o.x - 100 + i * 40, f = 30 + Math.sin(t * 7 + i) * 12; ctx.fillStyle = '#ff9f1c'; ctx.beginPath(); ctx.moveTo(fx, y - 30); ctx.quadraticCurveTo(fx + 18, y - 30 - f * 2, fx + 36, y - 30); ctx.fill(); }
                break;
            }
            case 'puff':
                circle(ctx, o.x, y, 14, '#f4f8fc');
                ctx.fillStyle = '#1b1b2f'; ctx.fillRect(o.x - 6, y - 5, 3, 3); ctx.fillRect(o.x + 3, y - 5, 3, 3);
                if (!o.thrown) outlinedText(ctx, '!', o.x, y - 30, 20, '#9be7ff'); break;
            case 'ball':
                ellipse(ctx, o.x, y + 8, 9, 3, 'rgba(0,0,0,0.2)');
                circle(ctx, o.x, y, 10, '#ffffff'); break;
            case 'coin': {
                const lift = o.high ? 40 : 0, squish = Math.abs(Math.cos(t * 4 + o.y));
                ellipse(ctx, o.x, y - lift, 8 * squish + 1, 8, '#ffd23f'); ellipse(ctx, o.x, y - lift, 4.5 * squish + 0.5, 4.5, '#f0b400'); break;
            }
            case 'finish':
                for (let x = 0; x < VIEW_W; x += 24) { ctx.fillStyle = (x / 24) % 2 ? '#1b1b2f' : '#ffffff'; ctx.fillRect(x, y, 24, 12); ctx.fillStyle = (x / 24) % 2 ? '#ffffff' : '#1b1b2f'; ctx.fillRect(x, y + 12, 24, 12); }
                break;
        }
    },

    drawHero(ctx, t) {
        const g = this.game, x = this.x, y = SKI_Y - this.z;
        ellipse(ctx, x, SKI_Y + 12, 16 - this.z * 0.08, 5, 'rgba(0,0,0,0.25)');
        ctx.save();
        ctx.translate(x, y);
        if (this.crashT > 0) ctx.rotate(this.crashT * 14);
        else ctx.rotate(this.steer * 0.18);
        if (this.safeT > 0 && this.crashT <= 0 && Math.floor(t * 16) % 2 === 0) ctx.globalAlpha = 0.5;
        ctx.fillStyle = '#c0392b';                   // skis!
        ctx.fillRect(-9, -2, 4, 30); ctx.fillRect(5, -2, 4, 30);
        drawPerson(ctx, 0, 0, g.progress.look, { facing: Math.PI / 2, noShadow: true, lift: Input.down('s', 'arrowdown') ? -4 : 0 });
        ctx.strokeStyle = '#555'; ctx.lineWidth = 2;  // poles
        ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(-18, 14); ctx.moveTo(14, -14); ctx.lineTo(18, 14); ctx.stroke();
        ctx.restore();
    },

    drawParty(ctx, t) {
        const g = this.game;
        // Sparky bounds along through the snow
        if (!g.progress.sparkyJailed) {
            const D = this.dogDraw;
            D.x = this.hx(0) + 46; D.y = SKI_Y - 70 - Math.abs(Math.sin(t * 9)) * 10;
            D.moving = true; D.walkT = t; D.facing = Math.PI / 2 + Math.sin(t * 2) * 0.3; D.breathTime = 0;
            D.drawBody(ctx, t);
        }
        if (this.party.includes('dana')) {
            const x = this.hx(1) - 52, y = SKI_Y - 110;
            ctx.fillStyle = '#2f80ed'; ctx.fillRect(x - 9, y - 2, 4, 28); ctx.fillRect(x + 5, y - 2, 4, 28);
            drawPerson(ctx, x, y, SPEAKERS.dana.look, { facing: Math.PI / 2, noShadow: true });
        }
        if (this.party.includes('lizard')) {
            const x = this.hx(2) + 30, y = SKI_Y - 150;    // Steve sleds on his BELLY
            ellipse(ctx, x, y + 14, 16, 4, 'rgba(0,0,0,0.2)');
            drawLizard(ctx, x, y, { facing: Math.PI / 2, lying: true }, t);
        }
    },

    drawCruiser(ctx, x, y, rot, sc, t, upside) {
        if (y < -120 || y > VIEW_H + 120) return;
        ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
        if (upside) {            // stuck in a snowbank, legs wiggling
            ellipse(ctx, 0, 16, 60, 22, '#ffffff');
            ctx.fillStyle = '#2b241d'; const w = Math.sin(t * 14) * 5;
            ctx.fillRect(-10 + w, 10, 6, 26); ctx.fillRect(4 - w, 10, 6, 26);
            ctx.restore();
            if (this.endT > 2.4) {   // Biscuit the bloodhound pops out
                const bx = x - 70 + Math.min(1, (this.endT - 2.4)) * -120, by = y + 20;
                ellipse(ctx, bx, by, 14, 9, '#a0662a'); circle(ctx, bx + 12, by - 8, 8, '#a0662a');
                ellipse(ctx, bx + 8, by - 2, 3, 8, '#6a3a14'); ellipse(ctx, bx + 18, by - 2, 3, 8, '#6a3a14');
                circle(ctx, bx + 14, by - 10, 1.5, '#1b1b2f');
                outlinedText(ctx, 'ARF!', bx, by - 34, 14, '#ffd0a8');
            }
            return;
        }
        ellipse(ctx, 0, 24, 40, 8, 'rgba(0,0,0,0.25)');
        ctx.fillStyle = '#444'; ctx.fillRect(-30, 18, 24, 5); ctx.fillRect(6, 18, 24, 5);     // runners
        rrect(ctx, -26, -6, 52, 26, 8, '#1f3a6b');
        rrect(ctx, -26, -6, 52, 8, 4, '#2f5aa0');
        outlinedText(ctx, 'WARDEN', 0, 12, 8, '#ffe066');
        const blink = Math.floor(t * 6) % 2;
        circle(ctx, -8, -10, 4, blink ? '#ff4d3a' : '#2f80ed'); circle(ctx, 8, -10, 4, blink ? '#2f80ed' : '#ff4d3a');
        drawPerson(ctx, 0, -6, WARDEN_LOOK, { facing: Math.PI / 2, noShadow: true });
        // Biscuit in the sidecar, ears flapping
        rrect(ctx, 28, 0, 22, 18, 6, '#1f3a6b');
        circle(ctx, 39, -2, 8, '#a0662a');
        ellipse(ctx, 32, 2 + Math.sin(t * 20) * 2, 3, 8, '#6a3a14'); ellipse(ctx, 46, 2 - Math.sin(t * 20) * 2, 3, 8, '#6a3a14');
        circle(ctx, 39, 2, 2, '#1b1b2f');
        ctx.restore();
    },

    drawHud(ctx, game) {
        // coins
        circle(ctx, VIEW_W - 110, 26, 10, '#ffd23f'); circle(ctx, VIEW_W - 110, 26, 6, '#f0b400');
        outlinedText(ctx, `x ${game.progress.coins}`, VIEW_W - 94, 27, 20, '#ffe066', 'left');
        // how far down the mountain you are
        const k = clamp(this.d / SKI_LEN, 0, 1), bx = VIEW_W - 30, by = 60, bh = 400;
        rrect(ctx, bx - 6, by, 12, bh, 6, 'rgba(0,0,0,0.45)');
        rrect(ctx, bx - 4, by + 2, 8, Math.max(6, (bh - 4) * k), 4, '#7fd3ff');
        outlinedText(ctx, 'TOP', bx, by - 12, 11, '#ffffff'); outlinedText(ctx, 'BOTTOM', bx - 6, by + bh + 14, 11, '#ffffff');
        circle(ctx, bx, by + bh * k, 7, '#ffe066');
        // how close the Warden is
        rrect(ctx, 14, 16, 260, 22, 7, 'rgba(0,0,0,0.6)');
        const gk = this.gap / 100;
        rrect(ctx, 16, 18, Math.max(8, 256 * gk), 18, 5, gk > 0.5 ? '#6fdc5a' : gk > 0.25 ? '#ffd23f' : '#ff4d6d');
        outlinedText(ctx, gk > 0.25 ? 'ESCAPE METER' : 'THE WARDEN IS RIGHT BEHIND YOU!', 145, 28, 12, '#ffffff');
        outlinedText(ctx, `Time: ${this.timeText(this.time || 0)}    Wipeouts: ${this.crashes}`, 14, 56, 13, '#ffffff', 'left');
        // how to play
        if ((this.time || 0) < 8 || this.countdown > 0) {
            rrect(ctx, VIEW_W / 2 - 330, VIEW_H - 40, 660, 28, 8, 'rgba(0,0,0,0.6)');
            outlinedText(ctx, 'LEFT/RIGHT = steer    DOWN = go FAST    UP = slow down    SPACE = hop    P = pause', VIEW_W / 2, VIEW_H - 26, 14, '#ffe066');
        }
        if (this.countdown > 0) outlinedText(ctx, String(Math.ceil(this.countdown)), VIEW_W / 2, VIEW_H / 2, 90, '#ffe066');
        else if ((this.time || 0) < 0.8) outlinedText(ctx, 'GO!', VIEW_W / 2, VIEW_H / 2, 90, '#6fdc5a');
        if (this.paused) game.drawOverlay('PAUSED', ['Press P to keep skiing', 'Press X to go back to the summit']);
        if (this.phase === 'caught' && this.endT > 0.5) {
            game.drawOverlay('CAUGHT... ALMOST!', ['The Warden grabbed your scarf... but you wriggled free!', 'Try the run again. (Press DOWN to go faster and get away!)', 'ENTER = try again      X = back to the summit']);
        }
    },
};
