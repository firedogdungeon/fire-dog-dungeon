// ============================================================
//  GLIDE.JS - THE PARAGLIDER ESCAPE (off the roof of the Quiet Room)
//
//  Hush City sits in the biggest cavern in the world. Its "sky" is a
//  ceiling painted with stars. You jump off the roof and glide across
//  the whole thing... to a crack in the far wall. And through it: ECHO LAKE.
//
//    LEFT / RIGHT = steer       UP = dive (faster, but you drop)
//    DOWN = flare (slower, you float)
//
//  Ride the WARM AIR over the vents (orange glow) to stay up high.
//  Too low and you'll scrape the rooftops! Watch out for hanging rocks,
//  patrol planes, drones... and the VICE PRESIDENT, right behind you.
//  (She has orders. She has to TRY to catch you.)
// ============================================================

const GLIDE_LEN = 12500;
const GLIDE_Y = 400;            // where you are on the screen (you fly UP)
const GLIDE_PATCHES = 6;        // hits your glider can take before it tears (the halfway checkpoint patches it back up)
const GLIDE_TALK = [
    [150, 'lizard', 'I\'m FLYING! I\'m a lizard who FLIES! Is this what birds feel like?!'],
    [900, 'doc', 'Warm air rises. Fly over the vents! The orange glow. That\'s the science part.'],
    [1700, 'dana', 'Drones! Behind us! Keep moving!'],
    [3100, 'jupiter', 'Um. Somebody is FOLLOWING us. And she doesn\'t need a glider.'],
    [4300, 'dog', '*ears flapping in the wind* ...WOOF!'],
    [6100, 'hero', 'Halfway! Keep going!'],
    [7600, 'doc', 'Those are standard patrol planes. Slow to turn. Don\'t fly in front of them.'],
    [9200, 'lizard', 'I see a CRACK in the wall! With LIGHT coming through!'],
    [11000, 'dana', '...She\'s falling back. She stopped.'],
];

function GLIDER_FULL() { return GLIDE_PATCHES; }
const Glide = {
    build() {
        let s = 11;
        const R = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
        const o = [];
        // warm-air vents (keep you up!)
        for (let y = 500; y < GLIDE_LEN - 900; y += 520 + R() * 260) o.push({ type: 'vent', x: 140 + R() * (VIEW_W - 280), y, r: 70 });
        // hanging rocks from the cavern ceiling
        for (let y = 700; y < GLIDE_LEN - 1200; y += 260 + R() * 200) o.push({ type: 'rock', x: 80 + R() * (VIEW_W - 160), y, r: 22 + R() * 14 });
        // coins in the air
        for (let y = 600; y < GLIDE_LEN - 900; y += 380 + R() * 300) o.push({ type: 'coin', x: 100 + R() * (VIEW_W - 200), y, r: 12 });
        // patrol planes (they fly across)
        for (const y of [3600, 4700, 5600, 7300, 8100, 8900, 9800]) o.push({ type: 'plane', y, dir: R() < 0.5 ? 1 : -1, x: 0 });
        o.push({ type: 'checkpoint', y: GLIDE_LEN / 2, x: VIEW_W / 2 });
        return o.sort((a, b) => a.y - b.y);
    },
    // the rooftops of Hush City, far below (big rectangles)
    roofs(band) {
        const h = tileHash(band, 77), out = [];
        if (band * 160 > GLIDE_LEN - 1700) return out;          // past the city: just cavern floor, then the lake
        const n = 2 + (h % 3);
        for (let i = 0; i < n; i++) {
            const hh = tileHash(band, i * 13 + 5);
            out.push({ x: (hh % (VIEW_W - 180)) + 20, w: 90 + (hh >> 5) % 90, h: 70 + (hh >> 9) % 60, y: band * 160 + ((hh >> 3) % 60), tall: (hh >> 12) % 4 === 0 });
        }
        return out;
    },

    start(game) {
        this.game = game;
        this.objs = this.build();
        this.d = this.restartD || 0; this.restartD = 0;
        for (const o of this.objs) if (o.y < this.d) o.done = true;
        this.x = VIEW_W / 2; this.alt = 80; this.speed = 230; this.t = 0; this.hp = GLIDE_PATCHES; this.hitT = 0;
        this.phase = 'go'; this.endT = 0; this.say = null; this.word = null; this.coins = 0; this.gusts = 0; this.gustFx = 0;
        this.talkI = GLIDE_TALK.findIndex((x) => x[0] > this.d); if (this.talkI < 0) this.talkI = GLIDE_TALK.length;
        this.drones = []; this.droneT = 3; this.stars = []; this.rings = []; this.vpT = 2; this.vpX = VIEW_W / 2; this.trail = [];
        this.hist = [];
        game.state = 'glide';
        Sound.play('whoosh');
    },

    speak(who, text) { if (who !== 'hero' && who !== 'dog' && !this.game.progress.party.includes(who)) return; this.say = { who, text: Dialog.fill(text), t: 3.4 }; },
    pop(text, color = '#ffffff') { this.word = { text, color, t: 1.2 }; },
    sy(y) { return GLIDE_Y - (y - this.d); },
    vpOn() { return this.d > 3000 && this.d < 11000; },

    hurt(why) {
        if (this.hitT > 0) return;
        this.hp--; this.hitT = 1.2; this.game.shake = 9; Sound.play('hurt');
        this.pop(why, '#ff8fa3');
        if (Math.random() < 0.5) this.speak(pick(['lizard', 'dana', 'doc', 'jupiter']), pick(['RIP! There goes a patch!', 'Hold it together!', 'My glider has a HOLE in it!', 'Steer, steer, STEER!']));
        if (this.hp <= 0) { this.phase = 'torn'; this.endT = 0; Sound.play('down'); }
    },

    update(dt, game) {
        this.t += dt;
        Particles.update(dt);
        if (this.say) { this.say.t -= dt; if (this.say.t <= 0) this.say = null; }
        if (this.word) { this.word.t -= dt; if (this.word.t <= 0) this.word = null; }
        this.gustFx -= dt; this.hitT -= dt;
        if (this.phase === 'torn') { this.endT += dt; if (this.endT > 2.4 && Input.hit('enter', ' ')) { this.restartD = this.d >= GLIDE_LEN / 2 ? GLIDE_LEN / 2 : 0; this.start(game); } return; }
        if (this.phase === 'arrive') { this.endT += dt; this.d += 120 * dt; this.alt = Math.max(0, this.alt - 40 * dt); if (this.endT > 2.6) this.finish(game); return; }

        // steering + speed
        const steer = (Input.down('d', 'arrowright') ? 1 : 0) - (Input.down('a', 'arrowleft') ? 1 : 0);
        this.steer = steer;
        const dive = Input.down('w', 'arrowup'), flare = Input.down('s', 'arrowdown');
        const target = dive ? 340 : flare ? 170 : 240;
        this.speed += clamp(target - this.speed, -300 * dt, 300 * dt);
        this.x = clamp(this.x + steer * 300 * dt, 40, VIEW_W - 40);
        this.d += this.speed * dt;
        this.alt -= (dive ? 11 : flare ? 4 : 6.5) * dt;
        this.hist.push(this.x); if (this.hist.length > 60) this.hist.shift();
        while (this.talkI < GLIDE_TALK.length && this.d >= GLIDE_TALK[this.talkI][0]) { const [, w, s] = GLIDE_TALK[this.talkI++]; this.speak(w, s); }

        // ...a little gust of wind, right when you need it. (It sparkles. Silver.)
        if (this.alt < 15) {
            this.alt = Math.min(100, this.alt + 36); this.gusts++; this.gustFx = 1.2;
            Sound.play('whoosh');
            for (let i = 0; i < 30; i++) Particles.add({ x: this.x + rand(-80, 80), y: GLIDE_Y + rand(10, 90), vx: rand(-40, 40), vy: rand(-320, -140), life: 0.9, size: 3, color: pick(['#e8eeff', '#c9d4e8', '#ffffff']), drag: 1, glow: true });
            this.pop('A GUST OF WIND!', '#e8eeff');
            if (this.gusts === 1) this.speak('lizard', 'Whoa! Lucky wind!');
        }
        this.alt = clamp(this.alt, 0, 100);

        for (const o of this.objs) {
            if (o.done) continue;
            if (o.y > this.d + 900) break;
            const dy = this.d - o.y;
            if (o.type === 'vent') {
                if (Math.abs(o.x - this.x) < o.r && Math.abs(dy) < 90) { this.alt = Math.min(100, this.alt + 30 * dt); if (Math.random() < dt * 6) this.pop('WARM AIR! ↑', '#ffd27a'); }
                if (dy > 200) o.done = true;
                continue;
            }
            if (o.type === 'plane') {
                // a patrol plane flies across in front of you
                if (!o.started && o.y - this.d < 520) { o.started = true; o.x = o.dir > 0 ? -120 : VIEW_W + 120; Sound.play('charge'); }
                if (o.started) {
                    o.x += o.dir * 250 * dt;
                    const py = this.sy(o.y);
                    if (Math.abs(o.x - this.x) < 44 && Math.abs(py - GLIDE_Y) < 18) this.hurt('BONK! A PLANE!');
                    // its spotlight lands just ahead of it
                    if (o.x < -200 || o.x > VIEW_W + 200) o.done = true;
                }
                if (dy > 400) o.done = true;
                continue;
            }
            if (Math.abs(dy) > 40) continue;
            if (o.type === 'coin') { if (Math.abs(o.x - this.x) < 28 && Math.abs(dy) < 28) { o.done = true; this.coins++; game.progress.coins++; Sound.play('coin'); } continue; }
            if (o.type === 'checkpoint') { if (dy > 0) { o.done = true; this.hp = GLIDER_FULL(); this.pop('HALFWAY! Glider patched up!', '#ffe066'); Sound.play('heart'); } continue; }
            if (o.type === 'rock' && Math.abs(o.x - this.x) < o.r + 16 && Math.abs(dy) < o.r) { o.done = true; this.hurt('OOF! A hanging rock!'); }
        }
        // scraping the rooftops when you fly too low
        if (this.alt < 24) {
            const band = Math.floor(this.d / 160);
            for (const b of [band - 1, band]) for (const r of this.roofs(b)) {
                if (!r.tall && this.alt > 17) continue;
                if (this.x > r.x && this.x < r.x + r.w && this.d > r.y && this.d < r.y + r.h) this.hurt(r.tall ? 'A CHIMNEY! Fly higher!' : 'SCRAPE! Too low!');
            }
        }
        // drones, chasing from behind
        if (this.d > 1600 && this.d < 11200) {
            this.droneT -= dt;
            if (this.droneT <= 0 && this.drones.length < 2) { this.droneT = rand(4, 6); this.drones.push({ x: rand(100, VIEW_W - 100), y: VIEW_H + 40, state: 'chase', t: 0 }); Sound.play('beep'); }
        }
        for (const dr of this.drones) {
            dr.t += dt;
            if (dr.state === 'chase') {
                dr.x += clamp(this.x - dr.x, -180 * dt, 180 * dt); dr.y += clamp(GLIDE_Y + 130 - dr.y, -200 * dt, 200 * dt);
                if (dr.t > 2.2) { dr.state = 'aim'; dr.t = 0; dr.ax = this.x; Sound.play('charge'); }
            } else if (dr.state === 'aim') {
                if (dr.t > 0.8) { dr.state = 'zap'; dr.t = 0; Sound.play('zap'); if (Math.abs(this.x - dr.ax) < 34) this.hurt('ZAP! A drone!'); }
            } else if (dr.state === 'zap') { if (dr.t > 0.25) { dr.state = 'leave'; dr.t = 0; } }
            else { dr.y += 260 * dt; }
        }
        this.drones = this.drones.filter((dr) => dr.y < VIEW_H + 80);
        // THE VICE PRESIDENT, right behind you
        if (this.vpOn()) {
            this.vpX += clamp(this.x - this.vpX, -110 * dt, 110 * dt);
            this.vpT -= dt;
            if (this.vpT <= 0) {
                this.vpT = this.d > 6000 ? rand(3.2, 4.2) : rand(3.8, 4.8);
                if (Math.random() < 0.55) {
                    // silver stars, flung up past you
                    for (let i = -1; i <= 1; i++) this.stars.push({ x: this.vpX + i * 70, y: VIEW_H - 40, vx: i * 40, vy: -260 });
                    Sound.play('pew');
                } else {
                    // a silver RING where you're about to be
                    this.rings.push({ x: this.x, y: GLIDE_Y - 120, t: 1.4, max: 1.4 });
                    Sound.play('charge');
                }
            }
        }
        for (const st of this.stars) { st.x += st.vx * dt; st.y += st.vy * dt; if (Math.hypot(st.x - this.x, st.y - GLIDE_Y) < 20) { st.dead = true; this.hurt('A silver star!'); } }
        this.stars = this.stars.filter((st) => !st.dead && st.y > -40);
        for (const r of this.rings) {
            r.t -= dt; r.y += this.speed * dt;          // it stays put in the air (so it slides toward you)
            if (r.t <= 0 && !r.hit) { r.hit = true; Sound.play('clang'); if (Math.hypot(r.x - this.x, r.y - GLIDE_Y) < 70) this.hurt('Caught in the ring!'); }
        }
        this.rings = this.rings.filter((r) => r.t > -0.3);
        if (this.d >= GLIDE_LEN) { this.phase = 'arrive'; this.endT = 0; Sound.play('freed'); }
    },

    finish(game) {
        const pr = game.progress;
        game.enterArea('wideopen', 'lake');
        Sound.play('crash');
        for (let i = 0; i < 30; i++) Particles.add({ x: game.player.x + rand(-40, 40), y: game.player.y, vx: rand(-200, 200), vy: rand(-300, -60), life: 1, size: 5, color: pick(['#9be7ff', '#ffffff']), drag: 1.5 });
        game.cinematic = true;
        Dialog.start(STORY[pr.done.hush ? 'glideLandAgain' : 'hushLanding'], () => {
            game.cinematic = false;
            if (!pr.done.hush) {
                pr.done.hush = true; game.save();
                game.showBanner('HUSH CITY: DONE', 'Take a breather. When you\'re ready, make camp by the lake.', 5);
            }
        });
    },

    // ---------- DRAWING ----------
    draw(ctx, game) {
        const W = VIEW_W, H = VIEW_H, t = this.t;
        const sh = game.shake ? (Math.random() - 0.5) * game.shake : 0;
        game.shake = Math.max(0, (game.shake || 0) - 0.6);
        ctx.save(); ctx.translate(sh, 0);
        // the ground, far below: Hush City... then the cavern floor... then ECHO LAKE
        const end = GLIDE_LEN - 1600;
        ctx.fillStyle = '#1a1822'; ctx.fillRect(-20, -20, W + 40, H + 40);
        const lakeY = this.sy(GLIDE_LEN - 500);
        if (lakeY > -20) { ctx.fillStyle = '#1f4a6a'; ctx.fillRect(-20, -20, W + 40, lakeY + 20); for (let i = 0; i < 30; i++) { const h = tileHash(i, 9); ctx.fillStyle = 'rgba(200,240,255,0.15)'; ctx.fillRect(h % W, (h >> 4) % Math.max(1, lakeY), 30, 2); } }
        const b0 = Math.floor((this.d - 300) / 160), b1 = Math.floor((this.d + GLIDE_Y + 200) / 160);
        for (let b = b0; b <= b1; b++) {
            for (const r of this.roofs(b)) {
                const y = this.sy(r.y + r.h);
                ctx.fillStyle = r.tall ? '#3a3448' : '#2c2a38'; ctx.fillRect(r.x, y, r.w, r.h);
                ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(r.x + 8, y + r.h, r.w, 8);
                for (let i = 0; i < 3; i++) if (tileHash(b, i + r.x) % 4 === 0) rrect(ctx, r.x + 10 + i * 24, y + 12, 10, 8, 1, '#ffd27a');
                if (r.tall) { rrect(ctx, r.x + r.w / 2 - 8, y - 14, 16, 22, 2, '#4a4458'); }
            }
        }
        if (this.d > end - 400) { const y = this.sy(end + 300); ctx.fillStyle = 'rgba(60,50,70,0.8)'; ctx.fillRect(-20, y, W + 40, 60); }
        // the vents (warm air!)
        for (const o of this.objs) {
            if (o.done) continue;
            const y = this.sy(o.y);
            if (y < -300 || y > H + 300) continue;
            if (o.type === 'vent') {
                ctx.globalCompositeOperation = 'lighter';
                const g = ctx.createRadialGradient(o.x, y, 5, o.x, y, o.r + 20); g.addColorStop(0, 'rgba(255,160,60,0.45)'); g.addColorStop(1, 'rgba(255,160,60,0)');
                ctx.fillStyle = g; ctx.beginPath(); ctx.arc(o.x, y, o.r + 20, 0, 7); ctx.fill();
                ctx.globalCompositeOperation = 'source-over';
                for (let i = 0; i < 3; i++) { const q = (t * 0.8 + i / 3) % 1; ctx.strokeStyle = `rgba(255,210,140,${0.5 * (1 - q)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(o.x, y, 14 + q * o.r, 0, 7); ctx.stroke(); }
            }
        }
        // the ceiling "sky", painted with stars (it's above you: the hanging rocks come down from it)
        for (const o of this.objs) {
            if (o.done) continue;
            const y = this.sy(o.y);
            if (y < -300 || y > H + 300) continue;
            if (o.type === 'rock') { ellipse(ctx, o.x + 14, y + 22, o.r, o.r * 0.5, 'rgba(0,0,0,0.3)'); ctx.fillStyle = '#5a5262'; ctx.beginPath(); ctx.moveTo(o.x - o.r, y - o.r * 0.6); ctx.lineTo(o.x + o.r, y - o.r * 0.6); ctx.lineTo(o.x + 4, y + o.r); ctx.closePath(); ctx.fill(); circle(ctx, o.x - 4, y - o.r * 0.3, o.r * 0.3, '#6a6272'); }
            if (o.type === 'coin') { const q = Math.abs(Math.cos(t * 4 + o.y)); ellipse(ctx, o.x, y, 9 * q + 1, 9, '#ffd23f'); ellipse(ctx, o.x, y, 5 * q + 0.5, 5, '#f0b400'); }
            if (o.type === 'checkpoint') { ctx.globalCompositeOperation = 'lighter'; circle(ctx, o.x, y, 60, 'rgba(255,224,102,0.18)'); ctx.globalCompositeOperation = 'source-over'; outlinedText(ctx, 'HALFWAY', o.x, y, 18, '#ffe066'); }
            if (o.type === 'plane' && o.started) this.drawPlane(ctx, o.x, y, o.dir, t);
        }
        // the crack in the far wall (the way out!)
        const cy = this.sy(GLIDE_LEN - 700);
        if (cy > -200) { ctx.fillStyle = '#0e0c12'; ctx.fillRect(-20, cy - 220, W + 40, 120); ctx.fillStyle = 'rgba(255,200,140,0.5)'; ctx.beginPath(); ctx.moveTo(W / 2 - 80, cy - 100); ctx.lineTo(W / 2 - 20, cy - 220); ctx.lineTo(W / 2 + 40, cy - 220); ctx.lineTo(W / 2 + 90, cy - 100); ctx.fill(); }
        // the silver rings + stars
        for (const r of this.rings) { if (r.hit) continue; const k = 1 - r.t / r.max; ctx.strokeStyle = `rgba(230,238,255,${0.4 + k * 0.5})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(r.x, r.y, 70, 0, 7); ctx.stroke(); ctx.fillStyle = `rgba(200,215,255,${0.06 + k * 0.2})`; ctx.beginPath(); ctx.arc(r.x, r.y, 70 * k, 0, 7); ctx.fill(); }
        for (const st of this.stars) outlinedText(ctx, '✦', st.x, st.y, 20, '#e8eeff');
        // the drones
        for (const dr of this.drones) {
            if (dr.state === 'aim' || dr.state === 'zap') { ctx.strokeStyle = dr.state === 'zap' ? 'rgba(127,211,255,0.9)' : `rgba(127,211,255,${0.25 + Math.sin(t * 30) * 0.15})`; ctx.lineWidth = dr.state === 'zap' ? 10 : 3; ctx.beginPath(); ctx.moveTo(dr.ax, dr.y); ctx.lineTo(dr.ax, -20); ctx.stroke(); }
            rrect(ctx, dr.x - 14, dr.y - 8, 28, 16, 5, '#3a3a44'); circle(ctx, dr.x, dr.y, 4, Math.floor(t * 6) % 2 ? '#ff4d3a' : '#7fd3ff');
            for (const sx of [-16, 16]) ellipse(ctx, dr.x + sx, dr.y - 10, 10, 2, 'rgba(200,200,220,0.6)');
        }
        // the Vice President (behind you, on silver light)
        if (this.vpOn() || (this.d > 11000 && this.d < 11800)) {
            const vy = this.d > 11000 ? H + 20 + (this.d - 11000) * 0.2 : H - 50;
            ctx.globalCompositeOperation = 'lighter'; circle(ctx, this.vpX, vy, 50, 'rgba(200,215,255,0.18)'); ctx.globalCompositeOperation = 'source-over';
            drawPerson(ctx, this.vpX, vy, VP_LOOK, { facing: -Math.PI / 2, noShadow: true });
        }
        // your friends, then YOU
        this.drawFriends(ctx, t);
        this.drawGlider(ctx, this.x, GLIDE_Y, t, this.steer || 0, 'hero');
        // the silver gust
        if (this.gustFx > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(232,238,255,${this.gustFx * 0.5})`; ctx.lineWidth = 3; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(this.x - 80 + i * 40, GLIDE_Y + 100); ctx.quadraticCurveTo(this.x - 60 + i * 40, GLIDE_Y, this.x - 80 + i * 40, GLIDE_Y - 80); ctx.stroke(); } ctx.globalCompositeOperation = 'source-over'; }
        Particles.draw(ctx);
        ctx.restore();
        const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(10,10,40,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0.2)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        this.drawHud(ctx, game);
    },

    drawPlane(ctx, x, y, dir, t) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(255,250,200,0.12)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dir * 220, y - 90); ctx.lineTo(x + dir * 220, y + 90); ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
        ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
        rrect(ctx, -40, -9, 80, 18, 8, '#5a5a64'); rrect(ctx, -10, -40, 20, 80, 5, '#4a4a54'); rrect(ctx, -44, -16, 10, 32, 3, '#4a4a54');
        circle(ctx, 30, 0, 6, '#7fd3ff');
        ctx.strokeStyle = 'rgba(220,220,230,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(44, -14 * Math.sin(t * 40)); ctx.lineTo(44, 14 * Math.sin(t * 40)); ctx.stroke();
        ctx.restore();
        outlinedText(ctx, 'HUSH PATROL', x, y - 50, 11, '#ffd0a8');
    },
    drawGlider(ctx, x, y, t, steer, who) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(steer * 0.18);
        ellipse(ctx, 0, 60, 30, 8, 'rgba(0,0,0,0.25)');                // shadow, far below
        ctx.fillStyle = who === 'hero' ? '#ff9f1c' : who === 'dana' ? '#2f80ed' : who === 'lizard' ? '#6a2a9a' : who === 'doc' ? '#f2efe6' : '#9b6bff';
        ctx.beginPath(); ctx.moveTo(-50, 4); ctx.quadraticCurveTo(0, -26, 50, 4); ctx.lineTo(40, 10); ctx.quadraticCurveTo(0, -12, -40, 10); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 1; for (const sx of [-30, -10, 10, 30]) { ctx.beginPath(); ctx.moveTo(sx, -6); ctx.lineTo(0, 22); ctx.stroke(); }
        if (this.hitT > 0 && who === 'hero' && Math.floor(t * 16) % 2) { ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(-50, -20, 100, 30); }
        ctx.restore();
        if (who === 'hero') {
            drawPerson(ctx, x, y + 26, this.game.progress.look, { facing: -Math.PI / 2, noShadow: true });
            const D = this.dogDraw || (this.dogDraw = new Dog(0, 0));
            D.x = x + 18; D.y = y + 34; D.facing = -Math.PI / 2; D.moving = false; D.breathTime = 0; D.drawBody(ctx, t);
        } else if (who === 'lizard') drawLizard(ctx, x, y + 26, { facing: -Math.PI / 2 }, t);
        else drawPerson(ctx, x, y + 26, SPEAKERS[who].look, { facing: -Math.PI / 2, noShadow: true });
    },
    hx(i) { const h = this.hist; return h.length ? h[Math.max(0, h.length - 1 - (i + 1) * 12)] : this.x; },
    drawFriends(ctx, t) {
        const pr = this.game.progress, list = pr.party.filter((id) => SPEAKERS[id]);
        list.forEach((id, i) => {
            const side = i % 2 ? 1 : -1, row = Math.floor(i / 2);
            this.drawGlider(ctx, clamp(this.hx(i) + side * (90 + row * 30), 40, VIEW_W - 40), GLIDE_Y + 70 + row * 55 + Math.sin(t * 2 + i) * 4, t, 0, id);
        });
    },

    drawHud(ctx, game) {
        const W = VIEW_W, H = VIEW_H;
        outlinedText(ctx, 'THE PARAGLIDER ESCAPE', 16, 22, 20, '#ffe066', 'left');
        outlinedText(ctx, 'LEFT/RIGHT = steer   UP = dive   DOWN = float   Fly over the ORANGE glow to rise!', 16, 48, 13, '#cfe8ff', 'left');
        // height
        rrect(ctx, W - 40, 80, 20, 200, 7, 'rgba(0,0,0,0.6)');
        const a = this.alt / 100;
        rrect(ctx, W - 38, 82 + 196 * (1 - a), 16, Math.max(4, 196 * a), 5, a < 0.24 ? '#ff4d6d' : '#7fd3ff');
        outlinedText(ctx, 'HEIGHT', W - 30, 296, 11, '#ffffff');
        if (this.alt < 24) outlinedText(ctx, 'TOO LOW!', W - 30, 312, 11, '#ff8fa3');
        // glider patches
        for (let i = 0; i < GLIDE_PATCHES; i++) rrect(ctx, W - 250 + i * 32, 14, 26, 18, 5, i < this.hp ? '#ff9f1c' : '#3a2a35');
        outlinedText(ctx, 'GLIDER', W - 280, 24, 12, '#ffffff', 'right');
        const k = clamp(this.d / GLIDE_LEN, 0, 1);
        rrect(ctx, W / 2 - 150, H - 20, 300, 10, 5, 'rgba(0,0,0,0.6)'); rrect(ctx, W / 2 - 148, H - 18, Math.max(6, 296 * k), 6, 3, '#7fd3ff');
        outlinedText(ctx, 'THE CRACK', W / 2 + 190, H - 15, 11, '#ffffff', 'left');
        for (const o of this.objs) if (o.type === 'plane' && o.started && !o.done && (o.x < 0 || o.x > W)) { const y = this.sy(o.y); if (y > 60 && y < H) outlinedText(ctx, o.dir > 0 ? '◀ PLANE!' : 'PLANE! ▶', o.dir > 0 ? 60 : W - 60, y, 16, '#ff8fa3'); }
        if (this.word) outlinedText(ctx, this.word.text, W / 2, 150, 30, this.word.color);
        if (this.say) {
            const sp = SPEAKERS[this.say.who], name = Dialog.fill(sp ? sp.name : '');
            rrect(ctx, 16, 66, 560, 62, 10, 'rgba(10,6,14,0.85)');
            outlinedText(ctx, name, 30, 82, 13, ROW_SPEAKER_COLORS[this.say.who] || '#ffffff', 'left');
            outlinedText(ctx, this.say.text, 30, 106, 15, '#ffffff', 'left');
        }
        if (this.phase === 'torn') {
            ctx.fillStyle = 'rgba(10,5,15,0.75)'; ctx.fillRect(0, 0, W, H);
            outlinedText(ctx, 'RRRIP!', W / 2, H / 2 - 60, 48, '#ff4d6d');
            outlinedText(ctx, 'Your glider tears, and you flutter down onto a rooftop. Grab a spare and jump again!', W / 2, H / 2 - 4, 17, '#ffffff');
            if (this.endT > 2.4) outlinedText(ctx, `ENTER = try again (from ${this.d >= GLIDE_LEN / 2 ? 'halfway' : 'the start'})`, W / 2, H / 2 + 46, 20, '#ffe066');
        }
        if (this.phase === 'arrive') {
            ctx.fillStyle = `rgba(10,5,15,${Math.min(0.7, this.endT * 0.3)})`; ctx.fillRect(0, 0, W, H);
            outlinedText(ctx, 'ECHO LAKE', W / 2, H / 2 - 20, 44, '#ffe066');
            outlinedText(ctx, 'SPLASH!', W / 2, H / 2 + 26, 20, '#9be7ff');
        }
    },
};
