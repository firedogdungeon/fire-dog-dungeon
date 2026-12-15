// ============================================================
//  PARTY.JS - friends who join you on your adventure!
//
//  Like Final Fantasy: as the game goes on, new friends join
//  your PARTY. Each one follows you around, fights by
//  themselves, and has a special POWER you can use.
//
//  To add a new friend: add them to ALLY_TYPES below (and give
//  them a look in story.js SPEAKERS). Then push their name into
//  game.progress.party when they join.
//
//  RULE: the hero never uses a gun. Dana is a police officer,
//  so she's the only one in the party who does.
// ============================================================

const ALLY_TYPES = {
    dana: {
        speaker: 'dana',          // her look comes from story.js
        short: 'Dana',
        power: 'STUN FLARE',      // makes every bad guy near you dizzy for a bit
        powerKey: 'g',
        powerCooldown: 8,         // seconds before you can use it again
        flareRadius: 300,
        stunTime: 2.5,
        shootEvery: 0.9,          // seconds between shots
        shotDamage: 0.5,
        range: 330,               // how far she can see bad guys
        hearts: SETTINGS.danaHearts,
    },
    lizard: {
        speaker: 'lizard',        // his name is in settings.js (lizardName)
        power: 'TONGUE GRAB',     // yanks a bad guy right over for a TAIL WHIP
        powerKey: 'r',
        powerCooldown: 4,
        tongueRange: 300,
        hearts: SETTINGS.steveHearts,
    },
    jupiter: {
        speaker: 'jupiter',
        short: 'Jupiter',
        power: 'MOONBEAM',        // a big beam of moonlight! (...if the spell works)
        powerKey: 'v',
        powerCooldown: 7,
        shootEvery: 1.3,          // her little sparkle spells
        shotDamage: 0.5,
        range: 320,
        beamDamage: 3,
        hearts: SETTINGS.jupiterHearts,
    },
    president: {
        speaker: 'president',
        short: 'President',
        power: 'GYMNAST SLAM',    // he swings in on his grappling hook... and LANDS on the toughest bad guy
        powerKey: 'y',
        powerCooldown: 7,
        shootEvery: 1.5,          // he flicks his grappling hook at bad guys (BONK)
        shotDamage: 0.5,
        range: 300,
        slamDamage: 5,
        hearts: SETTINGS.presidentHearts,
    },
    doc: {
        speaker: 'doc',
        short: 'Doc',
        power: 'BREW',            // a big STICKY GOO BOMB (bad guys get stuck)... or a WAKE-UP TONIC
        powerKey: 'b',
        powerCooldown: 8,
        shootEvery: 1.7,          // he lobs little fizzy flasks all by himself
        shotDamage: 0.5,
        range: 300,
        gooRadius: 120,
        hearts: SETTINGS.docHearts,
    },
};

// ------------------------------------------------------------
// PARTY HEALTH: starting in the Shivering Dark, your friends have
// their OWN health bars. Run out = KNOCKED OUT (dizzy on the floor,
// no gore!) until the next checkpoint or the end of the level.
// Sparky is a tough dog: he gets back up after a little while.
function partyFriends(game) {
    const out = [];
    if (game.dog && !game.dog.away && !game.dog.caged && !game.dog.down) out.push(game.dog);
    for (const a of game.allies) if (!a.down) out.push(a);
    return out;
}
function friendName(f, game) { return f === game.dog ? SETTINGS.dogName : f.name; }
function hurtFriend(f, dmg, fromX, fromY, game) {
    if (!game.progress.partyHealth || f.down || f.away || f.caged || f.invuln > 0) return;
    f.hp = Math.max(0, f.hp - dmg);
    f.invuln = 1.4;
    const a = Math.atan2(f.y - fromY, f.x - fromX);
    moveAndCollide(f, Math.cos(a) * 26, Math.sin(a) * 26, game.level);
    Sound.play('hurt');
    if (f.hp > 0) { FloatText.add(f.x, f.y - 40, 'OOF!', '#ff8fa3', 15); return; }
    f.down = true;
    f.tongue = null;
    Sound.play('down');
    if (f === game.dog) {
        f.getUpT = SETTINGS.sparkyGetsUpAfter;
        f.breathTime = 0;
        FloatText.add(f.x, f.y - 40, `${SETTINGS.dogName} is DIZZY! (He'll get back up...)`, '#ff8fa3', 15);
    } else {
        FloatText.add(f.x, f.y - 50, `${f.name} got KNOCKED OUT!`, '#ff8fa3', 17);
        if (f.id === 'lizard') FloatText.add(f.x, f.y - 72, 'Tell my mom... I was brave... (for real this time)', '#b6ff9e', 13);
    }
}
function reviveFriend(f, hp) {
    f.down = false;
    f.hp = hp || f.maxHp;
    f.invuln = 1.5;
    poof(f.x, f.y, 0.5, ['#ffe066', '#ffffff', '#b6ff9e']);
}
// a checkpoint gets everybody back up. Returns true if anyone was knocked out.
function reviveParty(game) {
    let any = false;
    for (const f of [game.dog, ...game.allies]) {
        if (!f || f.maxHp === undefined) continue;
        if (f.down) { reviveFriend(f); any = true; } else f.hp = f.maxHp;
    }
    return any;
}
// heals the friend who's hurt the most (or everybody). Returns true if it helped someone.
function healFriends(game, amount, everyone = false) {
    if (!game.progress.partyHealth) return false;
    const hurt = partyFriends(game).filter((f) => f.hp < f.maxHp).sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp);
    for (const f of everyone ? hurt : hurt.slice(0, 1)) {
        f.hp = Math.min(f.maxHp, f.hp + amount);
        FloatText.add(f.x, f.y - 40, `+${amount}`, '#ff8fa3', 14);
    }
    return hurt.length > 0;
}
function drawKnockedOut(ctx, x, y, time) {
    drawDizzyStars(ctx, x, y - 26, time, '#ffe066');
    outlinedText(ctx, 'z', x + 16, y - 30 - ((time * 20) % 14), 12, '#ffffff');
}

// makes the right kind of friend
function makeAlly(id, x, y, slot = 0) {
    if (id === 'lizard') return new LizardAlly(id, x, y, slot);
    if (id === 'jupiter') return new JupiterAlly(id, x, y, slot);
    if (id === 'doc') return new DocAlly(id, x, y, slot);
    if (id === 'president') return new PresidentAlly(id, x, y, slot);
    return new Ally(id, x, y, slot);
}

class Ally {
    constructor(id, x, y, slot = 0) {
        this.id = id;
        this.slot = slot;          // 0 = right behind you, 1 = a bit further back...
        this.type = ALLY_TYPES[id];
        this.x = x; this.y = y;
        this.r = 13;
        this.facing = Math.PI / 2;
        this.moving = false;
        this.walkT = 0;
        this.shootCD = 1;
        this.powerCD = 0;
        this.aimA = 0; this.aimT = 0;
        this.stuckT = 0;
        this.flareFx = 0;
        this.maxHp = this.hp = this.type.hearts || 6;
        this.invuln = 0;
        this.down = false;
    }
    get look() { return (this.disguise && typeof this.disguise === 'object') ? this.disguise : SPEAKERS[this.type.speaker].look; }
    get name() { return this.type.short || SETTINGS.lizardName; }

    update(dt, game) {
        const T = this.type;
        this.powerCD -= dt; this.invuln -= dt;
        if (this.netted > 0) return;       // caught in Nettie's net!
        if (this.down) {
            if (Input.hit(T.powerKey)) FloatText.add(this.x, this.y - 44, `${this.name} is knocked out!`, '#bbbbbb', 14);
            return;
        }
        this.follow(dt, game);
        this.attack(dt, game);
        if (Input.hit(T.powerKey)) {
            if (this.powerCD > 0) FloatText.add(this.x, this.y - 44, `${this.name} is recharging...`, '#bbbbbb', 14);
            else this.usePower(game);
        }
    }

    // ---- FOLLOW: stays behind you, on the other side from the dog ----
    follow(dt, game, speedMul = 1) {
        const p = game.player;
        const behind = p.facing + Math.PI, side = p.facing + Math.PI / 2;
        const back = 46 + this.slot * 32, over = this.slot === 1 ? 6 : this.slot === 2 ? -24 : 26;
        const tx = p.x + Math.cos(behind) * back - Math.cos(side) * over;
        const ty = p.y + Math.sin(behind) * back - Math.sin(side) * over;
        const dx = tx - this.x, dy = ty - this.y, d = Math.hypot(dx, dy);
        const toPlayer = dist(this, p);
        if (toPlayer > 520) this.teleportTo(p);
        this.moving = d > 12;
        if (this.moving) {
            const speed = (toPlayer > 150 ? 320 : Math.min(240, d * 4)) * speedMul;
            const ox = this.x, oy = this.y;
            moveAndCollide(this, (dx / d) * speed * dt, (dy / d) * speed * dt, game.level);
            this.walkT += dt;
            if (this.aimT <= 0) this.facing = Math.atan2(dy, dx);
            const moved = Math.hypot(this.x - ox, this.y - oy);
            if (moved < speed * dt * 0.2 && toPlayer > 120) this.stuckT += dt; else this.stuckT = 0;
            if (this.stuckT > 1.2) this.teleportTo(p);
        }
    }

    // ---- SHOOT at the closest bad guy ----
    attack(dt, game) {
        const T = this.type;
        this.shootCD -= dt; this.aimT -= dt; this.flareFx -= dt;
        let target = null, best = T.range;
        for (const e of game.enemies) {
            if (!isHostile(e)) continue;
            const dd = dist(this, e) - e.r;
            if (dd < best) { best = dd; target = e; }
        }
        if (target) {
            this.aimA = angleTo(this, target);
            this.facing = this.aimA;
            this.aimT = 0.3;
            if (this.shootCD <= 0) {
                const a = this.aimA + rand(-0.05, 0.05);
                game.shots.push(new Shot(this.x + Math.cos(a) * 18, this.y - 6 + Math.sin(a) * 18, a, { speed: 640, team: 'police', damage: T.shotDamage }));
                this.shootCD = T.shootEvery;
                Sound.play('pew');
            }
        }
    }

    // STUN FLARE: a bright flash! Every bad guy near you gets dizzy.
    usePower(game) {
        const T = this.type, p = game.player;
        this.powerCD = T.powerCooldown;
        this.flareFx = 0.5;
        Sound.play('flare');
        game.shake = Math.max(game.shake, 6);
        FloatText.add(this.x, this.y - 46, `${T.power}!`, '#9be7ff', 22);
        for (const e of game.enemies) {
            if (!isHostile(e) || dist(e, p) > T.flareRadius) continue;
            e.stunT = (e.isBoss || e.isMiniBoss) ? 1 : T.stunTime;     // bosses shake it off faster
            sparkleBurst(e.x, e.y - 20, '#9be7ff', 6);
        }
        for (let i = 0; i < 40; i++) {
            const a = (i / 40) * Math.PI * 2;
            Particles.add({ x: p.x, y: p.y, vx: Math.cos(a) * 560, vy: Math.sin(a) * 560, life: 0.5, size: 4,
                            color: pick(['#9be7ff', '#ffffff', '#7fd3ff']), drag: 3, glow: true });
        }
    }

    teleportTo(p) {
        if (this.down) return;
        poof(this.x, this.y, 0.4);
        this.x = p.x + 20; this.y = p.y;
        poof(this.x, this.y, 0.4);
        this.stuckT = 0;
    }

    draw(ctx, time) {
        if (this.down) {
            ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(Math.PI / 2); ctx.translate(-this.x, -this.y);
            drawPerson(ctx, this.x, this.y, this.look, { facing: Math.PI / 2, noShadow: true });
            ctx.restore();
            drawKnockedOut(ctx, this.x, this.y, time);
            return;
        }
        if (this.invuln > 0 && Math.floor(time * 16) % 2 === 0) ctx.globalAlpha = 0.5;
        this.drawAlive(ctx, time);
        ctx.globalAlpha = 1;
    }
    drawAlive(ctx, time) {
        const f = this.facing;
        const drawGun = () => {
            ctx.save();
            ctx.translate(this.x + Math.cos(f) * 10, this.y - 4 + Math.sin(f) * 7);
            ctx.rotate(f);
            ctx.fillStyle = '#2b2b33'; ctx.fillRect(2, -2.5, 13, 5); ctx.fillRect(2, 0, 4, 7);
            ctx.restore();
        };
        if (this.flareFx > 0) {
            ctx.globalCompositeOperation = 'lighter';
            circle(ctx, this.x, this.y - 10, 30 * (1 - this.flareFx), `rgba(155,231,255,${this.flareFx})`);
            ctx.globalCompositeOperation = 'source-over';
        }
        const away = Math.sin(f) < -0.3;
        if (away) drawGun();
        drawPerson(ctx, this.x, this.y, this.look, { facing: f, moving: this.moving, walkT: this.walkT });
        if (!away) drawGun();
        // a little star so you know she's on YOUR team
        outlinedText(ctx, '★', this.x, this.y - 40, 12, '#9be7ff');
    }
}

// ------------------------------------------------------------
// SLIMY STEVE: our goofiest friend yet.
//   He WHIPS bad guys with his tail all by himself.
//   Press R for his TONGUE GRAB: it yanks a bad guy right over
//   to him... for a TAIL WHIP COMBO!
//   He's also a klutz. He trips. He licks his own eyeballs.
//   If a monster bonks him, his tail falls off (it grows back),
//   or he pretends to be "defeated." He's fine. He's always fine.
// in the Shivering Dark, Steve is TOO SCARED to fight...
const STEVE_SCARED_SAYS = [
    '*shiver shiver shiver*', '{rock}, hold me.', 'I\'m not hiding. I\'m GUARDING {rock}.',
    'Is it gone? Tell me when it\'s gone.', 'Nope. Nope nope nope.', '{name}, you go first. You\'re braver. And taller.',
    'I can\'t see! Is that a claw? Is that MY claw?', 'I like SILLY monsters. These are NOT silly.',
];
// ...unless you PAY him. Then he complains the whole time.
const STEVE_BRAVE_SAYS = [
    'This is NOT worth 5 coins.', 'I\'m being brave. Under PROTEST.', 'Ugh. So dark. So CLAWY.',
    'If I get scratched, I want a refund.', 'Bravery is EXHAUSTING.', 'Are we done yet? We\'re not done yet.',
];
const STEVE_SAYS = [
    '*licks own eyeball*',
    'Sir {dog}, you are doing GREAT.',
    'Is it dark in here? ...It\'s dark. I don\'t love the dark.',
    'Fun fact: I am 40% slime!',
    'Did I ever tell you about Gerald? He\'s a rock.',
    'I\'m not scared. YOU\'RE scared.',
    '*hums a little song*',
];
// ------------------------------------------------------------
// JUPITER: a sorceress in training. She's still learning, so her
// spells don't ALWAYS come out right...
//   All by herself, she casts little sparkle spells at bad guys.
//   Press V for her MOONBEAM: a big beam of moonlight that blasts
//   every bad guy in a line. (Sometimes it misfires into something
//   silly instead. The silly stuff still makes bad guys dizzy!)
//   If a friend is KNOCKED OUT, V casts a WAKE-UP SPELL instead.
//   She can only do that ONCE per place, so save it!
const JUPITER_MISFIRES = [
    ['FLOWERS?!', ['#ff6fd8', '#ffe066', '#b6ff9e']],
    ['...BUBBLES?', ['#9be7ff', '#ffffff', '#cfe8ff']],
    ['JELLY BEANS!', ['#ff4d6d', '#ffd23f', '#6fdc5a', '#9b6bff']],
    ['A tiny rainbow??', ['#ff4d3a', '#ffd23f', '#6fdc5a', '#2f80ed', '#9b6bff']],
];
const JUPITER_SAYS = ['Okay okay okay, I\'ve TOTALLY got this.', 'That was on purpose!', 'Grandpa would be so proud. Probably.',
                      'Page 4 of the spell book... or page 40?', 'Moon, don\'t fail me now!'];
class JupiterAlly extends Ally {
    constructor(id, x, y, slot) { super(id, x, y, slot); this.beamFx = 0; this.beamA = 0; this.sayT = rand(15, 25); }

    update(dt, game) {
        this.beamFx -= dt;
        this.sayT -= dt;
        if (this.sayT <= 0 && !this.down) { this.sayT = rand(25, 40); FloatText.add(this.x, this.y - 50, pick(JUPITER_SAYS), '#d8b4ff', 13); }
        super.update(dt, game);
    }

    // little sparkle spells
    attack(dt, game) {
        const T = this.type;
        this.shootCD -= dt; this.aimT -= dt;
        let target = null, best = T.range;
        for (const e of game.enemies) {
            if (!isHostile(e)) continue;
            const dd = dist(this, e) - e.r;
            if (dd < best) { best = dd; target = e; }
        }
        if (!target) return;
        this.aimA = angleTo(this, target); this.facing = this.aimA; this.aimT = 0.3;
        if (this.shootCD > 0) return;
        game.shots.push(new Shot(this.x + Math.cos(this.aimA) * 16, this.y - 10, this.aimA, { speed: 420, team: 'police', damage: T.shotDamage, kind: 'orb', r: 6, color: '#d8b4ff' }));
        this.shootCD = T.shootEvery;
        Sound.play('orb');
    }

    usePower(game) {
        const T = this.type, p = game.player;
        // a friend is knocked out? WAKE-UP SPELL (once per place)
        const knocked = [game.dog, ...game.allies].find((f) => f && f !== this && f.down && !f.away);
        if (knocked) {
            if (game.jupiterRevived) { FloatText.add(this.x, this.y - 46, 'I already used my wake-up spell here!', '#d8b4ff', 14); return; }
            game.jupiterRevived = true;
            this.powerCD = T.powerCooldown;
            reviveFriend(knocked);
            Sound.play('freed');
            FloatText.add(knocked.x, knocked.y - 50, 'WAKE-UP SPELL!', '#d8b4ff', 20);
            for (let i = 0; i < 24; i++) Particles.add({ x: knocked.x, y: knocked.y - 10, vx: rand(-160, 160), vy: rand(-200, 20), life: 0.9, size: 4, color: pick(['#d8b4ff', '#ffffff', '#ffe066']), drag: 2, glow: true });
            return;
        }
        this.powerCD = T.powerCooldown;
        // aim at the closest bad guy (or the way you're facing)
        let target = null, best = 700;
        for (const e of game.enemies) { if (!isHostile(e)) continue; const d = dist(this, e); if (d < best) { best = d; target = e; } }
        const a = this.beamA = target ? angleTo(this, target) : p.facing;
        this.beamFx = 0.6;
        game.shake = Math.max(game.shake, 6);
        const misfire = Math.random() < 0.3;
        const hits = game.enemies.filter((e) => isHostile(e) && distToSegment(e, this, { x: this.x + Math.cos(a) * 520, y: this.y + Math.sin(a) * 520 }) < 40 + e.r);
        if (misfire) {
            const [say, cols] = pick(JUPITER_MISFIRES);
            this.misfireCols = cols;
            FloatText.add(this.x, this.y - 50, say, '#ffb3f0', 20);
            Sound.play('squeak');
            for (const e of hits) { e.stunT = (e.isBoss || e.isMiniBoss) ? 1 : 2.5; sparkleBurst(e.x, e.y - 20, pick(cols), 8); }
            game.spellHit = 'beam'; for (const e of hits) if (e instanceof StitchesBoss) e.takeHit(T.beamDamage, a, 100, game); game.spellHit = false;     // (even a misfire is kind magic: it stings a ghost)
            for (let i = 0; i < 40; i++) {
                const k = Math.random() * 520;
                Particles.add({ x: this.x + Math.cos(a) * k, y: this.y - 10 + Math.sin(a) * k, vx: rand(-60, 60), vy: rand(-90, 10), life: 1.2, size: 5, color: pick(cols), drag: 1 });
            }
        } else {
            this.misfireCols = null;
            FloatText.add(this.x, this.y - 50, 'MOONBEAM!', '#d8b4ff', 22);
            Sound.play('laser');
            game.spellHit = 'beam'; for (const e of hits) e.takeHit(T.beamDamage, a, 260, game); game.spellHit = false;
        }
    }

    drawAlive(ctx, time) {
        const f = this.facing;
        if (this.beamFx > 0) {
            const a = this.beamA, k = this.beamFx / 0.6;
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = this.misfireCols ? `rgba(255,180,240,${0.5 * k})` : `rgba(200,170,255,${0.8 * k})`;
            ctx.lineWidth = 40 * k; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(this.x, this.y - 10); ctx.lineTo(this.x + Math.cos(a) * 520, this.y - 10 + Math.sin(a) * 520); ctx.stroke();
            ctx.strokeStyle = `rgba(255,255,255,${0.9 * k})`; ctx.lineWidth = 12 * k;
            ctx.beginPath(); ctx.moveTo(this.x, this.y - 10); ctx.lineTo(this.x + Math.cos(a) * 520, this.y - 10 + Math.sin(a) * 520); ctx.stroke();
            ctx.restore();
        }
        drawPerson(ctx, this.x, this.y, this.look, { facing: f, moving: this.moving, walkT: this.walkT });
        // her pointy sorceress hat (a little too big for her). (Stuffed in her coat while in disguise.)
        if (this.disguise) { outlinedText(ctx, '★', this.x, this.y - 66, 12, '#d8b4ff'); return; }
        const hy = this.y - 34 + (this.moving ? -Math.abs(Math.sin(this.walkT * 14)) * 2 : 0);
        ctx.fillStyle = '#4a2a8a';
        ctx.beginPath(); ctx.moveTo(this.x - 15, hy + 4); ctx.lineTo(this.x + 4, hy - 26); ctx.lineTo(this.x + 15, hy + 4); ctx.fill();
        ellipse(ctx, this.x, hy + 4, 17, 4, '#3a1f70');
        outlinedText(ctx, '★', this.x + 2, hy - 8, 10, '#ffe066');
        // her wand
        const wx = this.x + Math.cos(f + 0.6) * 14, wy = this.y - 6 + Math.sin(f + 0.6) * 8;
        ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + Math.cos(f) * 12, wy + Math.sin(f) * 12 - 4); ctx.stroke();
        circle(ctx, wx + Math.cos(f) * 13, wy + Math.sin(f) * 13 - 5, 2.5 + Math.sin(time * 8) * 0.8, '#ffe066');
        outlinedText(ctx, '★', this.x, this.y - 66, 12, '#d8b4ff');
    }
}

class LizardAlly extends Ally {
    constructor(id, x, y, slot) {
        super(id, x, y, slot);
        this.whipCD = 0.5; this.whipT = 0;
        this.dizzyT = 0; this.tripT = 0; this.fakeDeadT = 0;
        this.tongue = null;
        this.tailGone = 0; this.tailBit = null;
        this.gagCD = rand(12, 20);
        this.bonkCD = 0;
        this.braveT = 0; this.scaredSayT = 2; this.hideRock = null; this.scared = false;
    }

    update(dt, game) {
        const p = game.player;
        this.powerCD -= dt; this.whipCD -= dt; this.gagCD -= dt; this.bonkCD -= dt; this.invuln -= dt;
        if (this.down) {
            if (Input.hit(this.type.powerKey)) FloatText.add(this.x, this.y - 44, `${this.name} is knocked out!`, '#bbbbbb', 14);
            return;
        }
        // too scared to fight? (only in the spooky cave, until the boss is gone)
        const spooky = game.area && game.area.scaresSteve && !game.bossDefeated;
        if (this.braveT > 0) {
            this.braveT -= dt;
            this.scaredSayT -= dt;
            if (this.scaredSayT <= 0) { this.scaredSayT = rand(6, 10); FloatText.add(this.x, this.y - 50, pick(STEVE_BRAVE_SAYS), '#b6ff9e', 13); }
            if (this.braveT <= 0 && spooky) FloatText.add(this.x, this.y - 50, 'Okay, the bravery wore off. AAAAAH!', '#b6ff9e', 15);
        }
        this.scared = spooky && this.braveT <= 0;
        if (this.scared) { this.updateScared(dt, game); return; }
        if (this.tailGone > 0 && this.tailGone - dt <= 0) FloatText.add(this.x, this.y - 50, '*pop* My tail grew back!', '#b6ff9e', 14);
        this.tailGone -= dt;
        if (this.tailBit) {                                   // his tail, running away on its own
            const b = this.tailBit;
            b.t -= dt; b.x += b.vx * dt; b.y += b.vy * dt;
            if (b.t <= 0) { poof(b.x, b.y, 0.3); this.tailBit = null; }
        }
        if (this.whipT > 0) this.whipT -= dt;

        // being silly takes a moment
        if (this.fakeDeadT > 0) {
            this.fakeDeadT -= dt;
            if (this.fakeDeadT <= 0) FloatText.add(this.x, this.y - 50, '...I\'m okay! I\'m good!', '#b6ff9e', 15);
            return;
        }
        if (this.tripT > 0) { this.tripT -= dt; if (this.tripT <= 0) FloatText.add(this.x, this.y - 50, 'I meant to do that.', '#b6ff9e', 14); return; }
        if (this.dizzyT > 0) { this.dizzyT -= dt; this.follow(dt, game, 0.4); return; }
        if (this.tongue) { this.updateTongue(dt, game); return; }

        this.follow(dt, game);

        // TAIL WHIP: any bad guy close by gets a big SWOOSH
        let near = false;
        for (const e of game.enemies) if (isHostile(e) && dist(this, e) - e.r < 50) near = true;
        if (near && this.whipCD <= 0) this.tailWhip(game, 1);

        // a monster bumped into him? Time to be dramatic.
        if (this.bonkCD <= 0) {
            for (const e of game.enemies) {
                if (e.dead || !e.canTouch() || !e.touchDamage || dist(e, this) > e.r + this.r) continue;
                this.bonkCD = 10;
                if (Math.random() < 0.5 || this.tailGone > 0) {
                    this.fakeDeadT = 2.2;
                    FloatText.add(this.x, this.y - 50, 'Tell my mom... I was brave...', '#b6ff9e', 15);
                } else {
                    this.tailGone = 5;
                    this.tailBit = { x: this.x, y: this.y + 4, vx: rand(-160, 160), vy: rand(-160, 160), t: 1.5 };
                    FloatText.add(this.x, this.y - 50, 'MY TAIL! COME BACK!', '#b6ff9e', 16);
                }
                break;
            }
        }

        // random goofball moments (only when nothing scary is around)
        if (this.gagCD <= 0) {
            this.gagCD = rand(14, 24);
            let danger = false;
            for (const e of game.enemies) if (isHostile(e) && dist(e, p) < 320) danger = true;
            if (!danger) {
                if (this.moving && Math.random() < 0.4) {
                    this.tripT = 1.1;
                    Sound.play('bonk');
                    FloatText.add(this.x, this.y - 50, '*TRIP*', '#ffffff', 16);
                } else {
                    FloatText.add(this.x, this.y - 50, Dialog.fill(pick(STEVE_SAYS)), '#b6ff9e', 14);
                }
            }
        }

        if (Input.hit(this.type.powerKey)) {
            if (this.powerCD > 0) FloatText.add(this.x, this.y - 44, `${this.name}'s tongue is tired...`, '#bbbbbb', 14);
            else this.usePower(game);
        }
    }

    // hide next to a rock cousin, or right behind you
    updateScared(dt, game) {
        const p = game.player;
        this.tongue = null;
        let rock = null, best = 300;
        for (const r of game.rockCousins || []) { const d = dist(r, p); if (d < best) { best = d; rock = r; } }
        this.hideRock = rock;
        if (rock) {
            const a = angleTo(rock, p), tx = rock.x + Math.cos(a) * 40, ty = rock.y + Math.sin(a) * 40;
            const d = Math.hypot(tx - this.x, ty - this.y);
            this.moving = d > 8;
            if (this.moving) { const s = Math.min(300, d * 5); moveAndCollide(this, (tx - this.x) / d * s * dt, (ty - this.y) / d * s * dt, game.level); this.walkT += dt; }
            this.facing = angleTo(this, rock);
            if (dist(this, p) > 520) this.teleportTo(p);
        } else this.follow(dt, game, 0.9);
        this.scaredSayT -= dt;
        if (this.scaredSayT <= 0) {
            this.scaredSayT = rand(5, 9);
            const line = pick(STEVE_SCARED_SAYS).replace('{rock}', rock ? rock.name : 'somebody');
            FloatText.add(this.x, this.y - 50, Dialog.fill(line), '#b6ff9e', 13);
        }
        // pay him for BRAVERY
        if (Input.hit(this.type.powerKey)) {
            const cost = SETTINGS.braveryBribe;
            if (game.progress.coins >= cost) {
                game.progress.coins -= cost;
                this.braveT = SETTINGS.braveryTime;
                this.scaredSayT = 3;
                game.bribes = (game.bribes || 0) + 1;
                Sound.play('coin');
                FloatText.add(this.x, this.y - 54, `-${cost} coins. FINE. But I'm complaining the WHOLE time.`, '#b6ff9e', 14);
            } else {
                Sound.play('nope');
                FloatText.add(this.x, this.y - 54, `Bravery costs ${cost} coins. It isn't FREE, you know.`, '#b6ff9e', 14);
            }
        }
    }

    tailWhip(game, power) {
        this.whipT = 0.35; this.whipCD = 1.1;
        Sound.play('swing');
        for (const e of game.enemies) {
            if (!isHostile(e) || dist(this, e) - e.r > 66) continue;
            const a = angleTo(this, e);
            e.takeHit(power, a, 300, game);
            sparkleBurst(e.x, e.y, '#b6ff9e', 6);
            game.player.addSpecial(4);
        }
        if (power > 1) FloatText.add(this.x, this.y - 54, 'TONGUE-TAIL COMBO!', '#b6ff9e', 18);
        // he sometimes spins a little TOO far
        if (Math.random() < 0.15) {
            this.dizzyT = 0.8;
            FloatText.add(this.x, this.y - 50, 'Whoa... spun too far...', '#b6ff9e', 14);
        }
    }

    // TONGUE GRAB: SHLURP! Yank a bad guy over, then WHIP!
    usePower(game) {
        const T = this.type;
        let target = null, best = T.tongueRange;
        for (const e of game.enemies) {
            if (!isHostile(e)) continue;
            const d = dist(this, e) - e.r;
            if (d < best) { best = d; target = e; }
        }
        Sound.play('tongue');
        if (target) {
            this.powerCD = T.powerCooldown;
            this.tongue = { target, len: 0, phase: 'out', t: 0 };
            return;
        }
        // nothing to grab... so he grabs something silly instead
        this.powerCD = 1;
        const coin = game.pickups.find((k) => k.type === 'coin' && dist(k, this) < 300);
        if (coin) {
            coin.x = this.x; coin.y = this.y; coin.t = 0.5;
            FloatText.add(this.x, this.y - 50, 'Ooh! Shiny!', '#b6ff9e', 15);
        } else {
            FloatText.add(this.x, this.y - 50, pick(['*SHLURP* ...oh. Hi, Gerald.', '*grabs a rock* Nope. Rock.', '*SHLURP* ...is this a mushroom?']), '#b6ff9e', 14);
        }
    }

    updateTongue(dt, game) {
        const tg = this.tongue, e = tg.target;
        tg.t += dt;
        if (e.dead || !e.canBeHit() || tg.t > 1.2) { this.tongue = null; return; }
        this.facing = angleTo(this, e);
        const d = dist(this, e);
        if (tg.phase === 'out') {
            tg.len += 1400 * dt;
            if (tg.len >= d - e.r * 0.5) {
                tg.phase = 'pull';
                const heavy = e.isBoss || e.isMiniBoss || e.knockResist === 0;
                if (heavy) {
                    e.takeHit(1, this.facing, 0, game);
                    FloatText.add(this.x, this.y - 50, 'TOO HEAVY! Ow, my tongue!', '#b6ff9e', 15);
                    this.tongue = null;
                }
            }
        } else {
            const a = angleTo(e, this);
            moveAndCollide(e, Math.cos(a) * 700 * dt, Math.sin(a) * 700 * dt, game.level);
            tg.len = dist(this, e);
            if (dist(this, e) < this.r + e.r + 14) { this.tongue = null; this.tailWhip(game, 2); }
        }
    }

    draw(ctx, time) {
        if (this.down) {
            drawLizard(ctx, this.x, this.y, { facing: this.facing, lying: true }, time);
            outlinedText(ctx, 'x_x', this.x, this.y - 30, 14, '#ffffff');
            drawKnockedOut(ctx, this.x, this.y, time);
            return;
        }
        if (this.invuln > 0 && Math.floor(time * 16) % 2 === 0) ctx.globalAlpha = 0.5;
        if (this.scared) {
            // shivering!
            const sx = this.x + Math.sin(time * 60) * 1.5;
            drawLizard(ctx, sx, this.y, { facing: this.facing, moving: this.moving, walkT: this.walkT }, time);
            if (Math.sin(time * 4) > 0) circle(ctx, this.x + 14, this.y - 34, 2.5, '#9be7ff');   // a nervous sweat drop
            outlinedText(ctx, '!!', this.x, this.y - 52, 14, '#9be7ff');
            ctx.globalAlpha = 1;
            return;
        }
        this.drawAlive(ctx, time);
        ctx.globalAlpha = 1;
    }
    drawAlive(ctx, time) {
        if (this.tailBit) {
            const b = this.tailBit;
            ctx.strokeStyle = '#5aa84e'; ctx.lineWidth = 5; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(b.x - 10, b.y); ctx.quadraticCurveTo(b.x, b.y + Math.sin(time * 30) * 8, b.x + 10, b.y); ctx.stroke();
        }
        if (this.tongue) {
            const a = this.facing, l = this.tongue.len;
            ctx.strokeStyle = '#ff6f91'; ctx.lineWidth = 5; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(this.x + Math.cos(a) * 6, this.y - 18); ctx.lineTo(this.x + Math.cos(a) * l, this.y - 18 + Math.sin(a) * l); ctx.stroke();
            circle(ctx, this.x + Math.cos(a) * l, this.y - 18 + Math.sin(a) * l, 6, '#ff8fa3');
        }
        const whip = this.whipT > 0 ? this.facing + (1 - this.whipT / 0.35) * Math.PI * 2 : undefined;
        if (this.whipT > 0) {
            ctx.strokeStyle = 'rgba(182,255,158,0.5)'; ctx.lineWidth = 8;
            ctx.beginPath(); ctx.arc(this.x, this.y, 50, 0, Math.PI * 2); ctx.stroke();
        }
        drawLizard(ctx, this.x, this.y, {
            facing: this.facing, moving: this.moving, walkT: this.walkT, tailA: whip,
            noTail: this.tailGone > 0, lying: this.tripT > 0 || this.fakeDeadT > 0,
        }, time);
        if (this.disguise === 'tiny' && !(this.tripT > 0 || this.fakeDeadT > 0)) drawTinyCoat(ctx, this.x, this.y, time);
        if (this.fakeDeadT > 0) outlinedText(ctx, 'x_x', this.x, this.y - 30, 14, '#ffffff');
        if (this.dizzyT > 0) drawDizzyStars(ctx, this.x, this.y - 46, time, '#b6ff9e');
        outlinedText(ctx, '★', this.x, this.y - 52, 12, '#b6ff9e');
    }
}

// ------------------------------------------------------------
// DOC: a scientist. He studies the earth's core... and fire dogs.
// He doesn't love fighting. He loves CHEMISTRY.
//   All by himself, he lobs little FIZZ FLASKS at bad guys (a small splash).
//   Press B for his BREW: a big STICKY GOO BOMB. Every bad guy in the splash
//   gets stuck for a few seconds. (Bosses only get stuck for a moment.)
//   If a friend is KNOCKED OUT, B gives them a WAKE-UP TONIC instead.
//   Once per place, just like Jupiter's spell. (So with both of them, that's TWO.)
const DOC_SAYS = ['Fascinating.', 'Hypothesis: that monster is grumpy.', '*scribbles in notebook*', 'I\'d like a sample of THAT.', 'Note to self: buy more flasks.', 'Hm.'];
const DOC_ON_JUPITER = [['doc', 'Moonbeam: success. Noted.'], ['doc', 'Flowers that time. Noted.'], ['jupiter', 'Stop WRITING that down.'], ['doc', 'Is the moon involved directly? I have questions.'], ['jupiter', 'You don\'t take notes on MAGIC.']];
class DocFlask {
    constructor(x, y, tx, ty, big, owner) { this.x = x; this.y = y; this.sx = x; this.sy = y; this.tx = tx; this.ty = ty; this.t = 0; this.dur = big ? 0.7 : 0.5; this.big = big; this.owner = owner; this.dead = false; this.team = 'police'; }
    update(dt, game) {
        this.t += dt;
        const k = Math.min(1, this.t / this.dur);
        this.x = this.sx + (this.tx - this.sx) * k; this.y = this.sy + (this.ty - this.sy) * k - Math.sin(k * Math.PI) * (this.big ? 120 : 70);
        if (k < 1) return;
        this.dead = true;
        const T = ALLY_TYPES.doc, r = this.big ? T.gooRadius : 50;
        Sound.play(this.big ? 'steam' : 'squeak');
        for (let i = 0; i < (this.big ? 26 : 10); i++) Particles.add({ x: this.tx + rand(-r * 0.6, r * 0.6), y: this.ty + rand(-r * 0.4, r * 0.4), vy: rand(-80, -20), life: 0.7, size: this.big ? 6 : 4, color: pick(this.big ? ['#b6ff9e', '#7fffb0', '#e8ffd8'] : ['#7fd3ff', '#ffffff', '#b6ff9e']), drag: 2 });
        for (const e of game.enemies) {
            if (!isHostile(e) || dist(e, { x: this.tx, y: this.ty }) > r + e.r) continue;
            e.takeHit(this.big ? 1 : T.shotDamage, angleTo({ x: this.tx, y: this.ty }, e), this.big ? 60 : 80, game);
            if (this.big) { e.stunT = (e.isBoss || e.isMiniBoss) ? 1 : 3; sparkleBurst(e.x, e.y - 20, '#b6ff9e', 6); }
        }
        if (this.big) {
            this.owner.goo = { x: this.tx, y: this.ty, t: 3, r };
            for (const e of game.enemies) if (e.onGoo && !e.dead && dist(e, { x: this.tx, y: this.ty }) < r + e.r) e.onGoo(game);
        }
    }
    draw(ctx) {
        ellipse(ctx, this.x, this.y, this.big ? 8 : 5, this.big ? 10 : 7, this.big ? '#7fffb0' : '#7fd3ff');
        ctx.fillStyle = '#c9c9d9'; ctx.fillRect(this.x - 2, this.y - (this.big ? 14 : 10), 4, 5);
    }
}
class DocAlly extends Ally {
    constructor(id, x, y, slot) { super(id, x, y, slot); this.sayT = rand(18, 28); this.goo = null; this.jupNoteCD = 0; }
    update(dt, game) {
        this.sayT -= dt; this.jupNoteCD -= dt;
        if (this.goo) { this.goo.t -= dt; if (this.goo.t <= 0) this.goo = null; }
        if (this.sayT <= 0 && !this.down) { this.sayT = rand(25, 40); FloatText.add(this.x, this.y - 50, pick(DOC_SAYS), '#cfe8ff', 13); }
        // Jupiter just cast a spell? Doc takes NOTES. (She hates that.)
        const jup = game.allies.find((a) => a.id === 'jupiter');
        if (jup && jup.beamFx > 0.5 && this.jupNoteCD <= 0 && Math.random() < 0.5) {
            this.jupNoteCD = 20;
            const [who, line] = pick(DOC_ON_JUPITER), sp = who === 'doc' ? this : jup;
            FloatText.add(sp.x, sp.y - 64, line, who === 'doc' ? '#cfe8ff' : '#d8b4ff', 13);
        }
        super.update(dt, game);
    }
    attack(dt, game) {
        const T = this.type;
        this.shootCD -= dt; this.aimT -= dt;
        let target = null, best = T.range;
        for (const e of game.enemies) { if (!isHostile(e)) continue; const dd = dist(this, e) - e.r; if (dd < best) { best = dd; target = e; } }
        if (!target) return;
        this.aimA = angleTo(this, target); this.facing = this.aimA; this.aimT = 0.3;
        if (this.shootCD > 0) return;
        game.shots.push(new DocFlask(this.x, this.y - 14, target.x + rand(-10, 10), target.y + rand(-10, 10), false, this));
        this.shootCD = T.shootEvery;
        Sound.play('swing');
    }
    usePower(game) {
        const T = this.type, p = game.player;
        const knocked = [game.dog, ...game.allies].find((f) => f && f !== this && f.down && !f.away);
        if (knocked) {
            if (game.docRevived) { FloatText.add(this.x, this.y - 46, 'Out of wake-up tonic! (One per place.)', '#cfe8ff', 14); return; }
            game.docRevived = true; this.powerCD = T.powerCooldown;
            reviveFriend(knocked); Sound.play('freed');
            FloatText.add(knocked.x, knocked.y - 50, 'WAKE-UP TONIC!', '#b6ff9e', 20);
            for (let i = 0; i < 20; i++) Particles.add({ x: knocked.x, y: knocked.y - 10, vx: rand(-140, 140), vy: rand(-180, 10), life: 0.9, size: 4, color: pick(['#b6ff9e', '#ffffff', '#7fd3ff']), drag: 2, glow: true });
            return;
        }
        let target = game.enemies.find((e) => e.onGoo && e.state === 'winded') || null, best = 520;
        if (!target) for (const e of game.enemies) { if (!isHostile(e)) continue; const d = dist(this, e); if (d < best) { best = d; target = e; } }
        const tx = target ? target.x : p.x + Math.cos(p.facing) * 200, ty = target ? target.y : p.y + Math.sin(p.facing) * 200;
        this.powerCD = T.powerCooldown;
        game.shots.push(new DocFlask(this.x, this.y - 14, tx, ty, true, this));
        FloatText.add(this.x, this.y - 50, 'STICKY GOO BOMB!', '#b6ff9e', 20);
    }
    drawAlive(ctx, time) {
        if (this.goo) { ctx.save(); ctx.globalAlpha = Math.min(0.5, this.goo.t / 3); ellipse(ctx, this.goo.x, this.goo.y + 8, this.goo.r, this.goo.r * 0.45, '#7fffb0'); ctx.restore(); }
        drawPerson(ctx, this.x, this.y, this.look, { facing: this.facing, moving: this.moving, walkT: this.walkT });
        if (!this.disguise) { ctx.fillStyle = '#f2efe6'; ctx.fillRect(this.x - 10, this.y + 2, 20, 6); }     // the bottom of his long lab coat
        ellipse(ctx, this.x + 9, this.y + 2, 3, 4, '#7fffb0');                                                   // a flask on his belt
        outlinedText(ctx, '★', this.x, this.y - 44, 12, '#cfe8ff');
    }
}

// ------------------------------------------------------------
// PRESIDENT GRANDLY: he hunted you for most of the game. Now he's on your team.
//   All by himself, he flicks his GRAPPLING HOOK at bad guys (bonk!).
//   Press Y for his GYMNAST SLAM: he swings up on his hook... and lands
//   right on top of the toughest bad guy around. Everybody nearby gets dizzy.
//   (He was a gymnast before he was a president. He mentions it a LOT.)
const PRESIDENT_SAYS = ['Did I mention I was a gymnast?', 'My fellow citizens... HI-YAH!', 'This is the most fun I\'ve had in office.', 'Vale would hate this. I love it.', '*lands perfectly* Ten out of ten.'];
class PresidentAlly extends Ally {
    constructor(id, x, y, slot) { super(id, x, y, slot); this.sayT = rand(18, 30); this.slam = null; }
    update(dt, game) {
        this.sayT -= dt;
        if (this.sayT <= 0 && !this.down) { this.sayT = rand(25, 40); FloatText.add(this.x, this.y - 50, pick(PRESIDENT_SAYS), '#ffe066', 13); }
        if (this.slam) {
            // flying through the air on the hook!
            const S = this.slam; S.t += dt; const q = Math.min(1, S.t / 0.55);
            this.x = S.fx + (S.tx - S.fx) * q; this.y = S.fy + (S.ty - S.fy) * q; this.lift = Math.sin(q * Math.PI) * 110;
            if (q >= 1) {
                this.slam = null; this.lift = 0; Sound.play('thud'); game.shake = Math.max(game.shake, 9);
                poof(this.x, this.y, 1, ['#ffe066', '#ffffff']);
                FloatText.add(this.x, this.y - 60, 'GYMNAST SLAM!', '#ffe066', 20);
                for (const e of game.enemies) {
                    if (!isHostile(e) || dist(e, this) > 110 + e.r) continue;
                    e.takeHit(e === S.target ? this.type.slamDamage : 2, angleTo(this, e), 260, game);
                    if (!e.dead) e.stunT = e.isBoss ? 0.8 : 1.8;
                }
                moveAndCollide(this, 0, 0, game.level);
            }
            this.powerCD -= dt; this.invuln = 0.3;
            return;
        }
        super.update(dt, game);
    }
    attack(dt, game) {
        const T = this.type;
        this.shootCD -= dt; this.aimT -= dt;
        let target = null, best = T.range;
        for (const e of game.enemies) { if (!isHostile(e)) continue; const dd = dist(this, e) - e.r; if (dd < best) { best = dd; target = e; } }
        if (!target) return;
        this.aimA = angleTo(this, target); this.facing = this.aimA; this.aimT = 0.3;
        if (this.shootCD > 0) return;
        game.shots.push(new Shot(this.x, this.y - 10, this.aimA, { speed: 560, team: 'police', damage: T.shotDamage, color: '#c9c9d4', r: 5 }));
        this.hookFx = 0.25; this.shootCD = T.shootEvery; Sound.play('rang');
    }
    usePower(game) {
        let target = null, bestHp = -1;
        for (const e of game.enemies) { if (!isHostile(e) || dist(e, this) > 520) continue; if (e.hp > bestHp) { bestHp = e.hp; target = e; } }
        if (!target) { FloatText.add(this.x, this.y - 46, 'Nobody to slam! (Get closer to a bad guy)', '#bbbbbb', 13); return; }
        this.powerCD = this.type.powerCooldown;
        this.slam = { t: 0, fx: this.x, fy: this.y, tx: target.x - 30, ty: target.y + 10, target };
        Sound.play('whoosh'); FloatText.add(this.x, this.y - 50, 'HUP!', '#ffe066', 16);
    }
    draw(ctx, time) {
        if (this.lift) { ctx.save(); ctx.translate(0, -this.lift); }
        super.draw(ctx, time);
        if (this.lift) ctx.restore();
    }
    drawAlive(ctx, time) {
        drawPerson(ctx, this.x, this.y, this.look, { facing: this.facing, moving: this.moving, walkT: this.walkT });
        rrect(ctx, this.x + 8, this.y - 8, 8, 6, 2, '#2b2b33');          // the grappling hook on his wrist
        if ((this.hookFx = (this.hookFx || 0) - 1 / 60) > 0) { ctx.strokeStyle = '#2b2b33'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(this.x, this.y - 10); ctx.lineTo(this.x + Math.cos(this.aimA) * 120, this.y - 10 + Math.sin(this.aimA) * 120); ctx.stroke(); }
        outlinedText(ctx, '★', this.x, this.y - 44, 12, '#ffe066');
    }
}
