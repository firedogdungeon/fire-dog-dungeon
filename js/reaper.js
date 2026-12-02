// ============================================================
//  REAPER.JS - THE GRIM REAPER (a side quest in the Wide Open)
//
//  Way off in the far corner of the Glowshroom Forest, there's a
//  crack in the wall. Cold air comes out of it. And a whisper...
//  "Come play a game... a game of TIME."
//
//  THE GRIM REAPER lives in the dark behind it. While the sand
//  in his three HOURGLASSES is running, nothing can touch him.
//    Find an hourglass in the dark and FLIP it (ENTER):
//    for a few seconds he turns SOLID. HIT HIM!
//  He swings his scythe (watch the red arc), blinks around,
//  and sends little shadow wisps after you.
//
//  Beat him and you get THE REAPER'S STAFF: the next time you
//  run out of hearts, it turns back time... and saves you. ONCE.
//
//  (Spooky, not gross: he's a cloak, a hood, glowing eyes and a
//   scythe. When he's beaten he just melts back into shadow.)
// ============================================================

const REAPER_CRACK = [116, 59];      // the crack, in a WALL tile of the Wide Open (nothing else changes)
const REAPER_1 = [
    '########################',
    '#..........##..........#',
    '#.H....................#',
    '#......................#',
    '#..........F...........#',
    '#......................#',
    '#....#............#....#',
    '#......................#',
    '#......................#',
    '#.H..................H.#',
    '#......................#',
    '#..........P...........#',
    '###########XX###########',
];

// a shadow wisp: drifts toward you. One bonk and it's gone.
class ShadowWisp extends Monster {
    constructor(x, y) { super(x, y); this.r = 11; this.hp = this.maxHp = 1; this.coinDrop = [0, 1]; this.countsForGate = false; this.aggro = true; this.life = 9; }
    update(dt, game) {
        this.life -= dt;
        if (this.life <= 0) { this.dead = true; poof(this.x, this.y, 0.5, ['#2b1d40', '#8e44ff']); return; }
        const a = angleTo(this, game.player);
        this.vx = Math.cos(a) * 90 + Math.cos(this.t * 3) * 30; this.vy = Math.sin(a) * 90 + Math.sin(this.t * 3) * 30;
        this.physics(dt, game);
    }
    draw(ctx, time) {
        const y = this.y - 10 + Math.sin(this.t * 4) * 4;
        ctx.fillStyle = 'rgba(30,15,45,0.85)';
        ctx.beginPath(); ctx.arc(this.x, y, 11, Math.PI, 0); ctx.lineTo(this.x + 11, y + 12);
        for (let i = 0; i < 4; i++) ctx.lineTo(this.x + 11 - (i + 1) * 5.5, y + (i % 2 ? 12 : 6));
        ctx.fill();
        circle(ctx, this.x - 4, y - 2, 2, '#d8b4ff'); circle(ctx, this.x + 4, y - 2, 2, '#d8b4ff');
        this.drawFlash(ctx, 11, 11);
    }
}

class GrimReaper extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 22; this.hp = this.maxHp = SETTINGS.reaperHealth;
        this.isBoss = true; this.knockResist = 0; this.coinDrop = [15, 25]; this.countsForGate = false; this.touchDamage = 1;
        this.awake = false; this.solidT = 0; this.state = 'float'; this.timer = 1.5; this.cd = 2; this.facing = Math.PI / 2; this.alpha = 1;
    }
    canBeHit() { return !this.dead && this.awake && this.solidT > 0; }
    canTouch() { return !this.dead && this.awake && this.state !== 'blink'; }
    takeHit(dmg, angle, knock, game) {
        if (this.dead || !this.awake) return;
        if (this.solidT <= 0) {           // the sand is running: it goes right through him
            if (!this.passMsgT || game.time > this.passMsgT) { this.passMsgT = game.time + 1.2; FloatText.add(this.x, this.y - 60, 'It goes right THROUGH him! Flip an hourglass!', '#d8b4ff', 15); }
            return;
        }
        super.takeHit(dmg, angle, knock * 0.3, game);
    }
    update(dt, game) {
        this.t += dt; this.flash -= dt; this.solidT -= dt;
        if (!this.awake || this.dead) return;
        const p = game.player, a = angleTo(this, p);
        this.facing = a; this.timer -= dt; this.cd -= dt;
        if (this.state === 'float') {
            this.vx = Math.cos(a) * 55 + Math.cos(this.t) * 30; this.vy = Math.sin(a) * 55 + Math.sin(this.t * 1.3) * 30;
            if (this.cd <= 0) {
                const m = pick(['swing', 'swing', 'blink', 'wisps']);
                if (m === 'swing' && dist(this, p) < 220) { this.state = 'windup'; this.timer = 0.8; this.swingA = a; Sound.play('creak'); }
                else if (m === 'blink') { this.state = 'blink'; this.timer = 0.6; Sound.play('whoosh'); }
                else { this.state = 'wisps'; this.timer = 0.8; Sound.play('moan'); }
            }
        } else if (this.state === 'windup') {
            this.vx = this.vy = 0;
            if (this.timer <= 0) {
                this.state = 'float'; this.cd = rand(1.6, 2.4); Sound.play('claw');
                const d = dist(this, p), off = Math.abs(angleDiff(angleTo(this, p), this.swingA));
                if (d < 170 && off < 0.9) p.hurt(1, this.x, this.y, game);
                for (const f of partyFriends(game)) if (dist(this, f) < 170 && Math.abs(angleDiff(angleTo(this, f), this.swingA)) < 0.9) hurtFriend(f, 1, this.x, this.y, game);
                this.swingFx = 0.3;
            }
        } else if (this.state === 'blink') {
            // fades out... and shows up somewhere else
            this.vx = this.vy = 0; this.alpha = Math.max(0, this.timer / 0.6);
            if (this.timer <= 0) {
                const L = game.level.arena;
                const q = rand(0, Math.PI * 2);
                this.x = clamp(p.x + Math.cos(q) * 180, L.x1 + 60, L.x2 - 60); this.y = clamp(p.y + Math.sin(q) * 140, L.y1 + 60, L.y2 - 60);
                this.alpha = 1; this.state = 'float'; this.cd = rand(1, 1.8);
                poof(this.x, this.y, 1, ['#2b1d40', '#8e44ff']);
            }
        } else if (this.state === 'wisps') {
            this.vx = this.vy = 0;
            if (this.timer <= 0) {
                this.state = 'float'; this.cd = rand(2, 3);
                const n = game.enemies.filter((e) => e instanceof ShadowWisp && !e.dead).length;
                for (let i = 0; i < Math.min(3, 5 - n); i++) game.enemies.push(new ShadowWisp(this.x + rand(-40, 40), this.y + rand(-30, 30)));
            }
        }
        this.swingFx = (this.swingFx || 0) - dt;
        this.physics(dt, game);
    }
    die(game) {
        this.dead = true;
        for (const e of game.enemies) if (e instanceof ShadowWisp) e.dead = true;
        poof(this.x, this.y, 2.5, ['#2b1d40', '#8e44ff', '#ffffff']);
        Sound.play('win');
        game.dropLoot(this);
    }
    drawGround(ctx, time) {
        if (this.state !== 'windup') return;
        ctx.fillStyle = `rgba(255,60,40,${0.25 + Math.sin(time * 25) * 0.15})`;
        ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.arc(this.x, this.y, 170, this.swingA - 0.9, this.swingA + 0.9); ctx.closePath(); ctx.fill();
    }
    draw(ctx, time) {
        const solid = this.solidT > 0, y = this.y - 12 + Math.sin(this.t * 2) * 5;
        ctx.globalAlpha = this.alpha * (solid ? 1 : 0.55);
        if (solid) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, this.x, y, 48, `rgba(255,240,180,${0.18 + Math.sin(time * 10) * 0.06})`); ctx.globalCompositeOperation = 'source-over'; }
        // the cloak (no body inside... just darkness)
        ctx.fillStyle = solid ? '#2a2236' : '#120a1c';
        ctx.beginPath(); ctx.moveTo(this.x - 26, y + 34); ctx.quadraticCurveTo(this.x - 30, y - 10, this.x, y - 40); ctx.quadraticCurveTo(this.x + 30, y - 10, this.x + 26, y + 34);
        for (let i = 0; i < 5; i++) ctx.lineTo(this.x + 26 - (i + 1) * 10.4, y + (i % 2 ? 34 : 26) + Math.sin(time * 6 + i) * 2);
        ctx.fill();
        // the hood, and glowing eyes in the dark
        circle(ctx, this.x, y - 22, 15, '#05030a');
        circle(ctx, this.x - 5, y - 23, 2.6, solid ? '#ffe066' : '#d8b4ff'); circle(ctx, this.x + 5, y - 23, 2.6, solid ? '#ffe066' : '#d8b4ff');
        // the scythe
        const sa = this.state === 'windup' ? this.swingA - 1.2 : this.swingFx > 0 ? this.swingA + 1 : this.facing + 0.8;
        ctx.save(); ctx.translate(this.x + 16, y); ctx.rotate(sa);
        ctx.fillStyle = '#5a4a3a'; ctx.fillRect(0, -2, 60, 4);
        ctx.fillStyle = '#c9c9d9'; ctx.beginPath(); ctx.moveTo(58, -2); ctx.quadraticCurveTo(70, -30, 40, -36); ctx.quadraticCurveTo(58, -20, 54, -2); ctx.fill();
        ctx.restore();
        ctx.globalAlpha = 1;
        if (solid) outlinedText(ctx, 'SOLID! HIT HIM!', this.x, y - 64, 15, '#ffe066');
        if (this.state === 'windup') outlinedText(ctx, '!', this.x, y - 64, 26, '#ff5e3a');
        this.drawFlash(ctx, 26, 34);
    }
}

const REAPER_THEME = {
    tileChars: '#.HX',
    solid: '#H',
    floor: '.',
    groundChars: '.',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#') { ctx.fillStyle = '#0a0710'; ctx.fillRect(px, py, TILE, TILE); if (L.tile(tx, ty + 1) !== '#' && ty < L.h - 1) { ctx.fillStyle = '#1d1528'; ctx.fillRect(px, py + 22, TILE, 26); } return; }
        ctx.fillStyle = ['#1b1626', '#191424', '#1d1828'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        if (v % 6 === 0) { ctx.fillStyle = 'rgba(140,100,200,0.12)'; ctx.fillRect(px + (v % 30), py + ((v >> 3) % 30), 10, 2); }
        if (t === 'X' && L.tile(tx - 1, ty) !== 'X') outlinedText(ctx, 'OUT', px + 48, py + 24, 12, '#9be7ff');
        if (t === 'H') {      // an HOURGLASS on a stone stand
            const hg = game.hourglasses && game.hourglasses.find((h) => h.tx === tx && h.ty === ty);
            const ready = !hg || hg.ready;
            rrect(ctx, px + 10, py + 30, 28, 14, 3, '#3a3448');
            ctx.save(); ctx.translate(px + 24, py + 16); if (hg && !ready) ctx.rotate(Math.PI);
            ctx.fillStyle = '#c9a24a'; ctx.fillRect(-12, -16, 24, 3); ctx.fillRect(-12, 13, 24, 3);
            ctx.fillStyle = 'rgba(200,230,255,0.4)'; ctx.beginPath(); ctx.moveTo(-10, -13); ctx.lineTo(10, -13); ctx.lineTo(1, 0); ctx.lineTo(10, 13); ctx.lineTo(-10, 13); ctx.lineTo(-1, 0); ctx.fill();
            const k = hg ? hg.sand : 1;
            ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.moveTo(-8 * k, -11 + (1 - k) * 10); ctx.lineTo(8 * k, -11 + (1 - k) * 10); ctx.lineTo(0, 0); ctx.fill();
            ctx.beginPath(); ctx.moveTo(-8 * (1 - k), 12); ctx.lineTo(8 * (1 - k), 12); ctx.lineTo(0, 12 - (1 - k) * 11); ctx.fill();
            ctx.restore();
            if (ready) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, px + 24, py + 18, 30, `rgba(255,220,140,${0.18 + Math.sin(time * 3 + tx) * 0.06})`); ctx.globalCompositeOperation = 'source-over'; }
        }
    },
};

const REAPER_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'dark',
    noNudge: true,
    noEmbers: true,
    get music() { return game.bossFight ? null : 'spooky'; },

    setup(game) {
        const L = game.level = new Level(REAPER_1, REAPER_THEME);
        const pr = game.progress;
        game.boss = null; game.bossFight = false;
        game.hourglasses = findTiles(L, 'H').map((t) => ({ tx: t.tx, ty: t.ty, x: (t.tx + 0.5) * TILE, y: (t.ty + 0.5) * TILE, ready: true, sand: 1 }));
        if (!pr.done.reaper) { game.boss = new GrimReaper(L.bossSpawn.x, L.bossSpawn.y); game.enemies.push(game.boss); }
    },

    onEnter(game) {
        const pr = game.progress;
        if (pr.done.reaper) { game.showBanner('THE DARK CORNER', 'Quiet now. Just three old hourglasses.', 2.5); return; }
        game.cinematic = true;
        Dialog.start(STORY[pr.seen.reaperMet ? 'reaperAgain' : 'reaperMeet'], () => {
            pr.seen.reaperMet = true; game.save();
            game.cinematic = false; game.bossFight = true; game.boss.awake = true; game.checkpoint = 'boss';
            game.showBanner('THE GRIM REAPER', 'Flip an HOURGLASS (ENTER) to make him solid... then HIT HIM!', 4);
        });
    },

    retry(game) {
        if (game.progress.done.reaper) return false;
        game.makeHero(game.level.playerStart);
        for (const a of game.allies) a.teleportTo(game.player);
        game.enemies = [];
        game.boss = new GrimReaper(game.level.bossSpawn.x, game.level.bossSpawn.y); game.boss.awake = true; game.enemies.push(game.boss);
        for (const h of game.hourglasses) { h.ready = true; h.sand = 1; }
        game.bossFight = true; game.shots = []; Particles.list = []; FloatText.list = [];
        game.snapCamera(); game.state = 'play';
        game.showBanner('TRY AGAIN!', 'Flip an hourglass, then hit him while he\'s SOLID!', 3);
        return true;
    },

    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, B = game.boss;
        // the sand trickles back into flipped hourglasses (slowly)
        for (const h of game.hourglasses) if (!h.ready) { h.sand = Math.min(1, h.sand + dt / 9); if (h.sand >= 1) { h.ready = true; } }
        if (game.cinematic) return;
        if (B && B.dead && game.bossFight) {
            game.bossFight = false; game.cinematic = true;
            Dialog.start(STORY.reaperWin, () => {
                pr.done.reaper = true; pr.reaperStaff = true; game.save();
                game.cinematic = false; Sound.play('powerup');
                game.showBanner('YOU GOT THE REAPER\'S STAFF!', 'Run out of hearts? It saves you... ONCE.', 4.5);
            });
            return;
        }
        if (L.tileAt(p.x, p.y + 10) === 'X') {
            if (game.bossFight) { p.y -= 30; FloatText.add(p.x, p.y - 50, 'The way out is gone! Only darkness...', '#d8b4ff', 15); }
            else { game.save(); game.enterArea('wideopen', 'reaper'); return; }
        }
        game.prompt = null;
        for (const h of game.hourglasses) {
            if (dist(h, p) > 75) continue;
            game.prompt = { x: h.x, y: h.y - 46, text: h.ready ? 'ENTER = FLIP the hourglass!' : 'The sand is still falling...' };
            if (Input.hit('enter') && h.ready && B && !B.dead) {
                h.ready = false; h.sand = 0;
                B.solidT = SETTINGS.reaperSolidTime;
                Sound.play('clang'); game.shake = 6;
                FloatText.add(B.x, B.y - 80, 'He turns SOLID!', '#ffe066', 20);
            }
            return;
        }
    },

    drawGround(ctx, game) { if (game.boss && !game.boss.dead) game.boss.drawGround(ctx, game.time); },
    // it's DARK in here. You can only see a little around you (and the hourglasses glow).
    drawOverlay(ctx, game) {
        if (typeof document === 'undefined') return;
        const c = this.dark || (this.dark = document.createElement('canvas'));
        if (c.width !== VIEW_W || c.height !== VIEW_H) { c.width = VIEW_W; c.height = VIEW_H; }
        const d = c.getContext('2d');
        d.globalCompositeOperation = 'source-over';
        d.clearRect(0, 0, VIEW_W, VIEW_H);
        d.fillStyle = 'rgba(4,2,8,0.93)'; d.fillRect(0, 0, VIEW_W, VIEW_H);
        const sx = (x) => x - game.cam.x, sy = (y) => y - game.cam.y;
        const holes = [[sx(game.player.x), sy(game.player.y) - 10, 170]];
        if (game.dog && !game.dog.away) holes.push([sx(game.dog.x), sy(game.dog.y), 80]);       // Sparky glows a little
        for (const h of game.hourglasses) if (h.ready) holes.push([sx(h.x), sy(h.y), 60]);
        if (game.boss && !game.boss.dead && game.boss.solidT > 0) holes.push([sx(game.boss.x), sy(game.boss.y), 110]);
        d.globalCompositeOperation = 'destination-out';      // cut soft holes of light out of the dark
        for (const [x, y, r] of holes) {
            const g = d.createRadialGradient(x, y, r * 0.35, x, y, r);
            g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
            d.fillStyle = g; d.beginPath(); d.arc(x, y, r, 0, Math.PI * 2); d.fill();
        }
        ctx.drawImage(c, 0, 0);
    },
    cameraTarget(game) { const L = game.level, p = game.player; return { x: clamp(p.x - VIEW_W / 2, 0, L.w * TILE - VIEW_W), y: clamp(p.y - VIEW_H / 2, 0, L.h * TILE - VIEW_H) }; },
    goal(game) {
        if (game.bossFight) return 'Flip an HOURGLASS (ENTER), then hit him while he\'s SOLID!';
        return game.progress.done.reaper ? 'The dark corner (head back out)' : 'The dark corner';
    },
    drawHud(ctx, game) {
        const B = game.boss;
        if (game.bossFight && B && !B.dead) drawBossBar(ctx, 'THE GRIM REAPER', Math.max(0, B.hp), B.maxHp, '#8e44ff');
    },
    win() { return { title: '', lines: [] }; },
};
