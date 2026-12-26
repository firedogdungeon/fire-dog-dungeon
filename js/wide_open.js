// ============================================================
//  WIDE_OPEN.JS - THE OPEN WORLD STARTS HERE!
//
//  THE WIDE OPEN is a GIANT cavern past Uncle Doug's nap hole.
//  It's not a level with a boss at the end. It's a place to
//  ROAM: walk anywhere, talk to people, find secrets.
//
//  OPEN WORLD RULE: you can always RUN AWAY from a fight here.
//  Monsters chase you for a while, then give up and go home.
//  (Bosses never give up. Those doors lock!)
//
//    #  rock wall       .  cave floor     ,  dirt path
//    w  underground river (can't swim!)   =  wooden bridge
//    c  glowing mushrooms   T  giant mushroom   q  crystals
//    o  boulder         v  purple cracks (Shades live here...)
//    f  the travelers' campfire (CHECKPOINT!)
//    N  Uncle Doug's nap hole (back down to the Secret Tunnels)
//    U  the trail to the MOUNTAINS
//    I  the Stalagmite Inn      E  the inn's front door
//    S  Flint's Wagon (a SHOP)  Y  the signpost
//    W  a WANTED poster (walk up + ENTER to tear it down!)
//    K  an ANCIENT CARVING      P  where you start
//
//  NEW AREAS (the Wide Open got MUCH bigger!):
//    BURROWTOWN (east): where surface folks are moving down to live
//      H  a burrow house   k  a market stall   L  a lantern   n  the town sign
//    the GLOWSHROOM FOREST (south-east)
//      _  the glow chasm (too deep to cross!)  u  a BOUNCE MUSHROOM (step on it!)
//    ECHO LAKE (south-west)
//      |  the waterfall   d  a raft dock (ENTER = ride the raft)
//    Everywhere:  m  a mushroom to pick (cook 3 at a campfire = soup!)
//                 C  a treasure chest   j  roots (Sparky can BURN them away)
//
//  Creatures: g Glooblet  z Zipwing  r Grumblestone  b Crunchbug
//             s Slime Spitter  x Shade  G one of the Warden's goons
//             %  a MIMICAP (it LOOKS like a mushroom...)
//  People:    1 Tilly  2 Mr. Pocket  3 Rumor Rick  4 Old Fennick
//             5 Flora (Flint's sister)  6 Gus the Bunker Guide
//             (Burrowtown, the forest and the lake have lots more!)
//  Secrets:   Z Tilly's lost turtle   @ ...something on a ledge
// ============================================================

const WIDE_1 = [
    '########################################################################################################################',
    '########.##########ww###################################################################################################',
    '#####.......#######ww##########UUU########################K#############################################################',
    '###...T.....c.####ww###########,,,############..............$.##########################################################',
    '##.c.....z.....###ww######.....,,,.....#...........!...z....@.##########################################################',
    '##h.......T....###ww####.......,,,..........r.....z...........##########################################################',
    '##...........m.###ww###....o...,,,............................##########################################################',
    '#.c.........z...###ww##......G.,,,..........############################################################################',
    '##...g.m.......####ww#.........,,,.G........#########################################.##.#,,,.....######################',
    '##.Z.........c.####ww##........,,,........#########################################.......,,,.............##############',
    '##...c.........###ww###........,,,...o....######################################.........L,,,...............############',
    '###...........####ww####.......,G,.......###################################..............,,,.................##########',
    '#####........#####ww######.....,,,.....####################################...........HHH.,,,..HHH............pC########',
    '########.....#####ww###########,,,########################################............HHH.,,,..HHH.............m.#######',
    '##########...######ww##########,,,###################.###################.............HHH.,i,..HHH................######',
    '##########...######ww##########,,,##############IIIIIIIIIII############...................,,,.......................####',
    '##########...##################,,,W############mIIIIIIIIIII.##########....................,,,........................###',
    '##########...###############...,,,...#########..IIIIIIIIIII..########...HHH..HHH..HHH.....,,,...HHH..HHH..HHH........###',
    '######...........#########.....,,,.....######...IIIIIEIIIIIo..#######...HHH..HHH..HHH.....,,,...HHH..HHH..HHH........###',
    '####..m.......S...w#####W......,,,......####W.................#######...HHH..HHH..HHH.k.k.,,,...HHH..HHH..HHH...m.$..?##',
    '###.T.......m5....ww####.c...Y.,,,.3.....###.....4......6......####n#.L...................,,,.L.................L......#',
    '##....1...m,,,,,,=====,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,c,,,,,,,,,,,,,,7,,,,,,,,,,,,e,,,,,,,,,,,,,,,0,,,,,,,,,,,,,.#',
    '##......f..,,,,,,=====,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,8,,,,,,,,,,,,,,,,,,9,,,,,,,,,,,,a,,,,,.#',
    '#..........,,,,,,=====,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,.#',
    '##..2.....,,,.....ww.###.......,,,......c######.............########............L.........,,,...........L............$.#',
    '##.T......,,,.....ww.####.o....,,,....o.#########.........##########....HHH..HHH..HHH.k.k.,,,...HHH..HHH..HHH.........##',
    '###.......,,,.....ww######.....,,,.....##############.###############...HHH..HHH..HHH.....,,,...HHH..HHH..HHH.........##',
    '####......,,,.....w#########...,,,...################################...HHH..HHH..HHH.....,,,...HHH..HHH..HHH.........##',
    '######....,,,....##############,,,#####################################...................,,,.......................####',
    '#########W,,,##################,r,#####################################...................,,,.................f....#####',
    '########,,,,,##################,,,######################################..............HHH.,,,..HHH...........y....######',
    '#######,,b,,,##################,,,##################.#####################............HHH.,,,..HHH...............#######',
    '#######,,,,,###################,,,#############...........#################...........HHH.,,,..HHH..............########',
    '#######,,,####################,,,,###########............q..#################........l....,,,.................##########',
    '####W##,,,################W###,,,,##########.o...............####################.........,,,L...............###########',
    '####...,,,...############.....,,,...#######.......vv.....xc...####################........,,,...........################',
    '###....,,,....##########.........m..c###W##............v......########################....,,,.m........#################',
    '##.....,....g.?.........$......,,,,,,,,,,,,,,$,*,,,x,...v.v....###########################,,,#######...#################',
    '##.....,.P..............c..g...,,,,,,,,,,,,,,,,,v,,,,.........######################################...#################',
    '#.............g................,,g,,,,,,,,,,,,,,,,,,,..x....q.######################################...#################',
    '##............o#########.....s.......#######.........v....h..#######################################.c.#################',
    '##...m..N......##########...........#########....q..........########################################...#################',
    '###...........################.################...........##########################################g..#################',
    '####.........######################################...##############################################...#################',
    '#######...#########################################...##############################################...#################',
    '#######...#########################################...##############################################...#################',
    '#######...#########################################...##########################################.........###############',
    '#######.m.#########################################...#########################################...........##############',
    '#######.m.#########################################...#########################################...$q......##############',
    '#######...#########################################...#########################################..c........##############',
    '#######$..........##................###############..........######...........##################........################',
    '#######.................##|||||##......#.##########.................m.c..........###################.......#######K#####',
    '#######.................W#wwwww##........#.########................................##############..............#......##',
    '#############.............wwwww.......o......################...............c.......############......s........#.....m##',
    '###########.....c....z$...wwwww..r............#############...c........$.........c....########.m...............j......##',
    '#########.........rc...........................############..............%............#######...c...m..c.......jb.....##',
    '########.....c.o.....wwwwwwwwwwwwwww............W#########......$.....t........%...c.._#####...............g.......C..##',
    '######...........mwwwwwwwwwwwwwwwwwwwww...........#######......%.......c..............__####..........................##',
    '#######..........wwwwwwwwwwwwwwwwwwwwwww.....or....######......................g......__###_.............$..%....%..####',
    '#####.......c..wwwwwwwwwwwwwwwwwwwwwwwwwww.........######.c...q.....q...$.......m.....__##__..................c.....####',
    '###...........wwwwwwwwwwwwwwwwwwwwwwwwwwwww.......m######...C.......................u.__##__.u.....q......%..........###',
    '###..C.......wwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.q...m...####.........c...................__##__..................T......###',
    '###......j...wwwwwwwwwwwww......wwwwwwwwwwww.m.......####........g....c......c........_###__............T.....$......###',
    '###......j...wwwwwwwwwwwwwd.....wwwwwwwwwwww.......$.####.................m...........__##__..c..m...............s.m.###',
    '###......jd..wwwwwwwwwwwww..C...wwwwwwwwwwww........######..................T.....Q..._###__.........................###',
    '###..........wwwwwwwwwwwww......wwwwwwwwwwww....o...?#####............................####__..............Tm.........###',
    '###..........wwwwwwwwwwwww..d...wwwwwwwwwwww..cm....########................m.....q.u#####__.......T.z..............####',
    '#####........wwwwwwwwwwwwwwwwwwwwwwwwwwwwwww........########..............c.c.c.....#######_...................T....####',
    '#####.........wwwwwwwwwwwwwwwwwwwwwwwwwwwww.....$..###########..$....c..q.s........########_........c............c..####',
    '#####...c......wwwwwwwwwwwwwwwwwwwwwwwwwww.........m#############.....m..........##########_....c......T............####',
    '######......V....wwwwwwwwwwwwwwwwwwwwwww....z.....################..#.........u#############.u......m....Mc........#####',
    '#######...........wwwwwwwwwwwwwwwwwwwww...........############################################.......g............######',
    '#########............wwwwwwwwwwwwwww.......z.....#############################################.........c..m......#######',
    '##########............................c.........###############################################.................########',
    '##########........z.........d................#.##########################....u..#################........T.....#########',
    '############......m........O......c..........###########################..c......###################..$.....############',
    '##############...............cb.........C..#############################....C....#######################################',
    '##################.................m...#################################.%.b.....#######################################',
    '######################............#######################################.......########################################',
    '########################################################################################################################',
    '########################################################################################################################',
    '########################################################################################################################',
    '########################################################################################################################',
    '########################################################################################################################'
];

// the inside of the Stalagmite Inn
//    .  wood floor   r  rug   d  front desk   f  fireplace   q  mini fridge
//    p  potted mushroom   z  comfy chair   X  the front door (walk out)
//    M  Mrs. Burrows   j  Penny   k  Grandma Gertie   n  Salesman Sal   u  Officer Doyle
const INN_1 = [
    '####################',
    '#p.....ffff......pq#',
    '#.........k........#',
    '#...M..............#',
    '#.dddddd......z.z..#',
    '#.........rrrrrr...#',
    '#.u.......rrjrrr...#',
    '#.zzz.....rrrrrr.n.#',
    '#..................#',
    '#p.......P.......p.#',
    '#########XX#########',
];

// bounce mushrooms (u) and raft docks (d) come in PAIRS: [from x, from y, to x, to y] (in tiles)
const WIDE_PADS = [[84, 60, 93, 60], [84, 66, 93, 70], [78, 70, 77, 74]];
const HUSH_WALL = [[119, 21], [119, 22], [119, 23]];   // the wall that isn't a wall (east end of Burrowtown's main road)
const LAKE_LAND = [35, 55];
// RIVERS off Echo Lake (raft them!). [x1, y1, x2, y2] in tiles. The water flows back DOWN to the lake,
// so paddling out is work... and floating home is easy.
const WIDE_RIVERS = [
    [18, 1, 20, 20], [18, 24, 20, 56],       // the WEST RUN: north from the lake, under the big road bridge, up to the old camp
    [44, 61, 105, 63],                        // the EAST RUN: across the middle, over the canyon, into the far southeast
];
const WIDE_RIVER_BRIDGES = [[18, 37, 20, 39], [18, 51, 20, 53], [47, 61, 49, 63], [70, 61, 72, 63]];
const WIDE_RIVER_DOCKS = [[17, 19], [17, 24], [21, 38], [58, 64], [100, 64]];
function carveWideRivers(L) {
    const set = (x1, y1, x2, y2, t) => { for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) if (L.tiles[y] && L.tiles[y][x] !== undefined && !(t === 'w' && L.tiles[y][x] === '=')) L.tiles[y][x] = t; };
    for (const r of WIDE_RIVERS) set(...r, 'w');
    for (const b of WIDE_RIVER_BRIDGES) set(...b, '=');
    for (const [x, y] of WIDE_RIVER_DOCKS) L.tiles[y][x] = 'd';
    // (nothing gets to spawn in the river)
    const dry = (s) => { const t = L.tiles[Math.floor(s.y / TILE)][Math.floor(s.x / TILE)]; return t !== 'w' && t !== '=' && t !== 'd'; };
    L.monsterSpawns = L.monsterSpawns.filter(dry); L.pickupSpawns = L.pickupSpawns.filter(dry);
}     // where the gliders splash down (Echo Lake)
const LAKE_CAMP = [42, 57];     // the camp spot on the shore
const WIDE_RAFTS = [[28, 74, 28, 66], [10, 64, 26, 63]];

const WIDE_PEOPLE = { 1: 'tilly', 2: 'pocket', 3: 'rick', 4: 'fennick', 5: 'flora', 6: 'gus',
    // BURROWTOWN
    7: 'pebble', 8: 'fernsby', 9: 'quill', 0: 'purl', a: 'bea', e: 'zara', i: 'rhonda', l: 'pell', p: 'sol', y: 'rocco',
    // the GLOWSHROOM FOREST
    t: 'fran', Q: 'boing', M: 'mosswhisker',
    // ECHO LAKE
    O: 'finn', V: 'gil' };
const GOON_SHOUTS = ['There they are!', 'The Warden wants you!', 'HALT! Outlaws!', 'Get the fire dog!', 'Stop right there!'];
const GIVE_UP_SAYS = ['...forget it.', 'Hmph!', '*pant pant* ...nope.', 'Too far!', 'Not worth it.'];
const POSTER_RIPS = [
    ['dana', 'Not even a good likeness.'], ['lizard', 'He\'s WAY more handsome in person.'], ['dog', 'Woof! (That\'s not even my good side!)'],
    ['hero', 'RIIIIIP!'], ['lizard', 'Can I eat it? I\'m going to eat it. *chomp* ...Paper. Not great.'], ['dana', 'One less lie on the wall.'],
];

function drawWall(ctx, L, tx, ty, px, py, v) {
    ctx.fillStyle = '#17141c';
    ctx.fillRect(px, py, TILE, TILE);
    const below = L.tile(tx, ty + 1);
    if ('#IKWRHn|j'.includes(below) || below === 'w') return;
    const fy = py + TILE * 0.45;
    ctx.fillStyle = '#3b3446'; ctx.fillRect(px, fy, TILE, TILE * 0.55);
    ctx.fillStyle = '#554b64'; ctx.fillRect(px, fy, TILE, 4);
    ctx.fillStyle = '#2e2838'; ctx.fillRect(px + (v % 3) * 12 + 4, fy + 9, 12, 3);
    if (v % 5 === 0) {                                     // glowing moss
        ctx.fillStyle = 'rgba(120,255,170,0.35)';
        ctx.fillRect(px + (v % 30) + 4, fy + 14, 8, 3);
    }
}
// Burrowtown's walls are painted with glowing STARS (folks miss the sky)
function drawPaintedStars(ctx, px, py, v, time) {
    if (v % 3 !== 0) return;
    const tw = 0.55 + Math.sin(time * 2 + v) * 0.35;
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 2; i++) {
        const x = px + ((v >> (i * 4)) % 40) + 4, y = py + ((v >> (i * 4 + 2)) % 30) + 4;
        circle(ctx, x, y, 5, `rgba(255,240,170,${0.18 * tw})`);
        circle(ctx, x, y, 1.6, `rgba(255,250,220,${tw})`);
    }
    ctx.globalCompositeOperation = 'source-over';
}

const WIDE_THEME = {
    tileChars: '#.,w=coTqvfNUIESWRKYHkn_juCdL|}',
    solid: '#wotqfIWRKYHkn_jCL|',
    floor: '.',
    groundChars: '.,',

    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#' || t === '}') { drawWall(ctx, L, tx, ty, px, py, v); if (tx >= 64 && ty < 40) drawPaintedStars(ctx, px, py, v, time); if (t === '}' && game.progress.seen.hushMap && Math.sin(time * 2 + ty) > 0.6) { ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fillRect(px, py, TILE, TILE); } return; }
        if (t === 'H') { if (L.tile(tx - 1, ty) !== 'H' && L.tile(tx, ty - 1) !== 'H') { if (tx === 86 && ty === 30) this.drawPostOffice(ctx, px, py, time); else this.drawBurrowHouse(ctx, px, py, time, v); } return; }
        if (t === 'n') { drawWall(ctx, L, tx, ty, px, py, v); return; }      // (the town sign itself is drawn in drawOver)
        if (t === '|') { this.drawWaterfall(ctx, px, py, time, tx); return; }
        if (t === '_') { this.drawChasm(ctx, L, tx, ty, px, py, time, v); return; }
        if (t === 'W' || t === 'R') { drawWall(ctx, L, tx, ty, px, py, v); this.drawPoster(ctx, px, py, t === 'R', v); return; }
        if (t === 'K') { drawWall(ctx, L, tx, ty, px, py, v); this.drawCarving(ctx, px, py, time); return; }
        if (t === 'I') { this.drawInn(ctx, L, tx, ty, px, py, time, v); return; }
        if (t === 'E') { this.drawInnDoor(ctx, px, py, time); return; }
        if (t === 'w' || t === '=') { this.drawWater(ctx, px, py, time, tx, ty); if (t === '=') this.drawBridge(ctx, L, tx, ty, px, py); return; }

        // ---- the ground ----
        if (t === ',' || t === 'U') {
            ctx.fillStyle = ['#4d3f33', '#4a3c30', '#504236'][v % 3];
            ctx.fillRect(px, py, TILE, TILE);
            if (v % 4 === 0) circle(ctx, px + (v % 34) + 6, py + ((v >> 4) % 34) + 6, 2.5, '#6a5846');
        } else {
            ctx.fillStyle = ['#34303d', '#312d3a', '#37333f', '#332f3c'][v % 4];
            ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = 'rgba(0,0,0,0.15)';
            ctx.fillRect(px, py, TILE, 2); ctx.fillRect(px, py, 2, TILE);
            if (v % 7 === 0) circle(ctx, px + (v % 30) + 8, py + ((v >> 3) % 30) + 8, 2.5, 'rgba(140,255,170,0.18)');
        }
        if ('#IKWR'.includes(L.tile(tx, ty - 1))) { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px, py, TILE, 10); }

        // ---- things on the ground ----
        if (t === 'c') this.drawMushrooms(ctx, px, py, time, v);
        if (t === 'T') this.drawBigMushroom(ctx, px, py, time, v);
        if (t === 'q') DUNGEON_THEME.drawCrystal(ctx, tx, px, py, time);
        if (t === 'o') CAVE_THEME.drawRubble(ctx, px, py, v);
        if (t === 'v') this.drawCracks(ctx, px, py, time, v);
        if (t === 'f') this.drawCampfire(ctx, px, py, time);
        if (t === 'N') this.drawNapHole(ctx, px, py, time);
        if (t === 'U' && L.tile(tx - 1, ty) === 'U' && L.tile(tx + 1, ty) === 'U') this.drawTrailSign(ctx, px, py, time);
        if (t === 'S') this.drawWagon(ctx, px, py, time);
        if (t === 'Y') this.drawSignpost(ctx, px, py);
        if (t === 'k') this.drawStall(ctx, px, py, v);
        if (t === 'L') this.drawLantern(ctx, px, py, time, v);
        if (t === 'u') this.drawBouncer(ctx, px, py, time);
        if (t === 'j') this.drawRoots(ctx, px, py, time);
        if (t === 'C') this.drawChest(ctx, px, py, time, game.progress.chests.includes(`wide:${tx},${ty}`));
        if (t === 'd') this.drawDock(ctx, px, py, time);
    },

    // ---- BURROWTOWN ----
    drawBurrowHouse(ctx, px, py, time, v) {
        // a cozy home dug into a big rock (3x3 tiles), with a round door
        for (let i = 0; i < 9; i++) { ctx.fillStyle = ['#34303d', '#312d3a', '#37333f'][i % 3]; ctx.fillRect(px + (i % 3) * TILE, py + Math.floor(i / 3) * TILE, TILE, TILE); }
        ellipse(ctx, px + 72, py + 132, 70, 12, 'rgba(0,0,0,0.3)');
        ctx.fillStyle = ['#6a5e70', '#5e6a70', '#706a5e'][v % 3];
        ctx.beginPath(); ctx.moveTo(px + 6, py + 134); ctx.quadraticCurveTo(px + 4, py + 10, px + 72, py + 6); ctx.quadraticCurveTo(px + 140, py + 10, px + 138, py + 134); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.ellipse(px + 50, py + 40, 30, 14, -0.4, 0, 7); ctx.fill();
        ellipse(ctx, px + 72, py + 108, 22, 26, '#5a3a22');
        ellipse(ctx, px + 72, py + 108, 18, 22, ['#c0392b', '#2f6b4a', '#2f80ed', '#9b6bff'][v % 4]);
        circle(ctx, px + 82, py + 112, 2.5, '#ffd23f');
        const glow = 0.7 + Math.sin(time * 2 + v) * 0.15;
        for (const wx of [px + 30, px + 114]) { circle(ctx, wx, py + 78, 12, '#2b1d12'); circle(ctx, wx, py + 78, 9, `rgba(255,200,110,${glow})`); }
        ctx.strokeStyle = 'rgba(200,200,220,0.25)'; ctx.lineWidth = 3;     // a little chimney pipe, with smoke
        ctx.fillStyle = '#4a4a52'; ctx.fillRect(px + 98, py + 4, 10, 20);
        for (let i = 0; i < 3; i++) { const s = (time * 0.4 + i / 3) % 1; circle(ctx, px + 103 + Math.sin(time + i) * 4, py - s * 40, 4 + s * 5, `rgba(210,210,220,${0.3 * (1 - s)})`); }
    },
    // the BURROWTOWN POST OFFICE. Granny's letters come here: P.O. Box 9 (it glows when there's mail!)
    drawPostOffice(ctx, px, py, time) {
        for (let i = 0; i < 9; i++) { ctx.fillStyle = ['#34303d', '#312d3a', '#37333f'][i % 3]; ctx.fillRect(px + (i % 3) * TILE, py + Math.floor(i / 3) * TILE, TILE, TILE); }
        ellipse(ctx, px + 72, py + 136, 72, 12, 'rgba(0,0,0,0.3)');
        rrect(ctx, px + 4, py + 26, 136, 110, 6, '#5e6a78');                  // a square little building
        rrect(ctx, px, py + 20, 144, 12, 4, '#3a4a6a');                       // the roof ledge
        rrect(ctx, px + 16, py, 112, 24, 5, '#2b1d12');                       // the sign
        rrect(ctx, px + 18, py + 2, 108, 20, 4, '#2f4a8a');
        outlinedText(ctx, 'POST OFFICE', px + 72, py + 12, 12, '#ffd23f');
        // the wall of P.O. boxes
        rrect(ctx, px + 10, py + 38, 56, 58, 3, '#3a2a1a');
        const pr = game.progress, waiting = postWaiting(pr);
        for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
            const bx = px + 13 + c * 17.5, by = py + 41 + r * 13.5, ours = r === 2 && c === 2;      // (Box 9!)
            rrect(ctx, bx, by, 15, 11, 2, ours ? '#e8c050' : '#a8844a');
            circle(ctx, bx + 12, by + 5.5, 1.3, '#2b1d12');
            if (ours) { ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.arc(bx + 5.5, by + 6.5, 4, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#f2efe6'; ctx.fillRect(bx + 4.5, by + 6.5, 2, 3); }
        }
        if (waiting) { ctx.strokeStyle = `rgba(255,230,100,${0.55 + Math.sin(time * 5) * 0.35})`; ctx.lineWidth = 3; ctx.strokeRect(px + 13 + 35 - 2, py + 41 + 27 - 2, 19, 15); }
        // a big blue mailbox out front
        rrect(ctx, px + 20, py + 102, 26, 32, 5, '#2f4a8a'); ctx.fillStyle = '#1a2a4a'; ctx.fillRect(px + 25, py + 110, 16, 3);
        outlinedText(ctx, 'MAIL', px + 33, py + 122, 8, '#ffffff');
        // the door (with a little round window)
        rrect(ctx, px + 80, py + 58, 46, 78, 5, '#5a3a22');
        rrect(ctx, px + 84, py + 62, 38, 72, 4, '#2f6b8a');
        circle(ctx, px + 103, py + 80, 9, '#2b1d12'); circle(ctx, px + 103, py + 80, 7, `rgba(255,200,110,${0.75 + Math.sin(time * 2) * 0.12})`);
        circle(ctx, px + 115, py + 104, 2.5, '#ffd23f');
        outlinedText(ctx, 'OPEN', px + 103, py + 118, 9, '#ffe066');
    },
    drawTownSign(ctx, px, py) {
        rrect(ctx, px - 70, py + 8, 190, 34, 6, '#2b1d12');
        rrect(ctx, px - 68, py + 10, 186, 30, 5, '#c98a3c');
        outlinedText(ctx, 'BURROWTOWN', px + 25, py + 20, 14, '#fff4d0');
        outlinedText(ctx, 'population: MORE EVERY DAY', px + 25, py + 33, 9, '#fff4d0');
    },
    drawStall(ctx, px, py, v) {
        rrect(ctx, px + 2, py + 18, 44, 26, 3, '#7a5236');
        for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#f2efe6' : ['#c0392b', '#2f6b4a', '#2f80ed'][v % 3]; ctx.fillRect(px + i * 9.6, py, 9.6, 14); }
        for (let i = 0; i < 4; i++) circle(ctx, px + 10 + i * 9, py + 24, 4, ['#7fffb0', '#ffb3f0', '#ffd23f', '#9be7ff'][(v + i) % 4]);
    },
    drawLantern(ctx, px, py, time, v) {
        ctx.fillStyle = '#2b2b33'; ctx.fillRect(px + 22, py, 4, 42);
        rrect(ctx, px + 16, py - 8, 16, 18, 4, '#ffd27a');
    },
    // the soft light around lanterns and campfires (drawn after all the tiles: see Level.draw)
    drawOver(ctx, L, t, tx, ty, px, py, time) {
        if (t === 'n') { this.drawTownSign(ctx, px, py); return; }
        if (t !== 'L' && t !== 'f') return;
        ctx.globalCompositeOperation = 'lighter';
        if (t === 'L') circle(ctx, px + 24, py + 2, 34, `rgba(255,200,110,${0.16 + Math.sin(time * 4 + tileHash(tx, ty)) * 0.04})`);
        else circle(ctx, px + 24, py + 28, 70, `rgba(255,140,40,${0.14 * (0.8 + Math.sin(time * 9) * 0.15)})`);
        ctx.globalCompositeOperation = 'source-over';
        if (t === 'L') rrect(ctx, px + 16, py - 8, 16, 18, 4, '#ffd27a');     // (the lantern itself on top of its glow)
    },

    // ---- THE GLOWSHROOM FOREST ----
    drawChasm(ctx, L, tx, ty, px, py, time, v) {
        ctx.fillStyle = '#06040a'; ctx.fillRect(px, py, TILE, TILE);
        const a = 0.25 + Math.sin(time * 1.5 + ty * 0.4) * 0.12;
        ctx.globalCompositeOperation = 'lighter';
        if (v % 4 === 0) circle(ctx, px + (v % 36) + 6, py + ((v >> 3) % 36) + 6, 2, `rgba(120,255,200,${a * 2})`);     // glowing specks, waaay down
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = 'rgba(80,220,160,0.25)';
        if (L.tile(tx - 1, ty) !== '_') ctx.fillRect(px, py, 4, TILE);
        if (L.tile(tx + 1, ty) !== '_') ctx.fillRect(px + TILE - 4, py, 4, TILE);
    },
    drawBouncer(ctx, px, py, time) {
        const squish = 1 + Math.sin(time * 6) * 0.08;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, px + 24, py + 24, 30, 'rgba(255,120,220,0.18)');
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = '#e8e2d8'; ctx.fillRect(px + 19, py + 26, 10, 14);
        ctx.fillStyle = '#ff6fd8';
        ctx.beginPath(); ctx.ellipse(px + 24, py + 26, 22 * squish, 15 / squish, 0, Math.PI, 0); ctx.fill();
        for (const [ox, oy] of [[-10, -6], [4, -10], [12, -3]]) circle(ctx, px + 24 + ox, py + 26 + oy, 3, '#ffd6f4');
        outlinedText(ctx, 'BOING', px + 24, py + 4 + Math.sin(time * 5) * 3, 10, '#ffb3f0');
    },
    drawRoots(ctx, px, py, time) {
        ctx.fillStyle = '#2a1f18'; ctx.fillRect(px, py, TILE, TILE);
        ctx.strokeStyle = '#6a5a3a'; ctx.lineWidth = 6; ctx.lineCap = 'round';
        for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(px + 4 + i * 13, py); ctx.quadraticCurveTo(px + 24 + Math.sin(i) * 14, py + 24, px + 44 - i * 13, py + TILE); ctx.stroke(); }
        ctx.strokeStyle = '#8a7a4a'; ctx.lineWidth = 2;
        for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(px + 8 + i * 15, py + 6); ctx.lineTo(px + 14 + i * 12, py + 40); ctx.stroke(); }
    },
    drawChest(ctx, px, py, time, open) {
        ellipse(ctx, px + 24, py + 40, 18, 5, 'rgba(0,0,0,0.35)');
        if (open) {
            rrect(ctx, px + 8, py + 20, 32, 20, 3, '#7a4a22');
            rrect(ctx, px + 8, py + 6, 32, 12, 3, '#5a3a1a');
            return;
        }
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, px + 24, py + 26, 28, `rgba(255,220,100,${0.12 + Math.sin(time * 3) * 0.06})`);
        ctx.globalCompositeOperation = 'source-over';
        rrect(ctx, px + 8, py + 16, 32, 24, 4, '#8a5a2a');
        rrect(ctx, px + 8, py + 12, 32, 12, 5, '#a8743f');
        ctx.fillStyle = '#ffd23f'; ctx.fillRect(px + 8, py + 22, 32, 3); ctx.fillRect(px + 21, py + 20, 6, 8);
    },

    // ---- ECHO LAKE ----
    drawWaterfall(ctx, px, py, time, tx) {
        ctx.fillStyle = '#3a6a9a'; ctx.fillRect(px, py, TILE, TILE);
        for (let i = 0; i < 5; i++) {
            const y = py + ((time * 160 + i * 23 + tx * 11) % TILE);
            ctx.fillStyle = 'rgba(220,240,255,0.55)'; ctx.fillRect(px + 4 + i * 9, y, 3, 14);
        }
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, px + 24, py + TILE, 26, 'rgba(200,240,255,0.15)');
        ctx.globalCompositeOperation = 'source-over';
    },
    drawDock(ctx, px, py, time) {
        ctx.fillStyle = '#7a5236'; ctx.fillRect(px + 2, py + 6, TILE - 4, TILE - 12);
        ctx.fillStyle = '#5a3a22'; for (let i = 0; i < 4; i++) ctx.fillRect(px + 2 + i * 11, py + 6, 2, TILE - 12);
        rrect(ctx, px + 8, py + 14, 32, 20, 4, '#a07a4a');               // the raft, tied up
        ctx.fillStyle = '#6a4a2a'; ctx.fillRect(px + 8, py + 20, 32, 2); ctx.fillRect(px + 8, py + 27, 32, 2);
        outlinedText(ctx, 'RAFT', px + 24, py - 2 + Math.sin(time * 4) * 2, 10, '#9be7ff');
    },

    drawWater(ctx, px, py, time, tx, ty) {
        ctx.fillStyle = '#1b3350'; ctx.fillRect(px, py, TILE, TILE);
        for (let i = 0; i < 3; i++) {
            const y = py + ((i * 17 + time * 30 + tx * 7) % TILE);
            ctx.fillStyle = 'rgba(140,200,255,0.18)';
            ctx.fillRect(px + 6 + i * 12, y, 10, 2);
        }
    },

    drawBridge(ctx, L, tx, ty, px, py) {
        ctx.fillStyle = '#7a5236'; ctx.fillRect(px, py + 2, TILE, TILE - 4);
        ctx.fillStyle = '#5a3a22';
        for (let i = 0; i < 4; i++) ctx.fillRect(px + i * 12, py + 2, 2, TILE - 4);
        // which way does the water run under this bridge? (look past the planks, up and down)
        let up = ty, dn = ty; while (L.tile(tx, up) === '=') up--; while (L.tile(tx, dn) === '=') dn++;
        const ns = L.tile(tx, up) !== 'w' && L.tile(tx, dn) !== 'w';
        ctx.fillStyle = '#4a2e1a';
        if (!ns) { if (L.tile(tx, ty - 1) !== '=') ctx.fillRect(px, py, TILE, 5); if (L.tile(tx, ty + 1) !== '=') ctx.fillRect(px, py + TILE - 5, TILE, 5); }
        else { if (L.tile(tx - 1, ty) !== '=') ctx.fillRect(px, py, 5, TILE); if (L.tile(tx + 1, ty) !== '=') ctx.fillRect(px + TILE - 5, py, 5, TILE); }
    },

    drawMushrooms(ctx, px, py, time, v) {
        const glow = 0.7 + Math.sin(time * 2 + v) * 0.3, col = v % 2 ? '120,255,170' : '120,200,255';
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, px + 24, py + 26, 40, `rgba(${col},${0.12 * glow})`);
        ctx.globalCompositeOperation = 'source-over';
        for (const [ox, oy, s] of [[-10, 6, 7], [4, 0, 10], [14, 8, 6]]) {
            ctx.fillStyle = '#e8e2f0'; ctx.fillRect(px + 24 + ox - 2, py + 24 + oy, 4, s);
            ctx.fillStyle = `rgba(${col},${0.7 + glow * 0.3})`;
            ctx.beginPath(); ctx.arc(px + 24 + ox, py + 24 + oy, s, Math.PI, 0); ctx.fill();
        }
    },

    drawBigMushroom(ctx, px, py, time, v) {
        ellipse(ctx, px + 24, py + 42, 18, 5, 'rgba(0,0,0,0.35)');
        ctx.fillStyle = '#e8e2d8'; ctx.fillRect(px + 19, py + 16, 10, 26);
        const glow = 0.6 + Math.sin(time * 1.5 + v) * 0.25;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, px + 24, py + 12, 34, `rgba(255,120,200,${0.12 * glow})`);
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = '#b0407a';
        ctx.beginPath(); ctx.arc(px + 24, py + 18, 23, Math.PI, 0); ctx.fill();
        for (const [ox, oy] of [[-12, 8], [0, 3], [11, 9], [-4, 12]]) circle(ctx, px + 24 + ox, py + oy + 2, 3, `rgba(255,220,240,${0.6 + glow * 0.3})`);
    },

    drawCracks(ctx, px, py, time, v) {
        const a = 0.55 + Math.sin(time * 3 + v) * 0.25;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, px + 24, py + 24, 26, `rgba(142,68,255,${0.15 * a})`);
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = `rgba(200,140,255,${a})`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(px + 6, py + 12 + (v % 10)); ctx.lineTo(px + 18, py + 22); ctx.lineTo(px + 26, py + 18); ctx.lineTo(px + 40, py + 34);
        ctx.moveTo(px + 18, py + 22); ctx.lineTo(px + 16, py + 40); ctx.stroke();
        ctx.strokeStyle = `rgba(255,160,60,${a * 0.6})`; ctx.lineWidth = 1;      // a little orange, deep inside...
        ctx.beginPath(); ctx.moveTo(px + 19, py + 23); ctx.lineTo(px + 26, py + 19); ctx.stroke();
    },

    drawCampfire(ctx, px, py, time) {
        const glow = 0.8 + Math.sin(time * 9) * 0.15;
        for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; circle(ctx, px + 24 + Math.cos(a) * 17, py + 30 + Math.sin(a) * 9, 5, '#6a6470'); }
        ctx.fillStyle = '#5a3a22'; ctx.fillRect(px + 12, py + 28, 24, 5); ctx.fillRect(px + 20, py + 22, 6, 14);
        ctx.fillStyle = '#ff9f1c';
        ctx.beginPath(); ctx.moveTo(px + 14, py + 30); ctx.quadraticCurveTo(px + 24, py + 4 - glow * 6, px + 34, py + 30); ctx.fill();
        ctx.fillStyle = '#ffe066';
        ctx.beginPath(); ctx.moveTo(px + 19, py + 30); ctx.quadraticCurveTo(px + 24, py + 14 - glow * 4, px + 29, py + 30); ctx.fill();
    },

    drawNapHole(ctx, px, py, time) {
        ellipse(ctx, px + 24, py + 26, 24, 16, '#0a070c');
        ctx.strokeStyle = '#5a4430'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(px + 24, py + 26, 24, 16, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#9a8a70';
        ctx.fillRect(px + 15, py + 14, 3, 22); ctx.fillRect(px + 30, py + 14, 3, 22);
        for (let i = 0; i < 3; i++) ctx.fillRect(px + 15, py + 18 + i * 7, 18, 2);
        outlinedText(ctx, 'DOWN', px + 24, py - 4 + Math.sin(time * 4) * 3, 11, '#9be7ff');
    },

    drawTrailSign(ctx, px, py, time) {
        const bob = Math.sin(time * 4) * 4;
        ctx.fillStyle = 'rgba(255,224,102,0.8)';
        ctx.beginPath(); ctx.moveTo(px + 12, py + 24 + bob); ctx.lineTo(px + 36, py + 24 + bob); ctx.lineTo(px + 24, py + 8 + bob); ctx.fill();
        outlinedText(ctx, 'TO THE MOUNTAINS', px + 24, py + 40, 12, '#ffe066');
    },

    drawWagon(ctx, px, py, time) {
        circle(ctx, px + 2, py + 40, 7, '#2b1d12'); circle(ctx, px + 46, py + 40, 7, '#2b1d12');
        rrect(ctx, px - 8, py + 6, TILE + 16, 30, 4, '#8a5a2a');
        for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#f2efe6' : '#2f6b4a'; ctx.fillRect(px - 8 + i * 10.67, py - 8, 10.67, 14); }
        outlinedText(ctx, 'FLINT\'S', px + 24, py + 16, 9, '#ffe066');
        outlinedText(ctx, 'wagon', px + 24, py + 27, 8, '#ffffff');
        const bob = Math.sin(time * 5) * 3;
        ctx.fillStyle = 'rgba(255,224,102,0.8)';
        ctx.beginPath(); ctx.moveTo(px + 16, py - 24 + bob); ctx.lineTo(px + 32, py - 24 + bob); ctx.lineTo(px + 24, py - 14 + bob); ctx.fill();
    },

    drawSignpost(ctx, px, py) {
        ellipse(ctx, px + 24, py + 42, 10, 4, 'rgba(0,0,0,0.35)');
        ctx.fillStyle = '#6a4a2a'; ctx.fillRect(px + 21, py + 6, 6, 36);
        rrect(ctx, px + 4, py + 6, 40, 10, 2, '#a07a4a'); rrect(ctx, px + 8, py + 19, 36, 10, 2, '#a07a4a');
        ctx.fillStyle = '#6a4a2a';
        ctx.beginPath(); ctx.moveTo(px + 44, py + 6); ctx.lineTo(px + 50, py + 11); ctx.lineTo(px + 44, py + 16); ctx.fill();
        ctx.beginPath(); ctx.moveTo(px + 8, py + 19); ctx.lineTo(px + 2, py + 24); ctx.lineTo(px + 8, py + 29); ctx.fill();
    },

    // a government WANTED poster (or what's left of one)
    drawPoster(ctx, px, py, torn, v) {
        if (torn) {
            ctx.fillStyle = '#d8ccb0';
            ctx.beginPath(); ctx.moveTo(px + 10, py + 16); ctx.lineTo(px + 22, py + 16); ctx.lineTo(px + 14, py + 26); ctx.fill();
            ctx.beginPath(); ctx.moveTo(px + 36, py + 40); ctx.lineTo(px + 38, py + 30); ctx.lineTo(px + 30, py + 42); ctx.fill();
            return;
        }
        rrect(ctx, px + 5, py + 6, 38, 40, 2, '#efe4c8');
        ctx.fillStyle = '#c0392b'; ctx.fillRect(px + 5, py + 6, 38, 8);
        outlinedText(ctx, 'WANTED', px + 24, py + 10, 7, '#ffffff');
        // the FIRE DOG (drawn VERY mean, with a big scary fire breath)
        const fur = '#c8641e', dark = '#7a3410';
        ctx.fillStyle = dark; for (const lx of [14, 18, 25, 29]) ctx.fillRect(px + lx, py + 31, 3, 6);             // legs
        ellipse(ctx, px + 22, py + 29, 9, 5, fur);                                                                  // body
        ctx.strokeStyle = dark; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px + 13, py + 27); ctx.quadraticCurveTo(px + 9, py + 24, px + 10, py + 19); ctx.stroke();   // tail
        circle(ctx, px + 10, py + 18, 2.6, '#ff9f1c'); circle(ctx, px + 10, py + 17.5, 1.3, '#ffe066');            // tail flame
        circle(ctx, px + 30, py + 24, 4.6, fur);                                                                    // head
        ctx.fillStyle = dark; ctx.beginPath(); ctx.moveTo(px + 27.5, py + 21); ctx.lineTo(px + 28.5, py + 15.5); ctx.lineTo(px + 31, py + 20.5); ctx.fill();   // pointy ear
        ellipse(ctx, px + 34, py + 25.5, 3, 2, '#e8a060'); circle(ctx, px + 36.6, py + 25, 1, '#1b1b1b');          // snout + nose
        circle(ctx, px + 30.5, py + 23, 0.9, '#1b1b1b'); ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px + 29, py + 21.4); ctx.lineTo(px + 32, py + 22.2); ctx.stroke();   // a MEAN eyebrow
        ctx.fillStyle = '#ff5e3a'; ctx.beginPath(); ctx.moveTo(px + 37, py + 25); ctx.lineTo(px + 43, py + 20); ctx.lineTo(px + 42, py + 25); ctx.lineTo(px + 43, py + 30); ctx.fill();   // FIRE BREATH
        ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.moveTo(px + 37, py + 25); ctx.lineTo(px + 41, py + 23); ctx.lineTo(px + 41, py + 27); ctx.fill();
        outlinedText(ctx, 'FIRE DOG', px + 24, py + 41, 6, '#2b1d12');
    },

    // the fire dog, glowing in the middle of a big circle...
    drawCarving(ctx, px, py, time) {
        const glow = 0.25 + Math.sin(time * 2) * 0.12;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, px + 24, py + 32, 26, `rgba(255,200,120,${glow * 0.4})`);
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = `rgba(255,210,150,${0.5 + glow})`; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(px + 24, py + 33, 12, 0, 7); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(px + 24, py + 34, 5, 3, 0, 0, 7); ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const a = i * Math.PI / 3;
            ctx.beginPath(); ctx.moveTo(px + 24 + Math.cos(a) * 6, py + 34 + Math.sin(a) * 4); ctx.lineTo(px + 24 + Math.cos(a) * 9, py + 34 + Math.sin(a) * 6.5); ctx.stroke();
        }
    },

    drawInn(ctx, L, tx, ty, px, py, time, v) {
        const below = L.tile(tx, ty + 1);
        if (below !== 'I' && below !== 'E') {
            // the front of the inn: wooden walls with warm windows
            ctx.fillStyle = '#7a5236'; ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = '#5a3a22';
            for (let i = 0; i < 4; i++) ctx.fillRect(px, py + 6 + i * 11, TILE, 2);
            if (tx % 2 === 0) {
                const flick = 0.75 + Math.sin(time * 3 + tx) * 0.1;
                rrect(ctx, px + 12, py + 10, 24, 22, 3, '#3a2414');
                ctx.fillStyle = `rgba(255,200,110,${flick})`; ctx.fillRect(px + 15, py + 13, 18, 16);
                ctx.fillStyle = '#3a2414'; ctx.fillRect(px + 23, py + 13, 2, 16); ctx.fillRect(px + 15, py + 20, 18, 2);
            }
        } else {
            // the roof (made of shingles... and a few stalagmites)
            ctx.fillStyle = '#5a2e2a'; ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = '#4a2420';
            for (let i = 0; i < 4; i++) ctx.fillRect(px + ((i % 2) * 12), py + i * 12, TILE, 3);
            if (L.tile(tx, ty - 1) !== 'I' && v % 3 === 0) {
                ctx.fillStyle = '#8a8098';
                ctx.beginPath(); ctx.moveTo(px + 16, py + 4); ctx.lineTo(px + 22, py - 22); ctx.lineTo(px + 28, py + 4); ctx.fill();
            }
        }
    },

    drawInnDoor(ctx, px, py, time) {
        ctx.fillStyle = '#7a5236'; ctx.fillRect(px, py, TILE, TILE);
        rrect(ctx, px + 10, py + 10, 28, 38, 4, '#3a2414');
        ctx.fillStyle = `rgba(255,210,120,${0.75 + Math.sin(time * 3) * 0.15})`; ctx.fillRect(px + 14, py + 14, 20, 30);
        // the big sign
        rrect(ctx, px - 50, py - 36, TILE + 100, 26, 6, '#2b1d12');
        rrect(ctx, px - 48, py - 34, TILE + 96, 22, 5, '#c98a3c');
        outlinedText(ctx, 'THE STALAGMITE INN', px + 24, py - 23, 14, '#fff4d0');
    },
};

// ------------------------------------------------------------
// the inside of the inn
const INN_THEME = {
    tileChars: '#.rdfqpzX',
    solid: '#dfqpz',
    floor: '.',
    groundChars: '.r',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#') {
            ctx.fillStyle = '#2b1d16'; ctx.fillRect(px, py, TILE, TILE);
            const b = L.tile(tx, ty + 1);
            if (b !== '#' && b !== 'X' && ty < L.h - 1) {      // wallpaper
                ctx.fillStyle = '#6a3a4a'; ctx.fillRect(px, py + 8, TILE, TILE - 8);
                ctx.fillStyle = '#7a4a5a'; for (let i = 0; i < 3; i++) ctx.fillRect(px + 6 + i * 16, py + 12, 4, TILE - 16);
                ctx.fillStyle = '#4a2a1a'; ctx.fillRect(px, py + TILE - 6, TILE, 6);
            }
            return;
        }
        ctx.fillStyle = ['#7a5236', '#74502f', '#7e5538'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(px, py + 15, TILE, 2); ctx.fillRect(px, py + 31, TILE, 2);
        if (t === 'r') {
            ctx.fillStyle = '#8a2a3a'; ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = '#c9a24a';
            if (L.tile(tx, ty - 1) !== 'r') ctx.fillRect(px, py + 2, TILE, 3);
            if (L.tile(tx, ty + 1) !== 'r') ctx.fillRect(px, py + TILE - 5, TILE, 3);
            if ((tx + ty) % 2 === 0) circle(ctx, px + 24, py + 24, 5, '#a8364a');
        }
        if (t === 'X') { rrect(ctx, px + 4, py + 10, 40, 30, 4, '#5a3a22'); outlinedText(ctx, 'EXIT', px + 24, py + 25, 11, '#ffe066'); }
        if (t === 'd') {                                      // the front desk
            rrect(ctx, px, py + 4, TILE, 38, 3, '#5a3a22');
            ctx.fillStyle = '#8a5a32'; ctx.fillRect(px, py + 4, TILE, 8);
            if (L.tile(tx - 1, ty) !== 'd') { circle(ctx, px + 14, py + 4, 5, '#ffd23f'); circle(ctx, px + 14, py + 2, 2, '#fff4d0'); }   // the bell
            if (L.tile(tx + 1, ty) !== 'd') { rrect(ctx, px + 20, py - 4, 16, 10, 2, '#efe4c8'); }                                    // the guest book
        }
        if (t === 'f') {                                      // the fireplace
            ctx.fillStyle = '#5a5560'; ctx.fillRect(px, py - 10, TILE, TILE + 10);
            ctx.fillStyle = '#1a1214'; ctx.fillRect(px + 4, py + 10, TILE - 8, TILE - 10);
            if (L.tile(tx - 1, ty) === 'f' && L.tile(tx + 1, ty) === 'f') {
                const g = 0.8 + Math.sin(time * 9 + tx) * 0.15;
                ctx.fillStyle = '#ff9f1c'; ctx.beginPath(); ctx.moveTo(px + 8, py + TILE); ctx.quadraticCurveTo(px + 24, py + 6 - g * 6, px + 40, py + TILE); ctx.fill();
                ctx.fillStyle = '#ffe066'; ctx.beginPath(); ctx.moveTo(px + 15, py + TILE); ctx.quadraticCurveTo(px + 24, py + 22 - g * 4, px + 33, py + TILE); ctx.fill();
            }
        }
        if (t === 'q') {                                      // the mini fridge
            rrect(ctx, px + 8, py + 2, 32, 42, 4, '#dfe6ee');
            ctx.fillStyle = '#9aa6b2'; ctx.fillRect(px + 8, py + 16, 32, 2); ctx.fillRect(px + 34, py + 6, 3, 8); ctx.fillRect(px + 34, py + 22, 3, 12);
        }
        if (t === 'p') {                                      // a potted glowing mushroom
            rrect(ctx, px + 14, py + 26, 20, 16, 3, '#8a4a2a');
            ctx.fillStyle = '#e8e2d8'; ctx.fillRect(px + 22, py + 14, 4, 14);
            ctx.fillStyle = '#7fd3ff'; ctx.beginPath(); ctx.arc(px + 24, py + 16, 11, Math.PI, 0); ctx.fill();
        }
        if (t === 'z') {                                      // a comfy chair
            rrect(ctx, px + 6, py + 8, 36, 34, 8, '#2f6b4a');
            rrect(ctx, px + 12, py + 20, 24, 18, 5, '#3f8a60');
        }
    },
};

// ------------------------------------------------------------
// OLD SPARKY... a gray fire dog, way up on a ledge. Who IS that?
class OldSparkyGlimpse {
    constructor(x, y) {
        this.x = x; this.y = y; this.r = 11;
        this.alpha = 0; this.fade = 1;      // 1 = fading in, -1 = fading out
        this.dog = new Dog(x, y);
        this.dog.old = true;
        this.dog.facing = Math.PI;          // looking at you
        this.t = 0;
    }
    update(dt) {
        this.t += dt;
        this.dog.breathTime -= dt;
        this.alpha = clamp(this.alpha + this.fade * dt * 0.8, 0, 1);
        if (this.fade < 0) { this.dog.moving = true; this.dog.walkT += dt; this.dog.facing = 0; this.dog.x += 40 * dt; }
    }
    draw(ctx, time) {
        if (this.alpha <= 0) return;
        ctx.globalAlpha = this.alpha;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, this.dog.x, this.dog.y - 6, 40, 'rgba(255,220,140,0.12)');
        ctx.globalCompositeOperation = 'source-over';
        this.dog.drawBody(ctx, time);
        ctx.globalAlpha = 1;
    }
}

// UNCLE DOUG, napping by his hole (talk to him!)
class DougNPC extends NPC {
    constructor(x, y) { super(x, y, 'doug'); this.r = 16; }
    draw(ctx, time) {
        drawLizard(ctx, this.x, this.y, { facing: this.facing, look: DOUG_LOOK, tailColor: '#b08a3a' }, time);
        if (!game.progress.seen.dougSendoff) outlinedText(ctx, '!', this.x, this.y - 62 + Math.sin(time * 5) * 3, 24, '#ffe066');
        else if (Math.sin(time * 0.8) > 0.6) outlinedText(ctx, 'z', this.x + 18, this.y - 50 - ((time * 12) % 14), 14, '#cfe8ff');
    }
}

// MIMICAP: it LOOKS like a mushroom you can pick. It is NOT.
// Walk too close and... SURPRISE! (Then it hops around like a Glooblet.)
class Mimicap extends Glooblet {
    constructor(x, y) { super(x, y); this.sleeping = true; this.hp = this.maxHp = 3; this.r = 14; this.coinDrop = [1, 3]; }
    canTouch() { return !this.dead && !this.sleeping; }
    update(dt, game) {
        if (this.sleeping) {
            this.t += dt;
            if (dist(this, game.player) < 75) {
                this.sleeping = false; this.aggro = true;
                FloatText.add(this.x, this.y - 40, 'SURPRISE!', '#ff6fd8', 18);
                Sound.play('squeak');
                if (Math.random() < 0.5 && game.allies.some((a) => a.id === 'lizard')) FloatText.add(game.player.x, game.player.y - 60, 'That mushroom has TEETH!', '#b6ff9e', 14);
            }
            return;
        }
        super.update(dt, game);
    }
    takeHit(dmg, angle, knock, game) { if (this.sleeping) { this.sleeping = false; this.aggro = true; } super.takeHit(dmg, angle, knock, game); }
    draw(ctx, time) {
        if (this.sleeping) {          // exactly like a pickup mushroom. Sneaky!
            drawPickup(ctx, { type: 'mushroom', x: this.x, y: this.y }, time);
            return;
        }
        const hop = this.hopAnim > 0 ? Math.sin((this.hopAnim / 0.35) * Math.PI) * 8 : 0, y = this.y - hop;
        ellipse(ctx, this.x, this.y + 12, 14, 4, 'rgba(0,0,0,0.3)');
        ctx.fillStyle = '#e8e2f0'; ctx.fillRect(this.x - 7, y - 2, 14, 14);
        ctx.fillStyle = '#7fffb0'; ctx.beginPath(); ctx.arc(this.x, y, 17, Math.PI, 0); ctx.fill();
        circle(ctx, this.x - 7, y - 7, 2.5, '#ffffff'); circle(ctx, this.x + 6, y - 10, 2, '#ffffff');
        ctx.fillStyle = '#1b1b2f'; ctx.fillRect(this.x - 6, y + 3, 12, 6);                      // a BIG mouth
        ctx.fillStyle = '#ffffff'; for (let i = 0; i < 3; i++) ctx.fillRect(this.x - 5 + i * 4, y + 3, 2, 3);   // teeth!
        circle(ctx, this.x - 4, y - 1, 2, '#1b1b2f'); circle(ctx, this.x + 4, y - 1, 2, '#1b1b2f');
        this.drawFlash(ctx, 17, 14);
    }
}

// a little turtle. With a racing stripe.
function drawTurtle(ctx, x, y, time, facing = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(facing, 1);
    ellipse(ctx, 0, 6, 11, 3, 'rgba(0,0,0,0.3)');
    const step = Math.sin(time * 6) * 1.5;
    ctx.fillStyle = '#7ab85a';
    ctx.fillRect(-8, 1 + step, 4, 5); ctx.fillRect(5, 1 - step, 4, 5);
    circle(ctx, 11, -2, 4.5, '#8ac86a');
    circle(ctx, 12.5, -3, 1.2, '#1b1b2f');
    ellipse(ctx, 0, -2, 10, 7, '#3f7a3a');
    ctx.fillStyle = '#ff4d3a'; ctx.fillRect(-9, -3, 18, 2.5);          // the racing stripe!
    ctx.restore();
}
class TurtleThing {
    constructor(x, y, home) { this.x = x; this.y = y; this.r = 10; this.home = home; this.t = rand(0, 5); this.isTurtle = true; }
    update(dt) {
        this.t += dt;
        if (this.home) { this.x = this.home.x + Math.sin(this.t * 0.4) * 22; this.y = this.home.y + 6; }
    }
    draw(ctx, time) {
        drawTurtle(ctx, this.x, this.y, time, this.home ? (Math.cos(this.t * 0.4) > 0 ? 1 : -1) : 1);
        if (!this.home) outlinedText(ctx, '?', this.x, this.y - 22 + Math.sin(time * 4) * 3, 14, '#ffe066');
    }
}

// ------------------------------------------------------------
// RUN AWAY RULE: monsters chase you... then give up and go home.
function leashMonsters(game, dt) {
    const p = game.player;
    for (const e of game.enemies) {
        if (e.dead || e.dizzy || e.isBoss || !e.home) continue;
        const toP = dist(e, p), fromHome = dist(e, e.home);
        if (!e.goingHome && e.aggro && (toP > SETTINGS.giveUpDistance || fromHome > SETTINGS.giveUpDistance * 1.25)) {
            e.goingHome = true;
            FloatText.add(e.x, e.y - 40, pick(GIVE_UP_SAYS), '#cfe8ff', 14);
            if (!game.progress.seen.runAwayTip) {
                game.progress.seen.runAwayTip = true;
                game.save();
                Dialog.start(STORY.runAwayTip);
            }
        }
        if (e.goingHome) {
            e.aggro = false;
            e.hp = Math.min(e.maxHp, e.hp + dt * 2);           // they rest up on the way home
            if (e.state === 'cast' && e.endCast) { e.endCast(); e.state = 'roam'; }
            const a = Math.atan2(e.home.y - e.y, e.home.x - e.x);
            moveAndCollide(e, Math.cos(a) * 150 * dt, Math.sin(a) * 150 * dt, game.level);
            if (fromHome < 40) e.goingHome = false;
            else if (toP < 140) e.goingHome = false;            // you came back? Round two!
        }
    }
}

// ============================================================
// THE WIDE OPEN - the rules for this place
const WIDE_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'wide',
    get music() { return game.glimpse ? null : 'wander'; },

    spot(game, key) {
        if (key === 'inn') { const d = game.innDoor; return { x: d.x, y: d.y + TILE }; }
        if (key === 'camp') { const c = game.campfire; return { x: c.x + TILE * 1.5, y: c.y + TILE }; }
        if (key === 'trail' && game.trailSpot) return { x: game.trailSpot.x, y: game.trailSpot.y + TILE * 1.5 };
        if (key === 'hush') return { x: 117.5 * TILE, y: 22.5 * TILE };
        if (key === 'club') return { x: 112 * TILE, y: 31.5 * TILE };
        if (key === 'lake') return { x: (LAKE_LAND[0] + 0.5) * TILE, y: (LAKE_LAND[1] + 0.5) * TILE };
        if (key === 'stitches') return { x: (STITCH_HOLE[0] + 0.5) * TILE, y: (STITCH_HOLE[1] + 1.7) * TILE };
        if (key === 'reaper') return { x: (REAPER_CRACK[0] + 0.5) * TILE, y: (REAPER_CRACK[1] + 1.8) * TILE };
        return null;
    },

    setup(game) {
        const L = game.level = new Level(WIDE_1, WIDE_THEME);
        const pr = game.progress;
        for (const [tx, ty] of HUSH_WALL) L.tiles[ty][tx] = '}';
        carveWideRivers(L);
        game.night = null;
        game.lakeCamp = { x: (LAKE_CAMP[0] + 0.5) * TILE, y: (LAKE_CAMP[1] + 0.5) * TILE };
        game.glimpse = null; game.carrying = !!pr.carryZoom;
        game.carvingSpots = []; game.campfire = null; game.campfires = []; game.innDoor = null;
        game.chests = []; game.roots = []; game.docks = []; game.townSign = null; game.launch = null; game.raft = null; game.noteSpots = [];
        game.posterSpots = []; game.trailSpot = null; game.signSpot = null; game.napSpot = null;
        game.triggers = {};
        for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) {
            const t = L.tiles[ty][tx], x = (tx + 0.5) * TILE, y = (ty + 0.5) * TILE;
            if (t === 'K') game.carvingSpots.push({ x, y, id: tx < 64 && ty < 46 ? 'carving4' : 'carving7' });
            if (t === 'f') { game.campfires.push({ x, y }); if (tx < 64 && ty < 46) game.campfire = { x, y }; }   // the travelers' camp = the checkpoint
            if (t === 'C') game.chests.push({ x, y, tx, ty, id: `wide:${tx},${ty}` });
            if (t === 'd') game.docks.push({ x, y, tx, ty });
            if (t === 'n') game.townSign = { x, y };
            if (t === 'j') {
                const id = `wide:${tx},${ty}`;
                if (pr.burned.includes(id)) L.tiles[ty][tx] = '.';
                else game.roots.push({ x, y, tx, ty, id });
            }
            if (t === 'E') game.innDoor = { x, y };
            if (t === 'Y') game.signSpot = { x, y };
            if (t === 'N') game.napSpot = { x, y };
            if (t === 'U' && L.tile(tx - 1, ty) === 'U' && L.tile(tx + 1, ty) === 'U') game.trailSpot = { x, y };
            if (t === 'W') {
                const id = `wide:${tx},${ty}`;
                if (pr.posters.includes(id)) L.tiles[ty][tx] = 'R';
                game.posterSpots.push({ x, y, tx, ty, id });
            }
        }
        for (const m of L.monsterSpawns) {
            const who = WIDE_PEOPLE[m.kind];
            if (who) {
                const n = new NPC(m.x, m.y, who); game.npcs.push(n);
                if (who === 'pell') {
                    n.mark = () => postWaiting(game.progress);   // a letter (or soup) is waiting!
                    // after the mountain, Dustin's route ends HERE (at the post office)
                    if (pr.seen.clockRumor) { const d = new NPC(89.5 * TILE, 33.5 * TILE, 'dustin'); d.mark = () => !game.progress.seen[this.dustinStage(game.progress)] || !!nextHolpidNote(game.progress); game.npcs.push(d); }
                }
                continue;
            }
            let e = null;
            switch (m.kind) {
                case 'g': e = new Glooblet(m.x, m.y); break;
                case 'z': e = new Zipwing(m.x, m.y); break;
                case 'r': e = new Grumblestone(m.x, m.y); break;
                case 'b': e = new Crunchbug(m.x, m.y); break;
                case 's': e = new SlimeSpitter(m.x, m.y); break;
                case 'x': e = new Shade(m.x, m.y); break;
                case '%': e = new Mimicap(m.x, m.y); break;
                case '?': if (pr.done.mountain && !pr.seen.docJoined) game.noteSpots.push({ x: m.x, y: m.y, id: 'docNote' + (game.noteSpots.length + 1) }); break;
                case 'm': game.mushroomSpots = (game.mushroomSpots || []).concat([{ x: m.x, y: m.y }]); break;
                case 'G': e = new JailGuard(m.x, m.y); e.isGoon = true; break;
                case 'Z': if (!pr.carryZoom && !pr.pets.includes('zoom')) game.npcs.push(new TurtleThing(m.x, m.y)); break;
                case '@': game.triggers.ledge = { x: m.x, y: m.y }; break;
                case '!': game.triggers.glimpse = { x: m.x, y: m.y }; break;
                case '*': game.triggers.nest = { x: m.x, y: m.y }; break;
            }
            if (e) { e.home = { x: m.x, y: m.y }; e.countsForGate = false; game.enemies.push(e); }
        }
        // Uncle Doug naps right by his hole
        if (game.napSpot) game.npcs.push(new DougNPC(game.napSpot.x + 80, game.napSpot.y - 10));
        // Zoom, back home with Tilly
        const tilly = game.npcs.find((n) => n.who === 'tilly');
        if (tilly && pr.pets.includes('zoom')) game.npcs.push(new TurtleThing(tilly.x + 30, tilly.y, { x: tilly.x + 30, y: tilly.y }));
        game.pickups = L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
        for (const m of game.mushroomSpots || []) game.pickups.push(makePickup('mushroom', m.x, m.y, true));     // they grow back!
        game.mushroomSpots = null;
        // where you come in, and where you wake up if you get toasted
        const start = this.spot(game, game.entry);
        if (start) L.playerStart = start;
        game.campCheckpoint = this.spot(game, pr.wideCheck);
    },

    onEnter(game) {
        const pr = game.progress;
        const banner = () => game.showBanner('THE WIDE OPEN', !pr.done.mountain ? 'NORTH to the mountains... when you\'re ready.' : 'Go wherever you want!', 3);
        if (!pr.seen.wideArrive) {
            pr.seen.wideArrive = true;
            game.save();
            Dialog.start(STORY.wideArrive, () => Dialog.start(STORY.wideExplore, banner));
        } else if (game.entry !== 'inn') banner();
    },

    // toasted? Wake up at the campfire, or outside the inn if you slept there.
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
        game.showBanner('BACK ON YOUR FEET!', 'Everybody needs a nap sometimes.', 2.5);
        return true;
    },

    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress;
        if (game.night) { this.updateNight(game, dt); return; }
        // walk INTO the wall (east end of Burrowtown's main road)... and through it
        if (L.tileAt(p.x, p.y) === '}' && !game.cinematic) {
            if (!pr.seen.secretWall) { pr.seen.secretWall = true; game.save(); game.cinematic = true; Dialog.start(STORY.secretWall, () => { game.cinematic = false; game.enterArea('backway'); }); }
            else { game.save(); game.enterArea('backway'); }
            return;
        }
        if (game.glimpse) { this.updateGlimpse(game, dt); return; }
        if (game.launch) { this.updateLaunch(game, dt); return; }
        if (game.raft) { this.updateRaft(game, dt); return; }
        if (game.cinematic) return;
        leashMonsters(game, dt);
        // step on a BOUNCE MUSHROOM = BOING!
        const tNow = L.tileAt(p.x, p.y);
        if (tNow === 'u' && !game.onPad) {
            const tx = Math.floor(p.x / TILE), ty = Math.floor(p.y / TILE);
            const pair = WIDE_PADS.find((q) => (q[0] === tx && q[1] === ty) || (q[2] === tx && q[3] === ty));
            if (pair) { const to = pair[0] === tx && pair[1] === ty ? [pair[2], pair[3]] : [pair[0], pair[1]]; this.startLaunch(game, to, false); return; }
        }
        game.onPad = tNow === 'u';

        // the Warden's goons spot you!
        for (const e of game.enemies) {
            if (!e.isGoon || e.dizzy || !e.aggro || e.shouted) continue;
            e.shouted = true;
            FloatText.add(e.x, e.y - 50, pick(GOON_SHOUTS), '#ffb347', 16);
            Sound.play('whistle');
            if (!pr.seen.goonSpotted) { pr.seen.goonSpotted = true; Dialog.start(STORY.goonSpotted); return; }
        }
        for (const e of game.enemies) if (e.isGoon && !e.aggro) e.shouted = false;

        // the campfire = CHECKPOINT
        const cf = game.campfire, campSpot = this.spot(game, 'camp');
        for (const c of game.campfires) if (dist(c, p) < 700 && Math.random() < dt * 8) flame(c.x + rand(-8, 8), c.y + 4, -Math.PI / 2, 70, 0.8);
        if (dist(p, cf) < 130 && pr.wideCheck !== 'camp') {
            pr.wideCheck = 'camp';
            game.campCheckpoint = campSpot;
            const back = reviveParty(game);
            game.save();
            game.showBanner('CHECKPOINT!', back ? 'Your knocked-out friends are back up!' : 'The Travelers\' Camp. Cozy!', 2.5);
            Sound.play('heart');
        }

        // story triggers
        const T = game.triggers;
        // (the old gray fire dog on the ledge was removed: Sparky is down at the core the whole time)
        if (T.nest && !pr.seen.danaNest && dist(p, T.nest) < 120 && pr.party.includes('dana')) { pr.seen.danaNest = true; game.save(); Dialog.start(STORY.danaNest); }

        // walk into the inn, or into Flint's Wagon
        const tile = L.tileAt(p.x, p.y);
        if (tile === 'E') { game.save(); game.enterArea('inn'); return; }
        if (tile === 'S') { game.openShop(); return; }

        // FAST TRAVEL home, to the Underground Home (not in a fight, and not once the ending has started)
        if (Input.hit('t') && !game.bossFight && !(pr.done.capital && !pr.done.ending)) {
            game.save(); Sound.play('whoosh');
            if (pr.seen.lakeCamp && !pr.done.granny) { WorldMap.rushToGranny(game); return; }      // SAVE GRANNY!
            pr.mapId = 'surface'; pr.mapNode = 'home';
            game.goToMap();
            game.showBanner('FAST TRAVEL', pr.done.ending ? 'Home! (T = back to the Wide Open)' : 'The Underground Home! (T = back to the Wide Open)', 3);
            return;
        }
        this.handleTalk(game);
    },

    handleTalk(game) {
        const p = game.player, pr = game.progress;
        game.prompt = null;
        // people
        for (const n of game.npcs) {
            if (n.isTurtle) {
                if (n.home || dist(n, p) > 70) continue;
                game.prompt = { x: n.x, y: n.y - 40, text: 'ENTER = pick up the turtle' };
                if (Input.hit('enter')) {
                    game.npcs = game.npcs.filter((x) => x !== n);
                    pr.carryZoom = true; game.carrying = true; game.save();
                    Sound.play('freed');
                    Dialog.start(STORY.zoomFound);
                }
                return;
            }
            if (!n.who || dist(n, p) > 64) continue;
            game.prompt = { x: n.x, y: n.y - 52, text: 'ENTER = talk' };
            if (Input.hit('enter')) this.talkTo(game, n);
            return;
        }
        const near = (s, r = 80) => s && dist(s, p) < r;
        // posters
        for (const s of game.posterSpots) {
            if (pr.posters.includes(s.id) || !near({ x: s.x, y: s.y + TILE * 0.6 }, 70)) continue;
            game.prompt = { x: s.x, y: s.y + 50, text: 'ENTER = tear down the poster!' };
            if (Input.hit('enter')) this.tearPoster(game, s);
            return;
        }
        // the SEWN-SHUT hole up in the north-west nook (Stitches...)
        const sh = { x: (STITCH_HOLE[0] + 0.5) * TILE, y: (STITCH_HOLE[1] + 0.8) * TILE };
        if (near(sh, 75)) {
            game.prompt = { x: sh.x, y: sh.y + 110, text: pr.done.stitches ? 'ENTER = visit Stitches' : canMeetStitches(pr) ? 'ENTER = undo the stitches and squeeze in...' : 'ENTER = look at the stitches' };
            if (Input.hit('enter')) {
                const lines = pr.seen.stitchDoor || pr.done.stitches ? [] : [...STORY.stitchDoor];
                if (!canMeetStitches(pr)) { pr.seen.stitchDoor = true; game.save(); Dialog.start([...lines, ...STORY.stitchLocked]); return; }      // JUPITER has to be in your party
                if (!pr.seen.stitchOpen && !pr.done.stitches) { pr.seen.stitchDoor = pr.seen.stitchOpen = true; game.save(); Dialog.start([...lines, ...STORY.stitchOpen], () => { Sound.play('yoink'); game.enterArea('stitches'); }); }
                else { game.save(); game.enterArea('stitches'); }
            }
            return;
        }
        // the COLD crack in the far corner of the forest (the Grim Reaper...)
        const rc = { x: (REAPER_CRACK[0] + 0.5) * TILE, y: (REAPER_CRACK[1] + 1) * TILE };
        if (near(rc, 70)) {
            game.prompt = { x: rc.x, y: rc.y - 70, text: pr.done.reaper ? 'ENTER = go into the dark corner' : 'ENTER = squeeze through the COLD crack...' };
            if (Input.hit('enter')) {
                if (!pr.seen.reaperWhisper) { pr.seen.reaperWhisper = true; game.save(); Dialog.start(STORY.reaperDoor, () => game.enterArea('reaper')); }
                else { game.save(); game.enterArea('reaper'); }
            }
            return;
        }
        // a torn-up NOTE, stuck in a crack in the wall...
        for (const nt of game.noteSpots) {
            if (!near(nt, 70)) continue;
            game.prompt = { x: nt.x, y: nt.y - 44, text: pr.notes.includes(nt.id) ? 'ENTER = read the note again' : 'ENTER = pull out the paper' };
            if (Input.hit('enter')) {
                const first = !pr.notes.includes(nt.id);
                if (first) { pr.notes.push(nt.id); game.save(); Sound.play('powerup'); }
                Dialog.start(STORY[nt.id], () => { if (first) game.showBanner('A HIDDEN NOTE!', `Notes found: ${pr.notes.length} / 3`, 3); });
            }
            return;
        }
        for (const k of game.carvingSpots) {
            if (!near(k)) continue;
            game.prompt = { x: k.x, y: k.y + 40, text: 'ENTER = look at the carving' };
            if (Input.hit('enter')) readCarving(game, k.id);
            return;
        }
        // cook mushroom soup at any campfire
        for (const c of game.campfires) {
            if (!near(c, 95)) continue;
            const need = SETTINGS.mushroomsPerSoup;
            game.prompt = { x: c.x, y: c.y - 46, text: pr.mushrooms >= need ? `ENTER = cook mushroom soup (${need} mushrooms)` : `Campfire (cook soup with ${need} mushrooms: you have ${pr.mushrooms})` };
            if (Input.hit('enter') && pr.mushrooms >= need) this.cookSoup(game, c);
            return;
        }
        for (const c of game.chests) {
            if (pr.chests.includes(c.id) || !near(c, 75)) continue;
            game.prompt = { x: c.x, y: c.y - 40, text: 'ENTER = open the treasure chest!' };
            if (Input.hit('enter')) this.openChest(game, c);
            return;
        }
        for (const r of game.roots) {
            if (r.burned || !near(r, 85)) continue;
            const d = game.dog;
            if (!d || d.away) continue;
            if (d.down) { game.prompt = { x: r.x, y: r.y - 46, text: `${SETTINGS.dogName} is knocked out! Wait for him...` }; return; }
            game.prompt = { x: r.x, y: r.y - 46, text: `ENTER = ${SETTINGS.dogName}, BURN the roots!` };
            if (Input.hit('enter')) this.burnRoots(game, r);
            return;
        }
        for (const dk of game.docks) {
            if (!near(dk, 70)) continue;
            game.prompt = { x: dk.x, y: dk.y - 40, text: 'ENTER = take a raft out on the water' };
            if (Input.hit('enter')) this.startRaft(game, dk);
            return;
        }
        // landed at Echo Lake (after Hush City): a breather. Explore, then camp whenever you're ready
        if (pr.done.hush && !pr.seen.lakeCamp && !pr.seen.wideExplore2 && !game.night && !Dialog.active && !game.cinematic && pr.party.includes('dana')) { pr.seen.wideExplore2 = true; game.save(); Dialog.start(STORY.wideExplore2); return; }
        // THE PALLINO CLUB: a plain door in the rock, next to old Rocco
        const clubDoor = { x: 113 * TILE, y: 31.5 * TILE };
        if (near(clubDoor, 70)) {
            game.prompt = { x: clubDoor.x, y: clubDoor.y - 50, text: 'ENTER = knock' };
            if (Input.hit('enter')) {
                if (!pr.seen.clubTip) Dialog.start(STORY.clubDoorNo);
                else Dialog.start(STORY[pr.seen.clubArrive ? 'clubDoorAgain' : 'clubDoorYes'], () => { game.save(); Sound.play('gate'); game.enterArea('club'); });
            }
            return;
        }
        // the camp by Echo Lake (after Hush City)
        if (pr.done.hush && !pr.seen.lakeCamp && near(game.lakeCamp, 90)) {
            game.prompt = { x: game.lakeCamp.x, y: game.lakeCamp.y - 50, text: 'ENTER = make camp for the night' };
            if (Input.hit('enter')) Dialog.start(STORY.lakeCampAsk, () => Choice.open('Make camp for the night?', [
                { label: 'Yes. Everybody rest.', fn: () => this.startNight(game) },
                { label: 'Not yet (keep exploring)', fn: () => {} },
            ]));
            return;
        }
        if (near(game.townSign, 90)) {
            game.prompt = { x: game.townSign.x + 25, y: game.townSign.y + 60, text: 'ENTER = read the sign' };
            if (Input.hit('enter')) Dialog.start(STORY.burrowSign);
            return;
        }
        if (near(game.signSpot, 70)) {
            game.prompt = { x: game.signSpot.x, y: game.signSpot.y - 44, text: 'ENTER = read the sign' };
            if (Input.hit('enter')) Dialog.start(STORY.wideSign);
            return;
        }
        if (near(game.napSpot, 50)) {
            game.prompt = { x: game.napSpot.x, y: game.napSpot.y - 44, text: 'ENTER = climb down to the Secret Tunnels' };
            if (Input.hit('enter')) game.exitToMap();
            return;
        }
        if (near(game.trailSpot, 90)) {
            game.prompt = { x: game.trailSpot.x, y: game.trailSpot.y + 50, text: 'ENTER = climb the trail' };
            if (Input.hit('enter')) {
                if (pr.seen.mountArrive) { game.save(); Sound.play('gate'); game.enterArea('mountain', 'base'); }
                else Dialog.start(STORY.mountainGo, () => { game.save(); Sound.play('gate'); game.enterArea('mountain', 'base'); });
            }
        }
    },

    // ---- THE NIGHT AT ECHO LAKE: dusk, the fire, sleep, morning... and the walkie-talkie ----
    startNight(game) {
        const p = game.player, c = game.lakeCamp;
        game.cinematic = true; game.prompt = null;
        p.x = c.x + 40; p.y = c.y + 20; p.facing = Math.PI;
        game.dog.x = c.x - 40; game.dog.y = c.y + 10; game.dog.facing = 0;
        game.allies.forEach((a, i) => { const q = Math.PI * 1.1 + i * 0.5; a.x = c.x + Math.cos(q) * 60; a.y = c.y + Math.sin(q) * 40; a.facing = angleTo(a, c); a.moving = false; });
        game.snapCamera();
        game.night = { t: 0, dark: 0, stage: 'dusk', fire: { x: c.x, y: c.y } };
    },
    updateNight(game, dt) {
        const N = game.night, pr = game.progress;
        N.t += dt;
        if (Math.random() < dt * 10) flame(N.fire.x + rand(-6, 6), N.fire.y + 4, -Math.PI / 2, 60, 0.7);
        if (N.stage === 'dusk') { N.dark = N.t / 2; if (N.t > 2) { N.stage = 'talk'; Dialog.start(STORY.lakeCamp, () => { N.stage = 'sleep'; N.t = 0; N.zzz = true; Sound.play('snore'); }); } return; }
        if (N.stage === 'sleep') {
            if (N.t > 2.2) {
                // MEANWHILE... in the President's office
                N.stage = 'cut'; N.zzz = false; N.cut = true;
                Dialog.start(STORY.lakeCut, () => { N.cut = false; N.stage = 'sleep2'; N.t = 0; N.zzz = true; });
            }
            return;
        }
        if (N.stage === 'sleep2') { if (N.t > 1.6) { N.stage = 'dawn'; N.t = 0; N.zzz = false; } return; }
        if (N.stage === 'dawn') {
            N.dark = 1 - N.t / 2;
            if (N.t > 2) {
                N.stage = 'radio'; N.dark = 0;
                // a good night's sleep: everybody's all better
                game.player.hp = game.player.maxHp; reviveParty(game);
                N.coffee = true;
                const doc = game.allies.find((a) => a.id === 'doc');
                if (doc) { doc.x = N.fire.x + 30; doc.y = N.fire.y - 10; doc.facing = Math.PI; }
                Dialog.start(STORY.lakeCoffee, () => { Sound.play('beep'); Dialog.start(STORY.lakeMorning, () => {
                    game.night = null; game.cinematic = false;
                    pr.seen.lakeCamp = true; game.save();
                    Sound.play('down');
                    game.showBanner('SAVE GRANNY!', 'Press T: race home to the Underground Home. HURRY!', 6);
                }); });
            }
        }
    },

    dustinStage(pr) { return dustinStage(pr); },      // (see post.js: Dustin follows his route to the newest town's post office)
    talkTo(game, n) {
        const pr = game.progress;
        if (n.who === 'dustin') { PostOffices.dustinTalk(game, 'wideopen'); return; }
        if (n.who === 'rocco' && !pr.seen.clubTip) { Dialog.start(STORY.roccoClub, () => { pr.seen.clubTip = true; game.save(); }); return; }
        if (n.who === 'pell') {
            const L = WorldMap.newLetter(pr);
            if (L) {
                const lines = STORY[L.story].filter((l) => !(l[0] === 'narrator' && /back tunnel|basket/i.test(l[1])));
                Dialog.start([...STORY.pellLetter, ...lines], () => { pr.seen[L.story] = true; if (L.soup || L.story === 'grannyNoteMountain') { pr.soup = Math.max(pr.soup, 3); Sound.play('heart'); } game.save(); });
                return;
            }
            if (pr.seen.carePackage && pr.soup < 3) { Dialog.start(STORY.pellSoup, () => { pr.soup = 3; game.save(); Sound.play('heart'); }); return; }
        }
        switch (n.who) {
            case 'tilly':
                if (pr.carryZoom) {
                    Dialog.start(STORY.tillyThanks, () => {
                        pr.carryZoom = false; game.carrying = false;
                        pr.pets.push('zoom');
                        pr.coins += SETTINGS.zoomReward;
                        game.npcs.push(new TurtleThing(n.x + 30, n.y, { x: n.x + 30, y: n.y }));
                        Sound.play('buy');
                        pr.sportsMap = true;
                        game.showBanner('YOU GOT TILLY\'S SPORTS MAP!', 'Press N to look at it. Every place to PLAY!', 4);
                        game.save();
                    });
                } else if (pr.pets.includes('zoom') && !pr.sportsMap) {
                    // (found Zoom before she'd finished drawing it)
                    Dialog.start(STORY.tillySportsMap, () => { pr.sportsMap = true; game.save(); Sound.play('powerup'); game.showBanner('YOU GOT TILLY\'S SPORTS MAP!', 'Press N to look at it. Every place to PLAY!', 4); });
                } else Dialog.start(pr.pets.includes('zoom') ? STORY.tillyAfter : STORY.tillyAsk);
                break;
            case 'doug':
                if (!pr.seen.dougSendoff) { pr.seen.dougSendoff = true; game.save(); Dialog.start(STORY.dougSendoff); }
                else Dialog.start(STORY.dougTalk);
                break;
            case 'pocket': Dialog.start(pr.pets.includes('zoom') ? STORY.pocketAfter : STORY.pocketTalk); break;
            case 'rick': {
                if (this.postersLeft(game) === 0) { Dialog.start(STORY.rickDoubt); break; }
                n.k = (n.k || 0) % 3 + 1;
                Dialog.start(STORY['rickRumor' + n.k]);
                break;
            }
            default: Dialog.start(STORY[n.who + 'Talk']);
        }
    },

    postersLeft(game) { return game.posterSpots.filter((s) => !game.progress.posters.includes(s.id)).length; },

    // ---- BOING! (bounce mushrooms) and rafts ----
    startLaunch(game, to, raft) {
        const p = game.player;
        const from = { x: p.x, y: p.y }, dest = { x: (to[0] + 0.5) * TILE, y: (to[1] + 0.5) * TILE };
        game.launch = { from, to: dest, t: 0, dur: raft ? Math.max(1.6, dist(from, dest) / 160) : 1.0, raft };
        game.cinematic = true;
        Sound.play(raft ? 'whoosh' : 'jump');
        if (!raft) FloatText.add(p.x, p.y - 50, 'BOING!', '#ffb3f0', 22);
        if (!raft && !game.progress.seen.bounceTip) { game.progress.seen.bounceTip = true; game.save(); }
    },
    // ---- THE RAFT: paddle it ANYWHERE on Echo Lake. (It's work! The lake swirls, and the wind gusts.) ----
    startRaft(game, dk) {
        const L = game.level, p = game.player;
        let best = null;
        for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
            const tx = dk.tx + dx, ty = dk.ty + dy;
            if (L.tile(tx, ty) !== 'w' || !this.raftFits(L, (tx + 0.5) * TILE, (ty + 0.5) * TILE)) continue;
            const d = dx * dx + dy * dy; if (!best || d < best.d) best = { tx, ty, d };
        }
        if (!best) return;
        const R = game.raft = { x: (best.tx + 0.5) * TILE, y: (best.ty + 0.5) * TILE, vx: 0, vy: 0, a: Math.atan2(best.ty - dk.ty, best.tx - dk.tx), side: 0, stroke: 0, gustT: rand(3.5, 5), gust: 0, gustA: 0, warned: false, t: 0 };
        game.cinematic = true; p.x = R.x; p.y = R.y; Sound.play('whoosh');
        this.raftCrew(game);
        if (!game.progress.seen.raftTip) { game.progress.seen.raftTip = true; game.save(); game.showBanner('THE RAFT', 'ARROWS = steer.  TAP SPACE = paddle (keep tapping!).  At a shore: ENTER = hop off.', 6); }
        else game.showBanner('THE RAFT', 'Tap SPACE to paddle. At a shore: ENTER = hop off.', 3);
    },
    // the raft is about 2 tiles wide: every corner has to be on the water
    raftFits(L, x, y) {
        for (const [ox, oy] of [[-22, -12], [22, -12], [-22, 14], [22, 14], [0, 0]]) { const t = L.tileAt(x + ox, y + oy); if (t !== 'w' && t !== '=') return false; }
        return true;
    },
    // everybody piles on (Sparky up front, friends at the back)
    raftCrew(game) {
        const R = game.raft, ca = Math.cos(R.a), sa = Math.sin(R.a);
        if (game.dog && !game.dog.away) { game.dog.x = R.x + ca * 26; game.dog.y = R.y + sa * 14 + 4; game.dog.facing = R.a; }
        game.allies.forEach((a, i) => { const back = -24 - (i % 2) * 6, side = (i - (game.allies.length - 1) / 2) * 16; a.x = R.x + ca * back - sa * side; a.y = R.y + sa * back * 0.6 + ca * side * 0.6 - 2; a.facing = R.a; });
    },
    updateRaft(game, dt) {
        const R = game.raft, L = game.level, p = game.player;
        R.t += dt; R.stroke = Math.max(0, R.stroke - dt);
        // steer: the raft slowly turns toward the arrows
        const sx = (Input.down('d', 'arrowright') ? 1 : 0) - (Input.down('a', 'arrowleft') ? 1 : 0), sy = (Input.down('s', 'arrowdown') ? 1 : 0) - (Input.down('w', 'arrowup') ? 1 : 0);
        if (sx || sy) { let da = Math.atan2(sy, sx) - R.a; while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2; R.a += clamp(da, -2.6 * dt, 2.6 * dt); }
        // PADDLE: tap, tap, tap. (Holding it down does nothing. It's WORK.)
        if (Input.hit(' ')) {
            R.vx += Math.cos(R.a) * 42; R.vy += Math.sin(R.a) * 42; R.stroke = 0.3; R.side = 1 - R.side;
            Sound.play('swing');
            const px = R.x + Math.cos(R.a + (R.side ? 1.6 : -1.6)) * 30, py = R.y + 10 + Math.sin(R.a + (R.side ? 1.6 : -1.6)) * 18;
            for (let i = 0; i < 6; i++) Particles.add({ x: px, y: py, vx: rand(-70, 70) - Math.cos(R.a) * 60, vy: rand(-90, -10), life: 0.5, size: 3, color: 'rgba(200,240,255,0.85)', drag: 2 });
        }
        // the lake fights back: a slow swirl around the island...
        const ix = 28.5 * TILE, iy = 64.5 * TILE, dx = R.x - ix, dy = R.y - iy, dd = Math.hypot(dx, dy) || 1;
        const tx = R.x / TILE, ty = R.y / TILE, onLake = tx > 12 && tx < 45 && ty > 55.5 && ty < 74;
        let fx = onLake ? -dy / dd * 38 : 0, fy = onLake ? dx / dd * 38 : 0;
        // out on a river: the current pulls you back toward the lake
        if (!onLake && tx < 22) fy += 55;
        if (!onLake && ty > 60 && ty < 64.5 && tx > 43) fx -= 55;
        // ...and GUSTS of wind (you get a warning first)
        R.gustT -= dt;
        if (!R.warned && R.gustT <= 1.0) { R.warned = true; R.gustA = rand(0, Math.PI * 2); FloatText.add(p.x, p.y - 70, 'GUST! Hold on!', '#cfe8ff', 16); }
        if (R.gustT <= 0 && R.gust <= 0) { R.gust = 1.2; R.gustT = rand(4.5, 7.5); R.warned = false; Sound.play('whoosh'); game.shake = 3; }
        if (R.gust > 0) { R.gust -= dt; fx += Math.cos(R.gustA) * 170; fy += Math.sin(R.gustA) * 170; if (Math.random() < dt * 30) Particles.add({ x: R.x + rand(-200, 200), y: R.y + rand(-150, 150), vx: Math.cos(R.gustA) * 300, vy: Math.sin(R.gustA) * 300, life: 0.5, size: 2, color: 'rgba(255,255,255,0.6)' }); }
        R.vx += fx * dt; R.vy += fy * dt;
        const drag = Math.max(0, 1 - 0.85 * dt); R.vx *= drag; R.vy *= drag;
        const sp = Math.hypot(R.vx, R.vy); if (sp > 210) { R.vx *= 210 / sp; R.vy *= 210 / sp; }
        // move (bonk off the shore)
        const nx = R.x + R.vx * dt; if (this.raftFits(L, nx, R.y)) R.x = nx; else { if (Math.abs(R.vx) > 60) Sound.play('thud'); R.vx *= -0.3; }
        const ny = R.y + R.vy * dt; if (this.raftFits(L, R.x, ny)) R.y = ny; else { if (Math.abs(R.vy) > 60) Sound.play('thud'); R.vy *= -0.3; }
        if (sp > 30 && Math.random() < dt * 8) Particles.add({ x: R.x - Math.cos(R.a) * 30 + rand(-10, 10), y: R.y + 14, vx: rand(-20, 20), vy: rand(-8, 8), life: 0.8, size: 3, color: 'rgba(200,240,255,0.6)', drag: 2 });
        p.x = R.x; p.y = R.y; p.facing = R.a; this.raftCrew(game);
        // near a shore? Hop off! (land the way you're pointing, if you can)
        game.prompt = null;
        let land = null;
        for (const off of [0, 0.5, -0.5, 1, -1, 1.6, -1.6, 2.4, -2.4, Math.PI]) {
            for (const d of [44, 58]) {
                const a = R.a + off, x = R.x + Math.cos(a) * d, y = R.y + Math.sin(a) * d * 0.8, tx = Math.floor(x / TILE), ty = Math.floor(y / TILE);
                if (!L.isSolid(tx, ty) && L.tile(tx, ty) !== 'w') { land = { x: (tx + 0.5) * TILE, y: (ty + 0.5) * TILE }; break; }
            }
            if (land) break;
        }
        if (land) {
            game.prompt = { x: land.x, y: land.y - 40, text: 'ENTER = hop off here' };
            if (Input.hit('enter')) {
                game.raft = null; game.cinematic = false; p.x = land.x; p.y = land.y;
                for (const a of game.allies) a.teleportTo(p);
                if (game.dog) game.dog.teleportTo(p);
                dust(p.x, p.y + 10, 6); Sound.play('thud'); game.prompt = null;
            }
        }
    },
    drawRaft(ctx, game) {
        const R = game.raft; if (!R) return;
        const bob = Math.sin(R.t * 3) * 1.5;
        ctx.save(); ctx.translate(R.x, R.y + 8 + bob); ctx.scale(1, 0.62); ctx.rotate(R.a);
        ctx.fillStyle = 'rgba(0,30,50,0.3)'; ctx.beginPath(); ctx.ellipse(0, 6, 50, 30, 0, 0, 7); ctx.fill();
        rrect(ctx, -44, -26, 88, 52, 8, '#a07a4a');
        ctx.fillStyle = '#6a4a2a'; for (let k = -2; k <= 2; k++) ctx.fillRect(-44, k * 10 - 1, 88, 2);
        ctx.fillStyle = '#5a3a1a'; ctx.fillRect(-34, -28, 6, 56); ctx.fillRect(28, -28, 6, 56);       // the ropes holding it together
        ctx.restore();
        // the paddle, on whichever side you just stroked
        const sa = R.a + (R.side ? 1.6 : -1.6), k = R.stroke > 0 ? R.stroke / 0.3 : 0;
        const hx = R.x + Math.cos(sa) * 10, hy = R.y - 14 + Math.sin(sa) * 6, ex = R.x + Math.cos(sa) * 34 - Math.cos(R.a) * 18 * k, ey = R.y + 14 + Math.sin(sa) * 18;
        ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(ex, ey); ctx.stroke();
        ellipse(ctx, ex, ey, 7, 4, '#7a5a3a');
    },
    updateLaunch(game, dt) {
        const Lz = game.launch, p = game.player;
        Lz.t += dt;
        const k = Math.min(1, Lz.t / Lz.dur);
        p.x = Lz.from.x + (Lz.to.x - Lz.from.x) * k;
        p.y = Lz.from.y + (Lz.to.y - Lz.from.y) * k;
        Lz.z = Lz.raft ? 0 : Math.sin(k * Math.PI) * 120;
        p.moving = !Lz.raft; p.walkT += dt;
        if (Lz.raft && Math.random() < dt * 10) Particles.add({ x: p.x + rand(-20, 20), y: p.y + 16, vx: rand(-30, 30), vy: rand(-10, 10), life: 0.6, size: 3, color: 'rgba(200,240,255,0.7)', drag: 2 });
        if (k >= 1) {
            game.launch = null; game.cinematic = false;
            game.onPad = !Lz.raft;                // don't bounce right back!
            if (!Lz.raft) { dust(p.x, p.y + 10, 8); Sound.play('thud'); }
            for (const a of game.allies) a.teleportTo(p);
            if (game.dog) game.dog.teleportTo(p);
            game.snapCamera();
        }
    },

    cookSoup(game, c) {
        const pr = game.progress;
        pr.mushrooms -= SETTINGS.mushroomsPerSoup;
        pr.homeSoup++;
        game.save();
        Sound.play('buy');
        for (let i = 0; i < 16; i++) Particles.add({ x: c.x + rand(-10, 10), y: c.y - 10, vx: rand(-30, 30), vy: rand(-120, -50), life: 1, size: 5, color: 'rgba(255,255,255,0.5)', drag: 1 });
        FloatText.add(c.x, c.y - 60, `+1 Homemade Soup! (you have ${pr.homeSoup})`, '#ffd0a8', 16);
        if (!pr.seen.cookTip) { pr.seen.cookTip = true; Dialog.start(STORY.cookFirst); }
        else if (game.allies.some((a) => a.id === 'lizard') && Math.random() < 0.4) FloatText.add(game.player.x, game.player.y - 70, pick(['Can I add a bug? Just one bug.', 'Mmm! Smells like FEET. Good feet.', '*sneaks a crunchbug into the pot*']), '#b6ff9e', 14);
    },

    openChest(game, c) {
        const pr = game.progress, v = tileHash(c.tx, c.ty);
        pr.chests.push(c.id);
        const coins = 12 + (v % 19), shrooms = 1 + (v % 3);
        pr.coins += coins; pr.mushrooms += shrooms;
        game.save();
        Sound.play('win');
        poof(c.x, c.y - 10, 1.2, ['#ffe066', '#ffd23f', '#ffffff', '#7fffb0']);
        game.showBanner('TREASURE!', `+${coins} coins and +${shrooms} mushrooms!  (Chests opened: ${pr.chests.length})`, 3);
    },

    burnRoots(game, r) {
        const d = game.dog;
        d.startBreath(angleTo(d, r), true, null);
        FloatText.add(d.x, d.y - 34, 'WOOF!', '#ffb347', 18);
        Sound.play('bigfire');
        r.burned = true;
        game.progress.burned.push(r.id);
        game.level.tiles[r.ty][r.tx] = '.';
        // the roots next to it go too
        for (const o of game.roots) {
            if (o.burned || Math.abs(o.tx - r.tx) + Math.abs(o.ty - r.ty) > 2) continue;
            o.burned = true; game.progress.burned.push(o.id); game.level.tiles[o.ty][o.tx] = '.';
            for (let i = 0; i < 10; i++) flame(o.x + rand(-14, 14), o.y + rand(-14, 14), -Math.PI / 2, 120, 1.2);
        }
        for (let i = 0; i < 14; i++) flame(r.x + rand(-14, 14), r.y + rand(-14, 14), -Math.PI / 2, 140, 1.3);
        game.save();
        if (!game.progress.seen.rootsTip) { game.progress.seen.rootsTip = true; Dialog.start(STORY.rootsBurned); }
    },

    tearPoster(game, s) {
        const pr = game.progress, L = game.level;
        pr.posters.push(s.id);
        L.tiles[s.ty][s.tx] = 'R';
        Sound.play('swing');
        for (let i = 0; i < 14; i++) Particles.add({ x: s.x + rand(-14, 14), y: s.y + rand(-4, 20), vx: rand(-120, 120), vy: rand(-140, 20), life: 0.8, size: 4, color: pick(['#efe4c8', '#c0392b', '#ffffff']), drag: 2 });
        const left = this.postersLeft(game);
        game.save();
        if (pr.posters.length === 1) { Dialog.start(STORY.posterFirst); return; }
        if (left === 0) {
            for (let i = 0; i < 10; i++) game.pickups.push(makePickup('coin', game.player.x, game.player.y));
            Sound.play('win');
            Dialog.start(STORY.postersAll, () => game.showBanner('PEOPLE ARE STARTING TO WONDER...', 'Every poster in the Wide Open is gone!', 3.5));
            return;
        }
        const [who, text] = pick(POSTER_RIPS);
        const speaker = who === 'hero' ? game.player : who === 'dog' ? game.dog : game.allies.find((a) => a.id === who) || game.player;
        FloatText.add(speaker.x, speaker.y - 54, Dialog.fill(text), '#ffffff', 14);
        FloatText.add(s.x, s.y + 10, `Posters left: ${left}`, '#ffe066', 16);
    },

    // ---- the gray fire dog on the ledge ----
    startGlimpse(game) {
        const pr = game.progress, L = game.triggers.ledge;
        pr.seen.oldSparky1 = true;
        game.save();
        game.cinematic = true;
        game.glimpse = { step: 'appear', t: 0, dog: new OldSparkyGlimpse(L.x, L.y) };
        game.npcs.push(game.glimpse.dog);
        Sound.play('moan');
    },
    updateGlimpse(game, dt) {
        const G = game.glimpse, D = game.dog;
        G.t += dt;      // (the gray dog moves by itself: it's in game.npcs)
        // Sparky can't stop staring
        if (D && !D.away) { D.facing = angleTo(D, G.dog); D.moving = false; }
        if (G.step === 'appear' && G.t > 2.2) {
            G.step = 'talkA';
            if (D) FloatText.add(D.x, D.y - 34, '...woof?', '#ffd0a8', 15);
            Dialog.start(STORY.glimpseA, () => { G.step = 'leave'; G.t = 0; G.dog.fade = -1; G.dog.dog.startBreath(Math.PI, false, null); });
        } else if (G.step === 'leave' && G.t > 1.8) {
            G.step = 'talkB';
            Dialog.start(STORY.glimpseB, () => {
                game.npcs = game.npcs.filter((n) => n !== G.dog);
                game.glimpse = null;
                game.cinematic = false;
            });
        }
    },

    cameraTarget(game) {
        if (game.launch) game.player.hidden = true; else game.player.hidden = false;
        if (!game.glimpse) return null;
        const p = game.player, d = game.glimpse.dog, L = game.level;
        return { x: clamp((p.x + d.x) / 2 - VIEW_W / 2, 0, L.w * TILE - VIEW_W), y: clamp((p.y + d.y) / 2 - VIEW_H / 2, 0, L.h * TILE - VIEW_H) };
    },

    // the hidden notes: a little paper, stuck in a crack, glinting
    drawGround(ctx, game) {
        this.drawRaft(ctx, game);
        for (const nt of game.noteSpots) {
            const read = game.progress.notes.includes(nt.id), y = nt.y - TILE * 0.45;
            ctx.fillStyle = '#0a070c'; ctx.beginPath(); ctx.moveTo(nt.x - 4, y - 18); ctx.lineTo(nt.x + 6, y - 4); ctx.lineTo(nt.x - 2, y + 6); ctx.lineTo(nt.x + 3, y + 14); ctx.lineTo(nt.x - 6, y + 2); ctx.fill();
            if (read) continue;
            ctx.save(); ctx.translate(nt.x, y + 2); ctx.rotate(0.3);
            ctx.fillStyle = '#efe4c8'; ctx.fillRect(-6, -8, 12, 14);
            ctx.fillStyle = '#7a6a5a'; for (let i = 0; i < 3; i++) ctx.fillRect(-4, -5 + i * 4, 8, 1);
            ctx.restore();
            if (Math.sin(game.time * 3 + nt.x) > 0.7) outlinedText(ctx, '✦', nt.x + 8, y - 12, 14, '#ffffff');
        }
    },

    // Zoom rides on Sparky's back
    drawAbove(ctx, game) {
        // the Pallino Club's door (plain wood, a little sliding slot, a red & green ball painted VERY small)
        { const x = 113 * TILE, y = 31 * TILE; rrect(ctx, x + 4, y + 2, TILE - 8, TILE - 2, 4, '#5a3a24'); ctx.fillStyle = '#2a1a10'; ctx.fillRect(x + 14, y + 12, 20, 5); circle(ctx, x + 34, y + 30, 2.5, '#c9a24a'); circle(ctx, x + 18, y + 38, 2.5, '#d83a3a'); circle(ctx, x + 26, y + 38, 2.5, '#2f9a46'); }
        drawStitchHole(ctx, game);
        // the Grim Reaper's crack: a dark split in the wall, with cold purple light leaking out
        const cx = (REAPER_CRACK[0] + 0.5) * TILE, cy = (REAPER_CRACK[1] + 0.5) * TILE;
        if (Math.abs(cx - game.player.x) < 700 && Math.abs(cy - game.player.y) < 500) {
            ctx.fillStyle = '#050208';
            ctx.beginPath(); ctx.moveTo(cx - 4, cy - 22); ctx.lineTo(cx + 8, cy - 6); ctx.lineTo(cx - 6, cy + 6); ctx.lineTo(cx + 10, cy + 24); ctx.lineTo(cx - 10, cy + 24); ctx.lineTo(cx - 14, cy + 4); ctx.lineTo(cx - 2, cy - 8); ctx.fill();
            ctx.globalCompositeOperation = 'lighter';
            circle(ctx, cx, cy + 16, 34 + Math.sin(game.time * 2) * 5, 'rgba(142,68,255,0.14)');
            ctx.globalCompositeOperation = 'source-over';
            if (!game.progress.done.reaper && Math.sin(game.time * 1.3) > 0.85) outlinedText(ctx, '...a game... of TIME...', cx, cy - 40, 12, '#b48cff');
        }
        // the camp spot on the shore of Echo Lake (logs around a little ring of stones)
        if (game.progress.done.hush && game.lakeCamp && Math.abs(game.lakeCamp.x - game.player.x) < 800) {
            const c = game.lakeCamp;
            for (let i = 0; i < 6; i++) { const q = (i / 6) * Math.PI * 2; circle(ctx, c.x + Math.cos(q) * 16, c.y + 8 + Math.sin(q) * 8, 5, '#6a6272'); }
            rrect(ctx, c.x - 60, c.y + 20, 40, 10, 4, '#6a4a2a'); rrect(ctx, c.x + 22, c.y + 20, 40, 10, 4, '#6a4a2a');
            if (game.night && game.night.coffee) {
                ctx.fillStyle = '#5a4a3a'; ctx.fillRect(c.x - 18, c.y - 18, 3, 26); ctx.fillRect(c.x + 15, c.y - 18, 3, 26); ctx.fillRect(c.x - 18, c.y - 18, 36, 3);
                rrect(ctx, c.x - 9, c.y - 14, 18, 16, 4, '#8a8a94'); ctx.fillStyle = '#6a6a74'; ctx.fillRect(c.x + 8, c.y - 10, 6, 3);
                for (let i = 0; i < 3; i++) { const q = (game.time * 0.7 + i / 3) % 1; circle(ctx, c.x + Math.sin(game.time * 3 + i) * 4, c.y - 20 - q * 30, 3 + q * 4, `rgba(255,255,255,${0.35 * (1 - q)})`); }
            }
            if (!game.progress.seen.lakeCamp && !game.night) outlinedText(ctx, 'camp spot', c.x, c.y - 26 + Math.sin(game.time * 2) * 3, 12, '#ffe066');
        }
        // bouncing through the air (or floating on a raft)
        const Lz = game.launch;
        if (Lz) {
            const p = game.player;
            if (Lz.raft) {
                rrect(ctx, p.x - 26, p.y + 2, 52, 22, 5, '#a07a4a');
                ctx.fillStyle = '#6a4a2a'; ctx.fillRect(p.x - 26, p.y + 9, 52, 2); ctx.fillRect(p.x - 26, p.y + 16, 52, 2);
                drawPerson(ctx, p.x, p.y, p.look, { facing: p.facing });
            } else {
                ellipse(ctx, p.x, p.y + 12, 14, 5, 'rgba(0,0,0,0.3)');
                drawPerson(ctx, p.x, p.y - Lz.z, p.look, { facing: p.facing, moving: true, walkT: p.walkT * 3, noShadow: true });
            }
        }
        if (game.carrying && game.dog && !game.dog.away) {
            const d = game.dog, flip = Math.cos(d.facing) < 0 ? -1 : 1;
            drawTurtle(ctx, d.x - flip * 2, d.y - 14, game.time, flip);
        }
    },

    goal(game) {
        const pr = game.progress;
        if (pr.carryZoom) return 'Take Zoom back to Tilly at the camp!';
        if (!pr.done.mountain) return 'NORTH to the mountains (or take a breath and explore first!)';
        if (!pr.seen.clockRumor) return 'Listen for rumors at the Snowcap Inn (bottom of Mt. Mushroom)!';
        if (!pr.done.clockville) return 'Go to CLOCKVILLE! (Up the north trail, then east past the Snowcap Inn)';
        if (!pr.done.harbor) return 'Explore! (Clockville\'s bunker leads to HARBOR TOWN)';
        if (!pr.done.resort) return 'The RESORT is east of Harbor Town (the Coast Road)';
        if (!pr.seen.hushMap) return 'Talk to Cap\'n Barnacle in Harbor Town';
        if (!pr.done.hush) return 'HUSH CITY: check the map from Barnacle (press N)';
        if (!pr.seen.lakeCamp) return 'Rest up! Make camp by ECHO LAKE when you\'re ready';
        if (!pr.done.granny) return 'SAVE GRANNY! (T = race home to the Underground Home)';
        if (!pr.done.capital) return 'THE CAPITAL: through Mossbeard\'s roots (Granny\'s giant mushroom)';
        if (!pr.done.ending) return 'THE CRACK IN THE SKY: the President\'s helicopter (the capital tower roof)';
        return 'Explore! (Home is up in the sunshine now)';
    },

    drawHud(ctx, game) {
        const pr = game.progress, left = this.postersLeft(game);
        outlinedText(ctx, `WANTED posters torn down: ${game.posterSpots.length - left} / ${game.posterSpots.length}`, VIEW_W - 16, VIEW_H - 40, 13, left ? '#ffd0a8' : '#b6ff9e', 'right');
        if (game.playTime > 15) outlinedText(ctx, 'T = fast travel home (the Underground Home)', VIEW_W - 16, VIEW_H - 18, 12, 'rgba(216,208,232,0.75)', 'right');
        if (pr.seen.hushMap) outlinedText(ctx, 'N = Cap\'n Barnacle\'s map', VIEW_W - 16, VIEW_H - 62, 12, 'rgba(216,208,232,0.85)', 'right');
        if (game.glimpse) return;
        if (pr.carryZoom) { const t = game.npcs.find((n) => n.who === 'tilly'); if (t) drawPointer(ctx, game, t, 'Tilly', '#b6ff9e'); }
        else if (!pr.done.mountain && game.trailSpot) drawPointer(ctx, game, game.trailSpot, 'Mountains', '#ffe066');
        else if (pr.done.hush && !pr.seen.lakeCamp && !game.night) drawPointer(ctx, game, game.lakeCamp, 'Camp', '#ffe066');
        // (no arrow to Hush City: finding it with Barnacle's map is the point)
    },

    win() { return { title: '', lines: [] }; },
};

// CAP'N BARNACLE'S MAP: a map of DOORS. Once she gives it to you, press N ANYWHERE to look at it.
function drawBarnacleMap(ctx, game) {
    const L = barnacleMapLevel(), k = 4, W = L.w * k, H = L.h * k, ox = (VIEW_W - W) / 2, oy = (VIEW_H - H) / 2 + 10;
    if (!WIDE_AREA.mapPic && typeof document !== 'undefined') {
        const c = document.createElement('canvas'); c.width = W; c.height = H; const d = c.getContext('2d');
        for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) {
            const t = L.tiles[ty][tx];
            d.fillStyle = t === '#' || t === '}' ? '#8a6a44' : (t === 'w' || t === '|') ? '#6a9ab0' : t === '_' ? '#5a4a3a' : t === 'H' ? '#b08a5a' : '#e8d6a8';
            d.fillRect(tx * k, ty * k, k, k);
        }
        WIDE_AREA.mapPic = c;
    }
    ctx.fillStyle = 'rgba(5,3,10,0.75)'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    rrect(ctx, ox - 24, oy - 56, W + 48, H + 92, 10, '#d8c49a');
    if (WIDE_AREA.mapPic && WIDE_AREA.mapPic.width) ctx.drawImage(WIDE_AREA.mapPic, ox, oy);
    outlinedText(ctx, 'CAP\'N BARNACLE\'S MAP', VIEW_W / 2, oy - 34, 22, '#5a3a22');
    outlinedText(ctx, '"One door. Knock two, one, three."', VIEW_W / 2, oy - 12, 12, '#7a5236');
    const mx = (x) => ox + (x / TILE) * k, my = (y) => oy + (y / TILE) * k;
    // the wall that isn't a wall
    const hx = ox + (HUSH_WALL[1][0] + 0.5) * k, hy = oy + (HUSH_WALL[1][1] + 0.5) * k;
    ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(hx - 12, hy - 12); ctx.lineTo(hx + 12, hy + 12); ctx.moveTo(hx + 12, hy - 12); ctx.lineTo(hx - 12, hy + 12); ctx.stroke();
    outlinedText(ctx, 'walk INTO the wall', hx - 16, hy + 26, 12, '#c0392b', 'right');
    outlinedText(ctx, 'Burrowtown', mx(92 * TILE), my(14 * TILE), 12, '#5a3a22');
    outlinedText(ctx, 'Echo Lake', mx(28 * TILE), my(62 * TILE), 12, '#2f5a7a');
    outlinedText(ctx, 'camp', mx(L.camp.x), my(L.camp.y) - 10, 10, '#5a3a22');
    outlinedText(ctx, 'Doug\'s nap hole (to the tunnels)', mx(L.nap.x), my(L.nap.y) + 14, 10, '#5a3a22');
    // YOU ARE HERE (if you're in the Wide Open right now)
    if (game.areaId === 'wideopen') {
        const px = mx(game.player.x), py = my(game.player.y);
        circle(ctx, px, py, 6 + Math.sin(game.time * 6) * 1.5, '#ff4d3a'); outlinedText(ctx, 'you', px, py - 14, 11, '#ff4d3a');
    } else outlinedText(ctx, '(you\'re not in the Wide Open right now)', VIEW_W / 2, oy + H - 10, 12, '#7a5236');
    outlinedText(ctx, mapFooter(game), VIEW_W / 2, oy + H + 24, 13, '#5a3a22');
}

// TILLY'S SPORTS MAP: every place to PLAY something. (Crayon, mostly.)
// More spots get added here as new games show up. Next up someday: Aussie footy!
const SPORTS_SPOTS = [
    { name: 'BOCCE', where: 'The Pallino Club', note: 'secret door in Burrowtown (the Wide Open)', x: 210, y: 250, icon: 'bocce' },
    { name: 'SOCCER', where: 'Cogs Stadium', note: 'Clockville, the far corner (NE)', x: 470, y: 180, icon: 'soccer' },
    { name: 'THE CLAW', where: 'Harbor Town arcade', note: 'win prizes! (bring coins)', x: 720, y: 250, icon: 'claw' },
    { name: 'PONG', where: 'every big town', note: '+ Burrowtown. 15 coins if you win!', x: 590, y: 330, icon: 'pong' },
    { name: 'SNORKELING', where: 'The dive spot', note: 'Harbor Town docks. Ask Coral!', x: 760, y: 410, icon: 'snorkel' },
    { name: '???', where: 'coming soon', note: 'Tilly heard a rumor about a BIG oval ball...', x: 420, y: 420, icon: 'soon' },
];
function drawSportsIcon(ctx, kind, x, y, time) {
    if (kind === 'bocce') { circle(ctx, x - 9, y + 2, 8, '#d83a3a'); circle(ctx, x + 9, y + 2, 8, '#2f9a46'); circle(ctx, x, y - 8, 4, '#f8f8f0'); return; }
    if (kind === 'soccer') { circle(ctx, x, y, 13, '#ffffff'); ctx.fillStyle = '#1b1b1b'; ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 1.2566; ctx.lineTo(x + Math.cos(a) * 5, y + Math.sin(a) * 5); } ctx.fill(); return; }
    if (kind === 'claw') { rrect(ctx, x - 12, y - 14, 24, 28, 4, '#ff6fd8'); ctx.fillStyle = '#9fe0ff'; ctx.fillRect(x - 8, y - 10, 16, 12); ctx.strokeStyle = '#555'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - 10); ctx.lineTo(x, y - 4); ctx.moveTo(x - 3, y - 1); ctx.lineTo(x, y - 4); ctx.lineTo(x + 3, y - 1); ctx.stroke(); return; }
    if (kind === 'pong') { rrect(ctx, x - 15, y - 12, 30, 24, 3, '#050805'); ctx.fillStyle = '#7fff7f'; ctx.fillRect(x - 12, y - 6 + Math.sin(time * 3) * 4, 3, 9); ctx.fillRect(x + 9, y - 4 + Math.sin(time * 3 - 0.5) * 4, 3, 9); ctx.fillRect(x + Math.sin(time * 2) * 7 - 1, y - 1, 3, 3); return; }
    if (kind === 'snorkel') { ellipse(ctx, x, y + 4, 16, 6, '#3a8ad0'); rrect(ctx, x - 9, y - 10, 18, 10, 4, '#ffd23f'); ctx.fillStyle = '#9fe0ff'; ctx.fillRect(x - 6, y - 8, 12, 6); ctx.fillStyle = '#ff7b2e'; ctx.fillRect(x + 8, y - 20, 3, 14); return; }
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.4 + Math.sin(time * 2) * 0.1); ellipse(ctx, 0, 0, 15, 9, '#b0603a'); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.stroke(); ctx.restore();
    outlinedText(ctx, '?', x + 16, y - 10, 16, '#7a5236');
}
function drawSportsMap(ctx, game) {
    const t = game.time;
    ctx.fillStyle = 'rgba(5,3,10,0.75)'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    rrect(ctx, 90, 60, VIEW_W - 180, VIEW_H - 110, 12, '#f3e6c4');
    ctx.strokeStyle = '#d8c49a'; ctx.lineWidth = 6; ctx.strokeRect(100, 70, VIEW_W - 200, VIEW_H - 130);
    outlinedText(ctx, 'TILLY\'S SPORTS MAP', VIEW_W / 2, 104, 26, '#c0392b');
    outlinedText(ctx, 'every place to PLAY something!!  (drawn by Tilly, age 8)', VIEW_W / 2, 128, 12, '#7a5236');
    // a wobbly crayon road between all the spots
    ctx.strokeStyle = '#c9a27a'; ctx.lineWidth = 4; ctx.setLineDash([10, 8]); ctx.beginPath();
    SPORTS_SPOTS.forEach((s, i) => { const wob = Math.sin(i * 2.3) * 14; if (i === 0) ctx.moveTo(s.x, s.y); else ctx.quadraticCurveTo((s.x + SPORTS_SPOTS[i - 1].x) / 2, (s.y + SPORTS_SPOTS[i - 1].y) / 2 + wob, s.x, s.y); });
    ctx.stroke(); ctx.setLineDash([]);
    for (const s of SPORTS_SPOTS) {
        const soon = s.icon === 'soon';
        circle(ctx, s.x, s.y, 26, soon ? '#e8dcc0' : '#fffaf0'); ctx.strokeStyle = soon ? '#b0a080' : '#c0392b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(s.x, s.y, 26, 0, 7); ctx.stroke();
        drawSportsIcon(ctx, s.icon, s.x, s.y, t);
        outlinedText(ctx, s.name, s.x, s.y + 46, 16, soon ? '#9a8a6a' : '#3a2a1a');
        outlinedText(ctx, s.where, s.x, s.y + 64, 12, '#5a3a22');
        outlinedText(ctx, s.note, s.x, s.y + 80, 10, '#7a5236');
    }
    outlinedText(ctx, mapFooter(game), VIEW_W / 2, VIEW_H - 64, 13, '#5a3a22');
}
// the Wide Open, as Barnacle drew it (built once)
function barnacleMapLevel() {
    if (WIDE_AREA.mapLevel) return WIDE_AREA.mapLevel;
    const L = new Level(WIDE_1, WIDE_THEME);
    for (const [tx, ty] of HUSH_WALL) L.tiles[ty][tx] = '}';
    carveWideRivers(L);
    const f = findTiles(L, 'f').find((t) => t.tx < 64 && t.ty < 46), n = findTiles(L, 'N')[0];
    L.camp = { x: (f.tx + 0.5) * TILE, y: (f.ty + 0.5) * TILE }; L.nap = { x: (n.tx + 0.5) * TILE, y: (n.ty + 0.5) * TILE };
    return (WIDE_AREA.mapLevel = L);
}

// ============================================================
// THE STALAGMITE INN - sleep (for coins), and hear the gossip (free!)
const INN_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'inn',
    music: 'cozy',
    people: { M: 'burrows', j: 'penny', k: 'gertie', n: 'sal', u: 'doyle' },

    setup(game) {
        const L = game.level = new Level(INN_1, INN_THEME);
        for (const m of L.monsterSpawns) {
            const who = this.people[m.kind];
            if (!who) continue;
            const n = new NPC(m.x, m.y, who);
            if (who === 'burrows') n.talkRange = 110;       // you talk to her across the desk
            game.npcs.push(n);
        }
        game.fridge = tilesCenter(findTiles(L, 'q'));
    },

    onEnter(game) {
        if (!game.progress.seen.innArrive) { game.progress.seen.innArrive = true; Dialog.start(STORY.innArrive); }
    },

    update(game, dt) {
        const p = game.player, L = game.level;
        if (L.tileAt(p.x, p.y) === 'X') { game.save(); game.enterArea('wideopen', 'inn'); return; }
        game.prompt = null;
        for (const n of game.npcs) {
            if (dist(n, p) > (n.talkRange || 64)) continue;
            game.prompt = { x: n.x, y: n.y - 52, text: n.who === 'burrows' ? 'ENTER = talk (rooms!)' : 'ENTER = talk' };
            if (Input.hit('enter')) {
                if (n.who === 'burrows') Dialog.start(STORY.burrowsHello, () => this.offerRoom(game));
                else Dialog.start(STORY[n.who + 'Talk']);
            }
            return;
        }
        if (dist(game.fridge, p) < 75) {
            game.prompt = { x: game.fridge.x, y: game.fridge.y + 40, text: 'ENTER = open the mini fridge' };
            if (Input.hit('enter')) Dialog.start(STORY.innFridge);
        }
    },

    offerRoom(game) {
        Choice.open('Spend the night at the Stalagmite Inn?', [
            { label: `Sleep here (${SETTINGS.innPrice} coins)`, fn: () => this.sleep(game) },
            { label: 'No thanks, just looking', fn: () => Dialog.start(STORY.innNoThanks) },
        ]);
    },

    sleep(game) {
        const pr = game.progress, p = game.player;
        if (pr.coins < SETTINGS.innPrice) { Sound.play('nope'); Dialog.start(STORY.innBroke); return; }
        pr.coins -= SETTINGS.innPrice;
        pr.rested = 1;
        pr.wideCheck = 'inn';
        p.maxHp = SETTINGS.playerHearts + pr.bonusHearts + (pr.seen.dougScale ? 1 : 0) + 1;
        p.hp = p.maxHp;
        reviveParty(game);
        game.save();
        Sound.play('buy');
        Dialog.start(STORY.innSleep, () => { Sound.play('powerup'); game.showBanner('GOOD MORNING!', 'Well rested: +1 bonus heart (the gold one)!', 3.5); });
    },

    // the inn is small, so the camera keeps it in the middle of the screen
    cameraTarget(game) {
        const L = game.level;
        return { x: clamp(game.player.x - VIEW_W / 2, Math.min(0, (L.w * TILE - VIEW_W) / 2), Math.max(0, L.w * TILE - VIEW_W)), y: (L.h * TILE - VIEW_H) / 2 };
    },

    // warm firelight
    drawOverlay(ctx, game) {
        const g = ctx.createRadialGradient(VIEW_W / 2, VIEW_H / 2, 200, VIEW_W / 2, VIEW_H / 2, 640);
        g.addColorStop(0, 'rgba(255,170,80,0.06)'); g.addColorStop(1, 'rgba(20,8,0,0.55)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    },

    goal() { return 'The Stalagmite Inn: talk to Mrs. Burrows for a room'; },
    win() { return { title: '', lines: [] }; },
};
