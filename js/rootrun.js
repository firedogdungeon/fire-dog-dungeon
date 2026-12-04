// ============================================================
//  ROOTRUN.JS - MOSSBEARD'S ROOT CHUTE (Granny's giant mushroom -> the capital)
//
//  Mossbeard's roots run under the WHOLE country. (Trees talk to each
//  other through their roots. Mossbeard just talks... slower.)
//  He twists them into one long chute... and grows everybody a BIKE.
//
//    LEFT / RIGHT = ride around the tube (up the walls! upside down!)
//    SPACE        = HOP (over the low root knots)
//
//  Dodge root knots, boulders and root curtains (find the gap!).
//  Grab the glowing mushrooms. 3 bonks = WIPEOUT (back to the last checkpoint).
// ============================================================

const ROOT_LEN = 52000;      // how far it is to the capital
const ROOT_HULL = 3;         // bonks before you wipe out
const ROOT_FAR = 2200;       // how far down the tube you can see
const ROOT_D = 260;          // (perspective: bigger = flatter)
const ROOT_RN = 300;         // how big the tube is right where you are
const ROOT_TALK = [
    [1500, 'lizard', 'WHEEEEEEE! No BRAKES! There are NO BRAKES!'],
    [6500, 'jupiter', 'The roots are singing! Can you hear it? ...Okay, that might be Steve.'],
    [12000, 'doc', 'Fascinating! These roots run under the WHOLE country. Every tree is connected to every other tree!'],
    [18000, 'dana', 'Stay off the walls unless you have to. ...And he\'s upside down. Okay.'],
    [26000, 'hero', 'Halfway there! Keep going!'],
    [32000, 'lizard', 'I think I left my stomach back at Granny\'s.'],
    [39000, 'jupiter', 'Mossbeard says... almost...... there.......'],
    [46000, 'dana', 'Light up ahead! That has to be the drain. Get ready!'],
];
const ROOT_COLORS = { hero: '#9be7ff', dog: '#ffb27a', dana: '#9be7ff', lizard: '#b6ff9e', jupiter: '#d8b4ff', doc: '#cfe8ff' };

const RootRun = {
    start(game) {
        this.game = game;
        this.d = this.restartD || 0; this.restartD = 0;
        this.objs = this.build();
        for (const o of this.objs) if (o.z < this.d + 400) o.done = true;
        this.th = 0; this.om = 0; this.speed = 0; this.hop = 0; this.hull = ROOT_HULL; this.t = 0; this.inv = 0;
        this.phase = 'go'; this.endT = 0; this.say = null; this.word = null; this.coins = 0;
        this.talkI = ROOT_TALK.findIndex((x) => x[0] > this.d); if (this.talkI < 0) this.talkI = ROOT_TALK.length;
        game.state = 'rootrun';
        Sound.play('whoosh');
        this.pop(this.d ? 'CHECKPOINT!' : 'GO!', '#b6ff9e');
    },

    // the same chute every time (so you can learn it). Harder the further down you go.
    build() {
        let s = 7;
        const R = () => (s = (s * 9301 + 49297) % 233280) / 233280;
        const o = [];
        for (let z = 2600; z < ROOT_LEN - 2000;) {
            const k = z / ROOT_LEN, r = R();
            if (r < 0.34) o.push({ type: 'knot', z, a: R() * Math.PI * 2, w: 0.3 });
            else if (r < 0.58) o.push({ type: 'rock', z, a: R() * Math.PI * 2, w: 0.34 });
            else if (r < 0.8 && k > 0.1) {
                // a curtain of roots across the whole tube... except one GAP. Ride around to it!
                const gap = R() * Math.PI * 2, gw = 1.6 - k * 0.5;
                o.push({ type: 'curtain', z, a: gap + Math.PI, w: Math.PI - gw / 2, gap });
            } else { const a = R() * Math.PI * 2; for (let i = 0; i < 4; i++) o.push({ type: 'shroom', z: z + i * 150, a: a + i * 0.22, w: 0.26 }); }
            if (k > 0.35 && R() < 0.4) o.push({ type: R() < 0.5 ? 'knot' : 'rock', z: z + 70, a: R() * Math.PI * 2, w: 0.3 });
            z += 950 - k * 400 + R() * 500;
        }
        return o;
    },

    speak(who, text) { if (who !== 'hero' && who !== 'dog' && !this.game.progress.party.includes(who)) return; this.say = { who, text: Dialog.fill(text), t: 3.2 }; },
    pop(text, color = '#ffffff') { this.word = { text, color, t: 1.1 }; },

    update(dt, game) {
        this.t += dt;
        Particles.update(dt);
        if (this.say) { this.say.t -= dt; if (this.say.t <= 0) this.say = null; }
        if (this.word) { this.word.t -= dt; if (this.word.t <= 0) this.word = null; }
        if (this.phase === 'crash') {
            this.endT += dt;
            if (this.endT > 2 && Input.hit('enter', ' ')) { this.restartD = this.d >= ROOT_LEN / 2 ? ROOT_LEN / 2 : 0; this.start(game); }
            return;
        }
        if (this.phase === 'arrive') {
            this.speed = Math.max(0, this.speed - 700 * dt); this.d += this.speed * dt; this.endT += dt;
            this.th *= Math.max(0, 1 - dt * 3);
            if (this.endT > 2.4) this.finish(game);
            return;
        }
        // ride around the tube. Let go and you slide back down to the bottom (it's a half-pipe!)
        const st = (Input.down('d', 'arrowright') ? 1 : 0) - (Input.down('a', 'arrowleft') ? 1 : 0);
        this.om += (st * 3.3 - this.om) * Math.min(1, dt * 7);
        this.th += (this.om - Math.sin(this.th) * (st ? 0.35 : 1.1)) * dt;
        this.th = Math.atan2(Math.sin(this.th), Math.cos(this.th));
        if (Input.hit(' ', 'w', 'arrowup') && this.hop <= 0) { this.hop = 0.6; Sound.play('jump'); }
        this.hop -= dt; this.inv -= dt;
        const target = 780 + (this.d / ROOT_LEN) * 380;
        this.speed += clamp(target - this.speed, -900 * dt, 320 * dt);
        this.d += this.speed * dt;
        for (const o of this.objs) {
            if (o.done || o.z > this.d) continue;
            o.done = true;
            let df = o.a - this.th; df = Math.atan2(Math.sin(df), Math.cos(df));
            if (o.type === 'shroom') { if (Math.abs(df) < 0.32) { this.coins++; Sound.play('coin'); } continue; }
            if (Math.abs(df) > o.w + 0.12) { if (o.type !== 'curtain' && Math.abs(df) < o.w + 0.4) this.pop(pick(['CLOSE ONE!', 'WHOA!', 'NICE!']), '#9be7ff'); else if (o.type === 'curtain') this.pop('THROUGH THE GAP!', '#b6ff9e'); continue; }
            if (o.type === 'knot' && this.hop > 0) { this.pop('HOP!', '#ffe066'); continue; }
            if (this.inv > 0) continue;
            this.hull--; this.inv = 1.2; this.speed *= 0.45; game.shake = 14;
            Sound.play('thud');
            this.pop(o.type === 'curtain' ? 'TANGLED!' : o.type === 'rock' ? 'BONK!' : 'TRIPPED!', '#ff8fa3');
            if (this.hull <= 0) { this.phase = 'crash'; this.endT = 0; Sound.play('down'); return; }
        }
        while (this.talkI < ROOT_TALK.length && this.d >= ROOT_TALK[this.talkI][0]) { const [, w, s] = ROOT_TALK[this.talkI++]; this.speak(w, s); }
        if (this.d >= ROOT_LEN) { this.phase = 'arrive'; this.endT = 0; Sound.play('freed'); }
    },

    finish(game) {
        const pr = game.progress;
        pr.coins += this.coins; pr.seen.rootRun = true; game.save();
        game.enterArea('roots', 'end');
    },

    // ---------- DRAWING ----------
    // a point on the tube wall: angle a (0 = the bottom under YOU), z = how far ahead
    proj(a, z) {
        const cx = VIEW_W / 2, cy = VIEW_H / 2 - 30;
        const r = ROOT_RN * ROOT_D / (ROOT_D + Math.max(-ROOT_D * 0.5, z)), ang = a - this.th + Math.PI / 2;
        return { x: cx + Math.cos(ang) * r, y: cy + Math.sin(ang) * r, r, s: r / ROOT_RN, ang };
    },
    draw(ctx, game) {
        const W = VIEW_W, H = VIEW_H, t = this.t, cx = W / 2, cy = H / 2 - 30;
        const sh = game.shake ? (Math.random() - 0.5) * game.shake : 0;
        game.shake = Math.max(0, (game.shake || 0) - 0.6);
        ctx.save(); ctx.translate(sh, sh * 0.5);
        // the tube: warm root-brown up close, black far away... and a glow at the very end
        const end = this.phase === 'arrive' || this.d > ROOT_LEN - 7000;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 520);
        g.addColorStop(0, end ? '#fff2c0' : '#0a1208'); g.addColorStop(0.08, end ? '#a08050' : '#0c0a06'); g.addColorStop(0.35, '#2a1c10'); g.addColorStop(1, '#5a3c22');
        ctx.fillStyle = g; ctx.fillRect(-20, -20, W + 40, H + 40);
        // long roots running down the tube (they spin when YOU ride up the walls)
        for (let i = 0; i < 16; i++) {
            const a = i * Math.PI / 8 + Math.sin(i * 3.1) * 0.08;
            ctx.strokeStyle = i % 2 ? 'rgba(110,80,44,0.8)' : 'rgba(80,56,30,0.8)'; ctx.lineWidth = 7;
            ctx.beginPath();
            for (let z = ROOT_FAR; z >= -100; z -= 200) { const p = this.proj(a + Math.sin((z + this.d) * 0.002 + i) * 0.05, z); if (z === ROOT_FAR) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); }
            ctx.stroke();
        }
        // rings of root (they rush past: that's how you know you're FAST)
        const step = 160, off = this.d % step;
        for (let k = 14; k >= 0; k--) {
            const z = k * step - off, r = ROOT_RN * ROOT_D / (ROOT_D + Math.max(-ROOT_D * 0.5, z));
            ctx.strokeStyle = `rgba(${130 - k * 5},${96 - k * 4},${56 - k * 2},${Math.max(0.1, 0.85 - k * 0.05)})`;
            ctx.lineWidth = Math.max(1, 12 * r / ROOT_RN);
            ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        }
        // little glowing fungus on the walls, flying by
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 24; i++) {
            const zz = ((i * 397 - this.d) % ROOT_FAR + ROOT_FAR) % ROOT_FAR, p = this.proj(i * 1.7, zz);
            circle(ctx, p.x, p.y, Math.max(1, 5 * p.s), `rgba(150,255,140,${0.25 + 0.5 * p.s})`);
        }
        ctx.globalCompositeOperation = 'source-over';
        // things coming down the tube (far ones first)
        const vis = this.objs.filter((o) => !o.done && o.z - this.d < ROOT_FAR && o.z - this.d > -60).sort((a, b) => b.z - a.z);
        for (const o of vis) this.drawObj(ctx, o, o.z - this.d, t);
        // your friends, riding ahead of you
        const crew = ['dana', 'lizard', 'jupiter', 'doc'].filter((w) => game.progress.party.includes(w));
        crew.forEach((w, i) => {
            const z = 330 + i * 150 + Math.sin(t * 0.8 + i) * 50 - (this.phase === 'arrive' ? this.endT * 60 : 0);
            const p = this.proj(this.th + Math.sin(t * 0.6 + i * 2.1) * 0.5, z);
            this.drawRider(ctx, p, w, t + i);
        });
        // YOU (and Sparky in the basket), always at the bottom of the tube
        const lift = this.hop > 0 ? Math.sin((1 - this.hop / 0.6) * Math.PI) * 46 : 0;
        const bx = cx, by = cy + ROOT_RN - 20;
        ellipse(ctx, bx, by + 8, 34, 8, 'rgba(0,0,0,0.35)');
        ctx.save(); ctx.translate(bx, by - lift); ctx.rotate(clamp(this.om * 0.12, -0.35, 0.35));
        if (this.inv > 0 && Math.floor(t * 14) % 2) ctx.globalAlpha = 0.45;
        this.drawBike(ctx, 1.6, t);
        cutPerson(ctx, 'hero', 0, -40, 1.6, -Math.PI / 2);
        rrect(ctx, -18, -18, 36, 16, 4, '#7a5a3a');                      // the basket on the back...
        cutDog(ctx, 0, -26, 0.9, t, { facing: -Math.PI / 2 });          // ...with Sparky in it
        ctx.restore();
        // speed lines
        if (this.speed > 900) { ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 2; for (let i = 0; i < 10; i++) { const a = (i * 2.4 + t * 3) % (Math.PI * 2), r1 = 300 + (i * 37) % 120; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.lineTo(cx + Math.cos(a) * (r1 + 80), cy + Math.sin(a) * (r1 + 80)); ctx.stroke(); } }
        ctx.restore();
        this.drawHud(ctx, game);
    },
    // a bike made of ROOTS, seen from behind
    drawBike(ctx, s, t) {
        ctx.save(); ctx.scale(s, s);
        rrect(ctx, -4, -14, 8, 26, 4, '#2a1a10');                 // back wheel
        ctx.strokeStyle = '#6a4a28'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-12, -16); ctx.quadraticCurveTo(0, -24, 12, -16); ctx.stroke();      // handlebars (a curly root)
        circle(ctx, -13, -17, 2.5, '#b6ff9e'); circle(ctx, 13, -17, 2.5, '#b6ff9e');          // little glowing buds on the ends
        ctx.restore();
    },
    drawRider(ctx, p, who, t) {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.ang - Math.PI / 2);
        const s = p.s * 1.3;
        this.drawBike(ctx, s, t);
        if (who === 'lizard') cutLizard(ctx, 0, -24 * s, s, t, -Math.PI / 2);
        else cutPerson(ctx, who, 0, -24 * s, s, -Math.PI / 2);
        ctx.restore();
    },
    drawObj(ctx, o, z, t) {
        if (o.type === 'curtain') {
            // hanging roots across the tube, all except the GAP
            const p = this.proj(o.a, z), a0 = p.ang - o.w, a1 = p.ang + o.w, cx = VIEW_W / 2, cy = VIEW_H / 2 - 30;
            ctx.fillStyle = 'rgba(70,46,24,0.92)'; ctx.beginPath(); ctx.arc(cx, cy, p.r, a0, a1); ctx.arc(cx, cy, p.r * 0.45, a1, a0, true); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = '#8a6438'; ctx.lineWidth = Math.max(1, 4 * p.s);
            for (let a = a0; a <= a1; a += 0.14) { ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * p.r, cy + Math.sin(a) * p.r); ctx.quadraticCurveTo(cx + Math.cos(a + 0.05) * p.r * 0.7, cy + Math.sin(a + 0.05) * p.r * 0.7, cx + Math.cos(a) * p.r * 0.47, cy + Math.sin(a) * p.r * 0.47); ctx.stroke(); }
            // the gap glows a little, so you can find it
            if (z < 1400) { const gp = this.proj(o.gap, z); ctx.globalCompositeOperation = 'lighter'; circle(ctx, gp.x, gp.y, 40 * gp.s, 'rgba(182,255,158,0.25)'); ctx.globalCompositeOperation = 'source-over'; }
            return;
        }
        const p = this.proj(o.a, z), s = p.s;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.ang - Math.PI / 2);
        if (o.type === 'knot') {
            ellipse(ctx, 0, -12 * s, 46 * s, 20 * s, '#6a4a2a'); ellipse(ctx, -10 * s, -20 * s, 18 * s, 10 * s, '#7a5a34');
            ctx.strokeStyle = '#4a3018'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.arc(14 * s, -16 * s, 9 * s, 0, 5); ctx.stroke();
            if (z < 900) outlinedText(ctx, 'HOP!', 0, -46 * s, Math.max(8, 16 * s), '#ffe066');
        } else if (o.type === 'rock') {
            circle(ctx, 0, -32 * s, 34 * s, '#5a5a64'); circle(ctx, -10 * s, -42 * s, 12 * s, '#7a7a86'); circle(ctx, 12 * s, -24 * s, 6 * s, '#44444c');
        } else if (o.type === 'shroom') {
            ctx.fillStyle = '#e8e2d8'; ctx.fillRect(-4 * s, -18 * s, 8 * s, 18 * s);
            ellipse(ctx, 0, -20 * s, 16 * s, 10 * s, '#7fe36a');
            ctx.globalCompositeOperation = 'lighter'; circle(ctx, 0, -18 * s, 26 * s, 'rgba(150,255,140,0.3)'); ctx.globalCompositeOperation = 'source-over';
        }
        ctx.restore();
    },
    drawHud(ctx, game) {
        const W = VIEW_W, H = VIEW_H;
        outlinedText(ctx, 'MOSSBEARD\'S ROOT CHUTE', 16, 22, 20, '#b6ff9e', 'left');
        outlinedText(ctx, 'LEFT/RIGHT = ride around the tube (up the walls!)   SPACE = hop', 16, 48, 13, '#cfe8ff', 'left');
        for (let i = 0; i < ROOT_HULL; i++) rrect(ctx, W - 150 + i * 44, 12, 38, 20, 6, i < this.hull ? '#7fe36a' : '#3a2a35');
        outlinedText(ctx, 'BIKE', W - 160, 22, 12, '#ffffff', 'right');
        if (this.coins) outlinedText(ctx, `glowing mushrooms: ${this.coins} (= coins!)`, W - 16, 48, 12, '#b6ff9e', 'right');
        const k = clamp(this.d / ROOT_LEN, 0, 1);
        outlinedText(ctx, 'GRANNY\'S', W / 2 - 160, H - 15, 11, '#ffffff', 'right');
        rrect(ctx, W / 2 - 150, H - 20, 300, 10, 5, 'rgba(0,0,0,0.6)'); rrect(ctx, W / 2 - 148, H - 18, Math.max(6, 296 * k), 6, 3, '#7fe36a');
        ctx.fillStyle = '#ffe066'; ctx.fillRect(W / 2 - 1, H - 23, 2, 16);
        outlinedText(ctx, 'THE CAPITAL', W / 2 + 160, H - 15, 11, '#ffffff', 'left');
        if (this.word) outlinedText(ctx, this.word.text, W / 2, 150, 32, this.word.color);
        if (this.say) {
            const sp = SPEAKERS[this.say.who], name = Dialog.fill(sp ? sp.name : '');
            rrect(ctx, 16, 66, 600, 62, 10, 'rgba(10,6,14,0.85)');
            outlinedText(ctx, name, 30, 82, 13, ROOT_COLORS[this.say.who] || '#ffffff', 'left');
            outlinedText(ctx, this.say.text, 30, 106, 15, '#ffffff', 'left');
        }
        if (this.phase === 'crash') {
            ctx.fillStyle = 'rgba(10,5,15,0.75)'; ctx.fillRect(0, 0, W, H);
            outlinedText(ctx, 'WIPEOUT!', W / 2, H / 2 - 60, 48, '#ff9f1c');
            outlinedText(ctx, 'Everybody tumbles into a big soft pile of moss. The roots grow you new bikes...', W / 2, H / 2 - 4, 17, '#ffffff');
            if (this.endT > 2) outlinedText(ctx, `ENTER = try again (from ${this.d >= ROOT_LEN / 2 ? 'the halfway checkpoint' : 'the start'})`, W / 2, H / 2 + 46, 20, '#ffe066');
        }
        if (this.phase === 'arrive') {
            ctx.fillStyle = `rgba(10,5,15,${Math.min(0.7, this.endT * 0.35)})`; ctx.fillRect(0, 0, W, H);
            outlinedText(ctx, 'UNDER THE CAPITAL', W / 2, H / 2 - 20, 44, '#ffe066');
            outlinedText(ctx, 'The chute slows... and gently drops you in a pile.', W / 2, H / 2 + 26, 18, '#ffffff');
        }
    },
};
