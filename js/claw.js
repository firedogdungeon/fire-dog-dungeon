// ============================================================
//  CLAW.JS - THE CLAW (an arcade claw machine on the Harbor Town dock)
//
//    LEFT / RIGHT = move the claw      SPACE = DROP!
//  The claw grabs whatever's underneath (if you lined it up right)...
//  lifts it... and carries it to the prize chute. If it doesn't slip.
//  3 coins a try. Prizes: coins, soup, mushrooms, and some VERY
//  special collectibles (a Sparky plushie! a Steve bobblehead!).
// ============================================================

const CLAW = { x1: 190, x2: 770, top: 120, floor: 470, chuteX: 230, cost: 20, sureCost: 100 };
const CLAW_PRIZES = [
    { id: 'coins5', name: '25 coins', r: 20, weight: 1, n: 4 },
    { id: 'coins15', name: '60 coins', r: 22, weight: 1.4, n: 2 },
    { id: 'soup', name: 'a jar of soup', r: 20, weight: 1.2, n: 2 },
    { id: 'shrooms', name: 'half a dozen glowing mushrooms', r: 20, weight: 1, n: 2 },
    { id: 'plush', name: 'a SPARKY PLUSHIE', r: 24, weight: 1.4, n: 1, collect: true },
    { id: 'bobble', name: 'a STEVE BOBBLEHEAD', r: 22, weight: 1.3, n: 1, collect: true },
    { id: 'megafig', name: 'a tiny MEGA-COP figure', r: 22, weight: 1.5, n: 1, collect: true },
    { id: 'gerald', name: 'GERALD THE ROCK (souvenir edition)', r: 22, weight: 2, n: 1, collect: true },
    { id: 'kibble', name: 'a bag of SPICY KIBBLE', r: 22, weight: 1.8, n: 1, rare: true },
];
const Claw = {
    start(game, sure = false) {
        this.sure = sure;
        this.game = game; game.state = 'claw'; this.t = 0;
        // fill the pit with prizes (in a random jumble)
        this.prizes = [];
        const bag = [];
        for (const P of CLAW_PRIZES) for (let k = 0; k < P.n; k++) bag.push(P);
        for (let k = bag.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [bag[k], bag[j]] = [bag[j], bag[k]]; }     // shuffle
        const x0 = CLAW.x1 + 120, w = CLAW.x2 - 40 - x0;
        bag.forEach((P, k) => this.prizes.push({ ...P, x: x0 + (k / (bag.length - 1)) * w + rand(-10, 10), y: CLAW.floor - P.r - rand(0, 20), vy: 0, rot: rand(-0.4, 0.4) }));
        this.newTry();
    },
    newTry() { this.cx = CLAW.chuteX + 60; this.cy = CLAW.top; this.open = 1; this.phase = 'move'; this.held = null; this.msg = null; this.timer = 12; },
    pay(game) {
        const pr = game.progress;
        const cost = this.sure ? CLAW.sureCost : CLAW.cost;
        if (pr.coins < cost) { this.msg = { text: `Not enough coins! (${cost} coins a try)`, color: '#ff8fa3' }; this.phase = 'result'; return false; }
        pr.coins -= cost; Sound.play('coin'); return true;
    },
    win(game, P) {
        const pr = game.progress;
        let text = P.name;
        if (P.id === 'coins5') pr.coins += 25;
        else if (P.id === 'coins15') pr.coins += 60;
        else if (P.id === 'soup') pr.soup = Math.min(3, (pr.soup || 0) + 1);
        else if (P.id === 'shrooms') pr.mushrooms = (pr.mushrooms || 0) + 6;
        else if (P.id === 'kibble') pr.kibble = Math.min(3, (pr.kibble || 0) + 1);
        else if (P.collect) {
            pr.clawPrizes = pr.clawPrizes || [];
            if (pr.clawPrizes.includes(P.id)) { pr.coins += 25; text += ' (you already have one: traded for 25 coins)'; }
            else pr.clawPrizes.push(P.id);
        }
        const line = P.id === 'bobble' ? 'Steve: "That\'s ME! I\'m FAMOUS!"' : P.id === 'plush' ? 'Sparky sniffs it suspiciously... then cuddles it.' : P.id === 'gerald' ? 'Steve: "GERALD?! ...No. It\'s a different Gerald. But I love him."' : P.id === 'megafig' ? 'Doc would want one of these. Everybody would.' : P.id === 'kibble' ? 'Sparky\'s BIG BLAZE recharges faster now!' : '';
        this.msg = { text: 'YOU WON ' + text + '!', color: '#ffe066', line };
        Sound.play('win'); game.save();
    },
    update(dt, game) {
        if (Dialog.active) return;
        this.t += dt;
        for (const P of this.prizes) { if (P === this.held) continue; if (P.y < CLAW.floor - P.r) { P.vy += 900 * dt; P.y = Math.min(CLAW.floor - P.r, P.y + P.vy * dt); } else P.vy = 0; }
        switch (this.phase) {
            case 'move': {
                this.timer -= dt;
                const steer = (Input.down('d', 'arrowright') ? 1 : 0) - (Input.down('a', 'arrowleft') ? 1 : 0);
                this.cx = clamp(this.cx + steer * 220 * dt, CLAW.x1 + 30, CLAW.x2 - 30);
                if (Input.hit(' ', 'j') || this.timer <= 0) { this.phase = 'drop'; Sound.play('whoosh'); }
                break;
            }
            case 'drop': {
                this.cy += 260 * dt;
                const under = this.prizes.filter((P) => Math.abs(P.x - this.cx) < P.r + 10);
                const stopAt = under.length ? Math.min(...under.map((P) => P.y - P.r)) - 6 : CLAW.floor - 10;
                if (this.cy >= stopAt) { this.cy = stopAt; this.phase = 'close'; this.closeT = 0.4; Sound.play('clank'); }
                break;
            }
            case 'close': {
                this.closeT -= dt; this.open = Math.max(0, this.closeT / 0.4);
                if (this.closeT <= 0) {
                    // did it GRAB something? (closer to the middle = better... but even lined up perfectly, sometimes it just doesn't)
                    const P = this.prizes.filter((q) => Math.abs(q.x - this.cx) < q.r && Math.abs(q.y - q.r - this.cy) < 30).sort((a, b) => Math.abs(a.x - this.cx) - Math.abs(b.x - this.cx))[0];
                    if (this.sure) {      // THE SURE THING: grabs the closest prize, every time. Never drops it.
                        const Q = P || this.prizes.slice().sort((a, b) => Math.abs(a.x - this.cx) - Math.abs(b.x - this.cx))[0];
                        if (Q) { this.held = Q; this.slipAt = null; Q.x = this.cx; Q.y = this.cy + Q.r + 4; }
                        this.phase = 'lift'; break;
                    }
                    if (P) { const centered = 1 - Math.abs(P.x - this.cx) / P.r; if (Math.random() < Math.min(0.75, 0.45 + centered * 0.4 / P.weight)) { this.held = P; this.slipAt = Math.random() < Math.min(0.8, 0.5 * P.weight) ? rand(0.3, 0.55) : null; } }      // it grabs a LOT... and drops it a third or halfway there a LOT
                    this.phase = 'lift';
                }
                break;
            }
            case 'lift':
                this.cy -= 200 * dt;
                if (this.held) { this.held.x = this.cx; this.held.y = this.cy + this.held.r + 4; }
                if (this.cy <= CLAW.top) { this.cy = CLAW.top; this.phase = 'carry'; }
                break;
            case 'carry': {
                const startX = this.carryFrom || (this.carryFrom = this.cx);
                this.cx -= 200 * dt;
                if (this.held) {
                    const q = 1 - (this.cx - CLAW.chuteX) / Math.max(1, startX - CLAW.chuteX);
                    const wob = (this.slipAt !== null ? 1 + q * 3 : 0.6) * Math.sin(this.t * 14);      // it WOBBLES (more and more... uh oh)
                    this.held.x = this.cx + wob * 3; this.held.y = this.cy + this.held.r + 4 + Math.abs(wob) * 1.5; this.held.rot = wob * 0.15;
                    if (this.slipAt !== null && q > this.slipAt - 0.15 && Math.random() < 0.08) this.msg = { text: pick(['It\'s slipping...', 'Hold on... hold on...', 'Steve: "Don\'t you DARE drop it."']), color: '#ffd0a8' };
                    if (this.slipAt !== null && q > this.slipAt) { this.held.vy = 0; this.held = null; this.msg = { text: pick(['NOOO! It slipped!', 'So close!', 'The claw is RIGGED! (It isn\'t. Probably.)']), color: '#ff8fa3' }; Sound.play('bonk'); }
                }
                if (this.cx <= CLAW.chuteX) {
                    this.cx = CLAW.chuteX; this.open = 1; this.carryFrom = null;
                    if (this.held) { const P = this.held; this.prizes = this.prizes.filter((x) => x !== P); this.held = null; this.msg = null; this.win(game, P); }
                    else if (!this.msg) this.msg = { text: pick(['Nothing... Try again!', 'The claw came up EMPTY.', 'Steve: "I could have done that. With my TONGUE."']), color: '#cfe8ff' };
                    this.phase = 'result';
                }
                break;
            }
            case 'result':
                if (Input.hit('enter', ' ')) { if (this.pay(game)) this.newTry(); }
                else if (Input.hit('escape', 'x')) { game.state = 'play'; game.save(); }
                break;
        }
    },
    drawPrize(ctx, P, time) {
        const { x, y, r } = P;
        ctx.save(); ctx.translate(x, y); ctx.rotate(P.rot);
        if (P.id === 'coins5' || P.id === 'coins15') { ellipse(ctx, 0, 4, r * 0.8, r * 0.75, '#a0703a'); ctx.fillStyle = '#7a5226'; ctx.fillRect(-5, -r * 0.6, 10, 6); outlinedText(ctx, P.id === 'coins5' ? '25' : '60', 0, 6, 12, '#ffe066'); }
        else if (P.id === 'soup') { rrect(ctx, -12, -14, 24, 28, 5, '#c9a87a'); rrect(ctx, -13, -18, 26, 6, 2, '#8a5a2a'); outlinedText(ctx, 'SOUP', 0, 2, 8, '#5a3a22'); }
        else if (P.id === 'shrooms') { for (const [mx, my] of [[-8, 4], [6, 2], [0, -6]]) { ctx.fillStyle = '#e8e2d8'; ctx.fillRect(mx - 2, my, 4, 8); ctx.fillStyle = '#7fd3ff'; ctx.beginPath(); ctx.arc(mx, my, 7, Math.PI, 0); ctx.fill(); } }
        else if (P.id === 'plush') { cutDog(ctx, 0, 6, 1.2, time * 0.2, { facing: Math.PI, id: 'plush' }); }
        else if (P.id === 'bobble') { ctx.translate(0, Math.sin(time * 8) * 1.5); ctx.scale(0.9, 0.9); drawLizard(ctx, 0, 14, { facing: Math.PI / 2 }, time); }
        else if (P.id === 'megafig') { drawMiniCop(ctx, 0, 18, 0.8, time); }
        else if (P.id === 'gerald') { ellipse(ctx, 0, 2, 18, 14, '#8a8a94'); circle(ctx, -5, -1, 2, '#1b1b1b'); circle(ctx, 5, -1, 2, '#1b1b1b'); ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, 4, 4, 0.2, Math.PI - 0.2); ctx.stroke(); }
        else if (P.id === 'kibble') { rrect(ctx, -14, -16, 28, 32, 4, '#c0392b'); outlinedText(ctx, 'SPICY', 0, -4, 8, '#ffe066'); outlinedText(ctx, 'KIBBLE', 0, 7, 7, '#ffffff'); }
        ctx.restore();
    },
    draw(ctx, game) {
        const t = this.t;
        // the arcade cabinet (pink and teal, lights blinking all around)
        ctx.fillStyle = '#14101e'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        rrect(ctx, 130, 20, 700, 600, 24, this.sure ? '#c9a24a' : '#ff6fa8'); rrect(ctx, 150, 40, 660, 560, 18, this.sure ? '#ffe9a0' : '#3ad0c8');
        for (let k = 0; k < 26; k++) { const x = 160 + k * 25; circle(ctx, x, 30, 5, (Math.floor(t * 6) + k) % 3 ? '#ffe066' : '#ffffff'); }
        outlinedText(ctx, this.sure ? 'THE SURE THING' : 'THE CLAW', VIEW_W / 2, 70, 30, this.sure ? '#7a4a10' : '#ffe066');
        if (this.sure) outlinedText(ctx, 'A PRIZE EVERY TIME! (100 coins)', VIEW_W / 2, 98, 13, '#7a4a10');
        // the glass box
        rrect(ctx, CLAW.x1 - 20, CLAW.top - 30, CLAW.x2 - CLAW.x1 + 40, CLAW.floor - CLAW.top + 60, 10, '#1a2a3a');
        ctx.fillStyle = 'rgba(160,220,255,0.08)'; ctx.fillRect(CLAW.x1 - 20, CLAW.top - 30, CLAW.x2 - CLAW.x1 + 40, CLAW.floor - CLAW.top + 60);
        // the prize chute (bottom left)
        rrect(ctx, CLAW.chuteX - 40, CLAW.floor - 70, 80, 100, 6, '#0a0a14'); outlinedText(ctx, 'PRIZE', CLAW.chuteX, CLAW.floor - 82, 13, '#ffe066');
        ctx.fillStyle = '#5a4a6a'; ctx.fillRect(CLAW.chuteX + 40, CLAW.floor, CLAW.x2 - CLAW.chuteX - 20, 30);
        for (const P of this.prizes) if (P !== this.held) this.drawPrize(ctx, P, t);
        // the rail + the claw
        ctx.fillStyle = '#8a8a94'; ctx.fillRect(CLAW.x1 - 10, CLAW.top - 26, CLAW.x2 - CLAW.x1 + 20, 8);
        ctx.strokeStyle = '#c9c9d4'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(this.cx, CLAW.top - 20); ctx.lineTo(this.cx, this.cy - 10); ctx.stroke();
        rrect(ctx, this.cx - 14, this.cy - 16, 28, 14, 4, '#d4d4dc');
        const sp = 10 + this.open * 14;
        ctx.strokeStyle = '#d4d4dc'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        for (const sd of [-1, 0, 1]) { ctx.beginPath(); ctx.moveTo(this.cx + sd * 6, this.cy - 4); ctx.lineTo(this.cx + sd * sp, this.cy + 14); ctx.lineTo(this.cx + sd * (sp - 8), this.cy + 26); ctx.stroke(); }
        if (this.held) this.drawPrize(ctx, this.held, t);
        if (this.phase === 'move') { ctx.setLineDash([4, 6]); ctx.strokeStyle = 'rgba(255,230,120,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(this.cx, this.cy + 30); ctx.lineTo(this.cx, CLAW.floor); ctx.stroke(); ctx.setLineDash([]); }
        // the panel: coins, time, how to play
        rrect(ctx, 170, 540, 620, 50, 10, '#1a1028');
        outlinedText(ctx, `COINS: ${game.progress.coins}`, 260, 565, 16, '#ffe066');
        if (this.phase === 'move') outlinedText(ctx, `LEFT/RIGHT = move   SPACE = DROP!   (${Math.ceil(this.timer)})`, 560, 565, 14, '#ffffff');
        if (this.phase === 'result') outlinedText(ctx, `ENTER = play again (${this.sure ? CLAW.sureCost : CLAW.cost} coins)    X = done`, 560, 565, 14, '#ffffff');
        if (this.msg) { rrect(ctx, 200, 210, 560, this.msg.line ? 80 : 56, 12, 'rgba(10,10,20,0.85)'); outlinedText(ctx, this.msg.text, VIEW_W / 2, 238, 17, this.msg.color); if (this.msg.line) outlinedText(ctx, this.msg.line, VIEW_W / 2, 266, 14, '#ffffff'); }
        if (game.progress.clawPrizes && game.progress.clawPrizes.length) outlinedText(ctx, `Collectibles: ${game.progress.clawPrizes.length} / 4`, 700, 100, 13, '#ffffff');
    },
};
// the cabinet itself, standing on the dock
class ClawCabinet {
    constructor(x, y, sure = false) { this.x = x; this.y = y; this.sure = sure; this.who = sure ? 'claw100' : 'claw'; this.r = 20; this.facing = Math.PI / 2; }
    update() {}
    draw(ctx, time) {
        const x = this.x, y = this.y;
        ellipse(ctx, x, y + 16, 22, 6, 'rgba(0,0,0,0.35)');
        rrect(ctx, x - 20, y - 54, 40, 70, 6, this.sure ? '#c9a24a' : '#ff6fa8'); rrect(ctx, x - 15, y - 48, 30, 28, 4, '#1a2a3a');
        for (let k = 0; k < 3; k++) circle(ctx, x - 8 + k * 8, y - 28, 4, ['#ffe066', '#7fd3ff', '#b6ff9e'][k]);
        ctx.strokeStyle = '#d4d4dc'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - 48); ctx.lineTo(x, y - 40); ctx.stroke();
        rrect(ctx, x - 16, y - 14, 32, 10, 3, '#3ad0c8');
        for (let k = 0; k < 5; k++) circle(ctx, x - 16 + k * 8, y - 58, 2.5, (Math.floor(time * 6) + k) % 2 ? '#ffe066' : '#ffffff');
        outlinedText(ctx, this.sure ? 'SURE THING' : 'THE CLAW', x, y - (this.sure ? 80 : 68), 11, '#ffe066');
    }
}
