// ============================================================
//  SOCCER.JS - FIRE DOG FC vs THE CLOCKVILLE COGS
//  (a just-for-fun game in Clockville's square, after the swarm)
//
//    WASD / arrows = run        SPACE = KICK (toward where you're running)
//    ENTER = PASS to the closest teammate (or, when they have it, call for it)
//    When the Cogs bring the ball near your goal, YOU control Steve (SPACE = TONGUE!).
//    Out of bounds = throw-ins, corners, goal kicks. Shove too hard = FREE KICK.
//    Get near the ball to dribble it. First to 3 goals wins!
//  Your team: you, Dana and Sparky. Steve is your GOALIE (he grabs shots with his TONGUE).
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
            P(380, 480, 0, 'dog', null, SETTINGS.dogName),
            P(90, 355, 0, 'goalie', null, SETTINGS.lizardName),
            P(600, 230, 1, 'field', COG_LOOK('#c9a24a'), 'Cog'),
            P(600, 480, 1, 'field', COG_LOOK('#c9a24a'), 'Cog'),
            P(700, 355, 1, 'field', COG_LOOK('#c9a24a'), 'Cog Captain'),
            P(870, 355, 1, 'goalie', COG_LOOK('#7a5a2a'), 'Cog Keeper'),
        ];
        this.resetBall(); this.owner = null; this.keeperMode = false; this.out = null; this.tongueT = 0; this.lastTouch = 0; Sound.play('whistle');
    },
    resetBall() { this.ball = { x: (SOC.x1 + SOC.x2) / 2, y: (SOC.y1 + SOC.y2) / 2, vx: 0, vy: 0, z: 0 }; this.owner = null; this.setp = null; this.passTarget = null; for (const p of this.players || []) { p.x = p.homeX; p.y = p.homeY; p.vx = p.vy = 0; } },
    pop(text, color = '#ffffff') { this.word = { text, color, t: 1.6 }; },
    kick(p, a, power) {
        const B = this.ball; this.owner = null; p.kickCD = 0.5; this.lastTouch = p.team;
        B.vx = Math.cos(a) * power; B.vy = Math.sin(a) * power; Sound.play('bonk');
    },
    // a pass: aim a little ahead of where your teammate is running, just hard enough to get there
    passTo(p, q) {
        const tx = q.x + q.vx * 0.3, ty = q.y + q.vy * 0.3, d = Math.hypot(tx - p.x, ty - p.y);
        this.kick(p, Math.atan2(ty - p.y, tx - p.x), clamp(d * 1.5 + 120, 260, 720));
        this.passTarget = q; this.passT = 1.6;
    },
    nearestMate(p) {
        const mates = this.players.filter((q) => q.team === p.team && q !== p && q.role !== 'goalie');
        return mates.length ? mates.reduce((a, b) => (dist(a, p) < dist(b, p) ? a : b)) : null;
    },
    // ---- STEVE'S TONGUE: snag the ball from way out ----
    tongue(p, manual) {
        const B = this.ball; p.tongueCD = manual ? 0.6 : 1.1;
        const d = dist(p, B), reach = manual ? 100 : 80;
        if (d < reach && !(this.owner && this.owner.team === p.team) && (manual || Math.random() < 0.55)) {
            this.tongueT = 0.35; this.tongueFx = { x: B.x, y: B.y };
            if (this.owner) this.owner.kickCD = 0.8;
            this.owner = null; B.x = p.x + 10; B.y = p.y; B.vx = B.vy = 0; p.kickCD = 0; this.licked = true;
            this.pop(pick(['SHLURP! Steve tongue-grabs it!', 'THWAP! The TONGUE!', 'Steve: "Nothing gets past the tongue."']), '#b6ff9e'); Sound.play('swing');
        } else if (manual) {
            const a = angleTo(p, B); this.tongueT = 0.25; this.tongueFx = { x: p.x + Math.cos(a) * Math.min(d, reach), y: p.y - 14 + Math.sin(a) * Math.min(d, reach) };
        }
    },
    // ---- the ball went OUT: let everybody SEE it roll out, then the whistle ----
    goOut(type, team, x, y) { this.out = { args: [type, team, x, y], t: 0.9 }; this.owner = null; this.pop('OUT!', '#ffffff'); },
    // ---- the ball went OUT, or somebody fouled: line up a set piece ----
    //   type: 'throw' (sideline), 'corner', 'goalkick', 'free'
    setPiece(type, team, x, y) {
        const B = this.ball; B.vx = B.vy = 0; this.owner = null; this.passTarget = null;
        B.x = clamp(x, SOC.x1 + 6, SOC.x2 - 6); B.y = clamp(y, SOC.y1 + 6, SOC.y2 - 6);
        const me = this.players[0];
        let taker;
        if (type === 'goalkick') taker = this.players.find((q) => q.team === team && q.role === 'goalie');
        else if (team === 0) taker = me;                                       // YOU take your team's throw-ins, corners and free kicks
        else taker = this.players.filter((q) => q.team === 1 && q.role !== 'goalie').reduce((a, b) => (dist(a, B) < dist(b, B) ? a : b));
        // the taker stands behind the ball (on the field side)
        const goalX = team ? SOC.x1 : SOC.x2, back = Math.atan2(B.y - (SOC.y1 + SOC.y2) / 2, B.x - goalX);
        taker.x = clamp(B.x + Math.cos(back) * 22, SOC.x1 + 10, SOC.x2 - 10); taker.y = clamp(B.y + Math.sin(back) * 22, SOC.y1 + 10, SOC.y2 - 10);
        taker.vx = taker.vy = 0;
        this.setp = { type, team, taker, t: type === 'goalkick' ? 1.2 : 1.6, aim: Math.atan2((SOC.gy1 + SOC.gy2) / 2 - B.y, goalX - B.x) };
        const names = { throw: 'THROW-IN', corner: 'CORNER KICK', goalkick: 'GOAL KICK', free: 'FREE KICK' };
        this.pop(`${names[type]}: ${team ? 'THE COGS' : 'FIRE DOG FC'}`, team ? '#ff8fa3' : '#ffe066');
        Sound.play('whistle');
    },
    takeSetPiece(dt) {
        const S = this.setp, B = this.ball, p = S.taker, me = this.players[0];
        S.t -= dt;
        // everybody else backs off from the ball
        for (const q of this.players) {
            if (q === p) continue;
            if (q.team !== S.team && dist(q, B) < 90) { const a = angleTo(B, q); q.x = clamp(B.x + Math.cos(a) * 90, SOC.x1 + 10, SOC.x2 - 10); q.y = clamp(B.y + Math.sin(a) * 90, SOC.y1 + 10, SOC.y2 - 10); }
        }
        const power = S.type === 'throw' ? 470 : S.type === 'corner' ? 620 : 640;
        if (p === me) {
            // aim with the arrows, SPACE = kick (or throw), ENTER = pass to the nearest teammate
            const ax = (Input.down('d', 'arrowright') ? 1 : 0) - (Input.down('a', 'arrowleft') ? 1 : 0), ay = (Input.down('s', 'arrowdown') ? 1 : 0) - (Input.down('w', 'arrowup') ? 1 : 0);
            if (ax || ay) S.aim = Math.atan2(ay, ax);
            p.facing = S.aim;
            if (S.t <= 0 && Input.hit(' ', 'j')) { this.setp = null; this.kick(p, S.aim, power); }
            else if (S.t <= 0 && Input.hit('enter')) { const q = this.nearestMate(p); this.setp = null; if (q) this.passTo(p, q); else this.kick(p, S.aim, power); }
            return;
        }
        if (S.t > 0) return;
        // the computer takes it
        this.setp = null;
        const goal = { x: p.team ? SOC.x1 : SOC.x2, y: (SOC.gy1 + SOC.gy2) / 2 };
        if (S.type === 'goalkick') { this.kick(p, Math.atan2(rand(SOC.y1 + 80, SOC.y2 - 80) - p.y, (SOC.x1 + SOC.x2) / 2 - p.x), 640); return; }
        if (S.type === 'corner') { this.kick(p, Math.atan2(goal.y + rand(-60, 60) - B.y, (p.team ? SOC.x1 + 110 : SOC.x2 - 110) - B.x), 560); return; }
        if (S.type === 'free' && Math.abs(goal.x - B.x) < 380) { this.kick(p, Math.atan2(goal.y + rand(-70, 70) - B.y, goal.x - B.x), 600); return; }
        const q = this.nearestMate(p); if (q) this.passTo(p, q); else this.kick(p, Math.atan2(goal.y - B.y, goal.x - B.x), power);
    },
    update(dt, game) {
        if (Dialog.active) return;
        if (this.word) { this.word.t -= dt; if (this.word.t <= 0) this.word = null; }
        if (this.phase === 'over') { this.phaseT -= dt; if (this.phaseT <= 0 && Input.hit('enter', ' ')) this.finish(game); return; }
        if (this.phase === 'kickoff' || this.phase === 'goal') { this.phaseT -= dt; if (this.phaseT <= 0) { if (this.phase === 'goal') this.resetBall(); this.phase = 'play'; } if (this.phase !== 'play') return; }
        if (this.tongueT > 0) this.tongueT -= dt;
        if (this.out) {                                             // the ball rolls on past the line...
            const B = this.ball, O = this.out; O.t -= dt;
            B.x = clamp(B.x + B.vx * dt, 8, VIEW_W - 8); B.y = clamp(B.y + B.vy * dt, 60, VIEW_H - 30); const f = Math.exp(-2.5 * dt); B.vx *= f; B.vy *= f;
            for (const q of this.players) { q.vx *= 0.85; q.vy *= 0.85; }
            if (O.t <= 0) { this.out = null; this.setPiece(...O.args); }
            return;
        }
        if (this.setp) { this.takeSetPiece(dt); return; }          // (the clock stops for set pieces)
        this.t -= dt;
        if (this.passT > 0) { this.passT -= dt; if (this.passT <= 0) this.passTarget = null; }
        const B = this.ball, me = this.players[0], oppGoal = (team) => ({ x: team ? SOC.x1 : SOC.x2, y: (SOC.gy1 + SOC.gy2) / 2 });
        const keeper = this.players.find((q) => q.team === 0 && q.role === 'goalie');
        // the Cogs are coming at your goal? YOU take over Steve!
        const danger = B.x < SOC.x1 + 300 && !(this.owner && this.owner.team === 0);
        if (danger !== this.keeperMode) { this.keeperMode = danger; if (danger) this.pop('YOU\'RE STEVE! SPACE = TONGUE GRAB!', '#b6ff9e'); }
        const controlled = this.keeperMode ? keeper : me;
        // ENTER: pass it! (or, if a teammate has it, call for it)
        if (Input.hit('enter') && this.owner && this.owner.team === 0) {
            if (this.owner === me) { const q = this.nearestMate(me); if (q) this.passTo(me, q); }
            else if (this.owner.role !== 'goalie' && !this.keeperMode) { this.passTo(this.owner, me); this.pop(pick(['"Here! I\'m open!"', '"Pass it!"']), '#ffffff'); }
        }
        for (const p of this.players) {
            p.kickCD -= dt; p.tripT -= dt; p.tongueCD = (p.tongueCD || 0) - dt;
            let ax = 0, ay = 0, sp = p.role === 'goalie' ? 240 : p.team ? 228 : 215;
            if (p.tripT > 0) { p.vx *= 0.9; p.vy *= 0.9; continue; }
            if (p === controlled) {
                ax = (Input.down('d', 'arrowright') ? 1 : 0) - (Input.down('a', 'arrowleft') ? 1 : 0);
                ay = (Input.down('s', 'arrowdown') ? 1 : 0) - (Input.down('w', 'arrowup') ? 1 : 0);
                sp = p.role === 'goalie' ? 270 : 250;
                if (p.role === 'goalie') {
                    if (p.x > SOC.x1 + 150 && ax > 0) ax = 0;      // Steve stays near his goal
                    if (Input.hit(' ', 'j') && this.owner !== p) this.tongue(p, true);
                }
                if (Input.hit(' ', 'j') && this.owner === p) { const g = oppGoal(0); const aim = ax || ay ? Math.atan2(ay, ax) : Math.atan2(g.y - p.y, g.x - p.x); this.kick(p, aim, 640); }
            } else if (p.role === 'goalie') {
                // stay in the goal, follow the ball up and down
                const gx = p.team ? SOC.x2 - 30 : SOC.x1 + 30, ty = clamp(B.y, SOC.gy1 - 10, SOC.gy2 + 10);
                ax = gx - p.x; ay = ty - p.y;
                if (dist(p, B) < 150 && (p.team ? B.x > SOC.x2 - 170 : B.x < SOC.x1 + 170)) { ax = B.x - p.x; ay = B.y - p.y; }
                // Steve flicks his tongue at shots coming in
                if (!p.team && p.tongueCD <= 0 && dist(p, B) > 30 && dist(p, B) < 80 && (B.vx < -60 || (this.owner && this.owner.team === 1))) this.tongue(p, false);
                const l = Math.hypot(ax, ay); if (l < 6) ax = ay = 0;
            } else {
                // field players: chase the ball if you're the closest on your team... otherwise hold your spot
                const mates = this.players.filter((q) => q.team === p.team && q.role !== 'goalie' && q !== controlled);
                const chaser = mates.reduce((a, b) => (dist(a, B) < dist(b, B) ? a : b));
                if (this.owner === p) {
                    const g = oppGoal(p.team); ax = g.x - p.x; ay = g.y - p.y + Math.sin(this.t * 2 + p.homeY) * 60;
                    // Dana and Steve pass to YOU when you're open up ahead
                    if (!p.team && !this.keeperMode && me.x > p.x + 60 && dist(me, p) < 400 && p.kickCD <= 0 && Math.random() < dt * 0.9) this.passTo(p, me);
                    else if (Math.abs(g.x - p.x) < 320 && p.kickCD <= 0) this.kick(p, Math.atan2(g.y - p.y + rand(-70, 70), g.x - p.x), 560);
                }
                else if (this.passTarget === p && !this.owner) { ax = B.x - p.x; ay = B.y - p.y; }
                else if (p === chaser && !(this.owner && this.owner.team === p.team)) { ax = B.x - p.x; ay = B.y - p.y; }
                else { const push = this.owner && this.owner.team === p.team ? (p.team ? -140 : 140) : 0; ax = p.homeX + push - p.x; ay = p.homeY - p.y; if (Math.hypot(ax, ay) < 10) ax = ay = 0; }
            }
            const l = Math.hypot(ax, ay);
            if (l > 0) { p.vx = (ax / l) * sp; p.vy = (ay / l) * sp; p.facing = Math.atan2(ay, ax); p.walkT += dt; } else { p.vx *= 0.8; p.vy *= 0.8; }
            p.x = clamp(p.x + p.vx * dt, SOC.x1 + 10, SOC.x2 - 10); p.y = clamp(p.y + p.vy * dt, SOC.y1 + 10, SOC.y2 - 10);
            // grab the ball
            if (!this.owner && p.kickCD <= 0 && dist(p, B) < (p.role === 'goalie' ? 30 : 24)) {
                if (p.role === 'steve' && Math.random() < 0.35) { p.tripT = 1.2; this.kick(p, rand(0, 7), 300); this.pop(pick(['*TRIPS over the ball*', 'Steve: "That was a STRATEGY."', 'Steve: "I meant to do that."']), '#b6ff9e'); continue; }
                this.owner = p; this.lastTouch = p.team; if (this.passTarget === p) this.passTarget = null;
                if (p.role === 'goalie') { const g = oppGoal(p.team); this.kick(p, Math.atan2(g.y - p.y + rand(-160, 160), g.x - p.x), 620); if (!p.team && !this.licked) this.pop(pick(['Steve SAVES it! (with his belly)', 'Steve: \"Mine!\"']), '#b6ff9e'); this.licked = false; }
            }
            // steal it from the other team (push too hard and it's a FOUL: free kick!)
            if (this.owner && this.owner.team !== p.team && p.kickCD <= 0 && dist(p, this.owner) < 26 && Math.random() < (p === controlled ? 0.22 : p.team ? 0.16 : 0.08)) {
                if (Math.random() < 0.06) { const o = this.owner; p.kickCD = 1; this.pop(p.team ? 'FOUL on the Cogs!' : 'FOUL! Too much shoving!', '#ffffff'); this.setPiece('free', o.team, o.x, o.y); return; }
                this.owner.kickCD = 0.8; this.owner = p; this.lastTouch = p.team; Sound.play('swing');
            }
        }
        // the ball
        if (this.owner) { const o = this.owner; B.x = o.x + Math.cos(o.facing) * 18; B.y = o.y + 6 + Math.sin(o.facing) * 10; B.vx = o.vx; B.vy = o.vy; }
        else {
            B.x += B.vx * dt; B.y += B.vy * dt; const f = Math.exp(-1.3 * dt); B.vx *= f; B.vy *= f;
            // OUT over a sideline: throw-in for the team that DIDN'T touch it last
            if (B.y < SOC.y1 || B.y > SOC.y2) return this.goOut('throw', 1 - (this.lastTouch || 0), B.x, B.y < SOC.y1 ? SOC.y1 : SOC.y2);
            const inMouth = B.y > SOC.gy1 && B.y < SOC.gy2;
            // over an END line: goal! ...or a corner kick, or a goal kick
            for (const [line, defend] of [[SOC.x1, 0], [SOC.x2, 1]]) {
                if (defend ? B.x <= line : B.x >= line) continue;
                if (inMouth) return this.goal(1 - defend);
                if (this.lastTouch === defend) return this.goOut('corner', 1 - defend, line, B.y < (SOC.y1 + SOC.y2) / 2 ? SOC.y1 : SOC.y2);
                return this.goOut('goalkick', defend, defend ? SOC.x2 - 70 : SOC.x1 + 70, (SOC.gy1 + SOC.gy2) / 2);
            }
        }
        if (this.t <= 0) this.end();
    },
    goal(team) {
        this.score[team]++; this.phase = 'goal'; this.phaseT = 2; this.owner = null; Sound.play(team ? 'hurt' : 'win'); this.game.shake = 6;
        this.pop(team ? pick(['The Cogs score! (Steve was licking his own eyeball.)', 'GOAL, Cogs!']) : pick(['GOOOOOAL!!!', 'FIRE DOG FC SCORES!', 'GOOOAL! Steve is doing a victory dance in the goal.']), team ? '#ff8fa3' : '#ffe066');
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
        // THE COGS STADIUM: stands all the way around, packed with fans
        ctx.fillStyle = '#5a4a3e'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        const cheer = this.phase === 'goal' ? 8 : 2, fan = ['#c9a24a', '#2f80ed', '#ff6fd8', '#ffffff', '#27ae60', '#c0392b'], skin = ['#f2c18d', '#8d5524', '#ffdbb5', '#b5774a'];
        for (let row = 0; row < 3; row++) {
            ctx.fillStyle = row % 2 ? '#6a5848' : '#74604e'; ctx.fillRect(0, 8 + row * 30, VIEW_W, 28); ctx.fillRect(0, SOC.y2 + 8 + row * 12, VIEW_W, 12);
            for (let i = 0; i < 38; i++) {
                const fx = 14 + i * 25 + (row % 2) * 12, fy = 30 + row * 30 - Math.abs(Math.sin(this.t * 6 + i * 1.7 + row)) * cheer;
                if (fx > VIEW_W / 2 - 210 && fx < VIEW_W / 2 + 210 && row < 2) continue;      // (room for the scoreboard)
                ctx.fillStyle = fan[(i * 7 + row * 3) % fan.length]; ctx.fillRect(fx - 7, fy - 4, 14, 10); circle(ctx, fx, fy - 9, 6, skin[(i + row) % skin.length]);
            }
        }
        for (const sx of [0, SOC.x2 + 12]) for (let j = 0; j < 14; j++) { const fy = SOC.y1 + 16 + j * 34 - Math.abs(Math.sin(this.t * 5 + j)) * cheer; ctx.fillStyle = fan[j % fan.length]; ctx.fillRect(sx + 18, fy - 4, 14, 10); circle(ctx, sx + 25, fy - 9, 6, skin[j % skin.length]); }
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
            if (p.role === 'dog') cutDog(ctx, p.x, p.y, 1.4, this.t, { facing: p.facing, moving: Math.hypot(p.vx, p.vy) > 20 });
            else if (p.role === 'goalie' && !p.team) {
                drawLizard(ctx, p.x, p.y, { facing: p.facing }, this.t);
                if (this.tongueT > 0) { const T = this.tongueFx; ctx.strokeStyle = '#ff6f91'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p.x + 6, p.y - 14); ctx.lineTo(T.x, T.y); ctx.stroke(); circle(ctx, T.x, T.y, 7, '#ff6f91'); }
            }
            else if (p.role === 'steve') { ctx.save(); ctx.translate(p.x, p.y); if (p.tripT > 0) ctx.rotate(Math.PI / 2); drawLizard(ctx, 0, 0, { facing: p.facing }, this.t); ctx.restore(); if (p.tripT > 0) drawDizzyStars(ctx, p.x, p.y - 30, this.t); }
            else drawPerson(ctx, p.x, p.y, p.look, { facing: p.facing, moving: Math.hypot(p.vx, p.vy) > 20, walkT: p.walkT });
            const ctrl = this.keeperMode ? p.role === 'goalie' && !p.team : p.role === 'you';
            if (ctrl) outlinedText(ctx, '▼', p.x, p.y - 44, 14, '#ffe066');
        }
        // set piece: an aiming arrow when it's YOUR kick
        if (this.setp && this.setp.taker === this.players[0]) {
            const a = this.setp.aim; ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 4; ctx.setLineDash([8, 8]);
            ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(B.x + Math.cos(a) * 110, B.y + Math.sin(a) * 110); ctx.stroke(); ctx.setLineDash([]);
        }
        ellipse(ctx, B.x, B.y + 6, 8, 3, 'rgba(0,0,0,0.35)'); circle(ctx, B.x, B.y, 8, '#ffffff'); circle(ctx, B.x - 2, B.y - 1, 3, '#1b1b1b');
        // scoreboard
        rrect(ctx, VIEW_W / 2 - 200, 10, 400, 40, 10, 'rgba(0,0,0,0.7)');
        outlinedText(ctx, `FIRE DOG FC  ${this.score[0]} - ${this.score[1]}  THE COGS`, VIEW_W / 2, 30, 18, '#ffe066');
        const m = Math.max(0, Math.ceil(this.t)); outlinedText(ctx, `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`, VIEW_W / 2 + 250, 30, 16, '#ffffff');
        const yours = this.setp && this.setp.taker === this.players[0];
        outlinedText(ctx, yours ? 'Arrows = aim   SPACE = kick it   ENTER = pass to a teammate' : this.keeperMode ? 'YOU’RE STEVE! Arrows = move   SPACE = TONGUE GRAB the ball!' : 'WASD = run   SPACE = kick   ENTER = pass (or call for it)   first to 3!', VIEW_W / 2, VIEW_H - 18, 14, yours || this.keeperMode ? '#ffe066' : '#ffffff');
        if (this.phase === 'kickoff') outlinedText(ctx, 'KICKOFF!', VIEW_W / 2, VIEW_H / 2 - 120, 40, '#ffe066');
        if (this.word) outlinedText(ctx, this.word.text, VIEW_W / 2, 90, 22, this.word.color);
        if (this.phase === 'over') {
            ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
            outlinedText(ctx, this.won ? 'FIRE DOG FC WINS!' : this.score[0] === this.score[1] ? 'A TIE!' : 'THE COGS WIN!', VIEW_W / 2, VIEW_H / 2 - 20, 40, this.won ? '#ffe066' : '#ffffff');
            outlinedText(ctx, 'ENTER = done', VIEW_W / 2, VIEW_H / 2 + 30, 18, '#ffffff');
        }
    },
};
