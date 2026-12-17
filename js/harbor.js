// ============================================================
//  HARBOR.JS - the road to the sea, and the town where the lies come from
//
//  THE LOW ROAD  - the old bunker tunnels under Clockville. People live
//                  down here now. And Gloom is waiting at the Crossing...
//                  (this is where Dana gets taken over. And where she
//                  finally tells everyone her secret.)
//  HARBOR TOWN   - salty air, a steaming sea, and a fish market.
//                  Cap'n Barnacle (Flint's pirate cousin) runs the shop.
//  WAREHOUSE 9   - the RUMOR FACTORY. Shades at desks, typing fake
//                  letters all day long. And at the back... THE RUMOR MILL.
//
//  It all goes great. And then it doesn't. Because you can't stop a lie
//  by smashing a machine. Only the TRUTH beats a lie.
// ============================================================

// ---- THE LOW ROAD ----
//    (cave tiles work like the Wide Open)   H burrow house  k stall  L lantern  f campfire
//    X  the ladder up to Clockville   U  the ladder up to HARBOR TOWN
//    z  where the shadow walls pop up during the fight
//    1-4 bunker folks   5 Mo (the Snack Shack)   !  the Crossing   @ where Gloom stands   v  a BLORK
const LOW_1 = [
    '########################################################################',
    '########################################################################',
    '########################################################################',
    '########################################################################',
    '########################################################################',
    '########################################################################',
    '##########........############################........##################',
    '#######.............########################......@.....################',
    '######..........HHH..#######################T.............##############',
    '#####...........HHH...#####################.............q..#############',
    '####.HHH........HHH...####.........#######..................############',
    '####.HHH...............##............####...................############',
    '###..HHH..L........2.......q...........z.....................###########',
    '###......1..................g..v....s..z.....................z.........#',
    '##X....................................z.....................z...m....U#',
    '##X..P...........f...............y.....z..........!..........z........U#',
    '###.......................m...$........z.....................z.........#',
    '###.....4....5......L.......v.....q....z.....................###########',
    '###.........k.k.........##.........######....................###########',
    '####.HHH................#################...................############',
    '####.HHH...............##################.................$#############',
    '#####HHH.....3........####################...............T.#############',
    '######.....L.........#######################c............###############',
    '########............#########################.m..........###############',
    '#########........##############################........#################',
    '############O###########################################################',
    '########################################################################',
    '########################################################################',
    '########################################################################',
    '########################################################################'
];

// ---- HARBOR TOWN ----
//    #  buildings   .  street   ,  boardwalk + piers   w  THE SEA
//    B  boats   L  the lighthouse   m  fish market stall   c  crates
//    S  Flint's shop (Cap'n Barnacle runs it)   d  her rowboat   E  Warehouse 9's (locked) front door
//    n  the DIVE spot (snorkeling!)   J  the Coast Road (east, to the Resort)
//    0 Coral the diver
//    W  a WANTED poster   Q  the ladder down to the Low Road   f/v  fire hazards
//    1 Marlo (fish)  2 Rosie Quay (reporter)  3 Beacon Betty (lighthouse)  4 Salty
//    5,7 bunker line   6 Skipper   8 Cap'n Barnacle   9 Tess the Town Crier
//    r robber   C smoky gull   a cinder rat   x Shade   G Warden goon
const HARBOR_1 = [
    '##############################################################',
    '##############################################################',
    '#............................................................#',
    '#..##########...#########...........##################.......#',
    '#.h##########...#########.v.........##################.......#',
    '#..##########...#########.....C.....##################.......#',
    '#..##########...#########........$..##################.......#',
    '#..##########...#########...........##################.......#',
    '#..##########...#########...........##################.......#',
    '#..###W######...####W####...........##################....C..#',
    '#...................................##################.......#',
    '#.............v.....................########E#########.......#',
    '#.......G....9...........f...................................J',
    '#.......................c..........f...x....x....r...........J',
    '#..########...#########............................########..#',
    '#..########...#########....#######.................########..#',
    '#..########...#########....#######....#########....########..#',
    '#Q.########...#########....#######....#########....########..#',
    '#QP########...#########....#######....#########....########..#',
    '#Q.########...#########....#######....#########....########..#',
    '#..####W###...####W####....#######....#########....###W####..#',
    '#..........................#######....#########..............#',
    '#...........a..............###W###....####W####..............#',
    '#..######....................................................#',
    '#..######.................2.........G..................LL....#',
    '#..######...............r.........cc.............f.....LL....#',
    '#...........f.............................................$..#',
    '#..............................S......................3......#',
    '#,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,8,,,,,,,,,,,,,,,,,,,,,,,,,,#',
    '#,,,,,,,,,,,,,,,m,m,m,m,,,,,,,,,,,,,,,,,,,,,,,,,5,7,,,,,,,,,,#',
    '#,,,,,,,,,,4,,,,,,,1,,,,,,,,,,,,,,,,,,,,6,,,,,,,,,,,,,,,,,,,,#',
    '#,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,#',
    '#wwwwwwww,,,wwwwwwwwwwwwwwww,,,wwwwwwwwwwwwwww,,,wwwwwwwwwwww#',
    '#wwwwwwww,,,wwwwwwwwwwwwwwww,,,wwwwwwwwwwwwwww,,,wwwwwwwwwwww#',
    '#wwwwBBBw,,,wBBBwwwwwwwwwwww,d,wwwBBBwwwwwwwww,,,wwwBBBwwwwww#',
    '#wwwwBBBw,,,wBBBwwwwwwwwwwww,,,wwwBBBwwwwwwwww,,,wwwBBBwwwwww#',
    '#wwwwwwww,,,wwwwwwwwwwwwwwww,,,wwwwwwwwwwwwwww,,,wwwwwwwwwwww#',
    '#wwwwwwww,,,wwwwwwwwwwwwwwww,,,wwwwwwwwwwwwwww,0,wwwwwwwwwwww#',
    '#wwwwwwww,,,wwwwwwwwwwwwwwww,,,wwwwwwwwwwwwwww,,,wwwwwwwwwwww#',
    '#wwwwwwww,,,wwwwwwwwwwwwwwww,,,wwwwwwwwwwwwwww,,,wwwwwwwwwwww#',
    '#wwwwwwww,,,wwwwwwwwwwwwwwww,,,wwwwwwwwwwwwwww,n,wwwwwwwwwwww#',
    '#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#',
    '#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#',
    '##############################################################'
];

// ---- WAREHOUSE 9 ----
//    d  desks (a Shade at every one, typing fake letters)   p  printing press
//    =  a conveyor belt (it carries YOU too!)   b  sacks of letters
//    D  the gate to the back room   F  THE RUMOR MILL   X  the sea door
const WARE_1 = [
    '##############################',
    '#............................#',
    '#.......b............b.......#',
    '#............................#',
    '#............................#',
    '#............................#',
    '#.............F..............#',
    '#.b........................b.#',
    '#............................#',
    '#............................#',
    '#............................#',
    '#............................#',
    '#............................#',
    '############DDDDDD############',
    '#............................#',
    '#.p........................p.#',
    '#.p........................p.#',
    '#...ddd...ddd....ddd...ddd...#',
    '#....s.....s......s.....s....#',
    '#............................#',
    '#..h......................h..#',
    '#............................#',
    '#...ddd...ddd....ddd...ddd...#',
    '#....s............s..........#',
    '#.p........................p.#',
    '#.p...........$............p.#',
    '#............................#',
    '#...ddd...ddd....ddd...ddd...#',
    '#..........s............s....#',
    '#............................#',
    '#............................#',
    '#.==========================.#',
    '#............................#',
    '#..b..........P...........b..#',
    '#............................#',
    '#############XXXX#############'
];

const LOW_PEOPLE = { 1: 'bunkerma', 2: 'bunkerkid', 3: 'bunkerpa', 4: 'bunkergran', 5: 'mo' };
const HARBOR_PEOPLE = { 0: 'coral', 1: 'marlo', 2: 'rosie', 3: 'betty', 4: 'salty', 5: 'docker', 6: 'skipper', 7: 'docker', 8: 'barnacle', 9: 'tess' };
const RUMOR_WORDS = ['HORNS!', 'LAVA!', '10 FEET TALL!', 'EATS CLOCKS!', 'BIG AS A HOUSE!', 'BREATHES ON LAKES!', 'FIRE DOG!', 'EVIL!', 'SCARY!', 'EVERYBODY SAYS!'];

// ============================================================
// THE LOW ROAD
const LOW_THEME = {
    tileChars: '#.,wcoTqfHkLzZXUO',
    solid: '#wcoTqfHkLZX',
    floor: '.',
    groundChars: '.,',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        if (t === 'Z') { CLOCK_THEME.drawShadowWall(ctx, px, py, time, tileHash(tx, ty)); return; }
        if (t === 'O') {           // the mouth of GRINCHOP'S GROTTO (a goofy laugh comes out of it)
            ctx.fillStyle = '#2a2a36'; ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = '#05060c'; ctx.beginPath(); ctx.ellipse(px + 24, py + 30, 22, 26, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(px + 2, py + 30, 44, 18);
            ctx.globalAlpha = 0.5 + Math.sin(time * 3) * 0.2; circle(ctx, px + 18, py + 30, 2.5, '#9fc0ff'); circle(ctx, px + 30, py + 30, 2.5, '#9fc0ff'); ctx.globalAlpha = 1;
            outlinedText(ctx, '???', px + 24, py - 6 + Math.sin(time * 4) * 3, 12, '#9fc0ff');
            return;
        }
        if (t === 'X' || t === 'U') {
            WIDE_THEME.drawTile(ctx, L, '.', tx, ty, px, py, time);
            if (L.tile(tx, ty - 1) !== t) {
                ctx.fillStyle = '#9a8a70'; ctx.fillRect(px + 14, py - 20, 4, 80); ctx.fillRect(px + 30, py - 20, 4, 80);
                for (let i = 0; i < 6; i++) ctx.fillRect(px + 14, py - 14 + i * 12, 20, 3);
                outlinedText(ctx, t === 'X' ? 'UP: CLOCKVILLE' : 'UP: HARBOR TOWN', px + (t === 'X' ? 60 : -16), py - 30 + Math.sin(time * 4) * 3, 12, '#ffe066', t === 'X' ? 'left' : 'right');
            }
            return;
        }
        WIDE_THEME.drawTile(ctx, L, t === 'z' ? '.' : t, tx, ty, px, py, time);
    },
    drawOver(ctx, L, t, tx, ty, px, py, time) { WIDE_THEME.drawOver(ctx, L, t, tx, ty, px, py, time); },
};

// OFFICER DANA... under Gloom's control. She doesn't want to fight you.
// But Gloom is in her head, and he's LOUD.
//   STUN SHOTS - three purple pellets at a time. Dodge!
//   DAZZLE     - a red ring grows around her... get OUT of it before the flash!
//   ROLL       - get too close and she rolls away
// You can't beat a friend by beating her up. Wear her down... and see what happens.
class DanaBoss extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 15; this.hp = this.maxHp = SETTINGS.danaBossHealth;
        this.isBoss = true; this.coinDrop = [0, 0]; this.countsForGate = false; this.knockResist = 0.5;
        this.state = 'move'; this.timer = 0; this.shootCD = 1.5; this.flareCD = 6; this.rollCD = 0; this.burst = 0;
        this.facing = Math.PI / 2; this.walkT = 0; this.orbit = 1; this.broken = false; this.aggro = true;
        this.floor = Math.ceil(this.maxHp * 0.3);
    }
    update(dt, game) {
        const p = game.player;
        this.shootCD -= dt; this.flareCD -= dt; this.rollCD -= dt;
        if (this.broken) { this.vx = this.vy = 0; this.physics(dt, game); return; }
        const d = dist(this, p), a = angleTo(this, p);
        this.facing = a;
        if (this.state === 'move') {
            // circle around you at a safe distance
            const want = 230, radial = d < want - 30 ? -1 : d > want + 30 ? 1 : 0;
            if (Math.random() < dt * 0.4) this.orbit *= -1;
            this.vx = Math.cos(a) * radial * 120 + Math.cos(a + Math.PI / 2) * this.orbit * 110;
            this.vy = Math.sin(a) * radial * 120 + Math.sin(a + Math.PI / 2) * this.orbit * 110;
            this.walkT += dt;
            if (d < 90 && this.rollCD <= 0) { this.state = 'roll'; this.timer = 0.35; this.rollA = a + Math.PI + rand(-0.6, 0.6); this.rollCD = 2.5; Sound.play('whoosh'); }
            else if (this.flareCD <= 0) { this.state = 'flare'; this.timer = 1.2; this.vx = this.vy = 0; Sound.play('charge'); }
            else if (this.shootCD <= 0) { this.burst = 3; this.shootCD = this.hp < this.maxHp * 0.6 ? 1.3 : 1.8; }
            if (this.burst > 0 && Math.random() < dt * 9) {
                this.burst--;
                game.shots.push(new Shot(this.x + Math.cos(a) * 16, this.y - 6, a + rand(-0.08, 0.08), { speed: 360, team: 'bad', damage: 1, color: '#b48cff' }));
                Sound.play('badpew');
            }
        } else if (this.state === 'roll') {
            this.vx = Math.cos(this.rollA) * 420; this.vy = Math.sin(this.rollA) * 420;
            this.timer -= dt;
            if (this.timer <= 0) this.state = 'move';
        } else if (this.state === 'flare') {
            this.vx = this.vy = 0;
            this.timer -= dt;
            if (this.timer <= 0) {
                // FLASH! anybody still in the ring gets dazzled
                this.state = 'move'; this.flareCD = rand(6, 8);
                Sound.play('flare'); game.shake = Math.max(game.shake, 6);
                for (let i = 0; i < 30; i++) { const q = (i / 30) * Math.PI * 2; Particles.add({ x: this.x, y: this.y, vx: Math.cos(q) * 460, vy: Math.sin(q) * 460, life: 0.4, size: 4, color: pick(['#b48cff', '#ffffff']), drag: 3, glow: true }); }
                if (dist(this, p) < 190) { p.slowT = 2.5; p.hurt(1, this.x, this.y, game); FloatText.add(p.x, p.y - 60, 'DAZZLED!', '#d8b4ff', 18); }
            }
        }
        const hitWall = this.physics(dt, game);
        if (hitWall && this.state === 'move') this.orbit *= -1;
    }
    takeHit(dmg, angle, knock, game) {
        if (this.broken) return;
        this.hp = Math.max(this.floor, this.hp - dmg);
        this.flash = 0.12;
        this.kx += Math.cos(angle) * knock * this.knockResist; this.ky += Math.sin(angle) * knock * this.knockResist;
        if (Math.random() < 0.25) FloatText.add(this.x, this.y - 54, pick(['...{name}... help...', 'Get... OUT of my head!', 'I don\'t... want to...', '*GRRR*']).replace('{name}', game.progress.name || 'kid'), '#d8b4ff', 13);
        if (this.hp <= this.floor) { this.broken = true; this.state = 'broken'; game.area.danaBroken(game); }
    }
    die() { /* Dana never goes poof. She's our FRIEND. */ }
    drawGround(ctx, time) {
        if (this.state !== 'flare') return;
        const k = 1 - this.timer / 1.2;
        ctx.strokeStyle = `rgba(255,60,40,${0.4 + Math.sin(time * 25) * 0.3})`; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(this.x, this.y, 190, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = `rgba(180,140,255,${0.12 + k * 0.2})`;
        ctx.beginPath(); ctx.arc(this.x, this.y, 190 * k, 0, Math.PI * 2); ctx.fill();
    }
    draw(ctx, time) {
        const f = this.facing;
        if (this.freed) {        // the spell is broken: just Dana, sitting down, catching her breath
            drawPerson(ctx, this.x, this.y, SPEAKERS.dana.look, { facing: Math.PI / 2, lift: 6 });
            return;
        }
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, this.x, this.y - 10, 34, `rgba(142,68,255,${0.25 + Math.sin(time * 6) * 0.08})`);
        ctx.globalCompositeOperation = 'source-over';
        if (this.broken) {
            drawPerson(ctx, this.x, this.y, SPEAKERS.danaShade.look, { facing: Math.PI / 2, glowEyes: true, lift: 6 });
            for (let i = 0; i < 3; i++) { const q = time * 3 + i * 2.1; circle(ctx, this.x + Math.cos(q) * 22, this.y - 30 + Math.sin(q) * 8, 4, '#b48cff'); }
            return;
        }
        drawPerson(ctx, this.x, this.y, SPEAKERS.danaShade.look, { facing: f, moving: this.state !== 'flare', walkT: this.walkT, glowEyes: true });
        ctx.save(); ctx.translate(this.x + Math.cos(f) * 10, this.y - 4 + Math.sin(f) * 7); ctx.rotate(f);
        ctx.fillStyle = '#2b2b33'; ctx.fillRect(2, -2.5, 13, 5); ctx.fillRect(2, 0, 4, 7);
        ctx.restore();
        this.drawFlash(ctx, 14, 22);
    }
}

// the snacks Steve drops (they go EVERYWHERE)
const SNACKS = [
    (ctx, x, y) => { circle(ctx, x, y, 7, '#c98a3c'); circle(ctx, x - 2, y - 2, 1.5, '#5a3a1a'); circle(ctx, x + 2, y + 1, 1.5, '#5a3a1a'); },         // cookie
    (ctx, x, y) => { circle(ctx, x, y, 7, '#ff4d3a'); ctx.fillStyle = '#5a3a1a'; ctx.fillRect(x - 1, y - 10, 2, 4); },                                 // apple
    (ctx, x, y) => { circle(ctx, x, y, 8, '#ff9fb5'); circle(ctx, x, y, 3, '#2a1f18'); },                                                            // donut
    (ctx, x, y) => { rrect(ctx, x - 6, y - 8, 12, 16, 3, 'rgba(200,240,255,0.7)'); circle(ctx, x, y + 2, 3, '#2b1d12'); },                            // a jar of bugs
    (ctx, x, y) => { ellipse(ctx, x, y, 10, 6, '#ffe066'); },                                                                                       // cheese
];

const LOW_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'cave',
    get music() { return game.snackScene ? null : 'wander'; },

    spot(game, key) {
        const s = game.lowSpots;
        if (key === 'bunker' && s.up) return { x: s.up.x + TILE * 1.5, y: s.up.y };
        if (key === 'harbor' && s.down) return { x: s.down.x - TILE * 1.5, y: s.down.y };
        if (key === 'fight' && s.arenaIn) return { ...s.arenaIn };
        if (key === 'grin' && s.grin) return { x: s.grin.x, y: s.grin.y - TILE * 1.5 };
        return null;
    },

    setup(game) {
        const L = game.level = new Level(LOW_1, LOW_THEME);
        const s = game.lowSpots = {};
        game.danaBoss = null; game.snackScene = null; game.gloomWatch = null;
        const ups = findTiles(L, 'X'), downs = findTiles(L, 'U'), gaps = findTiles(L, 'z');
        s.up = tilesCenter(ups); s.down = tilesCenter(downs); s.grin = tilesCenter(findTiles(L, 'O'));
        const westGap = gaps.filter((g) => g.tx < 45);
        s.arenaIn = { x: (westGap[0].tx + 2.5) * TILE, y: tilesCenter(westGap).y };
        for (const m of L.monsterSpawns) {
            const who = LOW_PEOPLE[m.kind];
            if (who) { game.npcs.push(new NPC(m.x, m.y, who)); continue; }
            if (m.kind === '!') { s.trigger = { x: m.x, y: m.y }; continue; }
            if (m.kind === '@') { s.gloom = { x: m.x, y: m.y }; continue; }
            if (m.kind === 'm') { game.pickups.push(makePickup('mushroom', m.x, m.y, true)); continue; }
            let e = null;
            if (m.kind === 'g') e = new Glooblet(m.x, m.y);
            if (m.kind === 'y') e = new Zipwing(m.x, m.y);
            if (m.kind === 's') e = new SlimeSpitter(m.x, m.y);
            if (m.kind === 'v') e = new Blork(m.x, m.y);      // BLORKS (Raf's)
            if (e) { e.home = { x: m.x, y: m.y }; e.countsForGate = false; game.enemies.push(e); }
        }
        game.pickups.push(...L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true)));
        const start = this.spot(game, game.entry || 'bunker');
        if (start) L.playerStart = start;
        game.campCheckpoint = this.spot(game, game.entry === 'harbor' ? 'harbor' : 'bunker');
    },

    onEnter(game) {
        const pr = game.progress;
        // Steve went to get snacks... (until after the Crossing)
        const stevesOut = () => { if (!pr.seen.danaSaved) game.allies = game.allies.filter((a) => a.id !== 'lizard'); };
        if (!pr.seen.lowArrive) {
            pr.seen.lowArrive = true; game.save();
            Dialog.start(STORY.lowArrive, () => {
                const st = game.allies.find((a) => a.id === 'lizard');
                if (st) { poof(st.x, st.y, 0.6); FloatText.add(st.x, st.y - 50, 'BE RIGHT BACK! SNACKS!', '#b6ff9e', 16); }
                stevesOut();
                game.showBanner('THE LOW ROAD', 'Head EAST toward Harbor Town', 3);
            });
        } else { stevesOut(); game.showBanner('THE LOW ROAD', pr.seen.danaSaved ? 'Harbor Town is up the ladder to the EAST' : 'Head EAST toward Harbor Town', 2.5); }
    },

    retry(game) {
        const pr = game.progress, old = game.player;
        if (game.danaBoss && !pr.seen.danaSaved) {
            game.makeHero(this.spot(game, 'fight'));
            for (const a of game.allies) a.teleportTo(game.player);
            const D = game.danaBoss; D.hp = D.maxHp; D.x = game.lowSpots.trigger.x; D.y = game.lowSpots.trigger.y; D.state = 'move'; D.flareCD = 6;
            game.shots = []; Particles.list = []; FloatText.list = [];
            game.snapCamera(); game.state = 'play';
            game.showBanner('TRY AGAIN!', 'Dana\'s still in there somewhere...', 2.5);
            return true;
        }
        game.makeHero(game.campCheckpoint);
        game.player.special = old.special;
        for (const a of game.allies) a.teleportTo(game.player);
        for (const e of game.enemies) if (e.home && !e.dead) { e.x = e.home.x; e.y = e.home.y; e.aggro = false; e.goingHome = false; }
        game.shots = []; Particles.list = []; FloatText.list = [];
        game.snapCamera(); game.state = 'play';
        game.showBanner('BACK ON YOUR FEET!', '', 2);
        return true;
    },

    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, s = game.lowSpots;
        if (game.snackScene) { this.updateSnacks(game, dt); return; }
        if (game.cinematic) return;
        leashMonsters(game, dt);
        // THE CROSSING
        if (!pr.seen.danaSaved && !game.danaBoss && pr.party.includes('dana') && dist(p, s.trigger) < 260) { this.startCrossing(game); return; }
        if (L.tileAt(p.x - 16, p.y) === 'X') { game.save(); game.enterArea('clockville', 'bunker'); return; }
        if (L.tileAt(p.x + 16, p.y) === 'U') { game.save(); game.enterArea('harbor', 'ladder'); return; }
        if (L.tileAt(p.x, p.y + 16) === 'O' && !game.danaBoss) { game.save(); Sound.play('gate'); game.enterArea('grincave'); return; }
        if (s.grin && dist(p, s.grin) < 200 && !game.danaBoss) { game.grinGiggleT = (game.grinGiggleT || 0) - dt; if (game.grinGiggleT <= 0) { game.grinGiggleT = 6; FloatText.add(s.grin.x, s.grin.y - 50, pr.weapons.includes('axe') ? '*zzz... hyuk...*' : pick(['*hyuk hyuk hyuk...*', '*a goofy giggle echoes out*', '*CHOPPITY... chop?*']), '#9fc0ff', 13); } }
        if (Input.hit('t') && !game.danaBoss) {
            game.fastTravel();
            return;
        }
        game.prompt = null;
        for (const n of game.npcs) {
            if (!n.who || dist(n, p) > 64) continue;
            game.prompt = { x: n.x, y: n.y - 52, text: 'ENTER = talk' };
            if (Input.hit('enter')) Dialog.start(STORY[n.who + (pr.seen.danaSaved && STORY[n.who + 'After'] ? 'After' : 'Talk')]);
            return;
        }
    },

    // ---- GLOOM AT THE CROSSING ----
    startCrossing(game) {
        const s = game.lowSpots, L = game.level;
        game.cinematic = true;
        game.gloomWatch = new GloomWatcher(s.gloom.x, s.gloom.y);
        game.npcs.push(game.gloomWatch);
        Sound.play('moan');
        Dialog.start(STORY.lowGloom, () => {
            // Gloom reaches into Dana's head...
            const dana = game.allies.find((a) => a.id === 'dana');
            const x = dana ? dana.x : s.trigger.x, y = dana ? dana.y : s.trigger.y;
            game.allies = game.allies.filter((a) => a.id !== 'dana');
            game.danaBoss = new DanaBoss(x, y);
            game.enemies.push(game.danaBoss);
            poof(x, y, 1.2, ['#8e44ff', '#2b1d40', '#b48cff']);
            for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) if (L.tiles[ty][tx] === 'z') L.tiles[ty][tx] = 'Z';
            for (const e of game.enemies) if (e.home && dist(e, game.player) < 900) e.dead = true;     // everything else hides
            game.bossFight = true;
            game.cinematic = false;
            game.showBanner('OFFICER DANA', '...under Gloom\'s control. She doesn\'t want to fight you!', 3.5);
        });
    },

    // Dana's worn down... and here comes Steve.
    danaBroken(game) {
        const D = game.danaBoss, A = game.lowSpots;
        game.cinematic = true;
        game.shots = [];
        game.snackScene = { t: 0, step: 'walk', x: A.arenaIn.x - 40, y: D.y, items: [], pie: null };
        Sound.play('squeak');
        FloatText.add(A.arenaIn.x, D.y - 70, 'HEY GUYS! I GOT SNAAACKS!', '#b6ff9e', 18);
    },
    updateSnacks(game, dt) {
        const S = game.snackScene, D = game.danaBoss;
        S.t += dt;
        for (const it of S.items) { it.x += it.vx * dt; it.vy += 500 * dt; it.y += it.vy * dt; if (it.y > it.floor) { it.y = it.floor; it.vx *= 0.6; it.vy = -it.vy * 0.3; } }
        if (S.step === 'walk') {
            const a = angleTo(S, D);
            S.x += Math.cos(a) * 170 * dt; S.y += Math.sin(a) * 170 * dt;
            if (dist(S, D) < 110) {
                // TRIP!
                S.step = 'trip'; S.t = 0;
                Sound.play('crash');
                FloatText.add(S.x, S.y - 60, 'WHOA WHOA WHOAAAA', '#b6ff9e', 18);
                for (let i = 0; i < 14; i++) S.items.push({ x: S.x, y: S.y - 30, vx: rand(-260, 260), vy: rand(-420, -200), floor: S.y + rand(-30, 40), k: i % SNACKS.length });
                S.pie = { x: S.x, y: S.y - 40, vy: -520 };
            }
        } else if (S.step === 'trip') {
            S.pie.vy += 900 * dt; S.pie.y += S.pie.vy * dt;
            if (S.pie.y >= S.y - 26 && S.pie.vy > 0) {
                S.step = 'splat'; S.t = 0;
                Sound.play('poof');
                FloatText.add(S.x, S.y - 70, 'SPLAT!', '#ffe066', 24);
            }
        } else if (S.step === 'splat' && S.t > 1.2) {
            S.step = 'talk';
            Dialog.start(STORY.snackDrop, () => {
                // the LAUGH breaks the spell
                Sound.play('freed');
                poof(D.x, D.y, 2.2, ['#8e44ff', '#2b1d40', '#b48cff', '#ffffff']);
                game.shake = 10;
                if (game.gloomWatch) { game.gloomWatch.leaving = true; FloatText.add(game.gloomWatch.x, game.gloomWatch.y - 70, 'NO! NOOO!', '#d8b4ff', 22); }
                D.freed = true;                   // it's really Dana again
                S.step = 'free'; S.t = 0;
            });
        } else if (S.step === 'free' && S.t > 1.4) {
            S.step = 'confess';
            Dialog.start(STORY.danaConfess, () => this.danaBack(game));
        }
    },
    danaBack(game) {
        const pr = game.progress, D = game.danaBoss, S = game.snackScene, L = game.level;
        game.enemies = game.enemies.filter((e) => e !== D);
        game.danaBoss = null; game.snackScene = null; game.bossFight = false;
        for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) if (L.tiles[ty][tx] === 'Z') L.tiles[ty][tx] = 'z';
        pr.seen.danaSaved = true;
        game.save();
        // everybody back together
        game.allies = pr.party.map((id, i) => {
            const a = game.allies.find((x) => x.id === id) || makeAlly(id, id === 'dana' ? D.x : S.x, id === 'dana' ? D.y : S.y, i);
            a.slot = i; return a;
        });
        reviveParty(game);
        game.cinematic = false;
        game.showBanner('THE TEAM IS BACK TOGETHER', 'Harbor Town is up the ladder to the EAST', 3.5);
    },

    drawGround(ctx, game) { for (const e of game.enemies) if (e instanceof Blork) e.drawGround(ctx, game.time); if (game.danaBoss) game.danaBoss.drawGround(ctx, game.time); },
    drawAbove(ctx, game) {
        const S = game.snackScene;
        if (!S) return;
        const t = game.time;
        for (const it of S.items) SNACKS[it.k](ctx, it.x, it.y);
        if (S.step === 'walk') {
            drawLizard(ctx, S.x, S.y, { facing: 0, moving: true, walkT: t }, t);
            for (let i = 0; i < 5; i++) SNACKS[i % SNACKS.length](ctx, S.x + 4, S.y - 40 - i * 12);     // a TOWER of snacks
            rrect(ctx, S.x - 12, S.y - 106, 32, 14, 6, '#c98a3c');                                       // the pie on top
        } else {
            drawLizard(ctx, S.x, S.y, { facing: Math.PI / 2, lying: S.step === 'trip' }, t);
            if (S.step === 'trip') rrect(ctx, S.pie.x - 16, S.pie.y - 6, 32, 14, 6, '#c98a3c');
            else { rrect(ctx, S.x - 15, S.y - 40, 30, 22, 8, '#c98a3c'); ctx.fillStyle = '#ffe9a8'; ctx.fillRect(S.x - 11, S.y - 32, 22, 4); }   // pie... on his FACE
        }
    },
    cameraTarget(game) {
        if (!game.snackScene || !game.danaBoss) return null;
        const S = game.snackScene, D = game.danaBoss, L = game.level;
        return { x: clamp((S.x + D.x) / 2 - VIEW_W / 2, 0, L.w * TILE - VIEW_W), y: clamp(D.y - VIEW_H / 2, 0, L.h * TILE - VIEW_H) };
    },
    goal(game) {
        const pr = game.progress;
        if (game.danaBoss && game.danaBoss.freed) return 'Dana is back!';
        if (game.danaBoss) return 'Wear Dana down... she\'s still in there!';
        if (!pr.seen.danaSaved) return 'Head EAST toward Harbor Town';
        if (pr.seen.hushMap && !pr.done.hush) return 'HUSH CITY: check the map from Barnacle (press N)';
        return 'Climb the ladder EAST up to Harbor Town!';
    },
    drawHud(ctx, game) {
        const D = game.danaBoss;
        if (D && D.freed) return;
        if (D) {
            const bw = 420, bx = (VIEW_W - bw) / 2, by = VIEW_H - 44;
            outlinedText(ctx, 'OFFICER DANA (under Gloom\'s control)', VIEW_W / 2, by - 12, 16, '#d8b4ff');
            rrect(ctx, bx, by, bw, 18, 6, 'rgba(0,0,0,0.7)');
            rrect(ctx, bx + 2, by + 2, Math.max(0, (bw - 4) * (D.hp - D.floor) / (D.maxHp - D.floor)), 14, 5, '#8e44ff');
            return;
        }
        if (!game.cinematic && game.progress.seen.danaSaved && game.lowSpots.down) drawPointer(ctx, game, game.lowSpots.down, 'Harbor Town', '#ffe066');
    },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// HARBOR TOWN
const HARBOR_THEME = {
    tileChars: '#.,wBLmcSdEWRQfvnJ',
    solid: '#wBLmcWR',
    floor: '.',
    groundChars: '.,',
    prepare(L) { L.region = L.tiles.map((r) => r.map(() => 0)); },

    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#' || t === 'W' || t === 'R' || t === 'E') {
            this.drawBuilding(ctx, L, tx, ty, px, py, time, v);
            if (t === 'W' || t === 'R') WIDE_THEME.drawPoster(ctx, px, py, t === 'R', v);
            if (t === 'E') this.drawWarehouseDoor(ctx, px, py, time);
            return;
        }
        if (t === 'w' || t === 'B') { this.drawSea(ctx, L, tx, ty, px, py, time, v); if (t === 'B' && L.tile(tx - 1, ty) !== 'B' && L.tile(tx, ty - 1) !== 'B') this.drawBoat(ctx, px, py, time, v); return; }
        if (t === 'L') { if (L.tile(tx - 1, ty) !== 'L' && L.tile(tx, ty - 1) !== 'L') { this.drawGround(ctx, ',', px, py, v); this.drawGround(ctx, ',', px + TILE, py, v); this.drawGround(ctx, ',', px, py + TILE, v); this.drawGround(ctx, ',', px + TILE, py + TILE, v); this.drawLighthouse(ctx, px, py, time); } return; }
        this.drawGround(ctx, t === ',' || t === 'm' || t === 'S' || t === 'd' || t === 'n' ? ',' : '.', px, py, v);
        if ('#WRE'.includes(L.tile(tx, ty - 1))) { ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(px, py, TILE, 10); }
        if (t === ',' && L.tile(tx, ty + 1) === 'w') { ctx.fillStyle = '#4a3020'; ctx.fillRect(px, py + TILE - 6, TILE, 6); }
        if (t === 'f') CITY_THEME.drawRubble(ctx, px, py, time, v);
        if (t === 'v') CITY_THEME.drawVent(ctx, px, py);
        if (t === 'c') this.drawCrate(ctx, px, py, v);
        if (t === 'm') this.drawFishStall(ctx, px, py, v);
        if (t === 'S') this.drawBarnacleShop(ctx, px, py, time);
        if (t === 'd') this.drawRowboat(ctx, px, py, time);
        if (t === 'n') {      // the dive spot: a little ladder down into the water, and a dive flag
            ctx.fillStyle = '#9a8a70'; ctx.fillRect(px + 14, py + 20, 4, 28); ctx.fillRect(px + 30, py + 20, 4, 28);
            for (let i = 0; i < 3; i++) ctx.fillRect(px + 14, py + 26 + i * 8, 20, 3);
            ctx.fillStyle = '#5a3a22'; ctx.fillRect(px + 40, py - 20, 3, 40);
            ctx.fillStyle = '#c0392b'; ctx.fillRect(px + 43, py - 20, 20, 14); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px + 43, py - 20); ctx.lineTo(px + 63, py - 6); ctx.stroke();
            outlinedText(ctx, 'DIVE', px + 24, py + 6 + Math.sin(time * 4) * 2, 10, '#9be7ff');
        }
        if (t === 'J' && L.tile(tx, ty - 1) !== 'J') { const b = Math.sin(time * 4) * 4; ctx.fillStyle = 'rgba(255,224,102,0.85)'; ctx.beginPath(); ctx.moveTo(px + 14 + b, py + 34); ctx.lineTo(px + 14 + b, py + 58); ctx.lineTo(px + 30 + b, py + 46); ctx.fill(); outlinedText(ctx, 'THE COAST ROAD', px - 6, py + 16, 12, '#ffe066', 'right'); }
        if (t === 'Q') {
            // the stairs down to the old bunker tunnels: a stone stairwell going into the ground
            ctx.fillStyle = '#2a2420'; ctx.fillRect(px, py, TILE, TILE);
            for (let i = 0; i < 4; i++) { ctx.fillStyle = shadeColor('#6a5a4a', -i * 14); ctx.fillRect(px + 4 + i * 10, py + 2, 10, TILE - 4); }
            ctx.fillStyle = '#4a3a2a'; ctx.fillRect(px, py, TILE, 4);
            if (L.tile(tx, ty + 1) !== 'Q') { ctx.fillStyle = '#4a3a2a'; ctx.fillRect(px, py + TILE - 4, TILE, 4); }
            if (L.tile(tx, ty + 1) === 'Q' && L.tile(tx, ty - 1) === 'Q') { const b = Math.sin(time * 4) * 4; ctx.fillStyle = 'rgba(255,224,102,0.85)'; ctx.beginPath(); ctx.moveTo(px + 40 + b, py + 12); ctx.lineTo(px + 40 + b, py + 36); ctx.lineTo(px + 24 + b, py + 24); ctx.fill(); }
        }
    },
    drawGround(ctx, kind, px, py, v) {
        if (kind === ',') {
            ctx.fillStyle = ['#8a6a48', '#84653f', '#8f6e4c'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = 'rgba(0,0,0,0.2)'; for (let i = 0; i < 4; i++) ctx.fillRect(px, py + i * 12, TILE, 2);
            if (v % 5 === 0) circle(ctx, px + (v % 36) + 6, py + 6 + ((v >> 3) % 30), 1.5, '#3a2a1a');
            return;
        }
        ctx.fillStyle = ['#6a6866', '#666462', '#6e6c6a'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(0,0,0,0.15)';
        for (let i = 0; i < 3; i++) { ctx.fillRect(px, py + i * 16, TILE, 2); ctx.fillRect(px + ((i % 2) ? 8 : 24), py + i * 16, 2, 16); }
    },
    drawSea(ctx, L, tx, ty, px, py, time, v) {
        ctx.fillStyle = '#1d4a5a'; ctx.fillRect(px, py, TILE, TILE);
        for (let i = 0; i < 2; i++) {
            const x = px + ((time * 18 + i * 24 + ty * 13) % TILE);
            ctx.fillStyle = 'rgba(200,240,255,0.2)'; ctx.fillRect(x, py + 12 + i * 20 + Math.sin(time * 2 + tx) * 3, 12, 2);
        }
        if (v % 9 === 0) { const s = (time * 0.3 + v * 0.01) % 1; circle(ctx, px + 24, py + 24 - s * 30, 6 + s * 8, `rgba(255,220,200,${0.12 * (1 - s)})`); }    // the sea STEAMS (the sky's that hot)
        if (L.tile(tx, ty - 1) === ',' || L.tile(tx, ty - 1) === '.') { ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(px, py, TILE, 3); }
    },
    drawBuilding(ctx, L, tx, ty, px, py, time, v) {
        const below = L.tile(tx, ty + 1);
        if ('#WRE'.includes(below)) {
            ctx.fillStyle = (Math.floor(tx / 3) + Math.floor(ty / 4)) % 2 ? '#5a6a7a' : '#506070'; ctx.fillRect(px, py, TILE, TILE);   // metal roofs
            ctx.fillStyle = 'rgba(0,0,0,0.15)'; for (let i = 0; i < 4; i++) ctx.fillRect(px + i * 12, py, 2, TILE);
            if (v % 31 === 0) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, px + 24, py + 24, 16, `rgba(255,110,30,${0.18 + Math.sin(time * 5 + v) * 0.06})`); ctx.globalCompositeOperation = 'source-over'; }
            return;
        }
        ctx.fillStyle = '#5a6a7a'; ctx.fillRect(px, py, TILE, 10);
        ctx.fillStyle = v % 2 ? '#8a4a3a' : '#7a4434'; ctx.fillRect(px, py + 10, TILE, TILE - 10);           // brick
        ctx.fillStyle = 'rgba(0,0,0,0.18)'; for (let i = 0; i < 4; i++) ctx.fillRect(px, py + 14 + i * 9, TILE, 2);
        if (v % 3 === 0) { rrect(ctx, px + 14, py + 18, 20, 16, 2, '#2b3a4a'); ctx.fillStyle = 'rgba(255,200,110,0.3)'; ctx.fillRect(px + 16, py + 20, 16, 12); }
        if (v % 7 === 1) { ctx.strokeStyle = '#c9b88a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px + 24, py + 30, 7, 0, 7); ctx.stroke(); }   // a life ring
    },
    drawWarehouseDoor(ctx, px, py, time) {
        rrect(ctx, px - 20, py + 8, 88, 40, 3, '#3a4450');
        ctx.fillStyle = '#2b333c'; for (let i = 0; i < 6; i++) ctx.fillRect(px - 20, py + 12 + i * 6, 88, 2);
        rrect(ctx, px - 6, py - 20, 60, 26, 5, '#2b1d12');
        outlinedText(ctx, '9', px + 24, py - 7, 20, '#ffe066');
        outlinedText(ctx, 'LOCKED', px + 24, py + 28, 10, '#ff8fa3');
        // a faint purple glow leaking out from under the door...
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = `rgba(142,68,255,${0.25 + Math.sin(time * 3) * 0.1})`; ctx.fillRect(px - 20, py + 44, 88, 4);
        ctx.globalCompositeOperation = 'source-over';
    },
    drawBoat(ctx, px, py, time, v) {
        const bob = Math.sin(time * 1.5 + v) * 2;
        ellipse(ctx, px + 72, py + 56 + bob, 70, 16, 'rgba(0,0,0,0.25)');
        ctx.fillStyle = ['#8a3a2a', '#2f5a7a', '#5a7a3a'][v % 3];
        ctx.beginPath(); ctx.moveTo(px + 4, py + 30 + bob); ctx.lineTo(px + 140, py + 30 + bob); ctx.lineTo(px + 120, py + 62 + bob); ctx.lineTo(px + 22, py + 62 + bob); ctx.fill();
        ctx.fillStyle = '#e8e2d0'; ctx.fillRect(px + 4, py + 30 + bob, 136, 5);
        ctx.fillStyle = '#5a3a22'; ctx.fillRect(px + 70, py - 40 + bob, 4, 72);
        ctx.fillStyle = '#efe8d8'; ctx.beginPath(); ctx.moveTo(px + 74, py - 36 + bob); ctx.lineTo(px + 112, py + 20 + bob); ctx.lineTo(px + 74, py + 22 + bob); ctx.fill();
    },
    drawLighthouse(ctx, px, py, time) {
        ellipse(ctx, px + 48, py + 92, 34, 8, 'rgba(0,0,0,0.3)');
        ctx.fillStyle = '#efe8d8';
        ctx.beginPath(); ctx.moveTo(px + 24, py + 92); ctx.lineTo(px + 34, py - 100); ctx.lineTo(px + 62, py - 100); ctx.lineTo(px + 72, py + 92); ctx.fill();
        ctx.fillStyle = '#c0392b'; for (let i = 0; i < 3; i++) ctx.fillRect(px + 28 + i * 2, py - 60 + i * 60, 40 - i * 4, 20);
        rrect(ctx, px + 30, py - 124, 36, 26, 4, '#3a3a44');
        const a = time * 1.2;
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(255,240,180,0.18)';
        ctx.beginPath(); ctx.moveTo(px + 48, py - 112); ctx.lineTo(px + 48 + Math.cos(a - 0.2) * 300, py - 112 + Math.sin(a - 0.2) * 120); ctx.lineTo(px + 48 + Math.cos(a + 0.2) * 300, py - 112 + Math.sin(a + 0.2) * 120); ctx.fill();
        circle(ctx, px + 48, py - 112, 10, 'rgba(255,240,180,0.8)');
        ctx.globalCompositeOperation = 'source-over';
    },
    drawCrate(ctx, px, py, v) {
        rrect(ctx, px + 4, py + 4, 40, 40, 3, '#8a6a3a');
        ctx.strokeStyle = '#5a4022'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(px + 6, py + 6); ctx.lineTo(px + 42, py + 42); ctx.moveTo(px + 42, py + 6); ctx.lineTo(px + 6, py + 42); ctx.stroke();
    },
    drawFishStall(ctx, px, py, v) {
        rrect(ctx, px + 2, py + 16, 44, 28, 3, '#7a5236');
        for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#f2efe6' : '#2f80ed'; ctx.fillRect(px + i * 9.6, py, 9.6, 12); }
        for (let i = 0; i < 3; i++) { ellipse(ctx, px + 12 + i * 12, py + 26, 6, 3, '#9ab0c0'); ctx.fillStyle = '#9ab0c0'; ctx.beginPath(); ctx.moveTo(px + 17 + i * 12, py + 26); ctx.lineTo(px + 21 + i * 12, py + 22); ctx.lineTo(px + 21 + i * 12, py + 30); ctx.fill(); }
    },
    drawBarnacleShop(ctx, px, py, time) {
        // a shop made out of half an old ship!
        ctx.fillStyle = '#5a3a22';
        ctx.beginPath(); ctx.moveTo(px - 30, py - 30); ctx.lineTo(px + 78, py - 30); ctx.lineTo(px + 66, py + 6); ctx.lineTo(px - 18, py + 6); ctx.fill();
        rrect(ctx, px + 10, py - 10, 28, 56, 3, '#3a2414');
        ctx.fillStyle = `rgba(255,220,120,${0.6 + Math.sin(time * 3) * 0.15})`; ctx.fillRect(px + 15, py - 4, 18, 12);
        ctx.fillStyle = '#5a3a22'; ctx.fillRect(px + 22, py - 90, 4, 60);
        ctx.fillStyle = '#1b1b1b'; ctx.fillRect(px + 26, py - 88, 34, 22);                 // the flag: a big FISH (not a skull. Barnacle likes fish.)
        ellipse(ctx, px + 42, py - 77, 9, 5, '#ffffff'); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(px + 50, py - 77); ctx.lineTo(px + 57, py - 82); ctx.lineTo(px + 57, py - 72); ctx.fill();
        rrect(ctx, px - 26, py - 54, 100, 20, 5, '#ffd23f');
        outlinedText(ctx, 'FLINT\'S SHOP', px + 24, py - 44, 12, '#c0392b');
    },
    drawRowboat(ctx, px, py, time) {
        const bob = Math.sin(time * 2) * 2;
        ellipse(ctx, px + 24, py + 26 + bob, 26, 12, '#7a5236');
        ellipse(ctx, px + 24, py + 24 + bob, 20, 8, '#5a3a22');
        ctx.fillStyle = '#a07a4a'; ctx.fillRect(px + 4, py + 22 + bob, 40, 3);
        outlinedText(ctx, 'ROWBOAT', px + 24, py - 4 + bob, 10, '#9be7ff');
    },
};

// ---- THE SALTY BISCUIT: Cap'n Barnacle's houseboat (the night before the map, and the morning after) ----
function houseboatCabin(ctx, time, morning) {
    const W = VIEW_W, H = 450;
    ctx.fillStyle = morning ? '#5a3a20' : '#2e1e12'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = morning ? '#4a2e18' : '#22160c'; ctx.lineWidth = 3;
    for (let y = 30; y < 400; y += 34) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.fillStyle = morning ? '#3e2814' : '#1e140a'; ctx.fillRect(0, 0, W, 26);                      // ceiling beam
    ctx.fillStyle = morning ? '#4a3018' : '#22160c'; ctx.fillRect(0, 395, W, H - 395);                // floor
    for (let x = 0; x < W; x += 80) { ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(x, 395, 3, H - 395); }
    // the round porthole: the burning sky over the water
    const px = 480, py = 130, r = 58;
    ctx.save(); ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.clip();
    const g = ctx.createLinearGradient(0, py - r, 0, py + r);
    g.addColorStop(0, morning ? '#ffb070' : '#ff6a2a'); g.addColorStop(0.55, morning ? '#ff8a4a' : '#7a1e14'); g.addColorStop(0.56, morning ? '#2a5a7a' : '#0e1a2a'); g.addColorStop(1, morning ? '#1a3a5a' : '#060c16');
    ctx.fillStyle = g; ctx.fillRect(px - r, py - r, r * 2, r * 2);
    ctx.strokeStyle = morning ? 'rgba(255,220,180,0.6)' : 'rgba(255,140,80,0.4)'; ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) { const yy = py + 12 + i * 11, o = Math.sin(time * 1.5 + i) * 10; ctx.beginPath(); ctx.moveTo(px - 40 + o, yy); ctx.lineTo(px - 10 + o, yy); ctx.moveTo(px + 8 - o, yy + 4); ctx.lineTo(px + 34 - o, yy + 4); ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(px, py, r + 4, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; circle(ctx, px + Math.cos(a) * (r + 4), py + Math.sin(a) * (r + 4), 3, '#8a6a2a'); }
    // bunk beds on the left, another bunk on the right
    for (const bx of [40, 760]) {
        ctx.fillStyle = '#5a3a1e'; ctx.fillRect(bx, 150, 14, 250); ctx.fillRect(bx + 146, 150, 14, 250);
        for (const by of [205, 355]) { ctx.fillStyle = '#6a4626'; ctx.fillRect(bx, by, 160, 16); rrect(ctx, bx + 14, by - 14, 132, 16, 6, morning ? '#d8d0c0' : '#8a8478'); }
    }
}
function houseboatLantern(ctx, time, morning) {
    const a = Math.sin(time * 1.3) * 0.18, lx = 300, ly = 26;
    const ex = lx + Math.sin(a) * 70, ey = ly + Math.cos(a) * 70;
    ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(ex, ey); ctx.stroke();
    if (!morning) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, ex, ey + 14, 120, 'rgba(255,190,90,0.10)'); circle(ctx, ex, ey + 14, 50, 'rgba(255,200,110,0.18)'); ctx.globalCompositeOperation = 'source-over'; }
    rrect(ctx, ex - 12, ey, 24, 30, 5, '#2b2b2b'); rrect(ctx, ex - 8, ey + 4, 16, 22, 4, morning ? '#c9b890' : '#ffd27a');
}
function houseboatFade(ctx, f) {
    const t0 = f.t0 === undefined ? (f.t0 = game.time) : f.t0, k = game.time - t0;
    if (k < 1.6) { ctx.fillStyle = `rgba(0,0,0,${k < 0.5 ? 1 : 1 - (k - 0.5) / 1.1})`; ctx.fillRect(0, 0, VIEW_W, 450); }
}
// ---- back on the pier, soaking wet: Barnacle hears about her boat (purple nose!) and Sparky melts her ----
function drawDockReturn(ctx, time) {
    const W = VIEW_W, H = 450, pr = game.progress;
    const line = Dialog.lines[Dialog.i] ? Dialog.lines[Dialog.i].text : '';
    const mad = /NOODLE\.\.\. ate|redder|GRANDMOTHER/.test(line), sad = /ears go flat|tiniest whimper/.test(line), soft = /purple\.\.\. to pink|soggy pup|came back/.test(line);
    // the pier at night, the burning sky over the water
    const sky = ctx.createLinearGradient(0, 0, 0, 250); sky.addColorStop(0, '#2a0e0a'); sky.addColorStop(1, '#a8441c');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 250);
    ctx.fillStyle = '#1b2a34'; ctx.fillRect(0, 230, W, 40);
    for (let i = 0; i < 8; i++) ellipse(ctx, (i * 140 + time * 20) % (W + 100) - 50, 250, 50, 3, 'rgba(255,170,90,0.25)');
    ctx.fillStyle = '#5a3a22'; ctx.fillRect(0, 262, W, H - 262);                                // the pier planks
    ctx.fillStyle = '#4a2e18'; for (let x = 0; x < W; x += 60) ctx.fillRect(x, 262, 3, H - 262);
    // everybody, dripping
    const who = ['hero', ...['dana', 'jupiter'].filter((w) => pr.party.includes(w))];
    who.forEach((w, n) => { const x = 110 + n * 110; cutPerson(ctx, w, x, 400, 2.1); for (let k = 0; k < 3; k++) { const q = (time * 1.2 + k / 3 + n * 0.3) % 1; circle(ctx, x - 20 + k * 20, 330 + q * 70, 3, `rgba(170,220,255,${1 - q})`); } });
    if (pr.party.includes('lizard')) cutLizard(ctx, 110 + who.length * 110, 396, 2.0, time);
    const dogX = soft ? 600 : 180, dogY = 412;
    cutDog(ctx, dogX, dogY, 1.8, time, { facing: soft ? 0 : 0 });
    for (let k = 0; k < 2; k++) { const q = (time + k / 2) % 1; circle(ctx, dogX + k * 16, dogY - 20 + q * 30, 3, `rgba(170,220,255,${1 - q})`); }
    // Cap'n Barnacle, lantern in hand
    const bx = 690;
    cutPerson(ctx, 'barnacle', bx, 404, 2.5, Math.PI);
    ctx.globalCompositeOperation = 'lighter'; circle(ctx, bx - 50, 330, 50, 'rgba(255,200,110,0.15)'); ctx.globalCompositeOperation = 'source-over';
    rrect(ctx, bx - 60, 318, 20, 26, 4, '#ffd27a');
    if (mad) for (let k = 0; k < 4; k++) { const q = (time * 1.5 + k / 4) % 1; ctx.globalAlpha = 1 - q; circle(ctx, bx - 20 + k * 14, 270 - q * 60, 8 + q * 10, '#e8e8e8'); ctx.globalAlpha = 1; }   // steam!
    // the close-up
    if (mad || soft) barnacleFace(ctx, 830, 120, time, mad, /redder|GRANDMOTHER/.test(line));
    if (sad) sadSparkyFace(ctx, 830, 120, time);
    houseboatFade(ctx, drawDockReturn);
}
// a big close-up of Barnacle's face. mad = red face; purple = the NOSE goes purple
function barnacleFace(ctx, x, y, time, mad, purple) {
    const shake = mad && purple ? Math.sin(time * 40) * 3 : 0;
    ctx.save(); ctx.translate(x + shake, y);
    circle(ctx, 0, 0, 98, 'rgba(0,0,0,0.5)'); circle(ctx, 0, 0, 92, '#f2e6d0');
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 92, 0, Math.PI * 2); ctx.clip();
    // her long red hair, flowing down past her shoulders in big waves
    ctx.fillStyle = '#c0392b';
    ctx.beginPath(); ctx.moveTo(-60, -20);
    ctx.bezierCurveTo(-100, 40, -60, 70, -90, 110); ctx.lineTo(90, 110); ctx.bezierCurveTo(60, 70, 100, 40, 60, -20);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#a82e22'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 66, 60, 14, 34, sd * 0.2, 0, Math.PI * 2); ctx.fill(); }   // curls
    ctx.fillStyle = '#2b2b4a'; ctx.fillRect(-40, 72, 80, 30);                                                         // her coat collar
    circle(ctx, 0, 14, 50, mad ? '#e8805a' : '#d9a066');                                                            // face (red when mad)
    // side-swept bangs
    ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.moveTo(-50, -10); ctx.quadraticCurveTo(-10, -30, 40, -14); ctx.quadraticCurveTo(10, -2, -44, 14); ctx.closePath(); ctx.fill();
    if (!mad) { circle(ctx, -28, 30, 10, 'rgba(255,120,120,0.4)'); circle(ctx, 28, 30, 10, 'rgba(255,120,120,0.4)'); }   // rosy cheeks
    // gold hoop earrings
    ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 3; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 50, 30, 7, 0, Math.PI * 2); ctx.stroke(); }
    // eyes with eyelashes
    for (const sd of [-1, 1]) {
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(sd * 18, 6, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
        circle(ctx, sd * 18, 6, 4.5, '#2a5a3a'); circle(ctx, sd * 18, 6, 2, '#1b1b2f');
        ctx.strokeStyle = '#1b1b2f'; ctx.lineWidth = 2.5; ctx.beginPath();
        for (let i = 0; i < 3; i++) { const lx = sd * (12 + i * 6); ctx.moveTo(lx, 1); ctx.lineTo(lx + sd * 3, -5); }
        ctx.stroke();
    }
    // eyebrows (thin, arched; slanted DOWN when she's mad)
    ctx.strokeStyle = '#8a2a1a'; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath();
    if (mad) { ctx.moveTo(-30, -14); ctx.lineTo(-8, -6); ctx.moveTo(30, -14); ctx.lineTo(8, -6); }
    else { ctx.moveTo(-28, -8); ctx.quadraticCurveTo(-18, -15, -8, -9); ctx.moveTo(28, -8); ctx.quadraticCurveTo(18, -15, 8, -9); }
    ctx.stroke();
    // THE NOSE
    const nose = purple ? '#8e44ff' : mad ? '#d0603a' : '#ff9a9a';
    circle(ctx, 0, 22, purple ? 15 + Math.sin(time * 8) * 2 : 7, nose);
    if (purple) circle(ctx, -4, 17, 3, 'rgba(255,255,255,0.5)');
    // lips
    ctx.fillStyle = '#c0304a';
    if (mad) { ctx.beginPath(); ctx.ellipse(0, 44, 13, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#5a1020'; ctx.beginPath(); ctx.ellipse(0, 44, 8, 4, 0, 0, Math.PI * 2); ctx.fill(); }   // shouting
    else { ctx.beginPath(); ctx.moveTo(-14, 38); ctx.quadraticCurveTo(0, 52, 14, 38); ctx.quadraticCurveTo(0, 44, -14, 38); ctx.fill(); }   // a smile
    // her captain's hat with the anchor
    rrect(ctx, -60, -66, 120, 34, 10, '#1f2a4a'); rrect(ctx, -70, -36, 140, 12, 6, '#141c34');
    ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(0, -40); ctx.moveTo(-8, -54); ctx.lineTo(8, -54); ctx.arc(0, -46, 8, 0.3, Math.PI - 0.3); ctx.stroke();
    ctx.restore();
    // PURPLE SMOKE puffing out of her ears
    if (purple) for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) {
        const q = (time * 1.2 + i / 6) % 1;
        ctx.globalAlpha = 0.85 * (1 - q);
        circle(ctx, sd * (54 + q * 70) + Math.sin(time * 4 + i) * 6, 14 - q * 90, 8 + q * 18, i % 2 ? '#b07aff' : '#8e44ff');
    }
    ctx.globalAlpha = 1;
    ctx.restore();
}
// a big close-up of Sparky looking up, ears flat, eyes shiny
function sadSparkyFace(ctx, x, y, time) {
    ctx.save(); ctx.translate(x, y);
    circle(ctx, 0, 0, 98, 'rgba(0,0,0,0.5)'); circle(ctx, 0, 0, 92, '#2a3a4a');
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 92, 0, Math.PI * 2); ctx.clip();
    const wob = Math.sin(time * 6) * 2;
    ctx.fillStyle = '#8a3b14';                                                                                      // ears: flat and droopy
    ctx.beginPath(); ctx.ellipse(-52, 30, 16, 40, 0.25, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(52, 30, 16, 40, -0.25, 0, Math.PI * 2); ctx.fill();
    circle(ctx, 0, 14, 54, '#d2691e');
    ellipse(ctx, 0, 40, 28, 20, '#f0b080');                                                                         // muzzle
    circle(ctx, 0, 30, 8, '#2b1d12');                                                                               // nose
    for (const sd of [-1, 1]) {                                                                                     // big shiny eyes
        circle(ctx, sd * 20, 4 + wob * 0.3, 12, '#1b1b2f'); circle(ctx, sd * 16, 0 + wob * 0.3, 4, '#ffffff'); circle(ctx, sd * 23, 9, 2, '#ffffff');
        ellipse(ctx, sd * 20, 17, 9, 3, 'rgba(160,220,255,0.7)');                                                    // wobbly tears welling up
    }
    ctx.strokeStyle = '#5a2a0a'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-32, -14); ctx.lineTo(-10, -20); ctx.moveTo(32, -14); ctx.lineTo(10, -20); ctx.stroke();   // worried eyebrows
    ctx.beginPath(); ctx.arc(0, 56, 8, Math.PI + 0.4, -0.4); ctx.stroke();                                          // little frown
    rrect(ctx, -40, 64, 80, 10, 4, '#2f80ed'); circle(ctx, 0, 74, 5, '#ffd23f');                                     // his collar
    ctx.restore();
    ctx.restore();
}
function drawHouseboatNight(ctx, time) {
    houseboatCabin(ctx, time, false);
    const line = Dialog.lines[Dialog.i] ? Dialog.lines[Dialog.i].text : '';
    cutLizard(ctx, 120, 185, 2.4, time, Math.PI / 2);                 // Steve claimed the top bunk
    cutPerson(ctx, 'hero', 360, 392, 2.3);
    cutPerson(ctx, 'dana', 610, 392, 2.3, Math.PI);                   // Dana, on a crate, talking
    rrect(ctx, 580, 380, 60, 20, 4, '#6a4626');
    cutDog(ctx, 540, 400, 2.0, time, { facing: 0 });
    if (game.progress.party.includes('jupiter')) cutPerson(ctx, 'jupiter', 840, 342, 2.1, Math.PI);   // Jupiter, sitting on the right bunk
    houseboatLantern(ctx, time, false);
    ctx.fillStyle = 'rgba(10,6,20,0.25)'; ctx.fillRect(0, 0, VIEW_W, 450);
    // Dana's story: the getaway truck that drove into a rock wall
    if (/getaway truck|rock wall/i.test(line)) {
        const x = 590, y = 40, w = 330, h = 150;
        rrect(ctx, x - 6, y - 6, w + 12, h + 12, 10, '#d8d0c0');
        ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
        const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#ff8a4a'); g.addColorStop(1, '#5a2a1a'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
        ctx.fillStyle = '#4a3a2a'; ctx.fillRect(x, y + 110, w, 40);
        const k = (time * 0.5) % 1, tx = x + 20 + k * 260;
        if (tx < x + 260) { rrect(ctx, tx, y + 80, 56, 30, 4, '#2b2b33'); rrect(ctx, tx + 40, y + 70, 22, 40, 4, '#3a3a44'); circle(ctx, tx + 12, y + 112, 8, '#111'); circle(ctx, tx + 48, y + 112, 8, '#111'); }
        ctx.fillStyle = '#6a5a4a'; ctx.beginPath(); ctx.moveTo(x + 270, y + 150); ctx.lineTo(x + 280, y + 30); ctx.lineTo(x + 310, y + 10); ctx.lineTo(x + w, y + 20); ctx.lineTo(x + w, y + 150); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(x, y, w, h);
        ctx.restore();
        outlinedText(ctx, '(years ago, outside Burrowtown)', x + w / 2, y + h + 18, 12, '#d8d0c0');
    }
    houseboatFade(ctx, drawHouseboatNight);
}
function drawHouseboatMorning(ctx, time) {
    houseboatCabin(ctx, time, true);
    // somebody asleep in a bunk: head on the pillow, blanket pulled up, zzz
    const sleeper = (who, x, y, blanket) => {
        const look = who === 'hero' ? heroLook() : SPEAKERS[who].look;
        rrect(ctx, x - 26, y - 14, 40, 26, 8, '#f2efe6');                                     // pillow
        circle(ctx, x, y, 17, look.skin);
        ctx.fillStyle = look.hair; ctx.beginPath(); ctx.arc(x - 3, y, 18, Math.PI * 0.55, Math.PI * 1.45); ctx.fill();   // hair on the pillow side
        ctx.strokeStyle = '#2b1d12'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x + 6, y - 5, 4, 0, Math.PI); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 6, y + 6, 4, 0, Math.PI); ctx.stroke();   // closed eyes
        rrect(ctx, x + 14, y - 18, 104, 38, 10, blanket); ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(x + 14, y - 18, 10, 38);
        for (let i = 0; i < 3; i++) { const q = (time * 0.4 + i / 3) % 1; ctx.globalAlpha = 1 - q; outlinedText(ctx, 'z', x + 10 + q * 26, y - 30 - q * 40, 12 + q * 10, '#ffffff'); } ctx.globalAlpha = 1;
    };
    sleeper('hero', 74, 328, '#3a6a9a');                                                          // the hero, still asleep
    if (game.progress.party.includes('jupiter')) sleeper('jupiter', 794, 328, '#8a5ab0');
    ctx.save(); ctx.translate(300, 330); ctx.rotate(Math.PI); cutLizard(ctx, 0, 0, 2.2, time, Math.PI / 2); ctx.restore();   // Steve fell out of the top bunk
    cutPerson(ctx, 'dana', 470, 392, 2.3);                              // Dana's been up for hours
    cutDog(ctx, 560, 400, 2.0, time, { facing: Math.PI });
    cutPerson(ctx, 'barnacle', 690, 392, 2.4, Math.PI);                 // Barnacle in the doorway, frying pan and all
    ctx.fillStyle = '#2b2b2b'; ctx.beginPath(); ctx.ellipse(645, 362, 22, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(665, 359, 30, 6);
    ellipse(ctx, 640, 358, 10, 4, '#e8b878'); ellipse(ctx, 652, 360, 8, 3, '#e8b878');
    for (let i = 0; i < 3; i++) { const q = (time * 0.8 + i / 3) % 1; ctx.globalAlpha = 1 - q; circle(ctx, 640 + Math.sin(time * 3 + i) * 6, 347 - q * 50, 5 + q * 6, '#ffffff'); } ctx.globalAlpha = 1;
    houseboatLantern(ctx, time, true);
    ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,170,90,0.10)'; ctx.beginPath(); ctx.moveTo(430, 130); ctx.lineTo(530, 130); ctx.lineTo(620, 450); ctx.lineTo(340, 450); ctx.fill(); ctx.globalCompositeOperation = 'source-over';
    houseboatFade(ctx, drawHouseboatMorning);
}

const HARBOR_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'city',
    get music() { return 'harbor'; },

    spot(game, key) {
        const s = game.harborSpots;
        if (key === 'ladder' && s.ladder) return { x: s.ladder.x + TILE * 1.5, y: s.ladder.y };
        if (key === 'warehouse' && s.boat) return { x: s.boat.x, y: s.boat.y - TILE * 2 };
        if (key === 'dive' && s.dive) return { x: s.dive.x, y: s.dive.y - TILE * 1.2 };
        if (key === 'kayak' && s.boat) return { x: s.boat.x, y: s.boat.y - TILE * 1.5 };
        if (key === 'coast' && s.east) return { x: s.east.x - TILE * 1.5, y: s.east.y };
        return null;
    },

    setup(game) {
        const L = game.level = new Level(HARBOR_1, HARBOR_THEME);
        const pr = game.progress, s = game.harborSpots = {};
        game.hazards = new CityHazards(L); game.cutPic = null;
        game.posterSpots = [];
        const lad = [];
        for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) {
            const t = L.tiles[ty][tx], x = (tx + 0.5) * TILE, y = (ty + 0.5) * TILE;
            if (t === 'Q') lad.push({ tx, ty });
            if (t === 'S') s.shop = { x, y };
            if (t === 'd') s.boat = { x, y };
            if (t === 'n') s.dive = { x, y };
            if (t === 'J') (s.easts = s.easts || []).push({ tx, ty });
            if (t === 'E') s.door = { x, y };
            if (t === 'W') {
                const id = `harbor:${tx},${ty}`;
                if (pr.posters.includes(id)) L.tiles[ty][tx] = 'R';
                game.posterSpots.push({ x, y, tx, ty, id });
            }
        }
        s.ladder = tilesCenter(lad);
        if (s.easts) s.east = tilesCenter(s.easts);
        for (const m of L.monsterSpawns) {
            const who = HARBOR_PEOPLE[m.kind];
            if (who) {
                const n = new NPC(m.x, m.y, who); n.k = game.npcs.length;
                game.npcs.push(n);
                if (who === 'barnacle') {       // THE CLAW: on the dock, right next to Cap'n Barnacle
                    for (const [dx, dy] of [[2, 0], [-2, 0], [2, 1], [-2, 1], [3, 0], [-3, 0], [0, 2]]) {
                        const x = m.x + dx * TILE, y = m.y + dy * TILE;
                        if (!L.isSolid(Math.floor(x / TILE), Math.floor(y / TILE))) {
                            game.npcs.push(new ClawCabinet(x, y));
                            const x2 = x + (dx >= 0 ? 1 : -1) * TILE * 1.9;
                            if (!L.isSolid(Math.floor(x2 / TILE), Math.floor(y / TILE))) game.npcs.push(new ClawCabinet(x2, y, true));      // ...and its gold big brother: THE SURE THING
                            break;
                        }
                    }
                }
                continue;
            }
            let e = null;
            if (m.kind === 'r') e = new Robber(m.x, m.y);
            if (m.kind === 'C') e = new ScorchCrow(m.x, m.y);
            if (m.kind === 'a') e = new CinderRat(m.x, m.y);
            if (m.kind === 'x') e = new Shade(m.x, m.y);
            if (m.kind === 'G') { e = new JailGuard(m.x, m.y); e.isGoon = true; }
            if (e) { e.home = { x: m.x, y: m.y }; e.countsForGate = false; game.enemies.push(e); }
        }
        game.pickups = L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
        const start = this.spot(game, game.entry || 'ladder');
        if (start) L.playerStart = start;
        game.campCheckpoint = this.spot(game, 'ladder');
    },

    onEnter(game) {
        const pr = game.progress;
        if (game.entry === 'warehouse' && pr.done.warehouse && !pr.done.harbor) { this.aftermath(game); return; }
        if (game.entry === 'kayak' && !pr.seen.barnacleGreet) {
            pr.seen.barnacleGreet = true; game.save();
            const b = game.npcs.find((n) => n.who === 'barnacle');      // she's waiting right on the dock, lantern and all
            if (b) { b.x = game.player.x + 70; b.y = game.player.y - 10; }
            game.cinematic = true;
            // ...then a night on Barnacle's houseboat (Dana tells what she knows), and in the morning: the map
            Dialog.start(STORY.kayakArrive, () => {
                game.cutPic = drawHouseboatNight; drawHouseboatNight.t0 = undefined;
                Dialog.start(STORY.houseboatNight, () => {
                    game.cutPic = drawHouseboatMorning; drawHouseboatMorning.t0 = undefined;
                    Dialog.start(STORY.houseboatMorning, () => { game.cutPic = null; game.cinematic = false; this.barnacleMap(game); });
                });
            });
            return;
        }
        const banner = () => game.showBanner('HARBOR TOWN', pr.done.harbor ? 'The lie is still running...' : 'Find where the lies are coming from!', 3);
        if (!pr.seen.harborArrive) { pr.seen.harborArrive = true; game.save(); Dialog.start(STORY.harborArrive, banner); }
        else banner();
    },

    retry(game) {
        const old = game.player;
        game.makeHero(game.campCheckpoint);
        game.player.special = old.special;
        for (const a of game.allies) a.teleportTo(game.player);
        for (const e of game.enemies) if (e.home && !e.dead) { e.x = e.home.x; e.y = e.home.y; e.aggro = false; e.goingHome = false; }
        game.shots = []; Particles.list = []; FloatText.list = [];
        game.snapCamera(); game.state = 'play';
        game.showBanner('BACK ON YOUR FEET!', 'Smell that sea air!', 2.5);
        return true;
    },

    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, s = game.harborSpots;
        game.hazards.update(dt, game);
        if (game.cinematic) return;
        leashMonsters(game, dt);
        for (const e of game.enemies) {
            if (!e.isGoon || e.dizzy || !e.aggro || e.shouted) continue;
            e.shouted = true; FloatText.add(e.x, e.y - 50, pick(GOON_SHOUTS), '#ffb347', 16); Sound.play('whistle');
        }
        for (const e of game.enemies) if (e.isGoon && !e.aggro) e.shouted = false;
        if (L.tileAt(p.x - 16, p.y) === 'Q') { game.save(); game.enterArea('lowroad', 'harbor'); return; }
        if (L.tileAt(p.x + 16, p.y) === 'J') {
            if (pr.done.harbor && AREAS.coast) { game.save(); game.enterArea('coast', 'harbor'); return; }
            p.x -= 30;
            if (!game.roadMsgT || game.time > game.roadMsgT) { game.roadMsgT = game.time + 3; FloatText.add(p.x, p.y - 50, 'Not yet... first, find where the lies come from!', '#ffd0a8', 15); }
        }
        if (Input.hit('t')) {
            game.fastTravel();
            return;
        }
        this.handleTalk(game);
    },

    handleTalk(game) {
        const p = game.player, pr = game.progress, s = game.harborSpots;
        game.prompt = null;
        for (const n of game.npcs) {
            if (!n.who || dist(n, p) > 64) continue;
            game.prompt = { x: n.x, y: n.y - 52, text: n.who === 'claw' ? `ENTER = THE CLAW (${CLAW.cost} coins a try)` : n.who === 'claw100' ? `ENTER = THE SURE THING (${CLAW.sureCost} coins: a prize EVERY time)` : 'ENTER = talk' };
            if (Input.hit('enter')) this.talkTo(game, n);
            return;
        }
        const near = (t, r = 80) => t && dist(t, p) < r;
        for (const sp of game.posterSpots) {
            if (pr.posters.includes(sp.id) || !near({ x: sp.x, y: sp.y + TILE * 0.6 }, 70)) continue;
            game.prompt = { x: sp.x, y: sp.y + 50, text: 'ENTER = tear down the poster!' };
            if (Input.hit('enter')) MOUNT_AREA.tearPoster(game, sp);
            return;
        }
        if (near(s.shop, 70)) {
            game.prompt = { x: s.shop.x, y: s.shop.y + 40, text: 'ENTER = Flint\'s shop' };
            if (Input.hit('enter')) game.openShop();
            return;
        }
        if (near(s.door, 90)) {
            game.prompt = { x: s.door.x, y: s.door.y + 50, text: 'ENTER = try the door' };
            if (Input.hit('enter')) Dialog.start(STORY.warehouseLocked);
            return;
        }
        if (near(s.dive, 70)) {
            game.prompt = { x: s.dive.x, y: s.dive.y - 46, text: pr.snorkel ? 'ENTER = DIVE IN! (snorkel on)' : 'ENTER = look at the dive ladder' };
            if (Input.hit('enter')) {
                if (pr.snorkel) { game.save(); Sound.play('whoosh'); game.enterArea('reef'); }
                else Dialog.start(STORY.diveNoSnorkel);
            }
            return;
        }
        if (near(s.boat, 70)) {
            game.prompt = { x: s.boat.x, y: s.boat.y - 40, text: pr.seen.barnacleMet ? 'ENTER = row to Warehouse 9\'s sea door' : 'ENTER = look at the rowboat' };
            if (Input.hit('enter')) {
                if (!pr.seen.barnacleMet) Dialog.start(STORY.rowboatNotYet);
                else if (!pr.seen.rowedIn) Dialog.start(STORY.rowboatGo, () => { game.save(); Row.start(game); });
                else Dialog.start(pr.seen.rowedOut ? STORY.rowboatPatched : STORY.rowboatAgain, () => { game.save(); game.enterArea('warehouse'); });
            }
        }
    },

    talkTo(game, n) {
        const pr = game.progress, after = pr.done.harbor;
        if (n.who === 'claw100') {
            const go = () => { if (pr.coins < CLAW.sureCost) { Dialog.start(STORY.sureBroke); return; } pr.coins -= CLAW.sureCost; Sound.play('coin'); Claw.start(game, true); };
            if (!pr.seen.sureIntro) { pr.seen.sureIntro = true; Dialog.start(STORY.sureIntro, go); } else go();
            return;
        }
        if (n.who === 'claw') {
            const go = () => { if (pr.coins < CLAW.cost) { Dialog.start(STORY.clawBroke); return; } pr.coins -= CLAW.cost; Sound.play('coin'); Claw.start(game); };
            if (!pr.seen.clawIntro) { pr.seen.clawIntro = true; Dialog.start(STORY.clawIntro, go); } else go();
            return;
        }
        if (n.who === 'barnacle') {
            if (!pr.seen.barnacleMet) { Dialog.start(STORY.barnacleMeet, () => { pr.seen.barnacleMet = true; game.save(); game.showBanner('A WAY IN!', 'Take Barnacle\'s ROWBOAT to Warehouse 9\'s sea door', 3.5); }); return; }
            // after the Resort, she has the MAP talk (even if you walked here instead of kayaking)
            if (pr.done.resort && !pr.seen.hushMap) {
                if (!pr.seen.barnacleGreet) { pr.seen.barnacleGreet = true; game.save(); Dialog.start(STORY.barnacleGreetWalk, () => this.barnacleMap(game)); return; }
                this.barnacleMap(game); return;
            }
            if (pr.seen.hushMap) { Dialog.start(STORY.barnacleMapAfter); return; }
            const lines = after ? STORY.barnacleAfter : STORY.barnacleTalk;
            // ONE time only: a tip about Coral's dive (the gold trident... and the tentacles)
            if (!pr.seen.tridentTip && !pr.done.reef) { pr.seen.tridentTip = true; game.save(); Dialog.start([...lines, ...STORY.barnacleTrident]); return; }
            Dialog.start(lines); return;
        }
        if (n.who === 'coral') {
            if (!pr.snorkel) { Dialog.start(STORY.coralMeet, () => { pr.snorkel = true; game.save(); Sound.play('powerup'); game.showBanner('YOU GOT A SNORKEL!', 'Dive in at the end of the long pier (optional side quest)', 3.5); }); return; }
            Dialog.start(pr.done.reef ? STORY.coralAfter : STORY.coralTalk); return;
        }
        if (n.who === 'docker') { Dialog.start(STORY['dockerTalk' + ((n.k % 2) + 1)]); return; }
        Dialog.start(STORY[n.who + (after && STORY[n.who + 'After'] ? 'After' : 'Talk')]);
    },

    // ---- Cap'n Barnacle makes you WORK for her map: a listening test ----
    barnacleMap(game) {
        const pr = game.progress, rounds = [[2, 1], [1, 3], HUSH_KNOCK];
        const round = (i) => Panel.openKnock({
            pattern: rounds[i], demo: true, prop: 'barrel', title: `CAP'N BARNACLE'S KNOCK (${i + 1} of 3)`,
            onWin: () => {
                if (i < 2) { Dialog.start(STORY.barnacleKnockNext, () => round(i + 1)); return; }
                Dialog.start(STORY.barnacleMap2, () => {
                    pr.seen.hushMap = true; game.save(); Sound.play('powerup');
                    game.showBanner('BARNACLE\'S MAP!', 'Press N any time to look at it. The knock: 2, 1, 3.', 5);
                });
            },
            onFail: () => Dialog.start(STORY.barnacleKnockAgain, () => round(i)),
            onQuit: () => Dialog.start(STORY.barnacleKnockQuit),
        });
        Dialog.start(STORY.barnacleMap1, () => round(0));
    },

    // ---- it went GREAT. And then it didn't. ----
    aftermath(game) {
        const pr = game.progress;
        game.cinematic = true;
        game.cutPic = drawDockReturn; drawDockReturn.t0 = undefined;
        Dialog.start(STORY.harborCheer, () => {
            game.cutPic = null;
            Dialog.start(STORY.harborBadNews, () => {
                pr.done.harbor = true;
                game.save();
                game.cinematic = false;
                Sound.play('down');
                game.showBanner('HARBOR TOWN: DONE', 'You can\'t stop a lie. Only the TRUTH beats a lie.', 5);
            });
        });
    },

    drawGround(ctx, game) { game.hazards.drawGround(ctx, game.time); },
    drawAbove(ctx, game) {
        game.hazards.drawAbove(ctx, game.time);
        // the way down to the Low Road: a lantern + a big wooden sign, right next to the stairs
        const l = game.harborSpots.ladder;
        if (l && Math.abs(l.x - game.player.x) < 900) {
            const x = l.x + 34, y = l.y - 4;
            ctx.fillStyle = '#5a3a22'; ctx.fillRect(x + 6, y - 6, 5, 40);
            rrect(ctx, x, y - 28, 140, 40, 5, '#7a5236');
            outlinedText(ctx, 'THE LOW ROAD', x + 70, y - 15, 14, '#f2e6c8');
            outlinedText(ctx, '<- stairs down (Clockville)', x + 70, y + 2, 10, '#f2e6c8');
            circle(ctx, l.x, l.y - 86, 7, '#ffd27a');
            ctx.globalCompositeOperation = 'lighter'; circle(ctx, l.x, l.y - 86, 40 + Math.sin(game.time * 3) * 3, 'rgba(255,200,120,0.2)'); ctx.globalCompositeOperation = 'source-over';
        }
    },
    drawOverlay(ctx, game) { game.drawCityHaze(); if (game.cutPic && Dialog.active) game.cutPic(ctx, game.time); },

    goal(game) {
        const pr = game.progress;
        if (!pr.seen.barnacleMet) return 'Find where the lies come from! (Ask around)';
        if (!pr.done.warehouse) return 'Take Barnacle\'s ROWBOAT to Warehouse 9';
        if (!pr.done.harbor) return 'Talk to Cap\'n Barnacle';
        if (!pr.done.resort) return 'Take the COAST ROAD east to the Resort!';
        if (pr.done.resort && !pr.seen.hushMap) return 'Talk to Cap\'n Barnacle about her MAP';
        if (pr.seen.hushMap && !pr.done.hush) return 'HUSH CITY: check the map from Barnacle (press N)';
        return 'Harbor Town';
    },
    drawHud(ctx, game) {
        const pr = game.progress, s = game.harborSpots;
        const left = game.posterSpots.filter((sp) => !pr.posters.includes(sp.id)).length;
        outlinedText(ctx, `WANTED posters torn down: ${game.posterSpots.length - left} / ${game.posterSpots.length}`, VIEW_W - 16, VIEW_H - 40, 13, left ? '#ffd0a8' : '#b6ff9e', 'right');
        if (game.playTime > 15) outlinedText(ctx, 'T = fast travel to the Wide Open', VIEW_W - 16, VIEW_H - 18, 12, 'rgba(216,208,232,0.75)', 'right');
        if (game.cinematic) return;
        const b = game.npcs.find((n) => n.who === 'barnacle');
        if ((!pr.seen.barnacleMet || (pr.done.resort && !pr.seen.hushMap)) && b) drawPointer(ctx, game, b, 'Cap\'n Barnacle', '#ffe066');
        else if (!pr.done.warehouse && s.boat) drawPointer(ctx, game, s.boat, 'Rowboat', '#9be7ff');
    },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// WAREHOUSE 9 - THE RUMOR FACTORY
const WARE_THEME = {
    tileChars: '#.dp=bDX',
    solid: '#dpb',
    floor: '.',
    groundChars: '.=',
    drawTile(ctx, L, t, tx, ty, px, py, time, gateHint) {
        const v = tileHash(tx, ty);
        // an OLD wooden warehouse: plank walls, big beams, oil lanterns, creaky floorboards
        if (t === '#') {
            ctx.fillStyle = '#2a1a10'; ctx.fillRect(px, py, TILE, TILE);                              // the top of the wall (dark old timber)
            ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fillRect(px + (v % 3) * 16, py, 2, TILE);
            if (!'#'.includes(L.tile(tx, ty + 1)) && ty < L.h - 1) {
                // the wall face: tall weathered boards, nailed up
                for (let i = 0; i < 4; i++) {
                    ctx.fillStyle = ['#6a4426', '#5e3c22', '#72492a', '#644024'][(v + i) % 4];
                    ctx.fillRect(px + i * 12, py + 8, 12, TILE - 8);
                    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px + i * 12 + 11, py + 8, 1, TILE - 8);   // the gap between boards
                    ctx.fillStyle = '#2a1a10'; ctx.fillRect(px + i * 12 + 5, py + 14, 2, 2); ctx.fillRect(px + i * 12 + 5, py + TILE - 8, 2, 2);   // nails
                    if ((v + i) % 5 === 0) { ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(px + i * 12 + 6, py + 30, 2, 4, 0, 0, 7); ctx.fill(); }   // a knot in the wood
                }
                ctx.fillStyle = '#3a2414'; ctx.fillRect(px, py + 6, TILE, 5);                           // a big cross beam along the top
                ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(px, py + TILE - 4, TILE, 4);
                if (v % 7 === 0) {                                                                       // an old oil lantern on a hook
                    ctx.globalCompositeOperation = 'lighter'; circle(ctx, px + 24, py + 30, 26, 'rgba(255,180,80,0.12)'); ctx.globalCompositeOperation = 'source-over';
                    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(px + 23, py + 12, 2, 8);
                    rrect(ctx, px + 18, py + 20, 12, 16, 3, '#2b2b2b'); rrect(ctx, px + 20, py + 22, 8, 12, 2, `rgba(255,200,110,${0.8 + Math.sin(time * 6 + v) * 0.15})`);
                } else if (v % 7 === 3) {                                                                // a coil of rope on a peg
                    ctx.strokeStyle = '#c9a66b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(px + 24, py + 30, 9, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(px + 24, py + 30, 5, 0, 7); ctx.stroke();
                }
            }
            return;
        }
        // floorboards: long planks running side to side, with the odd dark knot
        ctx.fillStyle = ['#7a5434', '#74502f', '#805a38'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 1; i < 4; i++) ctx.fillRect(px, py + i * 12, TILE, 1);
        ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(px + ((v >> 2) % 4) * 12, py + 12 * (v % 4), 1, 12);
        ctx.fillStyle = 'rgba(255,230,190,0.06)'; ctx.fillRect(px, py + 12 * ((v >> 3) % 4) + 1, TILE, 2);
        if (v % 9 === 0) { ctx.fillStyle = 'rgba(40,20,10,0.4)'; ctx.beginPath(); ctx.ellipse(px + 30, py + 18, 4, 2, 0, 0, 7); ctx.fill(); }
        if (v % 6 === 0) { ctx.save(); ctx.translate(px + 24, py + 24); ctx.rotate(v); ctx.fillStyle = '#efe4c8'; ctx.fillRect(-6, -4, 12, 8); ctx.restore(); }   // fake letters EVERYWHERE
        if (L.tile(tx, ty - 1) === '#') { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px, py, TILE, 10); }
        if (t === 'd') {      // a desk with a typewriter and a big stack of fake letters
            rrect(ctx, px, py + 8, TILE, 32, 3, '#3e2614'); ctx.fillStyle = '#5a3a20'; ctx.fillRect(px + 2, py + 9, TILE - 4, 4);   // an old roll-top desk
            rrect(ctx, px + 10, py + 2, 26, 14, 3, '#2b2b33');
            ctx.fillStyle = '#efe4c8'; ctx.fillRect(px + 14, py - 6, 18, 10);
            for (let i = 0; i < 4; i++) { ctx.fillStyle = '#efe4c8'; ctx.fillRect(px + 38 - i, py + 18 - i * 3, 8, 3); }
        }
        if (t === 'p') {      // an old cast-iron printing press with a big wooden frame, clanking away
            rrect(ctx, px, py - 20, 48, 66, 4, '#5a3a22');
            rrect(ctx, px + 4, py - 16, 40, 58, 3, '#2b2b2f');
            ctx.fillStyle = '#c9a227'; ctx.fillRect(px + 4, py - 16, 40, 3);                     // a brass trim
            const turn = time * 4;
            circle(ctx, px + 24, py + 4, 13, '#4a4a50'); ctx.strokeStyle = '#1b1b1f'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(px + 24 + Math.cos(turn) * 12, py + 4 + Math.sin(turn) * 12); ctx.lineTo(px + 24 - Math.cos(turn) * 12, py + 4 - Math.sin(turn) * 12); ctx.stroke();
            ctx.fillStyle = '#efe4c8'; ctx.fillRect(px + 12, py + 26 + (time * 30) % 10, 24, 6);
        }
        if (t === '=') {      // the conveyor belt
            ctx.fillStyle = '#4a3a2a'; ctx.fillRect(px, py + 8, TILE, 32);          // a canvas belt on wooden rollers
            ctx.fillStyle = '#2a1a10'; ctx.fillRect(px, py + 6, TILE, 3); ctx.fillRect(px, py + 39, TILE, 3);
            ctx.fillStyle = '#6a5640'; for (let i = 0; i < 4; i++) ctx.fillRect(px + ((time * 90 + i * 12) % TILE), py + 10, 3, 28);
            if (v % 2 === 0) { ctx.fillStyle = '#efe4c8'; ctx.fillRect(px + ((time * 90 + v) % TILE), py + 18, 12, 9); }
        }
        if (t === 'b') {      // a sack of letters
            ellipse(ctx, px + 24, py + 38, 18, 6, 'rgba(0,0,0,0.3)');
            ctx.fillStyle = '#9a7a4a'; ctx.beginPath(); ctx.ellipse(px + 24, py + 26, 17, 18, 0, 0, 7); ctx.fill();
            ctx.fillStyle = '#7a5a2a'; ctx.fillRect(px + 18, py + 6, 12, 6);
            outlinedText(ctx, 'MAIL', px + 24, py + 28, 9, '#ffffff');
        }
        if (t === 'D') DUNGEON_THEME.drawDoor(ctx, L, px, py, time, gateHint);
        if (t === 'X') { ctx.fillStyle = '#1d4a5a'; ctx.fillRect(px, py, TILE, TILE); if (L.tile(tx - 1, ty) !== 'X') outlinedText(ctx, 'SEA DOOR (back to the rowboat)', px + 96, py + 14, 11, '#9be7ff'); }
    },
};

// a Shade at a desk, typing fake letters. Clack clack clack.
class TypistShade extends Shade {
    constructor(x, y) { super(x, y); this.typing = true; this.hp = this.maxHp = 4; this.coinDrop = [1, 3]; this.clackT = rand(0, 2); }
    update(dt, game) {
        if (this.typing) {
            this.t += dt; this.flash -= dt; this.clackT -= dt;
            this.facing = -Math.PI / 2;
            if (this.clackT <= 0) { this.clackT = rand(1.5, 3); if (dist(this, game.player) < 500) FloatText.add(this.x, this.y - 70, pick(['*clack clack clack*', '"Dear Everybody: the dog did it."', '"...and it had HORNS."', '*ding!*']), '#d8b4ff', 12); }
            if (dist(this, game.player) < 210) this.wake();
            return;
        }
        super.update(dt, game);
    }
    wake() { if (!this.typing) return; this.typing = false; this.aggro = true; Sound.play('boo'); FloatText.add(this.x, this.y - 50, '!', '#d8b4ff', 24); }
    takeHit(dmg, angle, knock, game) { this.wake(); super.takeHit(dmg, angle, knock, game); }
}

// a RUMOR, floating around looking for somebody to believe it. POP it!
class RumorBubble extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 15; this.hp = this.maxHp = 1; this.coinDrop = [0, 1]; this.countsForGate = false;
        this.word = pick(RUMOR_WORDS); this.aggro = true; this.life = 14;
    }
    update(dt, game) {
        const p = game.player, a = angleTo(this, p);
        this.life -= dt;
        if (this.life <= 0) { this.dead = true; poof(this.x, this.y, 0.5, ['#ffffff', '#d8b4ff']); return; }
        this.vx = Math.cos(a) * 75 + Math.cos(this.t * 2) * 30; this.vy = Math.sin(a) * 75 + Math.sin(this.t * 2.5) * 30;
        this.physics(dt, game);
    }
    die(game) {
        this.dead = true;
        poof(this.x, this.y, 0.6, ['#ffffff', '#d8b4ff', '#efe4c8']);
        FloatText.add(this.x, this.y - 20, 'POP!', '#ffffff', 14);
        Sound.play('squeak');
        game.dropLoot(this);
    }
    draw(ctx, time) {
        const y = this.y - 8 + Math.sin(this.t * 3) * 3;
        ctx.font = 'bold 12px "Trebuchet MS", Verdana, sans-serif';
        const w = Math.max(40, ctx.measureText(this.word).width + 16);
        rrect(ctx, this.x - w / 2, y - 13, w, 26, 10, 'rgba(255,255,255,0.92)');
        ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.moveTo(this.x - 4, y + 12); ctx.lineTo(this.x + 6, y + 12); ctx.lineTo(this.x - 6, y + 20); ctx.fill();
        outlinedText(ctx, this.word, this.x, y, 11, '#8e44ff');
        this.drawFlash(ctx, w / 2, 13);
    }
}

// THE RUMOR MILL - the machine at the heart of the lie.
//   WORD BLAST    - it shoots rumors at you. Literally. Dodge the words!
//   RUMOR BUBBLES - (when it's hurt) it puffs out floating rumors. Pop them!
//   HEADLINE DROP - (when it's REALLY hurt) stacks of fake newspapers fall
//                   from the ceiling. Red circle = MOVE!
class RumorMill extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 56; this.hp = this.maxHp = SETTINGS.rumorMillHealth;
        this.isBoss = true; this.knockResist = 0; this.coinDrop = [12, 18]; this.countsForGate = false;
        this.awake = false; this.blastCD = 2; this.bubbleCD = 4; this.dropCD = 5; this.drops = []; this.aim = Math.PI / 2;
    }
    wake() { this.awake = true; this.aggro = true; Sound.play('powerup'); }
    canTouch() { return !this.dead; }
    update(dt, game) {
        this.t += dt; this.flash -= dt;
        this.kx = this.ky = 0;
        if (!this.awake) return;
        const p = game.player, k = this.hp / this.maxHp;
        this.aim += (angleTo(this, p) - this.aim) * Math.min(1, dt * 3);
        this.blastCD -= dt; this.bubbleCD -= dt; this.dropCD -= dt;
        if (this.blastCD <= 0) {
            this.blastCD = k < 0.33 ? 1.6 : 2.2;
            const n = k < 0.66 ? 5 : 3, a = angleTo(this, p);
            for (let i = 0; i < n; i++) {
                const q = a + (i - (n - 1) / 2) * 0.28;
                game.shots.push(new Shot(this.x + Math.cos(q) * 60, this.y + Math.sin(q) * 60 - 10, q, { speed: 210, team: 'bad', damage: 1, kind: 'word', text: pick(RUMOR_WORDS), r: 14, life: 3.5 }));
            }
            Sound.play('shout');
            game.shake = Math.max(game.shake, 3);
        }
        if (k < 0.66 && this.bubbleCD <= 0 && game.enemies.filter((e) => e instanceof RumorBubble && !e.dead).length < 6) {
            this.bubbleCD = 4;
            for (let i = 0; i < 2; i++) game.enemies.push(new RumorBubble(this.x + rand(-60, 60), this.y + 70));
            Sound.play('boo');
        }
        if (k < 0.33 && this.dropCD <= 0) {
            this.dropCD = 4.5;
            for (let i = 0; i < 3; i++) {
                const x = clamp(p.x + rand(-160, 160), game.level.arena.x1 + 40, game.level.arena.x2 - 40), y = clamp(p.y + rand(-120, 120), game.level.arena.y1 + 40, game.level.arena.y2 - 40);
                this.drops.push({ x, y, t: 0, fall: 1.3 });
            }
        }
        for (const d of this.drops) {
            d.t += dt;
            if (d.t >= d.fall && !d.done) {
                d.done = true;
                if (dist(p, d) < 46) p.hurt(1, d.x, d.y, game);
                for (let i = 0; i < 14; i++) Particles.add({ x: d.x, y: d.y, vx: rand(-200, 200), vy: rand(-200, 60), life: 0.8, size: 5, color: pick(['#efe4c8', '#ffffff']), drag: 2 });
                Sound.play('thud'); game.shake = Math.max(game.shake, 5);
            }
        }
        this.drops = this.drops.filter((d) => !d.done);
    }
    takeHit(dmg, angle, knock, game) {
        if (!this.awake) return;
        super.takeHit(dmg, angle, knock, game);
        for (let i = 0; i < 3; i++) Particles.add({ x: this.x + rand(-40, 40), y: this.y + rand(-40, 20), vx: rand(-120, 120), vy: rand(-160, -40), life: 0.8, size: 5, color: '#efe4c8', drag: 2 });
    }
    die(game) {
        this.dead = true;
        Sound.play('crash'); Sound.play('win');
        game.shake = 20;
        for (let i = 0; i < 120; i++) Particles.add({ x: this.x + rand(-50, 50), y: this.y + rand(-50, 30), vx: rand(-420, 420), vy: rand(-520, 60), life: rand(1, 2.2), size: rand(4, 7), color: pick(['#efe4c8', '#ffffff', '#d8b4ff']), drag: 1.5 });
        poof(this.x, this.y, 3, ['#efe4c8', '#ffffff', '#8e44ff']);
        game.dropLoot(this);
    }
    drawGround(ctx, time) {
        for (const d of this.drops) {
            const prog = Math.min(1, d.t / d.fall);
            ctx.strokeStyle = `rgba(255,60,40,${0.4 + prog * 0.5})`; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(d.x, d.y, 46, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = `rgba(255,60,40,${0.12 + prog * 0.2})`; ctx.beginPath(); ctx.arc(d.x, d.y, 46 * prog, 0, Math.PI * 2); ctx.fill();
        }
    }
    draw(ctx, time) {
        // RAF'S DRAWING (js/raf_art.js): a long machine on curly wheel-legs. The box on top is the
        // PRINTER (that's where all the rumors come out), with a striped tower and a grumpy face up the
        // middle. The big curving part on the left is the POWER SOURCE / COMPUTER that runs it all.
        const x = this.x, y = this.y, sh = this.awake ? Math.sin(time * 40) * 1.5 : 0;
        const u = 0.205, P = (px, py) => [x + sh + (px - 640) * u, y + 62 + (py - 1010) * u];     // paper pixels -> game
        ellipse(ctx, x, y + 64, 125, 16, 'rgba(0,0,0,0.35)');
        drawRafArt(ctx, 'rumor', x + sh, y + 62, u, 640, 1010);
        // the power source: a glowing core humming in the computer part
        const [cx, cy] = P(200, 595), hum = this.awake ? 0.55 + Math.sin(time * 9) * 0.25 : 0.25;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, cx, cy, 13 + Math.sin(time * 9) * 2, `rgba(216,180,255,${hum})`); circle(ctx, cx, cy, 5, `rgba(255,240,255,${hum})`);
        for (let i = 0; i < 4; i++) { const [lx, ly] = P(120 + i * 38, 520 + i * 22); circle(ctx, lx, ly, 2.4, Math.floor(time * 4 + i) % 2 ? 'rgba(255,224,102,0.9)' : 'rgba(216,180,255,0.5)'); }   // blinky computer lights
        ctx.globalCompositeOperation = 'source-over';
        outlinedText(ctx, 'THE RUMOR MILL', x + sh, y - 168, 13, '#d8b4ff');
        // paper printing out of the top box, flying EVERYWHERE
        if (this.awake) for (let i = 0; i < 9; i++) {
            const k = (time * 0.9 + i / 9) % 1, [sx, sy] = P(540 + (i * 61) % 500, 268);
            const px = sx + Math.sin(i * 2.3) * 120 * k, py = sy - 8 - k * 130 + k * k * 40;
            ctx.save(); ctx.translate(px, py); ctx.rotate(k * 5 + i); ctx.globalAlpha = 1 - k;
            ctx.fillStyle = '#efe4c8'; ctx.fillRect(-8, -10, 16, 20); ctx.fillStyle = '#8a7a6a'; ctx.fillRect(-5, -6, 10, 2); ctx.fillRect(-5, -1, 10, 2); ctx.fillRect(-5, 4, 7, 2);
            ctx.restore();
        }
        ctx.globalAlpha = 1;
        // two Shades turning cranks, one at each end
        for (const side of [-1, 1]) drawPerson(ctx, x + side * 150, y + 30, SHADE_LOOK, { facing: side > 0 ? Math.PI : 0, glowEyes: true, lift: Math.sin(time * 6 + side) * 3 });
        this.drawFlash(ctx, 84, 50);
    }
}

const WARE_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'old',          // (an old wooden warehouse: no flashing alarm lights)

    setup(game) {
        const L = game.level = new Level(WARE_1, WARE_THEME);
        const pr = game.progress;
        game.boss = null; game.gateOpen = false; game.bossFight = false; game.bossDefeated = !!pr.done.warehouse;
        for (const m of L.monsterSpawns) if (m.kind === 's' && !pr.done.warehouse) { const e = new TypistShade(m.x, m.y); e.countsForGate = true; game.enemies.push(e); }
        game.pickups = L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
        if (!pr.done.warehouse) { game.boss = new RumorMill(L.bossSpawn.x, L.bossSpawn.y); game.enemies.push(game.boss); }
        else { L.doorLocked = false; game.gateOpen = true; }
        game.presses = findTiles(L, 'p').filter((t, i, a) => !a.some((o) => o.tx === t.tx && o.ty === t.ty - 1)).map((t) => ({ x: (t.tx + 0.5) * TILE, y: (t.ty + 1.5) * TILE, cd: rand(3, 7) }));
        game.seaDoor = tilesCenter(findTiles(L, 'X'));
    },

    onEnter(game) {
        const pr = game.progress;
        if (pr.done.warehouse && !pr.done.harbor && !pr.seen.rowedOut) { game.showBanner('WAREHOUSE 9', 'Back to the rowboat: the SEA DOOR (bottom)', 3); return; }
        if (pr.done.warehouse) { game.showBanner('WAREHOUSE 9', 'Quiet now. Just a LOT of paper.', 2.5); return; }
        if (!pr.seen.wareArrive) { pr.seen.wareArrive = true; game.save(); Dialog.start(STORY.wareArrive, () => game.showBanner('WAREHOUSE 9', 'Stop the typists to open the back room!', 3)); }
        else game.showBanner('WAREHOUSE 9', 'Stop the typists to open the back room!', 2.5);
    },

    retry(game) {
        const L = game.level;
        if (game.checkpoint !== 'boss') return false;
        game.makeHero(L.doorCheckpoint);
        for (const a of game.allies) a.teleportTo(game.player);
        game.enemies = game.enemies.filter((e) => !e.isBoss && !(e instanceof RumorBubble));
        game.boss = new RumorMill(L.bossSpawn.x, L.bossSpawn.y);
        game.enemies.push(game.boss);
        game.shots = []; L.doorLocked = false; game.bossFight = false;
        Particles.list = []; FloatText.list = [];
        game.snapCamera(); game.state = 'play';
        game.showBanner('TRY AGAIN!', 'The Rumor Mill is still running...', 2.5);
        return true;
    },

    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress;
        if (game.cinematic) return;
        // the conveyor belt carries you along!
        if (L.tileAt(p.x, p.y) === '=') moveAndCollide(p, 110 * dt, 0, L);
        // the printing presses puff out rumors
        if (!game.bossDefeated) for (const pz of game.presses) {
            pz.cd -= dt;
            if (pz.cd <= 0 && dist(pz, p) < 450 && game.enemies.filter((e) => e instanceof RumorBubble && !e.dead).length < 5) { pz.cd = rand(6, 9); game.enemies.push(new RumorBubble(pz.x, pz.y)); }
        }
        // every typist stopped? the back room opens!
        if (!game.gateOpen && game.monstersLeft() === 0) {
            game.gateOpen = true; L.doorLocked = false;
            Sound.play('gate'); game.shake = 6;
            game.showBanner('THE BACK ROOM IS OPEN!', 'Something big is clanking in there...', 3.5);
        }
        if (game.gateOpen && !game.bossFight && !game.bossDefeated && L.inArena(p.x, p.y, p.r + 2)) {
            game.bossFight = true; game.checkpoint = 'boss'; L.doorLocked = true;
            for (const a of game.allies) if (!L.inArena(a.x, a.y)) a.teleportTo(p);
            if (!L.inArena(game.dog.x, game.dog.y)) game.dog.teleportTo(p);
            game.cinematic = true;
            Dialog.start(STORY.millWakes, () => { game.cinematic = false; game.boss.wake(); });
        }
        if (game.bossFight && game.boss && game.boss.dead && !game.bossDefeated) {
            game.bossDefeated = true; game.bossFight = false; L.doorLocked = false;
            for (const e of game.enemies) if (!e.dead) { e.dead = true; poof(e.x, e.y, 0.6); }
            game.cinematic = true;
            Dialog.start(STORY.millWin, () => { pr.done.warehouse = true; game.save(); game.cinematic = false; game.showBanner('THE RUMOR MILL IS DOWN!', 'Head out the SEA DOOR (bottom)', 3.5); });
        }
        if (L.tileAt(p.x, p.y + 10) === 'X') {
            if (!game.bossDefeated && !pr.done.warehouse && game.bossFight) return;
            // the way back: out the sea door in the rowboat (the front door is crawling with Shades)
            if (pr.done.warehouse && !pr.done.harbor && !pr.seen.rowedOut) {
                p.y -= 24; game.cinematic = true;
                Dialog.start(STORY.rowOutGo, () => { game.cinematic = false; game.save(); Row.start(game, 'out'); });
                return;
            }
            game.save(); game.enterArea('harbor', 'warehouse'); return;
        }
    },

    gateHint(game) { return game.gateOpen && !game.bossFight && !game.bossDefeated; },
    drawGround(ctx, game) { if (game.boss && !game.boss.dead) game.boss.drawGround(ctx, game.time); },
    goal(game) {
        if (game.bossDefeated) return 'Head out the SEA DOOR (bottom)';
        if (game.bossFight) return 'Smash THE RUMOR MILL!';
        if (game.gateOpen) return 'The back room is OPEN!';
        return `Stop the typists! Left: ${game.monstersLeft()}`;
    },
    drawHud(ctx, game) {
        const b = game.boss;
        if (game.bossFight && b && !b.dead) drawBossBar(ctx, 'THE RUMOR MILL', b.hp, b.maxHp, '#8e44ff');
        else if (game.bossDefeated && game.seaDoor) drawPointer(ctx, game, game.seaDoor, 'Sea door', '#9be7ff');
    },
    win() { return { title: '', lines: [] }; },
};
