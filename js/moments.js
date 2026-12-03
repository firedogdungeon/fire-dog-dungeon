// ============================================================
//  MOMENTS.JS - SHOW IT HAPPENING (Raf's rule!)
//  When something CHANGES in the middle of a scene (Dana's eyes turn
//  purple, Steve hugs Uncle Doug, the Face cracks apart...), we don't
//  just stand there: a picture shows it happening, right on that line.
//
//  Each moment: [ a pattern in the line's words, a picture to draw ]
// ============================================================

const MOMENT_H = 450;
function momentBg(ctx, top, bottom) { const g = ctx.createLinearGradient(0, 0, 0, MOMENT_H); g.addColorStop(0, top); g.addColorStop(1, bottom); ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, MOMENT_H); }
// a big close-up of somebody's face (for eyes changing color)
function bigFace(ctx, who, x, y, s, time, o = {}) {
    const look = who === 'hero' ? heroLook() : SPEAKERS[who].look;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); drawPerson(ctx, 0, 0, look, { facing: Math.PI / 2, noShadow: true, glowEyes: o.purple }); ctx.restore();
    if (o.purple) { ctx.globalCompositeOperation = 'lighter'; for (let k = 0; k < 10; k++) { const a = time * 2 + k * 0.63; circle(ctx, x + Math.cos(a) * 120 * s / 4, y - 80 * s / 4 + Math.sin(a) * 50, 10, 'rgba(160,80,255,0.25)'); } ctx.globalCompositeOperation = 'source-over'; }
}
const MOMENT_DOG = new Dog(0, 0);
function momentBongo(ctx, x, y, s, time, calm) {
    const B = momentBongo.b || (momentBongo.b = new KingBongo(0, 0));
    B.x = 0; B.y = 0; B.z = 0; B.calm = calm; B.facing = Math.PI / 2; B.t = time; B.flash = 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); try { B.draw(ctx, time); } catch (e) {} ctx.restore();
}
function momentShadeSmoke(ctx, x, y, time, n = 10) { for (let k = 0; k < n; k++) { const q = (time * 0.6 + k / n) % 1; ctx.globalAlpha = 1 - q; ellipse(ctx, x + Math.sin(k * 2.3) * 60 * q, y - q * 160, 14 + q * 20, 10 + q * 14, '#2a1040'); } ctx.globalAlpha = 1; }

const MOMENT_PICS = [
    // ---- DANA: her eyes, turning PURPLE ----
    [/Her eyes are glowing PURPLE|Purple light floods into Dana's eyes|her eyes flash purple/i, (ctx, t) => {
        momentBg(ctx, '#1a0e2a', '#0a0612');
        if (game.areaId === 'lowroad' || /floods/.test(Dialog.lines[Dialog.i].text)) { ctx.globalAlpha = 0.5; ctx.save(); ctx.translate(780, 330); ctx.scale(3, 3); drawPerson(ctx, 0, 0, GLOOM_LOOK, { glowEyes: true, noShadow: true, facing: Math.PI }); ctx.restore(); ctx.globalAlpha = 1; ctx.strokeStyle = `rgba(180,120,255,${0.5 + Math.sin(t * 8) * 0.3})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(740, 230); ctx.quadraticCurveTo(600, 140, 470, 250); ctx.stroke(); }
        bigFace(ctx, 'dana', 440, 420, 6, t, { purple: true });
    }],
    // ---- DANA: the purple CRACKS like glass (she laughed!) ----
    [/the purple in Dana's eyes cracks/i, (ctx, t) => {
        momentBg(ctx, '#2a1a3a', '#120a1a');
        bigFace(ctx, 'dana', 360, 420, 5.5, t);
        for (let k = 0; k < 14; k++) { const q = (t * 0.7 + k / 14) % 1, a = k * 0.9; ctx.save(); ctx.translate(360 + Math.cos(a) * 160 * q, 240 + Math.sin(a) * 120 * q); ctx.rotate(q * 6 + k); ctx.globalAlpha = 1 - q; ctx.fillStyle = '#b48cff'; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(8, 6); ctx.lineTo(-7, 5); ctx.fill(); ctx.restore(); }
        ctx.globalAlpha = 1;
        cutLizard(ctx, 720, 420, 3.2, t, Math.PI); ellipse(ctx, 730, 300, 30, 18, '#e8b878'); outlinedText(ctx, '(pie face)', 730, 250, 14, '#ffd27a');
        outlinedText(ctx, 'HA HA HA!', 360, 60, 30, '#ffe066');
    }],
    // ---- DANA, FREE: the last knot snaps ----
    [/The last knot snaps/i, (ctx, t) => {
        momentBg(ctx, '#14141e', '#24242e');
        bigFace(ctx, 'dana', 480, 420, 5.5, t);
        ctx.strokeStyle = 'rgba(180,120,255,0.8)'; ctx.lineWidth = 5; const w = (t * 200) % 400;
        ctx.beginPath(); ctx.moveTo(520, 160); ctx.quadraticCurveTo(700 + w * 0.3, 80, 900 + w, 40 - w * 0.2); ctx.stroke();
        outlinedText(ctx, 'SNAP!', 640, 110, 34, '#e8d8ff');
    }],
    // ---- JUPITER burns the thread away. Forever. ----
    [/Moon-silver light pours out of Jupiter/i, (ctx, t) => {
        momentBg(ctx, '#14141e', '#24242e');
        ctx.save(); ctx.translate(260, 430); ctx.scale(3.4, 3.4); drawPerson(ctx, 0, 0, SPEAKERS.jupiter.look, { facing: 0, noShadow: true }); ctx.restore();
        const q = (t * 0.6) % 1;
        ctx.globalCompositeOperation = 'lighter';
        for (let k = 0; k < 12; k++) circle(ctx, 330 + Math.cos(t * 3 + k) * 20, 280 + Math.sin(t * 3 + k) * 20, 14, 'rgba(220,230,255,0.25)');
        ctx.strokeStyle = 'rgba(230,235,255,0.9)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(330, 280); ctx.lineTo(540, 230); ctx.stroke();
        ctx.globalCompositeOperation = 'source-over';
        // the thread: purple... burning away silver, all the way back to Gloom
        const burn = 540 + q * 360;
        ctx.strokeStyle = 'rgba(180,120,255,0.9)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(burn, 230 - (burn - 540) * 0.25); ctx.lineTo(900, 140); ctx.stroke();
        for (let k = 0; k < 6; k++) circle(ctx, burn + rand(-8, 8), 230 - (burn - 540) * 0.25 + rand(-8, 8), 4, '#e8eeff');
        ctx.globalAlpha = 0.6; ctx.save(); ctx.translate(880, 330); ctx.scale(2.4, 2.4); drawPerson(ctx, 0, 0, GLOOM_LOOK, { glowEyes: true, noShadow: true, facing: Math.PI }); ctx.restore(); ctx.globalAlpha = 1;
        ctx.save(); ctx.translate(560, 430); ctx.scale(3, 3); drawPerson(ctx, 0, 0, SPEAKERS.dana.look, { facing: 0, noShadow: true }); ctx.restore();
        outlinedText(ctx, 'FOREVER.', 480, 60, 30, '#e8eeff');
    }],
    // ---- JUPITER and the broken clock (thinking of her grandpa) ----
    [/Stopped at 7:42, like every clock, everywhere/i, (ctx, t) => {
        momentBg(ctx, '#1a1a2a', '#0e0e18');
        rrect(ctx, 520, 40, 380, 360, 8, '#3a3a4a'); ctx.fillStyle = '#2a2a38'; ctx.fillRect(540, 260, 340, 140);
        drawClockFace(ctx, 710, 150, 70, '#5a3a22'); outlinedText(ctx, '7:42', 710, 240, 18, '#cfe8ff');
        ctx.save(); ctx.translate(330, 430); ctx.scale(3.6, 3.6); drawPerson(ctx, 0, 0, SPEAKERS.jupiter.look, { facing: 0, noShadow: true }); ctx.restore();
        // grandpa's old pocket watch, in her hand
        circle(ctx, 400, 330, 16, '#c9a24a'); circle(ctx, 400, 330, 12, '#f4f1ea'); ctx.strokeStyle = '#2b1d12'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(400, 330); ctx.lineTo(395, 322); ctx.moveTo(400, 330); ctx.lineTo(408, 332); ctx.stroke();
        ctx.strokeStyle = '#c9a24a'; ctx.beginPath(); ctx.moveTo(400, 314); ctx.quadraticCurveTo(380, 290, 360, 300); ctx.stroke();
    }],
    // ---- JUPITER's wind spell... JELLY BEANS everywhere (and her OWN hat flies off) ----
    [/JELLY BEANS\. Hundreds of them, spraying out of the wand/i, (ctx, t) => {
        momentBg(ctx, '#3a1a1a', '#1a0a0a');
        ctx.fillStyle = '#5a2a1a'; ctx.fillRect(0, 380, VIEW_W, 70);
        // Jupiter, mid-spell: wand UP, leaning back (no hat anymore!)
        ctx.save(); ctx.translate(280, 430); ctx.rotate(-0.08); ctx.scale(3.4, 3.4); drawPerson(ctx, 0, 0, { ...SPEAKERS.jupiter.look, hat: 'none' }, { facing: 0, noShadow: true }); ctx.restore();
        ctx.strokeStyle = '#6a3a1a'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(320, 330); ctx.lineTo(370, 240); ctx.stroke();
        circle(ctx, 372, 236, 7, '#ffe066');
        // the JELLY BEAN fountain
        const cols = ['#ff4d6d', '#ffd23f', '#6fdc5a', '#9b6bff', '#ff9f1c', '#7fd3ff', '#ffffff'];
        for (let k = 0; k < 70; k++) {
            const q = ((t * 0.9) + k / 70) % 1, a = -1.3 + Math.sin(k * 7.3) * 0.7, sp = 300 + (k * 37) % 260;
            const x = 372 + Math.cos(a) * sp * q, y = 236 + Math.sin(a) * sp * q + 420 * q * q;
            if (y > 400) continue;
            ctx.save(); ctx.translate(x, y); ctx.rotate(k + t * 6); ellipse(ctx, 0, 0, 7, 4, cols[k % cols.length]); ctx.restore();
        }
        // her HAT, flipping away on the little puff of wind
        const hq = (t * 0.5) % 1;
        ctx.save(); ctx.translate(280 - hq * 220, 140 - Math.sin(hq * Math.PI) * 90); ctx.rotate(-hq * 8);
        ctx.fillStyle = '#5a2a8a'; ctx.beginPath(); ctx.moveTo(-26, 10); ctx.lineTo(26, 10); ctx.lineTo(4, -44); ctx.closePath(); ctx.fill(); ctx.fillRect(-34, 8, 68, 7);
        ctx.restore();
        for (let k = 0; k < 3; k++) { ctx.strokeStyle = 'rgba(230,240,255,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(230 - k * 30, 150, 18 + k * 6, 2.2, 3.8); ctx.stroke(); }
        // Steve, catching them with his tongue
        cutLizard(ctx, 560, 420, 2.8, t, Math.PI);
        const tq = Math.abs(Math.sin(t * 5)); ctx.strokeStyle = '#ff6f91'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(545, 330); ctx.lineTo(545 - tq * 70, 330 - tq * 110); ctx.stroke(); circle(ctx, 545 - tq * 70, 330 - tq * 110, 7, '#ff8fa3');
        // the Vice President: not impressed. Not even a little.
        ctx.save(); ctx.translate(800, 430); ctx.scale(3.2, 3.2); drawPerson(ctx, 0, 0, VP_LOOK, { facing: Math.PI, noShadow: true }); ctx.restore();
        outlinedText(ctx, '...', 800, 250, 24, '#e8eeff');
        outlinedText(ctx, 'GUST OF... JELLY BEANS?!', 480, 50, 26, '#ffe066');
    }],
    // ---- STEVE + UNCLE DOUG: the HUG (their tails hug too) ----
    [/They hug\. Their tails do a little hug too/i, (ctx, t) => {
        momentBg(ctx, '#5a4630', '#2a2018');
        ctx.save(); ctx.translate(560, 420); ctx.scale(4.2, 4.2); drawLizard(ctx, 0, 0, { facing: Math.PI, look: DOUG_LOOK, tailColor: '#b08a3a', tailA: 0.4 }, t); ctx.restore();
        cutLizard(ctx, 410, 420, 3.4, t, 0);
        ctx.strokeStyle = '#b08a3a'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(480, 400, 70, Math.PI * 0.1, Math.PI * 0.9); ctx.stroke();
        ctx.strokeStyle = '#5aa84e'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(480, 395, 56, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
        for (let k = 0; k < 5; k++) outlinedText(ctx, '♥', 480 + Math.sin(t * 2 + k * 1.3) * 90, 220 - ((t * 35 + k * 30) % 130), 20, '#ff8fa3');
    }],
    // ---- UNCLE DOUG pops out of the ceiling like a cork ----
    [/pops out of the ceiling like a cork/i, (ctx, t) => {
        momentBg(ctx, '#3a2e24', '#1a140e');
        ctx.fillStyle = '#05040a'; ctx.beginPath(); ctx.ellipse(480, 30, 90, 30, 0, 0, 7); ctx.fill();
        const q = Math.min(1, (t % 2) / 0.6), y = 40 + q * 330;
        ctx.save(); ctx.translate(480, y); ctx.rotate(q * 6); ctx.scale(4, 4); drawLizard(ctx, 0, 0, { facing: Math.PI / 2, look: DOUG_LOOK, tailColor: '#b08a3a' }, t); ctx.restore();
        outlinedText(ctx, '*POP!*', 620, 80, 34, '#ffe066');
        for (let k = 0; k < 10; k++) circle(ctx, 400 + k * 18, 60 + (t * 200 + k * 30) % 300, 4, '#7a6a5a');
    }],
    // ---- STEVE pops off the ceiling like a suction cup ----
    [/pops off the ceiling like a suction cup/i, (ctx, t) => {
        momentBg(ctx, '#2a4a2a', '#123012');
        ctx.fillStyle = '#7fe09a'; for (let k = 0; k < 8; k++) ellipse(ctx, 300 + k * 50, 30, 22, 12, 'rgba(127,224,154,0.6)');
        const q = Math.min(1, (t % 2) / 0.5);
        cutPerson(ctx, 'hero', 380, 430, 3, -Math.PI / 2);
        ctx.save(); ctx.translate(520, 60 + q * 280); ctx.rotate(q * 3); ctx.scale(3.4, 3.4); drawLizard(ctx, 0, 0, { facing: Math.PI / 2 }, t); ctx.restore();
        outlinedText(ctx, '*THWOOP!*', 680, 80, 32, '#b6ff9e');
    }],
    // ---- SPARKY + YOU: the jail reunion ----
    [/jumps on you and licks your WHOLE face/i, (ctx, t) => {
        momentBg(ctx, '#3a3a46', '#1a1a24');
        cutPerson(ctx, 'hero', 430, 440, 3.2, 0);
        const MD = MOMENT_DOG; MD.old = false; MD.x = 0; MD.y = 0; MD.facing = Math.PI; MD.moving = true; MD.walkT = t * 2; MD.breathTime = 0;
        ctx.save(); ctx.translate(520, 340 - Math.abs(Math.sin(t * 7)) * 30); ctx.scale(4, 4); MD.drawBody(ctx, t); ctx.restore();
        outlinedText(ctx, '*lick lick lick*', 480, 120, 24, '#ffffff');
        for (let k = 0; k < 5; k++) outlinedText(ctx, '♥', 480 + Math.sin(t * 2 + k * 1.3) * 110, 260 - ((t * 35 + k * 30) % 130), 22, '#ff8fa3');
    }],
    // ---- GRANNY: the biggest hug in the history of hugs ----
    [/biggest hug in the history of hugs/i, (ctx, t) => {
        momentBg(ctx, '#4a3424', '#2a1c14');
        ctx.globalCompositeOperation = 'lighter'; circle(ctx, 480, 260, 140, 'rgba(255,200,120,0.2)'); ctx.globalCompositeOperation = 'source-over';
        cutPerson(ctx, 'granny', 440, 440, 3.6, 0); cutPerson(ctx, 'hero', 530, 440, 3.2, Math.PI);
        for (let k = 0; k < 5; k++) outlinedText(ctx, '♥', 480 + Math.sin(t * 2 + k * 1.3) * 110, 230 - ((t * 35 + k * 30) % 130), 22, '#ff8fa3');
        outlinedText(ctx, '*SQUEEEEEZE*', 480, 60, 26, '#ffe066');
    }],
    // ---- KING BONGO: the purple drains out of his eyes ----
    [/purple drains out of his eyes/i, (ctx, t) => {
        momentBg(ctx, '#2b2b4a', '#14142a');
        momentShadeSmoke(ctx, 480, 220, t, 12);
        momentBongo(ctx, 480, 360, 3, t, Math.sin(t * 2) > -0.2);
    }],
    // ---- MEGA-COP: the dark magic comes OUT (his eyes turn friendly) ----
    [/DARK MAGIC: REMOVED/i, (ctx, t) => {
        momentBg(ctx, '#1a2438', '#0a1018');
        momentShadeSmoke(ctx, 480, 160, t, 10);
        drawRobot(ctx, 480, 430, 1.2, { evil: Math.sin(t * 3) > 0.6 }, t);
    }],
    // ---- COMMANDER GLOOM vanishes in a puff of purple smoke ----
    [/vanishes in a puff of purple smoke|melts into the shadows and is gone/i, (ctx, t) => {
        momentBg(ctx, '#1a0e2a', '#0a0612');
        ctx.globalAlpha = Math.max(0, 1 - (t % 2.5)); ctx.save(); ctx.translate(480, 400); ctx.scale(4, 4); drawPerson(ctx, 0, 0, GLOOM_LOOK, { glowEyes: true, noShadow: true }); ctx.restore(); ctx.globalAlpha = 1;
        momentShadeSmoke(ctx, 480, 360, t, 16);
        outlinedText(ctx, '*POOF*', 480, 60, 30, '#d38bff');
    }],
    // ---- THE FACE cracks into a thousand pieces (orange AND purple inside) ----
    [/The Face cracks into a thousand pieces/i, (ctx, t) => {
        momentBg(ctx, '#2e3830', '#141a16');
        rrect(ctx, 240, 40, 480, 380, 30, '#4f5f52');
        ellipse(ctx, 380, 180, 40, 24, '#2a2a2a'); ellipse(ctx, 580, 180, 40, 24, '#2a2a2a'); ellipse(ctx, 480, 320, 70, 30, '#140c10');
        ctx.lineWidth = 6;
        for (let k = 0; k < 9; k++) { const a = k * 0.7 + 0.3; ctx.strokeStyle = k % 2 ? `rgba(255,140,40,${0.7 + Math.sin(t * 6 + k) * 0.3})` : `rgba(180,90,255,${0.7 + Math.sin(t * 5 + k) * 0.3})`; ctx.beginPath(); ctx.moveTo(480, 230); ctx.lineTo(480 + Math.cos(a) * 140, 230 + Math.sin(a) * 120); ctx.lineTo(480 + Math.cos(a + 0.2) * 230, 230 + Math.sin(a + 0.2) * 190); ctx.stroke(); }
        outlinedText(ctx, 'CRACK!', 480, 30, 30, '#ffe066');
    }],
    // ---- THE LIGHT EATER shrinks... to the size of a mouse ----
    [/shrinks\. Smaller\.\.\. smaller|tiny shadow the size of a mouse/i, (ctx, t) => {
        momentBg(ctx, '#2a1e14', '#140e08');
        const s = 1 - Math.min(0.92, (t % 3) / 2.2);
        ellipse(ctx, 480, 330 - 100 * s, 150 * s + 8, 130 * s + 6, '#1e1232');
        ellipse(ctx, 480 - 45 * s, 300 - 110 * s, 18 * s + 2, 11 * s + 1.5, '#e8e2ff'); ellipse(ctx, 480 + 45 * s, 300 - 110 * s, 18 * s + 2, 11 * s + 1.5, '#e8e2ff');
        if (s < 0.2) outlinedText(ctx, 'eep!', 520, 280, 20, '#e8e2ff');
        for (let k = 0; k < 4; k++) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, 140 + k * 230, 120, 50, 'rgba(255,170,60,0.25)'); ctx.globalCompositeOperation = 'source-over'; circle(ctx, 140 + k * 230, 140, 14, '#ff9f1c'); }
    }],
    // ---- THE WARDEN: head first into a snowbank ----
    [/Right into a snowbank\. Head first/i, (ctx, t) => {
        momentBg(ctx, '#ff9a4a', '#e8eef5');
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(480, 400, 260, 110, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(220, 400, 520, 50);
        const kick = Math.sin(t * 12) * 0.25;
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(480 + sd * 16, 300); ctx.rotate(sd * kick + sd * 0.15); ctx.fillStyle = '#2b3a5a'; ctx.fillRect(-9, -90, 18, 90); ctx.fillStyle = '#111'; ctx.fillRect(-12, -102, 24, 14); ctx.restore(); }
        outlinedText(ctx, '*FLOOMP*', 480, 80, 32, '#5a3a22'); outlinedText(ctx, 'MMMPH! MMMMPH!', 700, 240, 18, '#2b3a5a');
    }],
    // ---- BISCUIT licks Sparky on the ear ----
    [/licks Sparky on the ear/i, (ctx, t) => {
        momentBg(ctx, '#ffb070', '#f2f6fa');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 330, VIEW_W, 120);
        const MD = MOMENT_DOG; MD.old = false; MD.x = 0; MD.y = 0; MD.facing = 0; MD.moving = false; MD.breathTime = 0;
        ctx.save(); ctx.translate(380, 380); ctx.scale(4, 4); MD.drawBody(ctx, t); ctx.restore();
        // Biscuit the bloodhound (droopy ears, wagging)
        ctx.save(); ctx.translate(600, 380); ctx.scale(-4, 4);
        ellipse(ctx, 0, -2, 15, 9, '#a0602a'); circle(ctx, 13, -10, 8, '#a0602a'); ellipse(ctx, 19, -8, 5, 4, '#c88a4a'); circle(ctx, 23, -9, 2, '#1b1b1b');
        ellipse(ctx, 9, -6, 3, 8, '#6a3a14'); ctx.fillStyle = '#6a3a14'; ctx.fillRect(-10, 4, 4, 8); ctx.fillRect(6, 4, 4, 8);
        ctx.strokeStyle = '#6a3a14'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-14, -4); ctx.lineTo(-22, -12 + Math.sin(t * 16) * 4); ctx.stroke();
        ctx.fillStyle = '#ff8fa3'; ctx.beginPath(); ctx.ellipse(26, -6, 4, 2, 0.5, 0, 7); ctx.fill();
        ctx.restore();
        outlinedText(ctx, '*lick*', 500, 250, 22, '#ffffff'); outlinedText(ctx, '♥', 490, 210, 24, '#ff8fa3');
    }],
    // ---- KEVIN: a little white bunny pops out of his beard ----
    [/A little white bunny pops out of Kevin's beard/i, (ctx, t) => {
        momentBg(ctx, '#ff9a4a', '#e8eef5');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 340, VIEW_W, 110);
        bigFace(ctx, 'kevin', 480, 440, 6, t);
        const up = Math.min(1, (t % 2.5) / 0.5);
        ctx.save(); ctx.translate(500, 330 - up * 40); ctx.scale(2.6, 2.6);
        ellipse(ctx, 0, 0, 12, 9, '#ffffff'); ellipse(ctx, -4, -14, 3, 9, '#ffffff'); ellipse(ctx, 4, -14, 3, 9, '#ffffff'); circle(ctx, -4, -2, 1.5, '#1b1b1b'); circle(ctx, 4, -2, 1.5, '#1b1b1b'); circle(ctx, 0, 2, 1.5, '#ff8fa3');
        ctx.restore();
        outlinedText(ctx, '*pop!*', 640, 220, 24, '#5a3a22');
    }],
];
// (which moment matches the line on screen right now? Cached per line.)
function momentForLine() {
    if (!Dialog.active || !Dialog.lines || !Dialog.lines[Dialog.i]) return null;
    const L = Dialog.lines[Dialog.i];
    if (L._moment === undefined) { const m = MOMENT_PICS.find(([re]) => re.test(L.text)); L._moment = m ? m[1] : null; }
    return L._moment;
}
