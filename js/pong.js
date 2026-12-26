// ============================================================
//  PONG.JS - RAF'S PONG MACHINE! (it started in his 3D game)
//
//  A blue arcade cabinet in every big town, and in Burrowtown.
//    UP / DOWN = move your paddle.   First to 5 wins!
//  The ball gets faster with every hit. Beat the computer = 15 coins.
//  TWO PLAYERS on one keyboard: W/S against the ARROWS (no coins, just glory).
//  Raf's rule: NO PONG DURING A FIGHT!
// ============================================================

// where the machines stand (the square on the map: across, down). One line = one machine.
const PONG_SPOTS = {
    city: [12, 33],           // beside Flint's shop
    wideopen: [94, 17],       // Burrowtown, by the road
    clockville: [28, 6],      // the plaza, next to the clock tower
    harbor: [20, 21],
    resort: [42, 13],
    hush: [61, 11],           // (it beeps very, very softly here)
    capital: [47, 11],
};
const PONG = { w: 640, h: 400, pad: 64, goal: 5, coins: 15, serve: 300, faster: 1.06, top: 900, you: 380, cpu: 235, green: '#7fff7f', blue: '#7fd3ff' };

const Pong = {
    // ---------- the machine in the street ----------
    setup(game) {
        const S = PONG_SPOTS[game.areaId];
        game.pongBox = null;
        if (!S || !game.level) return;
        const L = game.level;
        L.blocked = L.blocked || new Set();
        L.blocked.add(S[0] + ',' + S[1]);
        game.pongBox = { x: (S[0] + 0.5) * TILE, y: (S[1] + 0.5) * TILE };
    },
    things(game) { const B = game.pongBox; return B ? [{ y: B.y, draw: (ctx, time) => this.drawBox(ctx, B.x, B.y, time) }] : []; },
    fight(game) {
        const p = game.player, far = game.areaId === 'hush' ? 220 : 380;       // (in Hush City a patrol is always somewhere near)
        return !!game.bossFight || game.enemies.some((e) => !e.dead && isHostile(e) && dist(e, p) < far);
    },
    near(game) {
        const B = game.pongBox, p = game.player;
        if (!B || !p || game.cinematic || Dialog.active || Choice.active || Panel.active || game.state !== 'play') return;
        if ((game.prompt && !game.prompt.pong) || dist(p, { x: B.x, y: B.y + 20 }) > 62) { if (game.prompt && game.prompt.pong) game.prompt = null; return; }
        const no = this.fight(game);
        game.prompt = { x: B.x, y: B.y - 86, text: no ? 'No PONG during a fight!' : 'ENTER = play PONG!', pong: true };
        if (no || !Input.hit('enter')) return;
        game.prompt = null; Sound.play('select'); Input.pressed = {};
        if (typeof Touch !== 'undefined' && Touch.on) { this.start(game, false); return; }      // (one joystick: one player)
        Choice.open('PONG!', [
            { label: 'ONE PLAYER (beat the computer)', fn: () => this.start(game, false) },
            { label: 'TWO PLAYERS (one keyboard)', fn: () => this.start(game, true) },
            { label: 'Not now', fn: () => {} },
        ]);
    },
    drawBox(ctx, x, y, time) {
        ellipse(ctx, x, y + 18, 24, 7, 'rgba(0,0,0,0.35)');
        rrect(ctx, x - 20, y - 58, 40, 76, 6, '#2a3a8a'); rrect(ctx, x - 22, y - 66, 44, 16, 4, '#1a0a2c');
        rrect(ctx, x - 16, y - 46, 32, 26, 3, '#050805');
        const a = Math.sin(time * 3.3) * 7, b = Math.sin(time * 3.3 - 0.4) * 7, bx = Math.sin(time * 2.1) * 10;       // (it plays a game with itself)
        ctx.fillStyle = PONG.green; ctx.fillRect(x - 13, y - 36 + a, 2, 7); ctx.fillRect(x + 11, y - 36 + b, 2, 7); ctx.fillRect(x + bx - 1, y - 34 + a, 2.5, 2.5);
        rrect(ctx, x - 21, y - 17, 42, 9, 3, '#111118'); circle(ctx, x - 11, y - 14, 3, '#ff4d4d');
        for (const [k, c] of [[1, '#ff4d4d'], [7, '#ffe066'], [13, '#4aa8ff']]) circle(ctx, x + k, y - 13, 2.2, c);
        outlinedText(ctx, 'PONG', x, y - 58, 11, PONG.green);
    },

    // ---------- the game ----------
    beep(f, sec, type, vol, more = {}) { Sound.tone(f, sec, { type, vol: vol * (game.areaId === 'hush' && !game.progress.done.hush ? 0.25 : 1), ...more }); },
    start(game, two) {
        game.save(); game.state = 'pong'; this.two = two;
        this.a = this.b = (PONG.h - PONG.pad) / 2; this.sa = this.sb = 0; this.t = 0; this.long = 0; this.over = null;
        this.serve(Math.random() < 0.5 ? 1 : -1); this.beep(660, 0.1, 'square', 0.05);
    },
    serve(dir) {
        const a = rand(-0.5, 0.5);
        this.bx = PONG.w / 2; this.by = PONG.h / 2; this.vx = Math.cos(a) * PONG.serve * dir; this.vy = Math.sin(a) * PONG.serve; this.wait = 0.8; this.rally = 0;
    },
    hit(y, side) {
        this.vx = -side * Math.min(PONG.top, Math.abs(this.vx) * PONG.faster); this.vy = clamp(this.vy + (this.by - (y + PONG.pad / 2)) * 6, -420, 420);
        this.rally++; this.long = Math.max(this.long, this.rally); this.beep(660, 0.05, 'square', 0.05);
    },
    leave(game) { game.state = 'play'; game.save(); Sound.play('select'); },
    update(dt, game) {
        this.t += dt;
        if (Input.hit('escape', 'x')) { this.leave(game); return; }
        if (this.over) {
            this.over.t += dt;
            if (this.over.t > 0.7 && Input.hit('enter', ' ')) this.start(game, this.two);
            return;
        }
        const H = PONG.h, PH = PONG.pad, key = (u, d) => (Input.down(d) ? 1 : 0) - (Input.down(u) ? 1 : 0), ws = key('w', 's'), ar = key('arrowup', 'arrowdown');
        this.a = clamp(this.a + (this.two ? ws : ws || ar) * PONG.you * dt, 0, H - PH);
        const cpu = this.by - PH / 2 + Math.sin(this.t * 1.7) * 18;                       // (the computer: not perfect!)
        this.b = clamp(this.b + (this.two ? ar * PONG.you * dt : clamp(cpu - this.b, -PONG.cpu * dt, PONG.cpu * dt)), 0, H - PH);
        if (this.wait > 0) { this.wait -= dt; return; }
        const was = this.bx;
        this.bx += this.vx * dt; this.by += this.vy * dt;
        if (this.by < 6 || this.by > H - 6) { this.vy *= -1; this.by = clamp(this.by, 6, H - 6); this.beep(440, 0.04, 'square', 0.04); }
        const on = (y) => this.by > y - 6 && this.by < y + PH + 6;
        if (this.vx < 0 && was >= 30 && this.bx < 30 && on(this.a)) { this.bx = 30; this.hit(this.a, -1); }
        else if (this.vx > 0 && was <= 610 && this.bx > 610 && on(this.b)) { this.bx = 610; this.hit(this.b, 1); }
        if (this.bx < -10) { this.sb++; this.beep(160, 0.3, 'sawtooth', 0.05, { slide: 100 }); this.serve(1); }
        else if (this.bx > PONG.w + 10) { this.sa++; this.beep(880, 0.2, 'square', 0.05, { slide: 1180 }); this.serve(-1); }
        else return;
        if (this.sa >= PONG.goal || this.sb >= PONG.goal) this.finish(game);
    },
    finish(game) {
        const won = this.sa > this.sb, pr = game.progress, pay = won && !this.two, best = this.long > (pr.pongRally || 0);
        if (best) pr.pongRally = this.long;
        if (pay) pr.coins += PONG.coins;
        this.over = { t: 0, won, pay, best, title: this.two ? `PLAYER ${won ? 1 : 2} WINS!` : won ? 'YOU WIN!' : 'THE COMPUTER WINS' };
        if (won || this.two) for (let i = 0; i < 5; i++) this.beep(700 + i * 120, 0.12, 'square', 0.05, { delay: i * 0.09 });
        game.save();
    },
    draw(ctx, game) {
        const X = 160, Y = 110, you = PONG.green, him = this.two ? PONG.blue : PONG.green;
        ctx.fillStyle = '#0c0a18'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        rrect(ctx, 112, 14, 736, 612, 26, '#2a3a8a'); rrect(ctx, 140, 90, 680, 440, 16, '#111118');
        outlinedText(ctx, 'PONG', VIEW_W / 2, 54, 40, PONG.green);
        ctx.save(); ctx.translate(X, Y); ctx.beginPath(); ctx.rect(0, 0, PONG.w, PONG.h); ctx.clip();
        ctx.fillStyle = '#020402'; ctx.fillRect(0, 0, PONG.w, PONG.h);
        ctx.fillStyle = '#2a5a2a'; for (let y = 5; y < PONG.h; y += 24) ctx.fillRect(318, y, 4, 14);
        outlinedText(ctx, String(this.sa), 240, 52, 52, you); outlinedText(ctx, String(this.sb), 400, 52, 52, him);
        outlinedText(ctx, this.two ? 'PLAYER 1' : 'YOU', 240, 92, 13, you); outlinedText(ctx, this.two ? 'PLAYER 2' : 'COMPUTER', 400, 92, 13, him);
        const glow = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.globalAlpha = 0.18; ctx.fillRect(x - 4, y - 4, w + 8, h + 8); ctx.globalAlpha = 1; ctx.fillRect(x, y, w, h); };
        glow(16, this.a, 12, PONG.pad, you); glow(612, this.b, 12, PONG.pad, him);
        if (!this.over) glow(this.bx - 6, this.by - 6, 12, 12, '#eaffea');
        ctx.fillStyle = 'rgba(0,0,0,0.18)'; for (let y = 0; y < PONG.h; y += 4) ctx.fillRect(0, y, PONG.w, 1.3);       // (an old screen has lines)
        if (this.over) {
            const O = this.over;
            rrect(ctx, 100, 130, 440, 170, 14, 'rgba(10,10,20,0.92)');
            outlinedText(ctx, O.title, 320, 170, 32, O.won || this.two ? '#ffe066' : '#ff8fa3');
            outlinedText(ctx, `${this.sa} : ${this.sb}      Longest rally: ${this.long}${O.best ? '  (NEW BEST!)' : ''}`, 320, 210, 16, '#ffffff');
            if (O.pay) outlinedText(ctx, `+${PONG.coins} coins!`, 320, 240, 20, '#ffe066');
            outlinedText(ctx, 'ENTER = play again      ESC = done', 320, 276, 15, '#cfe8ff');
        }
        ctx.restore();
        outlinedText(ctx, this.two ? `PLAYER 1: W and S          PLAYER 2: UP and DOWN arrows` : 'UP / DOWN = move your paddle', VIEW_W / 2, 562, 16, '#ffffff');
        outlinedText(ctx, `First to ${PONG.goal} wins!      ESC = stop`, VIEW_W / 2, 592, 14, '#9fb0ff');
    },
};
