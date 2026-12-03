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
const ROW_SPEAKER_COLORS = { lizard: '#b6ff9e', dana: '#9be7ff', jupiter: '#d8b4ff', dog: '#ffd0a8', hero: '#ffffff', doc: '#cfe8ff' };

const Row = {
    start(game) {
        this.game = game;
        const R = (() => { let s = 99; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })();
        // build the course: pairs of posts with a gap to steer through, low beams, floating junk
        this.objs = [];
        let lane = 0;
        for (let z = 500; z < ROW_LEN - 600; z += 260 + R() * 140) {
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
        this.talkI = 0; this.say = null; this.phase = 'row'; this.endT = 0; this.bumpT = 0;
        game.state = 'row';
        Sound.play('whoosh');
    },

    speak(who, text) { this.say = { who, text: Dialog.fill(text), t: 3.2 }; },

    update(dt, game) {
        this.t += dt;
        if (this.say) { this.say.t -= dt; if (this.say.t <= 0) this.say = null; }
        if (this.phase === 'heard') {
            this.endT += dt;
            if (this.endT > 2.6 && Input.hit('enter', ' ')) { const rz = this.z >= ROW_LEN / 2 ? ROW_LEN / 2 : 0; this.start(game); this.restartZ = 0; if (rz) { this.z = rz; for (const o of this.objs) if (o.z < rz) o.passed = true; this.talkI = ROW_TALK.findIndex((x) => x[0] > rz); if (this.talkI < 0) this.talkI = ROW_TALK.length; this.speak('dana', 'Okay. From the middle. QUIETLY this time.'); } }
            return;
        }
        if (this.phase === 'eel') { this.updateEel(dt, game); return; }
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
        while (this.talkI < ROW_TALK.length && this.z >= ROW_TALK[this.talkI][0]) { const [, who, text] = ROW_TALK[this.talkI++]; if (who === 'hero' || who === 'dog' || game.progress.party.includes(who)) this.speak(who, text); }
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
        if (this.z >= ROW_EEL_AT && !this.eelDone) { this.startEel(game); return; }
        if (this.z >= ROW_LEN) { this.phase = 'door'; this.endT = 0; Sound.play('moan'); }
    },

    // ---- OLD GNASHER: a giant grumpy eel who lives under the docks ----
    //   BUBBLES on one side = he's about to lunge from THAT side. Steer to the OTHER side!
    //   When he misses, his head gets STUCK by the boat: press SPACE to BONK it with an oar.
    //   Three bonks and he swims off. (He can't sink you. He just CHOMPS.)
    startEel(game) {
        this.phase = 'eel'; this.eelHits = 0; this.eelDone = false; this.boatHP = ROW_BOAT_HP; this.chompRow = 0;
        this.eel = { state: 'intro', t: 2.6, side: 1 };
        Sound.play('rumble'); game.shake = 12;
        this.speak('lizard', 'Is that a NOODLE? A giant, ANGRY noodle?!');
    },
    updateEel(dt, game) {
        const E = this.eel;
        E.t -= dt;
        const steer = (Input.down('d', 'arrowright') ? 1 : 0) - (Input.down('a', 'arrowleft') ? 1 : 0);
        this.x = clamp(this.x + steer * 2.4 * dt, -0.85, 0.85); this.steer = steer;
        const mad = this.eelHits >= 2, tell = mad ? 1.9 : 2.2;   // lots of time to see the bubbles and steer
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
                if (this.eelHits >= ROW_EEL_HITS) { E.state = 'leave'; E.t = 2.2; Sound.play('win'); this.speak('lizard', 'He\'s swimming away! ...He looks SULKY.'); return; }
                E.state = 'back'; E.t = 1.0;
            } else if (E.t <= 0) { E.state = 'back'; E.t = 1.0; }
        } else if (E.state === 'back' && E.t <= 0) { E.state = 'bubbles'; E.t = tell; E.side = Math.random() < 0.5 ? -1 : 1; E.faked = false; }
        else if (E.state === 'flip' && E.t <= 0) {
            // everybody climbs back in, soaking wet... and he's waiting. Try again!
            this.boatHP = ROW_BOAT_HP; this.x = 0;          // (your bonks still count!)
            E.state = 'intro'; E.t = 2.0;
            this.speak('dana', '*spits out water* Everybody back in the boat. We are NOT losing to a NOODLE.');
        }
        else if (E.state === 'leave' && E.t <= 0) { this.eelDone = true; this.eel = null; this.phase = 'row'; this.speak('dana', 'Okay. That was a lot. Keep rowing. QUIETLY.'); }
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
        if (E.state === 'leave') { hx = W / 2; hy = 330 + (2.2 - E.t) * 80; size = 1 - (2.2 - E.t) * 0.3; }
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
        if (E.state === 'intro') outlinedText(ctx, 'OLD GNASHER', W / 2, 140, 44, '#b6ff9e');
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
        const sh = game.shake ? (Math.random() - 0.5) * game.shake : 0;
        game.shake = Math.max(0, (game.shake || 0) - 0.6);
        const dy = -this.duck * 60 + Math.sin(t * 3) * 4 + sh;      // ducking = the whole view drops down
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
        const door = this.proj(0, ROW_LEN + 120);
        if (door.d > 0) {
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
        if (this.phase === 'eel' && this.eel) { rrect(ctx, W / 2 - 160, 60, 320, 22, 7, 'rgba(0,0,0,0.6)'); rrect(ctx, W / 2 - 158, 62, 316 * (1 - this.eelHits / ROW_EEL_HITS), 18, 5, '#5aa84e'); for (let i = 0; i < ROW_BOAT_HP; i++) drawHeart(ctx, 30 + i * 30, 90, 11, i < this.boatHP ? '#ff4d6d' : '#3a2a35'); outlinedText(ctx, 'BOAT', 30 + ROW_BOAT_HP * 30, 91, 12, '#ffffff', 'left'); outlinedText(ctx, 'OLD GNASHER', W / 2, 72, 13, '#ffffff'); outlinedText(ctx, 'Steer to the GREEN ARROW, then SPACE to bonk!', W / 2, 98, 14, '#ffe066'); }
        // how far to the sea door
        const k = clamp(this.z / ROW_LEN, 0, 1);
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
            outlinedText(ctx, 'A Shade on the dock heard you! Barnacle pulls you back to the pier...', W / 2, H / 2, 18, '#ffffff');
            if (this.endT > 2.6) outlinedText(ctx, 'ENTER = try again (QUIETLY this time)', W / 2, H / 2 + 50, 20, '#ffe066');
        }
        if (this.phase === 'door' || this.phase === 'done') {
            ctx.fillStyle = `rgba(142,68,255,${Math.min(0.6, this.endT * 0.3)})`; ctx.fillRect(0, 0, W, H);
            outlinedText(ctx, 'THE SEA DOOR', W / 2, H / 2 - 30, 40, '#ffffff');
            outlinedText(ctx, '*clack clack clack clack*', W / 2, H / 2 + 20, 18, '#d8b4ff');
        }
    },
};
