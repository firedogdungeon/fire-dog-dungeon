// ============================================================
//  BLAMED.JS  -  the rescue in the jail yard, and what everybody says about it afterwards
//
//  1. the net comes down, and for a moment it is really OVER
//  2. MEGA-COP breaks in and tells everybody that Sparky didn't do it
//  3. ...so one of the cops decides that somebody HACKED it. That's easier to believe.
//  4. nobody lets you go: you run for it. (Chief Brickley only has a little doubt.)
//  From then on the whole city says: they hacked the robot, and made it lie for the dog.
// ============================================================
(function () {
    if (typeof STORY === 'undefined' || typeof AREAS === 'undefined' || !AREAS.jail) return;
    SPEAKERS.grubb = { name: 'Officer Grubb', look: { skin: '#f2c9a0', hair: '#a8602a', hairStyle: 'short', outfit: 'uniform', shirt: '#2b2f38', pants: '#1f2229', shoes: '#111', hat: 'cap', mustache: '#a8602a' } };
    Object.assign(STORY, {
        netBeat: [
            ['narrator', 'The net CRACKLES. Nobody can move. Not you. Not Dana. Not {dog}.'],
            ['chief', '...It\'s over, kid.'],
            ['grubb', 'Dog goes back in the big cell. The other two get their own. Far apart.'],
            ['dana', '{name}... I\'m sorry. I really thought we\'d make it.'],
            ['dog', '*pushes his nose through the net, until it touches your hand*'],
            ['hero', 'I\'m right here, buddy. I\'m not letting go.'],
            ['narrator', 'The riot squad takes one step closer. Then another.'],
        ],
        rescueTalk: [
            ['robot', 'CHIEF BRICKLEY. PLEASE STAND DOWN.'],
            ['chief', 'M-MEGA-COP?! You\'re supposed to be guarding Police HQ!'],
            ['robot', 'THE DOG DID NOT START THE FIRE. THE SHADES STARTED THAT RUMOR. I CHECKED.'],
            ['narrator', 'Nobody says a word. For one second, it looks like they might believe it.'],
            ['grubb', '...Somebody HACKED it!'],
            ['grubb', 'Think about it, Chief! Who was in the room the last time it went crazy? THAT KID! They made it SAY that!'],
            ['robot', 'I HAVE NOT BEEN HACKED.'],
            ['grubb', 'That is EXACTLY what a hacked robot would say!'],
            ['chief', '...Is it?'],
            ['robot', 'THEY ARE NOT LISTENING. FRIEND: THERE IS A HOLE IN THE WALL. I MADE IT FOR YOU. TAKE YOUR DOG AND GO.'],
            ['hero', 'Come with us!'],
            ['robot', 'NOT YET. THERE IS SOMETHING I MUST DO. FAR AWAY.'],
            ['robot', 'GOODBYE, FRIEND. GOODBYE, DOG.'],
            ['dog', 'Woof... *wags tail*'],
        ],
        afterRescue: [
            ['narrator', '{robot} stomps off into the smoke. BOOM. Boom. boom... and then it\'s gone.'],
            ['grubb', 'They hacked a ROBOT! Stop them! Somebody stop th— whoa. Why are there three of everybody?'],
            ['dana', 'They can\'t stand up yet! {name}, the hole! GO, GO, GO!'],
            ['chief', '*sitting on the ground, to nobody* ...It said it CHECKED.'],
        ],
        jailWon: [
            ['narrator', 'You squeeze through the hole in the wall and run off into the smoky streets.'],
            ['narrator', 'Behind you, every loudspeaker in the city crackles on: "THE FIRE DOG GANG HACKED A POLICE ROBOT! THEY MADE IT LIE FOR THE DOG!"'],
            ['hero', 'We didn\'t make him say ANYTHING! He just... said it!'],
            ['dana', 'I know. And I guess I\'m not a police officer anymore. So... where do outlaws even GO?'],
            ['hero', 'I know a place. Somewhere safe. Somewhere with soup.'],
            ['dog', 'WOOF! (Mushroom soup!)'],
        ],
    });
    // the whispers in the shelter, and the people in the city
    const S = STORY.grannyShun, w = S && S.findIndex((l) => /whisper whisper/.test(l[1]));
    if (S && w >= 0) S.splice(w + 1, 0, ['narrator', '*whisper whisper* "They HACKED the police robot! They made it say the dog didn\'t do it!"']);
    const add = (key, who, text) => { if (STORY[key]) STORY[key].push([who, text]); };
    add('uproar_upned_loose', 'upned', 'You hacked the police robot, too! "The dog did not start the fire." Nice TRY.');
    add('uproar_upolga_loose', 'upolga', 'The robot said he was innocent. So they told us the robot was broken. ...It didn\'t SOUND broken.');
    add('uproar_chief_loose', 'chief', 'Grubb says you hacked that robot. Everybody says so. ...It said it CHECKED, kid. I keep hearing that.');
    add('uproar_upned_cleared', 'upned', 'So nobody hacked the robot? It was just... RIGHT? The whole time?');
    add('uproar_chief_cleared', 'chief', 'Nobody ever hacked that robot. I think I knew it, back in the yard. I should have said it out loud.');

    // 1. the net: hold everything, talk, one quiet second... and only THEN the rumble
    const J = AREAS.jail, update = J.updateRescue;
    J.updateRescue = function (game, dt) {
        const R = game.rescue;
        if (R && R.step === 'net' && !R.beat && game.cinematic && R.t > 1.1) {
            R.beat = true;
            Dialog.start(STORY.netBeat, () => { R.t = 0.5; });
            return;
        }
        return update.apply(this, arguments);
    };
    // the pictures
    if (typeof MOMENT_PICS === 'undefined') return;
    const cop = (ctx, x, y, s, facing, look) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); drawPerson(ctx, 0, 0, look || SPEAKERS.grubb.look, { facing, noShadow: true }); ctx.restore(); };
    const net = (ctx, x1, y1, x2, y2, t) => {
        ctx.save(); ctx.beginPath(); ctx.moveTo(x1, y2); ctx.quadraticCurveTo(x1 + 20, y1, (x1 + x2) / 2, y1); ctx.quadraticCurveTo(x2 - 20, y1, x2, y2); ctx.closePath(); ctx.clip();
        ctx.fillStyle = 'rgba(155,231,255,0.10)'; ctx.fillRect(x1, y1, x2 - x1, y2 - y1); ctx.strokeStyle = 'rgba(216,221,230,0.85)'; ctx.lineWidth = 3;
        for (let i = -500; i < 900; i += 34) { ctx.beginPath(); ctx.moveTo(x1 + i, y1); ctx.lineTo(x1 + i + 400, y2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x1 + i + 400, y1); ctx.lineTo(x1 + i, y2); ctx.stroke(); }
        ctx.restore();
        for (let k = 0; k < 5; k++) { const q = (t * 1.7 + k * 0.37) % 1; if (q < 0.3) circle(ctx, x1 + 40 + ((k * 97 + Math.floor(t * 1.7 + k * 0.37) * 61) % (x2 - x1 - 80)), y1 + 40 + (k * 53) % 200, 5, 'rgba(155,231,255,0.9)'); }
    };
    MOMENT_PICS.push([/The net CRACKLES|pushes his nose through the net|I'm not letting go|takes one step closer/i, (ctx, t) => {
        momentBg(ctx, '#1c1a24', '#4a4744');
        ctx.fillStyle = '#33353c'; ctx.fillRect(0, 90, VIEW_W, 130); ctx.fillStyle = '#d9822b'; ctx.fillRect(0, 196, VIEW_W, 8);       // the yard wall, with wire on top
        ctx.strokeStyle = '#8b929c'; ctx.lineWidth = 2; for (let x = 0; x < VIEW_W; x += 26) { ctx.beginPath(); ctx.arc(x, 82, 17, 0, Math.PI * 2); ctx.stroke(); }
        for (const [x, d] of [[60, 1], [900, -1]]) { const a = Math.sin(t * 0.8) * 30; ctx.fillStyle = 'rgba(255,240,180,0.13)'; ctx.beginPath(); ctx.moveTo(x, 30); ctx.lineTo(480 + a - d * 230, 450); ctx.lineTo(480 + a + d * 230, 450); ctx.closePath(); ctx.fill(); circle(ctx, x, 30, 16, '#fff2c0'); }
        const near = /step closer/.test(Dialog.lines[Dialog.i].text) ? 1 : 0;
        for (const [x, f] of [[90, 0], [230, 0.4], [730, Math.PI - 0.4], [870, Math.PI]]) {        // the ring of shields
            const X = x + (x < 480 ? 1 : -1) * near * 34; cop(ctx, X, 330, 3.4, f);
            rrect(ctx, X - 44, 205, 88, 160, 14, 'rgba(155,231,255,0.42)'); ctx.strokeStyle = '#e8edf2'; ctx.lineWidth = 4; ctx.strokeRect(X - 40, 209, 80, 152);
        }
        cop(ctx, 385, 420, 4, 0.3, heroLook()); cop(ctx, 610, 420, 4, Math.PI - 0.3, SPEAKERS.dana.look);
        ctx.save(); ctx.translate(490, 415); ctx.scale(3, 3); MOMENT_DOG.x = 0; MOMENT_DOG.y = 0; MOMENT_DOG.facing = Math.PI; try { MOMENT_DOG.draw(ctx, t); } catch (e) { } ctx.restore();
        net(ctx, 290, 215, 700, 446, t);
    }]);
})();
