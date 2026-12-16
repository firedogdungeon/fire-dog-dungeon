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
        if (po.dustin && DUSTIN_LOOK) out.push({ y: po.dustin.y, draw: (ctx, time) => { drawMailTruck(ctx, po.dustin.x, po.dustin.y, -1, time, false, DUSTIN_LOOK); if (nextHolpidNote(game.progress)) outlinedText(ctx, '!', po.dustin.x, po.dustin.y - 70 + Math.sin(time * 5) * 4, 26, '#c8c8d0'); } });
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
        if (deliverHolpidNote(game, 'dustin')) return;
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
        if (postWaiting(pr)) {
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

// ============================================================
//  THE GREY ENVELOPES
//
//  Every so often DUSTIN (the mail carrier) has something else for you:
//  a plain grey envelope. He doesn't know where it came from. It was just in his bag.
//  One per talk. No stamp. No name. Inside, one drawing of the same
//  creature (a different way every time), and one word underneath:
//  "Holpid". Who's sending them? Nobody signs them. There's a little
//  purple smudge in the corner... (Nobody ever SAYS the word out loud.)
// ============================================================
const HOLPID_NOTES = [
    { id: 'spark',  when: (pr) => pr.seen.clockRumor, lines: [
        ['narrator', 'Inside: a drawing of one tiny spark. Under it, one word, in purple-black ink.'],
        ['lizard', 'Somebody mailed us a DOT.'],
        ['dana', 'No stamp. Nobody mails anything without a stamp. Somebody slipped it into his bag.'],
        ['hero', 'Who would send us a spark?'],
        ['dog', '*sniffs the paper* ...*low growl*'] ] },
    { id: 'candle', when: (pr) => pr.seen.clockRumor && (pr.holpidNotes || []).includes('spark'), lines: [
        ['narrator', 'Another grey envelope. Same ink. Same one word.'],
        ['lizard', 'It has EYES now. I liked it better when it was a dot.'],
        ['dana', 'Somebody knows which post office we\'re going to walk into. Before we do.'] ] },
    { id: 'raf',    when: (pr) => pr.done.clockville, lines: [
        ['narrator', 'Another one. This drawing is... a lot.'],
        ['jupiter', 'Whoever drew this has SEEN it. You don\'t make up a face like that.'],
        ['lizard', 'Why does it have so many eyes on its LEGS?'],
        ['dana', 'Someone wants us scared.'],
        ['lizard', 'Well, it\'s WORKING.'] ] },
    { id: 'real',   when: (pr) => pr.done.harbor, lines: [
        ['narrator', 'Another grey envelope. This one is drawn so carefully you can almost feel the heat coming off the page.'],
        ['jupiter', 'They\'re getting better at drawing.'],
        ['dana', 'Or they\'re getting closer to whatever that is.'],
        ['hero', '*folds it up* ...Let\'s keep moving.'] ] },
    { id: 'giant',  when: (pr) => pr.done.resort, lines: [
        ['narrator', 'Another one. A tiny town at the bottom of the page. A little dog in the street. And above them... that.'],
        ['dog', '*whimper*'],
        ['hero', 'Leave him out of this.'],
        ['lizard', 'I\'m going to hang this one upside down. Then it\'s just a weird hat.'] ] },
    { id: 'dog',    when: (pr) => pr.done.hush, lines: [
        ['narrator', 'Another grey envelope. Just fire, this time. But the fire is sitting like... a dog.'],
        ['doc', 'The paper is warm. STILL warm. Days after it was mailed.'],
        ['jupiter', 'That\'s magic.'],
        ['doc', '...Or a very good envelope.'],
        ['lizard', 'Wait. Is that... Sparky?'],
        ['dana', 'It\'s fire. Fire makes all kinds of shapes.'],
        ['dog', '*looks at the drawing for a long, long time*'] ] },
    { id: 'calm',   when: (pr) => pr.seen.lakeCamp, lines: [
        ['narrator', 'One more grey envelope. The drawing inside is... asleep.'],
        ['jupiter', 'Huh. It\'s not scary at all.'],
        ['dana', 'That\'s what makes it scary.'],
        ['narrator', 'You fold it up and put it with the others.'] ] },
];
function nextHolpidNote(pr) {
    if (!pr || pr.done.capital) return null;
    const got = pr.holpidNotes || [];
    return HOLPID_NOTES.find((n) => !got.includes(n.id) && n.when(pr)) || null;
}
// is anything waiting in Box 9? (a letter from Granny, or soup.) The grey envelopes come from DUSTIN.
function postWaiting(pr) { return !!(pr && (WorldMap.newLetter(pr) || (pr.seen.carePackage && pr.soup < 3))); }
// hand over the next grey envelope (who = whoever's behind the counter: they just shrug)
function deliverHolpidNote(game, who, hi = []) {
    const pr = game.progress, N = nextHolpidNote(pr);
    if (!N) return false;
    const inParty = (w) => ['hero', 'dog', 'narrator'].includes(w) || pr.party.includes(w);
    const open = [[who, pick(['Oh! And this. Grey envelope. No stamp, no name... I didn\'t pick it up anywhere. It was just in my bag.', 'Another one of THESE. Was in my bag when I opened it this morning. I\'ve checked every pocket. No idea how they get in there.', 'Grey envelope again. Bottom of my bag. I don\'t remember putting it there. I never do.'])]];
    const lines = [...hi, ...open, ...N.lines.filter(([w]) => inParty(w))];
    const from = hi.length + 1;                      // (the envelope when they hand it over, then the drawing inside)
    game.notePic = (ctx, time) => { if (Dialog.i >= from - 1) drawHolpidNote(ctx, time, N.id, Dialog.i < from); };
    Dialog.start(lines, () => {
        game.notePic = null;
        pr.holpidNotes = [...(pr.holpidNotes || []), N.id];
        game.save();
    });
    return true;
}

// ---- the drawings ----
function drawHolpidNote(ctx, time, id, envelope) {
    const W = VIEW_W, cx = W / 2;
    ctx.fillStyle = 'rgba(8,4,12,0.78)'; ctx.fillRect(0, 0, W, VIEW_H);
    if (envelope) {                                   // just the envelope: plain grey, no stamp, a purple smudge on the flap
        ctx.save(); ctx.translate(cx, 230); ctx.rotate(-0.04);
        rrect(ctx, -170, -100, 340, 200, 6, '#8a8a90');
        ctx.fillStyle = '#7a7a80'; ctx.beginPath(); ctx.moveTo(-170, -100); ctx.lineTo(0, 20); ctx.lineTo(170, -100); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2; ctx.stroke();
        holpidSmudge(ctx, 0, 14, 1.2);
        ctx.restore();
        return;
    }
    ctx.save(); ctx.translate(cx, 214); ctx.rotate(-0.025);
    rrect(ctx, -176, -196, 352, 392, 4, '#efe9dc');                  // the paper
    ctx.fillStyle = 'rgba(120,100,70,0.08)'; ctx.fillRect(-176, -196, 352, 6);
    const box = { x: -146, y: -170, w: 292, h: 290 };
    ctx.save(); ctx.beginPath(); ctx.rect(box.x, box.y, box.w, box.h); ctx.clip();
    HOLPID_ART[id](ctx, box, time);
    ctx.restore();
    // the one word, in shaky purple-black ink
    ctx.save(); ctx.translate(0, 162); ctx.rotate(0.03);
    ctx.font = 'italic bold 40px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#2a1a3a'; ctx.fillText('Holpid', 0, 0);
    ctx.restore();
    holpidSmudge(ctx, 142, 168, 0.8);
    ctx.restore();
}
function holpidSmudge(ctx, x, y, s) {               // a faint purple thumbprint
    for (let i = 0; i < 5; i++) { ctx.strokeStyle = `rgba(110,60,160,${0.28 - i * 0.04})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(x, y, (4 + i * 3) * s, (6 + i * 3.6) * s, 0.3, 0, Math.PI * 2); ctx.stroke(); }
}
function holpidImg(k) { return typeof HOLPID_IMG !== 'undefined' && HOLPID_IMG[k] && HOLPID_IMG[k].complete && HOLPID_IMG[k].naturalWidth > 0 ? HOLPID_IMG[k] : null; }
// fill the box with Raf's drawing (keeping its shape). k = 'angry' | 'calm'
function holpidFit(ctx, box, k, scale = 1, dy = 0) {
    const im = holpidImg(k);
    if (!im) return false;
    const h = box.h * 0.96 * scale, w = h * HOLPID_ASPECT;
    ctx.drawImage(im, box.x + box.w / 2 - w / 2, box.y + box.h - h + dy, w, h);
    return true;
}
// one flame tongue (for the "real" one and the dog-shaped one)
function holpidTongue(ctx, x, y, w, h, lean, a) {
    const g = ctx.createLinearGradient(x, y, x, y - h);
    g.addColorStop(0, `rgba(255,240,180,${a})`); g.addColorStop(0.35, `rgba(255,160,40,${a})`); g.addColorStop(0.75, `rgba(220,50,20,${a * 0.8})`); g.addColorStop(1, 'rgba(120,20,10,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(x - w / 2, y);
    ctx.quadraticCurveTo(x - w / 2 + lean * 0.3, y - h * 0.6, x + lean, y - h);
    ctx.quadraticCurveTo(x + w / 2 + lean * 0.3, y - h * 0.6, x + w / 2, y);
    ctx.closePath(); ctx.fill();
}
const HOLPID_ART = {
    // 1. one tiny spark, all alone on a big empty page
    spark(ctx, b, t) {
        const x = b.x + b.w / 2, y = b.y + b.h / 2 + 10;
        ctx.strokeStyle = '#e87a1a'; ctx.lineWidth = 2;
        for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + 0.2; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 8, y + Math.sin(a) * 8); ctx.lineTo(x + Math.cos(a) * (i % 2 ? 13 : 17), y + Math.sin(a) * (i % 2 ? 13 : 17)); ctx.stroke(); }
        circle(ctx, x, y, 6, '#f2a42a'); circle(ctx, x, y, 3, '#ffe27a');
    },
    // 2. a candle flame... with eyes, and a frown
    candle(ctx, b, t) {
        const x = b.x + b.w / 2, base = b.y + b.h - 10;
        rrect(ctx, x - 22, base - 120, 44, 120, 4, '#f6f0d8'); ctx.strokeStyle = '#6a5a40'; ctx.lineWidth = 2; ctx.strokeRect(x - 22, base - 120, 44, 120);
        ctx.fillStyle = '#f6f0d8'; ctx.beginPath(); ctx.ellipse(x - 10, base - 110, 6, 14, 0, 0, 7); ctx.fill(); ctx.stroke();      // a drip
        ctx.strokeStyle = '#2a2a2a'; ctx.beginPath(); ctx.moveTo(x, base - 120); ctx.lineTo(x, base - 132); ctx.stroke();
        const fy = base - 130;
        ctx.fillStyle = '#f2a42a'; ctx.beginPath(); ctx.moveTo(x, fy - 120); ctx.quadraticCurveTo(x + 52, fy - 40, x + 30, fy - 4); ctx.quadraticCurveTo(x, fy + 10, x - 30, fy - 4); ctx.quadraticCurveTo(x - 52, fy - 40, x, fy - 120); ctx.fill();
        ctx.fillStyle = '#ffe27a'; ctx.beginPath(); ctx.ellipse(x, fy - 30, 16, 26, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#2a1a3a'; ctx.beginPath(); ctx.ellipse(x - 12, fy - 52, 5, 7, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x + 12, fy - 52, 5, 7, 0, 0, 7); ctx.fill();
        ctx.strokeStyle = '#2a1a3a'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x - 20, fy - 66); ctx.lineTo(x - 6, fy - 60); ctx.moveTo(x + 20, fy - 66); ctx.lineTo(x + 6, fy - 60); ctx.stroke();   // angry eyebrows
        ctx.beginPath(); ctx.arc(x, fy - 22, 9, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();                                                         // frown
    },
    // 3. EXACTLY how Raf drew him
    raf(ctx, b, t) { if (!holpidFit(ctx, b, 'angry')) HOLPID_ART.real(ctx, b, t); },
    // 4. a "realistic" fire monster: smoke, layers of flame, two white-hot eyes
    real(ctx, b, t) {
        const sm = ctx.createLinearGradient(0, b.y, 0, b.y + b.h); sm.addColorStop(0, '#1b1612'); sm.addColorStop(1, '#3a2418');
        ctx.fillStyle = sm; ctx.fillRect(b.x, b.y, b.w, b.h);
        const cx = b.x + b.w / 2, base = b.y + b.h;
        let s = 7; const R = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 46; i++) {
            const k = R(), x = cx + (k - 0.5) * 230 * (1 - R() * 0.3), h = 120 + R() * 170 - Math.abs(k - 0.5) * 160;
            holpidTongue(ctx, x, base + 10, 30 + R() * 50, h, (R() - 0.5) * 50 + Math.sin(t * 3 + i) * 8, 0.35);
        }
        ctx.globalCompositeOperation = 'source-over';
        // shoulders + head: darker, smouldering
        ctx.fillStyle = 'rgba(60,15,8,0.55)'; ctx.beginPath(); ctx.ellipse(cx, base - 150, 70, 60, 0, 0, 7); ctx.fill();
        for (const sd of [-1, 1]) {
            ctx.globalCompositeOperation = 'lighter'; circle(ctx, cx + sd * 26, base - 158, 18, 'rgba(255,240,200,0.35)'); ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = '#fffbe8'; ctx.beginPath(); ctx.ellipse(cx + sd * 26, base - 158, 13, 5, sd * -0.35, 0, 7); ctx.fill();
        }
        for (let i = 0; i < 14; i++) { const q = (t * 0.3 + i / 14) % 1; circle(ctx, cx + Math.sin(i * 7) * 120, base - q * b.h, 1.5, `rgba(255,190,90,${1 - q})`); }   // embers
    },
    // 5. HUGE, over a tiny town (and a tiny dog in the street)
    giant(ctx, b, t) {
        const g = ctx.createLinearGradient(0, b.y, 0, b.y + b.h); g.addColorStop(0, '#c0582a'); g.addColorStop(1, '#ffb070');
        ctx.fillStyle = g; ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.save(); ctx.globalAlpha = 0.85;
        if (!holpidFit(ctx, b, 'angry', 1.5, 150)) HOLPID_ART.real(ctx, b, t);
        ctx.restore();
        const gy = b.y + b.h - 26;
        ctx.fillStyle = '#1b1210';
        for (let i = 0; i < 9; i++) { const x = b.x + 6 + i * 32, h = 14 + (i * 7) % 12; ctx.fillRect(x, gy - h, 24, h + 26); ctx.beginPath(); ctx.moveTo(x - 2, gy - h); ctx.lineTo(x + 12, gy - h - 10); ctx.lineTo(x + 26, gy - h); ctx.fill(); }
        ctx.fillRect(b.x, gy + 8, b.w, 20);
        // the little dog in the street (just a few lines)
        const dx = b.x + b.w / 2 + 6, dy = gy + 6;
        ctx.fillStyle = '#efe9dc'; ctx.fillRect(dx - 7, dy - 6, 14, 6); circle(ctx, dx + 8, dy - 8, 4, '#efe9dc'); ctx.fillRect(dx - 6, dy, 2, 4); ctx.fillRect(dx + 4, dy, 2, 4);
    },
    // 6. fire... sitting like a dog
    dog(ctx, b, t) {
        const cx = b.x + b.w / 2 - 10, base = b.y + b.h - 6;
        ctx.save();
        ctx.beginPath();                              // a sitting dog: back, head, ear, snout, chest, front legs
        ctx.moveTo(cx - 90, base); ctx.quadraticCurveTo(cx - 110, base - 90, cx - 50, base - 140);
        ctx.quadraticCurveTo(cx - 20, base - 170, cx + 10, base - 190); ctx.lineTo(cx + 4, base - 232); ctx.lineTo(cx + 34, base - 206);
        ctx.quadraticCurveTo(cx + 60, base - 214, cx + 92, base - 196); ctx.quadraticCurveTo(cx + 96, base - 180, cx + 60, base - 172);
        ctx.quadraticCurveTo(cx + 54, base - 120, cx + 50, base - 60); ctx.lineTo(cx + 54, base); ctx.closePath();
        ctx.clip();
        const g = ctx.createLinearGradient(0, base, 0, base - 240); g.addColorStop(0, '#ffe9a0'); g.addColorStop(0.4, '#ff9a2a'); g.addColorStop(1, '#c0301a');
        ctx.fillStyle = g; ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 16; i++) holpidTongue(ctx, cx - 90 + i * 12, base + 6, 26, 80 + (i * 37) % 90 + Math.sin(t * 4 + i) * 10, Math.sin(t * 2 + i) * 10, 0.3);
        ctx.restore();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 7; i++) holpidTongue(ctx, cx - 60 + i * 20, base - 150 + Math.abs(i - 3) * 14, 14, 30 + Math.sin(t * 5 + i) * 6, 4, 0.35);    // little flames off its back
        ctx.globalCompositeOperation = 'source-over';
    },
    // 7. calm. Eyes closed. Asleep.
    calm(ctx, b, t) {
        const g = ctx.createRadialGradient(b.x + b.w / 2, b.y + b.h * 0.6, 10, b.x + b.w / 2, b.y + b.h * 0.6, b.w * 0.7);
        g.addColorStop(0, 'rgba(255,200,120,0.35)'); g.addColorStop(1, 'rgba(255,200,120,0)');
        ctx.fillStyle = g; ctx.fillRect(b.x, b.y, b.w, b.h);
        if (!holpidFit(ctx, b, 'calm', 0.92)) HOLPID_ART.candle(ctx, b, t);
        ctx.fillStyle = '#2a1a3a'; ctx.font = 'italic bold 18px Georgia, serif'; ctx.textAlign = 'center';      // a few little inked z's
        ctx.fillText('z', b.x + b.w - 70, b.y + 60); ctx.font = 'italic bold 24px Georgia, serif'; ctx.fillText('z', b.x + b.w - 50, b.y + 40); ctx.font = 'italic bold 32px Georgia, serif'; ctx.fillText('Z', b.x + b.w - 26, b.y + 18);
    },
};
