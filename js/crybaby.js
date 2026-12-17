// ============================================================
//  CRYBABY.JS - CRYBABY (Raf drew it!)
//
//  Way at the BACK of Harbor Town (the narrow lane behind the
//  buildings, up north) there's a squeaky toy lying on the ground.
//  Step on it... *SQUEAK*... and CRYBABY comes stomping out of the
//  back alley. It's NOT a baby: it's a big, lumpy, WEIRD GOBLIN THING
//  that cries like one (that's why everybody calls it Crybaby). And it is MAD.
//
//  CRYBABY's attacks:
//    - POISON TEARS: big green tears arc up and splash down. Watch the
//      shadows! They leave POISON PUDDLES - don't stand in them.
//    - TANTRUM STOMP: a ring of shockwave. Find the GAP.
//    - RATTLE TOSS: throws its rattle... and it comes BACK.
//    - WAAAAH!: when it's hurt, it cries even harder (more tears).
//  Win: give it its toy back. It falls asleep. +60 coins.
// ============================================================

const CRY_TOY = [8, 2];          // the squeaky toy, in Harbor Town's back lane

// EVERY village has its own Crybaby (except home): Raf's same drawing, recolored to match the place.
// (img/raf_crybaby_*.png are made by ~/fdd_work/raf/recolor_cry.py)
const CRY_KINDS = {
    harbor:     { key: 'harbor', area: 'crybaby', home: 'harbor', toy: CRY_TOY, art: 'crybaby', who: 'crybaby', name: 'CRYBABY', done: 'crybaby',
                  tear: '#7ee05a', tearHi: '#d8ffc0', puddle: '#4fae3a', puddleHi: '#9cf07a', ouch: 'POISON!', toyName: 'rubber duck', toyShort: 'ducky' },
    mountain:   { key: 'mountain', area: 'crybaby_snow', home: 'mountain', toy: [3, 39], art: 'crybaby_snow', who: 'crybaby_snow', name: 'SNOW CRYBABY', done: 'crybaby_snow',
                  tear: '#8fd3ff', tearHi: '#ffffff', puddle: '#4a90c8', puddleHi: '#cfeeff', ouch: 'BRRR!', toyName: 'squeaky snowman', toyShort: 'snowy', bg: '#cfe6f5', alley: 'THE SNOWY NOOK',
                  intro: 'And out stomps a weird goblin thing. Frosty-pale, in a pine-green coat. Its tears are freezing cold.',
                  steve: 'Is it a goblin? Is it a snowman? Is it a SNOW GOBLIN?! I vote running.' },
    clockville: { key: 'clockville', area: 'crybaby_clock', home: 'clockville', toy: [3, 4], art: 'crybaby_clock', who: 'crybaby_clock', name: 'TICK-TOCK CRYBABY', done: 'crybaby_clock',
                  tear: '#c9a227', tearHi: '#fff0b0', puddle: '#5a4418', puddleHi: '#c9a227', ouch: 'OILY!', toyName: 'squeaky wind-up mouse', toyShort: 'mousey', bg: '#d9b47a', alley: 'THE BACK ROOM',
                  intro: 'And out stomps a weird goblin thing, all brass and rust. It ticks a little when it sniffles. Its tears are OIL.',
                  steve: 'It\'s TICKING. Why is it ticking?! I vote running.' },
    resort:     { key: 'resort', area: 'crybaby_resort', home: 'resort', toy: [60, 4], art: 'crybaby_resort', who: 'crybaby_resort', name: 'SUNBURN CRYBABY', done: 'crybaby_resort',
                  tear: '#ff6fa8', tearHi: '#ffd6e8', puddle: '#c8407e', puddleHi: '#ff9ac8', ouch: 'STICKY!', toyName: 'squeaky flamingo floatie', toyShort: 'flamingo', bg: '#2ec4b6', alley: 'BEHIND THE CABANAS',
                  intro: 'And out stomps a weird goblin thing in teal and flamingo pink. VERY sunburnt. Its tears are sticky pink goo.',
                  steve: 'Even the fancy resort has a goblin! I vote running. To the pool.' },
    hush:       { key: 'hush', area: 'crybaby_hush', home: 'hush', toy: [70, 3], art: 'crybaby_hush', who: 'crybaby_hush', name: 'HUSH CRYBABY', done: 'crybaby_hush', whisper: true,
                  tear: '#b08ae0', tearHi: '#eee0ff', puddle: '#5a3a8a', puddleHi: '#b08ae0', ouch: 'shh... OUCH!', toyName: 'squeaky teddy bear', toyShort: 'teddy', bg: '#b8a8c8', alley: 'THE QUIET CORNER',
                  intro: 'And out TIPTOES a weird goblin thing, grey and purple. Even its crying is a whisper. (The tears still sting, though.)',
                  steve: '(whispering) I vote running. Quietly.' },
};
const CRY_1 = [
    '##############################',
    '##############################',
    '##..........................##',
    '##..c.....................c.##',
    '##..........................##',
    '##..........................##',
    '##..........................##',
    '##..........................##',
    '##..........................##',
    '##..........................##',
    '##..........................##',
    '##..c.......................##',
    '##.........................c##',
    '##..........................##',
    '##..........................##',
    '##..........................##',
    '##############################',
];

class CrybabyBoss extends Monster {
    constructor(x, y, K = CRY_KINDS.harbor) {
        super(x, y); this.K = K;
        this.r = 46; this.hp = this.maxHp = SETTINGS.crybabyHealth;
        this.isBoss = true; this.knockResist = 0; this.coinDrop = [3, 5]; this.countsForGate = false; this.touchDamage = 1;
        this.awake = false; this.state = 'walk'; this.timer = 0; this.cd = 1.6; this.face = 1;
        this.tears = []; this.puddles = []; this.ring = null; this.rattle = null; this.calm = false;
    }
    get mad() { return this.hp / this.maxHp < 0.5; }
    canBeHit() { return this.awake && !this.calm; }
    canTouch() { return this.awake && !this.calm && this.state !== 'stompUp'; }
    die(game) {
        for (const e of game.enemies) if (e.fromCry && !e.dead) { e.dead = true; poof(e.x, e.y, 0.8); }     // the Blorks hop off home
        this.calm = true; this.hp = 0; this.state = 'sleepy'; this.tears = []; this.ring = null; this.rattle = null;
        Sound.play('freed'); poof(this.x, this.y - 60, 1.4, ['#9fc8ff', '#ffd6e0', '#ffffff']);
        FloatText.add(this.x, this.y - 150, '...*sniff*...', '#9fc8ff', 18);
        game.dropLoot(this);
    }
    update(dt, game) {
        this.t += dt; this.flash -= dt; this.timer -= dt;
        const p = game.player;
        // the poison puddles stay a while
        for (const u of this.puddles) {
            u.life -= dt; u.tick -= dt;
            if (u.tick <= 0 && dist(u, p) < u.r && p.hp > 0) { u.tick = 0.8; p.hurt(1, u.x, u.y, game); FloatText.add(p.x, p.y - 40, this.K.ouch, this.K.tear, 14); }
        }
        this.puddles = this.puddles.filter((u) => u.life > 0);
        if (!this.awake || this.calm) return;
        this.cd -= dt;
        // falling tears
        for (const T of this.tears) {
            T.t += dt;
            if (T.t >= T.dur) {
                T.done = true; Sound.play('drip');
                if (T.blork && game.enemies.filter((e) => e.fromCry && !e.dead).length < 3) {     // a BLORK splats out of the tear!
                    const b = new Blork(T.x, T.y, true); b.fromCry = true; b.aggro = true; b.countsForGate = false; b.cd = rand(1, 2);
                    game.enemies.push(b); FloatText.add(T.x, T.y - 30, 'BLORK!', '#7be07a', 16);
                }
                for (let i = 0; i < 8; i++) Particles.add({ x: T.x, y: T.y, vx: rand(-140, 140), vy: rand(-160, -30), life: 0.5, size: 3, color: this.K.tear, drag: 1.5 });
                if (dist(T, p) < 34) p.hurt(1, T.x, T.y, game);
                this.puddles.push({ x: T.x, y: T.y, r: 34, life: this.mad ? 6 : 4.5, tick: 0.4 });
            }
        }
        this.tears = this.tears.filter((T) => !T.done);
        // the tantrum ring
        const G = this.ring;
        if (G) {
            G.r += 300 * dt;
            const d = dist(G, p), a = angleTo(G, p);
            if (!G.hitP && Math.abs(d - G.r) < 20 && Math.abs(angleDiff(a, G.gap)) > 0.45) { G.hitP = true; p.hurt(1, G.x, G.y, game); }
            if (G.r > 900) this.ring = null;
        }
        // the rattle (out... and back)
        const Rt = this.rattle;
        if (Rt) {
            Rt.t += dt;
            const k = Rt.t / 1.6, s = Math.sin(Math.min(1, k) * Math.PI);
            Rt.x = this.x + (Rt.tx - this.x) * s; Rt.y = this.y - 60 + (Rt.ty - this.y + 60) * s;
            if (!Rt.hitP && dist(Rt, p) < 30) { Rt.hitP = true; p.hurt(1, Rt.x, Rt.y, game); }
            if (k > 0.5) Rt.hitP = Rt.hitP && k < 0.55 ? false : Rt.hitP;      // (can hit you again on the way back)
            if (k >= 1) this.rattle = null;
        }
        switch (this.state) {
            case 'walk': {
                const a = angleTo(this, p), sp = this.mad ? 70 : 50;
                if (dist(this, p) > 140) { this.vx = Math.cos(a) * sp; this.vy = Math.sin(a) * sp; } else { this.vx = this.vy = 0; }
                this.face = p.x > this.x ? 1 : -1;
                this.physics(dt, game); this.t -= dt;
                if (this.cd <= 0) {
                    this.vx = this.vy = 0;
                    const opts = ['tears', 'tears', 'stomp', 'stomp'];
                    if (!this.rattle) opts.push('rattle');
                    const m = pick(opts);
                    if (m === 'tears') { this.state = 'cry'; this.timer = 0.7; this.volleys = this.mad ? 3 : 2; if (this.K.whisper) FloatText.add(this.x, this.y - 170, 'waaaah...', this.K.tear, 14); else { FloatText.add(this.x, this.y - 170, 'WAAAAAH!!', this.K.tear, 22); Sound.play('shriek'); } }
                    if (m === 'stomp') { this.state = 'stompUp'; this.timer = 0.6; }
                    if (m === 'rattle') { this.state = 'throw'; this.timer = 0.45; }
                }
                break;
            }
            case 'cry':
                if (this.timer <= 0) {
                    const n = this.mad ? 6 : 4;
                    for (let i = 0; i < n; i++) {
                        const L = game.level.arena, tx = i === 0 ? p.x : clamp(p.x + rand(-170, 170), L.x1 + 20, L.x2 - 20), ty = i === 0 ? p.y : clamp(p.y + rand(-130, 130), L.y1 + 20, L.y2 - 20);
                        this.tears.push({ sx: this.x + this.face * 20, sy: this.y - 140, x: tx, y: ty, t: 0, dur: rand(0.8, 1.1), blork: i === 1 });
                    }
                    Sound.play('sneeze'); this.volleys--;
                    if (this.volleys > 0) this.timer = 0.55; else { this.state = 'walk'; this.cd = rand(1.6, 2.4) * (this.mad ? 0.75 : 1); }
                }
                break;
            case 'stompUp':
                if (this.timer <= 0) {
                    this.state = 'walk'; this.cd = rand(1.6, 2.2);
                    Sound.play('thud'); game.shake = 12; FloatText.add(this.x, this.y - 170, 'STOMP!!', '#ffd6e0', 22);
                    this.ring = { x: this.x, y: this.y, r: 50, gap: angleTo(this, p) + Math.PI + rand(-1.2, 1.2) };
                    if (dist(this, p) < 90) p.hurt(1, this.x, this.y, game);
                }
                break;
            case 'throw':
                if (this.timer <= 0) {
                    this.state = 'walk'; this.cd = rand(1.4, 2);
                    const a = angleTo(this, p);
                    this.rattle = { x: this.x, y: this.y - 60, tx: this.x + Math.cos(a) * 380, ty: this.y - 60 + Math.sin(a) * 380 + 60, t: 0 };
                    Sound.play('rang');
                }
                break;
        }
    }
    drawGround(ctx, time) {
        for (const u of this.puddles) {
            const k = Math.min(1, u.life);
            ctx.globalAlpha = 0.55 * k; ellipse(ctx, u.x, u.y, u.r, u.r * 0.5, this.K.puddle);
            ctx.globalAlpha = 0.8 * k; ellipse(ctx, u.x - 6, u.y - 3, u.r * 0.4, u.r * 0.18, this.K.puddleHi);
            if (Math.sin(time * 5 + u.x) > 0.6) circle(ctx, u.x + 10, u.y - 2, 3, this.K.tearHi);
            ctx.globalAlpha = 1;
        }
        for (const T of this.tears) {      // where each tear is going to land
            const k = T.t / T.dur;
            ellipse(ctx, T.x, T.y, 12 + k * 20, 6 + k * 9, `rgba(30,90,20,${0.25 + k * 0.3})`);
        }
        const G = this.ring;
        if (G) {
            ctx.strokeStyle = 'rgba(255,214,224,0.85)'; ctx.lineWidth = 14;
            ctx.beginPath(); ctx.arc(G.x, G.y, G.r, G.gap + 0.45, G.gap + Math.PI * 2 - 0.45); ctx.stroke();
        }
        if (this.state === 'stompUp' && !this.calm) {
            ctx.strokeStyle = `rgba(255,70,60,${0.5 + Math.sin(time * 25) * 0.3})`; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.ellipse(this.x, this.y, 90, 40, 0, 0, Math.PI * 2); ctx.stroke();
        }
    }
    draw(ctx, time) {
        const hop = this.state === 'stompUp' ? Math.sin((1 - Math.max(0, this.timer) / 0.6) * Math.PI) * 40 : 0;
        const wob = this.calm ? 0 : Math.sin(time * (this.state === 'cry' ? 22 : 6)) * (this.state === 'cry' ? 0.06 : 0.03);
        ellipse(ctx, this.x, this.y + 6, 70, 18, 'rgba(0,0,0,0.3)');
        ctx.save(); ctx.translate(this.x, this.y - hop); ctx.rotate(wob + (this.calm ? 0.12 : 0));
        drawRafArt(ctx, this.K.art, 0, 0, 0.36, 250, 600, this.face);
        ctx.restore();
        // the falling tears (drawn up in the air)
        for (const T of this.tears) {
            const k = T.t / T.dur, x = T.sx + (T.x - T.sx) * k, y = T.sy + (T.y - T.sy) * k - Math.sin(k * Math.PI) * 160;
            ctx.fillStyle = this.K.tear; ctx.beginPath(); ctx.moveTo(x, y - 12); ctx.quadraticCurveTo(x + 8, y + 2, x, y + 8); ctx.quadraticCurveTo(x - 8, y + 2, x, y - 12); ctx.fill();
            circle(ctx, x - 2, y, 2, this.K.tearHi);
        }
        if (this.state === 'cry') {        // streams of tears running down
            for (const s of [-1, 1]) { ctx.globalAlpha = 0.8; ctx.fillStyle = this.K.tear; ctx.fillRect(this.x + s * 30 * this.face - 3, this.y - 160, 6, 30 + Math.sin(time * 20 + s) * 6); ctx.globalAlpha = 1; }
        }
        const Rt = this.rattle;
        if (Rt) {
            ctx.save(); ctx.translate(Rt.x, Rt.y); ctx.rotate(Rt.t * 14);
            ctx.fillStyle = '#ffe066'; ctx.fillRect(-3, -2, 26, 5); circle(ctx, 26, 0, 11, '#ff8fa3'); circle(ctx, -6, 0, 7, '#9fc8ff');
            ctx.restore();
        }
        if (this.calm) { outlinedText(ctx, 'z', this.x + 50, this.y - 200 - (time * 20) % 30, 18, '#9fc8ff'); outlinedText(ctx, 'Z', this.x + 70, this.y - 230 - (time * 14) % 30, 22, '#9fc8ff'); }
        if (this.state === 'stompUp' || this.state === 'throw') outlinedText(ctx, '!', this.x, this.y - 250, 30, '#ff5e3a');
        softFlash(ctx, this, this.x, this.y - 110, 75, 100);
    }
}

Object.assign(SPEAKERS, {
    crybaby: { name: 'Crybaby', drawPic: (ctx, px, py) => { ctx.fillStyle = '#c9a7b8'; ctx.fillRect(px - 70, py - 70, 140, 140); drawRafArt(ctx, 'crybaby', px, py, 0.33, 240, 200); } },
});
Object.assign(STORY, {
    cryStep: [
        ['narrator', '*SQUEAAAAK!*'],
        ['narrator', 'You stepped on a rubber duck. A very loud one.'],
        ['narrator', 'Somewhere down the back alley, something takes a long, long breath in...'],
        ['narrator', 'And out stomps... a GOBLIN. A big, lumpy, weird goblin thing. Pointy hat. Scribbly eyes. Lip wobbling.'],
        ['crybaby', '...MY. DUCKY.'],
        ['crybaby', 'WAAAAAAAAAAAAAAAAAAH!!!'],
        ['lizard', 'What IS that?! Is that a baby?! Is that a GOBLIN?!'],
        ['dana', 'It\'s a goblin. A goblin who REALLY loves that duck.'],
        ['lizard', 'RUN? Are we running? I vote running.'],
    ],
    cryAgain: [
        ['narrator', '*squeak*'],
        ['crybaby', 'WAAAAAAH!! YOU DID IT AGAIN!!'],
    ],
    cryWin: [
        ['crybaby', '*sniff* ...*sniff*...'],
        ['hero', 'Here. Your ducky. I\'m sorry I stepped on it.'],
        ['narrator', 'Crybaby hugs the duck. The duck goes *squeak*. Crybaby\'s eyes get very, very heavy...'],
        ['crybaby', '...ducky...'],
        ['narrator', 'Crybaby is fast asleep. A pile of coins rolls out of its pointy hat. (Goblins keep EVERYTHING in there.)'],
    ],
    cryLook: [
        ['narrator', 'A rubber ducky, squeaky and very well loved.'],
        ['narrator', 'Probably best not to step on it.'],
    ],
});

const CRY_AREA = {
    node: 'exit', map: 'tunnels', look: 'city', noNudge: true, noEmbers: true,
    get music() { return game.bossFight ? 'boss' : 'harbor'; },
    setup(game) {
        const L = game.level = new Level(CRY_1, HARBOR_THEME), pr = game.progress;
        L.arena = { x1: TILE * 2, y1: TILE * 2, x2: (L.w - 2) * TILE, y2: (L.h - 2) * TILE };
        L.playerStart = { x: 14.5 * TILE, y: 13.2 * TILE };
        game.boss = new CrybabyBoss(14.5 * TILE, 6 * TILE);
        if (pr.done.crybaby) { game.boss.calm = true; game.boss.awake = true; game.boss.state = 'sleepy'; game.boss.hp = 0; }
        game.enemies.push(game.boss);
        game.bossFight = false;
    },
    onEnter(game) {
        const pr = game.progress;
        if (pr.done.crybaby) { game.showBanner('THE BACK ALLEY', 'Shhh... Crybaby is napping.', 2.5); return; }
        game.cinematic = true;
        Dialog.start(pr.seen.cryMet ? STORY.cryAgain : STORY.cryStep, () => {
            pr.seen.cryMet = true; game.save();
            game.cinematic = false; game.bossFight = true; game.boss.awake = true; game.checkpoint = 'boss';
            game.showBanner('CRYBABY', 'POISON TEARS! Watch the shadows... and stay out of the green puddles!', 4.5);
        });
    },
    retry(game) {
        if (game.progress.done.crybaby) return false;
        game.makeHero(game.level.playerStart);
        for (const a of game.allies) a.teleportTo(game.player);
        game.boss = new CrybabyBoss(14.5 * TILE, 6 * TILE); game.boss.awake = true; game.enemies = [game.boss];
        game.bossFight = true; game.shots = []; Particles.list = []; FloatText.list = [];
        game.snapCamera(); game.state = 'play';
        game.showBanner('TRY AGAIN!', 'Shadow = a tear is coming. Ring = find the GAP!', 3);
        return true;
    },
    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, B = game.boss;
        if (game.cinematic) return;
        if (B && B.calm && game.bossFight) {
            game.bossFight = false; game.cinematic = true;
            game.shots = game.shots.filter((s) => s.team !== 'bad');
            Dialog.start(STORY.cryWin, () => {
                pr.done.crybaby = true; pr.coins += SETTINGS.crybabyReward; game.save();
                game.cinematic = false; Sound.play('buy');
                FloatText.add(p.x, p.y - 60, `+${SETTINGS.crybabyReward} coins!`, '#ffe066', 24);
                game.showBanner('CRYBABY IS ASLEEP!', `+${SETTINGS.crybabyReward} coins  (tiptoe out...)`, 3.5);
            });
            return;
        }
        if (p.y > 14.6 * TILE) {
            if (game.bossFight) { p.y -= 30; FloatText.add(p.x, p.y - 50, 'WAAAH! (It\'s blocking the way out!)', '#9fc8ff', 15); }
            else { game.save(); game.enterArea('harbor', 'crybaby'); return; }
        }
    },
    drawGround(ctx, game) {
        if (!game.bossFight) outlinedText(ctx, '\u2193 back to Harbor Town', 14.5 * TILE, 15.3 * TILE, 14, '#ffe066');
        for (const e of game.enemies) if (e instanceof Blork) e.drawGround(ctx, game.time); if (game.boss) game.boss.drawGround(ctx, game.time);
    },
    cameraTarget(game) { const L = game.level, p = game.player, B = game.boss, cy = B ? (p.y + B.y - 120) / 2 : p.y; return { x: clamp(p.x - VIEW_W / 2, 0, L.w * TILE - VIEW_W), y: clamp(cy - VIEW_H / 2, 0, L.h * TILE - VIEW_H) }; },
    goal(game) {
        if (game.bossFight) return 'Calm down CRYBABY! (Stay out of the poison puddles!)';
        return game.progress.done.crybaby ? 'The back alley (shhh!) - exit at the bottom' : 'The back alley';
    },
    drawHud(ctx, game) {
        const B = game.boss;
        if (game.bossFight && B && !B.calm) drawBossBar(ctx, 'CRYBABY', Math.max(0, B.hp), B.maxHp, '#9fc8ff');
    },
    win() { return { title: '', lines: [] }; },
};
AREAS.crybaby = CRY_AREA;

// ---- in Harbor Town: the squeaky toy in the back lane ----
(function () {
    const A = HARBOR_AREA, oldSpot = A.spot, oldUpdate = A.update, oldAbove = A.drawAbove;
    const toy = () => ({ x: (CRY_TOY[0] + 0.5) * TILE, y: (CRY_TOY[1] + 0.5) * TILE });
    A.spot = function (game, key) {
        if (key === 'crybaby') { const t = toy(); return { x: t.x + TILE * 1.6, y: t.y }; }
        return oldSpot.call(this, game, key);
    };
    A.update = function (game, dt) {
        const p = game.player, pr = game.progress;
        if (p && !game.cinematic && !Dialog.active && !game.bossFight && game.state === 'play') {
            const t = toy(), d = dist(p, t);
            if (pr.done.crybaby) {
                if (d < 70) {
                    game.prompt = { x: t.x, y: t.y - 40, text: 'ENTER = peek down the back alley' };
                    if (Input.hit('enter')) { game.save(); game.enterArea('crybaby'); return; }
                }
            } else if (d < 26) {          // STEPPED on it!
                Sound.play('squeak'); game.save(); game.enterArea('crybaby'); return;
            } else if (d < 90 && !pr.seen.cryLook) { FloatText.add(t.x, t.y - 26, 'a rubber ducky...?', '#ffe066', 12); pr.seen.cryLook = true; }
        }
        return oldUpdate.call(this, game, dt);
    };
    A.drawAbove = function (ctx, game) {
        if (oldAbove) oldAbove.call(this, ctx, game);
        if (game.progress.done.crybaby) return;
        const t = toy();
        if (Math.abs(t.x - game.player.x) > 700 || Math.abs(t.y - game.player.y) > 500) return;
        // a little yellow rubber duck
        ellipse(ctx, t.x, t.y + 8, 12, 4, 'rgba(0,0,0,0.3)');
        ellipse(ctx, t.x, t.y + 2, 11, 7, '#ffd23f'); circle(ctx, t.x + 6, t.y - 6, 6, '#ffd23f');
        ctx.fillStyle = '#ff9a3a'; ctx.beginPath(); ctx.moveTo(t.x + 11, t.y - 7); ctx.lineTo(t.x + 17, t.y - 5); ctx.lineTo(t.x + 11, t.y - 3); ctx.fill();
        circle(ctx, t.x + 7, t.y - 8, 1.5, '#222');
    };
})();

// ============================================================
//  THE OTHER VILLAGES' CRYBABIES (every village but home has one!)
//  Same fight, same weird goblin (Raf's drawing), recolored for each place,
//  each with its OWN beloved squeaky toy lying in a back corner of town.
// ============================================================
function cryLines(K, lines) {      // (only friends who are actually with you get lines)
    const pr = game.progress;
    return lines.filter(([w]) => !['dana', 'lizard', 'jupiter', 'doc'].includes(w) || (pr.party || []).includes(w));
}
function cryStory(K) {
    const W = K.who, T = K.toyShort;
    return {
        step: [
            ['narrator', '*SQUEAAAAK!*'],
            ['narrator', `You stepped on a ${K.toyName}. A very loud one.`],
            ['narrator', 'Somewhere nearby, something takes a long, long breath in...'],
            ['narrator', K.intro],
            [W, `...MY. ${T.toUpperCase()}.`],
            [W, K.whisper ? '(the tiniest, angriest whisper) ...waaaaaaaaaah.' : 'WAAAAAAAAAAAAAAAAAAH!!!'],
            ['lizard', K.steve],
        ],
        again: [['narrator', '*squeak*'], [W, K.whisper ? '(furious whispering) you did it AGAIN.' : 'WAAAAAAH!! YOU DID IT AGAIN!!']],
        win: [
            [W, '*sniff* ...*sniff*...'],
            ['hero', `Here. Your ${T}. I'm sorry I stepped on it.`],
            ['narrator', `The goblin hugs its ${K.toyName}. *squeak*. Its eyes get very, very heavy...`],
            [W, `...${T}...`],
            ['narrator', 'Fast asleep. A pile of coins rolls out of its pointy hat. (Goblins keep EVERYTHING in there.)'],
        ],
    };
}
// the squeaky toys
function drawCryToy(ctx, K, x, y) {
    ellipse(ctx, x, y + 8, 12, 4, 'rgba(0,0,0,0.3)');
    if (K.key === 'mountain') {          // a little snowman
        circle(ctx, x, y + 2, 9, '#ffffff'); circle(ctx, x, y - 9, 6, '#ffffff');
        circle(ctx, x - 2, y - 10, 1.3, '#222'); circle(ctx, x + 2, y - 10, 1.3, '#222');
        ctx.fillStyle = '#ff9a3a'; ctx.beginPath(); ctx.moveTo(x, y - 8); ctx.lineTo(x + 7, y - 7); ctx.lineTo(x, y - 6); ctx.fill();
        ctx.fillStyle = '#2f6b4a'; ctx.fillRect(x - 6, y - 4, 12, 3);
    } else if (K.key === 'clockville') { // a wind-up mouse
        ellipse(ctx, x, y + 2, 11, 7, '#9a9aa8'); circle(ctx, x + 9, y - 2, 5, '#9a9aa8'); circle(ctx, x + 7, y - 7, 3, '#ff9ab0');
        circle(ctx, x + 11, y - 3, 1.3, '#222');
        ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 4, y - 4); ctx.lineTo(x - 4, y - 11); ctx.moveTo(x - 9, y - 11); ctx.lineTo(x + 1, y - 11); ctx.stroke();
        ctx.strokeStyle = '#9a9aa8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 11, y + 2); ctx.quadraticCurveTo(x - 18, y - 4, x - 15, y - 9); ctx.stroke();
    } else if (K.key === 'resort') {     // a flamingo floatie
        ctx.strokeStyle = '#ff6fa8'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(x, y + 3, 11, 6, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 9, y + 1); ctx.quadraticCurveTo(x + 16, y - 10, x + 8, y - 14); ctx.stroke();
        circle(ctx, x + 7, y - 14, 4, '#ff6fa8'); ctx.fillStyle = '#222'; ctx.fillRect(x + 1, y - 14, 4, 2);
    } else {                             // a teddy bear
        circle(ctx, x, y + 3, 8, '#8a6a4a'); circle(ctx, x, y - 8, 7, '#8a6a4a');
        circle(ctx, x - 5, y - 14, 3, '#8a6a4a'); circle(ctx, x + 5, y - 14, 3, '#8a6a4a');
        circle(ctx, x, y - 6, 3, '#d9b48a'); circle(ctx, x - 2.5, y - 9, 1.2, '#222'); circle(ctx, x + 2.5, y - 9, 1.2, '#222');
    }
}
function makeCryArea(K) {
    const H = () => AREAS[K.home], S = cryStory(K), start = { x: 14.5 * TILE, y: 13.2 * TILE };
    const done = () => !!game.progress.done[K.done];
    return {
        get node() { return H().node; }, get map() { return H().map; }, get look() { return H().look; },
        noNudge: true, noEmbers: true,
        get music() { return game.bossFight ? 'boss' : H().music; },
        setup(game) {
            const L = game.level = new Level(CRY_1, ({ mountain: MOUNT_THEME, clockville: CLOCK_THEME, resort: RESORT_THEME, hush: HUSH_THEME })[K.key] || HARBOR_THEME);
            L.arena = { x1: TILE * 2, y1: TILE * 2, x2: (L.w - 2) * TILE, y2: (L.h - 2) * TILE };
            L.playerStart = { ...start };
            game.boss = new CrybabyBoss(14.5 * TILE, 6 * TILE, K);
            if (done()) { game.boss.calm = true; game.boss.awake = true; game.boss.state = 'sleepy'; game.boss.hp = 0; }
            game.enemies.push(game.boss);
            game.bossFight = false;
        },
        onEnter(game) {
            const pr = game.progress;
            if (done()) { game.showBanner(K.alley, `Shhh... ${K.name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())} is napping.`, 2.5); return; }
            game.cinematic = true;
            Dialog.start(cryLines(K, pr.seen[K.done + 'Met'] ? S.again : S.step), () => {
                pr.seen[K.done + 'Met'] = true; game.save();
                game.cinematic = false; game.bossFight = true; game.boss.awake = true; game.checkpoint = 'boss';
                game.showBanner(K.name, `Watch the shadows... and stay out of the puddles!`, 4.5);
            });
        },
        retry(game) {
            if (done()) return false;
            game.makeHero(game.level.playerStart);
            for (const a of game.allies) a.teleportTo(game.player);
            game.boss = new CrybabyBoss(14.5 * TILE, 6 * TILE, K); game.boss.awake = true; game.enemies = [game.boss];
            game.bossFight = true; game.shots = []; Particles.list = []; FloatText.list = [];
            game.snapCamera(); game.state = 'play';
            game.showBanner('TRY AGAIN!', 'Shadow = a tear is coming. Ring = find the GAP!', 3);
            return true;
        },
        update(game, dt) {
            const p = game.player, pr = game.progress, B = game.boss;
            if (game.cinematic) return;
            if (B && B.calm && game.bossFight) {
                game.bossFight = false; game.cinematic = true;
                game.shots = game.shots.filter((s) => s.team !== 'bad');
                Dialog.start(cryLines(K, S.win), () => {
                    pr.done[K.done] = true; pr.coins += SETTINGS.crybabyReward; game.save();
                    game.cinematic = false; Sound.play('buy');
                    FloatText.add(p.x, p.y - 60, `+${SETTINGS.crybabyReward} coins!`, '#ffe066', 24);
                    game.showBanner(`${K.name} IS ASLEEP!`, `+${SETTINGS.crybabyReward} coins  (tiptoe out...)`, 3.5);
                });
                return;
            }
            if (p.y > 14.6 * TILE) {
                if (game.bossFight) { p.y -= 30; FloatText.add(p.x, p.y - 50, 'WAAAH! (It\'s blocking the way out!)', K.tear, 15); }
                else { game.save(); game.enterArea(K.home, 'crybaby'); return; }
            }
        },
        drawGround(ctx, game) {
            if (!game.bossFight) outlinedText(ctx, '↓ back to town', 14.5 * TILE, 15.3 * TILE, 14, '#ffe066');
            for (const e of game.enemies) if (e instanceof Blork) e.drawGround(ctx, game.time); if (game.boss) game.boss.drawGround(ctx, game.time);
        },
        cameraTarget(game) { const L = game.level, p = game.player, B = game.boss, cy = B ? (p.y + B.y - 120) / 2 : p.y; return { x: clamp(p.x - VIEW_W / 2, 0, L.w * TILE - VIEW_W), y: clamp(cy - VIEW_H / 2, 0, L.h * TILE - VIEW_H) }; },
        goal(game) {
            if (game.bossFight) return `Calm down ${K.name}! (Stay out of the puddles!)`;
            return done() ? `${K.alley.toLowerCase()} (shhh!) - exit at the bottom` : K.alley.toLowerCase();
        },
        drawHud(ctx, game) {
            const B = game.boss;
            if (game.bossFight && B && !B.calm) drawBossBar(ctx, K.name, Math.max(0, B.hp), B.maxHp, K.tear);
        },
        win() { return { title: '', lines: [] }; },
    };
}
// put each village's toy in a back corner of its town
function hookCryToy(K) {
    const A = AREAS[K.home]; if (!A) return;
    const oldSpot = A.spot, oldUpdate = A.update, oldAbove = A.drawAbove;
    const toy = () => ({ x: (K.toy[0] + 0.5) * TILE, y: (K.toy[1] + 0.5) * TILE });
    A.spot = function (game, key) {
        if (key === 'crybaby') { const t = toy(); return { x: t.x + (K.toy[0] > 30 ? -TILE * 1.6 : TILE * 1.6), y: t.y }; }
        return oldSpot ? oldSpot.call(this, game, key) : null;
    };
    A.update = function (game, dt) {
        const p = game.player, pr = game.progress;
        if (p && !game.cinematic && !Dialog.active && !game.bossFight && game.state === 'play' && game.areaId === K.home) {
            const t = toy(), d = dist(p, t);
            if (pr.done[K.done]) {
                if (d < 70) {
                    game.prompt = { x: t.x, y: t.y - 40, text: 'ENTER = peek at the sleeping goblin' };
                    if (Input.hit('enter')) { game.save(); game.enterArea(K.area); return; }
                }
            } else if (d < 26) {          // STEPPED on it!
                Sound.play('squeak'); game.save(); game.enterArea(K.area); return;
            } else if (d < 90 && !pr.seen[K.done + 'Look']) { FloatText.add(t.x, t.y - 26, `a ${K.toyName}...?`, '#ffe066', 12); pr.seen[K.done + 'Look'] = true; }
        }
        return oldUpdate ? oldUpdate.call(this, game, dt) : undefined;
    };
    A.drawAbove = function (ctx, game) {
        if (oldAbove) oldAbove.call(this, ctx, game);
        if (game.progress.done[K.done] || game.areaId !== K.home) return;
        const t = toy();
        if (Math.abs(t.x - game.player.x) > 700 || Math.abs(t.y - game.player.y) > 500) return;
        drawCryToy(ctx, K, t.x, t.y);
    };
}
for (const k of ['mountain', 'clockville', 'resort', 'hush']) {
    const K = CRY_KINDS[k];
    Object.assign(SPEAKERS, { [K.who]: { name: K.name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()), drawPic: (ctx, px, py) => { ctx.fillStyle = K.bg; ctx.fillRect(px - 70, py - 70, 140, 140); drawRafArt(ctx, K.art, px, py, 0.33, 240, 200); } } });
    AREAS[K.area] = makeCryArea(K);
    hookCryToy(K);
}
