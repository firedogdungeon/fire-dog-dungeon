// ============================================================
//  BOCCE.JS - THE PALLINO CLUB (a secret speakeasy in Burrowtown)
//
//  RED (you) vs GREEN (Dot & Dash, who have NEVER lost. Until now?)
//  A coin flip decides who tosses the little white ball (the PALLINO).
//  Then: get your big balls closer to the pallino than theirs!
//    UP / DOWN = aim        hold SPACE = power... let go to THROW
//  Whoever is farther away keeps throwing. When all 8 balls are thrown,
//  every red ball closer than the closest green one = 1 point (or the
//  other way around). First to 5 wins!
// ============================================================

const BOC = { x1: 70, x2: 890, y1: 220, y2: 470, foul: 170, fromX: 115, win: 5, perTeam: 4, decel: 230 };
const BOCCE_REWARDS = [
    { coins: 40, text: 'the GOLDEN PALLINO trophy... and 40 coins!' },
    { coins: 10, soup: true, text: 'a jar of soup for everybody (soup refilled!) and 10 coins' },
    { coins: 20, mushrooms: 12, text: '12 glowing mushrooms (a whole soup\'s worth!) and 20 coins' },
    { coins: 30, text: '30 coins (Dash pays in very small, very shiny coins)' },
    { coins: 15, soup: true, text: 'a soup refill and 15 coins' },
];
const Bocce = {
    start(game) {
        this.game = game; game.state = 'bocce';
        const pr = game.progress;
        this.skill = Math.min(4, pr.bocceWins || 0);            // Dot & Dash get a little better every time you beat them
        this.score = [0, 0]; this.frame = 0; this.word = null; this.say = null; this.t = 0;
        this.phase = 'flip'; this.phaseT = 2.4; this.flipWin = Math.random() < 0.5 ? 0 : 1;     // 0 = RED (you), 1 = GREEN
        this.pallinoTeam = this.flipWin; this.balls = []; this.pallino = null;
        Sound.play('coin');
    },
    pop(text, color = '#ffffff', t = 1.6) { this.word = { text, color, t }; },
    speak(who, text) { this.say = { who, text: Dialog.fill(text), t: 3 }; },
    newFrame() {
        this.frame++; this.balls = []; this.pallino = null; this.left = [BOC.perTeam, BOC.perTeam];
        this.turn = this.pallinoTeam; this.throwing = 'pallino'; this.aim = 0; this.power = 0; this.powerDir = 1; this.charging = false;
        this.phase = 'aim'; this.aiT = 1.1; this.fetch = null;
        this.pop(`FRAME ${this.frame}: ${this.turn === 0 ? 'RED' : 'GREEN'} tosses the pallino`, this.turn === 0 ? '#ff8f8f' : '#8fe89a');
    },
    moving() { return [...this.balls, this.pallino].some((b) => b && Math.hypot(b.vx, b.vy) > 4); },
    // who's closest to the pallino right now? (and how many points)
    standing() {
        const P = this.pallino, d = (b) => Math.hypot(b.x - P.x, b.y - P.y);
        const best = [Infinity, Infinity];
        for (const b of this.balls) best[b.team] = Math.min(best[b.team], d(b));
        const lead = best[0] < best[1] ? 0 : best[1] < best[0] ? 1 : -1;
        const pts = lead < 0 ? 0 : this.balls.filter((b) => b.team === lead && d(b) < best[1 - lead]).length;
        return { lead, pts, best };
    },
    throwBall(team, angle, power) {
        const speed = (this.throwing === 'pallino' ? 260 : 220) + power * 640;
        const b = { x: BOC.fromX, y: (BOC.y1 + BOC.y2) / 2, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, team, r: this.throwing === 'pallino' ? 7 : 14, m: this.throwing === 'pallino' ? 0.35 : 1, spin: 0 };
        if (this.throwing === 'pallino') { b.team = -1; this.pallino = b; }
        else { this.balls.push(b); this.left[team]--; }
        Sound.play('swing'); this.phase = 'rolling';
    },
    // who throws next? (the team that's NOT closest... until they run out)
    nextTurn() {
        if (this.throwing === 'pallino') { this.throwing = 'ball'; this.turn = this.pallinoTeam; this.prepTurn(); return; }
        if (this.left[0] === 0 && this.left[1] === 0) { this.scoreFrame(); return; }
        const S = this.standing();
        let t = S.lead < 0 ? this.turn : 1 - S.lead;                    // the team that's OUT throws
        if (this.left[t] === 0) t = 1 - t;
        this.turn = t; this.prepTurn();
        if (S.lead >= 0) this.pop(`${S.lead === 0 ? 'RED' : 'GREEN'} is closest! ${t === 0 ? 'RED' : 'GREEN'} to throw.`, S.lead === 0 ? '#ff8f8f' : '#8fe89a', 1.3);
    },
    prepTurn() { this.phase = 'aim'; this.aim = this.turn === 0 ? 0 : this.aim; this.power = 0; this.charging = false; this.aiT = 1.8 + Math.random() * 0.6; this.greenUp = this.greenUp ? 0 : 1; },
    scoreFrame() {
        const S = this.standing();
        if (S.lead >= 0) {
            this.score[S.lead] += S.pts; this.pallinoTeam = S.lead;
            this.pop(`${S.lead === 0 ? 'RED' : 'GREEN'} scores ${S.pts}!`, S.lead === 0 ? '#ff8f8f' : '#8fe89a', 2.4);
            Sound.play(S.lead === 0 ? 'coin' : 'hurt');
            if (S.lead === 0) this.speak(pick(['lizard', 'dana', 'hero']), pick(['THAT\'S how you do it!', 'Kissed the pallino! KISSED IT!', 'Dot looks very upset. I love it.']));
            else this.speak('dash', pick(['As expected.', 'Delightful. For us.', 'Do try to keep up, darlings.']));
        } else this.pop('A TIE! Nobody scores.', '#ffffff', 2);
        // Sparky fetches the pallino (he's VERY good at this)
        this.fetch = { t: 0, x: BOC.x2 + 20, y: (BOC.y1 + BOC.y2) / 2 };
        this.phase = 'frameEnd'; this.phaseT = 2.8;
        if (this.score[0] >= BOC.win || this.score[1] >= BOC.win) { this.phase = 'over'; this.phaseT = 2.5; this.won = this.score[0] > this.score[1]; }
    },
    aiThrow() {
        const P = this.pallino, from = { x: BOC.fromX, y: (BOC.y1 + BOC.y2) / 2 };
        const err = Math.max(22, 60 - this.skill * 9);
        let target = P ? { x: P.x - 6, y: P.y } : { x: 560 + rand(-80, 120), y: from.y + rand(-60, 60) };
        let hard = false;
        if (this.throwing === 'ball' && P) {
            // if a RED ball is snuggled right up to the pallino... knock it away!
            const reds = this.balls.filter((b) => b.team === 0).sort((a, b) => Math.hypot(a.x - P.x, a.y - P.y) - Math.hypot(b.x - P.x, b.y - P.y));
            if (reds[0] && Math.hypot(reds[0].x - P.x, reds[0].y - P.y) < 30 && this.left[1] >= 2 && Math.random() < 0.35 + this.skill * 0.08) { target = { x: reds[0].x, y: reds[0].y }; hard = true; this.speak('dot', 'Move, please.'); }
        }
        target.x += rand(-err, err); target.y += rand(-err * 0.6, err * 0.6);
        const d = Math.hypot(target.x - from.x, target.y - from.y), a = Math.atan2(target.y - from.y, target.x - from.x);
        const need = Math.sqrt(2 * BOC.decel * d) * (hard ? 1.5 : 1);
        const base = this.throwing === 'pallino' ? 260 : 220;
        this.aim = a; this.throwBall(1, a, clamp((need - base) / 640, 0, 1));
    },
    update(dt, game) {
        if (Dialog.active) return;
        this.t += dt;
        if (this.word) { this.word.t -= dt; if (this.word.t <= 0) this.word = null; }
        if (this.say) { this.say.t -= dt; if (this.say.t <= 0) this.say = null; }
        if (this.fetch) this.fetch.t += dt;
        // the physics: rolling, slowing down, bumping
        const all = [...this.balls, this.pallino].filter(Boolean);
        for (const b of all) {
            const sp = Math.hypot(b.vx, b.vy);
            if (sp > 0) { const ns = Math.max(0, sp - BOC.decel * dt); b.vx *= ns / sp; b.vy *= ns / sp; }
            b.x += b.vx * dt; b.y += b.vy * dt; b.spin += sp * dt / b.r;
            if (b.y < BOC.y1 + b.r) { b.y = BOC.y1 + b.r; b.vy = Math.abs(b.vy) * 0.55; }
            if (b.y > BOC.y2 - b.r) { b.y = BOC.y2 - b.r; b.vy = -Math.abs(b.vy) * 0.55; }
            if (b.x > BOC.x2 - b.r) { b.x = BOC.x2 - b.r; b.vx = -Math.abs(b.vx) * 0.55; Sound.play('bonk'); }
        }
        for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
            const a = all[i], b = all[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), min = a.r + b.r;
            if (d <= 0 || d >= min) continue;
            const nx = dx / d, ny = dy / d, over = min - d;
            a.x -= nx * over * b.m / (a.m + b.m); a.y -= ny * over * b.m / (a.m + b.m); b.x += nx * over * a.m / (a.m + b.m); b.y += ny * over * a.m / (a.m + b.m);
            const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
            if (rv < 0) { const imp = -(1.35 * rv) / (1 / a.m + 1 / b.m); a.vx -= imp * nx / a.m; a.vy -= imp * ny / a.m; b.vx += imp * nx / b.m; b.vy += imp * ny / b.m; if (-rv > 120) { Sound.play('bonk'); if (-rv > 300) this.pop('*CLACK!*', '#ffe066', 0.8); } }
        }
        switch (this.phase) {
            case 'flip':
                this.phaseT -= dt;
                if (this.phaseT <= 0) { this.newFrame(); this.pop(`COIN FLIP: ${this.flipWin === 0 ? 'RED' : 'GREEN'} goes first!`, this.flipWin === 0 ? '#ff8f8f' : '#8fe89a', 2); }
                break;
            case 'aim':
                if (this.turn === 0) {
                    if (Input.down('w', 'arrowup')) this.aim -= dt * 0.5;
                    if (Input.down('s', 'arrowdown')) this.aim += dt * 0.5;
                    this.aim = clamp(this.aim, -0.32, 0.32);
                    if (Input.down(' ')) {
                        this.charging = true; this.power += this.powerDir * dt * 0.9;
                        if (this.power >= 1) { this.power = 1; this.powerDir = -1; } if (this.power <= 0) { this.power = 0; this.powerDir = 1; }
                    } else if (this.charging) { this.charging = false; this.throwBall(0, this.aim, this.power); this.powerDir = 1; }
                } else { this.aiT -= dt; this.aiAim = Math.sin(this.t * 1.7) * 0.12; if (this.aiT <= 0) this.aiThrow(); }
                break;
            case 'rolling':
                if (!this.moving()) {
                    // a pallino that didn't make it past the middle gets tossed again
                    if (this.throwing === 'pallino' && this.pallino.x < (BOC.x1 + BOC.x2) / 2 - 40) { this.pallino = null; this.pop('Too short! The pallino has to pass the middle line. Again!', '#ffffff', 1.6); this.prepTurn(); break; }
                    this.nextTurn();
                }
                break;
            case 'frameEnd':
                this.phaseT -= dt;
                if (this.phaseT <= 0) this.newFrame();
                break;
            case 'over':
                this.phaseT -= dt;
                if (this.phaseT <= 0 && Input.hit('enter', ' ')) this.finish(game);
                break;
        }
    },
    finish(game) {
        const pr = game.progress; game.state = 'play';
        if (this.won) {
            const R = BOCCE_REWARDS[(pr.bocceWins || 0) % BOCCE_REWARDS.length];
            pr.bocceWins = (pr.bocceWins || 0) + 1;
            pr.coins += R.coins || 0;
            if (R.soup) pr.soup = Math.max(pr.soup || 0, 3);
            if (R.mushrooms) pr.mushrooms = (pr.mushrooms || 0) + R.mushrooms;
            Sound.play('win');
            const atlas = !pr.atlas; pr.atlas = true;          // the first win ALSO gets you their grandfather's GRAND MAP
            Dialog.start([...(pr.bocceWins === 1 ? STORY.bocceWin1 : STORY.bocceWinAgain), ...(atlas ? STORY.bocceAtlas : [])], () => game.showBanner('RED WINS!', 'You got ' + R.text + (atlas ? ' + THE GRAND MAP' : ''), 4.5));
        } else Dialog.start(STORY.bocceLose);
        game.save();
    },
    draw(ctx, game) {
        const t = this.t, cy = (BOC.y1 + BOC.y2) / 2;
        // the speakeasy: dark wood, warm hanging lights
        ctx.fillStyle = '#1e140e'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        for (let i = 0; i < 6; i++) { const x = 120 + i * 145; ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 70); ctx.stroke(); ctx.globalCompositeOperation = 'lighter'; circle(ctx, x, 78, 46, 'rgba(255,190,100,0.18)'); ctx.globalCompositeOperation = 'source-over'; circle(ctx, x, 76, 9, '#ffd27a'); }
        // every other frame, everybody walks down to the OTHER end and throws back the other way
        const flip = this.frame % 2 === 0 && this.frame > 0;
        if (flip) { ctx.save(); ctx.translate(BOC.x1 + BOC.x2, 0); ctx.scale(-1, 1); }
        // the court (boards all around, crushed-shell ground)
        rrect(ctx, BOC.x1 - 16, BOC.y1 - 16, BOC.x2 - BOC.x1 + 32, BOC.y2 - BOC.y1 + 32, 10, '#6a4024');
        ctx.fillStyle = '#d8c8a0'; ctx.fillRect(BOC.x1, BOC.y1, BOC.x2 - BOC.x1, BOC.y2 - BOC.y1);
        for (let k = 0; k < 220; k++) { ctx.fillStyle = k % 3 ? 'rgba(160,140,100,0.35)' : 'rgba(255,255,255,0.4)'; ctx.fillRect(BOC.x1 + (k * 137) % (BOC.x2 - BOC.x1), BOC.y1 + (k * 59) % (BOC.y2 - BOC.y1), 3, 3); }
        ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(BOC.foul, BOC.y1); ctx.lineTo(BOC.foul, BOC.y2); ctx.stroke();
        ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo((BOC.x1 + BOC.x2) / 2, BOC.y1); ctx.lineTo((BOC.x1 + BOC.x2) / 2, BOC.y2); ctx.stroke(); ctx.setLineDash([]);
        // a little shadow + ball drawing
        const ball = (b, col, hi) => { ellipse(ctx, b.x + 2, b.y + b.r * 0.6, b.r, b.r * 0.4, 'rgba(0,0,0,0.3)'); circle(ctx, b.x, b.y, b.r, col); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 0.7, b.spin, b.spin + 1.4); ctx.stroke(); circle(ctx, b.x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.28, hi); };
        for (const b of this.balls) ball(b, b.team === 0 ? '#d83a3a' : '#2f9a46', b.team === 0 ? '#ff9a9a' : '#9af0a8');
        if (this.pallino) ball(this.pallino, '#f8f8f0', '#ffffff');
        // who's closest (a little ring)
        if (this.pallino && this.balls.length && this.phase !== 'rolling') { const S = this.standing(); const lead = this.balls.filter((b) => b.team === S.lead).sort((a, b) => Math.hypot(a.x - this.pallino.x, a.y - this.pallino.y) - Math.hypot(b.x - this.pallino.x, b.y - this.pallino.y))[0]; if (lead) { ctx.strokeStyle = `rgba(255,224,102,${0.6 + Math.sin(t * 6) * 0.3})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(lead.x, lead.y, lead.r + 6, 0, 7); ctx.stroke(); } }
        // the throwers, at the near end
        const me = this.turn === 0 || this.phase === 'flip';
        const greenThrows = this.turn === 1 && (this.phase === 'aim' || this.phase === 'rolling') && this.frame > 0;
        const greenUp = this.throwing === 'pallino' ? 'dot' : this.greenUp ? 'dash' : 'dot';
        const lean = this.phase === 'rolling' ? 6 : 0;
        if (greenThrows) {
            cutPerson(ctx, greenUp, 60 + lean, cy + 40, 1.6, 0);
            cutPerson(ctx, greenUp === 'dot' ? 'dash' : 'dot', 40, BOC.y2 + 70, 1.3, 0); cutPerson(ctx, 'hero', 84, BOC.y2 + 74, 1.3, 0);
            if (this.phase === 'aim') { ctx.setLineDash([6, 8]); ctx.strokeStyle = 'rgba(90,220,120,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(BOC.fromX, cy); ctx.lineTo(BOC.fromX + Math.cos(this.aiAim || 0) * 200, cy + Math.sin(this.aiAim || 0) * 200); ctx.stroke(); ctx.setLineDash([]); circle(ctx, BOC.fromX, cy, this.throwing === 'pallino' ? 7 : 14, this.throwing === 'pallino' ? '#f8f8f0' : '#2f9a46'); }
        } else {
            cutPerson(ctx, 'hero', 60 + (this.turn === 0 ? lean : 0), cy + 40, 1.6, 0);
            cutPerson(ctx, 'dot', 40, BOC.y2 + 70, 1.3, 0); cutPerson(ctx, 'dash', 80, BOC.y2 + 74, 1.3, 0);
        }
        // your friends cheering along the side
        ['dana', 'lizard', 'jupiter', 'doc'].filter((w) => w === 'lizard' || game.progress.party.includes(w)).forEach((w, k) => {
            const hop = Math.abs(Math.sin(t * 5 + k)) * (this.phase === 'frameEnd' && this.standing().lead === 0 ? 10 : 2);
            if (w === 'lizard') cutLizard(ctx, 300 + k * 110, BOC.y1 - 40 - hop, 1.4, t, Math.PI / 2); else cutPerson(ctx, w, 300 + k * 110, BOC.y1 - 30 - hop, 1.3, Math.PI / 2);
        });
        // Sparky: sits at the far end... and FETCHES the pallino after every frame
        let dx = BOC.x2 + 40, dy = cy;
        if (this.fetch && this.pallino) { const q = this.fetch.t; if (q < 0.8) { dx = BOC.x2 + 40 + (this.pallino.x - BOC.x2 - 40) * (q / 0.8); dy = cy + (this.pallino.y - cy) * (q / 0.8); } else { dx = this.pallino.x + 10; dy = this.pallino.y; if (q > 1) { this.pallino.x += (BOC.x2 + 40 - this.pallino.x) * 0.08; this.pallino.y += (cy - this.pallino.y) * 0.08; dx = this.pallino.x + 6; } } }
        cutDog(ctx, dx, dy, 1.6, t, { facing: Math.PI, moving: this.fetch && this.fetch.t < 1.6 });
        if (flip && !(this.phase === 'aim' && this.turn === 0)) ctx.restore();
        // aiming: a dotted line + the POWER meter
        if (this.phase === 'aim' && this.turn === 0) {
            ctx.setLineDash([6, 8]); ctx.strokeStyle = 'rgba(255,90,90,0.8)'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(BOC.fromX, cy); ctx.lineTo(BOC.fromX + Math.cos(this.aim) * 260, cy + Math.sin(this.aim) * 260); ctx.stroke(); ctx.setLineDash([]);
            circle(ctx, BOC.fromX, cy, this.throwing === 'pallino' ? 7 : 14, this.throwing === 'pallino' ? '#f8f8f0' : '#d83a3a');
            if (flip) ctx.restore();
            rrect(ctx, 30, VIEW_H - 70, 300, 26, 8, 'rgba(0,0,0,0.6)');
            const pg = ctx.createLinearGradient(32, 0, 328, 0); pg.addColorStop(0, '#6fdc5a'); pg.addColorStop(0.6, '#ffe066'); pg.addColorStop(1, '#ff4d3a');
            ctx.fillStyle = pg; ctx.fillRect(32, VIEW_H - 68, 296 * this.power, 22);
            outlinedText(ctx, this.throwing === 'pallino' ? 'TOSS THE PALLINO' : 'POWER', 180, VIEW_H - 84, 13, '#ffffff');
            outlinedText(ctx, 'UP/DOWN = aim    hold SPACE = power, let go to THROW', VIEW_W / 2 + 140, VIEW_H - 56, 13, '#ffffff');
        } else if (this.phase === 'aim') outlinedText(ctx, this.throwing === 'pallino' ? 'Dot tosses the pallino...' : pick2(Math.floor(t * 0.5), ['Dash is aiming...', 'Dot is aiming...']), VIEW_W / 2, VIEW_H - 56, 15, '#8fe89a');
        // the scoreboard (a chalkboard)
        rrect(ctx, VIEW_W / 2 - 230, 40, 460, 64, 8, '#2a3a2a'); ctx.strokeStyle = '#6a4024'; ctx.lineWidth = 6; ctx.strokeRect(VIEW_W / 2 - 230, 40, 460, 64);
        outlinedText(ctx, `RED  ${this.score[0]}`, VIEW_W / 2 - 110, 64, 24, '#ff8f8f'); outlinedText(ctx, `${this.score[1]}  GREEN`, VIEW_W / 2 + 110, 64, 24, '#8fe89a');
        outlinedText(ctx, `first to ${BOC.win}  ·  frame ${Math.max(1, this.frame)}`, VIEW_W / 2, 90, 12, '#e8e2d0');
        if (this.left) for (let k = 0; k < BOC.perTeam; k++) { circle(ctx, VIEW_W / 2 - 200 + k * 18, 74, 6, k < this.left[0] ? '#d83a3a' : '#3a2a2a'); circle(ctx, VIEW_W / 2 + 146 + k * 18, 74, 6, k < this.left[1] ? '#2f9a46' : '#2a3a2a'); }
        outlinedText(ctx, 'THE PALLINO CLUB', 24, 24, 16, '#ffd27a', 'left');
        // the coin flip
        if (this.phase === 'flip') {
            const s = Math.cos(t * 18 * Math.max(0.1, this.phaseT / 2.4)); const showRed = this.phaseT > 0.6 ? s > 0 : this.flipWin === 0;
            ellipse(ctx, VIEW_W / 2, 330, 50, 50 * Math.max(0.12, Math.abs(this.phaseT > 0.6 ? s : 1)), showRed ? '#d83a3a' : '#2f9a46');
            outlinedText(ctx, 'COIN FLIP!', VIEW_W / 2, 250, 26, '#ffe066');
        }
        if (this.word) outlinedText(ctx, this.word.text, VIEW_W / 2, 200, 20, this.word.color);
        if (this.say) { rrect(ctx, 200, VIEW_H - 130, VIEW_W - 400, 44, 10, 'rgba(20,10,10,0.85)'); outlinedText(ctx, `${Dialog.fill(SPEAKERS[this.say.who].name)}: ${this.say.text}`, VIEW_W / 2, VIEW_H - 108, 14, '#ffffff'); }
        if (this.phase === 'over') {
            ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
            outlinedText(ctx, this.won ? 'RED WINS!' : 'GREEN WINS!', VIEW_W / 2, VIEW_H / 2 - 20, 44, this.won ? '#ff8f8f' : '#8fe89a');
            outlinedText(ctx, `${this.score[0]} - ${this.score[1]}      ENTER = done`, VIEW_W / 2, VIEW_H / 2 + 30, 18, '#ffffff');
        }
    },
};

// ------------------------------------------------------------
// THE PALLINO CLUB (the room itself)
const CLUB_1 = [
    '########################',
    '#BBBBBBBBB.............#',
    '#........r..........1..#',
    '#......................#',
    '#..cccccccccccccccccc..#',
    '#..cccccccccccccccccc..#',
    '#..cccccccccccccccccc..#',
    '#.D....................#',
    '#........2.............#',
    '#......................#',
    '#..........P...........#',
    '###########XX###########',
];
const CLUB_THEME = {
    tileChars: '#.BcX',
    solid: '#Bc',
    floor: '.',
    groundChars: '.X',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#') { ctx.fillStyle = '#3a2416'; ctx.fillRect(px, py, TILE, TILE); ctx.fillStyle = '#4a3020'; ctx.fillRect(px, py + 30, TILE, 4); if (ty === 0 && v % 3 === 0) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, px + 24, py + 40, 30, 'rgba(255,190,100,0.15)'); ctx.globalCompositeOperation = 'source-over'; circle(ctx, px + 24, py + 36, 6, '#ffd27a'); } return; }
        ctx.fillStyle = ['#5a3a24', '#55361f', '#5e3d26'][v % 3]; ctx.fillRect(px, py, TILE, TILE); ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(px, py + 23, TILE, 2);
        if (t === 'B') { rrect(ctx, px, py + 8, TILE, TILE - 8, 3, '#7a4a2a'); ctx.fillStyle = '#c9a24a'; ctx.fillRect(px, py + 8, TILE, 4); if (v % 2) { rrect(ctx, px + 14, py - 4, 8, 16, 2, '#8a5a2a'); circle(ctx, px + 18, py - 4, 4, '#f4f1ea'); } }
        if (t === 'c') {
            ctx.fillStyle = '#d8c8a0'; ctx.fillRect(px, py, TILE, TILE);
            if (L.tile(tx, ty - 1) !== 'c') { ctx.fillStyle = '#6a4024'; ctx.fillRect(px, py, TILE, 6); }
            if (L.tile(tx, ty + 1) !== 'c') { ctx.fillStyle = '#6a4024'; ctx.fillRect(px, py + TILE - 6, TILE, 6); }
            if (v % 7 === 0) circle(ctx, px + 20, py + 24, 9, v % 2 ? '#d83a3a' : '#2f9a46');
        }
        if (t === 'X') { ctx.fillStyle = '#2a1a10'; ctx.fillRect(px + 4, py, TILE - 8, TILE); }
    },
};
const CLUB_FOLKS = { r: 'ruth', '1': 'clubber1', '2': 'clubber2', D: 'dot' };
const CLUB_AREA = {
    node: 'tunnels', map: 'tunnels', look: 'city', noEmbers: true,
    get music() { return 'cozy'; },
    setup(game) {
        const L = game.level = new Level(CLUB_1, CLUB_THEME);
        game.clubFolks = {};
        for (const m of L.monsterSpawns) {
            const who = CLUB_FOLKS[m.kind]; if (!who) continue;
            const n = new NPC(m.x, m.y, who); n.facing = Math.PI / 2; game.npcs.push(n); game.clubFolks[who] = n;
            if (who === 'dot') { const d2 = new NPC(m.x + 40, m.y + 6, 'dash'); d2.facing = Math.PI / 2; game.npcs.push(d2); }
        }
        game.campCheckpoint = L.playerStart;
    },
    onEnter(game) {
        const pr = game.progress;
        if (!pr.seen.clubArrive) { pr.seen.clubArrive = true; game.save(); Dialog.start(STORY.clubArrive, () => game.showBanner('THE PALLINO CLUB', 'Talk to DOT & DASH for a game of bocce.', 3.5)); }
        else game.showBanner('THE PALLINO CLUB', 'Shhh. It\'s a SECRET club.', 2.5);
    },
    retry(game) { game.enterArea('club'); return true; },
    update(game, dt) {
        const p = game.player, pr = game.progress;
        if (game.cinematic) return;
        game.prompt = null;
        if (game.level.tileAt(p.x, p.y) === 'X') { game.save(); game.enterArea('wideopen', 'club'); return; }
        for (const [who, n] of Object.entries(game.clubFolks)) {
            if (dist(n, p) > 80) continue;
            game.prompt = { x: n.x, y: n.y - 52, text: who === 'dot' ? 'ENTER = BOCCE vs Dot & Dash' : 'ENTER = talk' };
            if (Input.hit('enter')) {
                if (who === 'dot') Dialog.start(STORY[pr.seen.dotMet ? 'dotAgain' : 'dotMeet'], () => { pr.seen.dotMet = true; Bocce.start(game); });
                else Dialog.start(STORY[who + 'Talk']);
            }
            return;
        }
    },
    drawOverlay(ctx, game) { ctx.fillStyle = 'rgba(40,20,0,0.25)'; ctx.fillRect(0, 0, VIEW_W, VIEW_H); game.drawVignette(); },
    goal(game) { return 'Bocce with Dot & Dash (or head back out the door)'; },
    win() { return { title: '', lines: [] }; },
};
