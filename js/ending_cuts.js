// ============================================================
//  ENDING_CUTS.JS - the picture scenes for the ending.
//  (Each one is a little "movie frame" that changes as the lines go by.
//   Dialog.i = which line we're on.)
// ============================================================

const CUT_H = 450;
function cutSky(ctx, top, bottom) { const g = ctx.createLinearGradient(0, 0, 0, CUT_H); g.addColorStop(0, top); g.addColorStop(1, bottom); ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, CUT_H); }
function cutTitle(ctx, text) { rrect(ctx, VIEW_W / 2 - 160, 8, 320, 28, 8, 'rgba(0,0,0,0.55)'); outlinedText(ctx, text, VIEW_W / 2, 22, 15, '#ffe066'); }
function cutParty(ctx, x, y, s, time, o = {}) {
    // the whole gang in a row (hero, dog, Dana, Steve, Jupiter, Doc, the President)
    const gap = 62 * s, list = o.list || ['dana', 'hero', 'dog', 'lizard', 'jupiter', 'doc', 'president'];
    list.forEach((w, i) => {
        const xx = x + (i - (list.length - 1) / 2) * gap, hop = o.hop ? Math.abs(Math.sin(time * 6 + i)) * 8 : 0;
        if (w === 'dog') cutDog(ctx, xx, y - 6 - hop, s * 1.4, time, { facing: o.facing === undefined ? 0 : o.facing, old: o.oldDog });
        else if (w === 'lizard') cutLizard(ctx, xx, y - 10 - hop, s * 1.2, time, o.facing === undefined ? Math.PI / 2 : o.facing);
        else if (w === 'minicop') drawMiniCop(ctx, xx, y - hop, s, time);
        else cutPerson(ctx, w, xx, y - hop, s * 1.3, o.facing === undefined ? Math.PI / 2 : o.facing, { young: o.young });
    });
}
function cutCrack(ctx, x, y, w, time, open = 1) {
    ctx.strokeStyle = '#1b0f2a'; ctx.lineWidth = 34 * open; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x - w * 0.2, y + 30); ctx.lineTo(x - w * 0.05, y - 6); ctx.lineTo(x + w * 0.2, y + 34); ctx.lineTo(x + w / 2, y - 4); ctx.stroke();
    ctx.strokeStyle = `rgba(230,200,255,${0.5 + Math.sin(time * 4) * 0.3})`; ctx.lineWidth = 7 * open; ctx.stroke();
    for (let i = 0; i < 12; i++) circle(ctx, x - w * 0.4 + i * w * 0.07, y + 10 + Math.sin(i * 3) * 10, 1.4, '#ffffff');
}

// ---- the helicopter ----
function drawHeliBoardCut(ctx, time) {
    cutSky(ctx, '#ff9a4a', '#5a1a10');
    cutCrack(ctx, VIEW_W / 2, 70, 700, time);
    ctx.fillStyle = '#3a3a44'; ctx.fillRect(0, 330, VIEW_W, 120);
    ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(VIEW_W / 2, 390, 90, 0, 7); ctx.stroke();
    drawHelicopter(ctx, VIEW_W / 2, 330, 2.2, time);
    const k = Math.min(Dialog.i, 4);
    cutParty(ctx, 200 + k * 30, 430, 0.9, time, { list: ['hero', 'dog', 'dana', 'lizard'] });
    cutParty(ctx, 760, 430, 0.9, time, { list: ['jupiter', 'doc', 'president'] });
    if (Dialog.i === 2 || Dialog.i === 3) { rrect(ctx, 270, 320, 34, 24, 4, '#ff6fd8'); outlinedText(ctx, 'CHIPS', 287, 332, 9, '#ffffff'); }
    cutTitle(ctx, 'THE PRESIDENT\'S HELICOPTER');
}
function drawHeliTopCut(ctx, time) {
    cutSky(ctx, '#fff1d0', '#ff9a4a');
    cutCrack(ctx, VIEW_W / 2, 150, 880, time, 1.6);
    drawHelicopter(ctx, VIEW_W / 2 - 40, 350 - Math.sin(time * 2) * 6, 1.6, time, -0.1);
    cutTitle(ctx, 'THE CRACK IN THE SKY');
}

// ---- THE LIVING FIRE ----
function drawCrackArriveCut(ctx, time) {
    const i = Dialog.i;
    if (i >= 2 && i <= 8) { drawCoreYankCut(ctx, time, i); return; }
    cutSky(ctx, '#ffd27a', '#ff6a1a');
    cutCrack(ctx, VIEW_W / 2, 80, 760, time, 1.4);
    // the floating island
    ctx.fillStyle = '#6a5a4a'; ctx.beginPath(); ctx.ellipse(VIEW_W / 2, 400, 420, 60, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#4a3a2a'; ctx.beginPath(); ctx.moveTo(VIEW_W / 2 - 420, 400); ctx.lineTo(VIEW_W / 2, 470); ctx.lineTo(VIEW_W / 2 + 420, 400); ctx.fill();
    drawHelicopter(ctx, 150, 360, 1, time);
    if (i >= 9 && i <= 12) {
        // Gloom, at the very edge of the crack. Looking back. Then gone.
        ctx.globalAlpha = i >= 11 ? Math.max(0.1, 1 - (time % 1)) : 1;
        cutPerson(ctx, 'gloom', VIEW_W / 2 + 60, 110, 1.6, Math.PI / 2, { glowEyes: true });
        ctx.globalAlpha = 1;
    }
    if (i >= 14) drawLivingFire(ctx, VIEW_W / 2, 380, 1.2 * Math.min(1, (i - 13) * 0.5), time, 'angry');
    cutParty(ctx, VIEW_W / 2, 430, 0.85, time, { facing: -Math.PI / 2 });
}
function drawFireGrabCut(ctx, time) {
    const i = Dialog.i;
    cutSky(ctx, '#ffb347', '#a02a10');
    drawLivingFire(ctx, VIEW_W / 2, 420, 1.3, time, i >= 3 && i < 10 ? 'calm' : 'angry');
    // the big burning hand, holding Sparky
    const held = i >= 0 && i <= 5, hy = held ? 230 : 380;
    if (held) {
        ctx.globalCompositeOperation = 'lighter'; circle(ctx, VIEW_W / 2 + 160, hy, 70, 'rgba(255,200,90,0.4)'); ctx.globalCompositeOperation = 'source-over';
        ellipse(ctx, VIEW_W / 2 + 160, hy + 30, 60, 26, '#ff8a1c');
        if (i < 2 || i >= 5) cutDog(ctx, VIEW_W / 2 + 160, hy + 6, 2.4, time, { facing: Math.PI });
    } else cutDog(ctx, VIEW_W / 2 + 160, 410, 2.4, time, { facing: Math.PI });
    if (i >= 5) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, VIEW_W / 2 + 160, (held ? hy : 410) - 10, 40 + Math.sin(time * 5) * 6, 'rgba(255,220,120,0.4)'); ctx.globalCompositeOperation = 'source-over'; }
    cutParty(ctx, 220, 440, 0.8, time, { list: ['hero', 'dana', 'lizard', 'jupiter', 'doc'], facing: 0 });
}
function drawFireCalmCut(ctx, time) {
    const i = Dialog.i;
    cutSky(ctx, '#ffe9b0', '#ff9a4a');
    cutCrack(ctx, VIEW_W / 2, 60, 820, time, 1.2);
    // the fire, low and calm, nose to nose with Sparky
    drawLivingFire(ctx, VIEW_W / 2 + 120, 430, 0.9, time, 'calm');
    cutDog(ctx, VIEW_W / 2 - 40, 400, 3, time, { facing: 0 });
    if (i >= 3 && i <= 4) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, VIEW_W / 2 + 30, 360, 30, 'rgba(255,240,180,0.6)'); ctx.globalCompositeOperation = 'source-over'; }
    if (i >= 5 && i <= 9) { cutPerson(ctx, 'doc', 140, 430, 2.2, 0); cutPerson(ctx, 'jupiter', 270, 430, 2.2, 0); if (i >= 9) { outlinedText(ctx, '...Huh.', 140, 260, 18, '#ffffff'); outlinedText(ctx, '...Huh.', 270, 260, 18, '#ffffff'); } }
    else if (i >= 10 && i < 17) cutParty(ctx, 240, 440, 0.8, time, { list: ['hero', 'dana', 'lizard', 'president'], facing: 0 });
    if (i >= 17) {
        // the river of fire flowing up to the crack... and everyone jumping
        ctx.globalCompositeOperation = 'lighter';
        for (let k = 0; k < 30; k++) { const q = k / 30; circle(ctx, VIEW_W / 2 + 120 - q * 120 + Math.sin(time * 3 + k) * 10, 380 - q * 320, 20 - q * 10, 'rgba(255,180,80,0.25)'); }
        ctx.globalCompositeOperation = 'source-over';
        if (i >= 20) cutParty(ctx, VIEW_W / 2 - 100, 260 - ((time * 60) % 60), 0.7, time, { hop: true });
    }
}

// ---- THE DICE ----
function drawTimeArriveCut(ctx, time) {
    const i = Dialog.i;
    // every moment at once: colors swirling
    for (let y = 0; y < CUT_H; y += 30) { ctx.fillStyle = `hsl(${(time * 50 + y) % 360},50%,${18 + Math.sin(y * 0.05 + time) * 6}%)`; ctx.fillRect(0, y, VIEW_W, 30); }
    for (let k = 0; k < 8; k++) {
        const a = time * 0.4 + k * 0.8, x = VIEW_W / 2 + Math.cos(a) * 360, y = 220 + Math.sin(a) * 150;
        ctx.globalAlpha = 0.6;
        if (k % 4 === 0) drawClockFace(ctx, x, y, 40, '#c9a27a');
        else if (k % 4 === 1) { ctx.fillStyle = '#c9c9d4'; ctx.fillRect(x - 30, y - 40, 60, 60); ctx.fillRect(x - 38, y - 54, 14, 14); ctx.fillRect(x + 24, y - 54, 14, 14); }
        else if (k % 4 === 2) { ctx.fillStyle = '#7fd3ff'; for (let j = 0; j < 4; j++) ctx.fillRect(x - 40 + j * 22, y - 30 - (j % 2) * 20, 16, 60 + (j % 2) * 20); }
        else { ctx.fillStyle = '#6a8a4a'; ctx.beginPath(); ctx.ellipse(x, y, 50, 22, 0, 0, 7); ctx.fill(); ctx.fillRect(x + 30, y - 44, 12, 40); circle(ctx, x + 38, y - 46, 12, '#6a8a4a'); }
        ctx.globalAlpha = 1;
    }
    if (i >= 8) drawDie(ctx, VIEW_W / 2, 210 + Math.sin(time * 2) * 10, 140 * Math.min(1, (i - 7) * 0.6), 1 + Math.floor(time * 3) % 6, Math.sin(time) * 0.3, i >= 10, time);
    // (for one second... everybody as BABIES)
    if (i === 5) cutParty(ctx, VIEW_W / 2, 430, 0.45, time, { facing: -Math.PI / 2, hop: true });
    else cutParty(ctx, VIEW_W / 2, 440, 0.8, time, { facing: -Math.PI / 2 });
    if (i === 2 || i === 3) { ctx.globalCompositeOperation = 'lighter'; for (let k = 0; k < 6; k++) circle(ctx, VIEW_W / 2 + Math.cos(time * 3 + k) * 300, 300 + Math.sin(time * 2 + k) * 80, 60, `hsla(${(time * 120 + k * 60) % 360},90%,60%,0.25)`); ctx.globalCompositeOperation = 'source-over'; }
    cutTitle(ctx, 'INSIDE THE CRACK');
}

// ---- THE ANCIENT PAST ----
function drawCaveBack(ctx, time, warm = 0) {
    cutSky(ctx, warm ? '#4a2a1a' : '#14141e', warm ? '#2a1a10' : '#24242e');
    ctx.fillStyle = warm ? '#3a2a20' : '#2a2a34';
    ctx.beginPath(); ctx.moveTo(0, 0); for (let x = 0; x <= VIEW_W; x += 60) ctx.lineTo(x, 60 + Math.sin(x * 0.03) * 30); ctx.lineTo(VIEW_W, 0); ctx.fill();
    ctx.fillStyle = warm ? '#5a4030' : '#3a3a46'; ctx.fillRect(0, 360, VIEW_W, 90);
}
function drawAncients(ctx, x, y, n, time, s = 1.5, carving = false) {
    for (let k = 0; k < n; k++) {
        cutPerson(ctx, k % 3 === 1 ? 'ancientKid' : 'elder', x + k * 54 * s / 1.5, y, k % 3 === 1 ? s * 0.8 : s, carving ? -Math.PI / 2 : Math.PI / 2);
        if (carving && Math.sin(time * 9 + k) > 0.5) circle(ctx, x + k * 54 * s / 1.5, y - 70 * s / 1.5, 2, '#e8e2d8');
    }
}
function drawPastArriveCut(ctx, time) {
    drawCaveBack(ctx, time);
    for (let k = 0; k < 40; k++) circle(ctx, (k * 97 + time * 10) % VIEW_W, (k * 53 + time * 30) % 360, 1.4, 'rgba(220,230,255,0.5)');        // it's SNOWING. In a cave. That's how cold it is.
    drawAncients(ctx, 620, 400, 5, time, 1.6);
    cutParty(ctx, 290, 430, 0.85, time, { list: ['hero', 'dog', 'dana', 'lizard', 'jupiter', 'doc', 'president'] });
    if (Dialog.i === 3) outlinedText(ctx, '!!', 690, 260, 24, '#ffe066');
    cutTitle(ctx, 'THOUSANDS OF YEARS AGO');
}
function drawMiniCopCut(ctx, time) {
    const i = Dialog.i;
    drawCaveBack(ctx, time);
    ctx.globalAlpha = 0.5; ctx.save(); ctx.translate(VIEW_W / 2, 330); ctx.scale(5, 5); drawPerson(ctx, 0, 0, GLOOM_LOOK, { facing: Math.PI / 2, glowEyes: true, noShadow: true }); ctx.restore(); ctx.globalAlpha = 1;
    cutPerson(ctx, 'doc', 260, 430, 2.2, 0);
    rrect(ctx, 320, 380, 44, 30, 4, '#8a6a44'); if (i >= 1) { ctx.fillStyle = '#6a4a2a'; ctx.fillRect(316, 360, 52, 8); }
    if (i >= 1) drawMiniCop(ctx, 330 + Math.min(1, (i - 1) * 0.5) * 140, 430, 3, time, i >= 7);
    if (i >= 8) { ctx.globalCompositeOperation = 'lighter'; const r = (time * 300) % 700; circle(ctx, 470, 380, r, 'rgba(255,80,110,0.18)'); circle(ctx, 470, 380, r * 0.7, 'rgba(60,120,255,0.18)'); ctx.globalCompositeOperation = 'source-over'; }
    cutTitle(ctx, 'MINICOP 9000');
}
function drawGideonCut(ctx, time) {
    const i = Dialog.i;
    drawCaveBack(ctx, time);
    if (i <= 1) for (let k = 0; k < 12; k++) { const q = ((time * 0.5 + k / 12) % 1); ctx.globalAlpha = 1 - q; ellipse(ctx, 480 + Math.sin(k * 2) * 200 * q, 330 + q * 120, 18, 30, '#2a1040'); ctx.globalAlpha = 1; }   // the Shades, pouring off him
    // Gideon, on his knees
    ctx.save(); ctx.translate(480, 420); ctx.scale(2.4, 2.1); drawPerson(ctx, 0, 0, i >= 3 ? SPEAKERS.gideonNow.look : GLOOM_LOOK, { facing: Math.PI / 2, glowEyes: i < 3, noShadow: true }); ctx.restore();
    if (i >= 9 && i <= 11) { cutPerson(ctx, 'ancientKid', 600, 430, 1.8, Math.PI); circle(ctx, 570, 380, 6, '#a8a49c'); }
    if (i >= 15) drawAncients(ctx, 600, 430, 3, time, 1.6);
    if (i === 14) { ctx.globalAlpha = 0.5; cutPerson(ctx, 'hazel', 200, 300, 1.6, 0); ctx.globalAlpha = 1; }
    cutParty(ctx, 160, 440, 0.7, time, { list: ['hero', 'dog', 'dana'], facing: 0 });
    cutTitle(ctx, i >= 3 ? 'GIDEON' : 'THE LAST GLOOM');
}
function drawCarversCut(ctx, time) {
    // the cave wall, and the pictures appearing on it
    drawCaveBack(ctx, time);
    rrect(ctx, 80, 50, 800, 300, 20, '#4a4a56');
    const kinds = [1, 0, 2, 4, 5, 3];
    const shown = Math.min(kinds.length, 1 + Dialog.i * 1.5 + Math.floor(time % 2));
    for (let k = 0; k < shown; k++) drawCarving(ctx, 110 + k * 128, 110, 110, kinds[k], 'rgba(240,230,210,0.85)');
    drawAncients(ctx, 180, 430, 6, time, 1.6, true);
    if (Dialog.i >= 2) cutLizard(ctx, 820, 420, 2.2, time, Math.PI);
    cutTitle(ctx, 'THE FIRST CARVINGS');
}
function drawCoreCallCut(ctx, time) {
    const i = Dialog.i;
    drawCaveBack(ctx, time);
    // the crack going DOWN
    ctx.fillStyle = '#05040a'; ctx.beginPath(); ctx.moveTo(380, 450); ctx.lineTo(440, 300); ctx.lineTo(520, 300); ctx.lineTo(600, 450); ctx.fill();
    ctx.globalCompositeOperation = 'lighter'; circle(ctx, 330, 330, 50 + Math.sin(time * 3) * 6, 'rgba(255,190,90,0.3)'); ctx.globalCompositeOperation = 'source-over';
    if (i >= 11) { cutPerson(ctx, 'hero', 300, 430, 2.4, 0); cutDog(ctx, 360, 424, 2.6, time, { facing: Math.PI }); }
    else { cutDog(ctx, 360, 424, 2.6, time, { facing: 0 }); cutParty(ctx, 160, 440, 0.8, time, { list: ['hero', 'dana', 'lizard'], facing: 0 }); cutParty(ctx, 790, 440, 0.8, time, { list: ['jupiter', 'doc', 'president'], facing: Math.PI }); }
}

// ---- SPARKY'S WALK + THE CORE ----
function drawCoreEdgeCut(ctx, time) {
    cutSky(ctx, '#0a0812', '#030206');
    // the path, winding way up... and everyone, tiny, at the top
    ctx.strokeStyle = '#2a221c'; ctx.lineWidth = 40; ctx.beginPath(); ctx.moveTo(150, 0); ctx.quadraticCurveTo(300, 200, 500, 330); ctx.stroke();
    if (Dialog.i >= 2) cutParty(ctx, 200, 90, 0.35, time);
    // the dark empty core
    ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(VIEW_W / 2 + 140, 470, 300, 120, 0, 0, 7); ctx.fill();
    cutDog(ctx, 520, 340, 3, time, { facing: Dialog.i >= 1 ? Math.PI : 0 });
    ctx.globalCompositeOperation = 'lighter'; for (let k = 0; k < 14; k++) circle(ctx, 470 - k * 22, 340 - k * 18 + Math.sin(time * 3 + k) * 5, 16 - k * 0.6, 'rgba(255,180,80,0.2)'); ctx.globalCompositeOperation = 'source-over';
}
function drawCoreLitCut(ctx, time) {
    const i = Dialog.i, k = Math.min(1, i / 3);
    cutSky(ctx, `rgb(${Math.round(10 + 240 * k)},${Math.round(8 + 140 * k)},${Math.round(18 + 30 * k)})`, '#1a0a04');
    // the core: dark... then CATCHES
    const g = ctx.createRadialGradient(VIEW_W / 2, 420, 10, VIEW_W / 2, 420, 340);
    g.addColorStop(0, k > 0.3 ? '#ffffff' : '#222'); g.addColorStop(0.4, k > 0.3 ? '#ffd23f' : '#111'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(VIEW_W / 2, 440, 340, 150, 0, 0, 7); ctx.fill();
    if (i >= 3) for (let r = 0; r < 10; r++) { const a = -Math.PI / 2 + (r - 4.5) * 0.2; ctx.strokeStyle = `rgba(255,230,140,${0.2 + Math.sin(time * 3 + r) * 0.1})`; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(VIEW_W / 2, 400); ctx.lineTo(VIEW_W / 2 + Math.cos(a) * 600, 400 + Math.sin(a) * 600); ctx.stroke(); }
    if (i <= 1) { cutDog(ctx, VIEW_W / 2 - 120, 330, 3, time, { facing: 0, breath: i === 1 }); if (i === 1) for (let f = 0; f < 6; f++) flame(VIEW_W / 2 - 40 + f * 20, 340 + f * 6, 0.4, 200, 1.4); }
    else cutDog(ctx, VIEW_W / 2 - 160, 330, 3, time, { facing: 0 });
    if (i === 4) drawAncients(ctx, 120, 300, 4, time, 1.2);
    if (i >= 5) { cutPerson(ctx, 'doc', 160, 430, 2.4, 0); cutPerson(ctx, 'jupiter', 800, 430, 2.4, Math.PI); }
}
function drawGoodbyeCut(ctx, time) {
    const i = Dialog.i;
    cutSky(ctx, '#ffb347', '#5a2a10');
    const g = ctx.createRadialGradient(VIEW_W / 2, 460, 10, VIEW_W / 2, 460, 300); g.addColorStop(0, '#fff6d0'); g.addColorStop(0.5, '#ffb347'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 200, VIEW_W, 250);
    if (i <= 11) {
        const hug = i >= 5 && i <= 8;
        // the hug: down on your knees, arms around him (hearts floating up)
        cutPerson(ctx, 'hero', hug ? 450 : 420, hug ? 440 : 430, 2.6, 0);
        cutDog(ctx, hug ? 500 : 520, 424, 3, time, { facing: Math.PI });
        if (hug) for (let k = 0; k < 4; k++) outlinedText(ctx, '♥', 470 + Math.sin(time * 2 + k * 1.7) * 50, 330 - ((time * 30 + k * 25) % 100), 18 + k * 2, '#ff8fa3');
        if (i === 6) outlinedText(ctx, '*lick*', 520, 300, 18, '#ffffff');
        if (i >= 9) cutPerson(ctx, 'dana', 640, 440, 2.3, Math.PI);
        if (i >= 10) cutLizard(ctx, 250, 420, 2.2, time, 0);
        if (i >= 11) drawMiniCop(ctx, 760, 432, 2, time);
    } else {
        // everyone lifted up, away... Sparky by the glowing core, tail wagging
        const up = Math.min(1, (i - 11) * 0.5);
        cutParty(ctx, VIEW_W / 2, 200 - up * 140, 0.6, time, { list: ['hero', 'dana', 'lizard', 'jupiter', 'doc', 'president', 'minicop'] });
        cutDog(ctx, VIEW_W / 2, 420, 3, time, { facing: -Math.PI / 2 });
    }
}

// ---- HOME ----
function drawSunnyStreet(ctx, time) {
    cutSky(ctx, '#7fc8ff', '#d8f0ff');
    for (let k = 0; k < 5; k++) { const x = ((time * 14 + k * 230) % (VIEW_W + 300)) - 150; ellipse(ctx, x, 60 + k * 22, 90, 24, 'rgba(255,255,255,0.9)'); ellipse(ctx, x + 40, 50 + k * 22, 60, 22, 'rgba(255,255,255,0.9)'); }
    circle(ctx, 840, 70, 40, '#ffe066');
    ctx.fillStyle = '#7fc45a'; ctx.fillRect(0, 320, VIEW_W, 130);
}
function drawHouse(ctx, x, y, w, h, wall, roof, mine) {
    rrect(ctx, x, y, w, h, 4, wall);
    ctx.fillStyle = roof; ctx.beginPath(); ctx.moveTo(x - 14, y + 4); ctx.lineTo(x + w / 2, y - h * 0.5); ctx.lineTo(x + w + 14, y + 4); ctx.fill();
    rrect(ctx, x + w / 2 - 16, y + h - 50, 32, 50, 4, '#6a4a2a');
    rrect(ctx, x + 16, y + 20, 30, 26, 3, '#9be7ff'); rrect(ctx, x + w - 46, y + 20, 30, 26, 3, '#9be7ff');
    if (mine) { ctx.fillStyle = '#a07a52'; ctx.fillRect(x - 10, y + h - 8, w + 20, 14); ctx.fillRect(x + w / 2 - 40, y + h + 6, 80, 10); }
}
function drawHomeArriveCut(ctx, time) {
    const i = Dialog.i;
    if (i === 0) { ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, VIEW_W, CUT_H); return; }
    drawSunnyStreet(ctx, time);
    for (const [x, c] of [[80, '#c9d4e8'], [700, '#f2d0d0']]) drawHouse(ctx, x, 210, 170, 110, c, '#5a5a7a');
    if (i >= 2) cutParty(ctx, 450, 420, 0.8, time, { list: ['hero', 'dana', 'lizard', 'jupiter', 'doc', 'minicop'] });
    if (i >= 3) { ctx.save(); ctx.translate(650, 430); ctx.rotate(-Math.PI / 2); ctx.scale(1.6, 1.6); drawPerson(ctx, 0, 0, PRESIDENT_LOOK, { facing: Math.PI / 2, noShadow: true }); ctx.restore(); }
    if (i >= 4) for (const [x, who] of [[120, 'hometown1'], [330, 'hometown2'], [820, 'capcit2']]) {
        ellipse(ctx, x, 380, 30, 10, '#3a3a44');
        const up = Math.min(1, ((time * 0.8 + x) % 3)); cutPerson(ctx, who, x, 380 - up * 10, 1.4, Math.PI / 2);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 10, 380 - up * 10 - 58, 20, 4);     // shading their eyes from the sun
    }
}
function drawPorchCut(ctx, time) {
    const i = Dialog.i;
    drawSunnyStreet(ctx, time);
    drawHouse(ctx, 300, 170, 360, 180, '#e8c98a', '#c0392b', true);
    outlinedText(ctx, 'HOME', 480, 150, 22, '#ffffff');
    if (i >= 1) cutDog(ctx, 480, 362, 3.2, time, { old: true, facing: i >= 5 ? Math.PI / 2 : 0 });
    if (i >= 4) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, 480 - 56, 300, 10 + Math.sin(time * 10) * 2, 'rgba(255,170,60,0.7)'); ctx.globalCompositeOperation = 'source-over'; }
    cutPerson(ctx, 'hero', 480, 445, 2.4, -Math.PI / 2);
}
// SPARKY'S LONG WAY AROUND (one picture per line)
function drawLongWayCut(ctx, time) {
    const i = Dialog.i;
    if (i === 0) {
        // tending the young core, all alone. Feeding it.
        cutSky(ctx, '#2a1a10', '#120804');
        const g = ctx.createRadialGradient(VIEW_W / 2, 380, 10, VIEW_W / 2, 380, 260); g.addColorStop(0, '#fff1b8'); g.addColorStop(0.5, '#ff9f1c'); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(VIEW_W / 2, 400, 300, 120, 0, 0, 7); ctx.fill();
        cutDog(ctx, VIEW_W / 2 - 200, 330, 3, time, { facing: 0, breath: Math.sin(time * 2) > 0 });
        outlinedText(ctx, `YEAR 1`, VIEW_W / 2, 60, 22, '#ffe066');
    } else if (i === 1) {
        // the ancient people, carving the Fire Dog (and leaving him food)
        cutSky(ctx, '#4a3424', '#2a1c14');
        rrect(ctx, 100, 50, 760, 230, 16, '#5a4636');
        for (let k = 0; k < 5; k++) drawCarving(ctx, 140 + k * 145, 90, 120, k % 2 ? 3 : 0, 'rgba(255,220,170,0.85)');
        drawAncients(ctx, 200, 420, 5, time, 1.6, true);
        cutDog(ctx, 760, 400, 2.6, time, { facing: Math.PI });
        ellipse(ctx, 690, 410, 20, 8, '#8a6a44'); circle(ctx, 684, 404, 5, '#c0392b'); circle(ctx, 696, 404, 5, '#6fdc5a');     // a bowl of berries, for him
        outlinedText(ctx, 'YEAR 100', VIEW_W / 2, 30, 20, '#ffe066');
    } else if (i === 2) {
        // the carvings, passed down... re-carved, again and again, through the ages
        cutSky(ctx, '#2a2a3a', '#14141e');
        const eras = [['YEAR 1,000', '#6a5040', ANCIENT_LOOK], ['YEAR 3,000', '#5a5a6a', { ...ANCIENT_LOOK, outfit: 'cape', shirt: '#7a2a2a', hat: 'none', hair: '#c9a24a' }], ['YEAR 6,000', '#4a5a6a', { skin: '#f2c18d', hair: '#6b3e1f', hairStyle: 'short', outfit: 'jacket', shirt: '#c9a24a', accent: '#ffffff', pants: '#4a4a3a', shoes: '#2b1d12', hat: 'cap', glasses: true }]];
        eras.forEach(([label, col, look], k) => {
            const x = 40 + k * 300;
            rrect(ctx, x, 60, 280, 380, 12, col);
            drawCarving(ctx, x + 70, 110, 140, k === 2 ? 3 : 0, 'rgba(255,230,190,0.85)');
            ctx.save(); ctx.translate(x + 140, 420); ctx.scale(2, 2); drawPerson(ctx, 0, 0, look, { facing: -Math.PI / 2, noShadow: true }); ctx.restore();
            if (Math.sin(time * 9 + k) > 0.4) circle(ctx, x + 150, 300, 3, '#ffe8c0');
            outlinedText(ctx, label, x + 140, 80, 16, '#ffe066');
        });
        // and above it all: castles... then cities
        outlinedText(ctx, 'castles... cities... kings and queens...', VIEW_W / 2, 30, 14, '#cfe8ff');
    } else if (i === 3) {
        // getting old (fire dogs just go GRAY)
        cutSky(ctx, '#3a2414', '#1a0c06');
        cutDog(ctx, 300, 340, 3.4, time, { facing: 0 });
        outlinedText(ctx, '→', VIEW_W / 2, 300, 50, '#ffe066');
        cutDog(ctx, 660, 340, 3.4, time, { facing: 0, old: true });
        outlinedText(ctx, 'YEAR 9,000', VIEW_W / 2, 60, 20, '#ffe066');
    } else if (i === 4) {
        // remembering: being a puppy. Being FOUND.
        cutSky(ctx, '#1a1410', '#0a0806');
        cutDog(ctx, 260, 380, 3.4, time, { old: true, facing: 0 });
        ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.ellipse(620, 200, 240, 140, 0, 0, 7); ctx.fill();
        for (const [x, y, r] of [[380, 320, 18], [340, 350, 11]]) circle(ctx, x, y, r, 'rgba(255,255,255,0.9)');
        cutPerson(ctx, 'hero', 560, 290, 1.8, 0, { young: true }); cutDog(ctx, 680, 280, 1.6, time, { facing: Math.PI, id: 'pup' });
        outlinedText(ctx, '♥', 620, 150, 26, '#ff8fa3');
    } else if (i === 5) {
        // the ember, floating up through the rock... layer by layer
        for (let L = 0; L < 6; L++) { ctx.fillStyle = ['#7fc45a', '#6a5236', '#5a4630', '#4a3a28', '#3a2e22', '#2a2018'][L]; ctx.fillRect(0, L * 75, VIEW_W, 75); }
        cutDog(ctx, 200, 430, 2, time, { old: true, facing: 0 });
        const q = (time * 0.25) % 1, ex = 260 + q * 300, ey = 420 - q * 380;
        ctx.globalCompositeOperation = 'lighter'; circle(ctx, ex, ey, 22, 'rgba(255,170,60,0.5)'); circle(ctx, ex, ey, 8, '#fff1b8'); ctx.globalCompositeOperation = 'source-over';
        for (let k = 1; k < 8; k++) circle(ctx, ex - k * 12, ey + k * 15, 4 - k * 0.4, 'rgba(255,190,90,0.6)');
    } else if (i === 6) {
        // ...a puppy, in a backyard, with a flame on the tip of his tail
        cutSky(ctx, '#ff9a4a', '#ffd27a');
        ctx.fillStyle = '#7fc45a'; ctx.fillRect(0, 330, VIEW_W, 120);
        drawHouse(ctx, 600, 190, 260, 140, '#e8c98a', '#c0392b', true);
        cutDog(ctx, 380, 400, 2.4, time, { facing: Math.PI, id: 'pup' });
        cutPerson(ctx, 'hero', 300, 430, 1.9, 0, { young: true });
        outlinedText(ctx, 'a few years ago...', VIEW_W / 2, 40, 18, '#ffffff');
    } else if (i === 7) {
        // waiting in the deep tunnels, watching from the ledges as you go by
        cutSky(ctx, '#1a1a24', '#0a0a10');
        rrect(ctx, 560, 90, 300, 30, 6, '#3a3a46');
        cutDog(ctx, 700, 82, 2.4, time, { old: true, facing: Math.PI });
        cutParty(ctx, 340, 410, 0.7, time, { list: ['hero', 'dog', 'dana', 'lizard'], young: true });
        ctx.globalCompositeOperation = 'lighter'; circle(ctx, 700, 60, 30, 'rgba(255,170,60,0.15)'); ctx.globalCompositeOperation = 'source-over';
    } else {
        // the sky turns blue... and he walks home
        drawSunnyStreet(ctx, time);
        drawHouse(ctx, 620, 180, 260, 140, '#e8c98a', '#c0392b', true);
        cutDog(ctx, 200 + ((time * 40) % 400), 400, 2.4, time, { old: true, facing: 0, moving: true });
    }
}
function drawReunionCut(ctx, time) {
    const i = Dialog.i;
    drawSunnyStreet(ctx, time);
    drawHouse(ctx, 520, 160, 340, 170, '#e8c98a', '#c0392b', true);
    cutPerson(ctx, 'hero', 380, 430, 2.6, 0);
    cutDog(ctx, i === 0 ? 690 : 430, i === 0 ? 340 : 350 - Math.abs(Math.sin(time * 8)) * 8, 3, time, { old: true, facing: Math.PI });
    if (i >= 1) for (let k = 0; k < 4; k++) outlinedText(ctx, '♥', 400 + Math.sin(time * 2 + k * 2) * 70, 250 - ((time * 40 + k * 30) % 100), 20, '#ff8fa3');
}
function drawTheEndCut(ctx, time) {
    cutSky(ctx, '#0a0a28', '#2a1a40');
    for (let k = 0; k < 90; k++) circle(ctx, (k * 137) % VIEW_W, (k * 59) % 300, (k % 3) * 0.6 + 0.7, `rgba(255,255,255,${0.5 + Math.sin(time * 2 + k) * 0.4})`);
    ctx.fillStyle = '#2a4a2a'; ctx.fillRect(0, 340, VIEW_W, 110);
    rrect(ctx, 200, 360, 560, 40, 8, '#8a6a44');                 // the long picnic table
    for (let k = 0; k < 8; k++) circle(ctx, 240 + k * 70, 370, 9, ['#ffe066', '#ff8fa3', '#b6ff9e', '#ff9f1c'][k % 4]);
    cutParty(ctx, VIEW_W / 2, 350, 0.75, time, { list: ['granny', 'bunnygirl', 'dana', 'lizard', 'jupiter', 'doc', 'president', 'minicop'] });
    cutPerson(ctx, 'hero', 480, 440, 1.8, -Math.PI / 2);
    cutDog(ctx, 520, 440, 2, time, { old: true, facing: Math.PI });
    if (Dialog.i >= 10) outlinedText(ctx, 'z', 545, 400 - ((time * 20) % 20), 14, '#ffffff');
    if (Dialog.i >= 11) outlinedText(ctx, 'THE END', VIEW_W / 2, 120, 54, '#ffb347');
}

// ---- after THE DICE: it bursts into bubbles... and every bubble has a moment of history inside ----
function drawMoment(ctx, kind, x, y, r, time) {
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip();
    const s = r / 40;
    if (kind === 0) {          // a BIRTHDAY (cake + candles)
        ctx.fillStyle = '#ffe9f0'; ctx.fillRect(x - r, y - r, r * 2, r * 2);
        rrect(ctx, x - 22 * s, y - 2 * s, 44 * s, 22 * s, 4 * s, '#ff8fa3'); rrect(ctx, x - 22 * s, y - 6 * s, 44 * s, 8 * s, 3 * s, '#ffffff');
        for (let k = -1; k <= 1; k++) { ctx.fillStyle = '#7fd3ff'; ctx.fillRect(x + k * 12 * s - 1.5 * s, y - 18 * s, 3 * s, 12 * s); circle(ctx, x + k * 12 * s, y - 21 * s + Math.sin(time * 12 + k) * s, 3 * s, '#ffb347'); }
    } else if (kind === 1) {   // a RAINY DAY
        ctx.fillStyle = '#8aa0b8'; ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ellipse(ctx, x, y - 10 * s, 26 * s, 12 * s, '#e8eef5'); ellipse(ctx, x - 14 * s, y - 6 * s, 14 * s, 10 * s, '#e8eef5');
        for (let k = 0; k < 6; k++) { const yy = y + ((time * 60 + k * 17) % (30 * s)); ctx.fillStyle = '#4a7aff'; ctx.fillRect(x - 20 * s + k * 8 * s, yy, 2 * s, 6 * s); }
    } else if (kind === 2) {   // somebody's very first STEP
        ctx.fillStyle = '#fff6d0'; ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.save(); ctx.translate(x, y + 20 * s); ctx.scale(s * 0.8, s * 0.8); drawPerson(ctx, 0, 0, { skin: '#f2c18d', hair: '#e8c15a', hairStyle: 'short', outfit: 'hoodie', shirt: '#b6ff9e', accent: '#ffffff', pants: '#b6ff9e', shoes: '#ffffff', hat: 'none' }, { facing: 0, moving: true, walkT: time, noShadow: true }); ctx.restore();
        outlinedText(ctx, '!', x + 16 * s, y - 18 * s, 14 * s, '#ffb347');
    } else if (kind === 3) {   // a STAR, falling
        ctx.fillStyle = '#14143a'; ctx.fillRect(x - r, y - r, r * 2, r * 2);
        for (let k = 0; k < 6; k++) circle(ctx, x - r + (k * 37) % (r * 2), y - r + (k * 23) % (r * 2), 1.2 * s, '#ffffff');
        const q = (time * 0.6) % 1; ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(x - 24 * s + q * 40 * s, y - 20 * s + q * 30 * s); ctx.lineTo(x - 34 * s + q * 40 * s, y - 28 * s + q * 30 * s); ctx.stroke(); circle(ctx, x - 24 * s + q * 40 * s, y - 20 * s + q * 30 * s, 3 * s, '#ffffff');
    } else if (kind === 4) {   // a SEED, landing... and sprouting
        ctx.fillStyle = '#cfe8ff'; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.fillStyle = '#6a4a2a'; ctx.fillRect(x - r, y + 14 * s, r * 2, r);
        const g = Math.abs(Math.sin(time * 0.8)); ctx.strokeStyle = '#3a8a3a'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(x, y + 14 * s); ctx.lineTo(x, y + 14 * s - g * 24 * s); ctx.stroke(); ellipse(ctx, x + 6 * s, y + 14 * s - g * 22 * s, 7 * s * g, 3 * s * g, '#6fdc5a');
    } else if (kind === 5) {   // a PUPPY, in a yard (with a flame on the tip of his tail...)
        ctx.fillStyle = '#9be7a0'; ctx.fillRect(x - r, y - r, r * 2, r * 2);
        cutDog(ctx, x, y + 10 * s, s * 1.1, time, { facing: Math.PI, id: 'bubble' });
    } else if (kind === 7) {   // the ANCIENT CARVERS, scratching the fire dog onto the cave wall
        ctx.fillStyle = '#4a4a56'; ctx.fillRect(x - r, y - r, r * 2, r * 2);
        drawCarving(ctx, x - 26 * s, y - 30 * s, 40 * s, 0, 'rgba(255,220,170,0.9)');
        ctx.save(); ctx.translate(x + 16 * s, y + 28 * s); ctx.scale(s * 0.75, s * 0.75); drawPerson(ctx, 0, 0, ANCIENT_LOOK, { facing: Math.PI, noShadow: true }); ctx.restore();
        if (Math.sin(time * 10) > 0.3) circle(ctx, x - 2 * s, y - 6 * s, 2 * s, '#ffe8c0');
    } else {                   // STEVE'S birthday: baby Steve and his present, a rock named Gerald
        ctx.fillStyle = '#d8f0c8'; ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.save(); ctx.translate(x - 12 * s, y + 18 * s); ctx.scale(s * 0.7, s * 0.7); drawLizard(ctx, 0, 0, { facing: Math.PI / 2 }, time); ctx.restore();
        ellipse(ctx, x + 18 * s, y + 16 * s, 12 * s, 9 * s, '#8a8a94'); circle(ctx, x + 14 * s, y + 13 * s, 1.6 * s, '#1b1b1b'); circle(ctx, x + 21 * s, y + 13 * s, 1.6 * s, '#1b1b1b');
        outlinedText(ctx, 'GERALD', x + 18 * s, y - 2 * s, 8 * s, '#ffffff');
        for (let k = 0; k < 5; k++) circle(ctx, x - 30 * s + k * 15 * s, y - 26 * s, 3 * s, ['#ff8fa3', '#ffe066', '#7fd3ff'][k % 3]);
    }
    ctx.restore();
    // the bubble itself: shiny edge + a little highlight
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
    ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `hsla(${(time * 90 + x) % 360},90%,70%,0.5)`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r - 3, 0, 7); ctx.stroke(); ctx.globalCompositeOperation = 'source-over';
    ellipse(ctx, x - r * 0.4, y - r * 0.45, r * 0.22, r * 0.12, 'rgba(255,255,255,0.7)');
}
function drawDiceBubblesCut(ctx, time) {
    const i = Dialog.i;
    // the swirl, slowing down as it goes
    const slow = Math.max(0.15, 1 - i * 0.1);
    for (let y = 0; y < CUT_H; y += 30) { ctx.fillStyle = `hsl(${(time * 50 * slow + y) % 360},${45 - i * 3}%,${20 + i}%)`; ctx.fillRect(0, y, VIEW_W, 30); }
    if (i <= 2) {
        // the dice, wobbling, its dots blinking out one by one
        const wob = Math.sin(time * 14) * 0.12 * (3 - i);
        const n = i === 0 ? 1 + (Math.floor(time * 2) % 6) : 1;
        drawDie(ctx, VIEW_W / 2, 230, 170, n, wob, false, time);
        if (i >= 1) { ctx.fillStyle = `rgba(0,0,0,${0.2 + Math.sin(time * 6) * 0.1})`; ctx.beginPath(); ctx.arc(VIEW_W / 2, 230, 100, 0, 7); ctx.fill(); }
    } else {
        // the BUBBLES: every one a moment from all of history, floating up and away
        const kinds = [0, 7, 1, 2, 3, 5, 4, 7, 1, 3];
        for (let k = 0; k < kinds.length; k++) {
            const up = ((time * (18 + k * 3) + k * 70) % 560);
            const x = 80 + ((k * 97) % 800) + Math.sin(time + k) * 20, y = 480 - up;
            drawMoment(ctx, kinds[k], x, y, 26 + (k % 3) * 8, time);
        }
        // Steve's bubble, big and close (he poked it)
        if (i === 4 || i === 5) drawMoment(ctx, 6, VIEW_W / 2 + 120, 210 + Math.sin(time * 2) * 6, 80, time);
        cutParty(ctx, VIEW_W / 2 - 140, 440, 0.8, time, { list: ['hero', 'dog', 'dana', 'lizard', 'jupiter', 'doc', 'president'], facing: -Math.PI / 2 });
        // ...and at the very end, a door of light, into a long time ago
        if (i >= 8) { const g = ctx.createRadialGradient(VIEW_W / 2, 200, 10, VIEW_W / 2, 200, 260); g.addColorStop(0, 'rgba(255,250,230,0.95)'); g.addColorStop(1, 'rgba(255,250,230,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, CUT_H); }
    }
}

// WHY the sky cracked: the core, yanked up out of the ground... and every clock freezing at 7:42.
// (Doc sees a GYROSCOPE. Jupiter sees a HEART. Same core.)
function drawCoreYankCut(ctx, time, i) {
    const W = VIEW_W;
    const g = ctx.createLinearGradient(0, 0, 0, CUT_H); g.addColorStop(0, '#ff8a3a'); g.addColorStop(0.45, '#5a2a1a'); g.addColorStop(1, '#1a0e0a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, CUT_H);
    // the ground, in layers (a slice of the whole world)
    for (let L = 0; L < 4; L++) { ctx.fillStyle = ['#5a4630', '#4a3a28', '#3a2e22', '#2a2018'][L]; ctx.fillRect(0, 200 + L * 62, W, 62); }
    // the hole the core left behind
    ctx.fillStyle = '#05040a'; ctx.beginPath(); ctx.ellipse(W / 2, 360, 90, 60, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#05040a'; ctx.fillRect(W / 2 - 40, 200, 80, 160);
    // the core, being lifted UP by the Shades, out of the ground and into the sky
    const lift = 60 + Math.sin(time * 1.5) * 8;
    const cy = 140 - lift * 0.3;
    for (let k = -2; k <= 2; k++) if (k) { ctx.globalAlpha = 0.85; ctx.save(); ctx.translate(W / 2 + k * 70, cy + 60 + Math.abs(k) * 10); ctx.scale(1.2, 1.2); drawPerson(ctx, 0, 0, SHADE_LOOK, { facing: -Math.PI / 2, glowEyes: true, noShadow: true }); ctx.restore(); ctx.globalAlpha = 1; }
    ctx.globalCompositeOperation = 'lighter';
    const cg = ctx.createRadialGradient(W / 2, cy, 5, W / 2, cy, 90); cg.addColorStop(0, '#fff6d0'); cg.addColorStop(0.5, '#ff9f1c'); cg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(W / 2, cy, 90, 0, 7); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    // Doc's way of seeing it: a spinning GYROSCOPE (rings around the core)
    if (i === 3 || i === 5) for (let r = 0; r < 3; r++) { ctx.strokeStyle = `rgba(127,211,255,${0.8 - r * 0.2})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(W / 2, cy, 70 + r * 6, 22 + r * 4, time * (1 + r * 0.6) + r, 0, 7); ctx.stroke(); }
    // Jupiter's way of seeing it: the HEART of the world, keeping the clocks wound
    if (i === 4 || i === 6) { const b = 1 + Math.sin(time * 6) * 0.08; ctx.save(); ctx.translate(W / 2, cy); ctx.scale(b, b); ctx.fillStyle = 'rgba(255,140,200,0.85)'; ctx.beginPath(); ctx.moveTo(0, 26); ctx.bezierCurveTo(-60, -10, -30, -55, 0, -24); ctx.bezierCurveTo(30, -55, 60, -10, 0, 26); ctx.fill(); ctx.restore(); for (let k = 0; k < 8; k++) { const a = time * 0.5 + k * 0.785; outlinedText(ctx, '✦', W / 2 + Math.cos(a) * 100, cy + Math.sin(a) * 40, 14, '#d8b4ff'); } }
    // the clocks of the world, all frozen at 7:42
    for (const [x, y] of [[110, 110], [850, 120], [180, 300], [780, 300]]) { drawClockFace(ctx, x, y, 34, '#5a3a22'); outlinedText(ctx, '7:42', x, y + 50, 13, '#ffe066'); }
    // and the crack, running back... down... to where it all began
    if (i >= 7) { ctx.strokeStyle = `rgba(230,200,255,${0.6 + Math.sin(time * 4) * 0.3})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(W / 2 - 300, 20); ctx.lineTo(W / 2 - 120, 90); ctx.lineTo(W / 2 - 30, 200); ctx.lineTo(W / 2 + 10, 300); ctx.lineTo(W / 2 - 5, 420); ctx.stroke(); outlinedText(ctx, 'back... to the beginning', W / 2 + 140, 400, 14, '#e8d8ff'); }
    if (i === 3 || i === 5) outlinedText(ctx, 'DOC: a gyroscope', W / 2, 30, 16, '#7fd3ff');
    if (i === 4 || i === 6) outlinedText(ctx, 'JUPITER: the heart of the world', W / 2, 30, 16, '#d8b4ff');
}


// ---- the first night home: your room, real stars... and an EMPTY little dog bed ----
function drawBedroom(ctx, time, o = {}) {
    ctx.fillStyle = o.morning ? '#e8d8b8' : '#2a2a48'; ctx.fillRect(0, 0, VIEW_W, CUT_H);
    ctx.fillStyle = o.morning ? '#c9a87a' : '#3a2a3a'; ctx.fillRect(0, 340, VIEW_W, 110);
    // the window
    rrect(ctx, 560, 50, 260, 200, 8, '#5a3a24');
    ctx.save(); ctx.beginPath(); ctx.rect(574, 64, 232, 172); ctx.clip();
    const sky = ctx.createLinearGradient(0, 64, 0, 236);
    if (o.morning) { sky.addColorStop(0, '#7fc8ff'); sky.addColorStop(1, '#d8f0ff'); } else { sky.addColorStop(0, '#0a0a28'); sky.addColorStop(1, '#2a2a58'); }
    ctx.fillStyle = sky; ctx.fillRect(574, 64, 232, 172);
    if (!o.morning) for (let k = 0; k < 30; k++) circle(ctx, 580 + (k * 71) % 224, 70 + (k * 37) % 160, (k % 3) * 0.5 + 0.8, `rgba(255,255,255,${0.5 + Math.sin(time * 2 + k) * 0.4})`);
    else { ellipse(ctx, 650, 120, 40, 14, '#ffffff'); ellipse(ctx, 740, 150, 30, 10, '#ffffff'); }
    if (o.tree !== undefined) { const g = o.tree; ctx.fillStyle = '#6a4a2a'; ctx.fillRect(680, 236 - 60 - g * 60, 14, 60 + g * 60); circle(ctx, 687, 236 - 70 - g * 70, 26 + g * 34, o.treeColor || '#4a8a3a'); }
    ctx.restore();
    ctx.fillStyle = '#5a3a24'; ctx.fillRect(686, 50, 8, 200); ctx.fillRect(560, 146, 260, 8);
    // the bed
    rrect(ctx, 80, 270, 360, 120, 12, '#6a4a2a'); rrect(ctx, 90, 260, 340, 60, 10, o.morning ? '#9be7ff' : '#5a6a9a'); rrect(ctx, 96, 256, 80, 34, 10, '#f4f1ea');
    // Sparky's little bed, at the foot of the big one
    ellipse(ctx, 490, 390, 70, 26, '#c0392b'); ellipse(ctx, 490, 384, 52, 16, '#e8c98a');
}
function drawHomeSleepCut(ctx, time) {
    const i = Dialog.i;
    if (i === 4) {
        // ...far, far away, and long, long ago: a tiny fire. And a dog, keeping it warm.
        cutSky(ctx, '#1a0e08', '#2a1408');
        const g = ctx.createRadialGradient(VIEW_W / 2, 330, 5, VIEW_W / 2, 330, 160); g.addColorStop(0, '#fff1b8'); g.addColorStop(0.4, '#ff9f1c'); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(VIEW_W / 2, 330, 160, 0, 7); ctx.fill();
        cutDog(ctx, VIEW_W / 2 - 120, 330, 2.6, time, { facing: 0 });
        outlinedText(ctx, 'far, far away... and long, long ago', VIEW_W / 2, 60, 16, '#ffd27a');
        return;
    }
    drawBedroom(ctx, time);
    // you, in bed, looking at the window
    ctx.save(); ctx.translate(170, 290); ctx.rotate(-Math.PI / 2); ctx.scale(1.6, 1.6); drawPerson(ctx, 0, 0, game.progress.look, { facing: Math.PI / 2, noShadow: true }); ctx.restore();
    rrect(ctx, 180, 270, 250, 50, 10, '#7a8aba');
    if (i >= 2) outlinedText(ctx, '...', 200, 230, 18, '#ffffff');
    if (i === 1) outlinedText(ctx, '(empty)', 490, 350, 14, '#c9b8a8');
}
// ---- YEARS LATER (a little picture for every line) ----
function drawYearsLaterCut(ctx, time) {
    const i = Dialog.i;
    if (i === 0) { ctx.fillStyle = '#0a0a14'; ctx.fillRect(0, 0, VIEW_W, CUT_H); outlinedText(ctx, 'YEARS LATER...', VIEW_W / 2, CUT_H / 2 - 20, 48, '#ffe066'); return; }
    if (i === 1) {
        // the tree outside the window: growing, season after season
        const k = (time * 0.25) % 1, seasons = ['#6fdc5a', '#3a8a3a', '#e8822a', '#e8eef5'];
        drawBedroom(ctx, time, { morning: true, tree: Math.min(1, time * 0.05 % 1.2), treeColor: seasons[Math.floor(time * 1.2) % 4] });
        outlinedText(ctx, ['spring', 'summer', 'fall', 'winter'][Math.floor(time * 1.2) % 4], 690, 30, 18, '#5a3a22');
        return;
    }
    if (i === 2) {
        drawSunnyStreet(ctx, time);
        for (let k = 0; k < 5; k++) drawHouse(ctx, 40 + k * 190, 200 - (k % 2) * 20, 150, 120, ['#c9d4e8', '#f2d0d0', '#d4e8c9', '#e8c98a', '#e8d8f0'][k], ['#5a5a7a', '#7a4a3a', '#3a5a4a', '#c0392b', '#6a4a8a'][k]);
        for (let k = 0; k < 6; k++) cutPerson(ctx, ['trainkid', 'capcit3', 'hometown1', 'ottoTalk' in STORY ? 'otto' : 'trainkid', 'bunnygirl', 'hometown2'][k] || 'trainkid', 100 + k * 150, 430 - Math.abs(Math.sin(time * 5 + k)) * 10, 1.4, Math.PI / 2);
        return;
    }
    if (i === 3) {   // Chief Dana (Brickley hands her his cap)
        cutSky(ctx, '#7fc8ff', '#d8f0ff'); ctx.fillStyle = '#9a9aa6'; ctx.fillRect(0, 330, VIEW_W, 120);
        rrect(ctx, 260, 80, 440, 180, 8, '#3a4a6a'); outlinedText(ctx, 'POLICE', 480, 120, 34, '#ffe066');
        cutPerson(ctx, 'chief', 380, 430, 2.4, 0); cutPerson(ctx, 'dana', 560, 430, 2.4, Math.PI);
        ctx.fillStyle = '#16233d'; ctx.beginPath(); ctx.arc(470, 300, 16, Math.PI, 0); ctx.fill(); ctx.fillRect(452, 298, 36, 6); circle(ctx, 470, 292, 4, '#ffe066');
        outlinedText(ctx, 'CHIEF DANA', 480, 30, 22, '#ffe066'); return;
    }
    if (i === 4) {   // Jupiter's magic school (the clocks tick again)
        ctx.fillStyle = '#5a3a3a'; ctx.fillRect(0, 0, VIEW_W, CUT_H); ctx.fillStyle = '#8a6a5a'; ctx.fillRect(0, 330, VIEW_W, 120);
        drawClockFace(ctx, 160, 110, 50, '#5a3a22'); drawClockFace(ctx, 800, 110, 50, '#5a3a22');
        rrect(ctx, 330, 60, 300, 50, 8, '#2b2b40'); outlinedText(ctx, 'JUPITER\'S SCHOOL OF MAGIC', 480, 85, 16, '#d8b4ff');
        cutPerson(ctx, 'jupiter', 480, 410, 2.6, Math.PI / 2);
        for (let k = 0; k < 4; k++) cutPerson(ctx, ['trainkid', 'capcit3', 'bunnygirl', 'hometown1'][k], 200 + k * 190 + (k > 1 ? 40 : 0), 440, 1.3, -Math.PI / 2);
        for (let k = 0; k < 8; k++) outlinedText(ctx, '✦', 480 + Math.cos(time * 2 + k) * 120, 260 + Math.sin(time * 2 + k) * 40, 14, '#d8b4ff');
        return;
    }
    if (i === 5) {   // Doc's lab (MINICOP keeps it tidy)
        ctx.fillStyle = '#e8eef5'; ctx.fillRect(0, 0, VIEW_W, CUT_H); ctx.fillStyle = '#c9d4e8'; ctx.fillRect(0, 330, VIEW_W, 120);
        rrect(ctx, 300, 40, 360, 200, 8, '#7fc8ff'); ellipse(ctx, 400, 100, 40, 14, '#ffffff');
        rrect(ctx, 120, 280, 240, 60, 6, '#8a8a94'); for (let k = 0; k < 4; k++) rrect(ctx, 140 + k * 50, 250, 16, 34, 4, ['#7fffb0', '#ff8fa3', '#ffe066', '#7fd3ff'][k]);
        cutPerson(ctx, 'doc', 480, 430, 2.4, 0); drawMiniCop(ctx, 640, 432, 2, time, Math.sin(time * 3) > 0.7);
        outlinedText(ctx, '"wow."', 480, 280, 16, '#5a5a64'); return;
    }
    if (i === 6) {   // Steve's tunnel tours (mostly the snack bar)
        ctx.fillStyle = '#3a2e24'; ctx.fillRect(0, 0, VIEW_W, CUT_H); ctx.fillStyle = '#5a4630'; ctx.fillRect(0, 330, VIEW_W, 120);
        rrect(ctx, 560, 120, 320, 160, 8, '#8a5a3a'); outlinedText(ctx, 'SNACK BAR', 720, 150, 22, '#ffe066');
        cutLizard(ctx, 420, 420, 2.6, time, Math.PI / 2); rrect(ctx, 400, 330, 70, 22, 4, '#c0392b'); outlinedText(ctx, 'TOUR GUIDE', 435, 341, 9, '#ffffff');
        for (let k = 0; k < 4; k++) cutPerson(ctx, ['hometown1', 'hometown2', 'trainmom', 'trainkid'][k], 120 + k * 60, 440, 1.3, 0);
        return;
    }
    if (i === 7) {   // President Grandly: still the President. Still does a backflip at every speech.
        cutSky(ctx, '#7fc8ff', '#d8f0ff'); rrect(ctx, 330, 300, 300, 60, 8, '#1f2a48'); outlinedText(ctx, '★', 480, 330, 26, '#ffe066');
        ctx.save(); ctx.translate(480, 250 - Math.abs(Math.sin(time * 3)) * 60); ctx.rotate(time * 6); ctx.scale(2.2, 2.2); drawPerson(ctx, 0, 0, PRESIDENT_LOOK, { noShadow: true }); ctx.restore();
        for (let k = 0; k < 6; k++) outlinedText(ctx, '👏', 120 + k * 150, 420, 22, '#ffffff');
        return;
    }
    // ...and YOU grew up
    cutSky(ctx, '#ffd9a0', '#ffb347');
    const xs = [220, 400, 600];
    xs.forEach((x, k) => {
        ctx.globalAlpha = 0.4 + k * 0.3;
        const look = k < 2 ? game.progress.look : { ...game.progress.look, grown: true };
        ctx.save(); ctx.translate(x, 430); ctx.scale(1.6 + k * 0.5, 1.6 + k * 0.5); drawPerson(ctx, 0, 0, look, { facing: Math.PI / 2, noShadow: true }); ctx.restore();
    });
    ctx.globalAlpha = 1;
    outlinedText(ctx, '→', 310, 330, 30, '#7a4a2a'); outlinedText(ctx, '→', 500, 330, 30, '#7a4a2a');
}
// ---- a quiet morning, years later... *scratch scratch*... the DOORSTEP ----
function drawDoorstepCut(ctx, time) {
    const i = Dialog.i;
    if (i <= 1) {   // a quiet morning in the kitchen (and, upstairs, the little bed is still there)
        if (i === 1) { drawBedroom(ctx, time, { morning: true, tree: 1 }); return; }
        ctx.fillStyle = '#e8d8b8'; ctx.fillRect(0, 0, VIEW_W, CUT_H); ctx.fillStyle = '#c9a87a'; ctx.fillRect(0, 340, VIEW_W, 110);
        rrect(ctx, 100, 220, 300, 120, 6, '#8a6a44'); rrect(ctx, 260, 180, 60, 40, 8, '#c0392b');     // the stove + the kettle
        for (let k = 0; k < 4; k++) { ctx.globalAlpha = 0.4; circle(ctx, 300 + k * 6, 170 - k * 18 - (time * 30) % 20, 8 + k * 3, '#ffffff'); ctx.globalAlpha = 1; }
        cutPerson(ctx, 'hero', 520, 430, 2.4, Math.PI);
        rrect(ctx, 700, 100, 160, 240, 6, '#6a4a2a'); circle(ctx, 840, 230, 6, '#c9a24a');                 // the front door
        return;
    }
    // the front door, from the inside...
    ctx.fillStyle = '#e8d8b8'; ctx.fillRect(0, 0, VIEW_W, CUT_H); ctx.fillStyle = '#c9a87a'; ctx.fillRect(0, 340, VIEW_W, 110);
    const open = i >= 5 ? Math.min(1, (i - 4) * 0.6) : 0;
    rrect(ctx, 360, 60, 240, 300, 6, '#3a2a1a');
    if (open > 0) {
        // sunlight, the porch... and HIM
        const g = ctx.createLinearGradient(0, 60, 0, 360); g.addColorStop(0, '#7fc8ff'); g.addColorStop(1, '#d8f0ff'); ctx.fillStyle = g; ctx.fillRect(366, 66, 228, 290);
        ctx.fillStyle = '#7fc45a'; ctx.fillRect(366, 280, 228, 76); ctx.fillStyle = '#a07a52'; ctx.fillRect(366, 330, 228, 26);
        if (i >= 6) { cutDog(ctx, 480, 330, 3.2, time, { old: true, facing: Math.PI }); if (i >= 8) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, 480 - 56, 268, 10 + Math.sin(time * 10) * 2, 'rgba(255,170,60,0.7)'); ctx.globalCompositeOperation = 'source-over'; } }
    }
    const w = 228 * (1 - open);
    rrect(ctx, 366, 66, w, 290, 4, '#6a4a2a'); if (w > 20) circle(ctx, 366 + w - 16, 220, 6, '#c9a24a');
    if (i === 2 || i === 4) outlinedText(ctx, '*scratch scratch*', 480, 40, 18, '#5a3a22');
    cutPerson(ctx, 'hero', i >= 5 ? 250 : 200, 440, 2.6, 0);
}
