// ============================================================
//  TIMECUTTER.JS - THE TIMECUTTER: the last (and BEST) sword.
//
//  Raf drew it: a big curved blade in stripes, a thick bar across
//  for the guard, and a criss-cross grip. Super high-tech: it hums,
//  the seams in the blade glow blue, and every swing sends a wave
//  of blue light flying out in front of you.
//
//  You get it on the roof at the capital, after the President joins,
//  right before the helicopter: one of Granny's drones flies up
//  through the smoke with a long wooden case. A family heirloom.
// ============================================================

WEAPONS.timecutter = {
    name: 'The Timecutter', price: 0, style: 'swing', notForSale: true,
    reach: 96, damage: 4, arc: 2.6, swingTime: 0.17, cooldown: 0.26, knock: 380, tech: true, wave: true,
    desc: 'A family heirloom from Granny. It hums. Every swing sends a wave of blue light flying out.',
};
WEAPON_ORDER.push('timecutter');

// the Timecutter, pointing to the right (the caller turns it)
function drawTimecutter(ctx, len, time = (typeof game !== 'undefined' ? game.time : 0)) {
    // RAF'S DRAWING of the Timecutter (js/raf_art.js): a striped blade that hooks over at the top,
    // a big thick guard, and a long criss-cross grip. Cool, high-tech colors.
    // (The sword points along +x; your hand holds it just under the guard.)
    const u = 0.095 * len / 66;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = `rgba(127,227,255,${0.12 + Math.sin(time * 9) * 0.05})`;
    ctx.beginPath(); ctx.ellipse(len * 0.45, -len * 0.08, len * 0.5, len * 0.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    ctx.rotate(Math.PI / 2);
    drawRafArt(ctx, 'sword', 0, 0, u, 480, 660);
    ctx.restore();
}

// the WAVE of blue light every swing sends out (a good-guy Shot)
function timecutterWave(game, p) {
    const a = p.swingAngle;
    game.shots.push(new Shot(p.x + Math.cos(a) * 30, p.y - 4 + Math.sin(a) * 30, a, { speed: 520, team: 'police', damage: 1, kind: 'cutwave', r: 16, life: 0.42, color: '#7fe3ff' }));
}

// ---- Granny's drone, the case, and the note ----
Object.assign(STORY, {
    timecutterDrop: [
        ['narrator', 'A buzzing, somewhere below. Something small is climbing up through the smoke.'],
        ['lizard', 'Is that a bird? A ROBOT bird? A robot bird carrying a BOX?'],
        ['narrator', 'One of Granny\'s drones. It sets a long wooden case down at your feet. There\'s a note taped to the lid.'],
        ['granny', '"Sweetheart. This has been in our family a long, long time. It was always meant to be yours."'],
        ['granny', '"Bring it home. And bring YOURSELF home. Love, Granny.  P.S. Soup in the bottom of the box."'],
        ['narrator', 'You open the case. The blade inside starts to HUM...'],
        ['doc', '*very quietly* That isn\'t old. That\'s AHEAD. Way ahead of anything I\'ve ever built.'],
        ['jupiter', 'There\'s writing on the blade. It says... TIMECUTTER.'],
        ['narrator', 'YOU GOT THE TIMECUTTER!  The best sword there is. Every swing sends a wave of blue light flying out.  (+1 Homemade Soup)'],
    ],
});

function drawTimecutterCut(ctx, time) {
    const W = VIEW_W, open = Dialog.i >= 5;
    ctx.fillStyle = '#140e12'; ctx.fillRect(0, 0, W, 450);
    const g = ctx.createRadialGradient(W / 2, 260, 20, W / 2, 260, 420); g.addColorStop(0, open ? 'rgba(127,227,255,0.25)' : 'rgba(255,140,60,0.15)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 450);
    // the drone, hovering up top
    ctx.save(); ctx.translate(W - 170, 90 + Math.sin(time * 3) * 6); ctx.scale(3, 3); drawDrone(ctx, 0, 0, time); ctx.restore();
    // the case
    if (open) {
        rrect(ctx, W / 2 - 310, 58, 620, 40, 10, '#4a2e1c');          // the lid, flipped up
        rrect(ctx, W / 2 - 310, 96, 620, 344, 12, '#5a3a24');
        rrect(ctx, W / 2 - 296, 108, 592, 320, 8, '#2a1a3a');
        ctx.save(); ctx.translate(W / 2, 268); ctx.rotate(Math.PI / 2); drawRafArt(ctx, 'sword', 0, 0, 0.4, 400, 610); ctx.restore();
    } else {
        rrect(ctx, W / 2 - 300, 250, 600, 130, 12, '#5a3a24');
        rrect(ctx, W / 2 - 286, 262, 572, 106, 8, '#6a4a2e');
        ctx.fillStyle = '#4a2e1c'; for (let i = 0; i < 5; i++) ctx.fillRect(W / 2 - 286, 276 + i * 20, 572, 3);
        rrect(ctx, W / 2 - 18, 300, 36, 26, 4, '#c9a24a');                // the latch
        // Granny's note, taped on
        ctx.save(); ctx.translate(W / 2 + 120, 286); ctx.rotate(-0.06);
        rrect(ctx, -90, -40, 180, 90, 4, '#f4ecd8'); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(-20, -48, 40, 14);
        outlinedText(ctx, 'Sweetheart -', -40, -16, 14, '#5a3a6a'); ctx.fillStyle = '#9a8aa0'; for (let i = 0; i < 3; i++) ctx.fillRect(-74, 0 + i * 12, 140 - i * 30, 2);
        ctx.restore();
    }
    rrect(ctx, W / 2 - 160, 8, 320, 28, 8, 'rgba(0,0,0,0.6)');
    outlinedText(ctx, 'The roof. A special delivery.', W / 2, 22, 15, '#ffe066');
}

// hook it onto the roof: after the President joins (and before the helicopter), the drone comes
(function () {
    const R = ROOF_AREA, oldUpdate = R.update, oldGround = R.drawGround, oldOverlay = R.drawOverlay;
    R.update = function (game, dt) {
        const pr = game.progress, D = game.drop, p = game.player;
        if (D) {
            D.t += dt;
            const k = Math.min(1, D.t / 2.6);
            D.x = D.sx + (p.x + 40 - D.sx) * k; D.y = D.sy + (p.y - 120 - D.sy) * k + Math.sin(D.t * 3) * 6;
            if (k >= 1 && !D.landed) {
                D.landed = true; Sound.play('thud'); D.case = { x: p.x + 40, y: p.y + 10 };
                game.cutPic = drawTimecutterCut;
                Dialog.start(STORY.timecutterDrop, () => {
                    game.cutPic = null; game.drop = null; game.cinematic = false;
                    if (!pr.weapons.includes('timecutter')) pr.weapons.push('timecutter');
                    pr.homeSoup = (pr.homeSoup || 0) + 1;
                    game.equipWeapon('timecutter'); game.save();
                    Sound.play('powerup');
                    game.showBanner('THE TIMECUTTER!', 'Swing it: a wave of blue light flies out!', 4);
                });
            }
            return;
        }
        if (pr.done.capital && !pr.done.crack && !pr.weapons.includes('timecutter') && !game.cinematic && !Dialog.active && !game.bossFight) {
            game.cinematic = true; game.prompt = null;
            game.drop = { t: 0, sx: p.x - 700, sy: p.y - 500, x: p.x - 700, y: p.y - 500 };
            Sound.play('whoosh');
            return;
        }
        return oldUpdate.call(this, game, dt);
    };
    R.drawGround = function (ctx, game) {
        oldGround.call(this, ctx, game);
        const D = game.drop;
        if (D && D.case) { rrect(ctx, D.case.x - 40, D.case.y - 8, 80, 18, 4, '#5a3a24'); ctx.fillStyle = '#c9a24a'; ctx.fillRect(D.case.x - 4, D.case.y - 4, 8, 8); }
    };
    R.drawOverlay = function (ctx, game) {
        const D = game.drop;
        if (D) {
            const sx = D.x - game.cam.x, sy = D.y - game.cam.y;
            ctx.save(); ctx.translate(sx, sy); ctx.scale(2.2, 2.2); drawDrone(ctx, 0, 0, game.time);
            if (!D.landed) { rrect(ctx, -16, 14, 32, 7, 2, '#5a3a24'); ctx.fillStyle = '#c9a24a'; ctx.fillRect(-2, 15, 4, 4); }      // carrying the long wooden case
            ctx.restore();
        }
        oldOverlay.call(this, ctx, game);
    };
})();
