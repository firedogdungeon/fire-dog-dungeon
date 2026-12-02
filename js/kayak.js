// ============================================================
//  KAYAK.JS - THE KAYAK ESCAPE (the Resort -> back to Harbor Town, by SEA)
//
//  After King Bongo, EVERYBODY is looking for the fire dog gang.
//  The coast road is crawling with guards. So you sneak back... by water.
//
//    LEFT / RIGHT = steer      UP (hold) = paddle HARD
//    SPACE        = brace for a WAVE (press it as the wave hits: RIDE IT!)
//
//  Watch out for rocks, steaming hot spots and burning driftwood.
//  Miss a wave and it DENTS your kayak. Too many dents and you FLIP.
//  And stay OUT of the searchlights! If one touches you even once,
//  you've been SPOTTED: hide in a sea cave and try again from the last buoy.
// ============================================================

const KAYAK_LEN = 15000;     // how far it is back to Harbor Town
const KAYAK_Y = 470;         // where your kayak is on the screen (you paddle UP)
const KAYAK_HULL = 3;        // waves your kayak can take (if you DON'T ride them) before it flips
const KAYAK_TALK = [
    [200, 'lizard', 'I\'m a FLAMINGO! A paddling flamingo! *paddles with tail* WHEEE!'],
    [1300, 'dana', 'Stay low. Stay quiet. And stay OUT of the searchlights.'],
    [2600, 'jupiter', 'Grandpa always said the sea was the safest road. He did NOT say it was the driest.'],
    [4200, 'dog', '*hangs his head over the side* ...woof. (I don\'t love boats.)'],
    [6000, 'lizard', 'If I fall in, tell my mom... I was a FLAMINGO.'],
    [7600, 'hero', 'Halfway there. Keep paddling!'],
    [9400, 'dana', 'Patrol boats. The Warden\'s got the whole coast covered.'],
    [11400, 'jupiter', 'Is the water supposed to be this warm? It\'s like a BATH.'],
    [13200, 'lizard', 'I see lights! Harbor Town! And... is that a lantern? Somebody\'s waving!'],
];

const Kayak = {
    coast(y) { return 150 + Math.sin(y / 900) * 70 + Math.sin(y / 260) * 18; },     // where the cliffs end and the sea starts

    build() {
        let s = 7;
        const R = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
        const o = [];
        for (let y = 900; y < KAYAK_LEN - 900; y += 170 + R() * 120) {
            const c = this.coast(y), r = R();
            const x = c + 90 + R() * (VIEW_W - c - 160);
            if (r < 0.35) o.push({ type: 'rock', x, y, r: 22 + R() * 10 });
            else if (r < 0.5) o.push({ type: 'vent', x, y, ph: R() * 6 });
            else if (r < 0.62) o.push({ type: 'log', x, y, r: 26 });
            else if (r < 0.7) o.push({ type: 'coin', x, y, r: 12 });
        }
        for (const wy of [2200, 3900, 5600, 8200, 10300, 12600]) o.push({ type: 'wave', y: wy, start: wy });
        // searchlights: patrol boats out at sea, and lookouts on the cliffs
        for (const [y, side] of [[3000, 'boat'], [4700, 'cliff'], [6800, 'boat'], [9000, 'boat'], [9700, 'cliff'], [11600, 'boat'], [12900, 'cliff']]) {
            o.push({ type: 'light', side, y, x: side === 'boat' ? VIEW_W - 140 : this.coast(y) - 40, ph: R() * 6 });
        }
        o.push({ type: 'buoy', y: KAYAK_LEN / 2, x: VIEW_W - 260 });
        return o.sort((a, b) => a.y - b.y);
    },

    start(game) {
        this.game = game;
        this.objs = this.build();
        this.d = this.restartD || 0; this.restartD = 0;
        for (const o of this.objs) if (o.y < this.d) o.done = true;
        this.x = this.coast(this.d) + 260; this.speed = 0; this.spotted = 0; this.t = 0; this.braceT = 0; this.hull = KAYAK_HULL; this.litT = 0;
        this.wipeT = 0; this.phase = 'go'; this.endT = 0; this.say = null; this.talkI = KAYAK_TALK.findIndex((x) => x[0] > this.d); if (this.talkI < 0) this.talkI = KAYAK_TALK.length;
        this.trail = []; this.hist = []; this.coins = 0; this.word = null;
        game.state = 'kayak';
        Sound.play('whoosh');
    },

    speak(who, text) { if (who !== 'hero' && who !== 'dog' && !this.game.progress.party.includes(who)) return; this.say = { who, text: Dialog.fill(text), t: 3.2 }; },
    pop(text, color = '#ffffff') { this.word = { text, color, t: 1.1 }; },
    sy(y) { return KAYAK_Y - (y - this.d); },

    update(dt, game) {
        this.t += dt;
        Particles.update(dt);
        if (this.say) { this.say.t -= dt; if (this.say.t <= 0) this.say = null; }
        if (this.word) { this.word.t -= dt; if (this.word.t <= 0) this.word = null; }
        if (this.phase === 'caught' || this.phase === 'flipped') { this.endT += dt; if (this.endT > 2.6 && Input.hit('enter', ' ')) { this.restartD = this.d >= KAYAK_LEN / 2 ? KAYAK_LEN / 2 : 0; this.start(game); if (this.d) this.speak('dana', 'Okay. From the buoy. And QUIETLY.'); } return; }
        if (this.phase === 'arrive') { this.endT += dt; this.d += 60 * dt; if (this.endT > 2.4) this.finish(game); return; }
        // paddling
        const steer = (Input.down('d', 'arrowright') ? 1 : 0) - (Input.down('a', 'arrowleft') ? 1 : 0);
        this.steer = steer;
        const hard = Input.down('w', 'arrowup');
        let target = hard ? 300 : 210;
        if (this.wipeT > 0) { this.wipeT -= dt; target = 60; }
        this.speed += clamp(target - this.speed, -400 * dt, 200 * dt);
        this.x = clamp(this.x + steer * 260 * dt, this.coast(this.d) + 40, VIEW_W - 40);
        this.d += this.speed * dt;
        this.hist.push(this.x); if (this.hist.length > 50) this.hist.shift();
        if (Input.hit(' ')) this.braceT = 0.45;
        this.braceT -= dt;
        if (Math.random() < 0.4) this.trail.push({ x: this.x, y: this.d });
        if (this.trail.length > 80) this.trail.shift();
        while (this.talkI < KAYAK_TALK.length && this.d >= KAYAK_TALK[this.talkI][0]) { const [, w, s] = KAYAK_TALK[this.talkI++]; this.speak(w, s); }

        let lit = false;
        for (const o of this.objs) {
            if (o.done) continue;
            if (o.y > this.d + 900) break;
            const dy = this.d - o.y;
            if (o.type === 'wave') {
                // the wave rolls TOWARD you
                if (o.start - this.d < 700) o.y -= 140 * dt;
                if (this.d >= o.y) {
                    o.done = true;
                    if (this.braceT > 0) { this.speed = 420; this.pop('RIDE IT!', '#7fffd4'); Sound.play('whoosh'); this.speak(pick(['lizard', 'jupiter', 'dana']), pick(['WOOOOO!', 'SURF\'S UP!', 'Nice one!'])); for (let i = 0; i < 20; i++) Particles.add({ x: this.x + rand(-30, 30), y: KAYAK_Y, vx: rand(-120, 120), vy: rand(-200, -40), life: 0.7, size: 4, color: '#ffffff', drag: 2 }); }
                    else {
                        this.wipeT = 1.0; this.x = clamp(this.x - 90, this.coast(this.d) + 40, VIEW_W - 40); Sound.play('crash'); game.shake = 12;
                        this.hull--;
                        this.pop(this.hull > 0 ? 'SWAMPED! The kayak is DENTED!' : 'FLIPPED!', '#9be7ff');
                        if (this.hull <= 0) { this.phase = 'flipped'; this.endT = 0; Sound.play('down'); return; }
                        this.speak(pick(['lizard', 'dana', 'dog']), pick(['*glub glub*', 'I have water in my EARS!', 'Press SPACE when the wave hits!', 'One more like that and we\'re SWIMMING.']));
                    }
                }
                continue;
            }
            if (o.type === 'light') {
                // a sweeping searchlight
                const sx = o.x, sy = this.sy(o.y);
                o.a = (o.side === 'boat' ? Math.PI : 0) + Math.sin(this.t * 0.55 + o.ph) * 0.75;
                const kx = this.x - sx, ky = KAYAK_Y - sy, kd = Math.hypot(kx, ky);
                if (kd < 470 && Math.abs(angleDiff(Math.atan2(ky, kx), o.a)) < 0.3) lit = true;
                if (o.side === 'boat') o.x = VIEW_W - 140 + Math.sin(this.t * 0.5 + o.ph) * 60;
                if (dy > 650) o.done = true;
                continue;
            }
            if (Math.abs(dy) > 40) continue;
            if (o.type === 'coin') { if (Math.abs(o.x - this.x) < 28 && Math.abs(dy) < 28) { o.done = true; this.coins++; game.progress.coins++; Sound.play('coin'); } continue; }
            if (o.type === 'buoy') { if (dy > 0) { o.done = true; this.pop('CHECKPOINT BUOY!', '#ffe066'); Sound.play('heart'); } continue; }
            if (o.type === 'vent' && Math.sin(this.t * 2 + o.ph) < 0.2) continue;
            if (Math.abs(o.x - this.x) < (o.r || 24) + 14 && Math.abs(dy) < (o.r || 24)) {
                o.done = true;
                this.wipeT = 0.7; game.shake = 8; Sound.play(o.type === 'vent' ? 'steam' : 'bonk');
                this.pop(o.type === 'rock' ? 'BONK!' : o.type === 'vent' ? 'HOT HOT HOT!' : 'OUCH! Burning wood!', '#ff8fa3');
                if (Math.random() < 0.5) this.speak(pick(['lizard', 'dana', 'jupiter']), pick(['Steer! STEER!', 'My flamingo has a dent!', 'That rock came out of NOWHERE!', 'Ow ow ow ow.']));
            }
        }
        // ONE touch of a searchlight and they've seen you (a tiny moment of grace, so a pixel at the edge doesn't count)
        this.litT = lit ? this.litT + dt : 0;
        this.spotted = lit ? 100 : 0;
        if (this.litT > 0.1) { this.phase = 'caught'; this.endT = 0; Sound.play('whistle'); return; }
        if (this.d >= KAYAK_LEN) { this.phase = 'arrive'; this.endT = 0; Sound.play('freed'); }
    },

    finish(game) {
        const pr = game.progress;
        pr.seen.kayaked = true; game.save();
        game.enterArea('harbor', 'kayak');
    },

    // ---------- DRAWING ----------
    draw(ctx, game) {
        const W = VIEW_W, H = VIEW_H, t = this.t;
        const sh = game.shake ? (Math.random() - 0.5) * game.shake : 0;
        game.shake = Math.max(0, (game.shake || 0) - 0.6);
        ctx.save(); ctx.translate(sh, 0);
        // the sea (night, lit orange by the burning sky)
        ctx.fillStyle = '#123a4a'; ctx.fillRect(-20, -20, W + 40, H + 40);
        for (let i = -1; i < 22; i++) {
            const wy = Math.floor(this.d / 40) + i, y = this.sy(wy * 40), h = tileHash(wy, 5);
            ctx.fillStyle = 'rgba(200,240,255,0.12)'; ctx.fillRect((h % W), y, 40 + (h % 30), 2);
            ctx.fillStyle = 'rgba(255,140,60,0.08)'; ctx.fillRect(((h >> 4) % W), y + 20, 30, 2);
        }
        // your wake
        ctx.strokeStyle = 'rgba(220,245,255,0.35)'; ctx.lineWidth = 3;
        ctx.beginPath(); this.trail.forEach((p, i) => { const y = this.sy(p.y); if (i) ctx.lineTo(p.x, y); else ctx.moveTo(p.x, y); }); ctx.stroke();
        // the cliffs along the coast (with burning palm trees)
        ctx.fillStyle = '#5a3a2a';
        ctx.beginPath(); ctx.moveTo(-20, -20);
        for (let y = -40; y <= H + 40; y += 20) ctx.lineTo(this.coast(this.d + (KAYAK_Y - y)), y);
        ctx.lineTo(-20, H + 40); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3;
        ctx.beginPath(); for (let y = -40; y <= H + 40; y += 20) { const x = this.coast(this.d + (KAYAK_Y - y)) + Math.sin(t * 2 + y) * 3; if (y === -40) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke();
        for (let i = -1; i < 9; i++) {
            const wy = Math.floor(this.d / 90) * 90 + i * 90, y = this.sy(wy), h = tileHash(Math.floor(wy / 90), 3);
            if (h % 3 === 0) COAST_THEME.drawPalm(ctx, this.coast(wy) - 70 - (h % 40), y - 30, t, h);
        }
        // everything on the water
        for (const o of this.objs) {
            if (o.done && o.type !== 'light') continue;
            const y = this.sy(o.y);
            if (y < -400 || y > H + 400) continue;
            this.drawThing(ctx, o, y, t);
        }
        // your friends
        this.drawFriends(ctx, t);
        // YOU (and Sparky) in your kayak
        this.drawKayak(ctx, this.x, KAYAK_Y, t, this.steer || 0, ['hero', 'dog']);
        Particles.draw(ctx);
        ctx.restore();
        // the burning-sky glow + embers
        const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(255,90,30,0.25)'); g.addColorStop(0.4, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,10,30,0.3)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        game.drawEmbers();
        this.drawHud(ctx, game);
    },

    drawThing(ctx, o, y, t) {
        if (o.type === 'rock') { ellipse(ctx, o.x, y + 6, o.r + 6, o.r * 0.6, 'rgba(255,255,255,0.25)'); ellipse(ctx, o.x, y, o.r, o.r * 0.75, '#5a5a60'); ellipse(ctx, o.x - 6, y - 6, o.r * 0.5, o.r * 0.3, '#7a7a80'); }
        if (o.type === 'vent') {
            const on = Math.sin(this.t * 2 + o.ph) >= 0.2;
            ellipse(ctx, o.x, y, 26, 14, on ? 'rgba(255,200,160,0.35)' : 'rgba(255,255,255,0.1)');
            if (on) for (let i = 0; i < 4; i++) { const s = (t * 1.2 + i / 4) % 1; circle(ctx, o.x + Math.sin(t * 4 + i) * 8, y - s * 60, 8 + s * 10, `rgba(255,255,255,${0.45 * (1 - s)})`); }
            else outlinedText(ctx, '~', o.x, y - 10, 16, '#ffd0a8');
        }
        if (o.type === 'log') {
            ctx.save(); ctx.translate(o.x, y); ctx.rotate(0.4); rrect(ctx, -30, -8, 60, 16, 6, '#5a3a22'); ctx.restore();
            const f = 14 + Math.sin(t * 9 + o.y) * 5; ctx.fillStyle = '#ff9f1c'; ctx.beginPath(); ctx.moveTo(o.x - 12, y - 4); ctx.quadraticCurveTo(o.x, y - 4 - f * 2, o.x + 12, y - 4); ctx.fill();
        }
        if (o.type === 'coin') { const sq = Math.abs(Math.cos(t * 4 + o.y)); ellipse(ctx, o.x, y, 9 * sq + 1, 9, '#ffd23f'); ellipse(ctx, o.x, y, 5 * sq + 0.5, 5, '#f0b400'); }
        if (o.type === 'buoy') { ellipse(ctx, o.x, y + 10, 16, 6, 'rgba(255,255,255,0.3)'); rrect(ctx, o.x - 10, y - 30, 20, 38, 6, '#c0392b'); ctx.fillStyle = '#ffffff'; ctx.fillRect(o.x - 10, y - 16, 20, 6); circle(ctx, o.x, y - 34, 5, Math.floor(t * 2) % 2 ? '#ffe066' : '#5a4a1a'); }
        if (o.type === 'wave') {
            // a big wave, curling toward you
            ctx.fillStyle = 'rgba(30,90,110,0.9)'; ctx.fillRect(0, y - 30, VIEW_W, 40);
            ctx.fillStyle = '#e8f6ff';
            for (let x = 0; x < VIEW_W; x += 36) { const c = Math.sin(t * 6 + x * 0.05) * 6; ctx.beginPath(); ctx.moveTo(x, y + 10); ctx.quadraticCurveTo(x + 18, y - 26 + c, x + 36, y + 10); ctx.fill(); }
            if (o.y - this.d < 260 && o.y - this.d > 0) outlinedText(ctx, 'WAVE! Press SPACE as it hits you!', VIEW_W / 2, y - 50, 18, '#ffe066');
        }
        if (o.type === 'light') {
            const a = o.a || 0;
            ctx.globalCompositeOperation = 'lighter';
            ctx.fillStyle = 'rgba(255,250,200,0.18)';
            ctx.beginPath(); ctx.moveTo(o.x, y); ctx.lineTo(o.x + Math.cos(a - 0.3) * 470, y + Math.sin(a - 0.3) * 470); ctx.lineTo(o.x + Math.cos(a + 0.3) * 470, y + Math.sin(a + 0.3) * 470); ctx.fill();
            ctx.globalCompositeOperation = 'source-over';
            if (o.side === 'boat') {       // a Warden patrol boat
                ellipse(ctx, o.x, y + 8, 50, 14, 'rgba(255,255,255,0.25)');
                rrect(ctx, o.x - 44, y - 14, 88, 26, 10, '#1f3a6b'); rrect(ctx, o.x - 14, y - 32, 30, 20, 4, '#2f5aa0');
                outlinedText(ctx, 'WARDEN', o.x, y + 1, 10, '#ffe066');
                circle(ctx, o.x - 20, y - 22, 4, Math.floor(t * 4) % 2 ? '#ff4d3a' : '#2f80ed');
            } else {                       // a lookout tower on the cliff
                ctx.fillStyle = '#3a2a20'; ctx.fillRect(o.x - 6, y - 10, 12, 40);
                rrect(ctx, o.x - 18, y - 30, 36, 24, 4, '#5a4a3a');
            }
            circle(ctx, o.x, y, 7, '#fff6c0');
        }
    },

    drawKayak(ctx, x, y, t, steer, riders, float) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(steer * 0.12 + Math.sin(t * 3 + x) * 0.04);
        ellipse(ctx, 0, 10, 26, 40, 'rgba(255,255,255,0.2)');
        if (float) {               // Steve's pink FLAMINGO pool float
            ellipse(ctx, 0, 0, 24, 18, '#ff6fa0'); ellipse(ctx, 0, 0, 12, 8, '#123a4a');
            ctx.strokeStyle = '#ff6fa0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-14, -10); ctx.quadraticCurveTo(-22, -40, -8, -44); ctx.stroke(); circle(ctx, -6, -46, 7, '#ff6fa0');
            ctx.restore();
            drawLizard(ctx, x + 2, y - 6, { facing: -Math.PI / 2 }, t);
            return;
        }
        ctx.fillStyle = riders.includes('dana') ? '#2f80ed' : '#ff9f1c';
        ctx.beginPath(); ctx.ellipse(0, 0, 13, 40, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(0, 4, 8, 26, 0, 0, Math.PI * 2); ctx.fill();
        // the paddle, dipping side to side
        const pa = Math.sin(t * 5 + x) * 0.6;
        ctx.save(); ctx.rotate(pa); ctx.fillStyle = '#c9a24a'; ctx.fillRect(-34, -2, 68, 4); rrect(ctx, -40, -6, 10, 12, 3, '#ffd23f'); rrect(ctx, 30, -6, 10, 12, 3, '#ffd23f'); ctx.restore();
        ctx.restore();
        if (riders.includes('hero')) {
            drawPerson(ctx, x, y + 14, this.game.progress.look, { facing: -Math.PI / 2, noShadow: true });
            const D = this.dogDraw || (this.dogDraw = new Dog(0, 0));
            D.x = x; D.y = y - 14; D.facing = -Math.PI / 2; D.moving = false; D.breathTime = 0; D.drawBody(ctx, t);
        } else {
            drawPerson(ctx, x, y + 14, SPEAKERS.jupiter.look, { facing: -Math.PI / 2, noShadow: true });
            drawPerson(ctx, x, y - 12, SPEAKERS.dana.look, { facing: -Math.PI / 2, noShadow: true });
        }
    },
    hx(i) { const h = this.hist; return h.length ? h[Math.max(0, h.length - 1 - (i + 1) * 14)] : this.x; },
    drawFriends(ctx, t) {
        const pr = this.game.progress, lo = this.coast(this.d) + 40;
        if (pr.party.includes('dana') || pr.party.includes('jupiter')) this.drawKayak(ctx, clamp(this.hx(0) - 70, lo, VIEW_W - 40), KAYAK_Y + 80, t, 0, ['dana', 'jupiter']);
        if (pr.party.includes('lizard')) this.drawKayak(ctx, clamp(this.hx(1) + 70, lo, VIEW_W - 40), KAYAK_Y + 130, t, 0, [], true);
    },

    drawHud(ctx, game) {
        const W = VIEW_W, H = VIEW_H;
        outlinedText(ctx, 'THE KAYAK ESCAPE', 16, 22, 20, '#ffe066', 'left');
        outlinedText(ctx, 'LEFT/RIGHT = steer   UP = paddle hard   SPACE = ride a wave', 16, 48, 13, '#cfe8ff', 'left');
        for (let i = 0; i < KAYAK_HULL; i++) rrect(ctx, W - 150 + i * 44, 12, 38, 20, 6, i < this.hull ? '#ff9f1c' : '#3a2a35');
        outlinedText(ctx, 'KAYAK', W - 160, 22, 12, '#ffffff', 'right');
        outlinedText(ctx, 'Stay out of the searchlights! (One touch = spotted)', W - 16, 48, 12, '#ffd0a8', 'right');
        const k = clamp(this.d / KAYAK_LEN, 0, 1);
        rrect(ctx, W / 2 - 150, H - 20, 300, 10, 5, 'rgba(0,0,0,0.6)'); rrect(ctx, W / 2 - 148, H - 18, Math.max(6, 296 * k), 6, 3, '#7fd3ff');
        outlinedText(ctx, 'HARBOR TOWN', W / 2 + 190, H - 15, 11, '#ffffff', 'left');
        if (this.word) outlinedText(ctx, this.word.text, W / 2, 150, 32, this.word.color);
        if (this.say) {
            const sp = SPEAKERS[this.say.who], name = Dialog.fill(sp ? sp.name : '');
            rrect(ctx, 16, 66, 560, 62, 10, 'rgba(10,6,14,0.85)');      // (up top, so it never covers your friends)
            outlinedText(ctx, name, 30, 82, 13, ROW_SPEAKER_COLORS[this.say.who] || '#ffffff', 'left');
            outlinedText(ctx, this.say.text, 30, 106, 15, '#ffffff', 'left');
        }
        if (this.phase === 'flipped') {
            ctx.fillStyle = 'rgba(10,5,15,0.75)'; ctx.fillRect(0, 0, W, H);
            outlinedText(ctx, 'FLIPPED!', W / 2, H / 2 - 60, 48, '#9be7ff');
            outlinedText(ctx, 'Too many waves! Everybody swims to a sea cave and bails out the kayaks...', W / 2, H / 2 - 4, 17, '#ffffff');
            if (this.endT > 2.6) outlinedText(ctx, `ENTER = try again (from ${this.d >= KAYAK_LEN / 2 ? 'the checkpoint buoy' : 'the start'})`, W / 2, H / 2 + 46, 20, '#ffe066');
        }
        if (this.phase === 'caught') {
            ctx.fillStyle = 'rgba(10,5,15,0.75)'; ctx.fillRect(0, 0, W, H);
            outlinedText(ctx, 'SPOTTED!', W / 2, H / 2 - 60, 48, '#ff4d6d');
            outlinedText(ctx, '"THERE! In the water!" The light caught you. You paddle into a sea cave and hide until the boats leave...', W / 2, H / 2 - 4, 17, '#ffffff');
            if (this.endT > 2.6) outlinedText(ctx, `ENTER = try again (from ${this.d >= KAYAK_LEN / 2 ? 'the checkpoint buoy' : 'the start'})`, W / 2, H / 2 + 46, 20, '#ffe066');
        }
        if (this.phase === 'arrive') {
            ctx.fillStyle = `rgba(10,5,15,${Math.min(0.7, this.endT * 0.35)})`; ctx.fillRect(0, 0, W, H);
            outlinedText(ctx, 'HARBOR TOWN', W / 2, H / 2 - 20, 44, '#ffe066');
            outlinedText(ctx, 'A lantern is waving on the dock...', W / 2, H / 2 + 26, 18, '#ffffff');
        }
    },
};
