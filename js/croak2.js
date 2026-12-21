// ============================================================
//  CROAK2.JS - THE OLD TUNNEL: King Croakus is BACK
//
//  After the jailbreak you sneak home down the old tunnel from
//  Cinder City... and guess who's sitting in it. (Granny did say
//  he always comes back. He's stubborn.)
//
//  Beat him, and an old emergency speaker on the tunnel wall goes
//  BEEP BEEP: Chief Brickley's announcement, on a loop. And from the
//  Underground Home at the end of the tunnel, the whole town yells...
// ============================================================

const OLDTUNNEL_1 = [
    '###################',
    '#######..P..#######',
    '#######.....#######',
    '#######c....#######',
    '#######.....#######',
    '#######....c#######',
    '#######.....#######',
    '#######c....#######',
    '#######.....#######',
    '#######DDDDD#######',
    '#.................#',
    '#c...............c#',
    '#.................#',
    '#........F........#',
    '#.................#',
    '#c...............c#',
    '#.................#',
    '###################',
];

Object.assign(SPEAKERS, {
    town: { name: 'The Whole Town', look: SPEAKERS.crowd ? SPEAKERS.crowd.look : DEFAULT_LOOK },
});

Object.assign(STORY, {
    croakBack: [
        ['narrator', 'Halfway down the old tunnel home, something BIG is sitting in the way. Something green. Wearing a crown.'],
        ['narrator', '*RIBBIT.*'],
        ['hero', 'KING CROAKUS?! I already beat you!'],
        ['dana', 'Apparently nobody told HIM that.'],
        ['dog', '*low growl* (HIM again.)'],
        ['narrator', 'Granny always did say he comes back. He\'s stubborn.'],
    ],
    croakRecording: [
        ['narrator', 'King Croakus goes POOF. The tunnel goes quiet.'],
        ['narrator', '*BEEP. BEEP. BEEP.* An old emergency speaker on the tunnel wall crackles to life.'],
        ['dana', 'That\'s the city alert system. They run it all the way down to the shelter. ...It\'s a recording. On a loop.'],
        ['chief', '*crackle* Everyone! Know that fire dog? The nice dog who had a hot dog earlier?'],
        ['chief', 'Well... we suspect HE caused the fire!'],
        ['narrator', 'And from the end of the tunnel, from the Underground Home, the whole town yells at once:'],
        ['town', 'HE\'S SUS!!!'],
        ['dog', '*ears droop*'],
        ['hero', 'Sus?! He ate that hot dog POLITELY.'],
        ['dana', 'Heads down. Let\'s go see what kind of welcome we get.'],
    ],
});

// the picture: the old speaker on the wall... Chief Brickley... and the whole shelter yelling
function drawSusRecording(ctx, time) {
    const W = VIEW_W, H = 450;
    const line = Dialog.lines[Dialog.i] ? Dialog.lines[Dialog.i].text : '';
    const who = Dialog.lines[Dialog.i] ? Dialog.lines[Dialog.i].who : '';
    ctx.fillStyle = '#1a1410'; ctx.fillRect(0, 0, W, H);
    if (who === 'town' || /whole town|ears droop|POLITELY|Heads down/.test(line)) {
        // the Underground Home, packed with people, ALL yelling
        const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a2a1a'); g.addColorStop(1, '#5a4028'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        for (let i = 0; i < 6; i++) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, 80 + i * 160, 60, 60, 'rgba(255,200,110,0.10)'); ctx.globalCompositeOperation = 'source-over'; rrect(ctx, 74 + i * 160, 44, 12, 18, 3, '#ffd27a'); }
        const folks = ['marta', 'bean', 'wicks', 'pruitt', 'crowd', 'marta', 'crowd', 'wicks', 'pruitt', 'bean'];
        const yell = who === 'town';
        folks.forEach((f, i) => {
            const row = i % 2, x = 70 + i * 92, y = 330 + row * 60 + (yell ? Math.sin(time * 14 + i) * 4 : 0);
            if (SPEAKERS[f]) cutPerson(ctx, f, x, y, 2.0 + row * 0.2);
            if (yell) { ctx.fillStyle = '#ffd2a0'; ctx.beginPath(); ctx.arc(x + 22, y - 100 - row * 6 + Math.sin(time * 14 + i) * 6, 9, 0, 7); ctx.fill(); }   // fists up
        });
        if (yell) outlinedText(ctx, 'HE\'S SUS!!!', W / 2, 150 + Math.sin(time * 12) * 4, 86, '#ff5e3a');
        return;
    }
    // the tunnel wall, and an old rusty horn speaker, shaking
    ctx.fillStyle = '#2a2018'; for (let y = 0; y < H; y += 40) for (let x = (y / 40) % 2 * 40; x < W; x += 80) ctx.fillRect(x, y, 76, 36);
    const sx = 300, sy = 170, buzz = /BEEP|crackle|suspect/.test(line) ? Math.sin(time * 50) * 3 : 0;
    ctx.save(); ctx.translate(sx + buzz, sy);
    ctx.fillStyle = '#3a3a40'; ctx.fillRect(-14, -120, 10, 120);                  // the pipe it hangs on
    ctx.fillStyle = '#7a6a50'; ctx.beginPath(); ctx.moveTo(-30, -20); ctx.lineTo(90, -80); ctx.lineTo(90, 80); ctx.lineTo(-30, 20); ctx.closePath(); ctx.fill();   // the horn
    ctx.fillStyle = '#5a4a36'; ctx.beginPath(); ctx.ellipse(90, 0, 22, 80, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1b1610'; ctx.beginPath(); ctx.ellipse(92, 0, 14, 66, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(160,90,40,0.6)'; ctx.fillRect(10, -30, 20, 8); ctx.fillRect(40, 30, 14, 6);     // rust spots
    rrect(ctx, -60, -26, 34, 52, 6, '#4a4a52'); circle(ctx, -43, -10, 6, Math.sin(time * 8) > 0 ? '#ff4d4d' : '#5a2020');   // the box + blinking red light
    ctx.restore();
    for (let i = 0; i < 4; i++) { const k = (time * 1.4 + i / 4) % 1; ctx.strokeStyle = `rgba(255,224,102,${1 - k})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(sx + 110, sy, 40 + k * 140, -0.6, 0.6); ctx.stroke(); }
    if (/BEEP/.test(line)) outlinedText(ctx, 'BEEP. BEEP. BEEP.', 620, 90, 40, '#ff5e3a');
    // Chief Brickley, on the recording (a little picture in the corner, like a screen)
    if (who === 'chief') {
        rrect(ctx, 590, 130, 320, 250, 12, '#0e1a24'); rrect(ctx, 600, 140, 300, 230, 8, '#2a4a6a');
        cutPerson(ctx, 'chief', 750, 360, 2.6);
        ctx.fillStyle = '#1b1b1b'; ctx.fillRect(790, 260, 8, 60); circle(ctx, 794, 256, 12, '#3a3a40');   // his microphone
        outlinedText(ctx, 'CITY ALERT - RECORDED MESSAGE', 750, 156, 13, '#9be7ff');
        if (/suspect/.test(line)) outlinedText(ctx, '"WE SUSPECT HE CAUSED THE FIRE!"', 750, 392, 15, '#ffe066');
    }
}

// ============================================================
//  THE REMATCH IS HARDER: the AMPHIBIAN SHIELD
//  Every 3 good hits, Croakus throws up a shimmery bubble shield and
//  spits out tadpoles. He CAN'T be hurt until every one of them is
//  beaten... but he can still hurt YOU. (Raf's idea!)
// ============================================================
class FrogBoss2 extends FrogBoss {
    constructor(x, y, arena) {
        super(x, y, arena);
        this.grumpy = true; this.hitCount = 0; this.hitCd = 0; this.shield = false; this.shieldT = 0; this.shieldTads = []; this.clinkT = 0; this.shieldPop = 0;
    }
    takeHit(dmg, a, knock, game) {
        if (!this.canBeHit()) return;
        if (this.shield) {                 // BONK. the bubble shrugs it off
            if (this.clinkT <= 0) { FloatText.add(this.x, this.y - 90, 'SHIELDED!', '#9be7ff', 18); Sound.play('thud'); this.clinkT = 0.35; }
            return;
        }
        super.takeHit(dmg, a, knock, game);
        if (this.dead || dmg < 1 || this.hitCd > 0) return;   // (little ally zaps don't count toward it)
        this.hitCd = 0.25;
        if (++this.hitCount >= 3) { this.hitCount = 0; this.raiseShield(game); }
    }
    raiseShield(game) {
        this.shield = true; this.shieldT = 0;
        if (this.state !== 'air') { this.state = 'idle'; this.timer = 0.8; }
        const before = game.enemies.length;
        this.spawnTadpoles(game);
        this.shieldTads = game.enemies.slice(before);
        game.showBanner('AMPHIBIAN SHIELD!', 'Beat the tadpoles to break it!', 2.2);
        game.shake = 8;
    }
    update(dt, game) {
        super.update(dt, game);
        this.hitCd -= dt; this.clinkT -= dt; this.shieldPop -= dt;
        if (this.shield) {
            this.shieldT += dt;
            // (a safety net: if a tadpole gets stuck somewhere, the shield gives out eventually)
            if (this.shieldTads.every((t) => t.dead) || this.shieldT > 25) {
                this.shield = false; this.shieldPop = 0.5;
                poof(this.x, this.y - this.height, 1.5, ['#9be7ff', '#ffffff']);
                game.showBanner('SHIELD DOWN!', 'Get him!', 1.4);
                Sound.play('poof');
            }
        }
    }
    draw(ctx, time) {
        super.draw(ctx, time);
        if (!this.shield && this.shieldPop <= 0) return;
        const k = this.shield ? 1 : this.shieldPop / 0.5, R = (this.r + 22) * (this.shield ? 1 : 1 + (1 - k) * 0.5);
        const x = this.x, y = this.y - this.height - 4;
        ctx.save();
        ctx.globalAlpha = 0.22 * k; circle(ctx, x, y, R, '#9be7ff');
        ctx.globalAlpha = 0.85 * k; ctx.strokeStyle = '#d6f6ff'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 0.6 * k; ctx.lineWidth = 3;            // the shimmer
        ctx.beginPath(); ctx.arc(x, y, R - 8, time * 2, time * 2 + 1.2); ctx.stroke();
        ctx.beginPath(); ctx.arc(x, y, R - 8, time * 2 + Math.PI, time * 2 + Math.PI + 0.8); ctx.stroke();
        ctx.restore();
    }
}

AREAS.oldtunnel = {
    node: 'city',
    look: 'dark',
    get music() { return null; },

    setup(game) {
        const L = game.level = new Level(OLDTUNNEL_1, DUNGEON_THEME);
        game.enemies = []; game.pickups = [];
        game.boss = new FrogBoss2(L.bossSpawn.x, L.bossSpawn.y, L.arena);
        game.enemies.push(game.boss);
        game.gateOpen = true; L.doorLocked = false;
        game.bossFight = false; game.bossDefeated = false; game.cutPic = null;
    },
    onEnter(game) {
        game.cinematic = true;
        Dialog.start(STORY.croakBack, () => { game.cinematic = false; game.showBanner('THE OLD TUNNEL', `${SETTINGS.bossName} is back! Go get him!`, 3); });
    },
    retry(game) {
        if (game.checkpoint !== 'boss') return false;
        const old = game.player;
        game.makeHero(game.level.doorCheckpoint);
        game.player.special = old.special;
        for (const a of game.allies) a.teleportTo(game.player);
        game.enemies = game.enemies.filter((e) => !e.isBoss && !(e instanceof Tadpolly));
        game.boss = new FrogBoss2(game.level.bossSpawn.x, game.level.bossSpawn.y, game.level.arena);
        game.enemies.push(game.boss);
        game.shots = []; game.level.doorLocked = false; game.bossFight = false;
        Particles.list = []; FloatText.list = [];
        game.snapCamera(); game.state = 'play';
        game.showBanner('TRY AGAIN!', `${SETTINGS.bossName} is still sitting in the tunnel...`, 2.5);
        return true;
    },
    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress;
        if (game.cinematic && !game.bossDefeated) return;
        if (!game.bossFight && !game.bossDefeated && L.inArena(p.x, p.y, p.r + 2)) {
            game.bossFight = true; game.checkpoint = 'boss'; L.doorLocked = true;
            game.boss.wake(game);
            if (!L.inArena(game.dog.x, game.dog.y)) game.dog.teleportTo(p);
            for (const a of game.allies) if (!L.inArena(a.x, a.y)) a.teleportTo(p);
        }
        if (game.bossFight && game.boss.dead && !game.bossDefeated) {
            game.bossDefeated = true; game.bossFight = false; L.doorLocked = false;
            for (const e of game.enemies) if (!e.dead) { e.dead = true; poof(e.x, e.y, 0.6); }
            Sound.play('win');
            game.winTimer = 1;
        }
        // 5 seconds to grab Croakus's coins, THEN the recording plays
        if (game.bossDefeated && !game.cinematic && game.winTimer > 0 && !game.coinGrab) {
            game.winTimer -= dt;
            if (game.winTimer <= 0) game.startCoinGrab(() => { game.cinematic = true; game.winTimer = 0.4; });
        }
        if (game.bossDefeated && game.cinematic && game.winTimer > 0) {
            game.winTimer -= dt;
            if (game.winTimer <= 0) {
                game.cutPic = drawSusRecording; Sound.play('beep');
                Dialog.start(STORY.croakRecording, () => {
                    game.cutPic = null; game.cinematic = false;
                    pr.done.oldtunnel = true; pr.mapNode = 'city'; game.save();
                    game.enterArea('shelter', 'city');
                });
            }
        }
    },
    gateHint() { return false; },
    drawGround(ctx, game) { if (game.boss && !game.boss.dead) game.boss.drawGround(ctx, game.time); },
    drawOverlay(ctx, game) { game.drawVignette(); if (game.cutPic && Dialog.active) game.cutPic(ctx, game.time); },
    goal(game) { return game.bossDefeated ? '...' : game.bossFight ? (game.boss.shield ? 'Beat the tadpoles to break his AMPHIBIAN SHIELD!' : `Defeat ${SETTINGS.bossName}!`) : 'Keep going down the tunnel home...'; },
    drawHud(ctx, game) {
        const b = game.boss;
        if (game.bossFight && b && !b.dead) drawBossBar(ctx, SETTINGS.bossName + (b.shield ? ' - SHIELDED!' : ' (AGAIN!)'), b.hp, b.maxHp, b.shield ? '#7fd3ff' : b.enraged ? '#ff6a3d' : '#59c25a');
    },
    win() { return { title: '', lines: [] }; },
};

// Granny's WINK (a close-up that pops up on that one line of grannyShun)
function drawGrannyWink(ctx, time) {
    const line = Dialog.lines[Dialog.i] ? Dialog.lines[Dialog.i].text : '';
    if (!/WINK/.test(line)) return;
    const x = VIEW_W / 2, y = 200;
    ctx.save(); ctx.translate(x, y);
    circle(ctx, 0, 0, 132, 'rgba(0,0,0,0.55)'); circle(ctx, 0, 0, 124, '#5a4028');
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 124, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#7a4a8a'; ctx.fillRect(-90, 80, 180, 60);                       // her purple top
    circle(ctx, 0, -84, 34, '#e6e6e6');                                              // the bun
    ctx.fillStyle = '#e6e6e6'; ctx.beginPath(); ctx.ellipse(0, -10, 84, 78, 0, Math.PI, 0); ctx.fill();
    circle(ctx, 0, 14, 70, '#f2c18d');                                               // face
    ctx.fillStyle = '#e6e6e6'; ctx.beginPath(); ctx.ellipse(0, -40, 72, 26, 0, Math.PI, 0); ctx.fill();
    circle(ctx, -40, 34, 12, 'rgba(255,120,120,0.35)'); circle(ctx, 40, 34, 12, 'rgba(255,120,120,0.35)');
    // glasses
    ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(-26, 4, 20, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.arc(26, 4, 20, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6, 2); ctx.lineTo(6, 2); ctx.stroke();
    circle(ctx, -26, 6, 7, '#1b1b2f'); circle(ctx, -23, 3, 2, '#ffffff');               // one eye open...
    const k = (Math.sin(time * 2.5) + 1) / 2;                                          // ...and the other one WINKS
    ctx.strokeStyle = '#1b1b2f'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(26, 2 + k * 2, 9, 0.2, Math.PI - 0.2); ctx.stroke();
    ctx.strokeStyle = '#7a4a3a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(10, 40, 22, 0.25, Math.PI - 0.9); ctx.stroke();   // a sly little smile
    ctx.restore();
    ctx.restore();
    outlinedText(ctx, '*wink*', x + 150, y - 90 + Math.sin(time * 3) * 4, 30, '#ffe066');
}
