// ============================================================
//  CALVIN.JS - a LOST PET in Clockville: Calvin's cat, Hobbes.
//
//  Calvin waits by the road into town (west side). His cat Hobbes
//  (orange, with black stripes) ran off when the clocks stopped.
//  He's sitting outside Flint's shop, eating a TUNA FISH SANDWICH.
//  ENTER = pick him up (he rides on your dog). Bring him back to
//  Calvin for the lost-pet reward.
//
//  (A little homage to a favorite comic strip. Our own kid, our own cat.)
// ============================================================

const CALVIN_SPOT = [5, 30];        // by the road, west side of Clockville (tiles)

Object.assign(SPEAKERS, {
    calvin: { name: 'Calvin', look: { skin: '#f2c18d', hair: '#7a4a24', hairStyle: 'short', outfit: 'stripes2', shirt: '#c0392b', accent: '#1b1b1b',
        pants: '#2b2b40', shoes: '#1b1b1b', hat: 'none' } },
});

Object.assign(STORY, {
    calvinAsk: [
        ['calvin', 'Have you seen a cat? Orange. Black stripes. About THIS big. *holds his arms out way too wide*'],
        ['calvin', 'His name is Hobbes. He ran off when the clocks stopped. He hates loud noises. And baths. And Tuesdays.'],
        ['calvin', 'He LOVES tuna fish sandwiches. If anybody in town is selling one... that\'s where he\'ll be.'],
    ],
    hobbesFind: [
        ['narrator', 'An orange cat with black stripes, sitting outside Flint\'s shop... eating a tuna fish sandwich.'],
        ['narrator', 'Half a tuna fish sandwich. It was a whole one a minute ago. He looks at you like YOU\'RE the one who\'s lost.'],
        ['hero', 'Hobbes? Calvin\'s looking for you.'],
        ['narrator', 'Hobbes crouches. Wiggles. Wiggles some more... and POUNCES onto {dog}\'s back like he owns the place.'],
        ['narrator', '*a very small roar* rrrawr.'],
    ],
    calvinThanks: [
        ['calvin', 'HOBBES! *squeezes him* I knew you\'d come back. I wasn\'t worried. Okay. I was a LITTLE worried.'],
        ['calvin', '*whispering to Hobbes* Did you see the fire dog? Can we get a fire dog? ...He says no.'],
        ['narrator', 'LOST PET FOUND! You got {zoomReward} coins.'],
    ],
    calvinHappy: [
        ['calvin', 'Hobbes says thanks. He doesn\'t say it out loud. He says it with his eyes.'],
    ],
});
// (Calvin's "talk" lines depend on whether you found Hobbes yet)
Object.defineProperty(STORY, 'calvinTalk', { get() { return game.progress.pets.includes('hobbes') ? STORY.calvinHappy : STORY.calvinAsk; } });

// HOBBES: a house cat... who is VERY sure he's a tiger. Bold black tiger stripes,
// a white muzzle + fluffy cheek ruffs, a big ringed tail. He stalks, he pounces, he rawrs (tiny).
//   crouch = 0..1 (getting ready to POUNCE)
function drawHobbes(ctx, x, y, time, facing = 1, sleepy = false, crouch = 0) {
    const orange = '#f08a24', stripe = '#1b1b1b', white = '#fff6e6';
    ctx.save(); ctx.translate(x, y); ctx.scale(facing * 1.25, 1.25 - crouch * 0.18);
    ellipse(ctx, 0, 8, 14, 4, 'rgba(0,0,0,0.3)');
    // the big ringed tail (swishing; it twitches FAST when he's about to pounce)
    const sw = Math.sin(time * (crouch ? 14 : 3)) * 4;
    ctx.lineCap = 'round';
    ctx.strokeStyle = orange; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-10, 0); ctx.quadraticCurveTo(-22, -4 + sw, -18, -16 + sw); ctx.stroke();
    ctx.strokeStyle = stripe; ctx.lineWidth = 6.5; ctx.setLineDash([2.5, 4]);
    ctx.beginPath(); ctx.moveTo(-12, -1); ctx.quadraticCurveTo(-22, -4 + sw, -18, -16 + sw); ctx.stroke(); ctx.setLineDash([]);
    circle(ctx, -18, -16 + sw, 3.2, stripe);                     // black tail tip
    // legs (with stripes)
    for (const lx of [-7, -2, 4, 8]) { ctx.fillStyle = orange; ctx.fillRect(lx - 1.5, 2, 3, 6); ctx.fillStyle = stripe; ctx.fillRect(lx - 1.5, 4, 3, 1); ctx.fillStyle = white; ctx.fillRect(lx - 1.8, 7, 3.6, 1.6); }
    // the body: long and tiger-ish, BOLD stripes
    ellipse(ctx, 0, 0, 12, 7.5, orange);
    ellipse(ctx, 2, 4, 7, 3.2, white);                          // white belly
    ctx.fillStyle = stripe;
    for (const sx of [-9, -5, -1, 3, 7]) { ctx.beginPath(); ctx.moveTo(sx - 1.2, -7.2); ctx.lineTo(sx + 1.2, -7.2); ctx.lineTo(sx + 0.3, -1); ctx.closePath(); ctx.fill(); }
    // the head: bigger, with fluffy WHITE cheek ruffs (like a tiger's)
    const hx = 10, hy = -6;
    ellipse(ctx, hx - 3.5, hy + 3, 4, 3, white); ellipse(ctx, hx + 4.5, hy + 3, 4, 3, white);
    circle(ctx, hx, hy, 7, orange);
    ctx.fillStyle = orange;
    ctx.beginPath(); ctx.moveTo(hx - 6, hy - 3); ctx.lineTo(hx - 5, hy - 10); ctx.lineTo(hx - 1.5, hy - 5); ctx.fill();
    ctx.beginPath(); ctx.moveTo(hx + 1.5, hy - 5); ctx.lineTo(hx + 5, hy - 10); ctx.lineTo(hx + 6, hy - 3); ctx.fill();
    circle(ctx, hx - 4.5, hy - 6, 1.2, stripe); circle(ctx, hx + 4.5, hy - 6, 1.2, stripe);   // dark ear tips
    ellipse(ctx, hx + 1, hy + 3.5, 4, 2.6, white);              // white muzzle
    ctx.fillStyle = stripe;                                     // forehead stripes + cheek stripes
    ctx.fillRect(hx - 2.4, hy - 6.5, 1.1, 3.2); ctx.fillRect(hx - 0.4, hy - 7, 1.1, 3.6); ctx.fillRect(hx + 1.6, hy - 6.5, 1.1, 3.2);
    ctx.fillRect(hx - 7, hy + 0.5, 2.6, 0.9); ctx.fillRect(hx + 5, hy + 0.5, 2.6, 0.9);
    if (sleepy) { ctx.fillRect(hx - 4, hy - 1, 3, 1); ctx.fillRect(hx + 1.5, hy - 1, 3, 1); }
    else { circle(ctx, hx - 2.5, hy - 1, 1.5, '#d9c23a'); circle(ctx, hx + 3, hy - 1, 1.5, '#d9c23a'); circle(ctx, hx - 2.3, hy - 1, 0.7, stripe); circle(ctx, hx + 3.2, hy - 1, 0.7, stripe); }
    circle(ctx, hx + 1, hy + 2, 1, '#e86a7a');
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 0.6;                       // whiskers
    for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(hx + 1 + d * 2, hy + 3); ctx.lineTo(hx + 1 + d * 8, hy + 2); ctx.moveTo(hx + 1 + d * 2, hy + 3.5); ctx.lineTo(hx + 1 + d * 8, hy + 4.5); ctx.stroke(); }
    ctx.restore();
}
// how Hobbes behaves next to Calvin: wander, crouch... wiggle... POUNCE! (rawr)
function hobbesTiger(H, dt, game) {
    H.t = (H.t || 0) + dt; H.cd = (H.cd === undefined ? 3 : H.cd) - dt;
    if (H.pounce > 0) { H.pounce -= dt; const k = 1 - H.pounce / 0.45; H.x = H.px + (H.tx - H.px) * k; H.hop = Math.sin(k * Math.PI) * 18; if (H.pounce <= 0) { H.hop = 0; H.x = H.tx; } return; }
    if (H.crouchT > 0) { H.crouchT -= dt; if (H.crouchT <= 0) { H.pounce = 0.45; H.px = H.x; H.tx = H.bx + (H.x > H.bx ? -26 : 26); H.face = H.tx > H.x ? 1 : -1; FloatText.add(H.x, H.y - 40, pick(['rawr!', 'RAWR.', '*tiny roar*', 'grrr...']), '#ffb347', 12); } return; }
    H.x = H.bx + Math.sin(H.t * 0.5) * 10 + (H.off || 0); H.face = Math.cos(H.t * 0.5) < 0 ? -1 : 1;
    if (H.cd <= 0) { H.cd = rand(4, 8); H.crouchT = 0.9; H.off = 0; }
}

(function () {
    const A = CLOCK_AREA, oldSetup = A.setup, oldUpdate = A.update, oldAbove = A.drawAbove, oldHud = A.drawHud;
    const spot = (s) => ({ x: (s[0] + 0.5) * TILE, y: (s[1] + 0.5) * TILE });
    A.setup = function (game) {
        oldSetup.call(this, game);
        const pr = game.progress, c = spot(CALVIN_SPOT);
        const n = new NPC(c.x, c.y, 'calvin'); n.facing = 0; game.npcs.push(n); game.calvin = n;
        game.hobbes = null;
        const shop = findTiles(game.level, 'S')[0];          // Flint's shop: he's right outside the door, with his sandwich
        if (!pr.pets.includes('hobbes') && !pr.carryHobbes && shop) game.hobbes = { x: (shop.tx - 1.5) * TILE, y: (shop.ty - 0.6) * TILE, home: true };
        else if (pr.pets.includes('hobbes')) game.hobbes = { x: c.x + 26, y: c.y + 6, bx: c.x + 26, withCalvin: true };
        game.carryHobbes = !!pr.carryHobbes;
    };
    A.update = function (game, dt) {
        const pr = game.progress, p = game.player, H = game.hobbes, C = game.calvin;
        if (!game.cinematic && !Dialog.active && p) {
            // bring Hobbes home (this has to happen BEFORE Calvin's normal talk)
            if (pr.carryHobbes && C && dist(C, p) < 64 && Input.hit('enter')) {
                Input.pressed.enter = false;
                Dialog.start(STORY.calvinThanks, () => {
                    pr.carryHobbes = false; game.carryHobbes = false;
                    pr.pets.push('hobbes'); pr.coins += SETTINGS.zoomReward;
                    game.hobbes = { x: C.x + 26, y: C.y + 6, bx: C.x + 26, withCalvin: true };
                    Sound.play('buy'); game.save();
                    game.showBanner('LOST PET FOUND!', `Lost pets found: ${pr.pets.length}`, 3);
                });
                return;
            }
            // pick him up
            if (H && H.home && dist(H, p) < 70) {
                game.prompt = { x: H.x, y: H.y - 40, text: 'ENTER = pick up the stripy cat' };
                if (Input.hit('enter')) {
                    Input.pressed.enter = false;
                    Dialog.start(STORY.hobbesFind, () => {
                        game.hobbes = null; pr.carryHobbes = true; game.carryHobbes = true; game.save();
                        Sound.play('freed');
                        game.showBanner('YOU FOUND HOBBES!', 'Take him back to Calvin (by the road, west side).', 3.5);
                    });
                    return;
                }
            }
        }
        if (H && H.withCalvin) hobbesTiger(H, dt, game);
        const r = oldUpdate.call(this, game, dt);
        if (H && H.home && p && dist(H, p) < 70 && !Dialog.active && !game.cinematic) game.prompt = { x: H.x, y: H.y - 40, text: 'ENTER = pick up the stripy cat' };
        return r;
    };
    A.drawAbove = function (ctx, game) {
        const H = game.hobbes, t = game.time;
        if (H && H.home) {        // outside Flint's shop, eating a TUNA FISH SANDWICH
            drawHobbes(ctx, H.x, H.y, t, -1);
            const bite = Math.sin(t * 5) > 0.7 ? 2 : 0, sx = H.x - 20, sy = H.y - 6 - bite;
            ctx.fillStyle = '#b5823c'; ctx.beginPath(); ctx.moveTo(sx - 9, sy + 6); ctx.lineTo(sx + 9, sy + 6); ctx.lineTo(sx, sy - 8); ctx.closePath(); ctx.fill();   // the crust
            ctx.fillStyle = '#ecd29a'; ctx.beginPath(); ctx.moveTo(sx - 7, sy + 5); ctx.lineTo(sx + 7, sy + 5); ctx.lineTo(sx, sy - 6); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#f4ead0'; ctx.fillRect(sx - 7, sy + 1, 14, 3);                    // the tuna
            ctx.fillStyle = '#6fbf4a'; ctx.fillRect(sx - 8, sy + 3.5, 16, 1.5);                // a bit of lettuce
            if (Math.sin(t * 1.3) > 0.75) outlinedText(ctx, 'nom', H.x + 4, H.y - 34, 11, '#ffe066');
        } else if (H && H.withCalvin) drawHobbes(ctx, H.x, H.y - (H.hop || 0), t, H.face || 1, false, H.crouchT > 0 ? 1 : 0);
        if (game.carryHobbes && game.dog && !game.dog.away) { const d = game.dog, flip = Math.cos(d.facing) < 0 ? -1 : 1; drawHobbes(ctx, d.x - flip * 2, d.y - 16, t, flip); }
        if (oldAbove) oldAbove.call(this, ctx, game);
    };
    A.drawHud = function (ctx, game) {
        oldHud.call(this, ctx, game);
        if (game.carryHobbes && game.calvin && !game.cinematic) drawPointer(ctx, game, game.calvin, 'Calvin', '#b6ff9e');
    };
    const oldGoal = A.goal;
    A.goal = function (game) { return game.progress.carryHobbes ? 'Take Hobbes back to Calvin (by the road, west side)!' : oldGoal.call(this, game); };
})();
