// ============================================================
//  POST.JS - POST OFFICES in every big town!
//
//  Granny's letters (and soup) get FORWARDED: walk up to ANY post
//  office's clerk and they'll hand over whatever is waiting in
//  P.O. Box 9. (Pell's office in Burrowtown still works too.)
//
//  DUSTIN the mail carrier follows his route around the world.
//  He's parked outside the post office of the newest town you've
//  reached, with his silly little mail truck.
//
//  (After the capital there's no going back, so no mail after that.)
// ============================================================

// where each post office sits: x, y = the top-left tile of its spot
// (the building takes 3 tiles across + 2 down; the clerk stands out front; the truck parks on the right)
const POST_OFFICES = {
    mountain:   { x: 15, y: 44, clerk: 'birch', look: 'cabin' },
    clockville: { x: 6, y: 28, clerk: 'tock', look: 'clock' },
    harbor:     { x: 13, y: 23, clerk: 'sal', look: 'dock' },
    resort:     { x: 6, y: 22, clerk: 'prue', look: 'fancy' },
    hush:       { x: 7, y: 21, clerk: 'wen', look: 'hush' },
};

// which post office Dustin is at right now (null = not on the post office route yet)
function dustinStop(pr) {
    if (!pr.seen.clockRumor) return null;            // (still stuck at the Snowcap Inn)
    if (!pr.done.clockville) return 'wideopen';      // the end of his route: Burrowtown
    if (!pr.done.harbor) return 'clockville';
    if (!pr.done.resort) return 'harbor';
    if (!pr.done.hush) return 'resort';
    return 'hush';
}
function dustinStage(pr) { return !pr.done.clockville ? 'dustinB1' : !pr.done.harbor ? 'dustinB2' : !pr.done.resort ? 'dustinB3' : !pr.done.hush ? 'dustinB4' : 'dustinB5'; }

Object.assign(SPEAKERS, {
    birch: { name: 'Postmaster Birch', look: { skin: '#f2c18d', hair: '#8a5a3a', hairStyle: 'short', outfit: 'jacket', shirt: '#a83a3a', accent: '#f2efe6', pants: '#3a3a4a', shoes: '#2b1d12', hat: 'beanie', hatColor: '#2f80ed', mustache: '#8a5a3a' } },
    tock:  { name: 'Clerk Tock', look: { skin: '#e0ac7e', hair: '#2b1d12', hairStyle: 'short', outfit: 'jacket', shirt: '#3a4a6a', accent: '#ffd23f', pants: '#2a2a3a', shoes: '#111', hat: 'none', glasses: true } },
    sal:   { name: 'Soggy Sal', look: { skin: '#c68642', hair: '#d8d8d8', hairStyle: 'curly', outfit: 'jacket', shirt: '#ffd23f', accent: '#2f80ed', pants: '#2a3a5a', shoes: '#111', hat: 'none' } },
    prue:  { name: 'Prue (Resort Mail Desk)', look: { skin: '#ffdbb5', hair: '#c0392b', hairStyle: 'bun', outfit: 'jacket', shirt: '#ffffff', accent: '#c9a227', pants: '#1f1f3a', shoes: '#111', hat: 'none' } },
    wen:   { name: 'Wen (whispering)', look: { skin: '#8d5524', hair: '#1b1b1b', hairStyle: 'long', outfit: 'hoodie', shirt: '#3a3a4a', accent: '#7a7a8a', pants: '#2a2a2a', shoes: '#111', hat: 'none' } },
});

Object.assign(STORY, {
    // ---- MOUNTAIN: a log cabin with snow on the roof ----
    birchHi: [
        ['birch', 'Mt. Mushroom Post Office! Mail\'s slow up here. Snow. Fire. Snow ON fire.'],
        ['birch', 'But it gets there. Box 9? Your mail gets forwarded to any post office you walk into. Pell set it all up.'],
    ],
    birchLetter: [['birch', 'Box 9! Got one for you. Still warm. Either it\'s the soup, or it\'s the sky.']],
    birchSoup: [['birch', 'No letter today, but a jar of soup came up the mountain. Wrapped in a mitten.'], ['narrator', 'Your HEALING SOUP is filled back up!']],
    birchNone: [['birch', 'Nothing yet. Bundle up. Even the fire\'s cold up here.']],
    // ---- CLOCKVILLE: a clerk who stamps the EXACT time on everything ----
    tockHi: [
        ['tock', 'Clockville Post Office. Every letter gets stamped with the exact time it arrives.'],
        ['tock', '*STAMP* 7:42. *STAMP* 7:42. *STAMP*... 7:42.'],
        ['hero', 'They all say 7:42.'],
        ['tock', 'Yes. Very punctual town. ...I try not to think about it.'],
    ],
    tockLetter: [['tock', 'Box 9, forwarded. Arrived at 7:42. *STAMP* Naturally.']],
    tockSoup: [['tock', 'One jar of soup for Box 9. Arrived at... you can guess.'], ['narrator', 'Your HEALING SOUP is filled back up!']],
    tockNone: [['tock', 'Nothing for Box 9 yet. Check back at 7:42. ...It\'s always 7:42.']],
    // ---- HARBOR TOWN: everything is a little bit wet ----
    salHi: [
        ['sal', 'Harbor Town Post! Mind the puddle. And that puddle. Mind ALL the puddles.'],
        ['sal', 'Everything here comes in damp. I iron the letters dry. Takes ages.'],
        ['hero', 'You IRON the mail?'],
        ['sal', 'Somebody has to.'],
    ],
    salLetter: [['sal', 'Box 9! Ironed it myself. Only a LITTLE crispy.']],
    salSoup: [['sal', 'A jar of soup for Box 9. The jar\'s wet. The soup\'s fine.'], ['narrator', 'Your HEALING SOUP is filled back up!']],
    salNone: [['sal', 'Nothing yet. Just a postcard of a fish. Pretty sure it\'s for the fish.']],
    // ---- THE RESORT: a VERY fancy mail desk ----
    prueHi: [
        ['prue', 'Welcome to the Resort Mail Desk. Your correspondence is delivered on a silver tray.'],
        ['lizard', 'Ooh. Can I lick the tray?'],
        ['prue', '...Please don\'t lick the tray.'],
    ],
    prueLetter: [['prue', 'A letter for Box 9, forwarded with care. *places it on the silver tray*']],
    prueSoup: [['prue', 'A jar of homemade soup for Box 9. Very... rustic. *holds it at arm\'s length*'], ['narrator', 'Your HEALING SOUP is filled back up!']],
    prueNone: [['prue', 'Nothing for Box 9 at the moment. May I offer you a complimentary mint?']],
    // ---- HUSH CITY: a tiny post office where everyone whispers ----
    wenHi: [
        ['wen', '*whispering* Post office. Yes. We exist. Don\'t tell anyone.'],
        ['wen', '*whispering* No return addresses here. Nobody wants to be found.'],
        ['hero', '*whispering* Why are we whispering?'],
        ['wen', '*whispering* Everyone whispers. That\'s the rule.'],
    ],
    wenLetter: [['wen', '*whispering* Box 9. A letter. It smells like soup. Take it. Quickly.']],
    wenSoup: [['wen', '*whispering* Soup. For you. Shh.'], ['narrator', 'Your HEALING SOUP is filled back up!']],
    wenNone: [['wen', '*whispering* Nothing. Go. Be careful out there.']],
    // ---- DUSTIN, way out in Hush City (new: the last stop on his route) ----
    dustinB5: [
        ['dustin', 'Took me THREE days to find this place. It\'s not on any map.'],
        ['dustin', 'I asked a fella for directions. He just whispered "what place?" and walked off.'],
        ['dana', 'How did you find it, then?'],
        ['dustin', 'Followed the letters. Somebody always writes. Even here.'],
        ['dustin', 'Your Granny says to eat something green. And to come home in one piece.'],
    ],
    dustinLetter: [['dustin', 'Hold on, hold on! Box 9, special delivery. Hand-carried. Smells like soup, as usual.']],
    dustinSoup: [['dustin', 'No letter today. But your Granny sent soup. She ALWAYS sends soup.'], ['narrator', 'Your HEALING SOUP is filled back up!']],
    dustinRoute: [
        ['dustin', 'Rain or snow or a sky full of fire, the mail goes through!'],
    ],
});
const DUSTIN_SAYS = ['Rain or snow or a sky full of fire, the mail goes through!', 'Box 9 gets forwarded to every post office. Granny made SURE.', 'New stop, same truck. She pulls left now. And right.', 'My feet hurt. The GOOD kind of hurt.', 'I read the return address now. Every time.', 'Every post office on the map, that\'s my route. I know every pothole by name.', 'Beat you here! ...I always beat you here.'];
const DUSTIN_LOOK = SPEAKERS.dustin ? SPEAKERS.dustin.look : null;

const PostOffices = {
    // put the post office in this place (if it has one): block its tiles so you can't walk through it
    setup(game) {
        game.po = null;
        const P = POST_OFFICES[game.areaId], pr = game.progress;
        if (!P || !game.level || pr.done.capital) return;        // (no mail once you cross time)
        const L = game.level;
        L.blocked = L.blocked || new Set();
        for (let dx = 1; dx <= 3; dx++) for (let dy = 0; dy <= 1; dy++) L.blocked.add((P.x + dx) + ',' + (P.y + dy));
        const po = game.po = {
            P, x: (P.x + 2.5) * TILE, y: (P.y + 2) * TILE,
            clerk: { x: (P.x + 2.5) * TILE, y: (P.y + 2.55) * TILE, who: P.clerk },
            // (Dustin is the mailman at EVERY post office, once his route is open again)
            dustin: pr.seen.clockRumor ? { x: (P.x + 5.3) * TILE, y: (P.y + 1.9) * TILE } : null,
        };
        if (po.dustin) { L.blocked.add((P.x + 5) + ',' + (P.y + 1)); L.blocked.add((P.x + 6) + ',' + (P.y + 1)); }
    },
    // the building, the clerk and Dustin all get drawn in the right order with everybody else
    things(game) {
        const po = game.po;
        if (!po) return [];
        const out = [{ y: po.y - 1, draw: (ctx, time) => this.drawBuilding(ctx, po, time, game) },
            { y: po.clerk.y, draw: (ctx, time) => this.drawClerk(ctx, po, time, game) }];
        if (po.dustin && DUSTIN_LOOK) out.push({ y: po.dustin.y, draw: (ctx, time) => drawMailTruck(ctx, po.dustin.x, po.dustin.y, -1, time, false, DUSTIN_LOOK) });
        return out;
    },
    update(game) {
        const po = game.po, p = game.player, pr = game.progress;
        if (!po || !p || game.cinematic || Dialog.active || Choice.active || game.state !== 'play') return;
        const nearClerk = dist(p, po.clerk) < 60, nearDustin = po.dustin && dist(p, po.dustin) < 70;
        if (!nearClerk && !nearDustin) return;
        game.prompt = { x: nearClerk ? po.clerk.x : po.dustin.x, y: (nearClerk ? po.clerk.y : po.dustin.y) - 64, text: nearClerk ? 'ENTER = post office' : 'ENTER = talk to Dustin' };
        if (!Input.hit('enter')) return;
        if (nearDustin && !nearClerk) {
            this.dustinTalk(game, game.areaId);
            return;
        }
        this.visit(game, po.P.clerk);
    },
    // DUSTIN: he delivers Granny's letters himself, and catches you up on his route
    dustinTalk(game, where) {
        const pr = game.progress, L = WorldMap.newLetter(pr);
        if (L) {
            const lines = STORY[L.story].filter((l) => !(l[0] === 'narrator' && /back tunnel|basket/i.test(l[1])));
            Dialog.start([...STORY.dustinLetter, ...lines], () => { pr.seen[L.story] = true; if (L.soup || L.story === 'grannyNoteMountain') { pr.soup = Math.max(pr.soup, 3); Sound.play('heart'); } game.save(); });
            return;
        }
        const k = dustinStage(pr);
        if (!pr.seen[k] && (k !== 'dustinB1' || where === 'wideopen')) { Dialog.start(STORY[k], () => { pr.seen[k] = true; game.save(); }); return; }
        if (pr.seen.carePackage && pr.soup < 3) { Dialog.start(STORY.dustinSoup, () => { pr.soup = 3; game.save(); Sound.play('heart'); }); return; }
        Dialog.start([['dustin', pick(DUSTIN_SAYS)]]);
    },
    // the clerk: say hi the first time, then hand over Granny's letter (or soup)
    visit(game, c) {
        const pr = game.progress;
        const hi = !pr.seen[c + 'Hi'] ? STORY[c + 'Hi'] : [];
        pr.seen[c + 'Hi'] = true;
        const L = WorldMap.newLetter(pr);
        if (L) {
            const lines = STORY[L.story].filter((l) => !(l[0] === 'narrator' && /back tunnel|basket/i.test(l[1])));
            Dialog.start([...hi, ...STORY[c + 'Letter'], ...lines], () => { pr.seen[L.story] = true; if (L.soup || L.story === 'grannyNoteMountain') { pr.soup = Math.max(pr.soup, 3); Sound.play('heart'); } game.save(); });
            return;
        }
        if (pr.seen.carePackage && pr.soup < 3) { Dialog.start([...hi, ...STORY[c + 'Soup']], () => { pr.soup = 3; game.save(); Sound.play('heart'); }); return; }
        Dialog.start(hi.length ? hi : STORY[c + 'None'], () => game.save());
    },

    // ---------- DRAWING ----------
    drawBuilding(ctx, po, time, game) {
        const P = po.P, x = (P.x + 1) * TILE, y = P.y * TILE, w = 3 * TILE, h = 2 * TILE;
        const style = {
            cabin: { wall: '#7a4a2a', trim: '#5a341c', roof: '#f2f6ff', sign: '#2f80ed' },
            clock: { wall: '#b08a5a', trim: '#6a4a2a', roof: '#5a3a5a', sign: '#c9a227' },
            dock:  { wall: '#5a8aa8', trim: '#3a5a72', roof: '#c0392b', sign: '#2f80ed' },
            fancy: { wall: '#f2ede0', trim: '#c9a227', roof: '#2a7a6a', sign: '#c9a227' },
            hush:  { wall: '#3a3a44', trim: '#24242c', roof: '#2a2a30', sign: '#5a5a6a' },
        }[P.look];
        ellipse(ctx, x + w / 2, y + h + 4, w / 2 + 10, 10, 'rgba(0,0,0,0.3)');
        rrect(ctx, x, y + 14, w, h - 10, 4, style.wall);
        if (P.look === 'cabin') { ctx.fillStyle = style.trim; for (let i = 0; i < 6; i++) ctx.fillRect(x, y + 22 + i * 13, w, 2); }
        if (P.look === 'fancy') { ctx.fillStyle = style.trim; ctx.fillRect(x, y + 14, w, 4); ctx.fillRect(x, y + h, w, 4); }
        // the roof
        ctx.fillStyle = style.roof;
        ctx.beginPath(); ctx.moveTo(x - 12, y + 18); ctx.lineTo(x + w / 2, y - 26); ctx.lineTo(x + w + 12, y + 18); ctx.closePath(); ctx.fill();
        if (P.look === 'cabin') { ctx.fillStyle = '#c8d4e8'; ctx.fillRect(x - 12, y + 14, w + 24, 5); }          // snow
        if (P.look === 'clock') { circle(ctx, x + w / 2, y - 2, 13, '#f2efe6'); ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + w / 2, y - 2); ctx.lineTo(x + w / 2 + 6, y - 4); ctx.moveTo(x + w / 2, y - 2); ctx.lineTo(x + w / 2 - 2, y - 10); ctx.stroke(); }   // stuck at 7:42
        if (P.look === 'dock') { ctx.fillStyle = 'rgba(160,210,255,0.6)'; for (let i = 0; i < 4; i++) { const k = (time * 0.7 + i * 0.25) % 1; circle(ctx, x + 14 + i * 34, y + h + 4 + k * 8, 3 * (1 - k), 'rgba(160,210,255,0.6)'); } }   // drips
        // the service window + the sign
        rrect(ctx, x + w / 2 - 34, y + 46, 68, 38, 4, style.trim);
        ctx.fillStyle = P.look === 'hush' ? 'rgba(255,220,140,0.25)' : 'rgba(255,240,200,0.75)'; ctx.fillRect(x + w / 2 - 30, y + 50, 60, 30);
        ctx.fillStyle = style.trim; ctx.fillRect(x + w / 2 - 38, y + 82, 76, 6);                  // the counter
        rrect(ctx, x + w / 2 - 58, y + 20, 116, 20, 4, style.sign);
        outlinedText(ctx, P.look === 'hush' ? 'post office (shh)' : 'POST OFFICE', x + w / 2, y + 30, P.look === 'hush' ? 10 : 12, '#ffffff');
        // a blue mailbox by the door
        rrect(ctx, x + 6, y + h - 18, 18, 26, 5, '#2f80ed'); ctx.fillStyle = '#1d4a8a'; ctx.fillRect(x + 9, y + h - 12, 12, 3);
        // the little P.O. Box 9 glows when there's mail waiting
        const pr = game.progress;
        if (WorldMap.newLetter(pr) || (pr.seen.carePackage && pr.soup < 3)) {
            const g = 0.5 + Math.sin(time * 5) * 0.4;
            rrect(ctx, x + w - 32, y + 50, 22, 18, 3, `rgba(255,224,102,${g})`);
            outlinedText(ctx, '9', x + w - 21, y + 59, 11, '#5a3a1a');
        }
    },
    drawClerk(ctx, po, time, game) {
        const c = po.clerk, sp = SPEAKERS[po.P.clerk];
        drawPerson(ctx, c.x, c.y, sp.look, { facing: Math.PI / 2 });
        const pr = game.progress;
        if (WorldMap.newLetter(pr)) outlinedText(ctx, '!', c.x, c.y - 64 + Math.sin(time * 5) * 4, 26, '#ffe066');
        else if (!pr.seen[po.P.clerk + 'Hi']) outlinedText(ctx, '?', c.x, c.y - 62, 20, '#ffffff');
    },
};
