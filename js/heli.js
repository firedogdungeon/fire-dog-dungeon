// ============================================================
//  HELI.JS - THE HELICOPTER CLIMB (up through the burning sky, to the crack)
//
//  It plays like FROGGER... but going UP.
//    UP = climb one level         DOWN = drop back one level
//    LEFT / RIGHT = slide over
//  Every level has stuff flying across it: FIREBALLS, SHADE DRONES,
//  and big chunks of BURNING DEBRIS. Wait for a gap, then climb!
//  Get hit = you drop a level (and lose some armor).
// ============================================================

const HELI_LANES = 26;          // level 0 = the President's helipad, level 25 = THE CRACK
const HELI_LANE_H = 96;
const HELI_SY = VIEW_H - 150;   // where the helicopter sits on the screen
const HELI_ARMOR = 5;
const HELI_HALF = 13;           // the halfway checkpoint (armor gets patched up)
const HELI_CALM = [6, 13, 19];  // calm levels: catch your breath!
const HELI_TALK = [
    [1, 'president', 'Hold on to something! Not me. Something BOLTED DOWN.'],
    [3, 'lizard', 'FIREBALLS! Why is it always FIREBALLS!'],
    [6, 'dana', 'Clear level. Breathe. ...Okay, go.'],
    [8, 'doc', 'Those drones move in waves. Wait for the dip!'],
    [11, 'jupiter', 'The debris is slow. Slow is good. Slow is our FRIEND.'],
    [13, 'president', 'Halfway! Patching the armor. Duct tape. Presidential duct tape.'],
    [16, 'lizard', 'I can see my HOUSE from here! ...No I can\'t. It\'s all fire.'],
    [19, 'dana', '*holding her head* He\'s close. He\'s going straight for that crack.'],
    [22, 'hero', 'Almost there! I can SEE it!'],
];

const Heli = {
    build() {
        let s = 77;
        const R = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
        const lanes = [];
        for (let l = 0; l < HELI_LANES; l++) {
            if (l === 0 || l === HELI_LANES - 1 || HELI_CALM.includes(l)) { lanes.push({ kind: 'calm', items: [] }); continue; }
            const k = l % 3 === 1 ? 'fire' : l % 3 === 2 ? 'drone' : 'debris';
            const dir = l % 2 ? 1 : -1;
            const speed = (k === 'debris' ? 85 : k === 'drone' ? 120 : 150) + l * 6;
            const n = k === 'debris' ? 2 : k === 'drone' ? 3 : 3 + (l > 14 ? 1 : 0);
            const span = VIEW_W + 300, items = [];
            for (let i = 0; i < n; i++) items.push({ x: (i / n) * span + R() * 90 - 150, w: k === 'debris' ? 110 + R() * 40 : k === 'drone' ? 44 : 38, ph: R() * 6 });
            lanes.push({ kind: k, dir, speed, items, span });
        }
        return lanes;
    },
    start(game, fromCheck) {
        this.game = game;
        this.lanes = this.build();
        this.lane = fromCheck ? HELI_HALF : 0; this.pos = this.lane; this.moveT = 0; this.from = this.lane;
        this.best = this.lane;
        this.x = VIEW_W / 2; this.armor = HELI_ARMOR; this.hitT = 0; this.t = 0;
        this.phase = 'go'; this.endT = 0; this.say = null; this.word = null; this.check = !!fromCheck;
        this.talkI = HELI_TALK.findIndex((x) => x[0] > this.lane); if (this.talkI < 0) this.talkI = HELI_TALK.length;
        game.state = 'heli';
        Sound.play('whoosh');
    },
    speak(who, text) { this.say = { who, text: Dialog.fill(text), t: 3.4 }; },
    pop(text, color = '#ffffff') { this.word = { text, color, t: 1.3 }; },
    laneY(l) { return HELI_SY - (l - this.pos) * HELI_LANE_H; },

    hurt(why) {
        if (this.hitT > 0) return;
        this.armor--; this.hitT = 1.3; this.game.shake = 10; Sound.play('hurt'); this.pop(why, '#ff8fa3');
        // knocked down a level (but never below the checkpoint)
        const floor = this.check ? HELI_HALF : 0;
        if (this.lane > floor) { this.from = this.pos; this.lane--; this.moveT = 0.25; }
        if (this.armor <= 0) { this.phase = 'crash'; this.endT = 0; Sound.play('down'); }
    },

    update(dt, game) {
        if (Dialog.active) return;
        this.t += dt;
        Particles.update(dt);
        if (this.say) { this.say.t -= dt; if (this.say.t <= 0) this.say = null; }
        if (this.word) { this.word.t -= dt; if (this.word.t <= 0) this.word = null; }
        this.hitT -= dt;
        // everything flying across keeps flying
        for (const L of this.lanes) for (const it of L.items) { it.x += L.dir * L.speed * dt; if (it.x > L.span - 150) it.x -= L.span; if (it.x < -150) it.x += L.span; }
        if (this.phase === 'crash') { this.endT += dt; if (this.endT > 2 && Input.hit('enter', ' ')) this.start(game, this.check); return; }
        if (this.phase === 'arrive') {
            this.endT += dt;
            if (this.endT > 1.2 && !this.told) {
                this.told = true;
                game.cutPic = drawHeliTopCut;
                Dialog.start(STORY.heliTop, () => { game.cutPic = null; this.told = false; game.save(); game.enterArea('crack'); });
            }
            return;
        }
        // climbing / dropping
        if (this.moveT > 0) { this.moveT -= dt; this.pos = this.lane + (this.from - this.lane) * Math.max(0, this.moveT / 0.25); }
        else {
            this.pos = this.lane;
            if (Input.hit('w', 'arrowup') && this.lane < HELI_LANES - 1) { this.from = this.lane; this.lane++; this.moveT = 0.25; Sound.play('jump'); }
            else if (Input.hit('s', 'arrowdown') && this.lane > (this.check ? HELI_HALF : 0)) { this.from = this.lane; this.lane--; this.moveT = 0.25; }
        }
        const steer = (Input.down('d', 'arrowright') ? 1 : 0) - (Input.down('a', 'arrowleft') ? 1 : 0);
        this.x = clamp(this.x + steer * 300 * dt, 70, VIEW_W - 70);
        this.tilt = steer * 0.15;
        if (this.lane > this.best) {
            this.best = this.lane;
            if (this.lane === HELI_HALF && !this.check) { this.check = true; this.armor = HELI_ARMOR; Sound.play('heart'); this.pop('HALFWAY! ARMOR PATCHED UP!', '#6fdc5a'); }
        }
        while (this.talkI < HELI_TALK.length && this.lane >= HELI_TALK[this.talkI][0]) { const [, w, s] = HELI_TALK[this.talkI++]; this.speak(w, s); }
        // did anything hit us?
        const L = this.lanes[Math.round(this.pos)];
        if (L && this.hitT <= 0) for (const it of L.items) {
            const yOff = L.kind === 'drone' ? Math.sin(this.t * 3 + it.ph) * 14 : 0;
            if (Math.abs(it.x - this.x) < it.w / 2 + 44 && Math.abs(yOff) < 30) { this.hurt(L.kind === 'fire' ? 'FIREBALL!' : L.kind === 'drone' ? 'SHADE DRONE!' : 'BURNING DEBRIS!'); break; }
        }
        if (this.lane === HELI_LANES - 1 && this.moveT <= 0) { this.phase = 'arrive'; this.endT = 0; Sound.play('win'); }
    },

    draw(ctx, game) {
        const t = this.t, k = this.pos / (HELI_LANES - 1);
        // the sky: deep orange at the bottom... white-hot near the top
        const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
        g.addColorStop(0, `rgb(255,${Math.round(150 + 90 * k)},${Math.round(60 + 160 * k)})`);
        g.addColorStop(1, `rgb(${Math.round(170 + 60 * k)},${Math.round(50 + 80 * k)},20)`);
        ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        // drifting fire clouds
        for (let i = 0; i < 14; i++) {
            const cy = ((i * 137 + this.pos * HELI_LANE_H * 0.5) % (VIEW_H + 200)) - 100, cx = (i * 211 + t * (20 + i * 3)) % (VIEW_W + 300) - 150;
            ctx.globalAlpha = 0.25; ellipse(ctx, cx, cy, 120, 34, '#ffd27a'); ctx.globalAlpha = 1;
        }
        // THE CRACK, way up top
        const crackY = this.laneY(HELI_LANES - 1) - 70;
        if (crackY > -200) {
            ctx.strokeStyle = '#1b0f2a'; ctx.lineWidth = 26; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(60, crackY); ctx.lineTo(300, crackY + 30); ctx.lineTo(420, crackY - 10); ctx.lineTo(620, crackY + 34); ctx.lineTo(900, crackY); ctx.stroke();
            ctx.strokeStyle = `rgba(230,200,255,${0.5 + Math.sin(t * 4) * 0.3})`; ctx.lineWidth = 6; ctx.stroke();
        }
        // the levels
        for (let l = 0; l < HELI_LANES; l++) {
            const y = this.laneY(l); if (y < -60 || y > VIEW_H + 60) continue;
            const L = this.lanes[l];
            ctx.fillStyle = L.kind === 'calm' ? 'rgba(111,220,90,0.16)' : 'rgba(0,0,0,0.08)'; ctx.fillRect(0, y - HELI_LANE_H / 2, VIEW_W, HELI_LANE_H);
            ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(0, y - HELI_LANE_H / 2, VIEW_W, 2);
            if (l === 0) { rrect(ctx, VIEW_W / 2 - 120, y + 10, 240, 30, 6, '#3a3a44'); outlinedText(ctx, 'H', VIEW_W / 2, y + 25, 20, '#ffe066'); }
            if (l === HELI_HALF) outlinedText(ctx, '— HALFWAY —', 90, y - 30, 14, '#b6ff9e', 'left');
            if (L.kind === 'calm' && l > 0 && l !== HELI_HALF && l < HELI_LANES - 1) outlinedText(ctx, 'calm', 40, y - 30, 12, '#b6ff9e', 'left');
            for (const it of L.items) {
                const x = it.x;
                if (L.kind === 'fire') {
                    for (let j = 1; j < 6; j++) circle(ctx, x - L.dir * j * 10, y + Math.sin(t * 20 + j) * 2, 18 - j * 3, j % 2 ? '#ff9f1c' : '#ffe066');
                    circle(ctx, x, y, 19, '#ff6a1a'); circle(ctx, x, y, 11, '#ffe066');
                } else if (L.kind === 'drone') {
                    const yy = y + Math.sin(t * 3 + it.ph) * 14;
                    ellipse(ctx, x, yy, 24, 15, '#2a1a3a'); ellipse(ctx, x - 7, yy - 2, 4, 3, '#d38bff'); ellipse(ctx, x + 7, yy - 2, 4, 3, '#d38bff');
                    ctx.strokeStyle = 'rgba(40,20,60,0.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 22 * Math.cos(t * 30), yy - 18); ctx.lineTo(x + 22 * Math.cos(t * 30), yy - 18); ctx.stroke();
                } else {
                    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t + it.ph) * 0.2);
                    rrect(ctx, -it.w / 2, -24, it.w, 48, 8, '#5a5a64'); rrect(ctx, -it.w / 2 + 8, -16, it.w * 0.4, 14, 4, '#7a7a84');
                    ctx.restore();
                    for (let j = 0; j < 3; j++) flame(x - it.w / 3 + j * it.w / 3, y - 24, -Math.PI / 2, 40, 0.7);
                }
            }
        }
        Particles.draw(ctx);
        // the helicopter (the whole gang inside)
        const hy = HELI_SY - 0, hx = this.x;
        if (!(this.hitT > 0 && Math.floor(t * 16) % 2 === 0)) drawHelicopter(ctx, hx, hy, 1, t, this.tilt || 0, this.phase === 'crash' ? t * 6 : 0);
        // HUD: armor + how high
        rrect(ctx, 14, 14, 250, 60, 12, 'rgba(0,0,0,0.6)');
        outlinedText(ctx, 'HELICOPTER ARMOR', 26, 30, 13, '#ffe066', 'left');
        for (let i = 0; i < HELI_ARMOR; i++) rrect(ctx, 26 + i * 44, 44, 38, 18, 5, i < this.armor ? '#6fdc5a' : '#3a3a44');
        rrect(ctx, VIEW_W - 60, 90, 22, VIEW_H - 200, 8, 'rgba(0,0,0,0.5)');
        rrect(ctx, VIEW_W - 58, 92 + (VIEW_H - 204) * (1 - k), 18, (VIEW_H - 204) * k, 6, '#ffe066');
        outlinedText(ctx, 'CRACK', VIEW_W - 49, 78, 12, '#e8d8ff');
        if (this.t < 6) outlinedText(ctx, 'UP = climb   DOWN = drop back   LEFT/RIGHT = slide', VIEW_W / 2, VIEW_H - 22, 15, '#ffffff');
        if (this.word) outlinedText(ctx, this.word.text, VIEW_W / 2, 140, 28, this.word.color);
        if (this.say) {
            rrect(ctx, 150, VIEW_H - 110, VIEW_W - 300, 54, 12, 'rgba(20,10,30,0.82)');
            const sp = SPEAKERS[this.say.who];
            outlinedText(ctx, `${Dialog.fill(sp.name)}: ${this.say.text}`, VIEW_W / 2, VIEW_H - 83, 15, '#ffffff');
        }
        if (this.phase === 'crash') {
            ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
            outlinedText(ctx, 'THE HELICOPTER SPINS OUT!', VIEW_W / 2, VIEW_H / 2 - 30, 34, '#ff8fa3');
            outlinedText(ctx, this.check ? 'ENTER = try again (from HALFWAY)' : 'ENTER = try again', VIEW_W / 2, VIEW_H / 2 + 20, 18, '#ffffff');
        }
    },
};

// the President's helicopter (used in the climb AND the picture scenes)
function drawHelicopter(ctx, x, y, s, t, tilt = 0, spin = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(tilt + spin); ctx.scale(s, s);
    // tail
    ctx.fillStyle = '#1b1b22'; ctx.fillRect(-110, -12, 70, 12);
    ctx.strokeStyle = '#3a3a44'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(-112, -6, 14, 0, 7); ctx.stroke();
    // skids
    ctx.fillStyle = '#3a3a44'; ctx.fillRect(-40, 34, 90, 5); ctx.fillRect(-26, 26, 4, 10); ctx.fillRect(30, 26, 4, 10);
    // body
    ellipse(ctx, 0, 0, 58, 32, '#1b1b22');
    ellipse(ctx, 26, -6, 24, 18, '#7fd3ff'); ellipse(ctx, 32, -10, 10, 6, 'rgba(255,255,255,0.5)');
    // windows with the gang inside
    const heads = [['#f2c18d', '#e6e6e6'], ['#8d5524', '#1b1b1b'], ['#8fd16a', null], ['#e0ac7e', '#9b6bff']];
    heads.forEach(([skin, hair], i) => { const wx = -36 + i * 16; rrect(ctx, wx - 7, -16, 14, 16, 4, '#2b4a6a'); circle(ctx, wx, -8, 5, skin); if (hair) ctx.fillStyle = hair, ctx.fillRect(wx - 5, -14, 10, 3); });
    rrect(ctx, -10, 10, 40, 6, 2, '#c0392b');                 // a red stripe (very presidential)
    outlinedText(ctx, '★', -24, 14, 10, '#ffe066');
    // rotor
    ctx.fillStyle = '#2b2b33'; ctx.fillRect(-3, -40, 6, 10);
    const w = 110 * Math.abs(Math.cos(t * 40));
    ctx.globalAlpha = 0.7; rrect(ctx, -w, -44, w * 2, 5, 2, '#2b2b33'); ctx.globalAlpha = 0.25; ellipse(ctx, 0, -42, 110, 8, '#ffffff'); ctx.globalAlpha = 1;
    ctx.restore();
}
