// ============================================================
//  WEIRDHEAD.JS - WEIRD HEAD (Raf drew it!)
//
//  Clockville has a weird old head built right into one of the walls
//  along the main street. Everybody walks past it quickly.
//  Walk by... and it WAKES UP and attacks!
//
//  WEIRD HEAD's attacks:
//    - TOOTH SPIT: spits a spray of its big flat teeth
//    - LASH STORM: its eyelashes shoot up... and rain down. (Red circles!)
//    - EYEBALL SWARM (its BIGGEST attack): a bunch of eyeballs pop
//      out and chase you! ...but now its eye holes are EMPTY, and it
//      takes DOUBLE damage until they come back.
//  Win: the Clockville SOCCER TAX FUND pays you 300 coins, as thanks.
//  (Walk too far away mid-fight and it goes back to sleep.)
// ============================================================

const WEIRD_SPOT = [24, 27];          // the wall tile it's built into (Clockville)

class WeirdEyeball extends Monster {
    constructor(x, y, home) {
        super(x, y);
        this.r = 13; this.hp = this.maxHp = 2; this.home = null; this.boss = home;
        this.countsForGate = false; this.coinDrop = [0, 1]; this.touchDamage = 1;
        this.vx = rand(-200, 200); this.vy = rand(80, 220); this.look = 0; this.life = 9;
    }
    update(dt, game) {
        const p = game.player, a = angleTo(this, p);
        this.life -= dt;
        if (this.life <= 0 || this.boss.calm || !this.boss.awake) { this.dead = true; poof(this.x, this.y, 0.5); return; }
        const sp = this.t < 0.5 ? 0 : 150 + Math.sin(this.t * 3 + this.x) * 40;
        this.vx += (Math.cos(a) * sp - this.vx) * Math.min(1, dt * 2.2);
        this.vy += (Math.sin(a) * sp - this.vy) * Math.min(1, dt * 2.2);
        this.look = a;
        this.physics(dt, game);
    }
    die(game) { this.dead = true; poof(this.x, this.y, 0.6, ['#ffffff', '#ff8fa3']); Sound.play('poof'); game.dropLoot(this); }
    draw(ctx, time) {
        const bob = Math.sin(time * 8 + this.x) * 3;
        ellipse(ctx, this.x, this.y + 12, 10, 4, 'rgba(0,0,0,0.3)');
        circle(ctx, this.x, this.y - 8 + bob, 13, '#ffffff');
        ctx.strokeStyle = '#2b1d12'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(this.x, this.y - 8 + bob, 13, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = 'rgba(232,112,122,0.8)'; ctx.lineWidth = 1;          // little red veins
        for (const q of [0.5, 2.4, 4]) { ctx.beginPath(); ctx.moveTo(this.x + Math.cos(q) * 12, this.y - 8 + bob + Math.sin(q) * 12); ctx.lineTo(this.x + Math.cos(q + 0.2) * 7, this.y - 8 + bob + Math.sin(q + 0.2) * 7); ctx.stroke(); }
        circle(ctx, this.x + Math.cos(this.look) * 5, this.y - 8 + bob + Math.sin(this.look) * 5, 5, '#3f8f8a');
        circle(ctx, this.x + Math.cos(this.look) * 6, this.y - 8 + bob + Math.sin(this.look) * 6, 2.5, '#111');
        this.drawFlash(ctx, 13, 13);
    }
}

class WeirdHeadBoss extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 44; this.hp = this.maxHp = SETTINGS.weirdHeadHealth;
        this.isBoss = true; this.knockResist = 0; this.coinDrop = [3, 5]; this.countsForGate = false; this.touchDamage = 1;
        this.awake = false; this.calm = false; this.state = 'sleep'; this.timer = 0; this.cd = 1.2; this.lashes = []; this.eyesOut = 0;
    }
    canBeHit() { return this.awake && !this.calm; }
    canTouch() { return false; }            // (it's in a wall - it can't come get you)
    takeHit(dmg, angle, knock, game) {
        if (this.eyesOut > 0) { dmg *= 2; if (Math.random() < 0.4) FloatText.add(this.x, this.y - 120, 'DOUBLE DAMAGE!', '#ffe066', 14); }
        super.takeHit(dmg, angle, 0, game);
    }
    die(game) {
        this.calm = true; this.hp = 0; this.state = 'beaten'; this.lashes = []; this.eyesOut = 0;
        Sound.play('freed'); game.shake = 10; poof(this.x, this.y - 60, 1.5, ['#d9c7a0', '#ffffff', '#e8707a']);
        FloatText.add(this.x, this.y - 150, '...bleh.', '#d9c7a0', 18);
        game.dropLoot(this);
    }
    reset() { this.awake = false; this.hp = this.maxHp; this.state = 'sleep'; this.lashes = []; this.eyesOut = 0; this.cd = 1.2; }
    update(dt, game) {
        this.t += dt; this.flash -= dt; this.timer -= dt;
        if (!this.awake || this.calm) return;
        const p = game.player, a = angleTo({ x: this.x, y: this.y - 40 }, p);
        this.cd -= dt;
        for (const l of this.lashes) {
            l.t += dt;
            if (l.t >= l.dur && !l.done) { l.done = true; Sound.play('bonk'); if (dist(l, p) < 30) p.hurt(1, l.x, l.y - 10, game); for (let i = 0; i < 5; i++) Particles.add({ x: l.x, y: l.y, vx: rand(-100, 100), vy: rand(-120, -20), life: 0.4, size: 3, color: '#2b1d12', drag: 1.5 }); }
        }
        this.lashes = this.lashes.filter((l) => l.t < l.dur + 0.3);
        if (this.eyesOut > 0) {
            this.eyesOut -= dt;
            if (this.eyesOut <= 0 || !game.enemies.some((e) => e instanceof WeirdEyeball && !e.dead)) { this.eyesOut = 0; FloatText.add(this.x, this.y - 140, '*pop pop* (the eyes are back)', '#d9c7a0', 14); }
        }
        switch (this.state) {
            case 'idle':
                if (this.cd <= 0 && this.eyesOut <= 0) {
                    const low = this.hp / this.maxHp < 0.7;
                    const opts = ['teeth', 'teeth', 'lash', 'lash'];
                    if (low && !this.didEyes) opts.push('eyes', 'eyes', 'eyes');
                    else if (low) opts.push('eyes');
                    const m = pick(opts);
                    if (m === 'teeth') { this.state = 'teeth'; this.timer = 0.65; this.volleys = this.hp / this.maxHp < 0.4 ? 3 : 2; }
                    if (m === 'lash') { this.state = 'lash'; this.timer = 0.7; Sound.play('charge'); }
                    if (m === 'eyes') { this.state = 'eyes'; this.timer = 1.1; Sound.play('rumble'); game.shake = 6; FloatText.add(this.x, this.y - 150, 'EYEBALL SWARM!!', '#ff5e3a', 22); }
                }
                break;
            case 'teeth':
                if (this.timer <= 0) {
                    for (let i = 0; i < 5; i++) { const q = a + (i - 2) * 0.2; game.shots.push(new Shot(this.x + Math.cos(q) * 20, this.y + 14, q, { speed: 330, team: 'bad', damage: 1, kind: 'tooth', r: 9, life: 2.6, color: '#fff6dc' })); }
                    Sound.play('crunch'); this.volleys--;
                    if (this.volleys > 0) this.timer = 0.45; else { this.state = 'idle'; this.cd = rand(1.1, 1.7); }
                }
                break;
            case 'lash':
                if (this.timer <= 0) {
                    for (let i = 0; i < 9; i++) {
                        const tx = i === 0 ? p.x : p.x + rand(-200, 200), ty = i === 0 ? p.y : p.y + rand(-60, 170);
                        if (game.level.isSolid(Math.floor(tx / TILE), Math.floor(ty / TILE))) continue;
                        this.lashes.push({ x: tx, y: ty, t: -i * 0.07, dur: 1.0 });
                    }
                    Sound.play('whoosh'); this.state = 'idle'; this.cd = rand(1.5, 2);
                }
                break;
            case 'eyes':
                if (this.timer <= 0) {
                    const n = this.hp / this.maxHp < 0.35 ? 9 : 7;
                    for (let i = 0; i < n; i++) { const e = new WeirdEyeball(this.x + rand(-30, 30), this.y + 30, this); game.enemies.push(e); }
                    Sound.play('shriek'); this.didEyes = true; this.eyesOut = 7; this.state = 'idle'; this.cd = 2;
                }
                break;
        }
    }
    drawGround(ctx, time) {
        for (const l of this.lashes) {
            if (l.t < 0) continue;
            const k = Math.min(1, l.t / l.dur);
            ctx.strokeStyle = `rgba(255,70,60,${0.4 + k * 0.5})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(l.x, l.y, 26, 12, 0, 0, Math.PI * 2); ctx.stroke();
            if (!l.done) {         // the lash falling down
                const y = l.y - (1 - k) * 400;
                ctx.strokeStyle = '#2b1d12'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(l.x, y - 26); ctx.quadraticCurveTo(l.x + 8, y - 12, l.x, y); ctx.stroke();
            } else { ctx.strokeStyle = '#2b1d12'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(l.x - 6, l.y); ctx.lineTo(l.x + 8, l.y - 16); ctx.stroke(); }
        }
    }
    draw(ctx, time) {
        const x = this.x, y = this.y;
        // the stone frame it's set into
        rrect(ctx, x - 56, y - 140, 112, 140, 10, '#6e6250'); rrect(ctx, x - 50, y - 134, 100, 130, 8, '#3a3226');
        ctx.save();
        const shake = this.state === 'eyes' ? Math.sin(time * 50) * 3 : (this.awake && !this.calm ? Math.sin(time * 3) * 1 : 0);
        ctx.translate(x + shake, y - 2);
        if (!this.awake) ctx.globalAlpha = 0.9;
        drawRafArt(ctx, 'weird', 0, 0, 0.205, 220, 640);
        ctx.restore();
        const ex = [x - 23 + shake, x + 13 + shake], ey = y - 109;
        if (!this.awake || this.calm) {        // sleeping (or beaten): eyes shut
            ctx.strokeStyle = '#2b1d12'; ctx.lineWidth = 3;
            for (const e of ex) { rrect(ctx, e - 11, ey - 14, 22, 28, 8, '#d9c7a0'); ctx.beginPath(); ctx.moveTo(e - 10, ey); ctx.quadraticCurveTo(e, ey + 7, e + 10, ey); ctx.stroke(); }
            if (!this.awake && !this.calm) outlinedText(ctx, 'z', x + 40, y - 150 - (time * 16) % 24, 15, '#d9c7a0');
            if (this.calm) outlinedText(ctx, 'x x', x - 5, y - 150, 14, '#d9c7a0');
        } else if (this.eyesOut > 0) {          // EMPTY eye holes!
            for (const e of ex) ellipse(ctx, e, ey, 10, 13, '#120a06');
        } else if (this.state === 'eyes') {
            for (const e of ex) { const s = 1 + Math.sin(time * 30) * 0.2; ellipse(ctx, e, ey, 12 * s, 14 * s, 'rgba(255,94,58,0.4)'); }
        }
        if (this.awake && !this.calm && (this.state === 'lash' || this.state === 'eyes')) outlinedText(ctx, '!', x, y - 180, 30, '#ff5e3a');
        if (this.awake && !this.calm && this.eyesOut > 0) outlinedText(ctx, 'NO EYES = HIT IT!', x, y - 170, 13, '#ffe066');
        softFlash(ctx, this, this.x, this.y - 70, 45, 60);
    }
}

Object.assign(SPEAKERS, {
    weird: { name: 'Weird Head', drawPic: (ctx, px, py) => { ctx.fillStyle = '#3a3226'; ctx.fillRect(px - 70, py - 70, 140, 140); drawRafArt(ctx, 'weird', px, py, 0.3, 220, 260); } },
    treasurer: {
        name: 'Penny Ledger (Soccer Tax Fund)',
        drawPic(ctx, px, py) {
            ctx.fillStyle = '#7fb3e0'; ctx.fillRect(px - 70, py - 70, 140, 140);
            rrect(ctx, px - 40, py + 20, 80, 60, 14, '#2e7d4f');                      // green blazer
            ctx.fillStyle = '#ffffff'; ctx.fillRect(px - 6, py + 20, 12, 30);
            circle(ctx, px, py - 10, 34, '#e9b98f');                                  // face
            ctx.fillStyle = '#5a3a22'; ctx.beginPath(); ctx.arc(px, py - 22, 36, Math.PI, 0); ctx.fill();   // hair
            ctx.strokeStyle = '#222'; ctx.lineWidth = 3; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(px + s * 13, py - 10, 9, 0, Math.PI * 2); ctx.stroke(); }
            ctx.beginPath(); ctx.moveTo(px - 4, py - 10); ctx.lineTo(px + 4, py - 10); ctx.stroke();
            ctx.beginPath(); ctx.arc(px, py + 6, 10, 0.2, Math.PI - 0.2); ctx.stroke();
            circle(ctx, px + 44, py + 44, 14, '#ffffff'); circle(ctx, px + 44, py + 44, 5, '#222');   // a soccer ball
        },
    },
});
Object.assign(STORY, {
    weirdWake: [
        ['narrator', 'The old head in the wall opens its eyes. Slowly. Both of them, at different speeds.'],
        ['weird', 'Mmmmmmnnnyes. A walker-by. I do not like walker-bys.'],
        ['lizard', 'Has that thing ALWAYS been there?!'],
    ],
    weirdWin: [
        ['weird', '...Fine. FINE. I will go back to staring at the wall across the street.'],
        ['narrator', 'Somebody comes jogging down the street with a whistle and a clipboard.'],
        ['treasurer', 'Did you... beat the HEAD? The one that eats all our soccer balls?!'],
        ['treasurer', 'Penny Ledger, Clockville Soccer Tax Fund. Every ball that bounced over here was NEVER seen again.'],
        ['treasurer', 'The town voted on it ages ago: whoever deals with the Weird Head gets paid out of the fund. Here!'],
        ['narrator', 'She counts out 300 coins. Some of them are a little sticky.'],
        ['treasurer', 'Now... does anybody know how to get a soccer ball out of a head?'],
    ],
});

(function () {
    const A = CLOCK_AREA, oldSetup = A.setup, oldUpdate = A.update, oldHud = A.drawHud, oldRetry = A.retry, oldGround = A.drawGround, oldGoal = A.goal;
    const spot = () => ({ x: (WEIRD_SPOT[0] + 0.5) * TILE, y: (WEIRD_SPOT[1] + 1) * TILE });
    A.setup = function (game) {
        const r = oldSetup.call(this, game);
        const s = spot(); game.weird = new WeirdHeadBoss(s.x, s.y);
        if (game.progress.done.weirdhead) { game.weird.calm = true; game.weird.awake = true; game.weird.state = 'beaten'; game.weird.hp = 0; }
        game.enemies.push(game.weird);
        return r;
    };
    A.update = function (game, dt) {
        const W = game.weird, p = game.player, pr = game.progress;
        if (W && p && !pr.done.weirdhead && !game.cinematic && !Dialog.active) {
            const d = dist(p, W);
            if (!W.awake && d < 150 && !game.bossFight && game.state === 'play') {
                W.awake = true; game.bossFight = true; game.weirdFight = true; game.cinematic = true; Sound.play('creak');
                const go = () => { game.cinematic = false; W.state = 'idle'; game.showBanner('WEIRD HEAD', 'Its EYEBALLS will come out... and then it takes DOUBLE damage!', 4); };
                if (!pr.seen.weirdMet) { pr.seen.weirdMet = true; game.save(); Dialog.start(STORY.weirdWake, go); } else go();
                return;
            }
            if (game.weirdFight && W.awake && !W.calm && d > 650) {   // walked away: it goes back to sleep
                W.reset(); game.bossFight = false; game.weirdFight = false;
                game.enemies = game.enemies.filter((e) => !(e instanceof WeirdEyeball));
                FloatText.add(W.x, W.y - 150, '*yawn* ...walker-bys...', '#d9c7a0', 14);
            }
            if (game.weirdFight && W.calm) {
                game.bossFight = false; game.weirdFight = false; game.cinematic = true;
                game.shots = game.shots.filter((s) => s.team !== 'bad');
                Dialog.start(STORY.weirdWin, () => {
                    pr.done.weirdhead = true; pr.coins += SETTINGS.weirdHeadReward; game.save();
                    game.cinematic = false; Sound.play('buy');
                    FloatText.add(p.x, p.y - 60, `+${SETTINGS.weirdHeadReward} coins!`, '#ffe066', 24);
                    game.showBanner('SOCCER TAX FUND PAYOUT!', `+${SETTINGS.weirdHeadReward} coins`, 3.5);
                });
                return;
            }
        }
        return oldUpdate.call(this, game, dt);
    };
    A.drawGround = function (ctx, game) { if (oldGround) oldGround.call(this, ctx, game); if (game.weird) game.weird.drawGround(ctx, game.time); };
    A.drawHud = function (ctx, game) {
        if (oldHud) oldHud.call(this, ctx, game);
        const W = game.weird;
        if (game.weirdFight && W && !W.calm) drawBossBar(ctx, 'WEIRD HEAD', Math.max(0, W.hp), W.maxHp, '#d9c7a0');
    };
    A.goal = function (game) {
        if (game.weirdFight) return 'Beat the WEIRD HEAD! (Eyes out = DOUBLE damage!)';
        return oldGoal.call(this, game);
    };
    A.retry = function (game) {
        if (game.weirdFight && game.weird) {
            game.weird.reset(); game.bossFight = false; game.weirdFight = false;
            game.enemies = game.enemies.filter((e) => !(e instanceof WeirdEyeball));
        }
        return oldRetry.call(this, game);
    };
})();
