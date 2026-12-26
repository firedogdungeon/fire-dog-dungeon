// ============================================================
//  STEALTH.JS  -  sneaking into the jail (until MEGA-COP calls)
//
//  Guards walk their rounds. You can see where they look: stay out of their light!
//  Crates block their view. Under the CARDBOARD BOX they don't know you... as long as you sit still.
//  Spotted? "!" They come running. Get out of sight and stay there until they give up.
//  Caught? No hearts lost: you just start again a little way back.
//  Sneak up on somebody who hasn't seen you, and one bonk is enough.
//
//  (The rules are the same in every version of the game. Only the PLACE is different: see Sneak.PLACE.)
// ============================================================
const Sneak = {
    RANGE: 235, HALF: 0.52,          // how far and how wide they see
    HIDE_TIME: 7,                    // how long they keep looking after they lost you
    WALK: 72, RUN: 172,

    // the way in: the storage rooms under the cell block. Squares: [across, down], counted from the wall line under Dana's hall.
    PLACE: {
        zone(game) { return game.sneakRow * TILE; },
        at(game, q) { return { x: (q[0] + 0.5) * TILE, y: (game.sneakRow + q[1] + 0.5) * TILE }; },
        inside(game, p) { return p.y > (game.sneakRow + 1) * TILE; },
        //   walk: the round he walks.   stand + looks: he stays there and looks around (direction, seconds)
        GUARDS: [
            { walk: [[13, 18], [19, 18], [19, 21], [13, 21]] },
            { walk: [[31, 21], [31, 18], [25, 18], [25, 21]] },
            { walk: [[29, 10], [9, 10]], rest: 1.1 },
            { walk: [[21, 13], [27, 13], [27, 10], [21, 10]] },
            { stand: [8, 12], looks: [[0, 1.7], [Math.PI / 2, 1.5], [Math.PI, 1.3], [Math.PI / 2, 1.2]] },
            { walk: [[11, 5], [11, 3], [19, 3], [19, 5], [19, 3], [11, 3]], rest: 0.5 },
            { walk: [[24, 3], [33, 3]], rest: 1.2 },
        ],
        POINTS: [[2, 19], [36, 14], [4, 6]],         // where you start again: one for each room
        BOX: [7, 21],
    },

    start(game) {
        const P = this.PLACE;
        const S = game.sneak = { on: true, alert: null, guards: [], caught: 0, box: false, boxWalk: 0, cp: 0, P, held: [], sleepT: 0 };
        P.GUARDS.forEach((R) => {
            const at = P.at(game, R.stand || R.walk[0]), g = new SneakGuard(at.x, at.y, R);
            g.pts = R.walk ? R.walk.map((q) => P.at(game, q)) : null; g.home = at; S.guards.push(g); game.enemies.push(g);
        });
        S.points = P.POINTS.map((q) => P.at(game, q));
        S.boxAt = game.progress.seen.sneakBox ? null : P.at(game, P.BOX);
        // everybody else in the building stays where they are until you get there
        for (const e of game.enemies) if (!(e instanceof SneakGuard)) {
            if (e instanceof JailTurret) { const u = e.update; e.update = function (dt, g) { if (g.sneak && g.sneak.on && !g.sneak.alert) { this.aggro = false; this.state = 'track'; this.timer = 1; this.t += dt; this.flash -= dt; return; } return u.call(this, dt, g); }; }
            else if (e.isGuard && e.y > P.zone(game) - 8 * TILE) { e.update = function () { }; S.held.push(e); }
        }
        game.alarmOn = false; game.jailCheckpoint = S.points[0];
    },
    // MEGA-COP has called (or you were already past here): no more sneaking
    stop(game) {
        const S = game.sneak; if (!S || !S.on) return;
        S.on = false; S.alert = null; this.box(game, false);
        for (const e of S.held) delete e.update;
        game.enemies = game.enemies.filter((e) => !(e instanceof SneakGuard) || e.dizzy);
    },

    clear(L, x1, y1, x2, y2) {
        const d = Math.hypot(x2 - x1, y2 - y1), n = Math.ceil(d / 10);
        for (let i = 1; i < n; i++) if (L.isSolid(Math.floor((x1 + (x2 - x1) * i / n) / TILE), Math.floor((y1 + (y2 - y1) * i / n) / TILE))) return false;
        return true;
    },
    // how well does he see you? 0 = not at all, 1 = right in front of him
    sees(game, g) {
        const p = game.player, S = game.sneak, d = dist(g, p);
        if (g.dizzy || g.stunT > 0 || p.hp <= 0 || p.invuln > 1) return 0;
        if (S.box && S.boxWalk <= 0 && !(S.alert && S.alert.sure > 0)) return 0;                 // just a box. Boxes are fine.
        const far = S.box ? 150 : S.alert ? this.RANGE * 1.25 : this.RANGE;
        if (d > far || Math.abs(angleDiff(g.facing, angleTo(g, p))) > this.HALF + (d < 60 ? 0.35 : 0)) return 0;
        return this.clear(game.level, g.x, g.y, p.x, p.y) ? 1 - d / far * 0.75 : 0;
    },
    // the next step on the way to a spot (around the crates)
    way(L, from, to) {
        const W = L.w, fx = Math.floor(from.x / TILE), fy = Math.floor(from.y / TILE), tx = Math.floor(to.x / TILE), ty = Math.floor(to.y / TILE);
        if (fx === tx && fy === ty || this.wide(L, from, to)) return to;
        const prev = new Map([[ty * W + tx, null]]), q = [[tx, ty]];
        for (let i = 0; i < q.length && i < 1500; i++) {
            const [x, y] = q[i];
            if (x === fx && y === fy) { const n = prev.get(y * W + x); return n ? { x: (n[0] + 0.5) * TILE, y: (n[1] + 0.5) * TILE } : to; }
            for (const [a, b] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) if (!prev.has(b * W + a) && !L.isSolid(a, b)) { prev.set(b * W + a, [x, y]); q.push([a, b]); }
        }
        return null;
    },
    wide(L, a, b) { const n = angleTo(a, b) + Math.PI / 2, x = Math.cos(n) * 16, y = Math.sin(n) * 16; return this.clear(L, a.x + x, a.y + y, b.x + x, b.y + y) && this.clear(L, a.x - x, a.y - y, b.x - x, b.y - y); },

    box(game, on) {
        const S = game.sneak, p = game.player; if (S.box === on) return;
        S.box = on; p.hidden = on; p.noWeapon = on; S.boxWalk = 0; S.boxT = 0; Sound.play('select');
        if (!on) p.noWeapon = false;
    },
    spotted(game, g) {
        const S = game.sneak, p = game.player;
        if (S.alert) { S.alert.t = this.HIDE_TIME; S.alert.sure = 0.5; S.alert.last = { x: p.x, y: p.y }; return; }
        S.alert = { t: this.HIDE_TIME, sure: 0.5, last: { x: p.x, y: p.y } };
        game.alarmOn = true; Sound.play('whistle'); game.shake = 5;
        // (not the whole building: the three who are closest)
        S.guards.filter((e) => !e.dizzy).sort((a, b) => dist(a, p) - dist(b, p)).slice(0, 3).forEach((e) => { e.mode = 'chase'; e.bang = 1; e.sus = 0; });
        g.mode = 'chase'; g.bang = 1;
        if (!game.progress.seen.sneakSpotted) { game.progress.seen.sneakSpotted = true; Dialog.start(STORY.sneakSpotted); }
    },
    calm(game) {
        const S = game.sneak; S.alert = null; game.alarmOn = false; Sound.play('powerdown');
        const g = S.guards.filter((e) => e.mode === 'chase' && !e.dizzy)[0];
        for (const e of S.guards) if (e.mode === 'chase') { e.mode = 'back'; e.sus = 0; }
        if (g) FloatText.add(g.x, g.y - 50, pick(['Hm. Must have been a rat.', 'Nobody here. Just boxes.', 'I\'m not writing a report about this.', 'My feet hurt.']), '#ffffff', 15);
        game.showBanner('ALL CLEAR', 'They gave up. Keep going!', 1.8);
    },
    grab(game) {
        const S = game.sneak, p = game.player, to = S.points[S.cp];
        S.caught++; S.alert = null; game.alarmOn = false; this.box(game, false);
        Sound.play('gate'); game.shake = 8;
        p.x = to.x; p.y = to.y; p.kx = p.ky = 0; p.invuln = 2; game.shots = [];
        for (const a of game.allies) a.teleportTo(p);
        for (const e of S.guards) if (!e.dizzy) { e.x = e.home.x; e.y = e.home.y; e.mode = 'walk'; e.i = 0; e.wait = 0; e.sus = 0; }
        game.snapCamera();
        game.showBanner('CAUGHT!', S.caught % 3 === 0 ? 'TIP: under the box, sit STILL when they look your way.' : 'They put you out the back door. (You know the way in.)', 3);
    },

    update(game, dt) {
        const S = game.sneak, p = game.player; if (!S || !S.on) return;
        if (!S.P.inside(game, p)) {                       // out of the storage rooms: here comes the call
            const saw = game.progress.seen.jailRadio;
            this.stop(game); game.turretsOff = true; game.shots = game.shots.filter((s) => s.team !== 'bad');
            const off = () => {
                game.alarmOn = false;
                for (const e of game.enemies) if (e.switchOff && !e.off) e.switchOff();
                Sound.play('powerdown'); game.jailCheckpoint = { x: game.player.x, y: game.player.y };
                game.showBanner('TURRETS: OFF', `Thanks, ${SETTINGS.robotName}! (Shhh...)`, 2.5);
            };
            if (saw) off(); else { game.progress.seen.jailRadio = true; Dialog.start(STORY.megacopRadio, off); }
            return;
        }
        S.points.forEach((q, i) => { if (i > S.cp && dist(q, p) < 130) { S.cp = i; game.jailCheckpoint = q; if (!S.alert) FloatText.add(p.x, p.y - 56, 'Checkpoint!', '#9be7ff', 15); } });
        // the box
        if (S.boxAt && dist(S.boxAt, p) < 40) { S.boxAt = null; game.progress.seen.sneakBox = true; Sound.play('powerup'); Dialog.start(STORY.sneakBox); return; }
        if (game.progress.seen.sneakBox) {
            S.boxT = (S.boxT || 0) + dt;
            if (Input.hit('enter') && S.boxT > 0.2 && !game.prompt) this.box(game, !S.box);
            if (S.box) { p.slowT = Math.max(p.slowT || 0, 0.08); S.boxWalk = p.moving ? 0.25 : S.boxWalk - dt; }
        }
        // who sees you?
        if (S.alert) { S.alert.sure -= dt; S.alert.t -= dt; }
        for (const g of S.guards) {
            const k = this.sees(game, g); g.seeing = k > 0;
            if (!k) { g.sus = Math.max(0, g.sus - dt * 0.5); continue; }
            if (S.alert && g.mode === 'chase') { this.spotted(game, g); if (dist(g, p) < 34) { this.grab(game); return; } continue; }
            g.sus += dt * (0.9 + k * 3.2) * (S.box ? 0.6 : 1);
            if (g.sus >= 1) this.spotted(game, g);
        }
        if (S.alert && S.alert.t <= 0) this.calm(game);
    },

    // ---------- drawing (flat version) ----------
    drawGround(ctx, game) {
        const S = game.sneak; if (!S || !S.on) return;
        if (S.boxAt) { drawBox(ctx, S.boxAt.x - 24, S.boxAt.y - 28, game.time, false); outlinedText(ctx, 'a BOX', S.boxAt.x, S.boxAt.y - 30 + Math.sin(game.time * 4) * 3, 13, '#ffe066'); }
        for (const g of S.guards) {
            if (g.dizzy || g.stunT > 0 || Math.abs(g.x - game.player.x) > 800) continue;
            const c = g.mode === 'chase' ? '255,70,60' : g.sus > 0.3 ? '255,170,60' : '255,244,170', R = this.RANGE * (S.alert ? 1.25 : 1);
            const G = ctx.createRadialGradient(g.x, g.y, 10, g.x, g.y, R); G.addColorStop(0, `rgba(${c},0.42)`); G.addColorStop(1, `rgba(${c},0.10)`);
            ctx.fillStyle = G; ctx.beginPath(); ctx.moveTo(g.x, g.y);
            for (let i = 0; i <= 16; i++) { const a = g.facing - this.HALF + this.HALF * 2 * i / 16, d = rayLength(game.level, g.x, g.y, a, R); ctx.lineTo(g.x + Math.cos(a) * d, g.y + Math.sin(a) * d); }
            ctx.closePath(); ctx.fill();
        }
    },
    drawAbove(ctx, game) {
        const S = game.sneak, p = game.player; if (!S || !S.on) return;
        if (S.box) { const hop = S.boxWalk > 0 ? Math.abs(Math.sin(game.time * 12)) * 3 : 0; drawBox(ctx, p.x - 24, p.y - 28 - hop, game.time, true); }
        for (const g of S.guards) {
            if (g.dizzy) continue;
            if (g.bang > 0) outlinedText(ctx, '!', g.x, g.y - 50 - (1 - g.bang) * 8, 38, '#ff4d3a');
            else if (g.sus > 0.3 && g.mode !== 'chase') outlinedText(ctx, '?', g.x, g.y - 48, 26, '#ffc24d');
        }
    },
    drawHud(ctx, game) {
        const S = game.sneak; if (!S || !S.on) return;
        if (S.alert) {
            const seen = S.alert.sure > 0, w = 260, x = (VIEW_W - w) / 2;
            outlinedText(ctx, seen ? '!! THEY SEE YOU !!' : 'HIDE! They\'re looking for you...', VIEW_W / 2, 96, 20, seen ? '#ff5e4a' : '#ffc24d');
            rrect(ctx, x, 110, w, 12, 5, 'rgba(0,0,0,0.65)'); rrect(ctx, x + 2, 112, Math.max(4, (w - 4) * clamp(S.alert.t / this.HIDE_TIME, 0, 1)), 8, 4, seen ? '#ff5e4a' : '#ffc24d');
        } else if (game.progress.seen.sneakBox && !Dialog.active) outlinedText(ctx, S.box ? 'ENTER = out of the box' : 'ENTER = under the box', VIEW_W / 2, VIEW_H - 44, 15, '#ffe066');
    },
};

// a guard on his round
class SneakGuard extends JailGuard {
    constructor(x, y, R) {
        super(x, y);
        this.R = R; this.mode = 'walk'; this.i = 0; this.wait = 0; this.sus = 0; this.bang = 0; this.look2 = 0; this.stepT = 0; this.step = null; this.lookA = 0;
        this.facing = R.looks ? R.looks[0][0] : 0;
    }
    turn(a, dt, k = 4.2) { this.facing += clamp(angleDiff(this.facing, a), -k * dt, k * dt); }
    go(to, speed, dt, game) {          // walks there (around things). true = he is there
        if (dist(this, to) < 7) return true;
        this.stepT -= dt;
        if (this.stepT <= 0 || !this.step) { this.stepT = 0.25; this.step = Sneak.way(game.level, this, to) || to; }
        const a = angleTo(this, this.step); this.turn(a, dt, this.mode === 'chase' ? 7 : 4.2);
        if (Math.abs(angleDiff(this.facing, a)) < 1.1) { this.vx = Math.cos(a) * speed; this.vy = Math.sin(a) * speed; }
        if (dist(this, this.step) < 9) this.stepT = 0;
        return false;
    }
    update(dt, game) {
        this.vx = this.vy = 0; this.bang -= dt;
        const S = game.sneak;
        if (this.dizzy || !S || !S.on) { this.physics(dt, game); return; }
        if (this.mode === 'chase' && S.alert) {
            if (this.bang > 0.55) this.turn(angleTo(this, S.alert.last), dt, 9);        // (the "!" moment: you get a head start)
            else if (dist(this, S.alert.last) < 40 && !this.seeing) { this.lookA += dt * 2.2; this.turn(this.lookA, dt, 3); }       // lost you: looks around
            else { this.lookA = this.facing; this.go(S.alert.last, Sneak.RUN, dt, game); }
        } else if (this.sus > 0.3) {
            this.turn(angleTo(this, game.player), dt, 2.2);                    // "...hm?"
        } else if (this.mode === 'back' || this.mode === 'chase') {
            if (this.go(this.pts ? this.pts[this.i] : this.home, Sneak.WALK, dt, game)) this.mode = 'walk';
        } else if (this.pts) {
            if (this.wait > 0) { this.wait -= dt; this.turn(angleTo(this, this.pts[this.i]), dt, 2.6); }
            else if (this.go(this.pts[this.i], Sneak.WALK, dt, game)) { this.i = (this.i + 1) % this.pts.length; this.wait = this.R.rest || 0.35; }
        } else {
            const K = this.R.looks; this.wait += dt; if (this.wait > K[this.look2][1]) { this.wait = 0; this.look2 = (this.look2 + 1) % K.length; }
            this.turn(K[this.look2][0], dt, 2.4);
        }
        this.moving = Math.hypot(this.vx, this.vy) > 5; if (this.moving) this.walkT += dt;
        this.physics(dt, game);
    }
    takeHit(dmg, angle, knock, game) {
        if (!this.canBeHit()) return;
        if (this.mode === 'chase') {            // he's wide awake: you only slow him down
            this.stunT = 1.6; this.flash = 0.12; this.kx += Math.cos(angle) * 160; this.ky += Math.sin(angle) * 160;
            FloatText.add(this.x, this.y - 44, 'Hey! OW!', '#ffffff', 14); return;
        }
        this.coinDrop = [1, 2]; this.die(game);
    }
}

(function () {
    const J = AREAS.jail, setup = J.setup, update = J.update, retry = J.retry, goal = J.goal, ground = J.drawGround, above = J.drawAbove, hud = J.drawHud;
    Object.assign(STORY, {
        jailArrive: [
            ['narrator', 'You push up a drain cover and peek out. Crates. Shelves. And guards, everywhere.'],
            ['narrator', 'They aren\'t bad guys. They just believe the posters. When you bonk them, they don\'t go poof. They just get DIZZY.'],
            ['hero', 'Too many to fight. Okay. Quiet feet.'],
            ['narrator', 'Stay out of their LIGHT. They can\'t see through crates. And if they spot you: get out of sight, and stay there until they give up!'],
        ],
        sneakBox: [
            ['narrator', 'You found a big, empty CARDBOARD BOX.'],
            ['hero', '...No. That would never work.'],
            ['narrator', 'ENTER = under the box (and out again). You can shuffle along in it. But when a guard looks your way, sit STILL.'],
        ],
        sneakSpotted: [
            ['guard', 'HEY! You there! STOP!'],
            ['narrator', 'SPOTTED! Run! Get behind something and stay out of sight until they give up.'],
        ],
        megacopRadio: [
            ['narrator', '*KSSHHHT* ...your pocket is TALKING?'],
            ['robot', 'HELLO, FRIEND. THIS IS {robot}. I HAVE LET MYSELF INTO THE JAIL COMPUTER.'],
            ['robot', 'MY SENSORS SAY THE DOG DID NOT START THE FIRE. THE HUMANS ARE NOT LISTENING TO ME.'],
            ['robot', 'LASER TURRETS: OFF. ALARMS: OFF. I HAVE ALSO ANNOUNCED FREE PIZZA IN THE PARKING LOT.'],
            ['robot', 'YOU DID NOT HEAR THIS FROM ME. {robot}... OUT. *KSSHHHT*'],
            ['hero', 'Thanks, big guy!'],
            ['narrator', 'No more sneaking! But not everybody likes pizza: some guards are still at their posts.'],
        ],
    });
    if (!SPEAKERS.guard) SPEAKERS.guard = { name: 'Guard', look: { skin: '#d9a066', hair: '#1b1b1b', hairStyle: 'short', outfit: 'uniform', shirt: '#4a4f5c', pants: '#2b2f38', shoes: '#111', hat: 'cap' } };
    J.setup = function (game) {
        const r = setup.apply(this, arguments);
        if (game.trigger) game.sneakRow = Math.floor(game.trigger.y / TILE);
        game.trigger = null;                       // (MEGA-COP waits for the end of the sneaking now)
        Sneak.start(game);
        return r;
    };
    J.update = function (game, dt) {
        const r = update.apply(this, arguments);
        if (!game.cinematic && !Dialog.active) Sneak.update(game, dt);
        return r;
    };
    J.retry = function (game) {
        const S = game.sneak, r = retry.apply(this, arguments);
        if (S && S.on) { S.alert = null; S.box = false; game.alarmOn = false; for (const e of S.guards) if (!e.dizzy) { e.x = e.home.x; e.y = e.home.y; e.mode = 'walk'; e.i = 0; e.sus = 0; e.wait = 0; } }
        return r;
    };
    J.goal = function (game) { const S = game.sneak; return S && S.on ? (S.alert ? 'HIDE!' : 'Sneak past the guards!') : goal.apply(this, arguments); };
    J.drawGround = function (ctx, game) { Sneak.drawGround(ctx, game); return ground.apply(this, arguments); };
    J.drawAbove = function (ctx, game) { Sneak.drawAbove(ctx, game); return above.apply(this, arguments); };
    J.drawHud = function (ctx, game) { Sneak.drawHud(ctx, game); return hud.apply(this, arguments); };
    Object.defineProperty(J, 'music', { configurable: true, enumerable: true, get() { const S = game.sneak; return S && S.on ? (S.alert ? 'boss' : 'hush') : null; } });
})();
