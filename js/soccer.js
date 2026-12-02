// ============================================================
//  SOCCER.JS - FIRE DOG FC vs THE CLOCKVILLE COGS
//  (a just-for-fun game in Clockville's square, after the swarm)
//
//    WASD / arrows = run        SPACE = KICK (toward where you're running)
//    Get near the ball to dribble it. First to 3 goals wins!
//  Your team: you, Dana and Steve. Sparky is your GOALIE.
//  (Steve trips over the ball. A lot. He says it's a "strategy.")
// ============================================================

const SOC = { x1: 60, x2: 900, y1: 110, y2: 600, gy1: 290, gy2: 420, win: 3, time: 150 };
const COG_LOOK = (shirt) => ({ skin: pick(['#f2c18d', '#b5774a', '#ffdbb5', '#8d5524']), hair: pick(['#6b3e1f', '#1b1b1b', '#e8c15a']), hairStyle: pick(['short', 'spiky', 'curly', 'bun']), outfit: 'hoodie', shirt, accent: '#ffffff', pants: '#3a3a4a', shoes: '#111', hat: 'none' });
const Soccer = {
    start(game) {
        this.game = game; game.state = 'soccer';
        this.score = [0, 0]; this.t = SOC.time; this.phase = 'kickoff'; this.phaseT = 1.6; this.word = null; this.done = false;
        const pr = game.progress;
        const P = (x, y, team, role, look, name) => ({ x, y, vx: 0, vy: 0, team, role, look, name, facing: team ? Math.PI : 0, walkT: 0, kickCD: 0, tripT: 0, homeX: x, homeY: y });
        this.players = [
            P(250, 355, 0, 'you', pr.look, pr.name),
            P(380, 230, 0, 'field', SPEAKERS.dana.look, 'Dana'),
            P(380, 480, 0, 'steve', null, SETTINGS.lizardName),
            P(90, 355, 0, 'goalie', null, SETTINGS.dogName),
            P(600, 230, 1, 'field', COG_LOOK('#c9a24a'), 'Cog'),
            P(600, 480, 1, 'field', COG_LOOK('#c9a24a'), 'Cog'),
            P(700, 355, 1, 'field', COG_LOOK('#c9a24a'), 'Cog Captain'),
            P(870, 355, 1, 'goalie', COG_LOOK('#7a5a2a'), 'Cog Keeper'),
        ];
        this.resetBall(); this.owner = null; Sound.play('whistle');
    },
    resetBall() { this.ball = { x: (SOC.x1 + SOC.x2) / 2, y: (SOC.y1 + SOC.y2) / 2, vx: 0, vy: 0, z: 0 }; this.owner = null; for (const p of this.players || []) { p.x = p.homeX; p.y = p.homeY; p.vx = p.vy = 0; } },
    pop(text, color = '#ffffff') { this.word = { text, color, t: 1.6 }; },
    kick(p, a, power) {
        const B = this.ball; this.owner = null; p.kickCD = 0.5;
        B.vx = Math.cos(a) * power; B.vy = Math.sin(a) * power; Sound.play('bonk');
    },
    update(dt, game) {
        if (Dialog.active) return;
        if (this.word) { this.word.t -= dt; if (this.word.t <= 0) this.word = null; }
        if (this.phase === 'over') { this.phaseT -= dt; if (this.phaseT <= 0 && Input.hit('enter', ' ')) this.finish(game); return; }
        if (this.phase === 'kickoff' || this.phase === 'goal') { this.phaseT -= dt; if (this.phaseT <= 0) { if (this.phase === 'goal') this.resetBall(); this.phase = 'play'; } if (this.phase !== 'play') return; }
        this.t -= dt;
        const B = this.ball, me = this.players[0], oppGoal = (team) => ({ x: team ? SOC.x1 : SOC.x2, y: (SOC.gy1 + SOC.gy2) / 2 });
        for (const p of this.players) {
            p.kickCD -= dt; p.tripT -= dt;
            let ax = 0, ay = 0, sp = p.role === 'goalie' ? (p.team ? 240 : 240) : p.team ? 228 : 215;
            if (p.tripT > 0) { p.vx *= 0.9; p.vy *= 0.9; continue; }
            if (p.role === 'you') {
                ax = (Input.down('d', 'arrowright') ? 1 : 0) - (Input.down('a', 'arrowleft') ? 1 : 0);
                ay = (Input.down('s', 'arrowdown') ? 1 : 0) - (Input.down('w', 'arrowup') ? 1 : 0);
                sp = 250;
                if (Input.hit(' ', 'j') && this.owner === p) { const g = oppGoal(0); const aim = ax || ay ? Math.atan2(ay, ax) : Math.atan2(g.y - p.y, g.x - p.x); this.kick(p, aim, 640); }
            } else if (p.role === 'goalie') {
                // stay in the goal, follow the ball up and down
                const gx = p.team ? SOC.x2 - 30 : SOC.x1 + 30, ty = clamp(B.y, SOC.gy1 - 10, SOC.gy2 + 10);
                ax = gx - p.x; ay = ty - p.y;
                if (dist(p, B) < 150 && (p.team ? B.x > SOC.x2 - 170 : B.x < SOC.x1 + 170)) { ax = B.x - p.x; ay = B.y - p.y; }
                const l = Math.hypot(ax, ay); if (l < 6) ax = ay = 0;
            } else {
                // field players: chase the ball if you're the closest on your team... otherwise hold your spot
                const mates = this.players.filter((q) => q.team === p.team && q.role !== 'goalie' && q.role !== 'you');
                const chaser = mates.reduce((a, b) => (dist(a, B) < dist(b, B) ? a : b));
                if (this.owner === p) { const g = oppGoal(p.team); ax = g.x - p.x; ay = g.y - p.y + Math.sin(this.t * 2 + p.homeY) * 60; if (Math.abs(g.x - p.x) < 320 && p.kickCD <= 0) this.kick(p, Math.atan2(g.y - p.y + rand(-70, 70), g.x - p.x), 560); }
                else if (p === chaser && !(this.owner && this.owner.team === p.team)) { ax = B.x - p.x; ay = B.y - p.y; }
                else { const push = this.owner && this.owner.team === p.team ? (p.team ? -140 : 140) : 0; ax = p.homeX + push - p.x; ay = p.homeY - p.y; if (Math.hypot(ax, ay) < 10) ax = ay = 0; }
            }
            const l = Math.hypot(ax, ay);
            if (l > 0) { p.vx = (ax / l) * sp; p.vy = (ay / l) * sp; p.facing = Math.atan2(ay, ax); p.walkT += dt; } else { p.vx *= 0.8; p.vy *= 0.8; }
            p.x = clamp(p.x + p.vx * dt, SOC.x1 + 10, SOC.x2 - 10); p.y = clamp(p.y + p.vy * dt, SOC.y1 + 10, SOC.y2 - 10);
            // grab the ball
            if (!this.owner && p.kickCD <= 0 && dist(p, B) < (p.role === 'goalie' ? 30 : 24)) {
                if (p.role === 'steve' && Math.random() < 0.35) { p.tripT = 1.2; this.kick(p, rand(0, 7), 300); this.pop(pick(['*TRIPS over the ball*', 'Steve: "That was a STRATEGY."', 'Steve: "I meant to do that."']), '#b6ff9e'); continue; }
                this.owner = p;
                if (p.role === 'goalie') { const g = oppGoal(p.team); this.kick(p, Math.atan2(g.y - p.y + rand(-160, 160), g.x - p.x), 620); if (!p.team) this.pop(pick(['WOOF! (Sparky SAVES it!)', '*Sparky catches it in his mouth*']), '#ffb347'); }
            }
            // steal it from the other team
            if (this.owner && this.owner.team !== p.team && p.kickCD <= 0 && dist(p, this.owner) < 26 && Math.random() < (p.role === 'you' ? 0.22 : p.team ? 0.16 : 0.08)) { this.owner.kickCD = 0.8; this.owner = p; Sound.play('swing'); }
        }
        // the ball
        if (this.owner) { const o = this.owner; B.x = o.x + Math.cos(o.facing) * 18; B.y = o.y + 6 + Math.sin(o.facing) * 10; B.vx = o.vx; B.vy = o.vy; }
        else {
            B.x += B.vx * dt; B.y += B.vy * dt; const f = Math.exp(-1.3 * dt); B.vx *= f; B.vy *= f;
            if (B.y < SOC.y1 || B.y > SOC.y2) { B.vy = -B.vy; B.y = clamp(B.y, SOC.y1, SOC.y2); }
            const inMouth = B.y > SOC.gy1 && B.y < SOC.gy2;
            if (B.x < SOC.x1) { if (inMouth) return this.goal(1); B.vx = -B.vx; B.x = SOC.x1; }
            if (B.x > SOC.x2) { if (inMouth) return this.goal(0); B.vx = -B.vx; B.x = SOC.x2; }
        }
        if (this.t <= 0) this.end();
    },
    goal(team) {
        this.score[team]++; this.phase = 'goal'; this.phaseT = 2; this.owner = null; Sound.play(team ? 'hurt' : 'win'); this.game.shake = 6;
        this.pop(team ? pick(['The Cogs score! (Sparky was chasing his tail.)', 'GOAL, Cogs!']) : pick(['GOOOOOAL!!!', 'FIRE DOG FC SCORES!', 'GOOOAL! Steve is doing a victory dance.']), team ? '#ff8fa3' : '#ffe066');
        if (this.score[team] >= SOC.win) this.end();
    },
    end() { this.phase = 'over'; this.phaseT = 1.5; this.won = this.score[0] > this.score[1]; },
    finish(game) {
        const pr = game.progress; game.state = 'play';
        if (this.won) {
            const first = !pr.seen.soccerWon; pr.seen.soccerWon = true;
            if (first) { pr.coins += 40; game.showBanner('FIRE DOG FC WINS!', 'The GOLDEN COG trophy... and 40 coins!', 4); }
            else { pr.coins += 10; game.showBanner('FIRE DOG FC WINS AGAIN!', '+10 coins', 3); }
            Dialog.start(first ? STORY.soccerWin : STORY.soccerWinAgain);
        } else Dialog.start(STORY.soccerLose);
        game.save();
    },
    draw(ctx, game) {
        // the square: cobblestones, painted lines, a ring of lanterns (the clocks are still stopped at 7:42)
        ctx.fillStyle = '#5a3a3a'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        ctx.fillStyle = '#6a8a4a'; ctx.fillRect(SOC.x1, SOC.y1, SOC.x2 - SOC.x1, SOC.y2 - SOC.y1);
        for (let i = 0; i < 12; i++) { ctx.fillStyle = i % 2 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.04)'; ctx.fillRect(SOC.x1 + i * 70, SOC.y1, 70, SOC.y2 - SOC.y1); }
        ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3;
        ctx.strokeRect(SOC.x1, SOC.y1, SOC.x2 - SOC.x1, SOC.y2 - SOC.y1);
        ctx.beginPath(); ctx.moveTo(VIEW_W / 2, SOC.y1); ctx.lineTo(VIEW_W / 2, SOC.y2); ctx.stroke();
        ctx.beginPath(); ctx.arc(VIEW_W / 2, (SOC.y1 + SOC.y2) / 2, 60, 0, 7); ctx.stroke();
        for (const [x, d] of [[SOC.x1, -1], [SOC.x2, 1]]) { ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(x, SOC.gy1, d * 30, SOC.gy2 - SOC.gy1); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.strokeRect(Math.min(x, x + d * 30), SOC.gy1, 30, SOC.gy2 - SOC.gy1); }
        drawClockFace(ctx, VIEW_W / 2, 60, 32, '#c9a27a');
        // players (sorted so lower ones are in front)
        const B = this.ball;
        const list = [...this.players].sort((a, b) => a.y - b.y);
        for (const p of list) {
            if (p.role === 'goalie' && !p.team) cutDog(ctx, p.x, p.y, 1.4, this.t, { facing: p.facing, moving: Math.hypot(p.vx, p.vy) > 20 });
            else if (p.role === 'steve') { ctx.save(); ctx.translate(p.x, p.y); if (p.tripT > 0) ctx.rotate(Math.PI / 2); drawLizard(ctx, 0, 0, { facing: p.facing }, this.t); ctx.restore(); if (p.tripT > 0) drawDizzyStars(ctx, p.x, p.y - 30, this.t); }
            else drawPerson(ctx, p.x, p.y, p.look, { facing: p.facing, moving: Math.hypot(p.vx, p.vy) > 20, walkT: p.walkT });
            if (p.role === 'you') outlinedText(ctx, '▼', p.x, p.y - 44, 14, '#ffe066');
        }
        ellipse(ctx, B.x, B.y + 6, 8, 3, 'rgba(0,0,0,0.35)'); circle(ctx, B.x, B.y, 8, '#ffffff'); circle(ctx, B.x - 2, B.y - 1, 3, '#1b1b1b');
        // scoreboard
        rrect(ctx, VIEW_W / 2 - 200, 10, 400, 40, 10, 'rgba(0,0,0,0.7)');
        outlinedText(ctx, `FIRE DOG FC  ${this.score[0]} - ${this.score[1]}  THE COGS`, VIEW_W / 2, 30, 18, '#ffe066');
        const m = Math.max(0, Math.ceil(this.t)); outlinedText(ctx, `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`, VIEW_W / 2 + 250, 30, 16, '#ffffff');
        outlinedText(ctx, 'WASD = run   SPACE = kick   first to 3!', VIEW_W / 2, VIEW_H - 18, 14, '#ffffff');
        if (this.phase === 'kickoff') outlinedText(ctx, 'KICKOFF!', VIEW_W / 2, VIEW_H / 2 - 120, 40, '#ffe066');
        if (this.word) outlinedText(ctx, this.word.text, VIEW_W / 2, 90, 22, this.word.color);
        if (this.phase === 'over') {
            ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
            outlinedText(ctx, this.won ? 'FIRE DOG FC WINS!' : this.score[0] === this.score[1] ? 'A TIE!' : 'THE COGS WIN!', VIEW_W / 2, VIEW_H / 2 - 20, 40, this.won ? '#ffe066' : '#ffffff');
            outlinedText(ctx, 'ENTER = done', VIEW_W / 2, VIEW_H / 2 + 30, 18, '#ffffff');
        }
    },
};
