// ============================================================
//  ENDING.JS - THE CRACK IN THE SKY
//    'crack'     : a floating island in the burning sky. THE LIVING FIRE.
//    'timecrack' : inside the crack, every moment at once. THE DICE OF ALL TIME.
//    'past'      : thousands of years ago. Cold. Dark. THE LAST GLOOM (+ MINICOP!)
//    'corewalk'  : YOU are Sparky. The walk down to the empty core.
//    'home'      : up in the sunshine. Granny. Your street. Your porch.
// ============================================================

// the hero, as they look RIGHT NOW (grown up after the ending... with a beard, if you picked one)
function heroLook(pr) {
    pr = pr || game.progress;
    if (!pr.grownUp) return pr.look;
    return { ...pr.look, grown: true, beard: pr.beard ? (pr.look.hairStyle === 'bald' ? '#6b3e1f' : pr.look.hair) : undefined };
}
// ---------- little helpers for drawing the cast in picture scenes ----------
function cutPerson(ctx, who, x, y, s, facing = Math.PI / 2, o = {}) {
    const look = who === 'hero' ? (o.young ? game.progress.look : heroLook()) : (SPEAKERS[who] && SPEAKERS[who].look) || DEFAULT_LOOK;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); drawPerson(ctx, 0, 0, look, { facing, noShadow: true, glowEyes: o.glowEyes, moving: o.moving, walkT: o.walkT });
    if (who === 'bunnygirl') drawClover(ctx, 14, 2, game.time, Math.cos(facing) < 0 ? -1 : 1, 1.5);      // (Nora ALWAYS has Clover in her arms)
    ctx.restore();
}
const CUT_DOGS = {};
function cutDog(ctx, x, y, s, time, o = {}) {
    const key = (o.old ? 'old' : 'young') + (o.id || '');
    const D = CUT_DOGS[key] || (CUT_DOGS[key] = new Dog(0, 0));
    D.old = !!o.old; D.x = 0; D.y = 0; D.facing = o.facing === undefined ? 0 : o.facing; D.moving = !!o.moving; D.walkT = time; D.breathTime = o.breath ? 1 : 0; D.breathAngle = D.facing; D.big = !!o.breath;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); D.drawBody(ctx, time); ctx.restore();
}
function cutLizard(ctx, x, y, s, time, facing = Math.PI / 2) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); drawLizard(ctx, 0, 0, { facing }, time); ctx.restore(); }
function drawMiniCop(ctx, x, y, s, time, siren = false) {
    // a tiny MEGA-COP, on one wheel, with MEGA-COP's old badge on his chest
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ellipse(ctx, 0, 4, 16, 5, 'rgba(0,0,0,0.35)');
    circle(ctx, 0, -2, 7, '#2b2b33'); circle(ctx, 0, -2, 3, '#8a8a94');                     // the wheel
    rrect(ctx, -12, -30, 24, 24, 6, '#2f4f8a'); rrect(ctx, -8, -26, 16, 10, 3, '#e8edf2');   // body
    circle(ctx, 0, -14, 4, '#ffd23f');                                                       // the badge
    rrect(ctx, -10, -46, 20, 16, 5, '#e8edf2'); ellipse(ctx, -4, -38, 3, 3, '#7fd3ff'); ellipse(ctx, 4, -38, 3, 3, '#7fd3ff');
    const on = Math.floor(time * 8) % 2;
    circle(ctx, -5, -49, 3.5, siren ? (on ? '#ff4d6d' : '#7a1f2a') : '#7a1f2a'); circle(ctx, 5, -49, 3.5, siren ? (on ? '#2f80ed' : '#1b2f5a') : '#1b2f5a');
    ctx.restore();
}
// ANCIENT FIRE MONSTER HOLPID: drawn by RAF! (his drawing, colored like fire: img/holpid_*.png)
// The original pen drawing is in img/holpid_original_by_raf.jpg.
const HOLPID_IMG = {};
if (typeof Image !== 'undefined') for (const k of ['angry', 'calm']) { const im = new Image(); im.src = 'img/holpid_' + k + '.png'; HOLPID_IMG[k] = im; }
const HOLPID_ASPECT = 550 / 633;
// the flame tongues lick up off his spikes (spots on the drawing, as fractions of its size)
const HOLPID_TIPS = [[0.47, 0.03], [0.73, 0.02], [0.27, 0.1], [0.06, 0.3], [0.9, 0.22], [0.97, 0.5], [0.02, 0.58], [0.6, 0.06], [0.84, 0.62]];
// every little eye Raf drew on his legs [x, y, size] (as fractions of the drawing). THE BLINK attack fires from these!
const HOLPID_EYES = [[0.225, 0.551, 0.016], [0.275, 0.566, 0.019], [0.539, 0.562, 0.005], [0.344, 0.569, 0.005], [0.409, 0.589, 0.017], [0.545, 0.581, 0.008], [0.252, 0.587, 0.015], [0.44, 0.589, 0.005], [0.454, 0.605, 0.011], [0.553, 0.61, 0.01], [0.2, 0.615, 0.008], [0.413, 0.628, 0.019], [0.242, 0.625, 0.011], [0.667, 0.618, 0.005], [0.563, 0.636, 0.011], [0.455, 0.629, 0.01], [0.653, 0.633, 0.006], [0.441, 0.643, 0.013], [0.664, 0.654, 0.015], [0.566, 0.662, 0.013], [0.197, 0.659, 0.015], [0.758, 0.668, 0.016], [0.589, 0.668, 0.013], [0.498, 0.673, 0.011], [0.446, 0.673, 0.012], [0.519, 0.682, 0.011], [0.851, 0.686, 0.01], [0.184, 0.676, 0.007], [0.433, 0.689, 0.016], [0.155, 0.685, 0.015], [0.567, 0.702, 0.016], [0.733, 0.693, 0.01], [0.112, 0.694, 0.007], [0.606, 0.696, 0.012], [0.713, 0.695, 0.009], [0.17, 0.705, 0.012], [0.702, 0.714, 0.01], [0.126, 0.709, 0.007], [0.581, 0.725, 0.01], [0.772, 0.732, 0.012], [0.579, 0.76, 0.016], [0.649, 0.774, 0.02], [0.509, 0.773, 0.013], [0.432, 0.782, 0.016], [0.789, 0.776, 0.007], [0.119, 0.807, 0.017], [0.343, 0.829, 0.019], [0.495, 0.806, 0.018], [0.521, 0.827, 0.017], [0.582, 0.817, 0.012], [0.388, 0.841, 0.016], [0.216, 0.853, 0.012], [0.814, 0.852, 0.01], [0.197, 0.856, 0.005], [0.264, 0.877, 0.011], [0.21, 0.87, 0.006], [0.806, 0.869, 0.005], [0.582, 0.892, 0.012], [0.474, 0.895, 0.008], [0.306, 0.912, 0.007], [0.68, 0.943, 0.018], [0.421, 0.946, 0.017], [0.477, 0.939, 0.01], [0.828, 0.933, 0.005], [0.317, 0.936, 0.01], [0.393, 0.956, 0.007], [0.321, 0.956, 0.007]];
// where his drawing sits (so the boss knows where the eyes are)
function holpidBox(x, y, s) { const H = 330 * s, W = H * HOLPID_ASPECT; return { left: x - W / 2, top: y - H, W, H }; }
// (used in the fight AND the picture scenes). mood: 'angry' | 'calm'.  x, y = where his feet touch the ground
// eyes: { shut: 0..1 (all his eyes closed), blaze: 0..1 (they just snapped OPEN) }
function drawLivingFire(ctx, x, y, s, time, mood = 'angry', hurt = 0, eyes = null) {
    const calm = mood === 'calm', im = HOLPID_IMG[calm ? 'calm' : 'angry'];
    if (im && im.complete && im.naturalWidth) {
        const H = 330 * s * (1 + Math.sin(time * (calm ? 1.6 : 3.2)) * (calm ? 0.015 : 0.03)), W = H * HOLPID_ASPECT * (1 - Math.sin(time * (calm ? 1.6 : 3.2)) * 0.015);
        const left = x - W / 2, top = y - H;
        // a fiery glow behind him
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const gl = ctx.createRadialGradient(x, y - H * 0.6, 10, x, y - H * 0.6, H * 0.75);
        gl.addColorStop(0, calm ? 'rgba(255,190,90,0.22)' : 'rgba(255,100,30,0.5)'); gl.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(x, y - H * 0.6, H * 0.75, 0, 7); ctx.fill();
        ctx.restore();
        // RAF'S DRAWING
        ctx.drawImage(im, left, top, W, H);
        // a hot shimmer over him (it flickers, like real fire)
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = (calm ? 0.03 : 0.14) + Math.sin(time * 11) * (calm ? 0.02 : 0.05);
        ctx.drawImage(im, left - 2, top - 3, W + 4, H + 3);
        ctx.restore();
        // flame tongues licking up off his spikes
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        HOLPID_TIPS.forEach(([fx, fy], k) => {
            const tx = left + fx * W, ty = top + fy * H, f = (calm ? 10 : 18) * s + Math.sin(time * 9 + k * 1.7) * 7 * s;
            ctx.fillStyle = calm ? 'rgba(255,220,130,0.6)' : 'rgba(255,170,50,0.75)';
            ctx.beginPath(); ctx.moveTo(tx - 7 * s, ty + 4 * s); ctx.quadraticCurveTo(tx + Math.sin(time * 6 + k) * 6 * s, ty - f * 2, tx + 7 * s, ty + 4 * s); ctx.fill();
            circle(ctx, tx, ty - f * 0.6, 3 * s, 'rgba(255,240,180,0.6)');
        });
        ctx.restore();
        // the big eye in the middle glows (brighter when he's angry)
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        circle(ctx, left + 0.45 * W, top + 0.35 * H, (calm ? 18 : 26) * s + Math.sin(time * 5) * 4 * s, calm ? 'rgba(255,240,200,0.35)' : 'rgba(255,255,200,0.45)');
        ctx.restore();
        // THE BLINK: every eye shuts... (dark ember lids, a thin glowing slit)
        if (eyes && eyes.shut > 0) {
            ctx.save(); ctx.globalAlpha = Math.min(1, eyes.shut);
            for (const [fx, fy, fr] of HOLPID_EYES) {
                const ex = left + fx * W, ey = top + fy * H, er = Math.max(4, fr * H * 1.35);
                ellipse(ctx, ex, ey, er, er * 0.95, '#7a1a08');
                ctx.strokeStyle = '#ffb347'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(ex - er * 0.8, ey); ctx.quadraticCurveTo(ex, ey + er * 0.4, ex + er * 0.8, ey); ctx.stroke();
            }
            ellipse(ctx, left + 0.45 * W, top + 0.35 * H, 34 * s, 30 * s, '#7a1a08');
            ctx.strokeStyle = '#ffd27a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(left + 0.45 * W - 28 * s, top + 0.35 * H); ctx.quadraticCurveTo(left + 0.45 * W, top + 0.35 * H + 12 * s, left + 0.45 * W + 28 * s, top + 0.35 * H); ctx.stroke();
            ctx.restore();
        }
        // ...and then they ALL snap open, blazing
        if (eyes && eyes.blaze > 0) {
            ctx.save(); ctx.globalCompositeOperation = 'lighter';
            for (const [fx, fy, fr] of HOLPID_EYES) circle(ctx, left + fx * W, top + fy * H, Math.max(6, fr * H * 2.4) * (0.6 + eyes.blaze), `rgba(255,240,170,${0.7 * eyes.blaze})`);
            circle(ctx, left + 0.45 * W, top + 0.35 * H, 60 * s * (0.6 + eyes.blaze), `rgba(255,250,210,${0.6 * eyes.blaze})`);
            ctx.restore();
        }
        if (hurt > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(0.3, hurt * 2.5); ctx.drawImage(im, left, top, W, H); ctx.restore(); }
        return;
    }
    // (if the picture hasn't loaded yet: the old drawn fire)
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.globalCompositeOperation = 'lighter';
    const gl = ctx.createRadialGradient(0, -90, 10, 0, -90, 190); gl.addColorStop(0, calm ? 'rgba(255,200,90,0.35)' : 'rgba(255,90,20,0.35)'); gl.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, -90, 190, 0, 7); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    // the body: lots of flickering tongues of flame
    for (let layer = 0; layer < 3; layer++) {
        const col = calm ? ['#ff9f1c', '#ffc857', '#fff1b8'][layer] : ['#e8401a', '#ff8a1c', '#ffd23f'][layer];
        const w = 110 - layer * 30, h = 210 - layer * 50;
        ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-w, 0);
        for (let i = 0; i <= 10; i++) {
            const k = i / 10, xx = -w + k * w * 2;
            const peak = -h * (0.08 + 0.92 * Math.pow(Math.sin(k * Math.PI), 0.7)) - Math.sin(time * (calm ? 3 : 7) + i * 1.7 + layer) * (calm ? 10 : 22) * Math.sin(k * Math.PI);
            ctx.lineTo(xx, peak);
        }
        ctx.lineTo(w, 0); ctx.closePath(); ctx.fill();
    }
    // arms
    if (!calm) for (const sd of [-1, 1]) { ctx.strokeStyle = '#ff8a1c'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sd * 80, -80); ctx.quadraticCurveTo(sd * 150, -110 + Math.sin(time * 4 + sd) * 20, sd * 140, -30); ctx.stroke(); }
    // the face
    const ey = -120;
    if (calm) { ctx.strokeStyle = '#7a2a0a'; ctx.lineWidth = 5; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 28, ey, 12, 0.2, Math.PI - 0.2); ctx.stroke(); } ctx.beginPath(); ctx.arc(0, ey + 34, 16, 0.3, Math.PI - 0.3); ctx.stroke(); }
    else {
        for (const sd of [-1, 1]) { ellipse(ctx, sd * 30, ey, 16, 11, '#fff6d0'); ellipse(ctx, sd * 30, ey + 2, 6, 7, '#7a2a0a'); ctx.strokeStyle = '#7a2a0a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(sd * 48, ey - 22); ctx.lineTo(sd * 14, ey - 14); ctx.stroke(); }
        ellipse(ctx, 0, ey + 40, 30, 14 + Math.sin(time * 6) * 4, '#7a2a0a');
    }
    if (hurt > 0) { ctx.globalAlpha = Math.min(0.6, hurt * 4); ellipse(ctx, 0, -100, 110, 110, '#ffffff'); ctx.globalAlpha = 1; }
    ctx.restore();
}

// a camera that keeps BOTH you and the boss on screen
function frameBoss(game, B, lift = 0) {
    const L = game.level, p = game.player;
    let cx = p.x, cy = p.y;
    if (B && !B.dead) { cx = (p.x * 0.6 + B.x * 0.4); cy = (p.y + B.y - lift) / 2; }
    return { x: clamp(cx - VIEW_W / 2, 0, L.w * TILE - VIEW_W), y: clamp(cy - VIEW_H / 2, -160, L.h * TILE - VIEW_H) };
}
// ============================================================
// THE LIVING FIRE
class EmberSprite extends Monster {
    constructor(x, y) { super(x, y); this.r = 12; this.hp = this.maxHp = 2; this.countsForGate = false; this.fireImmune = true; this.coinDrop = [0, 0]; this.heartChance = 0.5; }
    update(dt, game) { const a = angleTo(this, game.player); this.vx = Math.cos(a) * 130; this.vy = Math.sin(a) * 130; this.physics(dt, game); }
    onDogFire() { if (Math.random() < 0.02) FloatText.add(this.x, this.y - 24, '*happy crackle*', '#ffe066', 11); }
    draw(ctx, time) {
        ellipse(ctx, this.x, this.y + 10, 10, 3, 'rgba(0,0,0,0.3)');
        ctx.fillStyle = '#ff8a1c'; ctx.beginPath(); ctx.moveTo(this.x - 11, this.y + 6); ctx.quadraticCurveTo(this.x, this.y - 30 - Math.sin(time * 14) * 5, this.x + 11, this.y + 6); ctx.fill();
        circle(ctx, this.x, this.y - 2, 7, '#ffe066'); circle(ctx, this.x - 3, this.y - 4, 1.6, '#7a2a0a'); circle(ctx, this.x + 3, this.y - 4, 1.6, '#7a2a0a');
        this.drawFlash(ctx, 12, 14);
    }
}
class LivingFire extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 62; this.hp = this.maxHp = SETTINGS.livingFireHealth; this.isBoss = true; this.knockResist = 0; this.coinDrop = [40, 50];
        this.countsForGate = false; this.touchDamage = 1; this.fireImmune = true;
        this.state = 'idle'; this.cd = 2; this.timer = 0; this.rings = []; this.marks = []; this.home = { x, y }; this.likeT = 0; this.grabbed = false; this.calm = false;
        this.blinkCD = 6; this.shut = 0; this.blaze = 0;
    }
    canBeHit() { return !this.dead && this.awake && !this.calm; }
    canTouch() { return !this.dead && this.awake && !this.calm; }
    onDogFire(game) {
        // Sparky's fire doesn't hurt it at all. It almost seems to LIKE it...
        this.hp = Math.min(this.maxHp, this.hp + 0.02);
        this.likeT -= 1 / 60;
        if (this.likeT <= 0) { this.likeT = 4; FloatText.add(this.x + rand(-40, 40), this.y - 220, pick(['*crackle?*', '...it LIKES that?', '*the fire purrs*', 'Sparky\'s fire doesn\'t hurt it!']), '#ffe066', 15); }
    }
    die(game) { this.hp = 0; this.calm = true; this.rings = []; this.marks = []; this.state = 'idle'; this.shut = 0; this.blaze = 0; game.shots = game.shots.filter((sh) => sh.team !== 'bad'); Sound.play('thud'); game.dropLoot(this); }
    update(dt, game) {
        this.t += dt; this.flash -= dt; this.vx = this.vy = 0;
        const p = game.player, k = this.hp / this.maxHp, fast = this.grabbed ? 0.72 : 1;
        // rings of fire spread out (stand in the GAP!)
        for (const R of this.rings) {
            R.r += R.speed * dt;
            for (const w of [p, ...partyFriends(game)]) {
                if (R.hit.has(w)) continue;
                const d = dist(this, w);
                if (Math.abs(d - R.r) < 16 && Math.abs(angleDiff(angleTo(this, w), R.gap)) > R.gapW / 2) { R.hit.add(w); if (w === p) p.hurt(1, this.x, this.y, game); else hurtFriend(w, 1, this.x, this.y, game); }
            }
        }
        this.rings = this.rings.filter((R) => R.r < 900);
        for (const m of this.marks) { m.t -= dt; if (m.t <= 0 && !m.hit) { m.hit = true; Sound.play('crash'); poof(m.x, m.y, 0.9, ['#ff9f1c', '#ffe066']); hitCircle(game, m.x, m.y, 50, 1); } }
        this.marks = this.marks.filter((m) => m.t > -0.3);
        if (!this.awake || this.calm) { this.physics(dt, game); return; }
        this.cd -= dt; this.timer -= dt; this.blinkCD -= dt;
        this.shut = this.state === 'blink' ? Math.min(1, this.shut + dt * 4) : Math.max(0, this.shut - dt * 8);
        this.blaze = Math.max(0, this.blaze - dt * 1.6);
        // it drifts back and forth at the top of the island (not while it's charging the BLINK)
        if (this.state !== 'blink') this.x = this.home.x + Math.sin(this.t * 0.5) * 140;
        switch (this.state) {
            case 'idle':
                if (this.cd <= 0) {
                    let m = pick(['ring', 'ring', 'sweep', 'rain', k < 0.75 ? 'embers' : 'rain']);
                    if (this.blinkCD <= 0 && Math.random() < 0.55) m = 'blink';
                    // THE BLINK: every eye closes... it goes quiet... (get ready to MOVE)
                    if (m === 'blink') { this.state = 'blink'; this.timer = 1.25 * fast; this.blinkCD = rand(9, 12); Sound.play('charge'); FloatText.add(this.x, this.y - 250, '...all of its eyes close...', '#ffd27a', 16); }
                    if (m === 'ring') { this.state = 'ringWarn'; this.timer = 0.8 * fast; Sound.play('charge'); }
                    if (m === 'sweep') { this.state = 'sweepWarn'; this.timer = 0.9 * fast; this.sweepA = angleTo(this, p); Sound.play('creak'); }
                    if (m === 'rain') { this.state = 'idle'; this.cd = rand(1.4, 2) * fast; for (let i = 0; i < (this.grabbed ? 6 : 4); i++) this.marks.push({ x: p.x + rand(-170, 170), y: p.y + rand(-120, 120), t: 1.3, max: 1.3 }); FloatText.add(this.x, this.y - 240, 'RRRAAH!', '#ff9f1c', 18); }
                    if (m === 'embers') { this.state = 'idle'; this.cd = rand(1.4, 2) * fast; if (game.enemies.filter((e) => e instanceof EmberSprite && !e.dead).length < 4) for (const sd of [-1, 1]) { const e = new EmberSprite(this.x + sd * 90, this.y + 30); e.aggro = true; game.enemies.push(e); poof(e.x, e.y, 0.6, ['#ff9f1c', '#ffe066']); } }
                }
                break;
            case 'ringWarn':
                if (this.timer <= 0) {
                    const gap = angleTo(this, p) + rand(-1.2, 1.2) * (this.grabbed ? 1.4 : 1);
                    this.rings.push({ r: 70, speed: 250, gap, gapW: 0.75, hit: new Set() });
                    if (this.grabbed || k < 0.5) this.rings.push({ r: -60, speed: 250, gap: gap + rand(-0.8, 0.8), gapW: 0.75, hit: new Set() });
                    Sound.play('bigfire'); game.shake = 6; this.state = 'idle'; this.cd = rand(1.5, 2.1) * fast;
                }
                break;
            case 'blink':
                if (this.timer <= 0) {
                    // ...SNAP. Every eye opens at once, and every eye FIRES.
                    const B = holpidBox(this.x, this.y + 20, 1), cx = this.x, cy = B.top + B.H * 0.45;
                    const every = (this.grabbed || k < 0.5) ? 2 : 3;
                    HOLPID_EYES.forEach(([fx, fy], i) => {
                        if (i % every) return;
                        const ex = B.left + fx * B.W, ey = B.top + fy * B.H;
                        game.shots.push(new Shot(ex, ey, Math.atan2(ey - cy, ex - cx) + rand(-0.12, 0.12), { speed: rand(190, 240), team: 'bad', damage: 1, kind: 'fireball', r: 9, life: 4, color: '#ff8a1c' }));
                    });
                    // and the BIG eye looks right at you
                    const a = angleTo({ x: this.x, y: B.top + B.H * 0.35 }, p);
                    for (const da of [-0.25, 0, 0.25]) game.shots.push(new Shot(this.x, B.top + B.H * 0.35, a + da, { speed: 260, team: 'bad', damage: 1, kind: 'fireball', r: 13, life: 4, color: '#ffe066' }));
                    this.blaze = 1; Sound.play('bigfire'); game.shake = 10; FloatText.add(this.x, this.y - 260, 'BLINK!', '#fff6d0', 26);
                    this.state = 'idle'; this.cd = rand(2, 2.6) * fast;
                }
                break;
            case 'sweepWarn':
                if (this.timer > 0.3) this.sweepA = angleTo(this, p);
                if (this.timer <= 0) {
                    hitArc(game, this.x, this.y, 400, this.sweepA, 1.3, 1);
                    for (let i = 0; i < 30; i++) { const a = this.sweepA + rand(-0.65, 0.65), d = rand(60, 400); flame(this.x + Math.cos(a) * d, this.y + Math.sin(a) * d, a, 60, 1); }
                    Sound.play('bigfire'); game.shake = 8; this.state = 'idle'; this.cd = rand(1.5, 2.1) * fast;
                }
                break;
        }
        this.physics(dt, game);
    }
    drawGround(ctx, time) {
        for (const m of this.marks) if (!m.hit) drawWarnCircle(ctx, m.x, m.y, 50 * (0.4 + 0.6 * (1 - m.t / m.max)), time);
        if (this.state === 'sweepWarn') drawWarnWedge(ctx, this.x, this.y, 400, this.sweepA, 1.3, time);
        for (const R of this.rings) {
            if (R.r <= 0) continue;
            ctx.lineWidth = 18; ctx.lineCap = 'butt';
            ctx.strokeStyle = 'rgba(255,120,30,0.85)'; ctx.beginPath(); ctx.arc(this.x, this.y, R.r, R.gap + R.gapW / 2, R.gap - R.gapW / 2 + Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = 'rgba(255,230,120,0.8)'; ctx.lineWidth = 6; ctx.stroke();
        }
    }
    draw(ctx, time) {
        for (const m of this.marks) if (!m.hit) flame(m.x + rand(-4, 4), m.y - (m.t / m.max) * 300, Math.PI / 2, 10, 0.6);
        drawLivingFire(ctx, this.x, this.y + 20, 1, time, this.calm ? 'calm' : 'angry', this.flash, { shut: this.shut, blaze: this.blaze });
        if (this.state === 'ringWarn') outlinedText(ctx, '!', this.x, this.y - 250, 34, '#fff6d0');
    }
}
const CRACK_THEME = {
    tileChars: '#.',
    solid: '#',
    floor: '.',
    groundChars: '.',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        if (t === '#') {
            // the burning sky, all around (and FAR below)
            ctx.fillStyle = (tx + ty) % 2 ? '#ff7b2e' : '#ff8a3a'; ctx.fillRect(px, py, TILE, TILE);
            const v = tileHash(tx, ty); if (v % 5 === 0) { ctx.fillStyle = 'rgba(255,230,140,0.5)'; ctx.fillRect(px + v % 40, py + (v >> 3) % 40, 4, 4); }
            return;
        }
        const v = tileHash(tx, ty), cr = L.crumble && L.crumble[ty * L.w + tx];
        let dx = 0; if (cr) dx = Math.sin(time * 40 + tx) * 2;
        ctx.fillStyle = ['#6a5a4a', '#655545', '#705e4c'][v % 3]; ctx.fillRect(px + dx, py, TILE, TILE);
        if (v % 6 === 0) { ctx.fillStyle = '#5a4a3a'; ctx.fillRect(px + 10 + dx, py + 14, 14, 8); }
        if (L.tile(tx, ty + 1) === '#') { ctx.fillStyle = '#4a3a2a'; ctx.fillRect(px + dx, py + TILE - 10, TILE, 10); }
        if (cr) { ctx.strokeStyle = '#ff4d3a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px + 6, py + 10); ctx.lineTo(px + 24, py + 26); ctx.lineTo(px + 18, py + 42); ctx.moveTo(px + 24, py + 26); ctx.lineTo(px + 42, py + 20); ctx.stroke(); }
    },
};
function makeIsland(w, h) {
    const rows = [], cx = w / 2, cy = h / 2;
    for (let y = 0; y < h; y++) {
        let r = '';
        for (let x = 0; x < w; x++) { const d = Math.hypot((x + 0.5 - cx) / (w * 0.46), (y + 0.5 - cy) / (h * 0.44)); r += d < 1 ? '.' : '#'; }
        rows.push(r);
    }
    return rows;
}
const CRACK_AREA = {
    node: 'home', map: 'surface', look: 'dark', noEmbers: false,
    get music() { return game.bossFight ? 'boss' : 'sad'; },
    get noHud() { return false; },
    setup(game) {
        const rows = makeIsland(34, 26);
        const L = game.level = new Level(rows, CRACK_THEME);
        L.playerStart = { x: 17 * TILE, y: 14 * TILE };
        L.arena = { x1: 0, y1: 0, x2: L.w * TILE, y2: L.h * TILE };
        L.crumble = {};
        game.boss = new LivingFire(17 * TILE, 8.5 * TILE); game.enemies.push(game.boss);
        game.bossFight = false; game.cutPic = null; game.crumbles = 0;
        game.campCheckpoint = L.playerStart;
    },
    onEnter(game) {
        game.cinematic = true;
        game.cutPic = drawCrackArriveCut;
        Dialog.start(STORY.crackArrive, () => {
            game.cutPic = null; game.cinematic = false; game.bossFight = true; game.boss.awake = true;
            game.showBanner('ANCIENT FIRE MONSTER HOLPID', 'Rings of fire: stand in the GAP!', 4);
        });
    },
    retry(game) { game.enterArea('crack'); return true; },
    // the edge of the island crumbles away (the arena gets SMALLER)
    crumble(game) {
        const L = game.level, cx = L.w / 2, cy = L.h / 2;
        game.crumbles++;
        const lim = 1 - game.crumbles * 0.12;
        for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) {
            if (L.tiles[ty][tx] !== '.') continue;
            const d = Math.hypot((tx + 0.5 - cx) / (L.w * 0.46), (ty + 0.5 - cy) / (L.h * 0.44));
            if (d > lim && ty > 9) L.crumble[ty * L.w + tx] = 2.2;
        }
        FloatText.add(game.player.x, game.player.y - 60, 'The edge is CRUMBLING! Move in!', '#ff8fa3', 17); Sound.play('creak');
    },
    update(game, dt) {
        const L = game.level, p = game.player, B = game.boss, pr = game.progress;
        // crumbling tiles fall away
        for (const key of Object.keys(L.crumble)) {
            L.crumble[key] -= dt;
            if (L.crumble[key] <= 0) {
                delete L.crumble[key];
                const tx = key % L.w, ty = Math.floor(key / L.w);
                L.tiles[ty][tx] = '#';
                if (Math.random() < 0.3) Particles.add({ x: (tx + 0.5) * TILE, y: (ty + 0.5) * TILE, vy: 200, life: 0.8, size: 14, color: '#6a5a4a' });
                for (const w of [p, ...game.allies, game.dog]) {
                    if (!w || w.away) continue;
                    if (L.isSolid(Math.floor(w.x / TILE), Math.floor(w.y / TILE))) {
                        // fell off the edge! (the President's helicopter scoops you back up)
                        w.x = L.w / 2 * TILE + rand(-60, 60); w.y = 15 * TILE;
                        if (w === p) { p.hurt(1, w.x, w.y + 50, game); FloatText.add(w.x, w.y - 50, 'WHOA! *scooped up by the helicopter*', '#ffe066', 14); }
                    }
                }
            }
        }
        if (game.cinematic || !B) return;
        const k = B.hp / B.maxHp;
        if (game.bossFight && !B.calm) {
            if (game.crumbles === 0 && k <= 0.8) this.crumble(game);
            if (game.crumbles === 1 && B.grabbed && k <= 0.45) this.crumble(game);
            if (game.crumbles === 2 && k <= 0.22) this.crumble(game);
            // halfway: IT GRABS SPARKY
            if (!B.grabbed && k <= 0.55) {
                B.grabbed = true; B.rings = []; B.marks = []; B.state = 'idle'; B.cd = 2.5;
                for (const e of game.enemies) if (e instanceof EmberSprite) e.die(game);
                game.cinematic = true; game.cutPic = drawFireGrabCut;
                Dialog.start(STORY.fireGrabsDog, () => { game.cutPic = null; game.cinematic = false; game.showBanner('IT\'S FIGHTING HARDER', 'Two rings at once now!', 3); if (game.dog) { game.dog.glowT = 30; } });
            }
        }
        if (game.bossFight && B.calm) {
            game.bossFight = false; game.cinematic = true;
            for (const e of game.enemies) if (e instanceof EmberSprite) e.die(game);
            game.cutPic = drawFireCalmCut;
            Dialog.start(STORY.fireCalms, () => { game.cutPic = null; pr.done.crack = true; game.save(); game.enterArea('timecrack'); });
        }
    },
    drawGround(ctx, game) { if (game.boss) game.boss.drawGround(ctx, game.time); },
    drawAbove(ctx, game) {
        const d = game.dog;
        if (d && d.glowT > 0 && !d.away) { d.glowT -= 1 / 60; ctx.globalCompositeOperation = 'lighter'; circle(ctx, d.x, d.y - 6, 26 + Math.sin(game.time * 5) * 4, 'rgba(255,200,90,0.35)'); ctx.globalCompositeOperation = 'source-over'; }
    },
    drawOverlay(ctx, game) {
        // the CRACK, high above
        ctx.strokeStyle = '#1b0f2a'; ctx.lineWidth = 30; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(100, -10); ctx.lineTo(330, 30); ctx.lineTo(460, 6); ctx.lineTo(680, 40); ctx.lineTo(880, -10); ctx.stroke();
        ctx.strokeStyle = `rgba(230,200,255,${0.5 + Math.sin(game.time * 4) * 0.3})`; ctx.lineWidth = 6; ctx.stroke();
        // (no dark vignette up here: it's the burning sky, and Holpid should BLAZE)
        if (game.cutPic && Dialog.active) game.cutPic(ctx, game.time);
    },
    cameraTarget(game) { return frameBoss(game, game.boss, 330); },
    goal(game) { return game.bossFight ? 'ANCIENT FIRE MONSTER HOLPID! (Rings: stand in the GAP)' : 'The crack in the sky'; },
    drawHud(ctx, game) { const B = game.boss; if (game.bossFight && B && !B.calm) drawBossBar(ctx, 'ANCIENT FIRE MONSTER HOLPID', Math.max(0, B.hp), B.maxHp, '#ff8a1c'); },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// INSIDE THE CRACK: THE DICE OF ALL TIME (Raf's boss!)
const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
function drawDie(ctx, x, y, size, n, rot, glow, time) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ellipse(ctx, 0, size * 0.62, size * 0.6, size * 0.16, 'rgba(0,0,0,0.35)');
    if (glow) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, 0, 0, size * 0.95, `rgba(255,140,40,${0.25 + Math.sin(time * 20) * 0.1})`); ctx.globalCompositeOperation = 'source-over'; }
    rrect(ctx, -size / 2, -size / 2, size, size, size * 0.18, '#f4f1ea');
    rrect(ctx, -size / 2, size * 0.34, size, size * 0.16, size * 0.1, '#d8d2c4');
    for (const [px, py] of PIPS[n] || PIPS[1]) circle(ctx, px * size * 0.27, py * size * 0.27, size * 0.085, glow ? '#ff6a1a' : (n === 1 ? '#c0392b' : '#1b1b2f'));
    ctx.restore();
}
class DiceBoss extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 50; this.hp = this.maxHp = SETTINGS.diceHealth; this.isBoss = true; this.knockResist = 0.15; this.coinDrop = [30, 40]; this.countsForGate = false; this.touchDamage = 1;
        this.state = 'wait'; this.timer = 1; this.n = 6; this.rot = 0; this.dir = rand(0, 7); this.shout = null; this.volley = 0;
    }
    canBeHit() { return !this.dead && this.awake && this.state !== 'roll'; }
    canTouch() { return !this.dead && this.awake && this.state === 'roll'; }
    die(game) { this.dead = true; for (let i = 0; i < 60; i++) Particles.add({ x: this.x + rand(-40, 40), y: this.y + rand(-40, 40), vx: rand(-260, 260), vy: rand(-260, 260), life: 1.4, size: 6, color: pick(['#1b1b2f', '#f4f1ea', '#ff6a1a']), drag: 1 }); Sound.play('poof'); game.dropLoot(this); }
    update(dt, game) {
        this.t += dt; this.flash -= dt; this.timer -= dt; this.vx = this.vy = 0;
        if (this.shout) { this.shout.t -= dt; if (this.shout.t <= 0) this.shout = null; }
        if (!this.awake) { this.physics(dt, game); return; }
        const p = game.player, A = game.level.arena, k = this.hp / this.maxHp, hard = k < 0.5;
        switch (this.state) {
            case 'wait': if (this.timer <= 0) this.roll(); break;
            case 'roll': {
                const sp = hard ? 430 : 360;
                this.vx = Math.cos(this.dir) * sp; this.vy = Math.sin(this.dir) * sp;
                this.rot += dt * 9; if (Math.random() < dt * 14) this.n = 1 + Math.floor(Math.random() * 6);
                if (this.x < A.x1 + 70 && this.vx < 0) this.dir = Math.PI - this.dir;
                if (this.x > A.x2 - 70 && this.vx > 0) this.dir = Math.PI - this.dir;
                if (this.y < A.y1 + 70 && this.vy < 0) this.dir = -this.dir;
                if (this.y > A.y2 - 70 && this.vy > 0) this.dir = -this.dir;
                if (Math.random() < dt * 3) Sound.play('bonk');
                if (this.timer <= 0) {
                    this.state = 'land'; this.timer = 0.7; this.rot = 0; game.shake = 8; Sound.play('thud');
                    this.n = 1 + Math.floor(Math.random() * 6); if (hard && this.n < 3 && Math.random() < 0.5) this.n += 3;
                }
                break;
            }
            case 'land':
                if (this.timer <= 0) {
                    this.state = 'shout'; this.timer = 0.9;
                    if (this.n === 1) this.shout = { text: '...one. Oops.', t: 1.6, small: true };
                    else if (this.n === 6) this.shout = { text: 'SIX!!! RELEASE THE FIRE BALLS!!!', t: 1.8 };
                    else this.shout = { text: 'RELEASE THE FIRE BALLS!', t: 1.6 };
                    Sound.play(this.n === 1 ? 'squeak' : 'shout');
                }
                break;
            case 'shout':
                if (this.timer <= 0) { this.state = 'fire'; this.volley = hard ? 2 : 1; this.timer = 0; }
                break;
            case 'fire':
                if (this.timer <= 0) {
                    // the number it landed on = that many FIRE BALLS
                    const aim = angleTo(this, p), n = this.n;
                    for (let i = 0; i < n; i++) {
                        const a = this.volley % 2 ? aim + (i - (n - 1) / 2) * 0.3 : (i / n) * Math.PI * 2 + this.t;
                        game.shots.push(new Shot(this.x, this.y, a, { speed: n === 1 ? 140 : 230, team: 'bad', damage: 1, kind: 'fireball', r: n === 1 ? 6 : 10, life: 4, color: '#ff8a1c' }));
                    }
                    Sound.play('bigfire'); this.volley--;
                    if (this.volley > 0) this.timer = 0.55;
                    else { this.state = 'dizzy'; this.timer = hard ? 1.9 : 2.5; FloatText.add(this.x, this.y - 70, 'HIT IT NOW!', '#b6ff9e', 16); }
                }
                break;
            case 'dizzy': if (this.timer <= 0) this.roll(); break;
        }
        this.physics(dt, game);
    }
    roll() { this.state = 'roll'; this.timer = rand(1.8, 2.6); this.dir = angleTo(this, game.player) + rand(-0.6, 0.6); Sound.play('whoosh'); FloatText.add(this.x, this.y - 70, pick(['ROLL... THE... DICE!', 'A STAR FALLS... OR IT DOESN\'T!', 'HEADS? TAILS? DINOSAURS?', 'EVERY DAY IS A ROLL!', 'WHAT WILL YOU LAND ON?', '*clatter clatter clatter*']), '#e8d8ff', 15); }
    draw(ctx, time) {
        const bounce = this.state === 'roll' ? -Math.abs(Math.sin(this.t * 10)) * 26 : 0;
        drawDie(ctx, this.x, this.y - 40 + bounce, 100, this.n, this.rot, this.state === 'shout' || this.state === 'fire', time);
        if (this.state === 'dizzy') drawDizzyStars(ctx, this.x, this.y - 110, time);
        if (this.flash > 0) { ctx.globalAlpha = 0.6; rrect(ctx, this.x - 50, this.y - 90, 100, 100, 18, '#ffffff'); ctx.globalAlpha = 1; }
    }
}
function makeRoundRoom(w, h) {
    const rows = [];
    for (let y = 0; y < h; y++) { let r = ''; for (let x = 0; x < w; x++) { const d = Math.hypot((x + 0.5 - w / 2) / (w * 0.47), (y + 0.5 - h / 2) / (h * 0.45)); r += d < 1 ? '.' : '#'; } rows.push(r); }
    return rows;
}
const TIME_THEME = {
    tileChars: '#.',
    solid: '#',
    floor: '.',
    groundChars: '.',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        if (t === '#') { const h = (time * 30 + tx * 9 + ty * 13) % 360; ctx.fillStyle = `hsl(${h},55%,16%)`; ctx.fillRect(px, py, TILE, TILE); return; }
        const h = (time * 40 + (tx + ty) * 14) % 360;
        ctx.fillStyle = `hsl(${h},45%,${(tx + ty) % 2 ? 30 : 34}%)`; ctx.fillRect(px, py, TILE, TILE);
        // little clock faces in the floor, all showing different times
        if ((tx * 7 + ty * 3) % 9 === 0) {
            circle(ctx, px + 24, py + 24, 15, 'rgba(255,255,255,0.25)');
            const a = time * (1 + (tx % 3)) + tx; ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(px + 24, py + 24); ctx.lineTo(px + 24 + Math.cos(a) * 11, py + 24 + Math.sin(a) * 11); ctx.moveTo(px + 24, py + 24); ctx.lineTo(px + 24 + Math.cos(a / 12) * 7, py + 24 + Math.sin(a / 12) * 7); ctx.stroke();
        }
    },
};
const TIME_AREA = {
    node: 'home', map: 'surface', look: 'dark', noEmbers: true,
    get music() { return game.bossFight ? 'boss' : 'clock'; },
    setup(game) {
        const L = game.level = new Level(makeRoundRoom(28, 22), TIME_THEME);
        L.playerStart = { x: 14 * TILE, y: 14 * TILE };
        L.arena = { x1: 2 * TILE, y1: 2 * TILE, x2: 26 * TILE, y2: 20 * TILE };
        game.boss = new DiceBoss(14 * TILE, 7 * TILE); game.enemies.push(game.boss);
        game.bossFight = false; game.cutPic = null;
        game.campCheckpoint = L.playerStart;
    },
    onEnter(game) {
        game.progress.seen.timeIn = true;
        game.cinematic = true; game.cutPic = drawTimeArriveCut;
        Dialog.start(STORY.timeArrive, () => {
            game.cutPic = null; game.cinematic = false; game.bossFight = true; game.boss.awake = true;
            game.showBanner('THE DICE OF ALL TIME', 'Its number = how many FIRE BALLS. Hit it while it\'s sitting still!', 4.5);
        });
    },
    retry(game) { game.enterArea('timecrack'); return true; },
    update(game, dt) {
        const B = game.boss;
        if (game.cinematic) return;
        if (game.bossFight && B && B.dead) {
            game.bossFight = false; game.cinematic = true; game.shots = [];
            game.cutPic = drawDiceBubblesCut;
            Dialog.start(STORY.timeWin, () => { game.cutPic = null; game.progress.done.timecrack = true; game.save(); game.enterArea('past'); });
        }
    },
    drawOverlay(ctx, game) {
        // the trippy swirl of ALL OF TIME, floating by
        const t = game.time;
        ctx.save();
        for (let i = 0; i < 10; i++) {
            const a = t * 0.2 + i * 0.63, r = 330 + Math.sin(t * 0.7 + i) * 40;
            const x = VIEW_W / 2 + Math.cos(a) * r * 1.3, y = VIEW_H / 2 + Math.sin(a) * r * 0.8;
            ctx.globalAlpha = 0.3;
            if (i % 4 === 0) drawClockFace(ctx, x, y, 26, '#c9a27a');
            else if (i % 4 === 1) { ctx.fillStyle = '#c9c9d4'; ctx.fillRect(x - 20, y - 30, 40, 40); ctx.fillRect(x - 26, y - 38, 10, 10); ctx.fillRect(x + 16, y - 38, 10, 10); }      // a castle
            else if (i % 4 === 2) { ctx.fillStyle = '#7fd3ff'; for (let j = 0; j < 4; j++) ctx.fillRect(x - 30 + j * 16, y - 20 - (j % 2) * 16, 12, 40 + (j % 2) * 16); }   // a city
            else { ctx.fillStyle = '#6a8a4a'; ctx.beginPath(); ctx.ellipse(x, y, 34, 16, 0, 0, 7); ctx.fill(); ctx.fillRect(x + 20, y - 30, 8, 26); circle(ctx, x + 26, y - 32, 8, '#6a8a4a'); }   // a dinosaur!
        }
        ctx.restore();
        game.drawVignette();
        const B = game.boss;
        if (B && B.shout && !Dialog.active) {
            const s = B.shout;
            ctx.globalAlpha = Math.min(1, s.t * 2);
            outlinedText(ctx, s.text, VIEW_W / 2, 255, s.small ? 22 : 36 + Math.sin(game.time * 30) * 2, s.small ? '#e8d8ff' : '#ff8a1c');
            ctx.globalAlpha = 1;
        }
        if (game.cutPic && Dialog.active) game.cutPic(ctx, game.time);
    },
    cameraTarget(game) { return frameBoss(game, game.boss, 60); },
    goal(game) { return game.bossFight ? 'THE DICE OF ALL TIME (hit it while it\'s sitting still!)' : 'Inside the crack'; },
    drawHud(ctx, game) { const B = game.boss; if (game.bossFight && B && !B.dead) drawBossBar(ctx, 'THE DICE OF ALL TIME', Math.max(0, B.hp), B.maxHp, '#e8d8ff'); },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// THE ANCIENT PAST: THE LAST GLOOM
class ThreadKnot extends Monster {
    constructor() { super(0, 0); this.r = 16; this.hp = this.maxHp = 3; this.countsForGate = false; this.touchDamage = 0; this.knockResist = 0; this.coinDrop = [0, 0]; }
    canTouch() { return false; }
    update() { this.t += 1 / 60; this.flash -= 1 / 60; }
    die(game) { this.dead = true; poof(this.x, this.y, 0.8, SHADE_COLORS); Sound.play('poof'); FloatText.add(this.x, this.y - 30, 'SNAP!', '#e8d8ff', 18); }
    draw(ctx, time) {
        ctx.globalCompositeOperation = 'lighter'; circle(ctx, this.x, this.y, 22 + Math.sin(time * 8) * 3, 'rgba(180,120,255,0.35)'); ctx.globalCompositeOperation = 'source-over';
        circle(ctx, this.x, this.y, 12, '#8e44ff'); circle(ctx, this.x, this.y, 6, '#e8d8ff');
        this.drawFlash(ctx, 14, 14);
    }
}
// JUPITER, NOW! The camera swoops in on Jupiter. A ring of moonlight closes in on
// her wand... press SPACE right when it lines up with the glowing moon.
function drawJupiterCast(ctx, game, C) {
    const t = game.time, P = 1.6;
    ctx.fillStyle = 'rgba(8,6,20,0.95)'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    // Dana, on one knee, holding him back. The thread runs up into the dark (to Gloom).
    const dx = 760, dy = 430;
    ctx.strokeStyle = `rgba(180,120,255,${0.6 + Math.sin(t * 12) * 0.3})`; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(dx, dy - 95); ctx.quadraticCurveTo(dx + 60 + Math.sin(t * 9) * 20, 120, VIEW_W + 20, -20); ctx.stroke();
    ctx.save(); ctx.translate(dx, dy); ctx.scale(3.0, 2.6); drawPerson(ctx, 0, 0, SPEAKERS.dana.look, { facing: Math.PI, noShadow: true, glowEyes: Math.sin(t * 7) > 0.2 }); ctx.restore();
    outlinedText(ctx, C.say || 'I\'ve got him! NOW!', dx, 200, 18, '#cfe8ff');
    // JUPITER, wand up
    const jx = 300, jy = 470, wx = 392, wy = 236;
    ctx.save(); ctx.translate(jx, jy); ctx.scale(4.2, 4.2); drawPerson(ctx, 0, 0, SPEAKERS.jupiter.look, { facing: 0, noShadow: true }); ctx.restore();
    ctx.strokeStyle = '#6a3a1a'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(350, 330); ctx.lineTo(wx, wy); ctx.stroke();
    // the moon at the tip of her wand
    ctx.globalCompositeOperation = 'lighter';
    circle(ctx, wx, wy, 36 + Math.sin(t * 6) * 2, 'rgba(220,230,255,0.25)');
    ctx.strokeStyle = 'rgba(235,240,255,0.95)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(wx, wy, 36, 0, 7); ctx.stroke();
    circle(ctx, wx, wy, 12, '#f4f6ff');
    if (C.hit > 0) {
        // SUCCESS: moon-silver light pours out... and races up the thread
        const k = 1 - C.hit / 1.3;
        circle(ctx, wx, wy, 60 + k * 500, `rgba(230,236,255,${0.5 * (1 - k)})`);
        ctx.strokeStyle = `rgba(240,245,255,${1 - k * 0.5})`; ctx.lineWidth = 14;
        ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(dx, dy - 95); ctx.lineTo(dx + (VIEW_W - dx) * k, dy - 95 - (dy - 75) * k); ctx.stroke();
        ctx.globalCompositeOperation = 'source-over';
        outlinedText(ctx, 'FOREVER.', VIEW_W / 2, 90, 44, '#ffffff');
        return;
    }
    if (C.miss <= 0) {
        // the ring of moonlight, closing in
        const r = 170 * (1 - C.ring / P), close = Math.abs(r - 36) <= (C.tries >= 2 ? 30 : 20);
        ctx.strokeStyle = close ? 'rgba(255,255,255,1)' : 'rgba(170,190,255,0.85)'; ctx.lineWidth = close ? 8 : 5;
        ctx.beginPath(); ctx.arc(wx, wy, Math.max(2, r), 0, 7); ctx.stroke();
    } else {
        // a miss: *pfft* (jelly beans, of course)
        const cols = ['#ff4d6d', '#ffd23f', '#6fdc5a', '#9b6bff', '#ff9f1c'];
        const q = 1 - C.miss / 0.9;
        for (let k = 0; k < 18; k++) { const a = -1.6 + Math.sin(k * 5.1) * 1.1; ellipse(ctx, wx + Math.cos(a) * 140 * q, wy + Math.sin(a) * 140 * q + 260 * q * q, 6, 3.5, cols[k % cols.length]); }
        outlinedText(ctx, C.missText || '*pfft*', wx + 40, wy - 70, 20, '#ffb3e6');
    }
    ctx.globalCompositeOperation = 'source-over';
    const pulse = 1 + Math.sin(t * 10) * 0.06;
    outlinedText(ctx, 'JUPITER, NOW!', VIEW_W / 2, 70, 40 * pulse, '#e8eeff');
    outlinedText(ctx, 'Press SPACE when the ring hits the moon!', VIEW_W / 2, 600, 22, '#ffe066');
}
class LastGloom extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 22; this.hp = this.maxHp = SETTINGS.lastGloomHealth; this.isBoss = true; this.knockResist = 0.3; this.coinDrop = [40, 50]; this.countsForGate = false; this.touchDamage = 0;
        this.state = 'float'; this.timer = 1.5; this.phase = 1; this.giant = false; this.frozen = 0; this.shielded = false; this.beaten = false; this.facing = Math.PI / 2;
    }
    canBeHit() { return !this.dead && this.awake && !this.beaten && !this.shielded && (!this.giant || this.frozen > 0); }
    canTouch() { return false; }
    takeHit(dmg, a, kb, game) {
        if (!this.canBeHit()) return;
        // in the dark, he only goes down so far each part of the fight
        const floor = this.phase === 1 ? this.maxHp * 0.7 : this.phase === 2 ? this.maxHp * 0.45 : 0;
        this.hp = Math.max(floor, this.hp - dmg); this.flash = 0.12;
        if (!this.giant) { this.kx += Math.cos(a) * kb * 0.3; this.ky += Math.sin(a) * kb * 0.3; }
        if (this.hp <= 0) { this.beaten = true; this.hp = 0; Sound.play('thud'); game.dropLoot(this); }
    }
    update(dt, game) {
        this.t += dt; this.flash -= dt; this.timer -= dt; this.frozen -= dt; this.vx = this.vy = 0;
        if (!this.awake || this.beaten) { this.physics(dt, game); return; }
        const p = game.player, A = game.level.arena;
        this.facing = angleTo(this, p);
        if (this.giant) {
            // the giant shadow stays at the back of the cave
            this.x += (A.x1 + (A.x2 - A.x1) / 2 - this.x) * dt * 2; this.y += (A.y1 + 5 * TILE - this.y) * dt * 2;
            if (this.frozen > 0) return;
        } else if (this.state === 'float') {
            const d = dist(this, p), a = angleTo(this, p), side = Math.sin(this.t * 1.3) * 100;
            const s = d < 200 ? -100 : d > 330 ? 90 : 0;
            this.vx = Math.cos(a) * s + Math.cos(a + Math.PI / 2) * side; this.vy = Math.sin(a) * s + Math.sin(a + Math.PI / 2) * side;
        }
        if (this.state === 'float' && this.timer <= 0) {
            const m = this.shielded ? 'hands' : pick(['bolts', 'bolts', 'hands']);
            if (m === 'bolts') { this.state = 'boltWarn'; this.timer = 0.6; FloatText.add(this.x, this.y - (this.giant ? 200 : 60), pick(['GO, MY SHADES.', 'FIND THEM.', 'Take them into the dark.']), '#d38bff', 15); }
            else { this.state = 'handsWarn'; this.timer = 1.0; game.hands = []; const n = this.giant ? 5 : 3; for (let i = 0; i < n; i++) game.hands.push({ x: p.x + (i === 0 ? 0 : rand(-170, 170)), y: p.y + (i === 0 ? 0 : rand(-130, 130)), r: this.giant ? 58 : 46, t: 0 }); }
        }
        if (this.state === 'boltWarn' && this.timer <= 0) {
            // HE SHOOTS SHADES AT YOU. Wherever one lands... it gets up.
            const n = this.giant ? 4 : 3;
            for (let i = 0; i < n; i++) game.bolts.push({ fx: this.x, fy: this.y - (this.giant ? 160 : 30), tx: p.x + rand(-140, 140), ty: p.y + rand(-110, 110), t: 0, dur: 0.95 });
            Sound.play('orb'); this.state = 'float'; this.timer = this.giant ? rand(1.5, 2.1) : rand(1.6, 2.3);
        }
        if (this.state === 'handsWarn' && this.timer <= 0) {
            for (const h of game.hands) { hitCircle(game, h.x, h.y, h.r, 1); h.up = 0.6; }
            Sound.play('crash'); game.shake = 7; this.state = 'float'; this.timer = this.giant ? rand(1.4, 2.0) : rand(1.6, 2.3);
        }
        if (!this.giant) this.physics(dt, game);
    }
    draw(ctx, time) {
        if (this.giant) {
            // the dark itself: a GIANT shadow at the back of the cave
            ctx.save(); ctx.globalAlpha = this.frozen > 0 ? 0.55 : 0.85;
            ctx.translate(this.x, this.y + 60); ctx.scale(4.2, 4.2);
            drawPerson(ctx, 0, 0, GLOOM_LOOK, { facing: Math.PI / 2, glowEyes: true, noShadow: true });
            ctx.restore();
            if (this.frozen > 0) { outlinedText(ctx, 'FROZEN! HIT HIM!', this.x, this.y - 190, 18, '#b6ff9e'); ctx.strokeStyle = `rgba(127,211,255,${0.5 + Math.sin(time * 20) * 0.3})`; ctx.lineWidth = 4; ctx.strokeRect(this.x - 80, this.y - 160, 160, 220); }
            this.drawFlash(ctx, 70, 90);
            return;
        }
        ctx.globalCompositeOperation = 'lighter'; circle(ctx, this.x, this.y - 16, 54, 'rgba(142,68,255,0.3)'); ctx.globalCompositeOperation = 'source-over';
        ctx.save(); ctx.translate(this.x, this.y + Math.sin(this.t * 3) * 3); ctx.scale(1.4, 1.4);
        drawPerson(ctx, 0, 0, GLOOM_LOOK, { facing: this.facing, glowEyes: true, noShadow: true });
        ctx.restore();
        if (this.shielded) { ctx.strokeStyle = `rgba(180,120,255,${0.5 + Math.sin(time * 6) * 0.3})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(this.x, this.y - 16, 40, 0, 7); ctx.stroke(); }
        if (this.beaten) drawDizzyStars(ctx, this.x, this.y - 54, time);
        this.drawFlash(ctx, 18, 30);
    }
}
const PAST_THEME = {
    tileChars: '#.c',
    solid: '#c',
    floor: '.',
    groundChars: '.',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#' || t === 'c') {
            ctx.fillStyle = ['#2a2a34', '#26262f', '#2d2d38'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
            if (L.tile(tx, ty + 1) !== '#' && L.tile(tx, ty + 1) !== 'c') { ctx.fillStyle = '#3a3a46'; ctx.fillRect(px, py + TILE - 12, TILE, 12); }
            // the ancient carvings: they APPEAR as the fight goes on (they're carving it right now!)
            if (t === 'c' && (L.carveStage || 0) > (v % 4)) drawCarving(ctx, px + 4, py + 4, TILE - 8, v % 6, 'rgba(230,220,200,0.7)');
            return;
        }
        ctx.fillStyle = ['#3e3e4a', '#3a3a45', '#42424e'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        if (v % 7 === 0) { ctx.fillStyle = 'rgba(200,220,255,0.12)'; ctx.fillRect(px + 8, py + 30, 20, 3); }     // frost
    },
};
// a little cave carving: a kid, a fire dog, a lizard, a tiny robot, a shadow, a flare...
function drawCarving(ctx, x, y, s, kind, color) {
    ctx.save(); ctx.translate(x, y); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.lineCap = 'round';
    const L = (a, b, c, d) => { ctx.beginPath(); ctx.moveTo(a * s, b * s); ctx.lineTo(c * s, d * s); ctx.stroke(); };
    if (kind === 0 || kind === 3) { L(0.2, 0.6, 0.6, 0.6); L(0.25, 0.6, 0.2, 0.8); L(0.55, 0.6, 0.6, 0.8); ctx.beginPath(); ctx.arc(0.7 * s, 0.5 * s, 0.1 * s, 0, 7); ctx.stroke(); L(0.2, 0.55, 0.08, 0.4); L(0.78, 0.5, 0.95, 0.42); L(0.95, 0.42, 0.9, 0.3); L(0.95, 0.42, 0.98, 0.52); }   // the FIRE DOG
    else if (kind === 1) { ctx.beginPath(); ctx.arc(0.5 * s, 0.25 * s, 0.1 * s, 0, 7); ctx.stroke(); L(0.5, 0.35, 0.5, 0.65); L(0.5, 0.45, 0.3, 0.55); L(0.5, 0.45, 0.75, 0.35); L(0.5, 0.65, 0.35, 0.9); L(0.5, 0.65, 0.65, 0.9); L(0.75, 0.35, 0.9, 0.15); }   // the kid, with a sword
    else if (kind === 2) { ctx.strokeRect(0.35 * s, 0.35 * s, 0.3 * s, 0.3 * s); ctx.strokeRect(0.4 * s, 0.15 * s, 0.2 * s, 0.18 * s); ctx.beginPath(); ctx.arc(0.5 * s, 0.75 * s, 0.08 * s, 0, 7); ctx.stroke(); }   // a TINY ROBOT
    else if (kind === 4) { ctx.beginPath(); ctx.ellipse(0.5 * s, 0.5 * s, 0.25 * s, 0.4 * s, 0, 0, 7); ctx.stroke(); circle(ctx, 0.42 * s, 0.38 * s, 2, color); circle(ctx, 0.58 * s, 0.38 * s, 2, color); }   // the big shadow
    else { L(0.1, 0.7, 0.9, 0.7); L(0.3, 0.7, 0.5, 0.3); L(0.5, 0.3, 0.7, 0.7); L(0.5, 0.3, 0.5, 0.1); }   // the core, lit
    ctx.restore();
}
function makePastCave() {
    const w = 30, h = 22, rows = [];
    for (let y = 0; y < h; y++) {
        let r = '';
        for (let x = 0; x < w; x++) {
            const edge = x < 1 || x >= w - 1 || y < 1 || y >= h - 1, nearEdge = x < 2 || x >= w - 2 || y < 2;
            if (edge) r += (y < 2 || x < 1 || x >= w - 1) && (x + y) % 3 === 0 ? 'c' : '#';
            else if (nearEdge && (x * 5 + y * 3) % 11 === 0) r += 'c';
            else r += '.';
        }
        rows.push(r);
    }
    return rows;
}
const PAST_AREA = {
    node: 'home', map: 'surface', look: 'dark', noEmbers: true,
    get music() { return game.bossFight ? 'boss' : 'spooky'; },
    setup(game) {
        const L = game.level = new Level(makePastCave(), PAST_THEME);
        L.playerStart = { x: 15 * TILE, y: 15 * TILE };
        L.arena = { x1: 2 * TILE, y1: 2 * TILE, x2: 28 * TILE, y2: 20 * TILE };
        L.carveStage = 0;
        game.boss = new LastGloom(15 * TILE, 7 * TILE); game.enemies.push(game.boss);
        game.bolts = []; game.hands = []; game.knots = []; game.minicop = null; game.bossFight = false; game.cutPic = null; game.danaTaken = false;
        // the ancient people watch from the edges (and carve what they see)
        game.ancients = [];
        for (const [x, y, who, f] of [[3.5, 6, 'elder', 0], [3.5, 12, 'ancientKid', 0], [3.5, 17, 'elder', 0], [26.5, 6, 'elder', Math.PI], [26.5, 11, 'ancientKid', Math.PI], [26.5, 16, 'elder', Math.PI]]) {
            const n = new NPC(x * TILE, y * TILE, who); n.facing = f; game.npcs.push(n); game.ancients.push(n);
        }
        game.campCheckpoint = L.playerStart;
    },
    onEnter(game) {
        game.cinematic = true; game.cutPic = drawPastArriveCut;
        Dialog.start(STORY.pastArrive, () => {
            game.cutPic = null;
            Dialog.start(STORY.gloomFinal, () => {
                game.cinematic = false; game.bossFight = true; game.boss.awake = true;
                game.showBanner('THE LAST GLOOM', 'He shoots SHADES at you. Red circles = HANDS from the floor!', 4.5);
            });
        });
    },
    retry(game) { game.enterArea('past'); return true; },
    // after Jupiter's spell: Dana is FREE (and fires her flare at Gloom)
    danaFreed(game) {
        const B = game.boss, dana = game.allies.find((a) => a.id === 'dana');
        game.cinematic = true;
        Dialog.start(STORY.danaFree, () => {
            game.cinematic = false; B.shielded = false; if (dana) dana.netted = 0;
            B.hp = Math.max(B.maxHp * 0.6, B.hp - SETTINGS.lastGloomHealth * 0.1); B.flash = 0.3; B.state = 'float'; B.timer = 2.5;
            poof(B.x, B.y, 1, ['#9be7ff', '#ffffff']); game.shake = 10;
            game.showBanner('DANA IS FREE!', 'He can never track you through her again.', 3);
        });
    },
    update(game, dt) {
        const L = game.level, p = game.player, B = game.boss, pr = game.progress;
        // the Shade bolts in the air
        for (const b of game.bolts) {
            b.t += dt;
            if (b.t >= b.dur && !b.done) {
                b.done = true; hitCircle(game, b.tx, b.ty, 36, 1); poof(b.tx, b.ty, 0.7, SHADE_COLORS);
                if (game.enemies.filter((e) => e instanceof Shade && !e.dead).length < 5) { const s = new Shade(b.tx, b.ty); s.aggro = true; s.countsForGate = false; s.coinDrop = [0, 0]; s.heartChance = 0.35; game.enemies.push(s); }
            }
        }
        game.bolts = game.bolts.filter((b) => !b.done);
        for (const h of game.hands) if (h.up > 0) h.up -= dt;
        game.hands = game.hands.filter((h) => h.up === undefined || h.up > 0);
        // the carvings appear as the fight goes on
        if (B && B.awake) L.carveStage = Math.floor((1 - B.hp / B.maxHp) * 5);
        // MINICOP rolls around, and every few seconds: WEE-OO! (the shadow freezes)
        const M = game.minicop;
        if (M) {
            const a = angleTo(M, p), d = dist(M, p);
            if (d > 90) { M.x += Math.cos(a) * 220 * dt; M.y += Math.sin(a) * 220 * dt; }
            M.t += dt; M.cd -= dt; M.fx -= dt;
            if (M.cd <= 0 && B && B.giant && !B.beaten && !game.cinematic) { M.cd = SETTINGS.miniCopSirenEvery; M.fx = 1; B.frozen = 3.4; Sound.play('flare'); FloatText.add(M.x, M.y - 50, 'WEE-OO!', '#ff6f91', 18); }
        }
        // JUPITER, NOW! (you cast the spell: press SPACE when the ring hits the moon)
        if (game.castPiece) {
            const C = game.castPiece, P = 1.6;
            C.t += dt;
            if (C.hit > 0) {
                C.hit -= dt;
                if (C.hit <= 0) { game.castPiece = null; game.cutaway = false; this.danaFreed(game); }
                return;
            }
            if (C.miss > 0) { C.miss -= dt; if (C.miss <= 0) C.ring = 0; return; }
            C.ring += dt;
            if (C.ring > P) C.ring = 0;                          // the ring comes around again
            const r = 170 * (1 - C.ring / P), target = 36, win = C.tries >= 2 ? 30 : 20;
            if (C.t > 0.5 && Input.hit(' ', 'enter', 'j')) {
                if (Math.abs(r - target) <= win) {
                    C.hit = 1.3; game.shake = 14; Sound.play('powerup'); Sound.play('flare');
                } else {
                    C.tries++; C.miss = 0.9; Sound.play('poof');
                    C.missText = pick(['*pfft* ...jelly beans.', '*fizzle*', '*a sad little puff*']);
                    C.say = pick(['AGAIN! You\'ve practiced this!', 'Every night, Jupiter! AGAIN!', 'I can hold him! TRY AGAIN!']);
                }
            }
            return;
        }
        if (game.cinematic || !B || !game.bossFight) return;
        const k = B.hp / B.maxHp;
        // PART 2: he takes over DANA (through the thread he's always had into her head)
        const dana = game.allies.find((a) => a.id === 'dana');
        if (B.phase === 1 && k <= 0.7) {
            B.phase = 2;
            if (dana && !dana.down) {
                game.cinematic = true; B.state = 'float'; B.timer = 2; game.bolts = []; game.hands = [];
                Dialog.start(STORY.gloomTakesDana, () => {
                    game.cinematic = false; game.danaTaken = true; dana.netted = 999; dana.shootCD = 1.5; B.shielded = true;
                    game.knots = [new ThreadKnot(), new ThreadKnot(), new ThreadKnot()];
                    for (const kn of game.knots) game.enemies.push(kn);
                    game.showBanner('DANA IS UNDER HIS CONTROL!', 'Don\'t hit Dana! Cut the 3 KNOTS on the purple thread!', 4);
                });
                return;
            }
        }
        if (game.danaTaken && dana) {
            // the thread: Gloom -> Dana. The knots sit along it.
            game.knots.forEach((kn, i) => { const q = 0.3 + i * 0.2; kn.x = B.x + (dana.x - B.x) * q; kn.y = B.y - 16 + (dana.y - 10 - (B.y - 16)) * q; });
            // controlled Dana keeps her distance... and shoots at YOU
            const a = angleTo(dana, p), d = dist(dana, p);
            const want = d < 180 ? -1 : d > 280 ? 1 : 0;
            moveAndCollide(dana, Math.cos(a) * want * 150 * dt, Math.sin(a) * want * 150 * dt, L);
            dana.facing = a; dana.moving = want !== 0; dana.walkT += dt; dana.shootCD -= dt;
            if (dana.shootCD <= 0) { dana.shootCD = 1.4; game.shots.push(new Shot(dana.x + Math.cos(a) * 24, dana.y - 6 + Math.sin(a) * 24, a, { speed: 330, team: 'bad', damage: 1, color: '#b48cff' })); Sound.play('badpew'); }
            if (game.knots.every((kn) => kn.dead)) {
                game.danaTaken = false; game.cinematic = true; game.shots = []; game.bolts = []; game.hands = [];
                Dialog.start(STORY.danaHolds, () => {
                    game.castPiece = { t: 0, tries: 0, miss: 0, hit: 0, ring: 0 };
                    game.cutaway = true; Sound.play('charge');
                });
            }
            return;
        }
        // PART 3: he becomes the dark itself... and MINICOP rolls in
        if (B.phase === 2 && k <= 0.45) {
            B.phase = 3; game.cinematic = true; game.bolts = []; game.hands = [];
            Dialog.start(STORY.gloomGiant, () => {
                B.giant = true; B.r = 70; B.state = 'float'; B.timer = 2.5;
                game.cutPic = drawMiniCopCut;
                Dialog.start(STORY.miniCopArrives, () => {
                    game.cutPic = null; game.cinematic = false;
                    game.minicop = { x: p.x + 60, y: p.y + 40, t: 0, cd: 0.5, fx: 0 };
                    game.showBanner('MINICOP 9000!', 'When his siren flashes, the shadow FREEZES. Hit it then!', 4);
                });
            });
            return;
        }
        if (B.beaten) {
            game.bossFight = false; game.cinematic = true; game.bolts = []; game.hands = []; game.shots = [];
            for (const e of game.enemies) if (e instanceof Shade) e.die(game);
            game.cutPic = drawGideonCut;
            Dialog.start(STORY.gloomBeaten, () => {
                L.carveStage = 9; game.cutPic = drawCarversCut;
                Dialog.start(STORY.carvers, () => {
                    game.cutPic = drawCoreCallCut;
                    Dialog.start(STORY.coreCall, () => { game.cutPic = null; pr.done.gloom = true; game.save(); game.enterArea('corewalk'); });
                });
            });
        }
    },
    drawGround(ctx, game) {
        const t = game.time;
        for (const h of game.hands) {
            if (h.up > 0) {
                // a shadow hand, grabbing up out of the floor
                const k = Math.min(1, (0.6 - h.up) * 6);
                ctx.fillStyle = 'rgba(30,10,50,0.9)';
                for (let f = -2; f <= 2; f++) { ctx.beginPath(); ctx.ellipse(h.x + f * h.r * 0.28, h.y - h.r * 0.5 * k, h.r * 0.12, h.r * 0.6 * k, f * 0.15, 0, 7); ctx.fill(); }
                ellipse(ctx, h.x, h.y, h.r * 0.7, h.r * 0.3, 'rgba(30,10,50,0.9)');
            } else drawWarnCircle(ctx, h.x, h.y, h.r, t);
        }
        for (const b of game.bolts) drawWarnCircle(ctx, b.tx, b.ty, 36 * (0.4 + 0.6 * b.t / b.dur), t);
        // the purple thread into Dana's head
        const dana = game.allies.find((a) => a.id === 'dana');
        if (game.danaTaken && dana && game.boss) {
            ctx.strokeStyle = `rgba(180,120,255,${0.6 + Math.sin(t * 10) * 0.3})`; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(game.boss.x, game.boss.y - 16); ctx.quadraticCurveTo((game.boss.x + dana.x) / 2, (game.boss.y + dana.y) / 2 - 40 + Math.sin(t * 3) * 20, dana.x, dana.y - 20); ctx.stroke();
        }
    },
    drawAbove(ctx, game) {
        const t = game.time;
        for (const b of game.bolts) {
            const q = b.t / b.dur, x = b.fx + (b.tx - b.fx) * q, y = b.fy + (b.ty - b.fy) * q - Math.sin(q * Math.PI) * 140;
            ctx.save(); ctx.globalAlpha = 0.9; ctx.translate(x, y); ctx.rotate(q * 8); ellipse(ctx, 0, 0, 16, 10, '#2a1040'); ctx.restore();
            ellipse(ctx, x - 4, y - 2, 2.5, 2, '#d38bff'); ellipse(ctx, x + 4, y - 2, 2.5, 2, '#d38bff');
        }
        const dana = game.allies.find((a) => a.id === 'dana');
        if (game.danaTaken && dana) { ellipse(ctx, dana.x - 4, dana.y - 30, 2.5, 2, '#d38bff'); ellipse(ctx, dana.x + 4, dana.y - 30, 2.5, 2, '#d38bff'); outlinedText(ctx, 'don\'t hit Dana!', dana.x, dana.y - 52, 12, '#e8d8ff'); }
        const M = game.minicop;
        if (M) {
            drawMiniCop(ctx, M.x, M.y, 1, t, M.fx > 0);
            if (M.fx > 0) { ctx.globalCompositeOperation = 'lighter'; const r = (1 - M.fx) * 700; circle(ctx, M.x, M.y - 30, r, `rgba(255,80,110,${M.fx * 0.25})`); circle(ctx, M.x, M.y - 30, r * 0.8, `rgba(60,120,255,${M.fx * 0.25})`); ctx.globalCompositeOperation = 'source-over'; }
        }
        // the ancient people carve (little chips of stone)
        for (const n of game.ancients || []) if (game.bossFight && Math.random() < 0.05) Particles.add({ x: n.x + (n.facing ? -18 : 18), y: n.y - 20, vx: rand(-30, 30), vy: rand(-60, -10), life: 0.4, size: 2, color: '#c9c0b0' });
    },
    drawOverlay(ctx, game) {
        // cold and DARK (no fire anywhere yet). Sparky glows a little.
        if (typeof document !== 'undefined') {
            const c = this.dark || (this.dark = document.createElement('canvas'));
            if (c.width !== VIEW_W || c.height !== VIEW_H) { c.width = VIEW_W; c.height = VIEW_H; }
            const d = c.getContext('2d');
            d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, VIEW_W, VIEW_H);
            const M = game.minicop, bright = M && M.fx > 0 ? 0.35 : 0;
            d.fillStyle = `rgba(6,8,20,${0.72 - bright})`; d.fillRect(0, 0, VIEW_W, VIEW_H);
            const sx = (x) => x - game.cam.x, sy = (y) => y - game.cam.y;
            const holes = [[sx(game.player.x), sy(game.player.y) - 10, 230]];
            if (game.dog && !game.dog.away) holes.push([sx(game.dog.x), sy(game.dog.y), 150]);
            for (const a of game.allies) holes.push([sx(a.x), sy(a.y), 90]);
            if (game.boss && !game.boss.giant) holes.push([sx(game.boss.x), sy(game.boss.y), 120]);
            d.globalCompositeOperation = 'destination-out';
            for (const [x, y, r] of holes) { const g = d.createRadialGradient(x, y, r * 0.3, x, y, r); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); d.fillStyle = g; d.beginPath(); d.arc(x, y, r, 0, 7); d.fill(); }
            ctx.drawImage(c, 0, 0);
        }
        if (game.cutPic && Dialog.active) game.cutPic(ctx, game.time);
        if (game.castPiece) drawJupiterCast(ctx, game, game.castPiece);
    },
    cameraTarget(game) { const B = game.boss; return frameBoss(game, B && !B.beaten ? B : null, B && B.giant ? 160 : 40); },
    goal(game) {
        const B = game.boss;
        if (game.danaTaken) return 'Cut the 3 KNOTS on the purple thread! (Don\'t hit Dana!)';
        if (B && B.giant) return 'Wait for MINICOP\'s siren... then HIT the shadow!';
        return game.bossFight ? 'THE LAST GLOOM' : 'The ancient past';
    },
    drawHud(ctx, game) { const B = game.boss; if (game.bossFight && B && !B.beaten) drawBossBar(ctx, 'THE LAST GLOOM', Math.max(0, B.hp), B.maxHp, '#8e44ff'); },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// SPARKY'S WALK: you are the dog now. Down to the empty core.
class DogPlayer extends Player {
    constructor(x, y) { super(x, y, DEFAULT_LOOK); this.r = 11; this.body = new Dog(x, y); this.hopT = 0; this.breathT = 0; this.trail = []; this.trailT = 0; }
    update(dt, game) {
        let mx = 0, my = 0;
        if (!game.cinematic) {
            if (Input.down('a', 'arrowleft')) mx -= 1; if (Input.down('d', 'arrowright')) mx += 1;
            if (Input.down('w', 'arrowup')) my -= 1; if (Input.down('s', 'arrowdown')) my += 1;
        }
        this.moving = mx !== 0 || my !== 0;
        if (this.moving) { const l = Math.hypot(mx, my); mx /= l; my /= l; this.facing = Math.atan2(my, mx); this.walkT += dt; }
        const before = game.level.tileAt(this.x, this.y);
        moveAndCollide(this, mx * 190 * dt, my * 190 * dt, game.level);
        const now = game.level.tileAt(this.x, this.y);
        // leaping down the ledges
        if (now === 'L' && before !== 'L' && this.hopT <= 0) { this.hopT = 0.45; Sound.play('jump'); }
        this.hopT -= dt; this.breathT -= dt; this.invuln -= dt;
        if (Input.hit('f') && !game.cinematic) { this.breathT = 0.6; Sound.play('fire'); }
        this.trailT -= dt; if (this.trailT <= 0) { this.trailT = 0.06; this.trail.push({ x: this.x, y: this.y }); if (this.trail.length > 400) this.trail.shift(); }
    }
    hurt() {}
    draw(ctx, time) {
        const B = this.body; B.x = this.x; B.y = this.y - (this.hopT > 0 ? Math.sin((this.hopT / 0.45) * Math.PI) * 26 : 0);
        B.facing = this.facing; B.moving = this.moving; B.walkT = this.walkT; B.breathTime = this.breathT > 0 ? 1 : 0; B.breathAngle = this.facing; B.big = false;
        B.drawBody(ctx, time);
        if (this.breathT > 0) for (let i = 0; i < 3; i++) flame(this.x + Math.cos(this.facing) * 24, this.y - 8 + Math.sin(this.facing) * 24, this.facing + rand(-0.3, 0.3), 220, 0.8);
    }
}
function makeCoreWalk() {
    const w = 26, h = 74, g = [];
    for (let y = 0; y < h; y++) g.push(new Array(w).fill('#'));
    let prev = 13;
    for (let y = 1; y < 62; y++) {
        const c = Math.round(13 + Math.sin(y * 0.16) * 7);
        const a = Math.min(prev, c) - 2, b = Math.max(prev, c) + 2;
        for (let x = a; x <= b; x++) g[y][x] = (y % 9 === 4) ? 'L' : '.';
        // carvings on the walls (and an ancient carver, every so often)
        if (y % 7 === 2) { g[y][a - 1] = 'C'; if (y % 14 === 2) g[y][a] = 'k'; }
        if (y % 7 === 5) { g[y][b + 1] = 'C'; }
        prev = c;
    }
    g[2][13] = 'P';
    // the bottom of the world: a huge empty dark core
    for (let y = 62; y < h - 1; y++) for (let x = 1; x < w - 1; x++) g[y][x] = '.';
    for (let y = 66; y < h - 1; y++) for (let x = 6; x < w - 6; x++) if (Math.hypot(x + 0.5 - 13, y - 70) < 6.5) g[y][x] = 'O';
    for (let x = 8; x < 18; x++) g[64][x] = 'E';
    return g.map((r) => r.join(''));
}
const CORE_THEME = {
    tileChars: '#.LCEO',
    solid: '#CO',
    floor: '.',
    groundChars: '.LE',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#' || t === 'C') {
            ctx.fillStyle = ['#241c18', '#211a16', '#28201b'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
            if (t === 'C') { ctx.fillStyle = '#3a2e26'; ctx.fillRect(px + 2, py + 2, TILE - 4, TILE - 4); drawCarving(ctx, px + 4, py + 4, TILE - 8, v % 2 ? 0 : 3, 'rgba(255,190,120,0.8)'); }
            return;
        }
        if (t === 'O') { ctx.fillStyle = '#05040a'; ctx.fillRect(px, py, TILE, TILE); return; }
        ctx.fillStyle = ['#3a3028', '#362c25', '#3e332b'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        if (t === 'L') { ctx.fillStyle = '#2a221c'; ctx.fillRect(px, py + TILE - 14, TILE, 14); ctx.fillStyle = '#4a3e34'; ctx.fillRect(px, py + TILE - 16, TILE, 3); }
        if (t === 'E') { ctx.fillStyle = 'rgba(255,200,120,0.08)'; ctx.fillRect(px, py, TILE, TILE); }
    },
};
const CORE_AREA = {
    node: 'home', map: 'surface', look: 'dark', noEmbers: true,
    get music() { return 'farewell'; },      // the saddest song in the game, for Sparky's whole walk down
    get noHud() { return true; },
    setup(game) {
        const L = game.level = new Level(makeCoreWalk(), CORE_THEME);
        game.carvers = [];
        for (const m of L.monsterSpawns) if (m.kind === 'k') { const n = new NPC(m.x, m.y, pick(['elder', 'ancientKid'])); n.facing = Math.PI; game.npcs.push(n); game.carvers.push(n); }
        game.farewell = false;
        game.coreEdge = { x: 13 * TILE, y: 64.5 * TILE }; game.coreLit = false; game.litT = 0; game.cutPic = null; game.seenCarve = new Set();
        game.campCheckpoint = L.playerStart;
    },
    onEnter(game) {
        game.allies = []; game.dog.away = true;
        const st = game.level.playerStart;
        game.player = new DogPlayer(st.x, st.y);
        game.showBanner('THE WAY DOWN', 'You are ' + SETTINGS.dogName + ' now. The others follow behind.', 4);
    },
    retry(game) { game.enterArea('corewalk'); return true; },
    update(game, dt) {
        const p = game.player, pr = game.progress;
        if (game.coreLit) game.litT += dt;
        if (game.cinematic) return;
        // Sparky sees the carvings... of himself
        for (const n of game.carvers) if (dist(n, p) < 130 && !game.seenCarve.has(n)) {
            game.seenCarve.add(n);
            FloatText.add(n.x, n.y - 50, pick(['...Fire Dog...', '*scratch scratch*', '*points at you, then at the wall*']), '#ffd27a', 14);
            FloatText.add(p.x, p.y - 40, pick(['*tilts head*', '...woof?', '*sniffs the picture*']), '#ffb347', 13);
        }
        if (!game.coreLit && dist(p, game.coreEdge) < 140 && !pr.seen.coreEdge) {
            pr.seen.coreEdge = true; game.cinematic = true; game.cutPic = drawCoreEdgeCut;
            Dialog.start(STORY.coreEdge, () => { game.cutPic = null; game.cinematic = false; });
            return;
        }
        if (!game.coreLit && pr.seen.coreEdge && dist(p, game.coreEdge) < 200) {
            game.prompt = { x: p.x, y: p.y - 50, text: 'F = light the core' };
            if (Input.hit('f')) {
                game.prompt = null; game.coreLit = true; game.cinematic = true; game.shake = 14; Sound.play('bigfire');
                game.cutPic = drawCoreLitCut;
                Dialog.start(STORY.coreLit, () => {
                    game.cutPic = drawGoodbyeCut; game.farewell = true;     // (the saddest song in the game)
                    Dialog.start(STORY.goodbye, () => { game.cutPic = null; pr.done.core = true; game.save(); game.enterArea('home'); });
                });
            }
        } else game.prompt = null;
    },
    drawAbove(ctx, game) {
        const p = game.player, t = game.time, tr = p.trail || [];
        // the calm living fire, trailing behind Sparky like a river of light
        ctx.globalCompositeOperation = 'lighter';
        for (let i = Math.max(0, tr.length - 60); i < tr.length - 6; i += 2) { const q = tr[i], k = (i - (tr.length - 60)) / 60; circle(ctx, q.x + Math.sin(t * 3 + i) * 6, q.y - 10 + Math.cos(t * 2 + i) * 5, 10 + k * 8, `rgba(255,${160 + Math.round(k * 60)},70,${0.12 + k * 0.2})`); }
        ctx.globalCompositeOperation = 'source-over';
        // the others, following behind. Quiet.
        const cast = ['hero', 'dana', 'lizard', 'jupiter', 'doc', 'president'];
        cast.forEach((w, i) => {
            const q = tr[tr.length - 1 - 60 - i * 8]; if (!q) return;
            if (w === 'lizard') { ctx.save(); ctx.translate(q.x, q.y); drawLizard(ctx, 0, 0, { facing: Math.PI / 2 }, t); ctx.restore(); }
            else drawPerson(ctx, q.x, q.y, w === 'hero' ? game.progress.look : SPEAKERS[w].look, { facing: Math.PI / 2, moving: p.moving, walkT: t });
        });
    },
    drawOverlay(ctx, game) {
        if (typeof document !== 'undefined') {
            const c = this.dark || (this.dark = document.createElement('canvas'));
            if (c.width !== VIEW_W || c.height !== VIEW_H) { c.width = VIEW_W; c.height = VIEW_H; }
            const d = c.getContext('2d');
            d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, VIEW_W, VIEW_H);
            d.fillStyle = `rgba(4,3,8,${game.coreLit ? Math.max(0, 0.9 - game.litT * 0.4) : 0.9})`; d.fillRect(0, 0, VIEW_W, VIEW_H);
            const sx = (x) => x - game.cam.x, sy = (y) => y - game.cam.y, p = game.player, tr = p.trail || [];
            const holes = [[sx(p.x), sy(p.y) - 10, 210]];
            for (let i = Math.max(0, tr.length - 60); i < tr.length; i += 6) holes.push([sx(tr[i].x), sy(tr[i].y), 110]);
            d.globalCompositeOperation = 'destination-out';
            for (const [x, y, r] of holes) { const g = d.createRadialGradient(x, y, r * 0.3, x, y, r); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); d.fillStyle = g; d.beginPath(); d.arc(x, y, r, 0, 7); d.fill(); }
            ctx.drawImage(c, 0, 0);
        }
        if (game.cutPic && Dialog.active) game.cutPic(ctx, game.time);
    },
    goal(game) { return game.progress.seen.coreEdge ? 'Light the core (F)' : 'Down. All the way down.'; },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// HOME: up in the sunshine! (Granny, your street, your porch...)
const HOME_1 = [
    '##############################################',
    '#tggggggtgggggggggggggggggggtgggggggtgggggggg#',
    '#ggHHHHgggHHHHggtgggUUUUUUgggggHHHHgggHHHHggt#',
    '#ggHHHHgggHHHHggggggUUUUUUgggggHHHHgggHHHHggg#',
    '#ggHHHHgggHHHHgggtggUUUUUUgggtgHHHHgggHHHHggg#',
    '#gxggggggxgggggggggxgppppgggggxg9ggggxggggggg#',
    '#ggggggggggggggggggggg=gggggggggggggggggggggg#',
    '#============================================#',
    '#gggglgggggglgg1ggbggg=BBBbg2gggglggggggXgglg#',
    '#ggKKKKKKggMMMMMMgqqqqqqqqqggYYYYYYgggTTTTggg#',
    '#tgKKKKKKggMMMMMMgq8qqqqqwqggYYYYYYgggTTTTggt#',
    '#ggKKKKKKgtMMMMMMgqqqqqqqqqggYYYYYYgtgTTTTggg#',
    '#gggg5gglgggggVggggNgg=ggglggggAggggg3gZggxgg#',
    '#============================================#',
    '#ggSSSSSSSggRRRRRRgggg=ggvvvvggHHHHgggHHHHggg#',
    '#tgSSSSSSSggRRRRRRggtg=gCvvvvggHHHHgggHHHHggt#',
    '#ggSSSSSSStgRRRRRRgggg=gffffffgHHHHgggHHHHggg#',
    '#glgggJggggggg6gg7gglg=ggggglgxgggg4gggglgxgg#',
    '#============================================#',
    '#ggHHHHgggHHHHggglgggg=gggglgggHHHHgggggggggg#',
    '#ggHHHHgggHHHHgggggggg=gggoggggHHHHgccccccccg#',
    '#ggHHHHgggHHHHgggogggg=ggggggggHHHHgccrcccccg#',
    '#txggggggxgggQggggGtgg=gggggggxgggggccccccccg#',
    '#gggggggtggggggggggggg=ggtgggggEggIgccccccrcg#',
    '#Wggggggggggggogggggng=gggggogggggggccccccccg#',
    '#gggggggggggggggggggggPggggggggggggggggggggWg#',
    '#gtggggggggggggggggggggggggggggggtggggggggggt#',
    '##############################################',
];
// the town's shops (each one is a block of letters on the map)
const HOME_SHOPS = {
    K: { sign: 'BAKERY', wall: '#f7e3c0', roof: '#d9822b', awning: '#ff8fa3' },
    M: { sign: 'GENERAL STORE', wall: '#d4e8f2', roof: '#2f80ed', awning: '#6fdc5a' },
    Y: { sign: 'TOWN NEWS', wall: '#ececec', roof: '#3a3a44', awning: '#3a3a44' },
    S: { sign: 'SCHOOL', wall: '#e8c9a0', roof: '#8a3a2a', bell: true },
    R: { sign: 'FIRE STATION', wall: '#c0392b', roof: '#7a1f1a', garage: true },
    T: { sign: 'GADGETS', wall: '#2a2f45', roof: '#1b1f30', tech: true },
};
// roof tech: a satellite dish, solar panels, or a tall antenna with a blinking light
function drawRoofTech(ctx, X, Y, W, Hh, v, time) {
    const kind = ((v >> 2) % 3 + 3) % 3;
    if (kind === 0) {
        const dx = X + W * 0.28, dy = Y + Hh * 0.2;
        ctx.fillStyle = '#8a8a94'; ctx.fillRect(dx - 1, dy, 3, 12);
        ctx.fillStyle = '#e6e6ea'; ctx.beginPath(); ctx.ellipse(dx, dy, 11, 7, -0.5, 0, 7); ctx.fill();
        ctx.strokeStyle = '#8a8a94'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx + 8, dy - 8); ctx.stroke(); circle(ctx, dx + 8, dy - 8, 2, '#ff3b3b');
    } else if (kind === 1) {
        for (let k = 0; k < 3; k++) { const px = X + W * 0.62 + k * 13, py = Y + Hh * 0.2 + k * 5; ctx.fillStyle = '#1f3a6a'; ctx.fillRect(px, py, 12, 9); ctx.strokeStyle = '#9be7ff'; ctx.lineWidth = 1; ctx.strokeRect(px, py, 12, 9); ctx.beginPath(); ctx.moveTo(px + 6, py); ctx.lineTo(px + 6, py + 9); ctx.stroke(); }
        if (Math.sin(time * 1.5 + v) > 0.9) { ctx.globalAlpha = 0.6; circle(ctx, X + W * 0.62 + 6, Y + Hh * 0.2 + 2, 3, '#ffffff'); ctx.globalAlpha = 1; }   // a sun glint
    } else {
        const ax = X + W * 0.3, ay = Y + Hh * 0.08;
        ctx.strokeStyle = '#5a5a64'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ax, ay + 26); ctx.lineTo(ax, ay - 14); ctx.moveTo(ax - 8, ay - 4); ctx.lineTo(ax + 8, ay - 4); ctx.moveTo(ax - 5, ay - 10); ctx.lineTo(ax + 5, ay - 10); ctx.stroke();
        circle(ctx, ax, ay - 16, 2.5, Math.sin(time * 4 + v) > 0 ? '#ff3b3b' : '#6a2a2a');
    }
}
// the OTHER window: a TV with cartoons, a game console, or a little robot waving hello
function drawWindowTech(ctx, x, y, v, time) {
    const kind = ((v >> 3) % 3 + 3) % 3;
    ctx.fillStyle = '#8a5a2a'; ctx.fillRect(x - 13, y, 26, 3);
    if (kind === 0) {
        rrect(ctx, x - 11, y - 17, 22, 15, 2, '#2a2a30');
        const c = ['#ff6f91', '#7fe3ff', '#ffe066', '#b6ff9e'][Math.floor(time * 1.5 + v) % 4];
        ctx.fillStyle = c; ctx.fillRect(x - 9, y - 15, 18, 11);
        circle(ctx, x - 3 + Math.sin(time * 3) * 3, y - 9, 2.5, '#ffffff');        // a cartoon bouncing around
        ctx.globalAlpha = 0.25; circle(ctx, x, y - 10, 13, c); ctx.globalAlpha = 1;
    } else if (kind === 1) {
        rrect(ctx, x - 10, y - 6, 20, 6, 2, '#3a3a44'); circle(ctx, x - 5, y - 3, 1.5, '#7fe3ff'); circle(ctx, x + 5, y - 3, 1.5, Math.sin(time * 5) > 0 ? '#6fdc5a' : '#2a5a2a');
        rrect(ctx, x - 9, y - 18, 18, 10, 3, '#5a5a64'); circle(ctx, x - 4, y - 13, 2, '#ff3b3b'); circle(ctx, x + 4, y - 13, 2, '#2f80ed');   // a game controller
    } else {
        const bob = Math.sin(time * 4 + v) * 1;
        rrect(ctx, x - 6, y - 10 + bob, 12, 10, 3, '#c8d0dc'); rrect(ctx, x - 5, y - 19 + bob, 10, 8, 3, '#e6ecf4');
        circle(ctx, x - 2, y - 15 + bob, 1.3, '#2f80ed'); circle(ctx, x + 2, y - 15 + bob, 1.3, '#2f80ed');
        ctx.strokeStyle = '#8a8a94'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, y - 19 + bob); ctx.lineTo(x, y - 23 + bob); ctx.stroke(); circle(ctx, x, y - 24 + bob, 1.5, '#ff3b3b');
        const wave = Math.sin(time * 8) * 0.6; ctx.beginPath(); ctx.moveTo(x + 6, y - 8 + bob); ctx.lineTo(x + 6 + Math.cos(-1 + wave) * 7, y - 8 + bob + Math.sin(-1 + wave) * 7); ctx.stroke();   // waving!
    }
}
// little delivery robots rolling up and down the streets (they say "beep" a lot)
function drawStreetBot(ctx, b, time) {
    const bob = Math.abs(Math.sin(time * 10 + b.ph)) * 1.5;
    ellipse(ctx, b.x, b.y + 10, 13, 4, 'rgba(0,0,0,0.3)');
    rrect(ctx, b.x - 12, b.y - 14 - bob, 24, 20, 5, '#f2f4f8'); ctx.fillStyle = b.color; ctx.fillRect(b.x - 12, b.y - 2 - bob, 24, 4);
    rrect(ctx, b.x - 8, b.y - 11 - bob, 16, 7, 3, '#2a2a30'); circle(ctx, b.x - 3 + b.dir * 2, b.y - 7.5 - bob, 1.6, '#7fe3ff'); circle(ctx, b.x + 3 + b.dir * 2, b.y - 7.5 - bob, 1.6, '#7fe3ff');
    for (const wx of [-8, 0, 8]) circle(ctx, b.x + wx, b.y + 7, 3, '#3a3a44');
    ctx.strokeStyle = '#8a8a94'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(b.x + 8, b.y - 14 - bob); ctx.lineTo(b.x + 8, b.y - 26 - bob); ctx.stroke();
    ctx.fillStyle = '#ff9a3c'; ctx.beginPath(); ctx.moveTo(b.x + 8, b.y - 26 - bob); ctx.lineTo(b.x + 16, b.y - 23 - bob); ctx.lineTo(b.x + 8, b.y - 20 - bob); ctx.fill();   // a little flag
}
// a drone, buzzing around overhead with a tiny package
function drawDrone(ctx, x, y, time) {
    ellipse(ctx, x, y + 70, 12, 4, 'rgba(0,0,0,0.15)');
    ctx.fillStyle = '#c8a070'; ctx.fillRect(x - 5, y + 6, 10, 8); ctx.strokeStyle = '#8a6a44'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y + 6); ctx.lineTo(x, y + 14); ctx.stroke();
    ctx.strokeStyle = '#5a5a64'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 16, y - 4); ctx.lineTo(x + 16, y + 4); ctx.moveTo(x - 16, y + 4); ctx.lineTo(x + 16, y - 4); ctx.stroke();
    rrect(ctx, x - 7, y - 4, 14, 9, 3, '#3a3a44'); circle(ctx, x, y, 2, Math.sin(time * 6) > 0 ? '#6fdc5a' : '#2a5a2a');
    for (const [px, py] of [[-16, -4], [16, -4], [-16, 4], [16, 4]]) { ctx.globalAlpha = 0.5; ellipse(ctx, x + px, y + py - 2, 7 * Math.abs(Math.sin(time * 40 + px)), 2, '#e6e6ea'); ctx.globalAlpha = 1; }
}
// a glowing tech street lamp
function drawTechLamp(ctx, px, py, time, v) {
    const glow = 0.5 + Math.sin(time * 2 + v) * 0.15;
    ellipse(ctx, px + 24, py + 42, 8, 3, 'rgba(0,0,0,0.3)');
    ctx.fillStyle = '#5a5a64'; ctx.fillRect(px + 22, py - 18, 4, 60);
    rrect(ctx, px + 15, py - 26, 18, 10, 4, '#3a3a44');
    ctx.globalAlpha = glow; circle(ctx, px + 24, py - 20, 14, '#7fe3ff'); ctx.globalAlpha = 1;
    ctx.fillStyle = '#bff4ff'; ctx.fillRect(px + 17, py - 18, 14, 3);
    ctx.fillStyle = '#7fe3ff'; ctx.fillRect(px + 21, py + 6, 6, 2); ctx.fillRect(px + 21, py + 14, 6, 2);
}
// a wind turbine, spinning away
function drawTurbine(ctx, px, py, time) {
    const cx = px + 24, cy = py - 70;
    ctx.fillStyle = '#e6e6ea'; ctx.beginPath(); ctx.moveTo(cx - 3, cy); ctx.lineTo(cx + 3, cy); ctx.lineTo(cx + 6, py + 40); ctx.lineTo(cx - 6, py + 40); ctx.fill();
    for (let k = 0; k < 3; k++) { const a = time * 2 + k * 2.094; ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.fillStyle = '#f4f4f8'; ctx.beginPath(); ctx.ellipse(0, -22, 4, 22, 0, 0, 7); ctx.fill(); ctx.restore(); }
    circle(ctx, cx, cy, 5, '#c8c8d0');
}
// the big screen in the plaza
function drawBigScreen(ctx, X, Y, W, time) {
    const pr = game.progress;
    ctx.fillStyle = '#3a3a44'; ctx.fillRect(X + 18, Y + 6, 6, 40); ctx.fillRect(X + W - 24, Y + 6, 6, 40);
    rrect(ctx, X + 2, Y - 46, W - 4, 56, 5, '#2a2a30');
    ctx.save(); ctx.beginPath(); ctx.rect(X + 7, Y - 41, W - 14, 46); ctx.clip();
    ctx.fillStyle = '#10243a'; ctx.fillRect(X + 7, Y - 41, W - 14, 46);
    for (let k = 0; k < 6; k++) { ctx.globalAlpha = 0.15; ctx.fillStyle = '#7fe3ff'; ctx.fillRect(X + 7, Y - 41 + k * 8, W - 14, 1); ctx.globalAlpha = 1; }
    const msg = pr.done.ending ? 'FIRE DOG HOME!   *   TOWN PARTY TONIGHT   *   HE TOOK THE LONG WAY   *   ' : 'THE DOG WAS A HERO   *   WELCOME BACK UP, EVERYBODY   *   SKY: BLUE   *   FIRES: OUT   *   ';
    ctx.font = 'bold 16px sans-serif'; const mw = ctx.measureText(msg).width, off = (time * 50) % mw;
    ctx.fillStyle = '#ffe066'; ctx.textAlign = 'left'; ctx.fillText(msg + msg, X + 7 - off, Y - 6);
    circle(ctx, X + W / 2 - 14, Y - 26, 7, '#e08a3a'); circle(ctx, X + W / 2 - 6, Y - 30, 4.5, '#e08a3a'); circle(ctx, X + W / 2 - 22, Y - 31 + Math.sin(time * 8), 3, '#ff6a00');   // a little fire dog
    if (pr.done.ending) { ctx.fillStyle = '#c8c8c8'; ctx.fillRect(X + W / 2 - 4, Y - 29, 5, 2); }
    ctx.restore();
}
// a little computer on a desk, seen through the window (every house has one; the screens show different things)
function drawHomeComputer(ctx, x, y, v, time) {
    ctx.fillStyle = '#8a5a2a'; ctx.fillRect(x - 13, y, 26, 3);                         // desk
    ctx.fillStyle = '#5a5a64'; ctx.fillRect(x - 2, y - 4, 4, 4);                        // stand
    rrect(ctx, x - 10, y - 18, 20, 15, 2, '#3a3a44');                                   // monitor
    const kind = ((v % 4) + 4) % 4, blink = Math.sin(time * 3 + v) > -0.8;
    const scr = ['#7fe3ff', '#ffe9a8', '#b6ff9e', '#ffc2e0'][kind];
    ctx.fillStyle = scr; ctx.fillRect(x - 8, y - 16, 16, 11);
    ctx.globalAlpha = 0.25 + Math.sin(time * 2 + v) * 0.08; circle(ctx, x, y - 10, 12, scr); ctx.globalAlpha = 1;   // glow
    if (kind === 0) { ctx.fillStyle = '#2a2a30'; if (blink) { ctx.fillRect(x - 4, y - 14, 2, 3); ctx.fillRect(x + 2, y - 14, 2, 3); } else { ctx.fillRect(x - 4, y - 13, 2, 1); ctx.fillRect(x + 2, y - 13, 2, 1); } ctx.beginPath(); ctx.arc(x, y - 11, 3, 0.2, Math.PI - 0.2); ctx.strokeStyle = '#2a2a30'; ctx.lineWidth = 1; ctx.stroke(); }   // a smiley face
    else if (kind === 1) { circle(ctx, x - 1, y - 10, 3.5, '#e08a3a'); circle(ctx, x + 3, y - 12, 2.2, '#e08a3a'); circle(ctx, x - 5 , y - 13 + Math.sin(time * 8) * 0.8, 1.6, '#ff6a00'); }   // the fire dog!
    else if (kind === 2) { ctx.fillStyle = '#2a6a3a'; const n = Math.floor(time * 2 + v) % 4; for (let k = 0; k < 3; k++) ctx.fillRect(x - 6, y - 14 + k * 3, k === 2 ? n * 3 : 11 - k * 3, 1.5); }   // somebody typing
    else { ctx.fillStyle = '#ff6f91'; ctx.beginPath(); ctx.arc(x - 2, y - 12, 2, 0, 7); ctx.arc(x + 2, y - 12, 2, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 4, y - 11.5); ctx.lineTo(x, y - 7.5); ctx.lineTo(x + 4, y - 11.5); ctx.fill(); }   // a heart
}
function drawHomeBuilding(ctx, t, X, Y, W, Hh, v, time) {
    if (t === 'H' || t === 'U') {
        const mine = t === 'U';
        const wall = mine ? '#e8c98a' : pick2(v, ['#c9d4e8', '#f2d0d0', '#d4e8c9', '#f2e6b0', '#e0d0f2']);
        const roof = mine ? '#c0392b' : pick2(v >> 3, ['#c0564a', '#5a6aa0', '#3a8a6a', '#d9822b', '#9a5ab0']);
        const trim = pick2(v >> 4, ['#ffffff', '#fff3d6', '#ffe0ec']);
        // chimney (with a little curl of smoke: somebody's cooking!)
        if (mine || v % 2 === 0) {
            ctx.fillStyle = '#8a5a4a'; ctx.fillRect(X + W - 46, Y + 8, 16, 34); ctx.fillStyle = '#6a4a3a'; ctx.fillRect(X + W - 48, Y + 6, 20, 6);
            for (let k = 0; k < 3; k++) { const ph = (time * 0.5 + k / 3) % 1; ctx.globalAlpha = 0.45 * (1 - ph); circle(ctx, X + W - 38 + Math.sin(ph * 6 + k) * 6, Y + 2 - ph * 40, 5 + ph * 7, '#ffffff'); ctx.globalAlpha = 1; }
        }
        rrect(ctx, X + 4, Y + Hh * 0.35, W - 8, Hh * 0.65, 6, wall);
        ctx.fillStyle = roof;
        ctx.beginPath(); ctx.moveTo(X - 6, Y + Hh * 0.42); ctx.quadraticCurveTo(X + W / 2, Y - 14, X + W + 6, Y + Hh * 0.42); ctx.closePath(); ctx.fill();   // a round, puffy roof
        ctx.strokeStyle = shadeColor(roof, -25); ctx.lineWidth = 2;
        for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(X + 6, Y + Hh * 0.42 - k * 11); ctx.lineTo(X + W - 6, Y + Hh * 0.42 - k * 11); ctx.stroke(); }    // shingles
        circle(ctx, X + W / 2, Y + Hh * 0.2, 9, trim); circle(ctx, X + W / 2, Y + Hh * 0.2, 6.5, '#9be7ff');   // round attic window
        // door: rounded top, a heart, a knob, and a welcome mat
        ctx.fillStyle = mine ? '#c0392b' : pick2(v >> 2, ['#6a4a2a', '#2f80ed', '#c0392b', '#3a8a6a']);
        ctx.beginPath(); ctx.moveTo(X + W / 2 - 14, Y + Hh - 4); ctx.lineTo(X + W / 2 - 14, Y + Hh - 32); ctx.arc(X + W / 2, Y + Hh - 32, 14, Math.PI, 0); ctx.lineTo(X + W / 2 + 14, Y + Hh - 4); ctx.fill();
        circle(ctx, X + W / 2 + 8, Y + Hh - 20, 2.5, '#ffe066');
        ctx.fillStyle = '#ff6f91'; ctx.beginPath(); ctx.arc(X + W / 2 - 3, Y + Hh - 34, 3, 0, 7); ctx.arc(X + W / 2 + 3, Y + Hh - 34, 3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(X + W / 2 - 6, Y + Hh - 33); ctx.lineTo(X + W / 2, Y + Hh - 26); ctx.lineTo(X + W / 2 + 6, Y + Hh - 33); ctx.fill();
        rrect(ctx, X + W / 2 - 16, Y + Hh - 4, 32, 6, 2, '#c9a24a');
        // windows: curtains, shutters, and a flower box
        for (const wx of [X + 18, X + W - 50]) {
            const wy = Y + Hh * 0.52;
            ctx.fillStyle = shadeColor(roof, -10); ctx.fillRect(wx - 6, wy, 5, 26); ctx.fillRect(wx + 33, wy, 5, 26);
            rrect(ctx, wx, wy, 32, 26, 4, '#9be7ff');
            if (wx === X + 18) drawHomeComputer(ctx, wx + 16, wy + 20, v, time);      // a computer inside!
            else drawWindowTech(ctx, wx + 16, wy + 20, v, time);                       // ...and more tech in the other window
            ctx.fillStyle = pick2(v >> 5, ['#ff8fa3', '#ffe066', '#ffffff', '#b6ff9e']);
            ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + 10, wy); ctx.quadraticCurveTo(wx + 4, wy + 12, wx, wy + 24); ctx.fill();
            ctx.beginPath(); ctx.moveTo(wx + 32, wy); ctx.lineTo(wx + 22, wy); ctx.quadraticCurveTo(wx + 28, wy + 12, wx + 32, wy + 24); ctx.fill();
            ctx.fillStyle = '#a0522d'; ctx.fillRect(wx - 3, wy + 24, 38, 7);
            for (let k = 0; k < 5; k++) circle(ctx, wx + 1 + k * 7.5, wy + 22, 3.5, pick2(k + v, ['#ff6f91', '#ffe066', '#ffffff', '#9b6bff']));
        }
        drawRoofTech(ctx, X, Y, W, Hh, mine ? 5 : v, time);
        if (mine) outlinedText(ctx, 'HOME', X + W / 2, Y + Hh * 0.47, 16, '#ffffff');
        // a cat, sunning itself on the roof (only on some houses)
        if (!mine && v % 5 === 1) {
            const cx = X + W * 0.3, cy = Y + Hh * 0.12, c = pick2(v >> 1, ['#ff9a3c', '#3a3a44', '#e6e6e6']);
            ellipse(ctx, cx, cy, 10, 6, c); circle(ctx, cx + 9, cy - 5, 5.5, c);
            ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(cx + 5, cy - 9); ctx.lineTo(cx + 7, cy - 14); ctx.lineTo(cx + 9, cy - 9); ctx.moveTo(cx + 10, cy - 9); ctx.lineTo(cx + 13, cy - 14); ctx.lineTo(cx + 14, cy - 8); ctx.fill();
            ctx.strokeStyle = c; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(cx - 9, cy); ctx.quadraticCurveTo(cx - 18, cy - 4 + Math.sin(time * 2) * 4, cx - 16, cy - 12); ctx.stroke();
        }
        return;
    }
    const S = HOME_SHOPS[t];
    if (S.tech) {           // the GADGET SHOP: neon, screens, and a robot arm in the window
        rrect(ctx, X + 4, Y + Hh * 0.3, W - 8, Hh * 0.7, 4, S.wall);
        ctx.fillStyle = S.roof; ctx.fillRect(X - 2, Y + Hh * 0.22, W + 4, Hh * 0.1);
        const neon = Math.sin(time * 6) > -0.7 ? '#7fe3ff' : '#2a6a7a';
        ctx.strokeStyle = neon; ctx.lineWidth = 3; ctx.strokeRect(X + 8, Y + Hh * 0.33, W - 16, Hh * 0.64);
        outlinedText(ctx, S.sign, X + W / 2, Y + Hh * 0.33 + 22, 18, neon);
        for (const [k, wx] of [[0, X + 16], [1, X + W - 60]]) {
            rrect(ctx, wx, Y + Hh * 0.62, 44, 32, 3, '#10243a');
            if (k === 0) { const c = ['#ff6f91', '#b6ff9e', '#ffe066'][Math.floor(time * 2) % 3]; for (let j = 0; j < 3; j++) { ctx.fillStyle = j === Math.floor(time * 3) % 3 ? c : '#3a4a6a'; ctx.fillRect(wx + 4 + j * 13, Y + Hh * 0.62 + 6, 10, 8); } ctx.fillStyle = '#7fe3ff'; ctx.fillRect(wx + 4, Y + Hh * 0.62 + 20, 36 * ((time * 0.4) % 1), 4); }
            else { const a = Math.sin(time * 2) * 0.6; ctx.strokeStyle = '#ffb347'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(wx + 10, Y + Hh * 0.62 + 30); ctx.lineTo(wx + 20, Y + Hh * 0.62 + 16); ctx.lineTo(wx + 20 + Math.cos(a - 0.5) * 14, Y + Hh * 0.62 + 16 + Math.sin(a - 0.5) * 14); ctx.stroke(); circle(ctx, wx + 20, Y + Hh * 0.62 + 16, 3, '#ffe066'); }
        }
        rrect(ctx, X + W / 2 - 14, Y + Hh - 44, 28, 40, 4, '#7fe3ff'); ctx.fillStyle = '#2a2f45'; ctx.fillRect(X + W / 2 - 1, Y + Hh - 44, 2, 40);   // sliding glass doors
        for (let k = 0; k < 3; k++) { const dx = X + 14 + k * 22; ctx.fillStyle = '#1f3a6a'; ctx.fillRect(dx, Y + 4 + k * 3, 18, 12); }      // solar panels
        return;
    }
    rrect(ctx, X + 4, Y + Hh * 0.3, W - 8, Hh * 0.7, 4, S.wall);
    ctx.fillStyle = S.roof; ctx.fillRect(X - 2, Y + Hh * 0.22, W + 4, Hh * 0.12);
    ctx.beginPath(); ctx.moveTo(X + 8, Y + Hh * 0.23); ctx.lineTo(X + W / 2, Y + 4); ctx.lineTo(X + W - 8, Y + Hh * 0.23); ctx.closePath(); ctx.fill();
    if (S.bell) { rrect(ctx, X + W / 2 - 14, Y - 26, 28, 32, 3, S.wall); ctx.fillStyle = S.roof; ctx.beginPath(); ctx.moveTo(X + W / 2 - 18, Y - 24); ctx.lineTo(X + W / 2, Y - 42); ctx.lineTo(X + W / 2 + 18, Y - 24); ctx.fill(); circle(ctx, X + W / 2, Y - 10, 7, '#e0b040'); }
    rrect(ctx, X + W / 2 - W * 0.3, Y + Hh * 0.36, W * 0.6, 22, 4, '#ffffff');
    outlinedText(ctx, S.sign, X + W / 2, Y + Hh * 0.36 + 16, 14, '#3a2a1a');
    if (S.garage) {
        rrect(ctx, X + 24, Y + Hh - 60, W - 48, 56, 4, '#e8e8e8');
        ctx.fillStyle = '#c8c8c8'; for (let k = 1; k < 5; k++) ctx.fillRect(X + 24, Y + Hh - 60 + k * 11, W - 48, 2);
        return;
    }
    if (S.awning) { const n = Math.floor((W - 16) / 16); for (let k = 0; k < n; k++) { ctx.fillStyle = k % 2 ? '#ffffff' : S.awning; ctx.fillRect(X + 8 + k * 16, Y + Hh * 0.55, 16, 14); } }
    rrect(ctx, X + W / 2 - 14, Y + Hh - 44, 28, 40, 4, '#6a4a2a');
    for (const wx of [X + 18, X + W - 58]) {
        rrect(ctx, wx, Y + Hh * 0.68, 40, 28, 3, '#9be7ff');
        if (t === 'K') for (let k = 0; k < 3; k++) ellipse(ctx, wx + 8 + k * 12, Y + Hh * 0.68 + 20, 6, 4, '#c9822b');   // bread in the window
        if (t === 'M') for (let k = 0; k < 3; k++) circle(ctx, wx + 8 + k * 12, Y + Hh * 0.68 + 20, 4, pick2(k, ['#ff4d4d', '#ffb347', '#6fdc5a']));
        if (t === 'Y') { ctx.fillStyle = '#ffffff'; ctx.fillRect(wx + 6, Y + Hh * 0.68 + 6, 26, 18); ctx.fillStyle = '#3a3a44'; ctx.fillRect(wx + 9, Y + Hh * 0.68 + 9, 20, 3); ctx.fillRect(wx + 9, Y + Hh * 0.68 + 15, 14, 2); }
    }
}
const HOME_THEME = {
    tileChars: '#g=HUpoKMYSRqwbNtfvcrxTBlW',
    solid: '#HUKMYSRwbNtfrxTBlW',
    floor: 'g',
    groundChars: 'g=poqcv',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#') { ctx.fillStyle = '#5a8a3a'; ctx.fillRect(px, py, TILE, TILE); ctx.fillStyle = '#3a6a2a'; ctx.beginPath(); ctx.arc(px + 24, py + 22, 22, 0, 7); ctx.fill(); return; }   // bushes all around
        ctx.fillStyle = ['#7fc45a', '#79bd55', '#84ca5e'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        if (t === 'g' && v % 9 === 0) { circle(ctx, px + 14, py + 18, 3, pick2(v, ['#ffffff', '#ffe066', '#ff8fa3'])); }
        if (t === '=') { ctx.fillStyle = '#c9b89a'; ctx.fillRect(px, py, TILE, TILE); if (v % 4 === 0) { ctx.fillStyle = '#b8a888'; ctx.fillRect(px + 8, py + 10, 10, 6); } }
        if (t === 'p') { ctx.fillStyle = '#a07a52'; ctx.fillRect(px, py, TILE, TILE); ctx.fillStyle = '#8a6a44'; for (let i = 0; i < 4; i++) ctx.fillRect(px, py + i * 12, TILE, 2); }
        if (t === 'o') { circle(ctx, px + 24, py + 24, 18, '#5a5a64'); circle(ctx, px + 24, py + 24, 12, '#3a3a44'); ctx.strokeStyle = '#8a8a94'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(px + 24, py + 24, 18, 0, 7); ctx.stroke(); if (game.progress.done.ending) outlinedText(ctx, '↓ WIDE OPEN', px + 24, py - 6, 10, '#b6ff9e'); }   // an open hatch (after the ending: the way back down)
        if (t === 'q' || t === 'w') { ctx.fillStyle = '#d8d0c0'; ctx.fillRect(px, py, TILE, TILE); ctx.strokeStyle = '#c0b8a8'; ctx.lineWidth = 2; ctx.strokeRect(px + 1, py + 1, TILE / 2 - 2, TILE / 2 - 2); ctx.strokeRect(px + TILE / 2 + 1, py + TILE / 2 + 1, TILE / 2 - 2, TILE / 2 - 2); }
        if (t === 'w') {          // the town fountain (running again!)
            circle(ctx, px + 24, py + 26, 23, '#a8a090'); circle(ctx, px + 24, py + 26, 18, '#5ab4e6');
            circle(ctx, px + 24, py + 22, 6, '#a8a090');
            for (let k = 0; k < 6; k++) { const a = k * 1.05 + time, r = 8 + ((time * 14 + k * 3) % 9); circle(ctx, px + 24 + Math.cos(a) * r, py + 26 + Math.sin(a) * r * 0.7, 1.8, '#e6f8ff'); }
            circle(ctx, px + 24, py + 12 - Math.abs(Math.sin(time * 3)) * 4, 3, '#bfeaff');
        }
        if (t === 'b') { ctx.fillStyle = '#8a5a2a'; ctx.fillRect(px + 4, py + 18, 40, 8); ctx.fillRect(px + 4, py + 8, 40, 5); ctx.fillStyle = '#3a3a44'; ctx.fillRect(px + 8, py + 26, 4, 10); ctx.fillRect(px + 36, py + 26, 4, 10); }
        if (t === 'N') {          // the drawings board
            ctx.fillStyle = '#6a4a2a'; ctx.fillRect(px + 8, py + 28, 5, 18); ctx.fillRect(px + 35, py + 28, 5, 18);
            rrect(ctx, px + 2, py - 6, 44, 36, 3, '#a07a52');
            for (let k = 0; k < 6; k++) { const qx = px + 6 + (k % 3) * 13, qy = py - 2 + Math.floor(k / 3) * 15; ctx.fillStyle = '#ffffff'; ctx.fillRect(qx, qy, 11, 12); circle(ctx, qx + 5, qy + 7, 3, '#e08a3a'); circle(ctx, qx + 9, qy + 4, 1.6, '#ff6a00'); }
        }
        if (t === 'f') { ctx.fillStyle = '#f4f4f0'; ctx.fillRect(px, py + 18, TILE, 4); ctx.fillRect(px, py + 30, TILE, 4); for (let k = 0; k < 4; k++) { ctx.fillRect(px + 3 + k * 12, py + 10, 6, 28); ctx.beginPath(); ctx.moveTo(px + 3 + k * 12, py + 10); ctx.lineTo(px + 6 + k * 12, py + 5); ctx.lineTo(px + 9 + k * 12, py + 10); ctx.fill(); } }
        if (t === 'v') {          // a garden, coming back
            ctx.fillStyle = '#7a5a3a'; ctx.fillRect(px, py, TILE, TILE); ctx.fillStyle = '#6a4a2a'; for (let k = 0; k < 3; k++) ctx.fillRect(px, py + 8 + k * 15, TILE, 4);
            for (let k = 0; k < 3; k++) { const sx = px + 8 + k * 15, sy = py + 8 + ((k + v) % 3) * 15; ctx.fillStyle = '#4aa043'; ctx.fillRect(sx, sy - 6, 2, 6); ellipse(ctx, sx - 2, sy - 6, 3, 2, '#6fdc5a'); ellipse(ctx, sx + 4, sy - 7, 3, 2, '#6fdc5a'); }
        }
        if (t === 'c' || t === 'r') {   // burnt grass (little green bits poking back up)
            ctx.fillStyle = ['#4a4a3a', '#55503f', '#4f4a3c'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
            if (v % 3 === 0) { ctx.fillStyle = '#6fdc5a'; ctx.fillRect(px + 12, py + 26, 2, 6); ctx.fillRect(px + 16, py + 24, 2, 8); ctx.fillRect(px + 30, py + 14, 2, 6); }
            if (t === 'r') { rrect(ctx, px + 12, py + 18, 24, 22, 4, '#2a2420'); ellipse(ctx, px + 24, py + 18, 12, 5, '#4a3a2a'); ctx.fillStyle = '#6fdc5a'; ctx.fillRect(px + 30, py + 8, 2, 10); ellipse(ctx, px + 33, py + 8, 4, 2.5, '#6fdc5a'); }
        }
    },
    // buildings + trees go on AFTER all the ground, so the next patch of grass doesn't paint over them
    drawOver(ctx, L, t, tx, ty, px, py, time) {
        if (t === 'l') { drawTechLamp(ctx, px, py, time, tileHash(tx, ty)); return; }
        if (t === 'W') { drawTurbine(ctx, px, py, time + tx); return; }
        if ('HUKMYSRTB'.includes(t)) {
            if (L._drawnT !== time) { L._drawnT = time; L._drawn = new Set(); }
            let x0 = tx, y0 = ty; while (L.tile(x0 - 1, ty) === t) x0--; while (L.tile(x0, y0 - 1) === t) y0--;
            const key = x0 + ',' + y0; if (L._drawn.has(key)) return; L._drawn.add(key);
            let w = 0, h = 0; while (L.tile(x0 + w, y0) === t) w++; while (L.tile(x0, y0 + h) === t) h++;
            if (t === 'B') drawBigScreen(ctx, x0 * TILE, y0 * TILE, w * TILE, time); else drawHomeBuilding(ctx, t, x0 * TILE, y0 * TILE, w * TILE, h * TILE, tileHash(x0, y0), time);
            return;
        }
        const v = tileHash(tx, ty);
        if (t === 't') {          // a tree
            ctx.fillStyle = '#6a4a2a'; ctx.fillRect(px + 20, py + 22, 8, 22);
            circle(ctx, px + 24, py + 14, 22, '#3f8f3a'); circle(ctx, px + 14, py + 20, 14, '#4aa043'); circle(ctx, px + 34, py + 18, 15, '#4aa043'); circle(ctx, px + 22, py + 6, 12, '#58b04e');
            if (v % 4 === 0) for (let k = 0; k < 3; k++) circle(ctx, px + 12 + k * 11, py + 14 + (k % 2) * 8, 3, '#ff4d4d');    // apples!
        }
    },
};
function pick2(v, arr) { const n = arr.length; return arr[((v % n) + n) % n]; }
// the town's folks: [who, lines BEFORE the ending, lines AFTER (years later, old Sparky home)]
const HOME_FOLKS = {
    '1': ['hometown1', [['hometown1', 'I forgot how BIG the sky is. I keep falling over looking at it.']],
        [['hometown1', 'Still not used to the sky. Some mornings I just lie on the grass and look.'], ['hometown1', '*to the old dog* You too, huh?']]],
    '2': ['dustin', [['dustin', 'Well, look who it is! New route. Up top, in the SUNSHINE. Never thought I\'d see the day.'], ['dustin', 'A month of mail for this street. Yours is the fullest box on the block.'], ['dustin', 'Most of it\'s for your dog. *turns one letter over in his hands, then tucks it back in the bag* Addressed is addressed. That\'s the rule.'], ['dustin', 'Like the truck? Drove it up out of the tunnels myself. Wheels don\'t match. Steering pulls left.'], ['dustin', 'Horn only does one thing. *HONK-a-WOOGA* ...Yeah. That.']],
        [['dustin', 'Same route. Same truck. Steering pulls left AND right now.'], ['dustin', 'People keep offering to buy me a new one. Nope. She\'s got character.'], ['dustin', 'All those letters for your dog, way back? I held on to them. Felt right to wait.'], ['dustin', 'Check your box.']]],
    '3': ['capcit3', [['capcit3', 'I followed you guys all the way from the capital! On my hoverboard! ...Is that weird?'], ['capcit3', 'Where\'s the dog? I wanted to say hi to the dog.'], ['narrator', 'You don\'t say anything. After a second, the kid looks down at the hoverboard.'], ['capcit3', '...Oh.']],
        [['capcit3', 'I never went back to the capital. I like it here. Quiet. Grass.'], ['capcit3', 'And I finally got to say hi to the dog.']]],
    '4': ['hometown1', [['hometown1', 'Is it true? About the dog? The REAL story? I want to hear ALL of it.'], ['hometown1', '...Not today, though. You look tired.']],
        [['hometown1', 'I heard the whole story, years ago. Then I heard the NEW part this morning.'], ['hometown1', 'Thousands of years. And he still found the right door.']]],
    '5': ['baker', [['baker', 'First bread in a month. My oven\'s been cold since the fire.'], ['baker', 'I made a few little ones shaped like a dog. I don\'t know why. My hands just did it.'], ['baker', '*wraps one in paper and puts it in your hand* Go on.']],
        [['baker', 'Dog-shaped rolls. Best seller for years now. Kids won\'t buy anything else.'], ['baker', '*leans over the counter* And here\'s the real thing, begging. *slips {dog} one* Don\'t tell anybody.']]],
    '6': ['firechief', [['firechief', 'A whole month of fires. We couldn\'t put out a single one.'], ['firechief', 'Then this morning, they all just... went quiet. Every last one.'], ['firechief', 'People were saying the dog STARTED them. I believed it, too.'], ['firechief', '*looks at the empty truck* ...Funny. Saying it out loud, it sounds silly now.']],
        [['firechief', 'Not a single fire in years. We mostly get cats out of trees.'], ['firechief', '*eyes the flame on {dog}\'s tail* ...I\'ll still keep an eye on that one. Professional habit.']]],
    '7': ['chalkkid', [['chalkkid', 'I\'m drawing the fire dog. ...Does he look right?'], ['chalkkid', 'I only ever saw him on the posters. And the posters were wrong.'], ['chalkkid', 'So I\'m giving him a smile.']],
        [['chalkkid', 'I\'m way too big for chalk now. *keeps drawing anyway*'], ['chalkkid', 'I gave him gray whiskers this time. That\'s how he looks now. I checked.']]],
    '8': ['benchman', [['benchman', 'Forty years I sat on this bench. Missed it more than my own bed.'], ['benchman', 'Had a dog once. When she was gone, I thought I\'d never get over it.'], ['benchman', 'You don\'t, really. You just grow bigger around it. ...You\'ll see.']],
        [['benchman', 'Still here. Bench is too.'], ['benchman', '*scratches {dog} behind the ear* Look at you. Gray as me. Took you long enough.']]],
    '9': ['bowlneighbor', [['bowlneighbor', '*filling a water bowl on the porch*'], ['hero', '...Who\'s that for?'], ['bowlneighbor', 'Oh, nobody. Just... in case.'], ['bowlneighbor', 'Dogs find their way home. You\'d be surprised.']],
        [['bowlneighbor', '*refilling the same old water bowl*'], ['bowlneighbor', 'Told you. They find their way.']]],
    'A': ['reporter', [['reporter', 'Today\'s paper. Front page: "THE DOG WAS A HERO."'], ['reporter', 'We printed what we saw, all month. Somebody worked very hard to make sure we saw the wrong things.'], ['reporter', 'We\'re going to look a lot more carefully from now on.']],
        [['reporter', 'Tomorrow\'s front page: "FIRE DOG HOME."'], ['reporter', 'I\'ve been doing this a long time. I\'ve never been this happy to write a headline.']]],
    'C': ['gardener', [['gardener', 'Every single thing in here burned.'], ['gardener', '*points* But look. Little green ones, already.'], ['gardener', 'Seeds don\'t know anything about any of it. They just come up.']],
        [['gardener', 'Tomatoes, beans, pumpkins as big as your dog. ...Bigger than YOUR dog, actually.'], ['gardener', 'Took a while. Things do.']]],
    'E': ['kidA', [['kidA', 'I\'m the FIRE DOG! RAWR!'], ['kidB', 'Dogs don\'t say rawr.'], ['kidA', 'FIRE dogs do.']],
        [['kidA', 'Is that HIM? The real one?! From the stories?!'], ['kidB', 'He\'s so OLD. ...He\'s so COOL.']]],
    'I': ['kidB', [['kidB', 'We\'re playing fire dog. I\'m the bad guy. Nobody ever wants to be the bad guy.'], ['kidB', 'Hey, where\'s YOUR dog?'], ['kidA', '*elbows kidB*'], ['kidB', 'Ow! What? ...Oh.']],
        [['kidB', 'We\'re playing fire dog. My big sister says she always had to be the bad guy too. Nobody ever wants to be the bad guy.']]],
    'J': ['teacher', [['teacher', 'School starts again on Monday. Sixty desks, all covered in ash.'], ['teacher', 'I already know what the kids are going to want to talk about.'], ['teacher', 'For once, I think I\'ll just let them.']],
        [['teacher', 'I still tell the story every year. Same week. The kids love it.'], ['teacher', 'They never believe the part about the posters. "Why would anybody believe THAT?"'], ['teacher', 'I tell them that\'s a very good question.']]],
    'Z': ['techie', [['techie', 'Everybody came up out of the tunnels with dead batteries. I\'ve charged four hundred phones today.'], ['techie', 'And the first thing everybody does? Calls somebody. To check they\'re okay.'], ['techie', '*taps a robot puppy on the counter. It wags. Sort of.* Built this last night. ...It\'s not the same.']],
        [['techie', 'Drones, robots, a toaster that tells jokes. If it beeps, I sell it.'], ['techie', 'I tried to build a robot fire dog once. Took me three years.'], ['techie', '*looks at old {dog}, snoozing in the sun* ...Nope. Can\'t beat the real thing.']]],
    'Q': ['camper', [['camper', '*still carrying a rolled-up sleeping bag*'], ['camper', 'I slept in a tunnel for a month. Now I don\'t know how to sleep without a ceiling.'], ['camper', 'I might just sleep under the porch. You know. For a while.']],
        [['camper', 'I still keep the sleeping bag. Some nights I sleep out here, under the stars. On PURPOSE now.']]],
    'V': ['grocer', [['grocer', 'Shelves are empty. Trucks start running again tomorrow.'], ['grocer', 'I put a bag of dog treats aside anyway. Habit. Your dog used to sit right outside that door.'], ['grocer', '*puts the bag on the high shelf. Doesn\'t take it down.*']],
        [['grocer', '*takes the old bag of dog treats down off the high shelf. Blows the dust off.*'], ['grocer', 'Kept it up there all these years. On the house.']]],
    'X': ['hometown1', [['hometown1', 'My kids keep asking when the fire dog is coming back to visit.'], ['hometown1', 'I didn\'t know what to say. So I said "someday."']],
        [['hometown1', 'I said "someday." Years ago. I wasn\'t sure.'], ['hometown1', '*looks at {dog}, then at the sky* ...Guess I wasn\'t lying.']]],
};
const HOME_MAILBOX = {
    before: [['narrator', 'Your mailbox. Stuffed so full the door won\'t close.'], ['narrator', 'A month of letters. Most of the envelopes say the same thing: TO THE FIRE DOG.'], ['narrator', 'The one on top is in crayon. "dear fire dog. sorry about the posters."']],
    after: [['narrator', 'Your mailbox. A fat bundle of old letters, tied up with string. TO THE FIRE DOG, every one.'], ['narrator', 'A note on top: "Took a while to deliver. - Dustin"'], ['oldDog', '*sniffs the whole bundle, very slowly. Tail going the entire time.*']],
};
const HOME_BOARD = {
    before: [['narrator', 'Somebody put up a board. It\'s already covered in drawings.'], ['narrator', 'A dog with a flame on his tail. Again and again. One has wings. One is wearing a crown.'], ['narrator', 'Across the top, in crayon: THANK YOU.']],
    after: [['narrator', 'The old drawings board. Years of rain, and kids keep drawing new ones.'], ['narrator', 'Pinned on top, brand new: a gray dog, sitting on a doorstep.']],
};
// Dustin's mail truck: too small, wheels that don't match, a horn like a trumpet, and a little envelope flag
function drawMailTruck(ctx, x, y, dir, time, moving, look) {
    const b = moving ? Math.abs(Math.sin(time * 14)) * 3 : Math.sin(time * 2) * 0.6, wob = moving ? Math.sin(time * 9) * 0.04 : 0;
    ellipse(ctx, x, y + 14, 44, 9, 'rgba(0,0,0,0.3)');
    if (moving) for (let k = 0; k < 3; k++) { const ph = (time * 2 + k / 3) % 1; ctx.globalAlpha = 0.5 * (1 - ph); circle(ctx, x - dir * (44 + ph * 30), y - 2 - ph * 16, 5 + ph * 8, '#d8d8d8'); ctx.globalAlpha = 1; }
    ctx.save(); ctx.translate(x, y - b); ctx.rotate(wob); ctx.scale(dir, 1);
    drawPerson(ctx, 4, -30, look, { facing: 0, noShadow: true });           // Dustin, poking out the top
    rrect(ctx, -40, -26, 62, 34, 8, '#ffffff');                              // the back (the mail part)
    ctx.fillStyle = '#2f80ed'; ctx.fillRect(-40, -8, 62, 5); ctx.fillStyle = '#c0392b'; ctx.fillRect(-40, -3, 62, 3);
    rrect(ctx, -30, -21, 24, 14, 2, '#fff7d6'); ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-30, -21); ctx.lineTo(-18, -13); ctx.lineTo(-6, -21); ctx.stroke();   // a big envelope
    rrect(ctx, 18, -18, 22, 26, 8, '#ffe066');                               // the little cab
    rrect(ctx, 26, -15, 11, 10, 3, '#9be7ff');
    circle(ctx, 41, -2, 3, '#ffffff');                                       // headlight
    ctx.fillStyle = '#c9a24a'; ctx.beginPath(); ctx.moveTo(36, -20); ctx.lineTo(48, -30); ctx.lineTo(50, -24); ctx.closePath(); ctx.fill();   // trumpet horn
    circle(ctx, 35, -20, 3.5, '#ff6f91');
    ctx.strokeStyle = '#3a3a44'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-36, -26); ctx.lineTo(-36, -50); ctx.stroke();   // antenna + envelope flag
    const fl = Math.sin(time * 8) * 3; ctx.fillStyle = '#ffffff'; ctx.fillRect(-35, -50 + fl * 0.3, 14, 9); ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 1; ctx.strokeRect(-35, -50 + fl * 0.3, 14, 9);
    for (const [wx, r] of [[-24, 11], [28, 7]]) {                           // big wheel in back, tiny wheel in front
        circle(ctx, wx, 10, r, '#2a2a30'); circle(ctx, wx, 10, r * 0.45, '#c8c8c8');
        const a = moving ? time * 12 : 0; ctx.strokeStyle = '#8a8a94'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(wx + Math.cos(a) * r * 0.8, 10 + Math.sin(a) * r * 0.8); ctx.lineTo(wx - Math.cos(a) * r * 0.8, 10 - Math.sin(a) * r * 0.8); ctx.stroke();
    }
    ctx.restore();
}
const HOME_AREA = {
    node: 'home', map: 'surface', look: 'day', noEmbers: true,
    get music() { return game.progress.done.ending ? 'cozy' : 'wander'; },
    setup(game) {
        const L = game.level = new Level(HOME_1, HOME_THEME);
        const pr = game.progress;
        game.folks = [];
        for (const m of L.monsterSpawns) {
            if (m.kind === 'G') { game.granny = new NPC(m.x, m.y, 'granny'); game.npcs.push(game.granny); }
            if (m.kind === 'n') { game.nora = new NPC(m.x, m.y, 'bunnygirl'); game.npcs.push(game.nora); }
            if (HOME_FOLKS[m.kind]) { const F = HOME_FOLKS[m.kind], n = new NPC(m.x, m.y, F[0]); n.lines = pr.done.ending ? F[2] : F[1]; n.home = { x: m.x, y: m.y }; game.npcs.push(n); game.folks.push(n); if (m.kind === 'E' || m.kind === 'I') n.wander = true; if (m.kind === '2') { game.dustin = n; n.route = []; n.r = 26; n.draw = function (ctx, time) { drawMailTruck(ctx, this.x, this.y, Math.cos(this.facing) < 0 ? -1 : 1, time, this.moving, this.look); }; } if (m.kind === '7') game.chalkSpot = { x: m.x + TILE * 0.5, y: m.y + TILE }; if (m.kind === '9') game.bowlSpot = { x: m.x + TILE * 0.9, y: m.y + 8 }; }
        }
        game.hatches = findTiles(L, 'o').map((h) => ({ x: (h.tx + 0.5) * TILE, y: (h.ty + 0.5) * TILE }));
        game.mailboxes = findTiles(L, 'x').map((m) => ({ x: (m.tx + 0.5) * TILE, y: (m.ty + 0.5) * TILE, mine: m.tx === 19 && m.ty === 5, up: (m.tx + m.ty) % 3 === 0 }));
        game.myMailbox = game.mailboxes.find((m) => m.mine); game.myMailbox.up = true;
        game.mailRoute = [...game.mailboxes].sort((a, b) => a.y - b.y || a.x - b.x); game.mailStop = 0; game.flyMail = null;
        game.streetBots = [{ x: 6 * TILE, y: 13.5 * TILE, dir: 1, ph: 0, color: '#2f80ed', lo: 2, hi: 43 }, { x: 36 * TILE, y: 18.5 * TILE, dir: -1, ph: 2, color: '#ff6f91', lo: 2, hi: 43 }, { x: 40 * TILE, y: 13.5 * TILE, dir: -1, ph: 4, color: '#6fdc5a', lo: 2, hi: 43 }, { x: 10 * TILE, y: 18.5 * TILE, dir: 1, ph: 1, color: '#ffe066', lo: 2, hi: 43 }];
        // robot vacuums, cleaning up the ash from the fire (there's a LOT of ash)
        game.vacs = [[20, 10], [24, 9], [10, 13.5], [34, 13.5], [16, 18.5], [30, 7.5], [22, 16]].map(([x, y], k) => ({ x: x * TILE, y: y * TILE, r: 10, a: k * 1.7, ph: k, color: ['#3a3a44', '#e6e6ea', '#ff6f91', '#2f80ed'][k % 4] }));
        game.ash = [];
        for (let k = 0; k < (pr.done.ending ? 0 : 160); k++) { const tx = 1 + Math.floor(Math.random() * (L.w - 2)), ty = 1 + Math.floor(Math.random() * (L.h - 2)), c = L.tile(tx, ty); if ('=qpg'.includes(c)) game.ash.push({ x: (tx + Math.random()) * TILE, y: (ty + Math.random()) * TILE, s: 1.5 + Math.random() * 2.5 }); }
        game.drone = { t: 0 }; game.mower = { x: 4 * TILE, y: 25.5 * TILE, dir: 1 };
        const board = tilesCenter(findTiles(L, 'N')); game.board = { x: board.x, y: board.y };
        const porch = tilesCenter(findTiles(L, 'p'));
        game.porch = { x: porch.x, y: porch.y };
        game.cutPic = null;
        game.campCheckpoint = L.playerStart;
    },
    onEnter(game) {
        const pr = game.progress;
        if (!pr.done.ending) game.dog.away = true;          // (Sparky stayed behind... or did he?)
        if (!pr.seen.homeArrive) {
            game.cinematic = true; game.cutPic = drawHomeArriveCut;
            Dialog.start(STORY.homeArrive, () => { game.cutPic = null; game.cinematic = false; pr.seen.homeArrive = true; game.save(); game.showBanner('HOME', 'Blue sky. Real clouds. Find Granny.', 3.5); });
        } else game.showBanner('HOME', pr.done.ending ? 'Blue sky. Your street. Your dog.' : '', 3);
    },
    retry(game) { game.enterArea('home'); return true; },
    update(game, dt) {
        const p = game.player, pr = game.progress;
        if (game.cinematic) return;
        game.prompt = null;
        if (game.nora && Math.random() < dt * 0.4) FloatText.add(game.nora.x, game.nora.y - 50, pick(['SKY!', 'CLOUDS!', 'Clover, LOOK!', 'BIRDS!']), '#ffb3f0', 13);
        if (game.granny && dist(game.granny, p) < 90) {
            game.prompt = { x: game.granny.x, y: game.granny.y - 52, text: 'ENTER = talk to Granny' };
            if (Input.hit('enter')) { if (!pr.seen.grannyHome) Dialog.start(STORY.grannyHome, () => { pr.seen.grannyHome = true; game.save(); game.showBanner('GO HOME', 'Your house. Up the street.', 3); }); else Dialog.start([['granny', pr.done.ending ? 'Look at him. Gray as a winter cloud. Happiest dog in the world.' : 'Go on, sweetheart. Up the street. Somebody\'s waiting.']]); }
            return;
        }
        // the kids playing fire dog run around (and the town chatters a little)
        for (const n of game.folks) {
            if (n.wander && !n.walkTo && Math.random() < dt * 0.5 && dist(n, p) > 120) n.walkTo = { x: n.home.x + rand(-2.5, 2.5) * TILE, y: n.home.y + rand(-0.6, 0.6) * TILE };
            if (n.wander && Math.random() < dt * 0.15) FloatText.add(n.x, n.y - 50, pick(pr.done.ending ? ['FIRE DOG!', 'Is that HIM?!', 'He\'s so OLD!'] : ['RAWR!', 'I\'m the FIRE DOG!', 'Dogs don\'t say rawr!']), '#ffe066', 12);
        }
        // Dustin drives his silly little mail truck around town: down the street, stop at a box, TOSS the mail in, honk, next one
        const D = game.dustin;
        if (D) {
            if (dist(D, p) < 110) { if (D.walkTo) { D.held = D.walkTo; D.walkTo = null; D.moving = false; } }      // (he stops to chat)
            else if (D.held) { D.walkTo = D.held; D.held = null; }
            if (!D.walkTo && !D.held && D.dropAt) {        // made it to a stop: toss the letter in, honk, wait a sec
                game.flyMail = { x0: D.x, y0: D.y - 30, x1: D.dropAt.x, y1: D.dropAt.y - 14, t: 0, box: D.dropAt };
                FloatText.add(D.x, D.y - 60, pick(['HONK!', 'beep-a-BEEP!', 'a-WOOGA!', 'MAIL!', 'honk honk!']), '#ffe066', 13);
                D.dropAt = null; D.wait = 1.4;
            }
            if (!D.walkTo && !D.held && dist(D, p) >= 110 && (D.wait = (D.wait || 0) - dt) <= 0) {
                if (!D.route.length) {
                    const box = game.mailRoute[game.mailStop++ % game.mailRoute.length];
                    const street = box.y < 6 * TILE ? 7.5 : box.y < 13 * TILE ? 13.5 : 18.5;
                    D.route = Math.abs(D.y - street * TILE) < 20 ? [] : [{ x: 22.5 * TILE, y: D.y }, { x: 22.5 * TILE, y: street * TILE }];
                    D.route.push({ x: box.x + (box.x < 22 * TILE ? 30 : -30), y: street * TILE, box });
                }
                const w = D.route.shift(); D.walkTo = w; if (w.box) D.dropAt = w.box;
            }
            if (game.flyMail && (game.flyMail.t += dt) > 0.6) { game.flyMail.box.up = true; game.flyMail = null; }
        }
        for (const b of game.streetBots || []) {
            if (dist(b, p) < 50 || (D && dist(b, D) < 60)) { if (Math.random() < dt * 0.8) FloatText.add(b.x, b.y - 36, pick(['beep!', 'boop?', 'excuse me!', 'beep beep']), '#7fe3ff', 11); continue; }   // (waits politely)
            b.x += b.dir * 70 * dt; if (b.x > b.hi * TILE || b.x < b.lo * TILE) b.dir *= -1;
        }
        for (const v of game.vacs || []) {
            if (Math.random() < dt * 0.3) v.a += rand(-1.2, 1.2);
            if (moveAndCollide(v, Math.cos(v.a) * 75 * dt, Math.sin(v.a) * 75 * dt, game.level)) v.a += Math.PI * rand(0.6, 1.4);
            if (dist(v, p) < v.r + p.r) { v.a = angleTo(p, v) + rand(-0.5, 0.5); v.x += Math.cos(v.a) * 6; v.y += Math.sin(v.a) * 6; if (!(v.bonk > 0)) { FloatText.add(v.x, v.y - 20, pick(['bonk!', 'boop!', 'oops!', 'beep?']), '#e6e6ea', 11); v.bonk = 1; } }
            v.bonk = (v.bonk || 0) - dt;
            for (let k = game.ash.length - 1; k >= 0; k--) { const d = game.ash[k]; if (Math.abs(d.x - v.x) < 16 && Math.abs(d.y - v.y) < 16) { game.ash.splice(k, 1); if (Math.random() < 0.3) FloatText.add(v.x, v.y - 16, 'slurp', '#b6ff9e', 9); } }
        }
        if (game.drone) game.drone.t += dt;
        if (game.mower) { const m = game.mower; if (dist(m, p) > 45) { m.x += m.dir * 40 * dt; if (m.x > 42 * TILE || m.x < 2 * TILE) m.dir *= -1; } }
        if (pr.done.ending) {
            // the open HATCHES: climb back down to the Wide Open (the whole world is still there to explore)
            for (const h of game.hatches || []) {
                if (dist(p, h) > 70) continue;
                game.prompt = { x: h.x, y: h.y - 46, text: 'ENTER = climb down to the Wide Open' };
                if (Input.hit('enter')) { game.save(); Sound.play('whoosh'); game.enterArea('wideopen', 'camp'); game.showBanner('THE WIDE OPEN', 'Explore anywhere! (T = back up home)', 3.5); }
                return;
            }
            if (Input.hit('t') && !game.cinematic && !Dialog.active) { game.save(); Sound.play('whoosh'); game.enterArea('wideopen', 'camp'); game.showBanner('FAST TRAVEL', 'The Wide Open! (T = back up home)', 3); return; }
        }
        for (const n of game.folks) if (dist(n, p) < 80) { game.prompt = { x: n.x, y: n.y - 52, text: 'ENTER = talk' }; if (Input.hit('enter')) { n.walkTo = null; n.moving = false; Dialog.start(n.lines); } return; }
        if (game.myMailbox && dist(p, game.myMailbox) < 75) { game.prompt = { x: game.myMailbox.x, y: game.myMailbox.y - 50, text: 'ENTER = check your mail' }; if (Input.hit('enter')) Dialog.start(pr.done.ending ? HOME_MAILBOX.after : HOME_MAILBOX.before); return; }
        if (dist(p, game.board) < 85) { game.prompt = { x: game.board.x, y: game.board.y - 50, text: 'ENTER = look at the drawings' }; if (Input.hit('enter')) Dialog.start(pr.done.ending ? HOME_BOARD.after : HOME_BOARD.before); return; }
        if (pr.seen.grannyHome && !pr.done.ending && dist(p, game.porch) < 110) {
            game.prompt = { x: game.porch.x, y: game.porch.y - 60, text: 'ENTER = go inside (and get some sleep)' };
            if (Input.hit('enter')) { game.prompt = null; this.ending(game); }
        }
    },
    // the ending: sleep... YEARS LATER... beard?... *scratch scratch*... the doorstep
    ending(game) {
        const pr = game.progress;
        game.cinematic = true; game.cutPic = drawHomeSleepCut;
        Dialog.start(STORY.homeSleep, () => {
            game.cutPic = drawYearsLaterCut;
            Dialog.start(STORY.yearsLater, () => {
                const go = (beard) => {
                    pr.grownUp = true; pr.beard = beard; game.save();
                    game.cutPic = drawDoorstepCut;
                    Dialog.start(STORY.doorstep, () => {
                        game.cutPic = drawLongWayCut;
                        Dialog.start(STORY.longWay, () => {
                            game.cutPic = drawReunionCut;
                            Dialog.start(STORY.reunion, () => {
                                game.cutPic = drawTheEndCut;
                                Dialog.start(STORY.theEnd, () => { game.cutPic = null; pr.done.ending = true; game.save(); Credits.start(game); });
                            });
                        });
                    });
                };
                Choice.open('Grown-up you: BEARD... or NO BEARD?', [{ label: 'BEARD!', fn: () => go(true) }, { label: 'No beard', fn: () => go(false) }]);
            });
        });
    },
    drawGround(ctx, game) {
        const pr = game.progress;
        if (game.chalkSpot) {      // a chalk fire dog on the street
            const c = game.chalkSpot; ctx.save(); ctx.globalAlpha = 0.85; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.ellipse(c.x, c.y + 20, 30, 13, 0, 0, 7); ctx.stroke();
            ctx.beginPath(); ctx.arc(c.x + 34, c.y + 6, 11, 0, 7); ctx.stroke();
            ctx.beginPath(); for (const lx of [-18, -6, 8, 20]) { ctx.moveTo(c.x + lx, c.y + 31); ctx.lineTo(c.x + lx, c.y + 42); } ctx.moveTo(c.x - 29, c.y + 16); ctx.lineTo(c.x - 44, c.y + 2); ctx.stroke();
            ctx.beginPath(); ctx.arc(c.x + 36, c.y + 9, 5, 0.2, 2.8); ctx.stroke();
            ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(c.x + 38, c.y + 3, 2, 0, 7); ctx.fill();
            ctx.fillStyle = '#ff9a3c'; ctx.beginPath(); ctx.moveTo(c.x - 44, c.y + 6); ctx.quadraticCurveTo(c.x - 54, c.y - 8, c.x - 44, c.y - 16); ctx.quadraticCurveTo(c.x - 38, c.y - 6, c.x - 44, c.y + 6); ctx.fill();
            if (pr.done.ending) { ctx.strokeStyle = '#c8c8c8'; ctx.beginPath(); for (const wy of [10, 14]) { ctx.moveTo(c.x + 42, c.y + wy); ctx.lineTo(c.x + 54, c.y + wy - 2); } ctx.stroke(); }
            ctx.restore();
        }
        for (const m of game.mailboxes || []) {      // mailboxes (red flag up = mail!)
            ctx.fillStyle = '#6a4a2a'; ctx.fillRect(m.x - 3, m.y - 4, 6, 22);
            rrect(ctx, m.x - 13, m.y - 20, 26, 17, 7, m.mine ? '#c0392b' : '#5a6a7a'); ctx.fillStyle = '#3a3a44'; ctx.fillRect(m.x - 13, m.y - 8, 26, 2);
            if (m.mine) { ctx.fillStyle = '#ffffff'; ctx.fillRect(m.x - 11, m.y - 22, 9, 6); ctx.fillRect(m.x - 3, m.y - 23, 8, 6); }   // stuffed full
            ctx.fillStyle = '#ff3b3b'; if (m.up) { ctx.fillRect(m.x + 11, m.y - 30, 3, 14); ctx.fillRect(m.x + 11, m.y - 30, 9, 6); } else ctx.fillRect(m.x + 11, m.y - 14, 12, 3);
        }
        for (const d of game.ash || []) circle(ctx, d.x, d.y, d.s, 'rgba(70,70,70,0.55)');
        for (const v of game.vacs || []) {      // a robot vacuum: a little round disc with a blinking light and spinning brushes
            ellipse(ctx, v.x, v.y + 4, 15, 6, 'rgba(0,0,0,0.3)');
            circle(ctx, v.x, v.y, 13, v.color); circle(ctx, v.x, v.y, 9, shadeColor(v.color, -18)); circle(ctx, v.x, v.y, 3, Math.sin(game.time * 5 + v.ph) > 0 ? '#6fdc5a' : '#2a5a2a');
            const bx = v.x + Math.cos(v.a) * 11, by = v.y + Math.sin(v.a) * 11; ctx.strokeStyle = '#8a8a94'; ctx.lineWidth = 1.5;
            for (let k = 0; k < 3; k++) { const q = game.time * 20 + k * 2.09; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(q) * 5, by + Math.sin(q) * 5); ctx.stroke(); }
        }
        if (game.bowlSpot) { const b = game.bowlSpot; ellipse(ctx, b.x, b.y + 4, 13, 6, '#c0392b'); ellipse(ctx, b.x, b.y + 2, 10, 4, '#7fd3ff'); }
    },
    drawAbove(ctx, game) {
        const pr = game.progress, t = game.time;
        for (const b of game.streetBots || []) drawStreetBot(ctx, b, t);
        if (game.mower) { const m = game.mower; ctx.globalAlpha = 0.25; ctx.fillStyle = '#b6ff9e'; ctx.fillRect(m.dir > 0 ? 2 * TILE : m.x, m.y - 10, m.dir > 0 ? m.x - 2 * TILE : 42 * TILE - m.x, 20); ctx.globalAlpha = 1; ellipse(ctx, m.x, m.y + 8, 15, 4, 'rgba(0,0,0,0.3)'); rrect(ctx, m.x - 14, m.y - 8, 28, 14, 6, '#ff9a3c'); rrect(ctx, m.x - 8, m.y - 14, 16, 7, 3, '#3a3a44'); circle(ctx, m.x - 3, m.y - 10.5, 1.5, '#b6ff9e'); circle(ctx, m.x + 3, m.y - 10.5, 1.5, '#b6ff9e'); circle(ctx, m.x - 9, m.y + 6, 3.5, '#2a2a30'); circle(ctx, m.x + 9, m.y + 6, 3.5, '#2a2a30'); }
        if (game.drone) { const L = game.level; for (let k = 0; k < 3; k++) { const dt2 = game.drone.t * (0.14 + k * 0.05) + k * 2.1; drawDrone(ctx, (L.w * TILE / 2) + Math.sin(dt2) * L.w * TILE * 0.42, (L.h * TILE / 2) + Math.sin(dt2 * 2.3 + k) * L.h * TILE * 0.38, t + k); } }
        if (game.flyMail) {     // a letter, flying from the truck into the mailbox
            const m = game.flyMail, k = Math.min(1, m.t / 0.6), fx = m.x0 + (m.x1 - m.x0) * k, fy = m.y0 + (m.y1 - m.y0) * k - Math.sin(k * Math.PI) * 50;
            ctx.save(); ctx.translate(fx, fy); ctx.rotate(m.t * 12); ctx.fillStyle = '#ffffff'; ctx.fillRect(-7, -5, 14, 10); ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 1.5; ctx.strokeRect(-7, -5, 14, 10); ctx.restore();
        }
        if (pr.seen.grannyHome && !pr.done.ending && !game.cinematic) for (let y = 24; y >= 6; y -= 3) drawGroundArrow(ctx, 22.5 * TILE, y * TILE, -Math.PI / 2, t);
    },
    drawOverlay(ctx, game) {
        // SUNSHINE (a warm wash + a few clouds drifting by)
        ctx.fillStyle = 'rgba(255,250,220,0.08)'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        for (let i = 0; i < 4; i++) { const x = ((game.time * 12 + i * 300) % (VIEW_W + 300)) - 150; ctx.globalAlpha = 0.18; ellipse(ctx, x, 60 + i * 30, 110, 26, '#ffffff'); ctx.globalAlpha = 1; }
        if (game.cutPic && Dialog.active) game.cutPic(ctx, game.time);
    },
    cameraTarget(game) { const L = game.level, p = game.player; return { x: clamp(p.x - VIEW_W / 2, 0, L.w * TILE - VIEW_W), y: clamp(p.y - VIEW_H / 2, 0, L.h * TILE - VIEW_H) }; },
    goal(game) {
        const pr = game.progress;
        if (pr.done.ending) return 'Home! Explore anywhere: an open HATCH (or T) goes down to the Wide Open';
        return pr.seen.grannyHome ? 'GO HOME (up the street) and get some sleep' : 'Find GRANNY (by the hatch)';
    },
    drawHud(ctx, game) { if (!game.progress.seen.grannyHome && game.granny && !game.cinematic) drawPointer(ctx, game, game.granny, 'Granny', '#ffb3f0'); },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// THE CREDITS
const Credits = {
    start(game) { this.t = 0; game.state = 'credits'; Sound.play('win'); },
    lines() {
        return [
            ['FIRE DOG DUNGEON', 44, '#ffb347'], ['', 20], ['THE END', 30, '#ffe066'], ['', 30],
            ['THE PARTY', 22, '#9be7ff'], [`${game.progress.name}, the hero`, 18], [`${SETTINGS.dogName}, the fire dog (who took the long way)`, 18], ['Officer Dana', 18], [`${SETTINGS.lizardName}, the slimiest friend`, 18], ['Jupiter, sorceress (graduated)', 18], ['Doc, scientist (and maybe a little magic)', 18], ['President Grandly, gymnast', 18], ['', 20],
            ['AND', 22, '#9be7ff'], ['MEGA-COP 9000 (it was always burning)', 18], ['MINICOP 9000', 18], ['Granny, and Nora, and Clover', 18], ['Mossbeard ......... (he\'s still saying hi)', 18], ['Cap\'n Barnacle, Mr. Clockrete, Rosie, Marisol', 18], ['Chief Brickley, Warden Knuckles, Vice President Vale', 18], ['and Gideon, learning to help', 18], ['', 20],
            ['A GAME BY', 22, '#9be7ff'], ['RAFI', 34, '#ffe066'], ['with assistance from Nora and Dad', 18], ['', 20],
            ['THANKS FOR PLAYING!', 30, '#ffb347'], ['', 10], ['ENTER = what now? (keep exploring, or start a new game)', 16, '#b6ff9e'],
        ];
    },
    update(dt, game) { this.t += dt; if (this.t > 4 && Input.hit('enter', ' ')) this.whatNow(game); },
    // YOU BEAT THE GAME! Keep exploring the whole open world... or start over from the beginning.
    whatNow(game) {
        const explore = () => { game.enterArea('home'); game.showBanner('KEEP EXPLORING!', 'Climb down an open HATCH (or press T) to get to the Wide Open.', 5); };
        Choice.open('YOU BEAT THE GAME! What now?', [
            { label: 'KEEP EXPLORING (the whole world is still out there!)', fn: explore },
            { label: 'START A NEW GAME', fn: () => Choice.open('Start over from the very beginning? (This finished game gets erased.)', [
                { label: 'No, keep exploring', fn: explore },
                { label: 'YES, start a new game', fn: () => game.newGame() },
            ]) },
        ]);
        Sound.play('select');
    },
    draw(ctx, game) {
        ctx.fillStyle = '#0a0a18'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        for (let i = 0; i < 80; i++) circle(ctx, (i * 137) % VIEW_W, (i * 251) % VIEW_H, (i % 3) * 0.6 + 0.6, `rgba(255,255,255,${0.4 + Math.sin(this.t * 2 + i) * 0.3})`);
        const L = this.lines(); let y = VIEW_H + 20 - this.t * 48;
        const total = L.reduce((s, l) => s + (l[1] || 18) * 1.7, 0);
        if (y + total < VIEW_H * 0.6) y = VIEW_H * 0.6 - total;              // (stops when the last line is on screen)
        for (const [text, size, color] of L) { outlinedText(ctx, text, VIEW_W / 2, y, size || 18, color || '#ffffff'); y += (size || 18) * 1.7; }
        cutDog(ctx, VIEW_W - 120, VIEW_H - 60, 2, this.t, { old: true, facing: Math.PI });
        cutDog(ctx, 120, VIEW_H - 60, 2, this.t, { facing: 0, id: 'c' });
    },
};

// the ending's helpers on the Dog: an old, gray Sparky after you've beaten the game
