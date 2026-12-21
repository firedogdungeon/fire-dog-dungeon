// ============================================================
//  PLAYAS.JS - PLAY AS A FRIEND
//
//  E (the friends menu) -> SWITCH CHARACTER -> pick anyone in your
//  party. YOU walk and fight as them, with THEIR attack:
//      Dana     shoots her police blaster (she's the only one with a gun)
//      Jupiter  casts sparkle spells
//      Doc      throws fizzy flasks
//      Steve    TAIL WHIPS (up close)
//      Grandly  bonks with his grappling hook (up close)
//  Their power key still works. Your hearts are still your hearts.
//  And the hero? He tags along like a friend, swinging his sword.
//
//  (It switches back to the hero by itself when it has to: disguises,
//  hiding, the mech, Granny's memory... and when that friend isn't here.)
// ============================================================

const PLAY_AS = {
    dana:      { shot: { speed: 720, color: '#ffe066', r: 4 }, every: 0.28, sound: 'pew', verb: 'BLAST' },
    jupiter:   { shot: { speed: 560, color: '#d8b4ff', r: 6, kind: 'pellet' }, every: 0.34, sound: 'orb', verb: 'SPARKLE SPELL' },
    doc:       { shot: { speed: 460, color: '#7fff9a', r: 6, life: 0.9 }, every: 0.42, sound: 'pew', verb: 'FIZZY FLASK' },
    lizard:    { melee: 'TAIL WHIP', swoosh: 'rgba(123,201,111,0.7)' },
    president: { melee: 'HOOK BONK', swoosh: 'rgba(200,200,210,0.7)' },
};

// who you're playing as right now (null = the hero)
function playingAs(game) {
    const id = game.progress && game.progress.playAs, p = game.player;
    if (!id || !p || p.constructor !== Player || p.noWeapon || p.hidden || game.hiding || game.thugGear) return null;
    const a = game.allies.find((x) => x.id === id);
    if (!a || a.down || a.away || a.disguise || a.netted > 0) return null;
    return a;
}

// the friends menu's "SWITCH CHARACTER" list
function openSwitchMenu(game) {
    const cur = game.progress.playAs;
    const opts = game.allies.filter((a) => PLAY_AS[a.id]).map((a) => ({
        label: (cur === a.id ? '✓ ' : '') + `Play as ${a.name}` + (a.down ? ' (knocked out)' : ''),
        fn: () => {
            if (a.down) { FloatText.add(game.player.x, game.player.y - 50, `${a.name} is knocked out!`, '#bbbbbb', 14); return; }
            game.progress.playAs = a.id; game.save && game.save();
            poof(game.player.x, game.player.y, 0.6); Sound.play('powerup');
            game.showBanner(`YOU'RE ${a.name.toUpperCase()}!`, PLAY_AS[a.id].melee ? `SPACE = ${PLAY_AS[a.id].melee}` : `SPACE = ${PLAY_AS[a.id].verb}`, 2.2);
        },
    }));
    opts.unshift({ label: (!cur ? '✓ ' : '') + `Play as {name} (you)`, fn: () => {
        game.progress.playAs = null; game.save && game.save();
        poof(game.player.x, game.player.y, 0.6); Sound.play('powerup');
        game.showBanner('BACK TO YOU!', '', 1.6);
    } });
    opts.push({ label: 'Never mind', fn: () => {} });
    Choice.open('WHO DO YOU WANT TO BE?', opts);
}

// the friend you're playing as: stand where you stand, use their power from there
function updateControlledAlly(a, dt, game) {
    const p = game.player, T = a.type;
    a.x = p.x; a.y = p.y; a.facing = p.facing; a.moving = p.moving; a.walkT = p.walkT;
    a.powerCD -= dt; a.invuln = 1; a.flareFx -= dt;          // (YOUR hearts take the hits, not theirs)
    if (a.beamFx !== undefined) a.beamFx -= dt;
    if (Input.hit(T.powerKey)) {
        if (a.powerCD > 0) FloatText.add(p.x, p.y - 44, `${a.name} is recharging...`, '#bbbbbb', 14);
        else a.usePower(game);
    }
}

// SPACE when you're a friend: their own attack. Returns true if it handled the attack.
function friendAttack(p, game, a) {
    const S = PLAY_AS[a.id];
    if (!S) return false;
    const aim = typeof Aim !== 'undefined' && p === game.player ? Aim.angleFor(p) : null;
    if (aim !== null) p.facing = aim;
    p.swingAngle = p.facing;
    if (S.melee) {   // up close: works just like the sword (same reach + damage), just looks different
        const w = p.weapon;
        p.swingHits.clear(); p.swingTime = w.swingTime; p.swingCD = w.cooldown;
        Sound.play('swing');
        return true;
    }
    const ang = p.facing + rand(-0.04, 0.04);
    game.shots.push(new Shot(p.x + Math.cos(ang) * 18, p.y - 8 + Math.sin(ang) * 18, ang,
        { speed: S.shot.speed, team: 'police', damage: p.power, color: S.shot.color, r: S.shot.r, life: S.shot.life || 1.2 }));
    p.swingCD = S.every; p.swingTime = 0.12;
    Sound.play(S.sound);
    return true;
}

// draw YOU as the friend (+ their swoosh when they whip/bonk)
function drawAsFriend(p, ctx, time, a) {
    const S = PLAY_AS[a.id];
    if (S && S.melee && p.swingTime > 0) {
        const w = p.weapon, prog = 1 - p.swingTime / w.swingTime, e = 1 - (1 - prog) * (1 - prog);
        ctx.strokeStyle = S.swoosh; ctx.lineWidth = 10; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(p.x, p.y - 4, w.reach * 0.8, p.swingAngle - w.arc / 2, p.swingAngle - w.arc / 2 + w.arc * e); ctx.stroke();
    }
    a.x = p.x; a.y = p.y; a.facing = p.facing; a.moving = p.moving; a.walkT = p.walkT;
    a.drawAlive(ctx, time);
}

// ------------------------------------------------------------
// THE HERO, as a friend: follows you and swings his sword at bad guys
class HeroBuddy {
    constructor(x, y, slot) { this.x = x; this.y = y; this.r = 13; this.slot = slot; this.facing = Math.PI / 2; this.moving = false; this.walkT = 0; this.swingT = 0; this.cd = 0.5; this.stuckT = 0; }
    update(dt, game) {
        Ally.prototype.follow.call(this, dt, game);
        this.cd -= dt; this.swingT -= dt;
        let target = null, best = 64;
        for (const e of game.enemies) { if (!isHostile(e)) continue; const d = dist(this, e) - e.r; if (d < best) { best = d; target = e; } }
        if (target) {
            this.facing = angleTo(this, target);
            if (this.cd <= 0) {
                this.cd = 0.55; this.swingT = 0.2; Sound.play('swing');
                target.takeHit(1, this.facing, 240, game);
            }
        }
    }
    teleportTo(p) { poof(this.x, this.y, 0.4); this.x = p.x + 20; this.y = p.y; poof(this.x, this.y, 0.4); this.stuckT = 0; }
    draw(ctx, time, game) {
        const f = this.facing, away = Math.sin(f) < -0.3;
        const sword = () => {
            let a = f + 0.9, len = 30;
            if (this.swingT > 0) { const k = 1 - this.swingT / 0.2; a = f - 1.1 + 2.2 * k; len = 40;
                ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 8; ctx.lineCap = 'round';
                ctx.beginPath(); ctx.arc(this.x, this.y - 4, 48, f - 1.1, a); ctx.stroke(); }
            ctx.save(); ctx.translate(this.x + Math.cos(a) * 8, this.y - 4 + Math.sin(a) * 8); ctx.rotate(a); drawWeapon(ctx, game ? game.player.weaponId : 'sword', len); ctx.restore();
        };
        if (away) sword();
        drawPerson(ctx, this.x, this.y, game ? game.player.look : DEFAULT_LOOK, { facing: f, moving: this.moving, walkT: this.walkT });
        if (!away) sword();
        outlinedText(ctx, '★', this.x, this.y - 40, 12, '#ffe066');
    }
}

// keeps game.heroBuddy in step with who you're playing as
function syncHeroBuddy(game) {
    const a = playingAs(game);
    if (a && !game.heroBuddy) { game.heroBuddy = new HeroBuddy(game.player.x + 24, game.player.y + 10, a.slot); poof(game.heroBuddy.x, game.heroBuddy.y, 0.4); }
    if (!a && game.heroBuddy) { poof(game.heroBuddy.x, game.heroBuddy.y, 0.4); game.heroBuddy = null; }
    if (a && game.heroBuddy) game.heroBuddy.slot = a.slot;
    return a;
}
