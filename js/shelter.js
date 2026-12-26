// ============================================================
//  SHELTER.JS - THE UNDERGROUND HOME (you walk it for real now!)
//
//  No more World Map. The Underground Home is a little cave
//  village: burrow houses, glowing mushrooms, rows of cots for
//  folks hiding from the fire, and Granny's soup pot in the middle.
//  The first part of the game all starts from here:
//
//    1  stairs DOWN to the Deep Dungeon (west)
//    2  the old tunnel UP to Cinder City (north, past the frog's throne room)
//    3  GRANNY'S TUNNEL to her house (east)
//    4  the secret side tunnel (south: Grandpa's secret tunnels)
//
//    #  rock   .  cave floor   ,  dirt path   H  a burrow house (3x3)
//    b  a cot  p  Granny's soup pot   B  the notice board   L  lantern
//    c  glowing mushrooms   T  a giant mushroom   o  a boulder
//    G  Granny   a  Old Marta   k  Bean   f  Mr. Wicks   e  Mrs. Pruitt (from Cinder City)
//
//  Also in here: GRANNY'S MAP (N), and THE GRAND MAP you win at bocce.
// ============================================================

const SHELTER_1 = [
    '############################################',
    '#######............22................#######',
    '#######.HHH.HHH....,,...HHH.HHH.HHH..#######',
    '#######.HHH.HHH....,,...HHH.HHH.HHH..#######',
    '#.......HHH.HHH....,,...HHH.HHH.HHH........#',
    '#....o.............,,......................#',
    '#..c.............L.,,..L..............c....#',
    '#..................,,........f.............#',
    '#...............B..,,.p....................#',
    '#..T....L..........,,G.............L..T....#',
    '#..................,,......................#',
    '#1,,,,,,,,,,,,,,,,,,P,,,,,,,,,,,,,,,,,,,,,3#',
    '#1,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,3#',
    '#............L..............L..k........L..#',
    '#......c............................c......#',
    '#.............bbb.......bbb................#',
    '#...c.............a...e.................c..#',
    '#.....HHH.HHH.bbb.......bbb...HHH.HHH......#',
    '#.....HHH.HHH.................HHH.HHH..o...#',
    '#.....HHH.HHH.......L.........HHH.HHH......#',
    '#####..................................#####',
    '#####........o..c.....T...c............#####',
    '#####..................................#####',
    '####################################4#######',
];

Object.assign(SPEAKERS, {
    marta:  { name: 'Old Marta', look: { skin: '#e0ac7e', hair: '#c9d4e4', hairStyle: 'wild', outfit: 'apron', shirt: '#3f7a6a', accent: '#f2efe6', pants: '#3a3a4a', shoes: '#2b1d12', hat: 'none', earrings: '#ffc83a', earringBead: '#e04a6a' } },
    bean:   { name: 'Bean (age 7)', look: { skin: '#c68642', hair: '#2b1d12', hairStyle: 'curly', outfit: 'tee', shirt: '#ff9f1c', accent: '#ffffff', pants: '#2f80ed', shoes: '#c0392b', hat: 'cap', hatColor: '#2f9a46' } },
    wicks:  { name: 'Mr. Wicks (lamp keeper)', look: { skin: '#f2c18d', hair: '#7a5a3a', hairStyle: 'short', outfit: 'jacket', shirt: '#4a6a3a', accent: '#ffd23f', pants: '#3a2a1a', shoes: '#2b1d12', hat: 'headband', hatColor: '#ffd23f', mustache: '#7a5a3a' } },
    pruitt: { name: 'Mrs. Pruitt (from Cinder City)', look: { skin: '#8d5524', hair: '#1b1b1b', hairStyle: 'ponytail', outfit: 'hoodie', shirt: '#c0392b', accent: '#ffd23f', pants: '#3a3a4a', shoes: '#111', hat: 'none' } },
});

Object.assign(STORY, {
    shelterMapGift: [
        ['narrator', 'Granny left something on your cot: a map, drawn by hand, with little soup stains on the corners.'],
        ['narrator', 'You got GRANNY\'S MAP! Press N any time to look at it.'],
    ],
    shelterDungeonLocked: [
        ['narrator', 'The old tunnel goes up toward the surface... but it runs right past the frog king\'s throne room.'],
        ['hero', 'Monsters everywhere. Better deal with King Croakus first.'],
    ],
    shelterGrannyTunnel: [
        ['narrator', 'GRANNY\'S TUNNEL. Her little house is at the far end, by her giant glowing mushroom.'],
        ['hero', 'She\'s out here in the shelter right now, though. Making soup. Always making soup.'],
    ],
    shelterBoard: [
        ['narrator', 'The notice board. Mostly handwritten notes.'],
        ['narrator', '"LOST: one sock. Blue. If found, keep it, I gave up."  "SOUP NIGHT: every night."  "Please stop feeding the mushrooms. - Wicks"'],
    ],
    shelterBoardLate: [
        ['narrator', 'The notice board. Somebody pinned up a WANTED poster of {dog}.'],
        ['narrator', 'Somebody else drew a little crown on it. And wrote "GOOD BOY" underneath.'],
        ['dog', '*wag wag*'],
    ],
    // ---- the shelter folks (they change a little as the story goes) ----
    martaEarly: [
        ['marta', 'Knitting a scarf. For the monsters. Maybe if they\'re cozy, they\'ll stop creeping around at night.'],
        ['hero', 'Does that work?'],
        ['marta', 'No idea. It\'s my first monster scarf.'],
    ],
    martaMid: [
        ['marta', 'It\'s quieter now that the frog is gone. So I\'m knitting one for {dog} instead.'],
        ['dog', '*sniffs the scarf* (It\'s itchy. He loves it.)'],
    ],
    martaLate: [
        ['marta', '*doesn\'t look up* I don\'t talk to outlaws.'],
        ['marta', '*quietly* ...There\'s a wool sock in your bag. For the cold caves.'],
    ],
    beanEarly: [
        ['bean', 'Is that a REAL sword? Can {dog} toast my marshmallow?'],
        ['dog', '*a tiny careful puff*'],
        ['bean', 'Golden brown. Perfect.'],
    ],
    beanMid: [
        ['bean', 'I\'m gonna be a hero too when I grow up. I practice on the mushrooms.'],
        ['bean', 'The mushrooms are winning.'],
    ],
    beanLate: [
        ['bean', 'My mom says I can\'t talk to you anymore. So I\'m talking to {dog}.'],
        ['bean', '*to the dog* I don\'t believe those posters.'],
        ['dog', '*licks Bean\'s whole face*'],
    ],
    wicksEarly: [
        ['wicks', 'Wicks. I keep the lanterns lit down here. All forty-two of them.'],
        ['wicks', 'Folks think the dark is the scary part. It\'s not. Running out of oil is the scary part.'],
    ],
    wicksMid: [
        ['wicks', 'Hear that snoring at night? Deep in the rock, somewhere east?'],
        ['wicks', 'Been going on about a month. Something BIG is taking a nap down there.'],
    ],
    wicksLate: [
        ['wicks', 'Forty-two lanterns. Funny thing, one of them always stays lit by the side tunnel.'],
        ['wicks', '...No idea who keeps doing that.'],
    ],
    pruittMeet: [
        ['pruitt', 'We came down from Cinder City last week. The heat up there... you can\'t sleep. You can barely breathe.'],
        ['pruitt', 'Granny gave us a cot and a bowl of soup before we even said our names.'],
        ['pruitt', 'Somebody cleared out that frog and opened the way down. Whoever that was, we owe them.'],
        ['dog', '*sits up very straight*'],
    ],
    pruittLate: [
        ['pruitt', 'I know what the posters say. I also remember who opened the way down here.'],
    ],
    // ---- THE GRAND MAP (from Dot + Dash, the first time you beat them at bocce) ----
    bocceAtlas: [
        ['dash', 'And... Dot. The bet. We have to.'],
        ['dot', '*a very long sigh* Fine.'],
        ['dot', 'Our grandfather\'s GRAND MAP. Every road, every tunnel, every secret door from here to the capital.'],
        ['dash', 'We bet it on every game for forty years. We never thought we\'d actually have to hand it over.'],
        ['dot', 'Gently, please. Grandfather drew it with a feather. A very small feather.'],
        ['narrator', 'You got THE GRAND MAP! Press N to look at it. It shows everything, all the way to the capital.'],
    ],
});

const SHELTER_THEME = {
    tileChars: '#.,HbpBLcTo1234',
    solid: '#HbpBLTo',
    floor: '.',
    groundChars: '.,',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        if (t === 'H') { ctx.fillStyle = '#34303d'; ctx.fillRect(px, py, TILE, TILE); return; }       // (houses are drawn whole, in drawGround)
        if ('1234'.includes(t)) { this.drawExit(ctx, L, t, tx, ty, px, py, time); return; }
        if (t === 'b' || t === 'p' || t === 'B') {
            WIDE_THEME.drawTile(ctx, L, '.', tx, ty, px, py, time);
            if (t === 'b') this.drawCot(ctx, px, py, tx);
            if (t === 'p') this.drawPot(ctx, px, py, time);
            if (t === 'B') this.drawBoard(ctx, px, py);
            return;
        }
        WIDE_THEME.drawTile(ctx, L, t, tx, ty, px, py, time);
    },
    drawOver(ctx, L, t, tx, ty, px, py, time) { if (t === 'L') WIDE_THEME.drawOver(ctx, L, t, tx, ty, px, py, time); },
    drawCot(ctx, px, py, tx) {
        rrect(ctx, px + 4, py + 6, 40, 34, 4, '#6a4a30');
        rrect(ctx, px + 6, py + 8, 36, 30, 4, ['#a83a3a', '#2f6b4a', '#3a5a9a', '#9a6a2a'][tx % 4]);
        rrect(ctx, px + 8, py + 9, 14, 10, 3, '#f2efe6');            // pillow
        ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(px + 6, py + 22, 36, 2);
    },
    drawPot(ctx, px, py, time) {
        WIDE_THEME.drawCampfire(ctx, px, py + 8, time);
        ellipse(ctx, px + 24, py + 22, 22, 8, '#2a2a30');
        ctx.fillStyle = '#3a3a42'; ctx.beginPath(); ctx.moveTo(px + 2, py + 22); ctx.quadraticCurveTo(px + 24, py + 52, px + 46, py + 22); ctx.fill();
        ellipse(ctx, px + 24, py + 22, 18, 6, '#c9a26a');            // mushroom soup!
        for (let i = 0; i < 3; i++) { const s = (time * 0.6 + i / 3) % 1; circle(ctx, px + 16 + i * 8 + Math.sin(time * 2 + i) * 3, py + 14 - s * 30, 3 + s * 4, `rgba(255,255,255,${0.4 * (1 - s)})`); }
    },
    drawBoard(ctx, px, py) {
        ctx.fillStyle = '#5a3a22'; ctx.fillRect(px + 8, py + 18, 4, 28); ctx.fillRect(px + 36, py + 18, 4, 28);
        rrect(ctx, px + 2, py - 6, 44, 30, 3, '#8a6a44');
        for (const [x, y, c] of [[6, -3, '#f2efe6'], [20, -1, '#ffe9a0'], [32, -4, '#f2efe6'], [12, 10, '#ffd0d0'], [28, 9, '#f2efe6']]) { ctx.fillStyle = c; ctx.fillRect(px + x, py + y, 10, 10); }
    },
    drawExit(ctx, L, t, tx, ty, px, py, time) {
        const pr = game.progress;
        const first = L.tile(tx - 1, ty) !== t && L.tile(tx, ty - 1) !== t;
        if (t === '4') {                // the secret side tunnel (just more rock... until Granny shows you)
            drawWall(ctx, L, tx, ty, px, py, tileHash(tx, ty));
            if (!pr.seen.carePackage) return;
            ellipse(ctx, px + 24, py + 22, 20, 24, '#050305');
            circle(ctx, px + 40, py + 2, 22, `rgba(255,200,110,${0.12 + Math.sin(time * 3) * 0.04})`);
            rrect(ctx, px + 34, py - 6, 10, 14, 3, '#ffd27a');      // Wicks' lantern. (He has no idea who keeps it lit.)
            return;
        }
        ctx.fillStyle = '#0a080c'; ctx.fillRect(px, py, TILE, TILE);
        if (t === '1') {                // stairs going DOWN (west wall)
            for (let i = 0; i < 5; i++) { ctx.fillStyle = `rgba(120,100,90,${0.6 - i * 0.1})`; ctx.fillRect(px + 30 - i * 6, py + 2, 5, TILE - 4); }
            return;
        }
        if (t === '2' && first) {       // the old tunnel up (north wall), with a rope ladder
            ctx.fillStyle = '#8a6a44'; ctx.fillRect(px + 30, py - 4, 4, TILE + 4); ctx.fillRect(px + 62, py - 4, 4, TILE + 4);
            for (let i = 0; i < 4; i++) ctx.fillRect(px + 30, py + 4 + i * 12, 36, 3);
            return;
        }
        if (t === '3' && first) circle(ctx, px + 24, py + TILE, 12, `rgba(155,231,255,${0.3 + Math.sin(time * 2) * 0.12})`);
    },
};

const SHELTER_AREA = {
    node: 'home', look: 'cave', music: 'cozy',
    setup(game) {
        const L = game.level = new Level(SHELTER_1, SHELTER_THEME);
        const pr = game.progress;
        const S = game.shel = { exits: {}, houses: findTiles(L, 'H').filter((h) => L.tile(h.tx - 1, h.ty) !== 'H' && L.tile(h.tx, h.ty - 1) !== 'H') };
        for (const ch of ['1', '2', '3', '4']) S.exits[ch] = tilesCenter(findTiles(L, ch));
        S.board = tilesCenter(findTiles(L, 'B'));
        if (!pr.seen.carePackage) { L.blocked = L.blocked || new Set(); for (const t of findTiles(L, '4')) L.blocked.add(t.tx + ',' + t.ty); }
        const outlaw = pr.done.jail;
        const stage = (who) => who + (outlaw ? 'Late' : pr.done.dungeon ? 'Mid' : 'Early');
        S.folk = [];
        for (const m of L.monsterSpawns) {
            let n = null;
            if (m.kind === 'G') { if (!(pr.seen.lakeCamp && !pr.done.granny)) n = S.granny = new NPC(m.x, m.y, 'granny'); }     // (when Granny's in trouble, she's NOT here...)
            else if (m.kind === 'a') { n = new NPC(m.x, m.y, 'marta'); n.lines = stage('marta'); }
            else if (m.kind === 'k') { n = new NPC(m.x, m.y, 'bean'); n.lines = stage('bean'); }
            else if (m.kind === 'f') { n = new NPC(m.x, m.y, 'wicks'); n.lines = stage('wicks'); }
            else if (m.kind === 'e' && pr.done.dungeon) { n = new NPC(m.x, m.y, 'pruitt'); n.lines = outlaw ? 'pruittLate' : 'pruittMeet'; }
            if (n) { game.npcs.push(n); S.folk.push(n); }
        }
        const from = { dungeon: ['1', 1.6, 0], city: ['2', 0, 1.6], granny: ['3', -1.6, 0], tunnels: ['4', 0, -1.6] }[game.entry];
        if (from && S.exits[from[0]]) { const e = S.exits[from[0]]; L.playerStart = { x: e.x + from[1] * TILE, y: e.y + from[2] * TILE }; }
        game.campCheckpoint = L.playerStart;
    },
    onEnter(game) {
        const pr = game.progress;
        if (game.finishing) { game.afterWin = () => this.arrive(game); return; }      // (a win scene plays first)
        this.arrive(game);
    },
    arrive(game) {
        const pr = game.progress;
        // in front of everybody, Granny has to pretend she doesn't like outlaws... (then, that night: out back)
        if (pr.done.jail && !pr.seen.grannyShun && !pr.done.oldtunnel && AREAS.oldtunnel) { game.enterArea('oldtunnel'); return; }     // (King Croakus is sitting in the tunnel home!)
        if (pr.done.jail && !pr.seen.grannyShun) { if (typeof drawGrannyWink !== 'undefined') game.notePic = drawGrannyWink; Dialog.start(STORY.grannyShun, () => { game.notePic = null; pr.seen.grannyShun = true; game.save(); this.grannyMeetup(game); }); return; }
        if (pr.seen.grannyShun && !pr.seen.carePackage) { this.grannyMeetup(game); return; }      // (older saves)
        // (saves from before there was a Granny's Map: she left one on your cot)
        if (!pr.seen.grannyMapGift) { pr.seen.grannyMapGift = true; game.save(); Dialog.start(STORY.shelterMapGift, () => this.arrive(game)); return; }
        if (pr.done.hq && !pr.seen.arrest) { game.showBanner('THE NEXT MORNING...', 'Head back up to CINDER CITY (the tunnel, north).', 4); return; }
        if (pr.seen.lakeCamp && !pr.done.granny) { game.showBanner('SAVE GRANNY!', 'GRANNY\'S TUNNEL: east, to her house. HURRY!', 4); return; }
        if (pr.done.granny && !pr.done.capital) { game.showBanner('TO THE CAPITAL', 'Granny\'s house (the east tunnel), then her giant mushroom!', 4); return; }
        game.showBanner('THE UNDERGROUND HOME', this.goal(game), 2.5);
    },
    // that night, out behind the shelter: Granny's REAL goodbye (and the secret tunnels)
    grannyMeetup(game) {
        const pr = game.progress;
        Dialog.start(STORY.carePackage, () => {
            pr.seen.carePackage = true; pr.seen.grannyNoteCaves = true;
            pr.soup = Math.max(pr.soup, 3); game.save();
            if (game.level && game.level.blocked) for (const t of findTiles(game.level, '4')) game.level.blocked.delete(t.tx + ',' + t.ty);
            game.showBanner('GRANDPA\'S SECRET TUNNELS', 'Through the side tunnel at the south end of the shelter!', 4);
        });
    },
    talkGranny(game) {
        const pr = game.progress;
        if (pr.done.jail) Dialog.start(STORY.grannyCold);
        else if (pr.sparkyJailed) Dialog.start(STORY.grannyJail);
        else Dialog.start(pr.done.hq ? STORY.grannyAfterHq : pr.done.city ? STORY.grannyAfterCity : pr.done.dungeon ? STORY.grannyAfterDungeon : STORY.granny);
    },
    update(game, dt) {
        const pr = game.progress, p = game.player, S = game.shel;
        if (game.cinematic || Dialog.active || Choice.active) return;
        game.prompt = null;
        if (Input.hit('c')) { game.openPicker(false); return; }
        if (Input.hit('t') && pr.seen.caveFinale) { game.fastTravel(); return; }
        const near = (s, r) => s && dist(s, p) < r;
        for (const n of S.folk) {
            if (dist(n, p) > 70) continue;
            game.prompt = { x: n.x, y: n.y - 56, text: 'ENTER = talk' };
            if (Input.hit('enter')) { if (n === S.granny) this.talkGranny(game); else Dialog.start(STORY[n.lines]); }
            return;
        }
        if (near({ x: S.board.x, y: S.board.y + 40 }, 60)) {
            game.prompt = { x: S.board.x, y: S.board.y - 30, text: 'ENTER = read the board' };
            if (Input.hit('enter')) Dialog.start(STORY[pr.done.jail ? 'shelterBoardLate' : 'shelterBoard']);
            return;
        }
        const go = (fn) => { game.save(); Sound.play('gate'); fn(); };
        if (near(S.exits['1'], 75)) {
            game.prompt = { x: S.exits['1'].x + 60, y: S.exits['1'].y - 50, text: 'ENTER = down to THE DEEP DUNGEON' };
            if (Input.hit('enter')) go(() => game.enterArea('dungeon'));
            return;
        }
        if (near(S.exits['2'], 85)) {
            const open = pr.done.dungeon || SETTINGS.unlockEverything;
            game.prompt = { x: S.exits['2'].x, y: S.exits['2'].y + 20, text: open ? 'ENTER = climb up to CINDER CITY' : 'ENTER = the tunnel up (past the frog...)' };
            if (Input.hit('enter')) { if (open) go(() => game.enterArea('city')); else Dialog.start(STORY.shelterDungeonLocked); }
            return;
        }
        if (near(S.exits['3'], 75)) {
            const rush = pr.seen.lakeCamp && !pr.done.granny, house = pr.done.granny && !pr.done.capital;
            game.prompt = { x: S.exits['3'].x - 60, y: S.exits['3'].y - 50, text: rush ? 'ENTER = SAVE GRANNY!' : house ? 'ENTER = to Granny\'s house' : 'ENTER = Granny\'s Tunnel' };
            if (Input.hit('enter')) {
                if (rush) { game.save(); WorldMap.rushToGranny(game); }
                else if (house) go(() => game.enterArea('granny', 'home'));
                else Dialog.start(STORY.shelterGrannyTunnel);
            }
            return;
        }
        if (pr.seen.carePackage && near(S.exits['4'], 85)) {
            game.prompt = { x: S.exits['4'].x, y: S.exits['4'].y - 60, text: 'ENTER = into the SECRET TUNNELS' };
            if (Input.hit('enter')) go(() => game.enterArea('tunnels', 'entrance'));
        }
    },
    goal(game) {
        const pr = game.progress;
        if (!pr.done.dungeon) return 'THE DEEP DUNGEON: the stairs down, west';
        if (!pr.done.city) return 'CINDER CITY: the tunnel up, north';
        if (!pr.done.hq) return 'POLICE HQ: Cinder City, then PUBLIC SAFETY BLVD (east)';
        if (!pr.done.jail) return 'Get ' + SETTINGS.dogName + ' out of CINDER CITY JAIL!';
        if (!pr.seen.caveFinale) return 'The SECRET TUNNELS: the side tunnel, south';
        return 'Home sweet home.  (T = fast travel)';
    },
    drawHud(ctx, game) {
        const pr = game.progress, S = game.shel;
        if (Dialog.active) return;
        const t = !pr.done.dungeon ? [S.exits['1'], 'Deep Dungeon']
            : (pr.done.hq && !pr.seen.arrest) || (!pr.done.jail && !pr.sparkyJailed) || (pr.sparkyJailed && !pr.done.jail) ? [S.exits['2'], 'Cinder City']
            : pr.seen.carePackage && !pr.seen.caveFinale ? [S.exits['4'], 'Secret Tunnels']
            : pr.seen.lakeCamp && !pr.done.granny ? [S.exits['3'], 'GRANNY!'] : null;
        if (t && t[0]) drawPointer(ctx, game, t[0], t[1], '#ffe9b0');
    },
    drawGround(ctx, game) {
        const S = game.shel, t = game.time;
        for (const h of S.houses) WIDE_THEME.drawBurrowHouse(ctx, h.tx * TILE, h.ty * TILE, t, tileHash(h.tx, h.ty));
        // signs over the ways out
        const e = S.exits, pr = game.progress;
        if (e['1']) outlinedText(ctx, '◀ THE DEEP DUNGEON', e['1'].x + 80, e['1'].y - 66, 13, '#ffd0a8');
        if (e['2']) outlinedText(ctx, pr.done.dungeon ? 'UP TO CINDER CITY ▲' : 'UP TO CINDER CITY (past the frog...)', e['2'].x, e['2'].y + 52, 12, pr.done.dungeon ? '#ffe9b0' : '#9a8a7a');
        if (e['3']) outlinedText(ctx, 'GRANNY\'S TUNNEL ▶', e['3'].x - 80, e['3'].y - 66, 13, '#9be7ff');
        if (e['4'] && pr.seen.carePackage) outlinedText(ctx, 'SECRET TUNNELS ▼', e['4'].x, e['4'].y - 44, 12, '#b6ff9e');
    },
};
AREAS.shelter = SHELTER_AREA;

// ============================================================
// THE MAPS (N): Granny's hand-drawn map, and THE GRAND MAP from bocce
// ============================================================
// which maps you have, in the order N flips through them
function mapList(pr) {
    if (!pr || !pr.seen) return [];
    const hushFirst = pr.seen.hushMap && !pr.done.hush;          // (Barnacle's map first, while it's what you need)
    return [hushFirst && 'hush', pr.atlas && 'atlas', 'granny', pr.seen.hushMap && !hushFirst && 'hush', pr.sportsMap && 'sports'].filter(Boolean);
}
function nextMap(pr, cur) {
    const L = mapList(pr), i = L.indexOf(cur);
    return i >= 0 && i < L.length - 1 ? L[i + 1] : false;
}
function mapFooter(game) {
    return nextMap(game.progress, game.mapView) ? 'N = next map   ENTER = put it away' : 'N or ENTER = put the map away';
}
function drawMapView(ctx, game) {
    const v = game.mapView;
    if (v === 'sports') drawSportsMap(ctx, game);
    else if (v === 'hush') drawBarnacleMap(ctx, game);
    else if (v === 'atlas') drawAtlas(ctx, game);
    else drawGrannyMap(ctx, game);
}

function mapParchment(ctx, title, sub) {
    ctx.fillStyle = 'rgba(5,3,10,0.75)'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    rrect(ctx, 40, 24, VIEW_W - 80, VIEW_H - 48, 12, '#ecdcb4');
    ctx.strokeStyle = '#c9b48a'; ctx.lineWidth = 5; ctx.strokeRect(52, 36, VIEW_W - 104, VIEW_H - 72);
    outlinedText(ctx, title, VIEW_W / 2, 66, 24, '#5a3a22');
    outlinedText(ctx, sub, VIEW_W / 2, 90, 12, '#7a5236');
}
function mapRoad(ctx, pts, col = '#a8865a') {
    ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.setLineDash([8, 8]);
    ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.setLineDash([]);
}
function mapSpot(ctx, x, y, name, note, col = '#c0392b', size = 14, below = false) {
    circle(ctx, x, y, 9, '#fffaf0'); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.stroke();
    outlinedText(ctx, name, x, below ? y + 26 : y - 18, size, '#3a2a1a');
    if (note) outlinedText(ctx, note, x, below ? y + 42 : y + 24, 10, '#7a5236');
}
function mapYouAreHere(ctx, game, spots) {
    const s = spots[game.areaId];
    if (!s) return;
    const r = 14 + Math.sin(game.time * 6) * 2;
    ctx.strokeStyle = '#ff4d3a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(s[0], s[1], r, 0, 7); ctx.stroke();
    outlinedText(ctx, 'YOU', s[0] + 22, s[1] + 4, 12, '#ff4d3a', 'left');
}

// GRANNY'S MAP: our little corner of the underground (and Cinder City up top)
function drawGrannyMap(ctx, game) {
    const pr = game.progress;
    mapParchment(ctx, 'GRANNY\'S MAP', 'drawn by Granny  ·  "Eat your soup!"');
    // the ground line: the burning surface on top, the underground below
    ctx.fillStyle = 'rgba(255,120,40,0.12)'; ctx.fillRect(60, 104, VIEW_W - 120, 150);
    ctx.fillStyle = 'rgba(90,70,50,0.18)'; ctx.fillRect(60, 254, VIEW_W - 120, VIEW_H - 330);
    ctx.strokeStyle = '#8a6a44'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(60, 254); ctx.lineTo(VIEW_W - 60, 254); ctx.stroke();
    outlinedText(ctx, 'UP TOP  (fire in the sky. be careful!)', 76, 124, 11, '#a0501a', 'left');
    outlinedText(ctx, 'DOWN HERE  (safe... mostly)', 76, 274, 11, '#5a4a3a', 'left');
    mapRoad(ctx, [[260, 380], [140, 470]]); mapRoad(ctx, [[140, 470], [260, 190]]); mapRoad(ctx, [[260, 190], [520, 190]]); mapRoad(ctx, [[260, 380], [420, 380]]);
    mapSpot(ctx, 260, 380, 'THE UNDERGROUND HOME', 'the shelter. soup is ALWAYS on.', '#2f6b4a', 15);
    mapSpot(ctx, 140, 470, 'THE DEEP DUNGEON', 'monsters + a GIANT FROG  (stairs, west)', '#c0392b', 13, true);
    outlinedText(ctx, 'the frog\'s ladder goes UP', 168, 320, 10, '#7a5236', 'left');
    mapSpot(ctx, 260, 190, 'CINDER CITY', 'Flint\'s Shop', '#c0392b', 15);
    mapSpot(ctx, 520, 190, 'PUBLIC SAFETY BLVD', 'Police HQ  ·  the Jail', '#2f80ed', 13);
    mapSpot(ctx, 420, 380, 'Granny\'s house', 'by her giant mushroom', '#2f5a7a', 12, true);
    if (pr.seen.carePackage) {
        mapRoad(ctx, [[260, 380], [330, 500], [470, 520], [610, 480], [740, 520], [850, 420]], '#4a8a3a');
        outlinedText(ctx, 'GRANDPA\'S SECRET TUNNELS', 300, 556, 14, '#2f6b4a');
        mapSpot(ctx, 470, 520, 'Drippy', 'cave 1', '#2f9a46', 11); mapSpot(ctx, 610, 480, 'Shivering Dark', 'cave 2', '#5a4a9a', 11); mapSpot(ctx, 740, 520, 'Rumbly', 'cave 3', '#a0501a', 11, true);
        mapSpot(ctx, 850, 420, 'the BIG open caverns', '...then head NORTH', '#7a5236', 12);
    } else outlinedText(ctx, '(this corner of the map is folded over... and taped shut)', 660, 500, 12, '#9a8060');
    mapYouAreHere(ctx, game, { shelter: [260, 380], dungeon: [140, 470], city: [260, 190], blvd: [520, 190], hq: [520, 190], jail: [520, 190], sewer: [520, 190], tunnels: [400, 510], caves: [470, 520], scary: [610, 480], tailcave: [740, 520], granny: [420, 380], wideopen: [850, 420], inn: [850, 420] });
    outlinedText(ctx, mapFooter(game), VIEW_W / 2, VIEW_H - 42, 13, '#5a3a22');
}

// THE GRAND MAP: everything there is to see, all the way to the capital
function drawAtlas(ctx, game) {
    const pr = game.progress;
    mapParchment(ctx, 'THE GRAND MAP', 'by Dot + Dash\'s grandfather, with a very small feather  ·  every road, every tunnel, every secret door');
    ctx.fillStyle = 'rgba(90,70,50,0.14)'; ctx.fillRect(60, 262, VIEW_W - 120, 312);
    outlinedText(ctx, 'UNDERGROUND', 76, 280, 10, '#7a6a5a', 'left');
    // the roads
    mapRoad(ctx, [[130, 330], [90, 430]]); mapRoad(ctx, [[90, 430], [130, 150]]); mapRoad(ctx, [[130, 150], [250, 150]]);
    mapRoad(ctx, [[130, 330], [250, 430], [400, 330]], '#4a8a3a');
    mapRoad(ctx, [[400, 330], [490, 410]]); mapRoad(ctx, [[490, 410], [570, 480]], '#7a6a8a'); mapRoad(ctx, [[400, 330], [380, 490]], '#7a6a8a');
    mapRoad(ctx, [[400, 330], [400, 170]]); mapRoad(ctx, [[400, 170], [620, 170]]); mapRoad(ctx, [[620, 170], [620, 300]], '#7a6a5a');
    mapRoad(ctx, [[620, 300], [740, 390]]); mapRoad(ctx, [[740, 390], [840, 290]]); mapRoad(ctx, [[740, 390], [740, 490]], '#3a7ab0');
    mapRoad(ctx, [[130, 330], [190, 556], [880, 556], [880, 150], [830, 150]], '#b0407a');
    // the start
    mapSpot(ctx, 130, 330, 'UNDERGROUND HOME', 'Granny\'s house is here too', '#2f6b4a', 13);
    mapSpot(ctx, 90, 430, 'DEEP DUNGEON', 'King Croakus', '#c0392b', 12, true);
    mapSpot(ctx, 130, 150, 'CINDER CITY', 'Flint\'s Shop', '#c0392b', 13);
    mapSpot(ctx, 250, 150, 'PUBLIC SAFETY BLVD', 'HQ · Jail · a sewer grate', '#2f80ed', 11, true);
    mapSpot(ctx, 250, 430, 'SECRET TUNNELS', 'Drippy · Shivering · Rumbly', '#2f9a46', 11, true);
    outlinedText(ctx, 'Shale sells GLOW PEBBLES', 250, 486, 9, '#2f6b4a');
    // the open world
    mapSpot(ctx, 400, 330, 'THE WIDE OPEN', 'Echo Lake camp · the Stalagmite Inn', '#7a5236', 14);
    mapSpot(ctx, 490, 410, 'BURROWTOWN', 'post office · a SECRET DOOR (bocce!)', '#7a5236', 11, true);
    mapSpot(ctx, 380, 490, 'THE COLD CRACK', 'far corner of the Glowshroom Forest', '#5a5a6a', 11, true);
    mapSpot(ctx, 570, 480, 'HUSH CITY', 'walk INTO the wall (east end of town)', '#5a5a6a', 12, true);
    mapSpot(ctx, 400, 170, 'MT. MUSHROOM', 'Mossbeard\'s Hollow · the inn', '#2f80ed', 13);
    mapSpot(ctx, 620, 170, 'CLOCKVILLE', 'clock shop · soccer · the train', '#c9a227', 13);
    mapSpot(ctx, 620, 300, 'THE LOW ROAD', 'bunker tunnels · GRINCHOP\'S GROTTO', '#7a6a5a', 11);
    mapSpot(ctx, 740, 390, 'HARBOR TOWN', 'Barnacle\'s shop · the claw · the warehouse', '#2f80ed', 13, true);
    mapSpot(ctx, 840, 290, 'THE RESORT', 'the Coast Road · the TV studio', '#2a7a6a', 12);
    mapSpot(ctx, 740, 490, 'THE REEF', 'snorkel (ask Coral) · the KRAKEN', '#3a7ab0', 11, true);
    mapSpot(ctx, 830, 150, 'THE CAPITAL', 'via Granny\'s giant mushroom', '#9b6bff', 14, true);
    outlinedText(ctx, 'the long way down: Granny\'s mushroom → Mossbeard\'s roots → the capital', 520, 548, 9, '#b0407a');
    outlinedText(ctx, 'Every big town has a post office. Dustin drives the mail truck.', 76, VIEW_H - 62, 10, '#5a3a22', 'left');
    if (pr.done.capital) outlinedText(ctx, '(...past the capital? Grandfather\'s ink runs out.)', VIEW_W - 76, VIEW_H - 62, 10, '#7a5236', 'right');
    const Y = { home: [130, 330], dun: [90, 430], city: [130, 150], blvd: [250, 150], tun: [250, 430], wide: [400, 330], burrow: [490, 410], crack: [380, 490], hush: [570, 480], mtn: [400, 170], clock: [620, 170], low: [620, 300], harbor: [740, 390], resort: [840, 290], reef: [740, 490], cap: [830, 150] };
    mapYouAreHere(ctx, game, { shelter: Y.home, granny: Y.home, flashback: Y.home, dungeon: Y.dun, city: Y.city, blvd: Y.blvd, hq: Y.blvd, jail: Y.blvd, sewer: Y.blvd, tunnels: Y.tun, caves: Y.tun, scary: Y.tun, tailcave: Y.tun, wideopen: Y.wide, inn: Y.wide, club: Y.burrow, reaper: Y.crack, stitches: Y.wide, crack: Y.crack, mountain: Y.mtn, hollow: Y.mtn, snowinn: Y.mtn, clockville: Y.clock, clockshop: Y.clock, train: Y.clock, lowroad: Y.low, grincave: Y.low, harbor: Y.harbor, warehouse: Y.harbor, reef: Y.reef, coast: [790, 340], resort: Y.resort, studio: Y.resort, backway: Y.hush, hush: Y.hush, quiet: Y.hush, stairs: Y.hush, roots: Y.cap, factory: Y.cap, capital: Y.cap, rooftop: Y.cap });
    outlinedText(ctx, mapFooter(game), VIEW_W / 2, VIEW_H - 42, 13, '#5a3a22');
}
