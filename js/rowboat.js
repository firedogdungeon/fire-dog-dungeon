// ============================================================
//  ROWBOAT.JS - rowing under the docks to Warehouse 9's sea door
//
//  FIRST PERSON! You're in Cap'n Barnacle's little rowboat, squeezing
//  between the wooden posts that hold up the docks. It's dark, it's
//  tight, and your friends will NOT stop talking.
//
//    LEFT / RIGHT = steer between the posts
//    DOWN (hold)  = DUCK under the low beams
//
//  Stay QUIET! Every bump makes noise. Too much noise and somebody on
//  the dock above hears you... and you have to start over.
// ============================================================

const ROW_LEN = 7600;        // how far it is to the sea door
const ROW_K = 430;           // how "zoomed in" the 3-D view is
const ROW_HOR = 250;         // where the horizon is on the screen
const ROW_TALK = [           // [how far along, who, what they say]
    [300, 'lizard', 'Ooh, it\'s like a cave! A WET cave! My favorite kind!'],
    [900, 'dana', 'Shhh! Quiet. If anybody up on the docks hears us, we\'re done.'],
    [1500, 'lizard', '*whispering* Is this quiet? This is my quiet voice. THIS IS MY QUIET VOICE.'],
    [2100, 'jupiter', 'I could cast a light spell. ...Okay, last time my light spell made a disco ball. Never mind.'],
    [2800, 'dog', '*sniff sniff* ...woof. (Fish. Old fish. And... purple?)'],
    [3400, 'lizard', 'Can I put my tongue in the water? Just a little? To taste it? For SCIENCE?'],
    [3420, 'dana', 'No.'],
    [4100, 'jupiter', 'Is something touching my foot? Something is touching my foot.'],
    [4150, 'lizard', 'That\'s my tail. ...Or is it?'],
    [4900, 'hero', 'Hear that? Up ahead. *clack clack clack*'],
    [5600, 'dana', 'Typing. Lots of typing. We\'re close.'],
    [6400, 'lizard', 'Purple light. Purple light is never good. Purple light has NEVER been good.'],
    [7100, 'dog', '*low growl*'],
];
const ROW_NOISE = 5;         // how many bumps before somebody up top hears you
const ROW_EEL_AT = 6900;     // where OLD GNASHER is waiting
const ROW_EEL_HITS = 3;      // bonks it takes to beat him (was 5: Raf said TOO HARD)
const ROW_BOAT_HP = 6;       // chomps your boat can take before he FLIPS it
const ROW_BUMP = [['lizard', 'OW! My tail!'], ['dana', 'SHHH!'], ['jupiter', 'Sorry! That was the boat! Not me!'], ['lizard', '*whispers* bonk.'], ['dog', '*yelp*'], ['dana', 'Steer, steer, STEER!']];
const ROW_DUCK = [['lizard', 'I ducked! I\'m a duck now! Quack!'], ['jupiter', 'That was CLOSE.'], ['dana', 'Good. Keep your head down.']];
// ---- THE WAY BACK (after the Rumor Mill): out the sea door, back to the pier... and HE'S back ----
const ROW_OUT_LEN = 6600;      // sea door -> Barnacle's pier
const ROW_OUT_EEL_AT = 2100;   // where Old Gnasher is waiting (AGAIN)
const ROW_OUT_EEL_HITS = 4;    // he's madder this time
const ROW_TALK_OUT = [
    [200, 'lizard', 'Rowing AWAY. My favorite direction.'],
    [700, 'dana', 'Quiet. That whole night shift is right above us now.'],
    [1150, 'jupiter', '*sniff* ...It really does smell like smoke back there.'],
    [1450, 'dog', '*looks back at the sea door* ...grrr.'],
    [1800, 'lizard', 'Hey. Remember the noodle? I bet he went home. I bet he has a nice little noodle house.'],
];
// THE SWIM: tap SPACE to swim, LEFT/RIGHT to steer, hold DOWN to DIVE when he lunges
const SWIM_CHOMPS = 3;         // chomps before everybody grabs a crate and starts over (from the buoy)
const SWIM_EEL_SPEED = 215;    // how fast he chases (you cruise at 140; every stroke helps)
const SWIM_CHOMP = [['lizard', 'He got my TAIL! ...It\'ll grow back. Swim, SWIM!'], ['dana', '*splutter* He nipped my boot! KEEP SWIMMING!'], ['jupiter', 'AAAH! My cape! He ate my CAPE!'], ['dog', '*yelp!* *paddles faster*']];
const ROW_SPEAKER_COLORS = { lizard: '#b6ff9e', dana: '#9be7ff', jupiter: '#d8b4ff', dog: '#ffd0a8', hero: '#ffffff', doc: '#cfe8ff' };

const Row = {
    start(game, mode = 'in') {
        this.game = game;
        this.mode = mode;
        const out = mode === 'out';
        this.len = out ? ROW_OUT_LEN : ROW_LEN;
        this.eelAt = out ? ROW_OUT_EEL_AT : ROW_EEL_AT;
        this.eelNeed = out ? ROW_OUT_EEL_HITS : ROW_EEL_HITS;
        this.talk = out ? ROW_TALK_OUT : ROW_TALK;
        const R = (() => { let s = out ? 4242 : 99; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })();
        // build the course: pairs of posts with a gap to steer through, low beams, floating junk
        this.objs = [];
        let lane = 0;
        for (let z = 500; z < this.len - 600; z += 260 + R() * 140) {
            const r = R();
            if (r < 0.26 && z > 900) this.objs.push({ type: 'beam', z });                                    // LOW BEAMS: duck!
            else if (r < 0.62) this.objs.push({ type: pick(['crate', 'duck', 'barrel']), x: (R() - 0.5) * 1.3, z });   // floating junk: steer around it
            // the posts that hold up the docks stand along the SIDES (out of your way)
            this.objs.push({ type: 'post', side: true, x: -1.15 - R() * 0.15, z: z + 30 });
            this.objs.push({ type: 'post', side: true, x: 1.15 + R() * 0.15, z: z + 30 });
        }
        this.objs.sort((a, b) => a.z - b.z);
        this.z = this.restartZ || 0; this.x = 0; this.noise = 0; this.t = 0; this.duck = 0;
        for (const o of this.objs) if (o.z < this.z) o.passed = true;
        this.eel = null; this.chomps = 0; this.eelDone = false;
        this.talkI = 0; this.say = null; this.phase = 'row'; this.endT = 0; this.bumpT = 0; this.sw = null;
        if (out) this.speak('dana', 'Out the sea door. Back to Barnacle\'s pier. Nice and QUIET.');
        game.state = 'row';
        Sound.play('whoosh');
    },

    speak(who, text) { this.say = { who, text: Dialog.fill(text), t: 3.2 }; },

    update(dt, game) {
        this.t += dt;
        if (this.say) { this.say.t -= dt; if (this.say.t <= 0) this.say = null; }
        if (this.phase === 'heard') {
            this.endT += dt;
            if (this.endT > 2.6 && Input.hit('enter', ' ')) { const rz = this.z >= this.len / 2 ? this.len / 2 : 0; this.start(game, this.mode); this.restartZ = 0; if (rz) { this.z = rz; for (const o of this.objs) if (o.z < rz) o.passed = true; this.talkI = this.talk.findIndex((x) => x[0] > rz); if (this.talkI < 0) this.talkI = this.talk.length; this.speak('dana', 'Okay. From the middle. QUIETLY this time.'); } }
            return;
        }
        if (this.phase === 'eel') { this.updateEel(dt, game); return; }
        if (this.phase === 'swim') { this.updateSwim(dt, game); return; }
        if (this.phase === 'gulp') {
            this.endT += dt;
            if (this.endT > 2.2 && Input.hit('enter', ' ')) this.startSwim(game, this.sw.check);
            return;
        }
        if (this.phase === 'bite' || this.phase === 'ashore') return;      // (a picture scene is playing)
        if (this.phase === 'door') {
            this.endT += dt;
            this.z += 60 * dt;
            if (this.endT > 2.2) { this.phase = 'done'; game.progress.seen.rowedIn = true; game.save(); Sound.play('gate'); game.enterArea('warehouse'); }
            return;
        }
        // steer and duck
        const steer = (Input.down('d', 'arrowright') ? 1 : 0) - (Input.down('a', 'arrowleft') ? 1 : 0);
        const ducking = Input.down('s', 'arrowdown');
        // while you're DUCKING, your hands are off the oars: no steering!
        const canSteer = this.duck < 0.5;
        this.x = clamp(this.x + (canSteer ? steer : 0) * 1.3 * dt, -0.85, 0.85);
        this.steer = canSteer ? steer : 0;
        this.duck += ((ducking ? 1 : 0) - this.duck) * Math.min(1, dt * 10);
        this.z += 255 * dt;
        this.bumpT -= dt;
        if (Math.random() < dt * 2) Sound.play('drip');
        // the party talks
        while (this.talkI < this.talk.length && this.z >= this.talk[this.talkI][0]) { const [, who, text] = this.talk[this.talkI++]; if (who === 'hero' || who === 'dog' || game.progress.party.includes(who)) this.speak(who, text); }
        // passing things
        for (const o of this.objs) {
            if (o.passed || o.z > this.z + 10) continue;
            o.passed = true;
            if (o.type === 'beam') {
                if (this.duck > 0.6) { if (Math.random() < 0.5) { const [w, s] = pick(ROW_DUCK); if (game.progress.party.includes(w)) this.speak(w, s); } }
                else this.bump(game, 'BONK! (DUCK! Hold DOWN!)');
            } else if (o.type !== 'post' && Math.abs(o.x - this.x) < 0.18) this.bump(game, o.type === 'post' ? 'THUNK!' : o.type === 'duck' ? 'SQUEAK!' : 'CLONK!');
        }
        if (this.noise >= ROW_NOISE) { this.phase = 'heard'; this.endT = 0; Sound.play('nope'); return; }
        if (this.z >= this.eelAt && !this.eelDone) { this.startEel(game); return; }
        if (this.z >= this.len) { this.phase = 'door'; this.endT = 0; Sound.play('moan'); }
    },

    // ---- OLD GNASHER: a giant grumpy eel who lives under the docks ----
    //   BUBBLES on one side = he's about to lunge from THAT side. Steer to the OTHER side!
    //   When he misses, his head gets STUCK by the boat: press SPACE to BONK it with an oar.
    //   Three bonks and he swims off. (He can't sink you. He just CHOMPS.)
    startEel(game) {
        this.phase = 'eel'; this.eelHits = 0; this.eelDone = false; this.boatHP = ROW_BOAT_HP; this.chompRow = 0;
        this.eel = { state: 'intro', t: 2.6, side: 1 };
        Sound.play('rumble'); game.shake = 12;
        if (this.mode === 'out') this.speak('lizard', 'The NOODLE! He came BACK! And he looks even GRUMPIER!');
        else this.speak('lizard', 'Is that a NOODLE? A giant, ANGRY noodle?!');
    },
    updateEel(dt, game) {
        const E = this.eel;
        E.t -= dt;
        const steer = (Input.down('d', 'arrowright') ? 1 : 0) - (Input.down('a', 'arrowleft') ? 1 : 0);
        this.x = clamp(this.x + steer * 2.4 * dt, -0.85, 0.85); this.steer = steer;
        const mad = this.eelHits >= 2, tell = this.mode === 'out' ? (mad ? 1.6 : 1.8) : (mad ? 1.9 : 2.2);   // lots of time to see the bubbles and steer
        if (E.state === 'intro' && E.t <= 0) { E.state = 'bubbles'; E.t = tell; E.side = Math.random() < 0.5 ? -1 : 1; E.faked = false; }
        else if (E.state === 'bubbles') {
            if (E.t > tell - 0.4 && E.t - dt <= tell - 0.4) { const who = pick(['dana', 'jupiter', 'hero']); if (who === 'hero' || game.progress.party.includes(who)) this.speak(who, E.side < 0 ? 'Bubbles on the LEFT! Steer RIGHT!' : 'Bubbles on the RIGHT! Steer LEFT!'); }
            if (E.t <= 0) { E.state = 'lunge'; E.t = mad ? 0.45 : 0.5; Sound.play('sneeze'); }
        } else if (E.state === 'lunge') {
            if (E.t <= 0) {
                // did he get you? (you're on HIS side of the boat)
                // (after two chomps in a row he's worn out and ALWAYS misses: a free bonk)
                if (this.x * E.side > -0.1 && (this.chompRow || 0) < 2) {
                    this.chompRow = (this.chompRow || 0) + 1;
                    this.chomps++; this.boatHP--; game.shake = 14; Sound.play('crunch');
                    if (this.boatHP <= 0) { E.state = 'flip'; E.t = 2.8; Sound.play('down'); this.speak('lizard', 'GLUB GLUB GLUB! (He flipped the boat!)'); return; }
                    this.bumpWord = { text: 'CHOMP!', t: 1 };
                    this.speak(pick(['lizard', 'dana', 'jupiter'].filter((w) => game.progress.party.includes(w)).concat(['dog'])), pick(['He bit the BOAT!', 'He took a bite out of my SANDWICH!', 'OW! My tail! Again!', 'Steer AWAY from the bubbles!']));
                    E.state = 'back'; E.t = 1.0;
                } else {
                    const tired = (this.chompRow || 0) >= 2 && this.x * E.side > -0.1;
                    this.chompRow = 0;
                    E.state = 'stuck'; E.t = mad ? 2.8 : 3.2;
                    Sound.play('bonk');
                    this.speak('jupiter', tired ? 'He is SO tired he bonked his OWN head on the boat! BONK HIM! (SPACE)' : 'He MISSED! His head is stuck! BONK HIM! (SPACE)');
                }
            }
        } else if (E.state === 'stuck') {
            if (Input.hit(' ', 'enter')) {
                this.eelHits++; E.flash = 0.2; game.shake = 8; Sound.play('hit');
                this.bumpWord = { text: 'BONK!', t: 0.8 };
                if (this.eelHits >= this.eelNeed) {
                    if (this.mode === 'out') { this.startBite(game); return; }
                    E.state = 'leave'; E.t = 3.2; Sound.play('win'); this.speak('lizard', 'He\'s swimming away! ...He gave me a LOOK.'); return;
                }
                E.state = 'back'; E.t = 1.0;
            } else if (E.t <= 0) { E.state = 'back'; E.t = 1.0; }
        } else if (E.state === 'back' && E.t <= 0) { E.state = 'bubbles'; E.t = tell; E.side = Math.random() < 0.5 ? -1 : 1; E.faked = false; }
        else if (E.state === 'flip' && E.t <= 0) {
            // everybody climbs back in, soaking wet... and he's waiting. Try again!
            this.boatHP = ROW_BOAT_HP; this.x = 0;          // (your bonks still count!)
            E.state = 'intro'; E.t = 2.0;
            this.speak('dana', '*spits out water* Everybody back in the boat. We are NOT losing to a NOODLE.');
        }
        else if (E.state === 'leave' && E.t <= 0) { this.eelDone = true; this.eel = null; this.phase = 'row'; this.speak('dana', 'He swam off. Grumpy ones usually come back. Keep rowing. QUIETLY.'); }
        if (E.flash) E.flash -= dt;
    },
    drawEel(ctx, game) {
        const E = this.eel, W = VIEW_W, t = this.t;
        if (!E) return;
        if (E.state === 'bubbles') {
            const bx = W / 2 + E.side * 300;
            for (let i = 0; i < 10; i++) { const s = (t * 1.5 + i / 10) % 1; circle(ctx, bx + Math.sin(t * 5 + i) * 60, 470 - s * 90, 5 + s * 6, `rgba(220,245,255,${0.7 * (1 - s)})`); }
            outlinedText(ctx, '!', bx, 330 + Math.sin(t * 10) * 5, 70, '#ff5e3a');
            // a big green arrow on the SAFE side, so you know which way to go
            const sx = W / 2 - E.side * 300, bob = Math.sin(t * 8) * 10;
            ctx.save(); ctx.translate(sx - E.side * bob, 400); ctx.scale(-E.side, 1);
            ctx.fillStyle = '#5aff7a'; ctx.strokeStyle = '#0b3a18'; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.moveTo(-50, -18); ctx.lineTo(10, -18); ctx.lineTo(10, -42); ctx.lineTo(55, 0); ctx.lineTo(10, 42); ctx.lineTo(10, 18); ctx.lineTo(-50, 18); ctx.closePath(); ctx.stroke(); ctx.fill();
            ctx.restore();
            outlinedText(ctx, 'GO THIS WAY!', sx, 345, 24, '#5aff7a');
            return;
        }
        let hx = W / 2 + E.side * 330, hy = 360, size = 1;
        if (E.state === 'intro') { hx = W / 2; hy = 300 + Math.sin(t * 2) * 10; size = 0.8; }
        if (E.state === 'lunge') { const k = 1 - E.t / 0.5; hx = W / 2 + E.side * (430 - k * 330); size = 1 + k * 0.3; }
        if (E.state === 'stuck') { hx = W / 2 + E.side * 60; hy = 400; size = 1.2; }
        if (E.state === 'back') { hx = W / 2 + E.side * (100 + (1 - E.t) * 400); }
        if (E.state === 'leave') { this.drawEelLeaving(ctx, 1 - E.t / 3.2); return; }
        if (size <= 0) return;
        ctx.save(); ctx.translate(hx, hy); ctx.scale(size * -E.side || size, size);
        // the long body curving down into the water
        ctx.strokeStyle = '#3a5a4a'; ctx.lineWidth = 60; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(0, 30); ctx.quadraticCurveTo(-60, 140, -10, 260); ctx.stroke();
        ctx.strokeStyle = '#5a7a5a'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(10, 30); ctx.quadraticCurveTo(-40, 140, 10, 260); ctx.stroke();
        // the BIG head
        ctx.fillStyle = E.flash > 0 ? '#ffffff' : '#4a6a5a';
        ctx.beginPath(); ctx.ellipse(0, 0, 80, 56, 0, 0, Math.PI * 2); ctx.fill();
        const open = E.state === 'lunge' || E.state === 'intro' ? 1 : 0.3;
        ctx.fillStyle = '#2a1018'; ctx.beginPath(); ctx.ellipse(40, 14, 40, 26 * open + 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(14 + i * 13, 14 - 22 * open); ctx.lineTo(20 + i * 13, 4 - 10 * open); ctx.lineTo(26 + i * 13, 14 - 22 * open); ctx.fill(); }
        circle(ctx, -14, -24, 14, '#ffe066'); circle(ctx, -14, -24, 6, '#1b1b2f');
        ctx.strokeStyle = '#2a3a30'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-34, -46); ctx.lineTo(4, -34); ctx.stroke();      // grumpy eyebrow
        ctx.restore();
        if (E.state === 'stuck') { drawDizzyStars(ctx, hx, hy - 90, t); outlinedText(ctx, 'SPACE = BONK!', hx, hy - 120, 26, '#ffe066'); }
        if (E.state === 'flip') { ctx.fillStyle = `rgba(20,60,80,${Math.min(0.8, (2.8 - E.t) * 0.8)})`; ctx.fillRect(0, 0, W, VIEW_H); outlinedText(ctx, 'SPLASH! He flipped the boat!', W / 2, VIEW_H / 2 - 20, 34, '#9be7ff'); outlinedText(ctx, 'Everybody climbs back in... try again!', W / 2, VIEW_H / 2 + 24, 18, '#ffffff'); }
        if (E.state === 'intro') outlinedText(ctx, this.mode === 'out' ? 'OLD GNASHER... AGAIN!' : 'OLD GNASHER', W / 2, 140, 44, '#b6ff9e');
    },

    // ---- first time: he turns around and swims off into the dark (grumbling) ----
    drawEelLeaving(ctx, k) {
        const W = VIEW_W, t = this.t;
        const x = W / 2 + 60 + k * 260, y = 380 - k * 120, s = 1.1 - k * 0.85;
        if (s <= 0.05) return;
        ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
        // the long body, wiggling away from you (you see his back and his tail)
        ctx.strokeStyle = '#3a5a4a'; ctx.lineWidth = 54; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-120, 40); ctx.quadraticCurveTo(-40, -10 + Math.sin(t * 6) * 30, 60, 10); ctx.quadraticCurveTo(140, 30 - Math.sin(t * 6) * 30, 220, -10); ctx.stroke();
        ctx.fillStyle = '#4a6a5a'; ctx.beginPath(); ctx.moveTo(220, -10); ctx.lineTo(290, -60 + Math.sin(t * 10) * 25); ctx.lineTo(280, 30 + Math.sin(t * 10) * 25); ctx.closePath(); ctx.fill();   // tail flick
        ctx.fillStyle = '#4a6a5a'; ctx.beginPath(); ctx.ellipse(-130, 40, 60, 42, 0.3, 0, Math.PI * 2); ctx.fill();   // the back of his head
        circle(ctx, -160, 22, 11, '#ffe066'); circle(ctx, -163, 22, 5, '#1b1b2f');                                        // one grumpy eye looking back at you
        ctx.strokeStyle = '#2a3a30'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-180, 4); ctx.lineTo(-146, 10); ctx.stroke();
        ctx.restore();
        for (let i = 0; i < 6; i++) { const q = (t * 1.3 + i / 6) % 1; circle(ctx, x - 40 * s + i * 30 * s, y - q * 50, 4 * (1 - q) + 1, `rgba(220,245,255,${0.6 * (1 - q)})`); }
        ctx.globalAlpha = Math.min(1, k * 3);
        outlinedText(ctx, 'Old Gnasher swims off into the dark... grumbling.', W / 2, 170, 22, '#b6ff9e');
        ctx.globalAlpha = 1;
    },

    // ---- the way back: the end of the docks, Barnacle's pier, her lantern swinging ----
    drawPier(ctx, P, t) {
        const s = P.s, w = 420 * s, top = ROW_HOR - 210 * s;
        const glow = ctx.createRadialGradient(P.sx, ROW_HOR, 4, P.sx, ROW_HOR, Math.max(30, 420 * s));
        glow.addColorStop(0, `rgba(255,150,70,${Math.min(0.6, 0.2 + s * 0.5)})`); glow.addColorStop(1, 'rgba(255,150,70,0)');
        ctx.fillStyle = glow; ctx.fillRect(P.sx - 500 * s - 40, ROW_HOR - 400 * s - 40, 1000 * s + 80, 800 * s + 80);
        ctx.fillStyle = '#ff9a4a'; ctx.fillRect(P.sx - w / 2, top, w, 210 * s);                 // the open harbor (the burning sky)
        ctx.fillStyle = '#c0582a'; ctx.fillRect(P.sx - w / 2, top + 150 * s, w, 60 * s);
        ctx.fillStyle = '#2a1a10'; ctx.fillRect(P.sx - w / 2 - 20 * s, top - 20 * s, w + 40 * s, 30 * s);   // the pier's edge
        // the ladder down to the water
        ctx.fillStyle = '#5a3a22'; ctx.fillRect(P.sx - 40 * s, top, 10 * s, 260 * s); ctx.fillRect(P.sx + 30 * s, top, 10 * s, 260 * s);
        for (let i = 0; i < 7; i++) ctx.fillRect(P.sx - 40 * s, top + 20 * s + i * 34 * s, 80 * s, 6 * s);
        // Barnacle's lantern, swinging
        const a = Math.sin(t * 2) * 0.3, lx = P.sx + 90 * s + Math.sin(a) * 40 * s, ly = top + 40 * s;
        circle(ctx, lx, ly, 60 * s + 10, 'rgba(255,210,120,0.25)'); rrect(ctx, lx - 10 * s, ly - 14 * s, 20 * s, 28 * s, 4 * s, '#ffd27a');
        if (s > 0.25) outlinedText(ctx, 'THE PIER!', P.sx, top - 40 * s, Math.min(40, 14 + s * 20), '#ffe066');
    },

    // ---- he's beaten TWICE... and then: KRUNCH. (a picture scene) ----
    startBite(game) {
        this.phase = 'bite'; this.biteI = -1; Sound.play('rumble');
        Dialog.start(STORY.gnasherBite, () => { Sound.play('whoosh'); this.startSwim(game, this.z); });
    },
    drawBite(ctx, game) {
        const W = VIEW_W, H = VIEW_H, t = performance.now() / 1000, i = Dialog.active ? Dialog.i : 9;
        if (this.biteI !== i) { this.biteI = i; this.biteT = 0; }
        this.biteT += 1 / 60;
        ctx.fillStyle = '#06080c'; ctx.fillRect(0, 0, W, H);
        const sky = ctx.createLinearGradient(0, 0, 0, 260); sky.addColorStop(0, '#1a0c08'); sky.addColorStop(1, '#3a1a10');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 260);
        for (let k = 0; k < 6; k++) { ctx.fillStyle = '#2a1a10'; ctx.fillRect(60 + k * 170, 0, 26, 270); }               // dock posts
        ctx.fillStyle = '#3a2414'; ctx.fillRect(0, 0, W, 40);                                                           // the planks above
        for (let k = 0; k < 20; k++) { ctx.fillStyle = `rgba(255,130,40,${0.3 + Math.sin(t * 3 + k) * 0.15})`; ctx.fillRect(k * 52 + 10, 36, 20, 3); }
        const wg = ctx.createLinearGradient(0, 260, 0, H); wg.addColorStop(0, '#12303a'); wg.addColorStop(1, '#06141a');
        ctx.fillStyle = wg; ctx.fillRect(0, 260, W, H - 260);
        const bx = W / 2, by = 262 + Math.sin(t * 2) * 3;
        const boatHalf = (x, y, rot, side) => {                // one half of the rowboat (side -1 = back half, 1 = front half)
            ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
            ctx.fillStyle = '#5a3a22'; ctx.beginPath();
            if (side < 0) { ctx.moveTo(-170, -20); ctx.lineTo(0, -20); ctx.lineTo(-10, 0); ctx.lineTo(8, 12); ctx.lineTo(-6, 26); ctx.lineTo(-150, 26); }
            else { ctx.moveTo(0, -20); ctx.lineTo(170, -30); ctx.lineTo(150, 26); ctx.lineTo(-4, 26); ctx.lineTo(10, 12); ctx.lineTo(-8, 0); }
            ctx.closePath(); ctx.fill(); ctx.fillStyle = '#7a5236'; ctx.fillRect(side < 0 ? -170 : 0, -22, 170, 6);
            ctx.restore();
        };
        const heads = (y0, scared) => {                        // everybody bobbing in the water
            const who = ['hero', ...['dana', 'jupiter'].filter((w) => game.progress.party.includes(w))];
            who.forEach((w, n) => { const x = 220 + n * 210, y = y0 + Math.sin(t * 3 + n) * 6; ctx.save(); ctx.beginPath(); ctx.rect(x - 80, 0, 160, y + 6); ctx.clip(); cutPerson(ctx, w, x, y + 20, 1.6); ctx.restore(); ellipse(ctx, x, y + 6, 50, 8, 'rgba(200,240,255,0.35)'); });
            ctx.save(); ctx.beginPath(); ctx.rect(680, 0, 300, y0 + 16); ctx.clip();
            cutDog(ctx, 760, y0 + 20 + Math.sin(t * 4) * 5, 1.4, t, { facing: Math.PI });
            if (game.progress.party.includes('lizard')) cutLizard(ctx, 880, y0 + 18, 1.4, t);
            ctx.restore();
            ellipse(ctx, 760, y0 + 16, 44, 7, 'rgba(200,240,255,0.35)');
            if (game.progress.party.includes('lizard')) { ellipse(ctx, 880, y0 + 16, 40, 7, 'rgba(200,240,255,0.35)'); ctx.strokeStyle = '#a07a4a'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(830, y0 + 10); ctx.lineTo(940, y0 - 10); ctx.stroke(); }
            if (scared) for (let n = 0; n < 8; n++) circle(ctx, 200 + n * 90 + Math.sin(t * 7 + n) * 10, y0 + 8, 6, 'rgba(255,255,255,0.6)');
        };
        if (i <= 1) {                         // calm: the little boat, everybody in it
            boatHalf(bx, by, 0, -1); boatHalf(bx, by, 0, 1);
            ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, by - 18); ctx.clip();
            ['hero', 'dana', 'jupiter'].filter((w) => w === 'hero' || game.progress.party.includes(w)).forEach((w, n) => cutPerson(ctx, w, bx - 110 + n * 70, by - 16, 1.3));
            cutDog(ctx, bx + 110, by - 22, 1.1, t, { facing: 0 });
            ctx.restore();
            for (let n = 0; n < 5; n++) { const q = (t * 0.6 + n / 5) % 1; circle(ctx, bx - 300 + n * 140, 300 + q * 40, 10 * (1 - q), `rgba(200,240,255,${0.3 * (1 - q)})`); }
        } else if (i === 2) {                 // bubbles... right under the boat
            boatHalf(bx, by, 0, -1); boatHalf(bx, by, 0, 1);
            for (let n = 0; n < 16; n++) { const q = (t * 1.6 + n / 16) % 1; circle(ctx, bx + Math.sin(n * 2.3) * 90, H - q * (H - by - 20), 4 + q * 8, `rgba(220,245,255,${0.8 * q})`); }
            circle(ctx, bx, 420, 16, 'rgba(255,224,102,0.5)'); circle(ctx, bx + 50, 420, 16, 'rgba(255,224,102,0.5)');   // two eyes, deep down
        } else if (i === 3) {                 // KRUNCH!
            const k = Math.min(1, this.biteT * 3);
            ctx.save(); ctx.translate(bx, by + 60 - k * 80);
            ctx.fillStyle = '#4a6a5a'; ctx.beginPath(); ctx.ellipse(0, 0, 150, 110, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#2a1018'; ctx.beginPath(); ctx.ellipse(0, -10, 120, 70, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff'; for (let n = 0; n < 8; n++) { ctx.beginPath(); ctx.moveTo(-100 + n * 28, -70); ctx.lineTo(-88 + n * 28, -40); ctx.lineTo(-76 + n * 28, -70); ctx.fill(); ctx.beginPath(); ctx.moveTo(-100 + n * 28, 50); ctx.lineTo(-88 + n * 28, 20); ctx.lineTo(-76 + n * 28, 50); ctx.fill(); }
            circle(ctx, -90, -110, 20, '#ffe066'); circle(ctx, 90, -110, 20, '#ffe066'); circle(ctx, -90, -110, 8, '#1b1b2f'); circle(ctx, 90, -110, 8, '#1b1b2f');
            ctx.restore();
            boatHalf(bx - 20, by - 30, -0.25, -1); boatHalf(bx + 20, by - 30, 0.25, 1);
            for (let n = 0; n < 14; n++) { const a = n / 14 * Math.PI * 2; circle(ctx, bx + Math.cos(a) * 200, by + Math.sin(a) * 60 - 40, 10, 'rgba(200,240,255,0.7)'); }
            outlinedText(ctx, 'KRUNCH!!', W / 2, 110, 80, '#ff5e3a');
        } else if (i <= 9) {                  // the boat in two halves, everybody in the water
            boatHalf(140, by + 10, -0.5, -1); boatHalf(W - 140, by + 10, 0.6, 1);
            heads(300, false);
            for (let n = 0; n < 6; n++) { const q = (t + n / 6) % 1; ellipse(ctx, W / 2, 290, 60 + q * 260, 8 + q * 30, `rgba(200,240,255,${0.3 * (1 - q)})`); }
            const line = Dialog.lines[i] ? Dialog.lines[i].text : '';
            if (/seaweed|Salty/.test(line)) this.drawSteveSeaweed(ctx, 800, 140, this.biteT, /Salty/.test(line));
        } else {                              // ...and behind you: two yellow eyes
            heads(300, true);
            ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(0, 0, W, H);
            const g = 0.7 + Math.sin(t * 4) * 0.3;
            circle(ctx, W / 2 - 50, 230, 26, `rgba(255,224,102,${g})`); circle(ctx, W / 2 + 50, 230, 26, `rgba(255,224,102,${g})`);
            circle(ctx, W / 2 - 50, 230, 10, '#1b1b2f'); circle(ctx, W / 2 + 50, 230, 10, '#1b1b2f');
            ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(W / 2 - 90, 190); ctx.lineTo(W / 2 - 30, 205); ctx.moveTo(W / 2 + 90, 190); ctx.lineTo(W / 2 + 30, 205); ctx.stroke();
        }
    },

    // a close-up: Steve licks a strand of seaweed right off his own eyeball (k = seconds into the line)
    drawSteveSeaweed(ctx, x, y, k, done) {
        const lick = done ? 1 : clamp((k - 0.4) / 1.2, 0, 1);      // the tongue sweeps up and across
        ctx.save(); ctx.translate(x, y);
        circle(ctx, 0, 0, 108, 'rgba(0,0,0,0.5)'); circle(ctx, 0, 0, 102, '#12303a');
        ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 102, 0, Math.PI * 2); ctx.clip();
        ctx.fillStyle = '#ff7ab8'; ctx.fillRect(-60, 70, 120, 60);                            // his pink shirt
        ctx.fillStyle = '#6ac25a'; ctx.beginPath(); ctx.ellipse(0, 30, 72, 58, 0, 0, Math.PI * 2); ctx.fill();   // head
        for (const sd of [-1, 1]) {                                                           // big googly eyes on top
            circle(ctx, sd * 34, -26, 30, '#6ac25a'); circle(ctx, sd * 34, -26, 24, '#ffffff');
            circle(ctx, sd * 34 + (sd < 0 ? 6 : -2), -22, 10, '#1b1b2f'); circle(ctx, sd * 34 + 3, -28, 3, '#ffffff');
        }
        ctx.strokeStyle = '#2a5a22'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 44, 30, 0.15, Math.PI - 0.15); ctx.stroke();   // mouth
        // the seaweed, draped over his LEFT eye... until the tongue flicks it off
        const sx = -34 + lick * 150, sy = -16 - lick * 130, rot = lick * 2.2;
        ctx.save(); ctx.translate(sx, sy); ctx.rotate(rot);
        ctx.strokeStyle = '#2e6b2a'; ctx.lineWidth = 11; ctx.lineCap = 'round';           // three slimy strands hanging right over the eye
        for (const [dx, len] of [[-14, 46], [0, 58], [14, 40]]) { ctx.beginPath(); ctx.moveTo(dx - 4, -30); ctx.quadraticCurveTo(dx + 10, len * 0.4, dx - 2, len); ctx.stroke(); }
        ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-30, -26); ctx.quadraticCurveTo(0, -38, 30, -24); ctx.stroke();
        ctx.strokeStyle = '#5aaa4a'; ctx.lineWidth = 3;
        for (const [dx, len] of [[-14, 46], [0, 58], [14, 40]]) { ctx.beginPath(); ctx.moveTo(dx - 4, -28); ctx.quadraticCurveTo(dx + 8, len * 0.4, dx - 2, len - 4); ctx.stroke(); }
        ctx.restore();
        // the TONGUE: out of his mouth, up over his eye
        if (!done && lick > 0 && lick < 1) {
            const tx = -34 + Math.sin(lick * Math.PI) * 10 + lick * 40, ty = -26 + (1 - Math.sin(lick * Math.PI)) * 60;
            ctx.strokeStyle = '#ff6fa0'; ctx.lineWidth = 16; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(-6, 52); ctx.quadraticCurveTo(-70, 40, tx, ty); ctx.stroke();
            ctx.strokeStyle = '#ffa0c4'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-8, 50); ctx.quadraticCurveTo(-66, 38, tx, ty); ctx.stroke();
            for (let n = 0; n < 4; n++) circle(ctx, tx + Math.sin(n * 2 + k * 9) * 14, ty + n * 6, 3, 'rgba(200,255,200,0.8)');   // slime drips
        }
        if (done || lick >= 1) { ctx.strokeStyle = 'rgba(220,255,220,0.9)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(-34, -26, 19, -2.6, -1.2); ctx.stroke(); circle(ctx, -46, -36, 4, '#ffffff'); }   // a shiny, freshly licked eyeball
        ctx.restore();
        if (!done && lick > 0.2 && lick < 1) outlinedText(ctx, '*SHLLLURP*', 0, 128, 26, '#ff9ac4');
        ctx.restore();
    },

    // ---- THE SWIM! He's right behind you. ----
    startSwim(game, fromZ) {
        this.phase = 'swim'; this.eel = null; this.eelDone = true; this.duck = 0;
        this.z = fromZ; this.x = 0; this.bumpT = 0;
        for (const o of this.objs) o.passed = o.z < this.z;
        const old = this.sw;
        this.sw = { speed: 160, gap: 560, lunge: 0, chomps: 0, air: 1, overT: 0, strokeT: 0, surgeT: 3, check: old ? old.check : fromZ, start: old ? old.start : fromZ, buoyAt: old ? old.buoyAt : fromZ + (this.len - fromZ) / 2, warned: false };
        this.say = null;
        this.speak('dana', old ? '*spits out water* Okay. Again. SWIM!' : 'SWIM! To the pier! GO GO GO!');
        game.state = 'row';
    },
    updateSwim(dt, game) {
        const S = this.sw;
        this.bumpT -= dt; S.overT = Math.max(0, S.overT - dt); S.strokeT = Math.max(0, S.strokeT - dt);
        const steer = (Input.down('d', 'arrowright') ? 1 : 0) - (Input.down('a', 'arrowleft') ? 1 : 0);
        let diving = Input.down('s', 'arrowdown') && S.air > 0.05;
        if (diving) { S.air = Math.max(0, S.air - dt / 2.4); if (S.air <= 0.05) { diving = false; this.speak('lizard', '*gasp* AIR! Need AIR!'); } }
        else S.air = Math.min(1, S.air + dt / 1.6);
        this.duck += ((diving ? 1 : 0) - this.duck) * Math.min(1, dt * 10);
        this.x = clamp(this.x + steer * (diving ? 0.6 : 1.1) * dt, -0.85, 0.85); this.steer = steer;
        if (Input.hit(' ') && !diving) { S.speed = Math.min(300, S.speed + 60); S.strokeT = 0.35; Sound.play('whoosh'); }
        S.speed += (140 - S.speed) * Math.min(1, dt * 1.2);
        const mine = S.speed * (diving ? 0.7 : 1);
        this.z += mine * dt;
        // floating junk: bonk into it and you slow WAY down
        for (const o of this.objs) {
            if (o.passed || o.z > this.z + 10) continue;
            o.passed = true;
            if (['crate', 'duck', 'barrel'].includes(o.type) && Math.abs(o.x - this.x) < 0.18 && !diving && this.bumpT <= 0) {
                this.bumpT = 0.6; S.speed = 70; game.shake = 8; Sound.play('bonk');
                this.bumpWord = { text: o.type === 'duck' ? 'SQUEAK! (steer around the junk!)' : 'CLONK! (steer around the junk!)', t: 1 };
            }
        }
        // the halfway buoy = a checkpoint
        if (this.z >= S.buoyAt && S.check < S.buoyAt) { S.check = S.buoyAt; Sound.play('powerup'); this.bumpWord = { text: 'HALFWAY BUOY! (checkpoint)', t: 1.4 }; }
        // HIM. Right behind you.
        if (S.lunge > 0) {
            S.lunge -= dt;
            if (S.lunge <= 0) {
                if (this.duck > 0.6) {                // you dove: he shoots right over your head and has to turn around
                    S.gap = 620; S.overT = 1.0; game.shake = 10; Sound.play('whoosh');
                    this.bumpWord = { text: 'WHOOSH! He missed!', t: 1 };
                    if (Math.random() < 0.6) this.speak(pick(['dana', 'jupiter', 'lizard'].filter((w) => game.progress.party.includes(w)).concat(['hero'])), pick(['He went right over us!', 'Ha! Too slow, noodle!', 'Now SWIM! While he turns around!']));
                } else {
                    S.chomps++; S.speed = 80; S.gap = 380; game.shake = 16; Sound.play('crunch');
                    this.bumpWord = { text: 'CHOMP!', t: 1 };
                    const opts = SWIM_CHOMP.filter(([w]) => w === 'dog' || game.progress.party.includes(w)); const [w, s] = pick(opts); this.speak(w, s);
                    if (S.chomps >= SWIM_CHOMPS) { this.phase = 'gulp'; this.endT = 0; Sound.play('down'); return; }
                }
            }
        } else {
            // every few seconds he SURGES: no matter how fast you swim, he catches up. That's when you DIVE.
            S.surgeT -= dt;
            if (S.surgeT <= 0 && !S.surging) { S.surging = true; this.bumpWord = { text: 'HE\'S SURGING! Get ready to DIVE!', t: 1.4 }; Sound.play('rumble'); }
            const eelSpeed = S.surging ? mine + 480 : SWIM_EEL_SPEED + (this.z > S.buoyAt ? 15 : 0);
            S.gap = Math.min(700, S.gap + (mine - eelSpeed) * dt);
            if (S.gap < 260 && !S.warned) { S.warned = true; this.speak('dana', 'He\'s GAINING! Swim harder! (tap SPACE!)'); }
            if (S.gap > 400) S.warned = false;
            if (S.gap <= 0) { S.gap = 0; S.lunge = 1.15; S.surging = false; S.surgeT = rand(2.8, 4); Sound.play('sneeze'); }
        }
        if (this.z >= this.len) { this.reachPier(game); }
    },
    reachPier(game) {
        this.phase = 'ashore'; this.sw.lunge = 0; Sound.play('win');
        Dialog.start(STORY.gnasherAshore, () => {
            this.phase = 'done'; game.progress.seen.rowedOut = true; game.save();
            game.enterArea('harbor', 'warehouse');
        });
    },
    // you're IN the water: hands paddling, friends bobbing, Sparky doggy-paddling in front
    drawSwimmers(ctx, game) {
        const W = VIEW_W, H = VIEW_H, t = this.t, S = this.sw, pr = game.progress;
        // the water line, right at your chin
        const wl = H - 215 + Math.sin(t * 2.4) * 5 + this.duck * 140;
        ctx.fillStyle = 'rgba(16,52,64,0.85)'; ctx.fillRect(0, wl, W, H - wl);
        for (let i = 0; i < 6; i++) ellipse(ctx, (i * 190 + t * 40) % (W + 200) - 100, wl + 4, 70, 6, 'rgba(200,240,255,0.25)');
        // friends, bobbing (just their heads and shoulders above the water)
        const bob = (n) => Math.sin(t * 3 + n) * 5;
        const head = (who, x, n, s) => {
            const y = wl + bob(n);
            ctx.save(); ctx.beginPath(); ctx.rect(x - 80, 0, 160, y + 4); ctx.clip();
            cutPerson(ctx, who, x, y + 2 * s, s, -Math.PI / 2);
            ctx.restore();
            ellipse(ctx, x, y + 4, 34 * s, 6, 'rgba(200,240,255,0.35)');
        };
        if (pr.party.includes('dana')) head('dana', 150, 1, 1.5);
        if (pr.party.includes('jupiter')) head('jupiter', W - 290, 2, 1.4);
        if (pr.party.includes('lizard')) {            // Steve, hugging an oar from the boat
            ctx.save(); ctx.beginPath(); ctx.rect(W - 200, 0, 200, wl + 4); ctx.clip();
            cutLizard(ctx, W - 120, wl + 12 + bob(3), 1.4, t, -Math.PI / 2);
            ctx.restore();
            ctx.strokeStyle = '#a07a4a'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(W - 200, wl + 10 + bob(3)); ctx.lineTo(W - 40, wl - 4 + bob(3)); ctx.stroke();
        }
        // Sparky, doggy-paddling just ahead of you
        const sx = W / 2 + this.steer * -6, sy = wl - 30 + bob(4);
        circle(ctx, sx, sy, 22, '#d2691e');
        ctx.fillStyle = '#8a3b14'; ctx.beginPath(); ctx.ellipse(sx - 18, sy - 4, 7, 15, 0.5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(sx + 18, sy - 4, 7, 15, -0.5, 0, 7); ctx.fill();
        for (let i = 0; i < 3; i++) circle(ctx, sx - 30 + i * 30 + Math.sin(t * 12 + i) * 6, sy + 22, 5, 'rgba(255,255,255,0.6)');
        ctx.fillStyle = 'rgba(16,52,64,0.85)'; ctx.fillRect(sx - 40, sy + 14, 80, 30);
        // your own two hands, swimming
        const st = S.strokeT > 0 ? 1 - S.strokeT / 0.35 : 0;
        for (const sd of [-1, 1]) {
            const hx = W / 2 + sd * (180 + Math.sin(st * Math.PI) * 120), hy = H - 40 - Math.sin(st * Math.PI) * 70;
            ctx.fillStyle = '#f2c18d'; ctx.beginPath(); ctx.ellipse(hx, hy, 34, 22, sd * 0.4, 0, Math.PI * 2); ctx.fill();
            if (st > 0) for (let i = 0; i < 3; i++) circle(ctx, hx + sd * i * 14, hy - 20 - i * 8, 6, 'rgba(255,255,255,0.7)');
        }
        // DIVING: everything goes blue and quiet
        if (this.duck > 0.1) {
            ctx.fillStyle = `rgba(10,50,80,${0.7 * this.duck})`; ctx.fillRect(0, 0, W, H);
            for (let i = 0; i < 12; i++) { const q = (t * 0.8 + i / 12) % 1; circle(ctx, (i * 97) % W, H - q * H, 4 + (i % 3) * 3, `rgba(200,240,255,${0.5 * this.duck})`); }
        }
        // he shoots right over you (when you dive in time)
        if (S.overT > 0) {
            const k = 1 - S.overT;
            ctx.strokeStyle = 'rgba(30,50,40,0.9)'; ctx.lineWidth = 120 * (1 - k * 0.8); ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(W / 2 - 40, H + 100 - k * 400); ctx.quadraticCurveTo(W / 2 + 60, H / 2 - k * 200, W / 2, ROW_HOR - k * 60); ctx.stroke();
        }
        // he LUNGES from behind: jaws coming up from the bottom of the screen
        if (S.lunge > 0) {
            const k = 1 - S.lunge / 1.15, jy = H + 160 - k * 220;
            ctx.save(); ctx.translate(W / 2, jy);
            ctx.fillStyle = '#4a6a5a'; ctx.beginPath(); ctx.ellipse(0, 0, 260, 150, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#2a1018'; ctx.beginPath(); ctx.ellipse(0, -20, 200, 90 * k + 10, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-180 + i * 42, -20 - 90 * k); ctx.lineTo(-162 + i * 42, -20 - 50 * k); ctx.lineTo(-144 + i * 42, -20 - 90 * k); ctx.fill(); }
            circle(ctx, -150, -120, 24, '#ffe066'); circle(ctx, 150, -120, 24, '#ffe066'); circle(ctx, -150, -120, 9, '#1b1b2f'); circle(ctx, 150, -120, 9, '#1b1b2f');
            ctx.restore();
            outlinedText(ctx, 'DIVE!  (hold DOWN)', W / 2, H / 2 - 40, 54 + Math.sin(t * 20) * 4, '#ff5e3a');
        } else if (S.gap < 260) {
            ctx.fillStyle = `rgba(255,40,40,${0.25 * (1 - S.gap / 260)})`; ctx.fillRect(0, 0, W, H);
            for (let i = 0; i < 8; i++) { const q = (t * 2 + i / 8) % 1; circle(ctx, W / 2 + Math.sin(i * 3) * 300, H - q * 60, 6, `rgba(220,245,255,${0.7 * (1 - q)})`); }
            outlinedText(ctx, 'HE\'S RIGHT BEHIND YOU! (tap SPACE to swim!)', W / 2, 150, 22, '#ff8fa3');
        }
    },
    drawSwimHud(ctx, game) {
        const W = VIEW_W, H = VIEW_H, S = this.sw;
        outlinedText(ctx, 'SWIM FOR THE PIER!', 16, 20, 18, '#ffe066', 'left');
        outlinedText(ctx, 'SPACE = swim (tap fast!)   LEFT/RIGHT = steer   hold DOWN = dive', 16, 46, 13, '#cfe8ff', 'left');
        // how close is HE? (a little track: you on the right, him chasing from the left)
        const x0 = W - 300, y0 = 22;
        rrect(ctx, x0, y0 - 10, 284, 22, 7, 'rgba(0,0,0,0.6)');
        const ex = x0 + 250 - clamp(S.gap / 700, 0, 1) * 230;
        ellipse(ctx, ex, y0 + 1, 18, 7, '#5aa84e'); circle(ctx, ex + 12, y0 - 1, 3, '#ffe066');
        circle(ctx, x0 + 266, y0 + 1, 8, '#f2c18d');
        outlinedText(ctx, 'OLD GNASHER', x0 + 142, y0 + 26, 12, '#b6ff9e');
        // chomps left + air
        for (let i = 0; i < SWIM_CHOMPS; i++) drawHeart(ctx, 30 + i * 30, 90, 11, i < SWIM_CHOMPS - S.chomps ? '#ff4d6d' : '#3a2a35');
        rrect(ctx, 20, 108, 120, 10, 4, 'rgba(0,0,0,0.6)'); rrect(ctx, 22, 110, 116 * S.air, 6, 3, '#9be7ff');
        outlinedText(ctx, 'AIR', 150, 113, 11, '#9be7ff', 'left');
    },

    bump(game, word) {
        if (this.bumpT > 0) return;
        this.bumpT = 0.6;
        this.noise++;
        this.bumpWord = { text: word, t: 1 };
        game.shake = 10;
        Sound.play('bonk');
        const opts = ROW_BUMP.filter(([w]) => w === 'dog' || game.progress.party.includes(w));
        const [w, s] = pick(opts); this.speak(w, s);
    },

    // ---------- DRAWING (first person!) ----------
    proj(x, z) { const d = z - this.z, s = ROW_K / d; return { d, s, sx: VIEW_W / 2 + (x - this.x) * 400 * s }; },

    draw(ctx, game) {
        const t = this.t, W = VIEW_W, H = VIEW_H;
        if (this.phase === 'bite') { this.drawBite(ctx, game); return; }
        const sh = game.shake ? (Math.random() - 0.5) * game.shake : 0;
        game.shake = Math.max(0, (game.shake || 0) - 0.6);
        const dy = (this.sw ? 30 : -this.duck * 60) + Math.sin(t * 3) * 4 + sh;      // ducking = the whole view drops down
        ctx.save(); ctx.translate(sh, dy);
        // darkness, water and the plank ceiling
        ctx.fillStyle = '#06080c'; ctx.fillRect(-20, -80, W + 40, H + 160);
        const wg = ctx.createLinearGradient(0, ROW_HOR, 0, H + 60);
        wg.addColorStop(0, '#0a1a20'); wg.addColorStop(1, '#1d4a5a');
        ctx.fillStyle = wg; ctx.fillRect(-20, ROW_HOR, W + 40, H);
        const cg = ctx.createLinearGradient(0, -80, 0, ROW_HOR);
        cg.addColorStop(0, '#3a2414'); cg.addColorStop(1, '#0a0806');
        ctx.fillStyle = cg; ctx.fillRect(-20, -80, W + 40, ROW_HOR + 80);
        // ripples and plank lines rushing toward you
        for (let i = 0; i < 14; i++) {
            const z = Math.floor(this.z / 120) * 120 + i * 120 + 60, d = z - this.z;
            if (d < 30) continue;
            const s = ROW_K / d;
            ctx.fillStyle = `rgba(150,220,240,${Math.min(0.25, s * 0.2)})`; ctx.fillRect(W / 2 - 600 * s + Math.sin(z) * 40 * s, ROW_HOR + 140 * s, 300 * s, 2);
            ctx.fillStyle = `rgba(0,0,0,${Math.min(0.6, s * 0.5)})`; ctx.fillRect(-20, ROW_HOR - 170 * s, W + 40, Math.max(1, 6 * s));
            if (i % 2 === 0) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,130,40,${Math.min(0.35, s * 0.25)})`; ctx.fillRect(W / 2 - 200 * s + Math.sin(z * 0.7) * 300 * s, ROW_HOR - 170 * s, 200 * s, Math.max(1, 3 * s)); ctx.globalCompositeOperation = 'source-over'; }  // the burning sky leaking through the cracks
        }
        // the sea door, way at the end: a big slatted metal door, open a crack, purple light spilling out
        const door = this.proj(0, this.len + 120);
        if (this.mode === 'out') { if (door.d > 0) this.drawPier(ctx, door, t); }
        else if (door.d > 0) {
            const s = door.s, w = 300 * s, h = 230 * s, top = ROW_HOR - 190 * s, gap = 50 * s;
            const glow = ctx.createRadialGradient(door.sx, ROW_HOR + 40 * s, 4, door.sx, ROW_HOR + 40 * s, Math.max(20, 360 * s));
            glow.addColorStop(0, `rgba(170,110,255,${Math.min(0.55, 0.15 + s * 0.5)})`); glow.addColorStop(1, 'rgba(170,110,255,0)');
            ctx.fillStyle = glow; ctx.fillRect(door.sx - 400 * s - 40, ROW_HOR - 300 * s - 40, 800 * s + 80, 600 * s + 80);
            ctx.fillStyle = '#1e2026'; ctx.fillRect(door.sx - w / 2 - 14 * s, top - 14 * s, w + 28 * s, h + 14 * s);       // the frame
            ctx.fillStyle = '#3a3e48'; ctx.fillRect(door.sx - w / 2, top, w, h - gap);                                       // the door (lifted up a little)
            ctx.fillStyle = '#2a2d35'; for (let i = 1; i < 8; i++) ctx.fillRect(door.sx - w / 2, top + i * (h - gap) / 8, w, Math.max(1, 3 * s));
            ctx.fillStyle = `rgba(200,150,255,${0.75 + Math.sin(t * 5) * 0.2})`; ctx.fillRect(door.sx - w / 2, top + h - gap, w, gap);   // the crack of light
            ctx.fillStyle = `rgba(180,120,255,${0.25 + Math.sin(t * 5) * 0.08})`;                                              // light on the water
            ctx.beginPath(); ctx.moveTo(door.sx - w / 2, top + h); ctx.lineTo(door.sx + w / 2, top + h); ctx.lineTo(door.sx + w * 1.4, top + h + 120 * s); ctx.lineTo(door.sx - w * 1.4, top + h + 120 * s); ctx.fill();
            if (s > 0.25) outlinedText(ctx, '9', door.sx, top + (h - gap) / 2, Math.min(60, 40 * s + 10), '#ffe066');
        }
        // posts, beams and junk (far ones first)
        const vis = this.objs.filter((o) => o.z > this.z + 20 && o.z < this.z + 3000).sort((a, b) => b.z - a.z);
        for (const o of vis) {
            const P = this.proj(o.x || 0, o.z), s = P.s, fog = Math.min(1, 1.6 * s);
            if (o.type === 'post') {
                const w = 70 * s;
                ctx.fillStyle = `rgb(${Math.round(90 * fog)},${Math.round(60 * fog)},${Math.round(38 * fog)})`;
                ctx.fillRect(P.sx - w / 2, ROW_HOR - 200 * s, w, 360 * s);
                ctx.fillStyle = `rgba(0,0,0,0.3)`; ctx.fillRect(P.sx + w * 0.15, ROW_HOR - 200 * s, w * 0.35, 360 * s);
                ctx.fillStyle = `rgba(60,140,80,${0.6 * fog})`; ctx.fillRect(P.sx - w / 2, ROW_HOR + 110 * s, w, 50 * s);     // slimy green bottom
            } else if (o.type === 'beam') {
                ctx.fillStyle = `rgb(${Math.round(110 * fog)},${Math.round(72 * fog)},${Math.round(44 * fog)})`;
                ctx.fillRect(-20, ROW_HOR - 200 * s, W + 40, 150 * s);
                if (s > 0.35) outlinedText(ctx, 'LOW BEAM! (hold DOWN to duck)', W / 2, ROW_HOR - 50 * s - 14, Math.min(22, 10 + s * 8), '#ffe066');
            } else {
                const y = ROW_HOR + 130 * s + Math.sin(t * 2 + o.z) * 4 * s;
                if (o.type === 'crate') rrect(ctx, P.sx - 40 * s, y - 50 * s, 80 * s, 60 * s, 4 * s, `rgb(${Math.round(140 * fog)},${Math.round(106 * fog)},${Math.round(58 * fog)})`);
                if (o.type === 'barrel') { ellipse(ctx, P.sx, y - 20 * s, 34 * s, 40 * s, `rgb(${Math.round(110 * fog)},${Math.round(70 * fog)},${Math.round(40 * fog)})`); }
                if (o.type === 'duck') { ellipse(ctx, P.sx, y - 14 * s, 32 * s, 22 * s, `rgb(${Math.round(255 * fog)},${Math.round(210 * fog)},${Math.round(40 * fog)})`); circle(ctx, P.sx + 22 * s, y - 36 * s, 16 * s, `rgb(${Math.round(255 * fog)},${Math.round(210 * fog)},${Math.round(40 * fog)})`); }
            }
        }
        ctx.restore();
        this.drawEel(ctx, game);

        if (this.sw) { this.drawSwimmers(ctx, game); Particles.draw(ctx); this.drawSwimHud(ctx, game); this.drawCommon(ctx, game); return; }
        // YOUR BOAT (it doesn't move when you duck: YOU do)
        const rowA = Math.sin(t * 3);
        ctx.fillStyle = '#5a3a22';
        ctx.beginPath(); ctx.moveTo(W / 2 - 300, H + 10); ctx.lineTo(W / 2 - 90, H - 120); ctx.lineTo(W / 2 + 90, H - 120); ctx.lineTo(W / 2 + 300, H + 10); ctx.fill();
        ctx.fillStyle = '#7a5236'; ctx.beginPath(); ctx.moveTo(W / 2 - 80, H - 118); ctx.lineTo(W / 2, H - 150); ctx.lineTo(W / 2 + 80, H - 118); ctx.fill();
        // the oars, rowing
        ctx.strokeStyle = '#a07a4a'; ctx.lineWidth = 10; ctx.lineCap = 'round';
        for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(W / 2 + sd * 180, H - 10); ctx.lineTo(W / 2 + sd * (330 + rowA * 30), H - 90 + rowA * 30); ctx.stroke(); }
        // Sparky, sitting up front (the back of his head)
        const sx = W / 2 + this.steer * -6, sy = H - 150;
        ellipse(ctx, sx, sy + 20, 26, 22, '#d2691e');
        circle(ctx, sx, sy - 10, 20, '#d2691e');
        // floppy ears (he's a DOG)
        const flop = Math.sin(t * 4) * 0.15;
        ctx.fillStyle = '#8a3b14';
        ctx.save(); ctx.translate(sx - 16, sy - 20); ctx.rotate(0.5 + flop); ctx.beginPath(); ctx.ellipse(0, 10, 7, 16, 0, 0, 7); ctx.fill(); ctx.restore();
        ctx.save(); ctx.translate(sx + 16, sy - 20); ctx.rotate(-0.5 - flop); ctx.beginPath(); ctx.ellipse(0, 10, 7, 16, 0, 0, 7); ctx.fill(); ctx.restore();
        rrect(ctx, sx - 18, sy + 2, 36, 7, 3, '#2f80ed');          // his collar
        circle(ctx, sx, sy + 10, 3, '#ffd23f');
        if (Math.random() < 0.05) flame(sx, sy - 30, -Math.PI / 2, 20, 0.3);
        // Steve's tail, hanging over the side, dragging in the water
        if (game.progress.party.includes('lizard')) { ctx.strokeStyle = '#5aa84e'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(W / 2 + 250, H - 30); ctx.quadraticCurveTo(W / 2 + 300, H - 10 + Math.sin(t * 4) * 6, W / 2 + 330, H + 10); ctx.stroke(); }
        Particles.draw(ctx);

        // ---- the HUD ----
        outlinedText(ctx, 'UNDER THE DOCKS', 16, 20, 18, '#ffe066', 'left');
        outlinedText(ctx, 'LEFT/RIGHT = steer     DOWN = duck (no steering while ducking!)', 16, 46, 13, '#cfe8ff', 'left');
        // the SHHH meter
        rrect(ctx, W - 236, 12, 220, 22, 7, 'rgba(0,0,0,0.6)');
        for (let i = 0; i < ROW_NOISE; i++) rrect(ctx, W - 232 + i * 43, 16, 39, 14, 4, i < this.noise ? '#ff4d6d' : 'rgba(255,255,255,0.12)');
        outlinedText(ctx, 'NOISE (shhh!)', W - 126, 46, 12, '#ffd0a8');
        if (this.phase === 'eel' && this.eel) { rrect(ctx, W / 2 - 160, 60, 320, 22, 7, 'rgba(0,0,0,0.6)'); rrect(ctx, W / 2 - 158, 62, 316 * (1 - this.eelHits / this.eelNeed), 18, 5, '#5aa84e'); for (let i = 0; i < ROW_BOAT_HP; i++) drawHeart(ctx, 30 + i * 30, 90, 11, i < this.boatHP ? '#ff4d6d' : '#3a2a35'); outlinedText(ctx, 'BOAT', 30 + ROW_BOAT_HP * 30, 91, 12, '#ffffff', 'left'); outlinedText(ctx, 'OLD GNASHER', W / 2, 72, 13, '#ffffff'); outlinedText(ctx, 'Steer to the GREEN ARROW, then SPACE to bonk!', W / 2, 98, 14, '#ffe066'); }
        this.drawCommon(ctx, game);
    },
    drawCommon(ctx, game) {
        const W = VIEW_W, H = VIEW_H;
        // how far to the sea door (or back to the pier)
        const k = clamp(this.z / this.len, 0, 1);
        rrect(ctx, W / 2 - 150, H - 22, 300, 10, 5, 'rgba(0,0,0,0.6)'); rrect(ctx, W / 2 - 148, H - 20, Math.max(6, 296 * k), 6, 3, '#b48cff');
        if (this.bumpWord && this.bumpWord.t > 0) { this.bumpWord.t -= 1 / 60; outlinedText(ctx, this.bumpWord.text, W / 2, 140, 30, '#ff8fa3'); }
        // who's talking
        if (this.say) {
            const sp = SPEAKERS[this.say.who], name = Dialog.fill(sp ? sp.name : '');
            rrect(ctx, 16, H - 112, 560, 62, 10, 'rgba(10,6,14,0.85)');
            outlinedText(ctx, name, 30, H - 96, 13, ROW_SPEAKER_COLORS[this.say.who] || '#ffffff', 'left');
            outlinedText(ctx, this.say.text, 30, H - 72, 15, '#ffffff', 'left');
        }
        if (this.phase === 'heard') {
            ctx.fillStyle = 'rgba(10,5,15,0.75)'; ctx.fillRect(0, 0, W, H);
            outlinedText(ctx, '*creak*  "...Who\'s down there?"', W / 2, H / 2 - 50, 30, '#d8b4ff');
            outlinedText(ctx, this.mode === 'out' ? 'A Shade on the dock heard you! You hide back by the sea door until it\'s quiet...' : 'A Shade on the dock heard you! Barnacle pulls you back to the pier...', W / 2, H / 2, 18, '#ffffff');
            if (this.endT > 2.6) outlinedText(ctx, 'ENTER = try again (QUIETLY this time)', W / 2, H / 2 + 50, 20, '#ffe066');
        }
        if (this.phase === 'gulp') {
            ctx.fillStyle = 'rgba(10,30,45,0.8)'; ctx.fillRect(0, 0, W, H);
            outlinedText(ctx, 'GLUB GLUB! Too many chomps!', W / 2, H / 2 - 50, 34, '#9be7ff');
            outlinedText(ctx, 'Everybody grabs a floating crate and catches their breath...', W / 2, H / 2, 18, '#ffffff');
            if (this.endT > 2.2) outlinedText(ctx, 'ENTER = swim again' + (this.sw.check > this.sw.start ? ' (from the halfway buoy)' : ''), W / 2, H / 2 + 50, 20, '#ffe066');
        }
        if (this.mode !== 'out' && (this.phase === 'door' || this.phase === 'done')) {
            ctx.fillStyle = `rgba(142,68,255,${Math.min(0.6, this.endT * 0.3)})`; ctx.fillRect(0, 0, W, H);
            outlinedText(ctx, 'THE SEA DOOR', W / 2, H / 2 - 30, 40, '#ffffff');
            outlinedText(ctx, '*clack clack clack clack*', W / 2, H / 2 + 20, 18, '#d8b4ff');
        }
    },
};
