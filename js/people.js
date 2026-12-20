// ============================================================
//  PEOPLE.JS - how every person in the game gets drawn
//
//  You, the police, robbers, the Shades, the shopkeeper...
//  they ALL use drawPerson(). A "look" says what they wear:
//
//    skin, hair, hairStyle, outfit, shirt, accent, pants,
//    shoes, hat, mask, mustache, glasses
//
//  Also in here: talking characters (NPCs) and flying things
//  (police shots and Shade magic orbs).
// ============================================================

// ---------- MOUTHS (everybody gets one!) ----------
// kind: 'smile' (default), 'grin' (big open smile), 'frown', 'grr' (angry teeth), 'o' (surprised), 'flat'
function drawMouth(ctx, x, y, w, kind = 'smile', color = '#5a2a2a') {
    ctx.save();
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = Math.max(1.3, w * 0.36); ctx.lineCap = 'round';
    ctx.beginPath();
    if (kind === 'smile') { ctx.arc(x, y - w * 0.55, w, 0.35 * Math.PI - 0.1, 0.65 * Math.PI + 0.1); ctx.stroke(); }
    else if (kind === 'frown') { ctx.arc(x, y + w * 0.75, w, 1.3 * Math.PI, 1.7 * Math.PI); ctx.stroke(); }
    else if (kind === 'smirk') { ctx.moveTo(x - w * 0.7, y + w * 0.1); ctx.quadraticCurveTo(x + w * 0.2, y + w * 0.35, x + w * 0.85, y - w * 0.4); ctx.stroke(); }
    else if (kind === 'tongue') {
        ctx.arc(x, y - w * 0.55, w, 0.3 * Math.PI, 0.7 * Math.PI); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(x + w * 0.25, y + w * 0.55, w * 0.42, w * 0.55, 0, 0, Math.PI * 2); ctx.fillStyle = '#ff6f8a'; ctx.fill();
    }
    else if (kind === 'flat') { ctx.moveTo(x - w * 0.6, y); ctx.lineTo(x + w * 0.6, y); ctx.stroke(); }
    else if (kind === 'o') { ctx.ellipse(x, y, w * 0.38, w * 0.48, 0, 0, Math.PI * 2); ctx.fill(); }
    else if (kind === 'grin') {
        ctx.moveTo(x - w, y - w * 0.2); ctx.quadraticCurveTo(x, y + w * 1.3, x + w, y - w * 0.2); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x - w * 0.7, y - w * 0.15, w * 1.4, w * 0.3);
    } else if (kind === 'fangs' || kind === 'jaws') {
        // a MONSTER mouth: wide, dark, wobbly... with teeth
        const h = kind === 'jaws' ? w * 0.9 : w * 0.75;
        ctx.moveTo(x - w, y - h * 0.35);
        ctx.quadraticCurveTo(x, y - h * 0.1, x + w, y - h * 0.35);
        ctx.quadraticCurveTo(x + w * 0.6, y + h, x, y + h);
        ctx.quadraticCurveTo(x - w * 0.6, y + h, x - w, y - h * 0.35);
        ctx.fillStyle = '#2a0a12'; ctx.fill();
        ctx.lineWidth = Math.max(1, w * 0.18); ctx.strokeStyle = color; ctx.stroke();
        ellipse(ctx, x, y + h * 0.65, w * 0.38, h * 0.22, '#c2455a');                        // tongue
        ctx.fillStyle = '#fffbe8';
        const fang = (fx, fy, fw, fl, up) => { ctx.beginPath(); ctx.moveTo(fx - fw, fy); ctx.lineTo(fx + fw, fy); ctx.lineTo(fx, fy + (up ? -fl : fl)); ctx.closePath(); ctx.fill(); };
        if (kind === 'fangs') {                                                                 // two big pointy fangs
            fang(x - w * 0.5, y - h * 0.3, w * 0.2, h * 0.85, false);
            fang(x + w * 0.5, y - h * 0.3, w * 0.2, h * 0.85, false);
        } else {                                                                                // jagged teeth top AND bottom
            for (let i = 0; i < 4; i++) fang(x - w * 0.72 + i * w * 0.48, y - h * 0.26, w * 0.2, h * 0.5, false);
            for (let i = 0; i < 3; i++) fang(x - w * 0.48 + i * w * 0.48, y + h * 0.88, w * 0.18, h * 0.42, true);
        }
    } else if (kind === 'grr') {
        ctx.rect(x - w, y - w * 0.35, w * 2, w * 0.7); ctx.fill();
        ctx.fillStyle = '#ffffff';
        for (let i = 0; i < 3; i++) { const tx = x - w + (i + 0.5) * (w * 2 / 3); ctx.beginPath(); ctx.moveTo(tx - w * 0.28, y - w * 0.35); ctx.lineTo(tx + w * 0.28, y - w * 0.35); ctx.lineTo(tx, y + w * 0.1); ctx.fill(); }
    }
    ctx.restore();
}

function drawPerson(ctx, x, y, look, o = {}) {
    if (look.grown && !o._grown) {          // a grown-up: the same person, just bigger
        ctx.save(); ctx.translate(x, y + 13); ctx.scale(1.18, 1.18); drawPerson(ctx, 0, -13, look, { ...o, _grown: true }); ctx.restore(); return;
    }
    if (look.art && rafArtReady(look.art)) {         // drawn straight from one of RAF'S DRAWINGS (js/raf_art.js)
        const st = o.moving ? Math.abs(Math.sin((o.walkT || 0) * 14)) : 0;
        if (!o.noShadow) ellipse(ctx, x, y + 13, 15, 5, 'rgba(0,0,0,0.35)');
        const [w, h] = RAF_ART_SIZE[look.art], u = (look.artH || 64) / h;
        drawRafArt(ctx, look.art, x, y + 13 - st * 2 + (o.lift || 0), u, w / 2, h);
        return;
    }
    const facing = o.facing === undefined ? Math.PI / 2 : o.facing;
    const step = o.moving ? Math.sin((o.walkT || 0) * 14) : 0;
    const bob = -Math.abs(step) * 2 + (o.lift || 0);
    const fx = Math.cos(facing), fy = Math.sin(facing);
    const away = fy < -0.6;
    const outfit = look.outfit || 'tee';
    const shirt = look.shirt, accent = look.accent || '#ffd23f';

    if (!o.noShadow) ellipse(ctx, x, y + 13, 13, 5, 'rgba(0,0,0,0.35)');

    // ---- a cape goes BEHIND you (unless you're walking away) ----
    const drawCape = () => {
        const sway = Math.sin((o.walkT || 0) * 7) * (o.moving ? 3 : 1);
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.moveTo(x - 10, y - 10 + bob); ctx.lineTo(x + 10, y - 10 + bob);
        ctx.lineTo(x + 14 + sway, y + 13); ctx.lineTo(x - 14 + sway, y + 13);
        ctx.closePath(); ctx.fill();
    };
    if (outfit === 'cape' && !away) drawCape();

    // ---- legs ----
    if (outfit === 'robe') {
        ctx.fillStyle = shirt;
        ctx.beginPath();
        ctx.moveTo(x - 9, y - 2 + bob); ctx.lineTo(x + 9, y - 2 + bob);
        ctx.lineTo(x + 13, y + 12 + bob); ctx.lineTo(x - 13, y + 12 + bob);
        ctx.closePath(); ctx.fill();
    } else {
        ctx.fillStyle = look.pants;
        ctx.fillRect(x - 7, y + 2 + step * 2, 5, 9);
        ctx.fillRect(x + 2, y + 2 - step * 2, 5, 9);
        ctx.fillStyle = look.shoes || '#1b1b1b';
        ctx.fillRect(x - 8, y + 10 + step * 2, 7, 4);
        ctx.fillRect(x + 1, y + 10 - step * 2, 7, 4);
    }

    // ---- body (the outfit) ----
    const by = y - 10 + bob;
    const body = outfit === 'armor' ? '#aeb8c4' : shirt;
    rrect(ctx, x - 10, by, 20, 16, 5, body);
    switch (outfit) {
        case 'tee2': {        // a two-color tee: left half Outfit color, right half Extra color (sleeves swap)
            ctx.save(); ctx.beginPath(); ctx.rect(x, by, 11, 16); ctx.clip(); rrect(ctx, x - 10, by, 20, 16, 5, accent); ctx.restore();
            ctx.fillStyle = accent; ctx.fillRect(x - 10, by + 2, 3, 4); ctx.fillStyle = shirt; ctx.fillRect(x + 7, by + 2, 3, 4);
            ctx.fillStyle = shadeColor(shirt, -30); ctx.fillRect(x - 4, by, 8, 2);   // collar
            break;
        }
        case 'hoodie':
            rrect(ctx, x - 6, by + 9, 12, 5, 2, shadeColor(shirt, -30));
            ctx.fillStyle = accent;
            ctx.fillRect(x - 3, by + 1, 1.5, 6); ctx.fillRect(x + 2, by + 1, 1.5, 6);
            break;
        case 'jacket':
            ctx.fillStyle = accent; ctx.fillRect(x - 3, by, 6, 16);
            ctx.fillStyle = shadeColor(shirt, -35); ctx.fillRect(x - 4, by, 1.5, 16); ctx.fillRect(x + 2.5, by, 1.5, 16);
            break;
        case 'armor':
            ctx.fillStyle = '#8a95a3'; ctx.fillRect(x - 10, by + 7, 20, 2);
            circle(ctx, x, by + 4, 3, accent);
            circle(ctx, x - 10, by + 2, 4.5, '#d3dbe4'); circle(ctx, x + 10, by + 2, 4.5, '#d3dbe4');
            break;
        case 'cape':
            circle(ctx, x - 6, by + 1, 2, '#ffd23f'); circle(ctx, x + 6, by + 1, 2, '#ffd23f');
            break;
        case 'uniform':
            ctx.fillStyle = '#111'; ctx.fillRect(x - 10, by + 11, 20, 3);
            circle(ctx, x - 4, by + 5, 2.6, '#ffd23f');
            break;
        case 'stripes':
            ctx.fillStyle = '#222';
            for (let i = 0; i < 3; i++) ctx.fillRect(x - 10, by + 3 + i * 4.5, 20, 2);
            break;
        case 'stripes2':      // a striped shirt: Extra-color stripes on the Outfit color
            ctx.fillStyle = accent;
            for (let i = 0; i < 3; i++) ctx.fillRect(x - 10, by + 2 + i * 5, 20, 2.4);
            break;
        case 'apron':
            rrect(ctx, x - 7, by + 2, 14, 15, 3, '#f2efe6');
            break;
        case 'robe':
            ctx.fillStyle = accent; ctx.fillRect(x - 10, by + 10, 20, 2);
            break;
    }
    // hands
    const hand = outfit === 'robe' ? shadeColor(shirt, 15) : look.skin;
    circle(ctx, x - 11, y - 3 + bob, 3.5, hand);
    circle(ctx, x + 11, y - 3 + bob, 3.5, hand);
    if (outfit === 'cape' && away) drawCape();

    // ---- head ----
    const hy = y - 20 + bob;
    if (look.hat === 'hood' && !away) circle(ctx, x, hy + 1, 14, shadeColor(shirt, -20));
    if (look.hairStyle === 'ponytail' && !away) ellipse(ctx, x + 12, hy + 5, 4, 8, look.hair);
    if (look.bigEars) { for (const sd of [-1, 1]) { circle(ctx, x + sd * 11.5, hy + 1, 5, shadeColor(look.skin, -18)); circle(ctx, x + sd * 11.5, hy + 1, 3.6, look.skin); circle(ctx, x + sd * 11.8, hy + 1.5, 1.6, shadeColor(look.skin, -40)); } }
    circle(ctx, x, hy, 11, look.skin);
    if (!away) {
        const ex = fx * 3.5, ey = Math.max(0, fy) * 2;
        if (o.glowEyes) {
            ctx.globalCompositeOperation = 'lighter';
            circle(ctx, x - 4 + ex, hy + 1 + ey, 4.5, 'rgba(180,90,255,0.5)');
            circle(ctx, x + 4 + ex, hy + 1 + ey, 4.5, 'rgba(180,90,255,0.5)');
            ctx.globalCompositeOperation = 'source-over';
            circle(ctx, x - 4 + ex, hy + 1 + ey, 2.2, '#e9c8ff');
            circle(ctx, x + 4 + ex, hy + 1 + ey, 2.2, '#e9c8ff');
        } else {
            circle(ctx, x - 4 + ex, hy + 1 + ey, 1.9, '#1b1b2f');
            circle(ctx, x + 4 + ex, hy + 1 + ey, 1.9, '#1b1b2f');
        }
        if (look.glasses) {
            ctx.strokeStyle = '#333'; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.arc(x - 4 + ex, hy + 1 + ey, 3.5, 0, Math.PI * 2); ctx.stroke();
            ctx.beginPath(); ctx.arc(x + 4 + ex, hy + 1 + ey, 3.5, 0, Math.PI * 2); ctx.stroke();
        }
        if (look.sunglasses) { rrect(ctx, x - 8 + ex, hy - 1 + ey, 7, 4, 1.5, '#0a0a0a'); rrect(ctx, x + 1 + ex, hy - 1 + ey, 7, 4, 1.5, '#0a0a0a'); }
        // the MOUTH (shouting, masked and beard-covered faces skip it)
        const mk = o.mouth || look.mouth || (o.glowEyes || look.evil ? 'frown' : 'smile');
        if (!look.shout && !look.mask && mk !== 'none' && Math.abs(fx) < 0.95) {
            drawMouth(ctx, x + ex * 1.1, hy + 6.2 + ey, 3.8, mk, shadeColor(look.skin, -75));
        } else if (!look.shout && !look.mask && mk !== 'none') {
            drawMouth(ctx, x + ex * 1.7, hy + 6.5 + ey, 2, mk === 'smile' ? 'flat' : mk, shadeColor(look.skin, -55));   // side view: a little dash
        }
        if (look.beard) { ctx.fillStyle = look.beard; ctx.beginPath(); ctx.moveTo(x - 10 + ex * 0.4, hy + 2 + ey * 0.5); ctx.quadraticCurveTo(x - 9 + ex, hy + 15 + ey, x + ex, hy + 16 + ey); ctx.quadraticCurveTo(x + 9 + ex, hy + 15 + ey, x + 10 + ex * 0.4, hy + 2 + ey * 0.5); ctx.quadraticCurveTo(x + ex, hy + 9 + ey, x - 10 + ex * 0.4, hy + 2 + ey * 0.5); ctx.fill(); rrect(ctx, x - 5 + ex, hy + 5 + ey, 10, 3, 1.5, look.beard); }
        if (look.shout) { ellipse(ctx, x + ex, hy + 8.5 + ey, 4.2, 3, '#3a1414'); ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 3 + ex, hy + 6.2 + ey, 6, 1.2); ellipse(ctx, x + ex, hy + 10 + ey, 2.2, 1.2, '#e86a7a'); }
        if (look.mustache) rrect(ctx, x - 5 + ex, hy + 5 + ey, 10, 3, 1.5, look.mustache);
        if (look.mask) {
            ctx.fillStyle = look.mask;
            ctx.beginPath();
            ctx.moveTo(x - 11, hy + 3); ctx.lineTo(x + 11, hy + 3); ctx.lineTo(x + 9, hy + 8);
            ctx.lineTo(x + ex, hy + 12); ctx.lineTo(x - 9, hy + 8);
            ctx.closePath(); ctx.fill();
        }
    }
    if (look.hat !== 'hood') drawHairStyle(ctx, x, hy, look, away);
    if (look.earrings) {
        // big hoop earrings (drawn over the hair so you can see them), each with a little ball dangling off it
        const sway = Math.sin((o.walkT || 0) * 9) * (o.moving ? 1.2 : 0.4);
        for (const side of [-1, 1]) {
            const ex = x + side * 12.5 + sway, ey = hy + 8;
            ctx.strokeStyle = shadeColor(look.earrings, -35); ctx.lineWidth = 2.8;
            ctx.beginPath(); ctx.arc(ex, ey, 3.3, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = look.earrings; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.arc(ex, ey, 3.3, 0, Math.PI * 2); ctx.stroke();
            if (look.earringBead) { circle(ctx, ex, ey + 5.3, 2.2, look.earringBead); circle(ctx, ex - 0.7, ey + 4.7, 0.8, '#ffffff'); }
        }
    }
    drawHat(ctx, x, hy, look, away);
}

function drawHairStyle(ctx, x, hy, look, away) {
    const s = look.hairStyle;
    ctx.fillStyle = look.hair;
    if (s === 'bald') return;
    if (s === 'long') {
        ctx.fillRect(x - 12, hy - 2, 5, 19);
        ctx.fillRect(x + 7, hy - 2, 5, 19);
        if (away) ctx.fillRect(x - 12, hy, 24, 17);
    }
    if (s === 'ponytail' && away) { circle(ctx, x, hy + 4, 5, look.hair); ellipse(ctx, x, hy + 12, 4, 7, look.hair); }
    if (s === 'bun') circle(ctx, x, hy - 12, 6, look.hair);
    if (s === 'wild') {
        // a BIG frizzy cloud of hair that sticks out every which way (+ knitting needles stuck in it!)
        const hi = shadeColor(look.hair, 25), lo = shadeColor(look.hair, -22);
        const puffs = [[-15, -4, 6], [-13, -12, 6.5], [-7, -18, 7], [1, -20, 7.5], [9, -18, 7], [14, -11, 6.5], [16, -3, 6], [-17, 4, 5], [17, 5, 5]];
        for (const [dx, dy, r] of puffs) circle(ctx, x + dx, hy + dy, r + 1.2, lo);
        for (const [dx, dy, r] of puffs) circle(ctx, x + dx, hy + dy, r, look.hair);
        // stray wisps boinging out
        ctx.strokeStyle = look.hair; ctx.lineWidth = 2; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x - 19, hy - 8); ctx.quadraticCurveTo(x - 26, hy - 14, x - 22, hy - 20); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + 20, hy - 6); ctx.quadraticCurveTo(x + 27, hy - 9, x + 25, hy - 16); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x - 2, hy - 26); ctx.quadraticCurveTo(x + 3, hy - 32, x - 1, hy - 35); ctx.stroke();
        // shiny silver highlights
        circle(ctx, x - 8, hy - 20, 2.4, hi); circle(ctx, x + 3, hy - 23, 2.6, hi); circle(ctx, x + 12, hy - 14, 2.2, hi);
        if (!away) { ctx.beginPath(); ctx.arc(x, hy - 1, 11.5, Math.PI * 1.08, Math.PI * 1.92); ctx.lineTo(x, hy - 6); ctx.closePath(); ctx.fillStyle = look.hair; ctx.fill(); }
        else circle(ctx, x, hy, 11, look.hair);
        // two knitting needles poking out the top (with a ball of yarn stuck on one)
        ctx.strokeStyle = '#b08850'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x - 4, hy - 12); ctx.lineTo(x - 14, hy - 30); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + 3, hy - 12); ctx.lineTo(x + 15, hy - 29); ctx.stroke();
        circle(ctx, x - 14, hy - 30, 1.8, '#e04a6a'); circle(ctx, x + 15, hy - 29, 1.8, '#e04a6a');
        circle(ctx, x + 11, hy - 23, 3.6, '#e04a6a'); circle(ctx, x + 10, hy - 24, 1.2, '#ff8fa8');
        return;
    }
    if (s === 'spiky') {
        // a wild crown of SPIKES all the way round (Mr. Clockrete, as Raf drew him)
        const lo = shadeColor(look.hair, -25);
        const spikes = [[-13, 2, -20, -6], [-12, -5, -17, -17], [-8, -9, -9, -25], [-2, -11, -1, -28], [4, -10, 8, -27], [9, -8, 15, -21], [12, -3, 21, -10], [13, 3, 20, 0]];
        for (const pass of [0, 1]) {
            ctx.fillStyle = pass ? look.hair : lo;
            for (const [bx, byy, tx2, ty2] of spikes) {
                const g = pass ? 0 : 1.2;
                ctx.beginPath(); ctx.moveTo(x + bx - 4 - g, hy + byy + 2); ctx.lineTo(x + tx2 * (1 + g * 0.04), hy + ty2 - g); ctx.lineTo(x + bx + 4 + g, hy + byy - 1); ctx.closePath(); ctx.fill();
            }
        }
        ctx.fillStyle = look.hair;
        ctx.beginPath(); ctx.arc(x, hy - 1, 12, Math.PI, 0); ctx.fill();
        if (away) circle(ctx, x, hy + 1, 11, look.hair);
        return;
    }
    if (s === 'mohawk') {
        ctx.fillStyle = look.hair;
        ctx.beginPath();
        ctx.moveTo(x - 3, hy - 8);
        ctx.lineTo(x - 4, hy - 17); ctx.lineTo(x - 1, hy - 13); ctx.lineTo(x, hy - 22);
        ctx.lineTo(x + 2, hy - 13); ctx.lineTo(x + 5, hy - 18); ctx.lineTo(x + 3, hy - 8);
        ctx.closePath(); ctx.fill();
        return;
    }
    ctx.fillStyle = look.hair;
    ctx.beginPath();
    ctx.arc(x, hy - 1, 12, Math.PI, 0);
    ctx.fill();
    if (s === 'spiky') {
        ctx.beginPath();
        ctx.moveTo(x - 12, hy - 3);
        for (let i = 0; i < 4; i++) {
            const sx = x - 12 + i * 6;
            ctx.lineTo(sx + 3, hy - 19 + (i % 2) * 4);
            ctx.lineTo(sx + 6, hy - 9);
        }
        ctx.lineTo(x + 12, hy - 3);
        ctx.closePath(); ctx.fill();
    }
    if (s === 'curly') {
        for (let i = 0; i < 7; i++) circle(ctx, x - 11 + i * 3.7, hy - 7 - Math.sin((i / 6) * Math.PI) * 5, 4.6, look.hair);
        circle(ctx, x - 12, hy + 1, 4, look.hair); circle(ctx, x + 12, hy + 1, 4, look.hair);
    }
    if (away) circle(ctx, x, hy, 11, look.hair);
}

function drawHat(ctx, x, hy, look, away) {
    const c = look.hatColor || look.accent || '#c62828';
    switch (look.hat) {
        case 'cap':     // police cap
            ctx.fillStyle = '#16233d';
            ctx.beginPath(); ctx.arc(x, hy - 3, 12, Math.PI, 0); ctx.fill();
            ctx.fillRect(x - 12, hy - 6, 24, 4);
            if (!away) { rrect(ctx, x - 13, hy - 4, 26, 4, 2, '#0c1526'); circle(ctx, x, hy - 9, 2.6, '#ffd23f'); }
            break;
        case 'beanie':
            ctx.fillStyle = c;
            ctx.beginPath(); ctx.arc(x, hy - 2, 12.5, Math.PI, 0); ctx.fill();
            ctx.fillStyle = shadeColor(c, -35); ctx.fillRect(x - 12.5, hy - 5, 25, 4);
            circle(ctx, x, hy - 15, 4, '#f5f5f5');
            break;
        case 'headband':
            ctx.fillStyle = c; ctx.fillRect(x - 11.5, hy - 8, 23, 4);
            if (away) { ctx.fillRect(x - 2, hy - 6, 3, 9); ctx.fillRect(x + 1, hy - 6, 3, 7); }
            break;
        case 'captain': {   // a big sea captain's hat (with a gold anchor)
            ctx.fillStyle = '#1b1b2f';
            ctx.beginPath(); ctx.moveTo(x - 19, hy - 5); ctx.quadraticCurveTo(x, hy - 30, x + 19, hy - 5); ctx.quadraticCurveTo(x, hy - 12, x - 19, hy - 5); ctx.fill();
            ctx.fillStyle = '#c9a24a'; ctx.fillRect(x - 15, hy - 8, 30, 2);
            if (!away) { ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x, hy - 20); ctx.lineTo(x, hy - 12); ctx.moveTo(x - 3, hy - 17); ctx.lineTo(x + 3, hy - 17); ctx.stroke(); ctx.beginPath(); ctx.arc(x, hy - 14, 3, 0.2, Math.PI - 0.2); ctx.stroke(); }
            break;
        }
        case 'crown':
            ctx.fillStyle = '#ffd23f';
            ctx.beginPath();
            ctx.moveTo(x - 9, hy - 8); ctx.lineTo(x - 10, hy - 20); ctx.lineTo(x - 5, hy - 13);
            ctx.lineTo(x, hy - 22); ctx.lineTo(x + 5, hy - 13); ctx.lineTo(x + 10, hy - 20); ctx.lineTo(x + 9, hy - 8);
            ctx.closePath(); ctx.fill();
            circle(ctx, x, hy - 12, 2, '#ff4d6d');
            break;
        case 'hood': {
            const hood = shadeColor(look.shirt, -20);
            if (away) { circle(ctx, x, hy, 14, hood); break; }
            ctx.fillStyle = hood;
            ctx.beginPath(); ctx.arc(x, hy - 1, 14, Math.PI, 0); ctx.fill();
            ctx.fillRect(x - 14, hy - 1, 4, 13); ctx.fillRect(x + 10, hy - 1, 4, 13);
            break;
        }
    }
}

// Is this something you (and your friends) should attack?
function isHostile(e) { return !e.dead && !e.friendly && e.canBeHit(); }

// ------------------------------------------------------------
// NPC = a character you can talk to. Walk up and press ENTER!
// (Who they are and what they say is in story.js)
class NPC {
    constructor(x, y, who) {
        this.x = x; this.y = y;
        this.r = 14;
        this.who = who;
        this.look = SPEAKERS[who].look;
        this.facing = Math.PI / 2;
        this.t = rand(0, 5);
    }
    update(dt, game) {
        this.t += dt;
        const p = game.player;
        // walking somewhere? (for little scenes: "walk over to the group")
        if (this.walkTo) {
            const d = dist(this, this.walkTo);
            if (d > 6) { const a = angleTo(this, this.walkTo), sp = Math.min(d, 140 * dt); this.x += Math.cos(a) * sp; this.y += Math.sin(a) * sp; this.facing = a; this.moving = true; this.walkT = (this.walkT || 0) + dt; return; }
            this.walkTo = null; this.moving = false;
        }
        if (dist(this, p) < 150) this.facing = angleTo(this, p);
        // you can't walk through people
        const d = dist(this, p), overlap = this.r + p.r - d;
        if (overlap > 0 && d > 0) moveAndCollide(p, (p.x - this.x) / d * overlap, (p.y - this.y) / d * overlap, game.level);
    }
    draw(ctx, time) {
        drawPerson(ctx, this.x, this.y, this.look, { facing: this.facing, moving: this.moving, walkT: this.walkT });
        if (this.who === 'bunnygirl') drawClover(ctx, this.x + 14, this.y + 2, time, Math.cos(this.facing) < 0 ? -1 : 1, 1.5);   // Nora ALWAYS has Clover
        if (this.mark && this.mark()) outlinedText(ctx, '!', this.x, this.y - 64 + Math.sin(time * 5) * 4, 26, '#ffe066');
        if (this.who === 'hotdog') {           // Hank's hot dog cart
            rrect(ctx, this.x + 14, this.y - 6, 30, 16, 3, '#c0392b');
            ctx.fillStyle = '#f2efe6'; ctx.fillRect(this.x + 14, this.y - 2, 30, 3);
            circle(ctx, this.x + 18, this.y + 12, 4, '#222'); circle(ctx, this.x + 40, this.y + 12, 4, '#222');
            ctx.fillStyle = '#ffe066'; ctx.fillRect(this.x + 16, this.y - 24, 26, 14);
            outlinedText(ctx, 'HOT DOGS', this.x + 29, this.y - 17, 7, '#c0392b');
        }
    }
}

// ------------------------------------------------------------
// SHOT = something flying through the air.
//   team 'police' = good guys' shots (only hit bad guys)
//   team 'bad'    = shots aimed at YOU (dodge them!)
class Shot {
    constructor(x, y, angle, o) {
        this.x = x; this.y = y;
        this.vx = Math.cos(angle) * o.speed; this.vy = Math.sin(angle) * o.speed;
        this.angle = angle;
        this.team = o.team;
        this.damage = o.damage;
        this.r = o.r || 4;
        this.life = o.life || 1.5;
        this.kind = o.kind || 'pellet';
        this.text = o.text || '';        // for 'word' shots (Chief Brickley's megaphone!)
        this.color = o.color || (o.team === 'police' ? '#ffe066' : '#ff6fd8');
        this.dead = false;
        this.t = 0;
    }
    update(dt, game) {
        this.t += dt; this.life -= dt;
        this.x += this.vx * dt; this.y += this.vy * dt;
        if (this.life <= 0) { this.dead = true; return; }
        if (game.level.isSolid(Math.floor(this.x / TILE), Math.floor(this.y / TILE))) {
            this.dead = true;
            sparkleBurst(this.x, this.y, this.color, 4);
            return;
        }
        if (this.team === 'bad') {
            const p = game.player;
            if (p.hp > 0 && dist(this, p) < p.r + this.r - 2) {
                p.hurt(this.damage, this.x - this.vx, this.y - this.vy, game);
                this.dead = true;
                sparkleBurst(this.x, this.y, this.color, 6);
            } else if (game.progress.partyHealth) {
                for (const f of partyFriends(game)) {
                    if (f.invuln > 0 || dist(this, f) > f.r + this.r - 2) continue;
                    hurtFriend(f, this.damage, this.x - this.vx, this.y - this.vy, game);
                    this.dead = true;
                    sparkleBurst(this.x, this.y, this.color, 6);
                    break;
                }
            }
        } else {
            for (const e of game.enemies) {
                if (!isHostile(e) || dist(this, e) > e.r + this.r) continue;
                game.spellHit = this.kind === 'orb' && this.color === '#d8b4ff' ? 'orb' : false;      // (Jupiter's sparkle spells)
                e.takeHit(this.damage, this.angle, 120, game);
                game.spellHit = false;
                this.dead = true;
                sparkleBurst(this.x, this.y, this.color, 5);
                break;
            }
        }
    }
    draw(ctx) {
        if (this.kind === 'tear') {      // a POISON TEAR (Crybaby): a green drop, falling the way it flies
            ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.angle - Math.PI / 2);
            ctx.globalCompositeOperation = 'lighter'; circle(ctx, 0, 0, 11, 'rgba(140,255,90,0.25)'); ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = '#7ee05a'; ctx.beginPath(); ctx.moveTo(0, -11); ctx.quadraticCurveTo(7, 2, 0, 7); ctx.quadraticCurveTo(-7, 2, 0, -11); ctx.fill();
            circle(ctx, -2, 0, 2, '#d8ffc0'); ctx.restore(); return;
        }
        if (this.kind === 'tooth') {     // a big flat tooth (Weird Head spits them!)
            ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.t * 12);
            rrect(ctx, -6, -8, 12, 16, 3, '#fff6dc'); ctx.strokeStyle = '#2b1d12'; ctx.lineWidth = 1.5; ctx.strokeRect(-6, -8, 12, 16); ctx.restore(); return;
        }
        if (this.kind === 'feather') {   // one of Squawk's feathers, thrown like a dart
            ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.angle);
            ctx.fillStyle = '#f2a93b'; ctx.beginPath(); ctx.ellipse(0, 0, 13, 4, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#4a2410'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-15, 0); ctx.lineTo(13, 0); ctx.stroke(); ctx.restore(); return;
        }
        if (this.kind === 'spike') {     // a fin spike (Fish)
            ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.angle);
            ctx.fillStyle = '#2a6a7a'; ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-10, -6); ctx.lineTo(-6, 0); ctx.lineTo(-10, 6); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = '#9be0d0'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); return;
        }
        if (this.kind === 'word') {      // a big shouted word flying at you
            outlinedText(ctx, this.text, this.x, this.y, 18 + Math.sin(this.t * 14) * 2, '#ffe066');
            return;
        }
        if (this.kind === 'cutwave') {   // the Timecutter's wave of blue light: a glowing crescent
            const k = Math.min(1, this.life / 0.2);
            ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.angle);
            ctx.strokeStyle = `rgba(30,150,255,${0.8 * k})`; ctx.lineWidth = 12; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.arc(-14, 0, 22, -1.1, 1.1); ctx.stroke();
            ctx.strokeStyle = `rgba(255,255,255,${0.9 * k})`; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(-14, 0, 22, -0.9, 0.9); ctx.stroke();
            ctx.restore();
            return;
        }
        if (this.kind === 'needle') {    // a big sewing needle (Stitches!), trailing a bit of thread
            ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.angle);
            ctx.strokeStyle = '#b48cff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-24, Math.sin(this.t * 20) * 5, -34, 0); ctx.stroke();
            ctx.fillStyle = '#dfe6ee'; ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-12, -2.5); ctx.lineTo(-12, 2.5); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = '#6a7488'; ctx.lineWidth = 1; ctx.strokeRect(-11, -1.5, 5, 3);
            ctx.restore();
            return;
        }
        if (this.kind === 'slime') {     // a glob of green slime
            circle(ctx, this.x, this.y, this.r, '#59d14f');
            circle(ctx, this.x - 3, this.y - 3, this.r * 0.35, '#d8ffd0');
            return;
        }
        if (this.kind === 'rock') {      // a flying rock
            circle(ctx, this.x, this.y, this.r, '#6e7468');
            circle(ctx, this.x - 2, this.y - 3, this.r * 0.45, '#858c7e');
            return;
        }
        ctx.globalCompositeOperation = 'lighter';
        if (this.kind === 'fireball') {        // a real FIRE BALL (with a flaming tail)
            for (let i = 1; i < 5; i++) circle(ctx, this.x - this.vx * 0.012 * i, this.y - this.vy * 0.012 * i, this.r * (1 - i * 0.18), i % 2 ? '#ff9f1c' : '#ffd23f');
            circle(ctx, this.x, this.y, this.r * 1.7, 'rgba(255,120,30,0.35)');
            circle(ctx, this.x, this.y, this.r, '#ff6a1a'); circle(ctx, this.x, this.y, this.r * 0.55, '#fff1b8');
        } else if (this.kind === 'orb') {
            const pulse = 1 + Math.sin(this.t * 18) * 0.15;
            circle(ctx, this.x, this.y, this.r * 1.9 * pulse, 'rgba(142,68,255,0.35)');
            circle(ctx, this.x, this.y, this.r * pulse, '#b48cff');
            circle(ctx, this.x, this.y, this.r * 0.45, '#ffffff');
        } else {
            ctx.strokeStyle = this.color; ctx.lineWidth = 4; ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(this.x - this.vx * 0.025, this.y - this.vy * 0.025);
            ctx.lineTo(this.x, this.y);
            ctx.stroke();
            circle(ctx, this.x, this.y, 2.5, '#ffffff');
        }
        ctx.globalCompositeOperation = 'source-over';
    }
}
