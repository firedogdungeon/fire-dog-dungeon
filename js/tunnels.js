// ============================================================
//  TUNNELS.JS - THE SECRET TUNNELS (walk them for real now!)
//
//  This used to be a Tunnel MAP with dots. Now it's a place you
//  walk around in. Every little scene from the old map paths
//  still plays, right where it happens:
//    - the ANCIENT CARVING is on the wall of the north passage
//    - the big SNORE shakes the east passage
//    - Uncle Doug waits at the bottom of his nap hole
//
//    #  rock wall      .  tunnel floor     c  glowing mushrooms
//    q  crystals       L  the ladder up to the surface (Granny + home)
//    1  THE DRIPPY CAVES      2  THE SHIVERING DARK
//    3  THE RUMBLY CAVERNS    N  Uncle Doug's nap hole (up to THE WIDE OPEN)
//    A B C  rubble (gone once you beat the cave before it)
//    K  the ancient carving   z  where the big SNORE happens
//    M  Inspector Burrows (a worried mole)
//    R  Shale, the pebble merchant (sells THE GLOW PEBBLE!)
//    S  Lumbert, a very slow snail      P  where you start
// ============================================================

const TUNNELS_1 = [
    '########################################################',
    '################################################NN######',
    '######################22####################..........##',
    '###############................#############........c.##',
    '###############.c..............#############..........##',
    '###############............R....B..zzz...###..........##',
    '###############.................B........###.c........##',
    '###############..............c.########..###.........q##',
    '###############q...............########..########..#####',
    '####################..#################..########..#####',
    '####################..#################..########..#####',
    '####################..#################...$$#####..#####',
    '###################K..#################...h$#####..#####',
    '####################..#################..########..#####',
    '####################..#################..########..#####',
    '####################AA#################..########..#####',
    '####################..#################..########..#####',
    '######LL##########............####q............##..#####',
    '##.c........######..........c.####...........c.##CC#####',
    '##....P...c.######........M...####.............##..#####',
    '##..........######............####.................#####',
    '##............S...............####.................#####',
    '##............................####.............#########',
    '##..........######............####.............#########',
    '##.c........######.c..........####.c...........#########',
    '##.........q######c..........q####............q#########',
    '#######################11###############33##############',
    '########################################################',
];

// which rubble opens after which cave, and where each cave mouth goes
const TUNNEL_GATES = { A: 'caves', B: 'scary', C: 'tailcave' };
const TUNNEL_MOUTHS = {
    1: { area: 'caves', name: 'THE DRIPPY CAVES', sub: 'Cave 1 of 3' },
    2: { area: 'scary', name: 'THE SHIVERING DARK', sub: 'Cave 2 of 3', needs: 'caves' },
    3: { area: 'tailcave', name: 'THE RUMBLY CAVERNS', sub: 'Cave 3 of 3', needs: 'scary' },
};
const TUNNEL_NAMES = { caves: 'The Drippy Caves', scary: 'The Shivering Dark', tailcave: 'The Rumbly Caverns' };
const GLOW_PEBBLE_PRICE = 15;

// ---------- the odd little cave folks ----------
// INSPECTOR BURROWS: a mole in a hard hat. He is SURE the ceiling is going to fall.
function drawMole(ctx, x, y, t, s = 1, facing = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * facing, s);
    ellipse(ctx, 0, 10, 16, 5, 'rgba(0,0,0,0.3)');
    const bob = Math.sin(t * 2) * 1.2;
    ellipse(ctx, 0, -6 + bob, 15, 17, '#4a3a44');                 // round furry body
    ellipse(ctx, 0, -2 + bob, 9, 10, '#6a5660');                  // belly
    ellipse(ctx, 9, -16 + bob, 8, 6, '#4a3a44');                  // face pokes forward
    circle(ctx, 17, -16 + bob, 3.2, '#ff9fb0');                    // pink nose
    ctx.fillStyle = '#111'; ctx.fillRect(7, -20 + bob, 3, 1.5);    // squinty eye (moles can't see much)
    ctx.fillStyle = '#ffb3c0';                                     // big digging hands
    ellipse(ctx, -12, 2 + bob, 5, 4, '#ffb3c0'); ellipse(ctx, 12, 0 + bob + Math.sin(t * 5) * 2, 5, 4, '#ffb3c0');
    // the hard hat (with a little lamp)
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath(); ctx.arc(0, -20 + bob, 12, Math.PI, 0); ctx.fill();
    ctx.fillRect(-14, -21 + bob, 28, 3);
    circle(ctx, 7, -27 + bob, 3, '#fff6c8');
    ctx.restore();
}
// SHALE: a little rock person with a tray of pebbles. VERY proud of his pebbles.
function drawShale(ctx, x, y, t, s = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ellipse(ctx, 0, 10, 18, 5, 'rgba(0,0,0,0.3)');
    const bob = Math.abs(Math.sin(t * 2.4)) * 1.5;
    ctx.fillStyle = '#7d7f86';
    ctx.beginPath(); ctx.moveTo(-14, 6); ctx.lineTo(-16, -14 - bob); ctx.lineTo(-6, -26 - bob); ctx.lineTo(9, -24 - bob); ctx.lineTo(16, -10 - bob); ctx.lineTo(13, 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#9a9ca3'; ctx.beginPath(); ctx.moveTo(-6, -26 - bob); ctx.lineTo(9, -24 - bob); ctx.lineTo(4, -16 - bob); ctx.closePath(); ctx.fill();
    circle(ctx, -5, -14 - bob, 3, '#fff'); circle(ctx, 5, -14 - bob, 3, '#fff');
    circle(ctx, -4.4, -13.6 - bob, 1.5, '#111'); circle(ctx, 5.6, -13.6 - bob, 1.5, '#111');
    ctx.strokeStyle = '#3a3a40'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, -8 - bob, 4, 0.2, Math.PI - 0.2); ctx.stroke();
    // his tray of pebbles (one of them glows... he thinks that's a problem)
    ctx.fillStyle = '#6a4a30'; ctx.fillRect(-20, -2, 40, 5);
    for (let i = 0; i < 5; i++) circle(ctx, -15 + i * 7.5, -4, 2.8, ['#8a8a8a', '#a09080', '#777', '#9a8a7a', '#888'][i]);
    if (!game.progress || !game.progress.glowPebble) { circle(ctx, 15, -5, 6, 'rgba(140,255,200,0.25)'); circle(ctx, 15, -4.5, 3, '#9fffd0'); }
    ctx.restore();
}
// LUMBERT: a giant, polite snail who has been crossing this tunnel for three years.
function drawSnail(ctx, x, y, t, s = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ellipse(ctx, 0, 12, 30, 6, 'rgba(0,0,0,0.3)');
    ctx.fillStyle = 'rgba(200,230,255,0.18)'; ctx.fillRect(-60, 8, 40, 5);              // his shiny trail
    const st = Math.sin(t * 1.2) * 1.5;
    ellipse(ctx, 4, 6, 30, 7, '#c9b48a');                                              // foot
    ctx.strokeStyle = '#c9b48a'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(26, 2); ctx.lineTo(30, -16 + st); ctx.moveTo(22, 2); ctx.lineTo(22, -14 - st); ctx.stroke();
    circle(ctx, 30, -17 + st, 3, '#fff'); circle(ctx, 22, -15 - st, 3, '#fff');
    circle(ctx, 30.6, -17 + st, 1.4, '#111'); circle(ctx, 22.6, -15 - st, 1.4, '#111');
    circle(ctx, -4, -10, 20, '#b0603a');                                               // the shell
    ctx.strokeStyle = '#e8a060'; ctx.lineWidth = 3;
    ctx.beginPath(); for (let a = 0; a < 10; a += 0.2) { const r = 2 + a * 1.7; ctx.lineTo(-4 + Math.cos(a) * r, -10 + Math.sin(a) * r); } ctx.stroke();
    // a tiny bow tie. He's very polite.
    ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.moveTo(22, 2); ctx.lineTo(16, -2); ctx.lineTo(16, 6); ctx.closePath(); ctx.moveTo(22, 2); ctx.lineTo(28, -2); ctx.lineTo(28, 6); ctx.closePath(); ctx.fill();
    ctx.restore();
}

Object.assign(SPEAKERS, {
    mole:   { name: 'Inspector Burrows', drawPic: (ctx, px, py, t) => { ctx.fillStyle = '#2a2026'; ctx.fillRect(px - 70, py - 70, 140, 140); drawMole(ctx, px - 4, py + 40, t, 3.2); } },
    shale:  { name: 'Shale (pebble merchant)', drawPic: (ctx, px, py, t) => { ctx.fillStyle = '#2a2a30'; ctx.fillRect(px - 70, py - 70, 140, 140); drawShale(ctx, px, py + 44, t, 3.2); } },
    snail:  { name: 'Lumbert', drawPic: (ctx, px, py, t) => { ctx.fillStyle = '#1e2a24'; ctx.fillRect(px - 70, py - 70, 140, 140); drawSnail(ctx, px - 10, py + 30, t, 2.1); } },
});

class CaveFolk extends NPC {
    constructor(x, y, who, drawFn) { super(x, y, who); this.drawFn = drawFn; this.r = who === 'snail' ? 22 : 16; }
    draw(ctx, time) {
        const p = game.player;
        this.drawFn(ctx, this.x, this.y, time + this.t, this.who === 'snail' ? 1.1 : 1.4, p && p.x < this.x ? -1 : 1);
        if (this.mark && this.mark()) outlinedText(ctx, '!', this.x, this.y - 50 + Math.sin(time * 5) * 4, 24, '#ffe066');
    }
    update(dt, game) {
        this.t += dt;
        const p = game.player, d = dist(this, p), overlap = this.r + p.r - d;
        if (overlap > 0 && d > 0) moveAndCollide(p, (p.x - this.x) / d * overlap, (p.y - this.y) / d * overlap, game.level);
    }
}

// ---------- what everybody says ----------
Object.assign(STORY, {
    // (new) little things your friends notice on the way
    tunnelMouth1: [
        ['dana', 'That has to be the Drippy Caves. You can SMELL it from here.'],
        ['dog', '*sniff* ...Woof. (Like a wet sock. A BIG wet sock.)'],
    ],
    tunnelMouth2: [
        ['lizard', 'The Shivering Dark. Ha! Still a silly name.'],
        ['lizard', '...Is anyone else cold? Just me? Okay. Just me.'],
    ],
    tunnelMouth3: [
        ['narrator', 'A warm wind comes out of the cave in slow puffs. In... and out. In... and out.'],
        ['dana', 'Is the cave... breathing?'],
        ['lizard', 'Caves don\'t breathe. ...Right?'],
    ],
    tunnelNook: [
        ['hero', 'A little hidden nook! Somebody stashed stuff back here.'],
        ['dana', 'Granny\'s grandpa dug these tunnels. Maybe he left it.'],
    ],
    tunnelCarvingAgain: [
        ['narrator', 'The old carving of the fire dog. Moss in every crack.'],
        ['dog', '*stares at it for a long time* ...Woof.'],
    ],
    tunnelRubble: [
        ['narrator', 'A big pile of fallen rocks. Too heavy to move.'],
    ],
    // INSPECTOR BURROWS
    moleMeet: [
        ['mole', 'HALT! Hard hats only beyond this point! ...You don\'t have hard hats. Well. Be careful, then.'],
        ['mole', 'Inspector Burrows, Tunnel Safety. I inspect the ceilings. Somebody has to.'],
        ['mole', 'This ceiling? I measured it. It\'s fourteen percent droopier than last week.'],
        ['hero', 'Is that... bad?'],
        ['mole', 'It\'s NOT GOOD. Something up there is going to come down. Mark my words.'],
    ],
    moleBefore: [
        ['mole', 'Still droopy. Still worried. I\'ve written eleven reports. Nobody reads them.'],
    ],
    moleAfterSnore: [
        ['mole', 'Did you HEAR that?! The whole ceiling SHOOK! Fourteen percent, I said! FOURTEEN!'],
        ['dana', 'You did say that.'],
        ['mole', 'Thank you. Write that down. Somebody write that down.'],
    ],
    moleAfterTail: [
        ['mole', 'So it was a LIZARD. In the ceiling. Asleep. For a month.'],
        ['mole', 'I\'m putting that in my report. Under "Ceilings, Lizards In."'],
        ['lizard', 'That\'s my Uncle Doug! He says hi. ...Probably. He\'s asleep again.'],
        ['mole', '*sigh* I need a bigger hard hat.'],
    ],
    // LUMBERT the snail
    snailMeet: [
        ['snail', 'Oh! Good day. Pardon me. I\'m crossing.'],
        ['hero', 'Crossing... the tunnel?'],
        ['snail', 'Yes. I started three years ago. I\'m very nearly halfway.'],
        ['dana', 'Why do you need to get to the other side?'],
        ['snail', 'There\'s a very nice mushroom over there. I\'m told it\'s worth the wait.'],
        ['dog', '*sniffs the mushroom, way across the tunnel* Woof. (It IS a nice mushroom.)'],
    ],
    snailAgain: [
        ['snail', 'Oh, hello again! Look how far I\'ve come since you were here last.'],
        ['narrator', 'He has moved about one inch.'],
        ['snail', 'I like to take my time. Things go by too fast otherwise.'],
    ],
    snailLate: [
        ['snail', 'Back again? You get around. Up top, even! How exciting.'],
        ['snail', 'I\'ve heard all sorts. Fire in the sky. Posters. A dog. ...Hm. A dog.'],
        ['snail', 'He seems like a very good dog to me. Safe travels.'],
        ['dog', '*tail wags so hard the whole dog wiggles*'],
    ],
    // SHALE the pebble merchant
    shaleMeet: [
        ['shale', 'PEBBLES! Get your pebbles! Finest pebbles in the tunnels!'],
        ['shale', 'Round ones! Flat ones! Ones that are kind of round AND kind of flat!'],
        ['dana', '...They\'re just rocks.'],
        ['shale', 'They are PEBBLES, ma\'am. A rock is a pebble that gave up.'],
        ['hero', 'What about that one at the end? It\'s glowing.'],
        ['shale', 'Oh. That one. Ugh. It\'s defective. It GLOWS. Who wants a pebble that glows?'],
        ['dana', '...Us. We do. We\'re about to walk into a cave called the SHIVERING DARK.'],
        ['shale', 'Hm. I suppose I can let it go for fifteen coins. But I\'m warning you: it\'s my worst pebble.'],
    ],
    shaleHi: [
        ['shale', 'Back for more pebbles! I KNEW you had good taste.'],
    ],
    shaleBuyPlain: [
        ['shale', 'An EXCELLENT choice. This one is very round. Handle it with care.'],
        ['narrator', 'You got a pebble. It is a pebble.'],
    ],
    shaleBuyPlainMore: [
        ['shale', 'Another one! You\'re my best customer. My ONLY customer. But still: best!'],
        ['narrator', 'You got another pebble. It looks a lot like the last one.'],
    ],
    shaleBuyGlow: [
        ['shale', 'Fine, fine. Take the glowy one. No refunds.'],
        ['narrator', 'The Glow Pebble feels warm. When you hold it up, the light spreads out across the whole tunnel.'],
        ['lizard', 'Ooooh. It\'s like a tiny moon. Can I hold it? I\'ll be careful. I will NOT lick it.'],
        ['dana', 'You\'re going to lick it.'],
        ['lizard', '...A LITTLE.'],
    ],
    shaleBroke: [
        ['shale', 'Hm. You\'re a bit short. Fifteen coins for the glowy one. Bonk a few monsters and come back!'],
    ],
});

// ---------- the place itself ----------
const TUNNEL_THEME = {
    tileChars: '#.cqL123NK',
    solid: '#qKo',
    floor: '.',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#' || t === 'K') {
            ctx.fillStyle = ['#0e0a08', '#0c0907', '#100c09'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
            if (L.tile(tx, ty + 1) !== '#' && L.tile(tx, ty + 1) !== 'K' && ty < L.h - 1) {
                const fy = py + TILE * 0.45;
                ctx.fillStyle = '#3a2c22'; ctx.fillRect(px, fy, TILE, TILE * 0.55);
                ctx.fillStyle = '#6e5640'; ctx.fillRect(px, fy, TILE, 4);
                if (v % 4 === 0) {                       // roots poking through
                    ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 2;
                    ctx.beginPath(); ctx.moveTo(px + (v % 40), fy); ctx.quadraticCurveTo(px + (v % 40) + 6, fy + 10, px + (v % 40) - 2, fy + 20); ctx.stroke();
                }
            }
            if (v % 11 === 0) {                          // a glowworm or two on the rocks
                const g = 0.5 + Math.sin(time * 2 + v) * 0.5;
                circle(ctx, px + (v % 36) + 6, py + ((v >> 4) % 20) + 6, 2, `rgba(170,255,140,${0.35 + g * 0.5})`);
            }
            if (t === 'K') this.drawCarving(ctx, px, py, time);
            return;
        }
        ctx.fillStyle = ['#56432f', '#52402d', '#5a4632'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(0,0,0,0.16)'; ctx.fillRect(px, py, TILE, 2); ctx.fillRect(px, py, 2, TILE);
        if (v % 5 === 0) circle(ctx, px + (v % 30) + 8, py + ((v >> 3) % 30) + 8, 2.5, 'rgba(0,0,0,0.2)');
        if (L.tile(tx, ty - 1) === '#') { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px, py, TILE, 10); }
        if (t === 'c') this.drawMushrooms(ctx, px, py, time, v);
        if (t === 'q') this.drawCrystal(ctx, px, py, time, v);
        if (t === 'o') this.drawRubble(ctx, px, py, v);
        if (t === 'L' && L.tile(tx - 1, ty) !== 'L') this.drawLadder(ctx, px, py, time);
        if ('123N'.includes(t) && L.tile(tx - 1, ty) !== t) this.drawHole(ctx, px, py, t, time);
    },
    drawMushrooms(ctx, px, py, time, v) {
        const g = 0.6 + Math.sin(time * 2 + v) * 0.2;
        for (let i = 0; i < 3; i++) {
            const x = px + 10 + i * 13, y = py + 30 - (i % 2) * 8;
            ctx.fillStyle = '#e8dcc8'; ctx.fillRect(x - 1.5, y - 6, 3, 8);
            ellipse(ctx, x, y - 7, 7, 4, `rgba(${i === 1 ? '155,231,255' : '182,255,158'},${g})`);
        }
    },
    drawCrystal(ctx, px, py, time, v) {
        const g = 0.6 + Math.sin(time * 1.5 + v) * 0.25;
        ctx.fillStyle = `rgba(160,120,255,${g})`;
        for (const [ox, h] of [[14, 30], [24, 38], [34, 26]]) { ctx.beginPath(); ctx.moveTo(px + ox - 5, py + 42); ctx.lineTo(px + ox, py + 42 - h); ctx.lineTo(px + ox + 5, py + 42); ctx.closePath(); ctx.fill(); }
    },
    drawRubble(ctx, px, py, v) {
        for (let i = 0; i < 5; i++) circle(ctx, px + 8 + ((v >> i) % 32), py + 10 + ((v >> (i + 3)) % 30), 9 + (i % 3) * 2, ['#5a4a3e', '#6a5848', '#4a3c32'][i % 3]);
    },
    drawLadder(ctx, px, py, time) {
        ctx.fillStyle = 'rgba(255,220,150,0.12)'; ctx.fillRect(px + 8, py - 30, 80, 40);          // a little daylight from up top
        ctx.fillStyle = '#7a5a3a'; ctx.fillRect(px + 22, py - 10, 5, TILE + 10); ctx.fillRect(px + 68, py - 10, 5, TILE + 10);
        for (let i = 0; i < 4; i++) ctx.fillRect(px + 22, py - 4 + i * 14, 51, 4);
        outlinedText(ctx, 'UP TO THE SURFACE', px + TILE, py - 14 + Math.sin(time * 3) * 2, 11, '#ffe9b0');
    },
    drawHole(ctx, px, py, t, time) {
        const w = TILE * 2;
        if (t === 'N') {         // Uncle Doug's nap hole: a big tunnel going UP
            ellipse(ctx, px + w / 2, py + 26, 42, 26, '#0c0806');
            ctx.strokeStyle = '#5a4030'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(px + w / 2, py + 26, 42, 26, 0, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = 'rgba(255,230,160,0.12)'; ctx.beginPath(); ctx.ellipse(px + w / 2, py + 22, 26, 14, 0, 0, Math.PI * 2); ctx.fill();
            return;
        }
        const M = TUNNEL_MOUTHS[t];
        const down = t !== '2';      // caves 1 + 3 open in the SOUTH wall, cave 2 in the NORTH wall
        ctx.save();
        if (down) { ctx.translate(px + w / 2, py + TILE / 2); ctx.scale(1, -1); ctx.translate(-(px + w / 2), -(py + TILE / 2)); }
        ctx.fillStyle = '#5a4634';         // a rocky rim
        ctx.beginPath(); ctx.moveTo(px - 10, py + TILE); ctx.lineTo(px - 10, py + 14); ctx.quadraticCurveTo(px + w / 2, py - 34, px + w + 10, py + 14); ctx.lineTo(px + w + 10, py + TILE); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#050302';
        ctx.beginPath(); ctx.moveTo(px + 2, py + TILE); ctx.lineTo(px + 2, py + 18); ctx.quadraticCurveTo(px + w / 2, py - 18, px + w - 2, py + 18); ctx.lineTo(px + w - 2, py + TILE); ctx.closePath(); ctx.fill();
        ctx.restore();
        if (t === '1') { ctx.fillStyle = '#6fdc5a'; for (let i = 0; i < 4; i++) ctx.fillRect(px + 16 + i * 18, py + 6 + (i % 2) * 6, 4, 8 + ((time * 6 + i * 3) % 12)); }
        if (t === '2') { ctx.fillStyle = `rgba(120,100,255,${0.15 + Math.sin(time * 2) * 0.08})`; ctx.fillRect(px + 8, py + 10, w - 16, TILE - 10); }
        if (t === '3') { const b = Math.sin(time * 1.3) * 0.5 + 0.5; ctx.fillStyle = `rgba(255,170,90,${0.08 + b * 0.12})`; ctx.fillRect(px + 8, py + 10, w - 16, TILE - 10); }
        outlinedText(ctx, M.name, px + w / 2, down ? py - 8 : py + TILE + 16, 13, '#ffe9b0');
    },
    drawCarving(ctx, px, py, time) {
        // a fire-breathing dog, scratched into the rock a LONG time ago
        ctx.save(); ctx.translate(px + 24, py + 30);
        ctx.strokeStyle = 'rgba(230,200,150,0.75)'; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-14, 4); ctx.lineTo(4, 4); ctx.lineTo(8, -4); ctx.lineTo(14, -4); ctx.lineTo(12, -10); ctx.lineTo(6, -8); ctx.lineTo(-10, -6); ctx.closePath();   // body + head
        ctx.moveTo(-12, 4); ctx.lineTo(-12, 12); ctx.moveTo(2, 4); ctx.lineTo(2, 12); ctx.moveTo(-14, -2); ctx.lineTo(-20, -10);
        ctx.stroke();
        ctx.strokeStyle = `rgba(255,150,60,${0.5 + Math.sin(time * 3) * 0.2})`;
        ctx.beginPath(); ctx.moveTo(15, -6); ctx.lineTo(23, -10); ctx.moveTo(15, -5); ctx.lineTo(24, -4); ctx.moveTo(15, -4); ctx.lineTo(22, 2); ctx.stroke();
        ctx.fillStyle = 'rgba(90,140,60,0.5)'; ctx.fillRect(-18, 8, 6, 3); ctx.fillRect(10, -14, 5, 3);       // moss in the cracks
        ctx.restore();
    },
};

const TUNNEL_AREA = {
    node: 'entrance', map: 'tunnels', look: 'cave', noEmbers: true, noNudge: false,
    music: 'wander',
    setup(game) {
        const L = game.level = new Level(TUNNELS_1, TUNNEL_THEME);
        const pr = game.progress, open = (id) => pr.done[id] || SETTINGS.unlockEverything;
        const S = game.tun = { gates: [], snore: [], mouths: {}, folks: {} };
        for (const m of L.monsterSpawns) {
            const tx = Math.floor(m.x / TILE), ty = Math.floor(m.y / TILE);
            if (TUNNEL_GATES[m.kind]) { S.gates.push({ tx, ty, x: m.x, y: m.y, needs: TUNNEL_GATES[m.kind] }); if (!open(TUNNEL_GATES[m.kind])) L.tiles[ty][tx] = 'o'; }
            else if (m.kind === 'z') S.snore.push({ x: m.x, y: m.y });
            else if (m.kind === 'M') game.npcs.push(S.folks.mole = new CaveFolk(m.x, m.y, 'mole', drawMole));
            else if (m.kind === 'R') game.npcs.push(S.folks.shale = new CaveFolk(m.x, m.y, 'shale', drawShale));
            else if (m.kind === 'S') {
                // Lumbert moves about one inch every time you come back
                const sn = new CaveFolk(m.x + Math.min(40, (pr.snailInches || 0) * 2), m.y, 'snail', drawSnail);
                game.npcs.push(S.folks.snail = sn);
            }
        }
        for (const ch of ['1', '2', '3', 'N', 'L']) { const list = findTiles(L, ch); if (list.length) S.mouths[ch] = tilesCenter(list); }
        S.carving = tilesCenter(findTiles(L, 'K'));
        S.nook = { x: 42.5 * TILE, y: 12 * TILE };
        // where you come in
        const spot = { entrance: ['L', 1.3], caves: ['1', -1.1], scary: ['2', 1.4], tailcave: ['3', -1.1], exit: ['N', 1.6] }[game.entry] || ['L', 1.3];
        const at = S.mouths[spot[0]];
        L.playerStart = { x: at.x, y: at.y + TILE * spot[1] };
        game.campCheckpoint = L.playerStart;
        game.pickups = L.pickupSpawns.filter((p) => !(pr.tunnelLoot || []).includes(`${p.x},${p.y}`)).map((p) => {
            const k = makePickup(p.type, p.x, p.y, true), id = `${p.x},${p.y}`;
            let taken = false;      // the moment you grab it, remember it (so it doesn't come back)
            Object.defineProperty(k, 'taken', { get: () => taken, set: (v) => { taken = v; if (v) { pr.tunnelLoot = pr.tunnelLoot || []; if (!pr.tunnelLoot.includes(id)) pr.tunnelLoot.push(id); } } });
            return k;
        });
    },
    onEnter(game) {
        const pr = game.progress;
        pr.snailInches = (pr.snailInches || 0) + 1;
        if (!pr.seen.tunnelsArrive) {
            pr.seen.tunnelsArrive = true;
            Dialog.start(STORY.tunnelsArrive, () => game.showBanner('THE SECRET TUNNELS', 'Three caves between you and the way out', 3));
        } else game.showBanner('THE SECRET TUNNELS', this.goal(game), 2.5);
    },
    retry(game) { game.enterArea('tunnels', game.entry || 'entrance'); return true; },

    update(game, dt) {
        const pr = game.progress, p = game.player, S = game.tun, L = game.level;
        // a sleepy uncle in the ceiling: little rumbles now and then
        if (pr.seen.beatSnore && !pr.done.tailcave) {
            S.rumbleT = (S.rumbleT || 6) - dt;
            if (S.rumbleT <= 0) { S.rumbleT = rand(7, 12); game.shake = Math.max(game.shake, 4); Sound.play('snore'); FloatText.add(p.x + rand(-120, 120), p.y - 140, '*snnnorrre*', '#e8c89a', 16); }
        }
        if (game.cinematic || Dialog.active || Choice.active) return;
        game.prompt = null;
        const near = (s, r) => s && dist(s, p) < r;

        // ---- the old Tunnel Map scenes, right where they happen ----
        if (!pr.seen.beatCarving && near(S.carving, 130) && p.y < 14 * TILE) {
            pr.seen.beatCarving = true;
            for (const a of game.allies) a.teleportTo(p);
            Dialog.start(STORY.beatCarving, () => { readCarvingDone(game, 'carving1'); game.showBanner('ANCIENT CARVING FOUND!', `Carvings found: ${(pr.carvings || []).length}`, 3); game.save(); });
            return;
        }
        if (!pr.seen.beatSnore && pr.done.scary && S.snore.some((z) => near(z, 70))) {
            pr.seen.beatSnore = true;
            game.shake = 14; Sound.play('rumble'); Sound.play('snore');
            for (let i = 0; i < 10; i++) dust(p.x + rand(-200, 200), p.y + rand(-150, 50), 4);
            Dialog.start(STORY.beatSnore, () => game.save());
            return;
        }
        // (new) little moments
        for (const [ch, story, ok] of [['1', 'tunnelMouth1', !pr.done.caves], ['2', 'tunnelMouth2', pr.done.caves && !pr.done.scary && pr.party.includes('lizard')], ['3', 'tunnelMouth3', pr.done.scary && !pr.done.tailcave && pr.party.includes('lizard')]]) {
            if (ok && !pr.seen[story] && near(S.mouths[ch], 230)) { pr.seen[story] = true; Dialog.start(STORY[story]); return; }
        }
        if (!pr.seen.tunnelNook && near(S.nook, 110)) { pr.seen.tunnelNook = true; Dialog.start(STORY.tunnelNook); return; }

        // ---- talking ----
        for (const n of game.npcs) {
            if (dist(n, p) > (n.who === 'snail' ? 80 : 64)) continue;
            game.prompt = { x: n.x, y: n.y - 56, text: n.who === 'shale' ? 'ENTER = pebbles!' : 'ENTER = talk' };
            if (Input.hit('enter')) this.talkTo(game, n);
            return;
        }
        // ---- the ancient carving (look again any time) ----
        if (pr.seen.beatCarving && near({ x: S.carving.x + TILE, y: S.carving.y }, 70)) {
            game.prompt = { x: S.carving.x + 20, y: S.carving.y - 40, text: 'ENTER = look at the carving' };
            if (Input.hit('enter')) Dialog.start(STORY.tunnelCarvingAgain);
            return;
        }
        // ---- rubble ----
        for (const gt of S.gates) {
            if (L.tiles[gt.ty][gt.tx] !== 'o' || !near(gt, 80)) continue;
            game.prompt = { x: gt.x, y: gt.y - 50, text: `Blocked! Beat ${TUNNEL_NAMES[gt.needs]} first.` };
            if (Input.hit('enter')) Dialog.start(STORY.tunnelRubble);
            return;
        }
        // ---- the caves ----
        for (const ch of ['1', '2', '3']) {
            const M = TUNNEL_MOUTHS[ch], at = S.mouths[ch];
            if (!near(at, 70)) continue;
            game.prompt = { x: at.x, y: at.y - 60, text: `ENTER = go into ${M.name}` + (pr.done[M.area] ? ' (done!)' : '') };
            if (Input.hit('enter')) { game.save(); Sound.play('gate'); game.enterArea(M.area); }
            return;
        }
        // ---- the ladder home ----
        if (near(S.mouths.L, 80)) {
            game.prompt = { x: S.mouths.L.x, y: S.mouths.L.y - 40, text: 'ENTER = climb up (Granny + the Underground Home)' };
            if (Input.hit('enter')) { pr.mapId = 'surface'; pr.mapNode = 'tunnels'; game.save(); Sound.play('gate'); game.areaId = null; game.goToMap(); }
            return;
        }
        // ---- the way out: Uncle Doug's nap hole ----
        if (near(S.mouths.N, 80)) {
            game.prompt = { x: S.mouths.N.x, y: S.mouths.N.y - 30, text: 'ENTER = climb up the nap hole... to THE WIDE OPEN!' };
            if (Input.hit('enter')) {
                if (!pr.seen.caveFinale) {
                    const sendoff = pr.seen.dougSendoff ? [] : STORY.dougSendoff;
                    pr.seen.dougSendoff = true;
                    Dialog.start([...sendoff, ...STORY.caveFinale], () => { pr.seen.caveFinale = true; game.save(); Sound.play('gate'); game.enterArea('wideopen'); });
                } else { game.save(); Sound.play('gate'); game.enterArea('wideopen'); }
            }
        }
    },

    talkTo(game, n) {
        const pr = game.progress;
        if (n.who === 'mole') {
            if (!pr.seen.moleMeet) { pr.seen.moleMeet = true; Dialog.start(STORY.moleMeet); return; }
            Dialog.start(STORY[pr.done.tailcave ? 'moleAfterTail' : pr.seen.beatSnore ? 'moleAfterSnore' : 'moleBefore']);
        } else if (n.who === 'snail') {
            if (!pr.seen.snailMeet) { pr.seen.snailMeet = true; Dialog.start(STORY.snailMeet); return; }
            Dialog.start(STORY[pr.seen.caveFinale ? 'snailLate' : 'snailAgain']);
        } else if (n.who === 'shale') {
            const first = !pr.seen.shaleMeet;
            pr.seen.shaleMeet = true;
            Dialog.start(STORY[first ? 'shaleMeet' : 'shaleHi'], () => this.pebbleShop(game));
        }
    },

    pebbleShop(game) {
        const pr = game.progress;
        const opts = [];
        if (!pr.glowPebble) opts.push({ label: `The GLOW PEBBLE (${GLOW_PEBBLE_PRICE} coins): more light in the Shivering Dark`, fn: () => {
            if (pr.coins < GLOW_PEBBLE_PRICE) { Sound.play('nope'); Dialog.start(STORY.shaleBroke); return; }
            pr.coins -= GLOW_PEBBLE_PRICE; pr.glowPebble = true; game.save(); Sound.play('buy');
            Dialog.start(STORY.shaleBuyGlow, () => { Sound.play('powerup'); game.showBanner('YOU GOT THE GLOW PEBBLE!', 'Your light is MUCH bigger in the Shivering Dark.', 4); });
        } });
        opts.push({ label: 'A Very Good Pebble (1 coin)', fn: () => {
            if (pr.coins < 1) { Sound.play('nope'); Dialog.start(STORY.shaleBroke); return; }
            pr.coins -= 1; pr.pebbles = (pr.pebbles || 0) + 1; game.save(); Sound.play('coin');
            Dialog.start(STORY[pr.pebbles > 1 ? 'shaleBuyPlainMore' : 'shaleBuyPlain']);
        } });
        opts.push({ label: 'Just looking', fn: () => {} });
        Choice.open(`SHALE'S PEBBLES  (you have ${pr.coins} coins)`, opts);
    },

    drawOverlay(ctx, game) {
        // the tunnels are dim, with soft light around you and the glowing stuff
        ctx.fillStyle = 'rgba(10,6,4,0.12)'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        game.drawVignette();
    },
    goal(game) {
        const pr = game.progress;
        if (!pr.done.caves) return 'Cave 1: THE DRIPPY CAVES (east)';
        if (!pr.done.scary) return 'Cave 2: THE SHIVERING DARK (up the north passage)';
        if (!pr.done.tailcave) return 'Cave 3: THE RUMBLY CAVERNS (east, then down)';
        return 'THE WAY OUT: Uncle Doug\'s nap hole (north-east)';
    },
    drawHud(ctx, game) {
        const pr = game.progress, S = game.tun;
        const target = !pr.done.caves ? S.mouths['1'] : !pr.done.scary ? S.mouths['2'] : !pr.done.tailcave ? S.mouths['3'] : S.mouths.N;
        if (target && !Dialog.active) drawPointer(ctx, game, target, 'next', '#ffe9b0');
    },
};
AREAS.tunnels = TUNNEL_AREA;
