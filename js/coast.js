// ============================================================
//  COAST.JS - THE COAST ROAD (Harbor Town -> the Resort)
//
//  With the Rumor Mill gone, Warden Knuckles is hunting HARDER.
//  He sent his three toughest guards to block the coast road.
//  You have to get past all three to reach the Resort.
//
//    WHISTLER    - the smallest guard with the BIGGEST whistle.
//                  TWEET = more guards show up. LONG BLAST = a ring
//                  of sound (get OUT of it!). Hit him enough and the
//                  whistle breaks... then he panics.
//    NETTIE KNOTS - throws NETS. Get netted and you're stuck for a
//                  second (mash SPACE!). Steve's tongue can snatch nets
//                  right out of the air. Watch for nets on the ground!
//    BIG LOU     - a shield as big as a door. Hitting the shield does
//                  nothing. Get him to CHARGE into a wall... BONK...
//                  then the shield drops. NOW hit him!
//
//  They're prison guards, not monsters: they get DIZZY, not poof.
//
//    #  cliffs   .  sand   ,  the old coast road   w  the sea
//    A  palm tree   o  rock   T  the old toll booth   N  nets drying
//    z  a gate that closes behind you   Z  a barricade (opens when the guard is beaten)
//    Q  back to Harbor Town   J  the tunnel to THE RESORT   f  burning rubble
//    x  Whistler   y  Nettie Knots   u  Big Lou   g  a guard   k  scorch crow
//    1 Shelly   2 Wave Dave   3 the Tanaka family (going to the Resort!)
// ============================================================

const COAST_1 = [
    '############################################################################################################',
    '############################################################################################################',
    '############################################################################################################',
    '############################################################################################################',
    '############################################################################################################',
    '############################################################################################################',
    '#.###..##.W..#..#.#.#.#..#....##......TTT#.#W...##......###......#..##....#......##.#..#.....#...#..#..#...#',
    '#...............f.....k.......#.......TTT.......#.$...o.#.......N..N..N..N#.......#.................#......#',
    '#...o.......1o........o.......#.................#...3...#.......N..N..N..N#..o..k.#.....o....o..A...#......#',
    '#.............................#.................#.......#.................#.......#.................#...####',
    '#Q,,,,,,,,,,,,,,,,,,,,,,,,,,,,z,,,,,,,,,,,,,,,,,Z,,,,,,,z,,,,,,,,,,,,,,,,,Z,,,,,,,z,,,,,,,,,,,,,,,,,Z,,,,,J#',
    '#Q,P,,,,,,,,,,,,,,,,,,,,,,,,,,z,,,,,,,,x,,,,,,,,Z,,,,,,,z,,,,,,,,,,y,,,,,,Z,,,,,,,z,,,,,,,,,,,,u,,,,Z,,,,,J#',
    '#Q,,,,,,,,,,,,,,,,,,,,,,,,,,,,z,,,,,,,,,,,,,,,,,Z,,,,,,,z,,,,,,,,,,,,,,,,,Z,,,,,,,z,,,,,,,,,,,,,,,,,Z,,,,,J#',
    '#.............................#...............f.#......h#.................#.......#h................#...####',
    '#.............g..A....A.2.A...#...........A.A...#.......#........A...A....#..A..f.#.....A...........#......#',
    '#......A$......o..............#.....A..o........#.....g.#....A............#...$...#.......A.........#.o....#',
    '#.............................#.................#.......#.................#.......#.................#......#',
    '#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#',
    '#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#',
    '#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#',
    '#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#',
    '#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#',
    '#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#',
    '############################################################################################################'
];
const COAST_PEOPLE = { 1: 'shelly', 2: 'wavedave', 3: 'tourist' };
const GOON_NAMES = ['WHISTLER', 'NETTIE KNOTS', 'BIG LOU'];

// a guard mini-boss: gets DIZZY instead of going poof
class GoonBoss extends Monster {
    constructor(x, y) { super(x, y); this.isBoss = true; this.isMiniBoss = true; this.countsForGate = false; this.coinDrop = [8, 12]; this.beaten = false; this.awake = false; this.facing = Math.PI; this.walkT = 0; }
    canBeHit() { return !this.dead && !this.beaten && this.awake; }
    canTouch() { return !this.dead && !this.beaten && this.awake; }
    die(game) {
        this.beaten = true; this.hp = 0; this.vx = this.vy = 0;
        Sound.play('bonk'); game.shake = 8;
        FloatText.add(this.x, this.y - 60, 'DIZZY!', '#ffe066', 22);
        game.dropLoot(this);
    }
    drawDizzy(ctx, time) { if (this.beaten) drawDizzyStars(ctx, this.x, this.y - 50, time); }
}

// WHISTLER
class Whistler extends GoonBoss {
    constructor(x, y) { super(x, y); this.r = 12; this.hp = this.maxHp = SETTINGS.whistlerHealth; this.state = 'move'; this.timer = 0; this.callCD = 3; this.blastCD = 7; this.broken = false; }
    update(dt, game) {
        this.t += dt; this.flash -= dt;
        if (!this.awake || this.beaten) { this.physics(dt, game); return; }
        const p = game.player, d = dist(this, p), a = angleTo(this, p);
        this.facing = a; this.walkT += dt;
        if (!this.broken && this.hp <= this.maxHp / 2) {
            this.broken = true; this.state = 'move';
            FloatText.add(this.x, this.y - 60, 'PFFFFT... my WHISTLE!', '#ffd0a8', 18); Sound.play('squeak');
        }
        if (this.broken) {        // PANIC! runs around in circles
            const q = this.t * 2.2;
            this.vx = Math.cos(q) * 110 - Math.cos(a) * 40; this.vy = Math.sin(q) * 110 - Math.sin(a) * 40;     // (slow enough to catch!)
            if (Math.random() < dt * 0.6) FloatText.add(this.x, this.y - 50, pick(['AAAAH!', 'Not the face!', 'I want my MOM!', 'Where\'s the Warden?!']), '#ffd0a8', 13);
        } else if (this.state === 'blast') {
            this.vx = this.vy = 0;
            this.timer -= dt;
            if (this.timer <= 0) {
                this.state = 'move'; this.blastCD = rand(7, 9);
                Sound.play('whistle'); Sound.play('whistle'); game.shake = 8;
                for (let i = 0; i < 30; i++) { const q = (i / 30) * Math.PI * 2; Particles.add({ x: this.x, y: this.y, vx: Math.cos(q) * 420, vy: Math.sin(q) * 420, life: 0.5, size: 4, color: '#ffffff', drag: 2 }); }
                if (d < 220) { p.hurt(1, this.x, this.y, game); p.slowT = 2; FloatText.add(p.x, p.y - 60, 'EARS RINGING!', '#ffffff', 16); }
            }
        } else {
            // stays away from you, blowing his whistle
            const s = d < 200 ? -95 : d > 320 ? 90 : 0;
            this.vx = Math.cos(a) * s + Math.cos(a + Math.PI / 2) * Math.sin(this.t) * 80;
            this.vy = Math.sin(a) * s + Math.sin(a + Math.PI / 2) * Math.sin(this.t) * 80;
            this.callCD -= dt; this.blastCD -= dt;
            if (this.blastCD <= 0) { this.state = 'blast'; this.timer = 1.3; Sound.play('charge'); }
            else if (this.callCD <= 0) {
                this.callCD = rand(3.5, 5);
                const help = game.enemies.filter((e) => e.isGoon && !e.dizzy && !e.dead).length;
                if (help < 4) {
                    Sound.play('whistle'); FloatText.add(this.x, this.y - 60, 'TWEEEET! BACKUP!', '#ffffff', 18);
                    const A = game.goonArena;
                    for (let i = 0; i < 2; i++) { const e = new JailGuard(rand(A.x1 + 60, A.x2 - 60), A.y1 + 40); e.isGoon = true; e.aggro = true; e.countsForGate = false; game.enemies.push(e); poof(e.x, e.y, 0.6); }
                }
            }
        }
        this.physics(dt, game);
    }
    drawGround(ctx, time) {
        if (this.state !== 'blast' || this.beaten) return;
        const k = 1 - this.timer / 1.3;
        ctx.strokeStyle = `rgba(255,60,40,${0.4 + Math.sin(time * 25) * 0.3})`; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(this.x, this.y, 220, 0, 7); ctx.stroke();
        ctx.fillStyle = `rgba(255,255,255,${0.08 + k * 0.15})`; ctx.beginPath(); ctx.arc(this.x, this.y, 220 * k, 0, 7); ctx.fill();
    }
    draw(ctx, time) {
        ctx.save(); ctx.translate(this.x, this.y); ctx.scale(0.75, 0.75);         // he's TINY
        drawPerson(ctx, 0, 0, { ...WARDEN_LOOK, skin: '#ffdbb5', hair: '#e8c15a', hairStyle: 'spiky', mustache: null }, { facing: this.beaten ? Math.PI / 2 : this.facing, moving: !this.beaten, walkT: this.walkT * 1.6, lift: this.beaten ? 5 : 0 });
        ctx.restore();
        // the GIANT whistle
        if (!this.broken) { rrect(ctx, this.x + 4, this.y - 26, 26, 12, 5, '#c9a24a'); circle(ctx, this.x + 26, this.y - 20, 7, '#c9a24a'); ctx.strokeStyle = '#8a6a2a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(this.x, this.y - 22); ctx.lineTo(this.x - 6, this.y - 6); ctx.stroke(); }
        else { rrect(ctx, this.x + 6, this.y - 22, 10, 6, 2, '#8a7a4a'); }
        if (this.state === 'blast') outlinedText(ctx, '!', this.x, this.y - 54, 24, '#ff5e3a');
        this.drawFlash(ctx, 12, 18); this.drawDizzy(ctx, time);
    }
}

// a NET, flying through the air
class NetShot {
    constructor(x, y, a, game) { this.x = x; this.y = y; this.vx = Math.cos(a) * 300; this.vy = Math.sin(a) * 300; this.life = 1.6; this.r = 18; this.dead = false; this.t = 0; this.team = 'bad'; }
    update(dt, game) {
        this.t += dt; this.life -= dt;
        this.x += this.vx * dt; this.y += this.vy * dt;
        if (this.life <= 0 || game.level.isSolid(Math.floor(this.x / TILE), Math.floor(this.y / TILE))) { this.land(game); return; }
        // Steve's tongue can snatch it right out of the air!
        const st = game.allies.find((a) => a.id === 'lizard' && !a.down && !a.netted);
        if (st && dist(st, this) < 150 && !this.tried) { this.tried = true; if (Math.random() < 0.45) { this.dead = true; Sound.play('tongue'); FloatText.add(st.x, st.y - 50, 'YOINK! *chews net*', '#b6ff9e', 15); return; } }
        const p = game.player;
        if (p.hp > 0 && dist(this, p) < this.r + p.r) { this.dead = true; netHero(game); return; }
        for (const a of game.allies) if (!a.down && !a.netted && dist(this, a) < this.r + a.r) { this.dead = true; a.netted = 4; Sound.play('yoink'); FloatText.add(a.x, a.y - 50, `${a.name} is NETTED!`, '#ffd0a8', 15); return; }
    }
    land(game) {
        this.dead = true;
        if (game.netTraps.length < 5) game.netTraps.push({ x: this.x, y: this.y });      // it stays on the ground: a TRAP
    }
    draw(ctx, time) {
        ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.t * 8);
        ctx.strokeStyle = '#d8cfa8'; ctx.lineWidth = 2;
        for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 8, -18); ctx.lineTo(i * 8, 18); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-18, i * 8); ctx.lineTo(18, i * 8); ctx.stroke(); }
        ctx.restore();
    }
}
function netHero(game) {
    const p = game.player;
    if (p.netT > 0 || p.invuln > 0) return;
    p.netT = 1.6; Sound.play('yoink');
    FloatText.add(p.x, p.y - 60, 'NETTED! Mash SPACE!', '#ffd0a8', 17);
}

// NETTIE KNOTS
class Nettie extends GoonBoss {
    constructor(x, y) { super(x, y); this.r = 15; this.hp = this.maxHp = SETTINGS.nettieHealth; this.throwCD = 1.5; this.trapCD = 5; }
    update(dt, game) {
        this.t += dt; this.flash -= dt;
        if (!this.awake || this.beaten) { this.physics(dt, game); return; }
        const p = game.player, d = dist(this, p), a = angleTo(this, p);
        this.facing = a; this.walkT += dt;
        const s = d < 170 ? -120 : d > 300 ? 100 : 0;
        this.vx = Math.cos(a) * s + Math.cos(a + Math.PI / 2) * Math.cos(this.t * 0.8) * 90;
        this.vy = Math.sin(a) * s + Math.sin(a + Math.PI / 2) * Math.cos(this.t * 0.8) * 90;
        this.throwCD -= dt;
        if (this.throwCD <= 0) {
            this.throwCD = this.hp < this.maxHp / 2 ? 1.7 : 2.4;
            const targets = [p, ...game.allies.filter((x) => !x.down && !x.netted)];
            const tg = Math.random() < 0.6 ? p : pick(targets);
            game.shots.push(new NetShot(this.x, this.y - 10, angleTo(this, tg) + rand(-0.1, 0.1), game));
            if (this.hp < this.maxHp / 2) game.shots.push(new NetShot(this.x, this.y - 10, angleTo(this, tg) + (Math.random() < 0.5 ? -0.45 : 0.45), game));     // DOUBLE NET!
            Sound.play('swing');
            if (Math.random() < 0.3) FloatText.add(this.x, this.y - 54, pick(['Hold STILL!', 'Gotcha! ...Almost.', 'I never miss! (I miss a lot.)', 'Knots and knots and KNOTS!']), '#ffd0a8', 13);
        }
        this.physics(dt, game);
    }
    die(game) { super.die(game); FloatText.add(this.x, this.y - 80, '...I\'m tangled in my own net.', '#ffd0a8', 15); }
    draw(ctx, time) {
        drawPerson(ctx, this.x, this.y, { ...WARDEN_LOOK, skin: '#b5774a', hair: '#c0392b', hairStyle: 'ponytail', mustache: null }, { facing: this.beaten ? Math.PI / 2 : this.facing, moving: !this.beaten, walkT: this.walkT, lift: this.beaten ? 5 : 0 });
        // a big coil of nets on her shoulder
        ctx.strokeStyle = '#d8cfa8'; ctx.lineWidth = 2;
        for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(this.x - 14, this.y - 20, 6 + i * 2, 0, 7); ctx.stroke(); }
        if (this.beaten) { ctx.strokeStyle = '#d8cfa8'; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(this.x + i * 7, this.y - 40); ctx.lineTo(this.x + i * 7, this.y + 10); ctx.stroke(); } }
        this.drawFlash(ctx, 15, 22); this.drawDizzy(ctx, time);
    }
}

// BIG LOU
class BigLou extends GoonBoss {
    constructor(x, y) { super(x, y); this.r = 24; this.hp = this.maxHp = SETTINGS.bigLouHealth; this.state = 'walk'; this.timer = 0; this.chargeCD = 2; this.knockResist = 0.1; }
    canTouch() { return !this.dead && !this.beaten && this.awake && this.state !== 'dazed'; }
    takeHit(dmg, angle, knock, game) {
        if (!this.canBeHit()) return;
        // the shield blocks hits from the FRONT (unless he's dazed)
        const fromFront = Math.abs(angleDiff(this.facing, angle + Math.PI)) < 1.2;
        if (this.state !== 'dazed' && fromFront) {
            Sound.play('clang'); FloatText.add(this.x, this.y - 50, 'CLANG!', '#cfe8ff', 18);
            sparkleBurst(this.x + Math.cos(this.facing) * 24, this.y + Math.sin(this.facing) * 24, '#ffffff', 6);
            if (!game.louTip) { game.louTip = true; FloatText.add(game.player.x, game.player.y - 70, 'The shield blocks it! Make him CHARGE into a wall!', '#ffe066', 15); }
            return;
        }
        super.takeHit(this.state === 'dazed' ? dmg * 1.5 : dmg, angle, knock, game);
    }
    update(dt, game) {
        this.t += dt; this.flash -= dt;
        if (!this.awake || this.beaten) { this.physics(dt, game); return; }
        const p = game.player, a = angleTo(this, p);
        this.timer -= dt; this.chargeCD -= dt;
        if (this.state === 'walk') {
            this.facing = a; this.walkT += dt;
            this.vx = Math.cos(a) * 70; this.vy = Math.sin(a) * 70;
            // get too close and he SLAMS his shield on the ground
            this.slamCD = (this.slamCD || 0) - dt;
            if (dist(this, p) < 95 && this.slamCD <= 0) { this.state = 'slam'; this.timer = 0.7; this.slamCD = 3.5; Sound.play('grumble'); }
            if (this.chargeCD <= 0) { this.state = 'windup'; this.timer = 1.0; this.chargeA = a; Sound.play('grumble'); FloatText.add(this.x, this.y - 60, pick(['LOU SMASH!', 'Here comes LOU!', 'Hold still!']), '#ffb347', 16); }
        } else if (this.state === 'windup') {
            this.vx = this.vy = 0; this.chargeA = angleTo(this, p); this.facing = this.chargeA;
            if (this.timer <= 0) { this.state = 'charge'; this.timer = 1.4; }
        } else if (this.state === 'charge') {
            this.vx = Math.cos(this.chargeA) * 400; this.vy = Math.sin(this.chargeA) * 400; this.walkT += dt * 2;
            if (Math.random() < 0.5) dust(this.x, this.y + 14, 1);
            if (this.timer <= 0) {
                // when he's down to half, he charges AGAIN right away
                if (this.hp < this.maxHp / 2 && !this.again) { this.again = true; this.state = 'windup'; this.timer = 0.6; FloatText.add(this.x, this.y - 60, 'AGAIN!', '#ffb347', 18); }
                else { this.again = false; this.state = 'walk'; this.chargeCD = rand(1.6, 2.3); }
            }
        } else if (this.state === 'slam') {
            this.vx = this.vy = 0;
            if (this.timer <= 0) {
                this.state = 'walk'; game.shake = 10; Sound.play('crash'); dust(this.x, this.y, 14);
                FloatText.add(this.x, this.y - 60, 'SHIELD SLAM!', '#ffb347', 18);
                if (dist(this, p) < 130) p.hurt(1, this.x, this.y, game);
                for (const f of partyFriends(game)) if (dist(this, f) < 130) hurtFriend(f, 1, this.x, this.y, game);
            }
        } else if (this.state === 'dazed') {
            this.vx = this.vy = 0;
            if (this.timer <= 0) { this.state = 'walk'; this.chargeCD = 1.5; FloatText.add(this.x, this.y - 60, '*picks up shield*', '#cfe8ff', 14); }
        }
        const hit = this.physics(dt, game);
        if (this.state === 'charge' && hit) {
            this.state = 'dazed'; this.timer = 2.2;
            game.shake = 12; Sound.play('crash'); dust(this.x, this.y, 12);
            FloatText.add(this.x, this.y - 60, 'BONK! (shield dropped!)', '#ffe066', 18);
        }
    }
    die(game) { super.die(game); FloatText.add(this.x, this.y - 80, '*the shield falls on him* ...ow.', '#cfe8ff', 15); }
    drawGround(ctx, time) {
        if (this.state === 'slam') {
            ctx.strokeStyle = `rgba(255,60,40,${0.4 + Math.sin(time * 25) * 0.3})`; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(this.x, this.y, 130, 0, 7); ctx.stroke();
            ctx.fillStyle = `rgba(255,120,60,${0.1 + (1 - this.timer / 0.7) * 0.2})`; ctx.beginPath(); ctx.arc(this.x, this.y, 130 * (1 - this.timer / 0.7), 0, 7); ctx.fill();
            return;
        }
        if (this.state !== 'windup') return;
        ctx.strokeStyle = `rgba(255,60,40,${0.35 + Math.sin(time * 20) * 0.2})`; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(this.x + Math.cos(this.chargeA) * 520, this.y + Math.sin(this.chargeA) * 520); ctx.stroke();
    }
    draw(ctx, time) {
        const f = this.facing, shake = this.state === 'windup' ? Math.sin(time * 50) * 2 : 0;
        ctx.save(); ctx.translate(this.x + shake, this.y); ctx.scale(1.35, 1.35);              // he's BIG
        drawPerson(ctx, 0, 0, { ...WARDEN_LOOK, skin: '#8d5524', hair: '#1b1b1b', hairStyle: 'bald', mustache: '#1b1b1b' }, { facing: this.beaten ? Math.PI / 2 : f, moving: this.state === 'walk' || this.state === 'charge', walkT: this.walkT, lift: this.beaten ? 4 : 0, noShadow: true });
        ctx.restore();
        // the DOOR-SIZED shield
        const dropped = this.state === 'dazed' || this.beaten;
        if (dropped) { rrect(ctx, this.x + 18, this.y + 4, 40, 22, 4, '#5a6a7a'); }
        else {
            ctx.save(); ctx.translate(this.x + Math.cos(f) * 26, this.y - 8 + Math.sin(f) * 16); ctx.rotate(f);
            rrect(ctx, -6, -32, 12, 64, 3, '#5a6a7a'); ctx.fillStyle = '#c9a24a'; ctx.fillRect(-6, -2, 12, 4);
            ctx.restore();
        }
        if (this.state === 'windup') outlinedText(ctx, '!', this.x, this.y - 70, 28, '#ff5e3a');
        if (this.state === 'dazed') drawDizzyStars(ctx, this.x, this.y - 64, time);
        this.drawFlash(ctx, 22, 30); this.drawDizzy(ctx, time);
    }
}

// ============================================================
const COAST_THEME = {
    tileChars: '#.,wAoTNzZQJWRf',
    solid: '#wAoTNZWR',
    floor: '.',
    groundChars: '.,',
    prepare(L) { L.region = L.tiles.map((r) => r.map(() => 0)); },
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#' || t === 'W' || t === 'R') {
            ctx.fillStyle = '#6a4a3a'; ctx.fillRect(px, py, TILE, TILE);
            if (!'#WR'.includes(L.tile(tx, ty + 1))) { ctx.fillStyle = '#a0704a'; ctx.fillRect(px, py + 20, TILE, 28); ctx.fillStyle = '#8a5a3a'; ctx.fillRect(px + (v % 3) * 12, py + 30, 14, 3); }
            if (t !== '#') WIDE_THEME.drawPoster(ctx, px, py, t === 'R', v);
            return;
        }
        if (t === 'w') { HARBOR_THEME.drawSea(ctx, L, tx, ty, px, py, time, v); return; }
        if (t === ',' || t === 'z' || t === 'Z' || t === 'Q' || t === 'J') { ctx.fillStyle = ['#7a6a5a', '#766656', '#7e6e5e'][v % 3]; ctx.fillRect(px, py, TILE, TILE); ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(px, py + 22, TILE, 2); }
        else { ctx.fillStyle = ['#e8d4a0', '#e4cf98', '#ecd8a6'][v % 3]; ctx.fillRect(px, py, TILE, TILE); if (v % 6 === 0) circle(ctx, px + (v % 30) + 8, py + ((v >> 3) % 30) + 8, 2, '#c9b47a'); }
        if (L.tile(tx, ty - 1) === '#') { ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(px, py, TILE, 10); }
        if (L.tile(tx, ty + 1) === 'w') { ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(px, py + TILE - 4 + Math.sin(time * 2 + tx) * 2, TILE, 3); }
        if (t === 'A') this.drawPalm(ctx, px, py, time, v);
        if (t === 'o') { ellipse(ctx, px + 24, py + 30, 20, 14, '#8a7a6a'); ellipse(ctx, px + 20, py + 24, 10, 5, '#a89a8a'); }
        if (t === 'T' && L.tile(tx - 1, ty) !== 'T' && L.tile(tx, ty - 1) !== 'T') {
            rrect(ctx, px + 4, py - 10, 136, 90, 6, '#c0392b'); rrect(ctx, px + 16, py + 6, 50, 30, 3, '#3a4a5a');
            ctx.fillStyle = '#f2efe6'; ctx.fillRect(px + 4, py - 10, 136, 12); outlinedText(ctx, 'OLD TOLL BOOTH', px + 72, py - 4, 11, '#c0392b');
        }
        if (t === 'N') { ctx.fillStyle = '#5a3a22'; ctx.fillRect(px + 4, py - 20, 4, 60); ctx.fillRect(px + 40, py - 20, 4, 60); ctx.strokeStyle = '#d8cfa8'; ctx.lineWidth = 1.5; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(px + 8, py - 14 + i * 12); ctx.lineTo(px + 40, py - 14 + i * 12); ctx.stroke(); ctx.beginPath(); ctx.moveTo(px + 10 + i * 7, py - 16); ctx.lineTo(px + 10 + i * 7, py + 38); ctx.stroke(); } }
        if (t === 'Z') {      // a prison barricade
            ctx.fillStyle = '#5a3a22'; ctx.fillRect(px + 4, py + 4, 6, 40); ctx.fillRect(px + 38, py + 4, 6, 40);
            for (let i = 0; i < 2; i++) { for (let j = 0; j < 6; j++) { ctx.fillStyle = j % 2 ? '#f2efe6' : '#c0392b'; ctx.fillRect(px + j * 8, py + 10 + i * 18, 8, 10); } }
            if (L.tile(tx, ty - 1) !== 'Z') { rrect(ctx, px - 40, py - 26, 128, 20, 4, '#2b1d12'); outlinedText(ctx, 'STOP! - THE WARDEN', px + 24, py - 16, 10, '#ffe066'); }
        }
        if (t === 'f') CITY_THEME.drawRubble(ctx, px, py, time, v);
        if (t === 'Q' && L.tile(tx, ty - 1) !== 'Q') outlinedText(ctx, '<- HARBOR TOWN', px + 50, py + 14, 12, '#ffe066', 'left');
        if (t === 'J' && L.tile(tx, ty - 1) !== 'J') { ctx.fillStyle = '#1a1210'; ctx.fillRect(px, py - 4, TILE, TILE * 3 + 8); outlinedText(ctx, 'THE RESORT ->', px - 6, py - 14, 12, '#ffe066', 'right'); }
    },
    drawPalm(ctx, px, py, time, v) {
        ellipse(ctx, px + 24, py + 42, 14, 4, 'rgba(0,0,0,0.25)');
        ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(px + 24, py + 42); ctx.quadraticCurveTo(px + 30, py + 10, px + 22, py - 14); ctx.stroke();
        ctx.strokeStyle = v % 3 === 0 ? '#5a4a2a' : '#3a8a4a'; ctx.lineWidth = 5;
        for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.7 + Math.sin(time + v) * 0.05; ctx.beginPath(); ctx.moveTo(px + 22, py - 14); ctx.quadraticCurveTo(px + 22 + Math.cos(a) * 20, py - 14 + Math.sin(a) * 20 - 8, px + 22 + Math.cos(a) * 34, py - 14 + Math.sin(a) * 34 + 10); ctx.stroke(); }
        if (v % 3 === 0) { const g = 0.8 + Math.sin(time * 9 + v) * 0.2; ctx.fillStyle = '#ff9f1c'; ctx.beginPath(); ctx.moveTo(px + 12, py - 12); ctx.quadraticCurveTo(px + 22, py - 40 - g * 6, px + 32, py - 12); ctx.fill(); }   // some palms are on fire
    },
};

const COAST_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'city',
    get music() { return game.goonFight !== null && game.goonFight !== undefined ? 'boss' : 'harbor'; },

    spot(game, key) {
        const s = game.coastSpots;
        if (key === 'harbor' && s.west) return { x: s.west.x + TILE * 1.5, y: s.west.y };
        if (key === 'resort' && s.east) return { x: s.east.x - TILE * 2, y: s.east.y };
        if (key && key.startsWith('goon')) { const i = +key[4], gx = s.gates[i]; return { x: (gx + 1.5) * TILE, y: s.west.y }; }
        return null;
    },

    setup(game) {
        const L = game.level = new Level(COAST_1, COAST_THEME);
        const pr = game.progress, s = game.coastSpots = {};
        if (!pr.goons) pr.goons = [false, false, false];
        game.hazards = new CityHazards(L);
        game.posterSpots = []; game.netTraps = []; game.goonFight = null; game.goonBosses = [];
        s.west = tilesCenter(findTiles(L, 'Q')); s.east = tilesCenter(findTiles(L, 'J'));
        s.gates = [...new Set(findTiles(L, 'z').map((t) => t.tx))].sort((a, b) => a - b);
        s.bars = [...new Set(findTiles(L, 'Z').map((t) => t.tx))].sort((a, b) => a - b);
        // barricades of guards you already beat are GONE
        for (let i = 0; i < 3; i++) if (pr.goons[i]) for (let ty = 0; ty < L.h; ty++) if (L.tiles[ty][s.bars[i]] === 'Z') L.tiles[ty][s.bars[i]] = ',';
        for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) if (L.tiles[ty][tx] === 'W') {
            const id = `coast:${tx},${ty}`;
            if (pr.posters.includes(id)) L.tiles[ty][tx] = 'R';
            game.posterSpots.push({ x: (tx + 0.5) * TILE, y: (ty + 0.5) * TILE, tx, ty, id });
        }
        const bossKinds = { x: [0, Whistler], y: [1, Nettie], u: [2, BigLou] };
        for (const m of L.monsterSpawns) {
            const who = COAST_PEOPLE[m.kind];
            if (who) { game.npcs.push(new NPC(m.x, m.y, who)); continue; }
            if (bossKinds[m.kind]) {
                const [i, Cls] = bossKinds[m.kind];
                const b = new Cls(m.x, m.y); game.goonBosses[i] = b;
                if (pr.goons[i]) { b.beaten = true; b.awake = true; }
                game.enemies.push(b);
                continue;
            }
            let e = null;
            if (m.kind === 'g') { e = new JailGuard(m.x, m.y); e.isGoon = true; }
            if (m.kind === 'k') e = new ScorchCrow(m.x, m.y);
            if (e) { e.home = { x: m.x, y: m.y }; e.countsForGate = false; game.enemies.push(e); }
        }
        game.pickups = L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
        const start = this.spot(game, game.entry || 'harbor');
        if (start) L.playerStart = start;
        game.campCheckpoint = this.spot(game, game.entry === 'resort' ? 'resort' : 'harbor');
    },

    onEnter(game) {
        const pr = game.progress;
        if (!pr.seen.coastArrive) { pr.seen.coastArrive = true; game.save(); Dialog.start(STORY.coastArrive, () => game.showBanner('THE COAST ROAD', 'The Resort is at the far end. Watch out for the Warden\'s guards!', 3.5)); }
        else game.showBanner('THE COAST ROAD', pr.goons.every(Boolean) ? 'The road is clear!' : 'The Warden\'s guards are blocking the road!', 2.5);
    },

    retry(game) {
        const old = game.player, pr = game.progress, L = game.level;
        if (game.goonFight !== null && game.goonFight !== undefined) {
            const i = game.goonFight;
            game.makeHero(this.spot(game, 'goon' + i));
            for (const a of game.allies) { a.teleportTo(game.player); a.netted = 0; }
            game.enemies = game.enemies.filter((e) => !(e.isGoon && !e.home));
            const b = game.goonBosses[i]; b.hp = b.maxHp; b.state = b.state === 'dazed' ? 'walk' : b.state; if (b.broken) b.broken = false;
            game.netTraps = []; game.shots = []; Particles.list = []; FloatText.list = [];
            game.snapCamera(); game.state = 'play';
            game.showBanner('TRY AGAIN!', `${GOON_NAMES[i]} is still blocking the road!`, 2.5);
            return true;
        }
        game.makeHero(game.campCheckpoint); game.player.special = old.special;
        for (const a of game.allies) a.teleportTo(game.player);
        for (const e of game.enemies) if (e.home && !e.dead) { e.x = e.home.x; e.y = e.home.y; e.aggro = false; e.goingHome = false; }
        game.shots = []; Particles.list = []; FloatText.list = [];
        game.snapCamera(); game.state = 'play';
        game.showBanner('BACK ON YOUR FEET!', '', 2);
        return true;
    },

    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, s = game.coastSpots;
        game.hazards.update(dt, game);
        // nets on the ground are traps!
        for (const n of game.netTraps) if (!n.done && dist(n, p) < 24) { n.done = true; netHero(game); }
        game.netTraps = game.netTraps.filter((n) => !n.done);
        // netted friends: Steve licks them free after a bit (or walk up and press ENTER)
        for (const a of game.allies) if (a.netted > 0) { a.netted -= dt; a.x = a.x; if (a.netted <= 0) FloatText.add(a.x, a.y - 50, `${a.name} wiggled free!`, '#b6ff9e', 14); }
        if (game.cinematic) return;
        // walking into a guard's stretch of road = FIGHT
        if (game.goonFight === null) {
            for (let i = 0; i < 3; i++) {
                if (pr.goons[i]) continue;
                const gx = s.gates[i], bx = s.bars[i];
                if (p.x > (gx + 2) * TILE && p.x < bx * TILE) { this.startGoon(game, i); return; }
            }
            leashMonsters(game, dt);
        } else {
            const b = game.goonBosses[game.goonFight];
            if (b.beaten) { this.goonBeaten(game, game.goonFight); return; }
        }
        if (L.tileAt(p.x - 16, p.y) === 'Q') { game.save(); game.enterArea('harbor', 'coast'); return; }
        if (L.tileAt(p.x + 16, p.y) === 'J') {
            if (AREAS.resort) { game.save(); game.enterArea('resort', 'coast'); return; }
            p.x -= 30; FloatText.add(p.x, p.y - 50, 'The Resort is COMING SOON!', '#ffe066', 15);
        }
        if (Input.hit('t') && game.goonFight === null) {
            game.save(); pr.mapId = 'surface'; pr.mapNode = 'backtunnel'; game.goToMap();
            WorldMap.msg = { text: 'Fast travel: Granny\'s Back Tunnel! (Press T to zip back.)', t: 3 }; Sound.play('whoosh');
            return;
        }
        game.prompt = null;
        for (const a of game.allies) {
            if (!(a.netted > 0) || dist(a, p) > 70) continue;
            game.prompt = { x: a.x, y: a.y - 56, text: `ENTER = cut ${a.name} free!` };
            if (Input.hit('enter')) { a.netted = 0; Sound.play('swing'); FloatText.add(a.x, a.y - 50, 'FREE!', '#b6ff9e', 15); }
            return;
        }
        if (game.goonFight !== null) return;
        for (const n of game.npcs) {
            if (!n.who || dist(n, p) > 64) continue;
            game.prompt = { x: n.x, y: n.y - 52, text: 'ENTER = talk' };
            if (Input.hit('enter')) Dialog.start(STORY[n.who + (pr.done.resort && STORY[n.who + 'After'] ? 'After' : 'Talk')]);
            return;
        }
        for (const sp of game.posterSpots) {
            if (pr.posters.includes(sp.id) || dist({ x: sp.x, y: sp.y + TILE * 0.6 }, p) > 70) continue;
            game.prompt = { x: sp.x, y: sp.y + 50, text: 'ENTER = tear down the poster!' };
            if (Input.hit('enter')) MOUNT_AREA.tearPoster(game, sp);
            return;
        }
    },

    startGoon(game, i) {
        const L = game.level, s = game.coastSpots, b = game.goonBosses[i];
        game.goonFight = i;
        game.goonArena = { x1: (s.gates[i] + 1) * TILE, x2: s.bars[i] * TILE, y1: 6 * TILE, y2: 17 * TILE };
        for (let ty = 0; ty < L.h; ty++) if (L.tiles[ty][s.gates[i]] === 'z') L.tiles[ty][s.gates[i]] = 'Z';     // the gate slams shut behind you
        for (const a of game.allies) if (a.x < game.goonArena.x1) a.teleportTo(game.player);
        if (game.dog.x < game.goonArena.x1) game.dog.teleportTo(game.player);
        game.bossFight = true;
        game.cinematic = true;
        Dialog.start(STORY['goonIntro' + i], () => { game.cinematic = false; b.awake = true; b.aggro = true; game.showBanner(GOON_NAMES[i], ['Break his whistle!', 'Dodge the nets! (Mash SPACE if you get caught)', 'Make him charge into a WALL!'][i], 3.5); });
    },

    goonBeaten(game, i) {
        const L = game.level, s = game.coastSpots, pr = game.progress;
        game.goonFight = null; game.bossFight = false;
        pr.goons[i] = true;
        for (const e of game.enemies) if (e.isGoon && !e.dizzy && !e.home) e.die(game);
        for (let ty = 0; ty < L.h; ty++) {
            if (L.tiles[ty][s.gates[i]] === 'Z') L.tiles[ty][s.gates[i]] = 'z';
            if (L.tiles[ty][s.bars[i]] === 'Z') L.tiles[ty][s.bars[i]] = ',';
        }
        game.netTraps = [];
        game.save();
        Sound.play('gate');
        game.cinematic = true;
        Dialog.start(STORY['goonBeaten' + i], () => {
            game.cinematic = false;
            const left = pr.goons.filter((x) => !x).length;
            game.showBanner(`${GOON_NAMES[i]}: DIZZY!`, left ? `${left} more guard${left > 1 ? 's' : ''} up the road...` : 'The road to the Resort is CLEAR!', 3.5);
        });
    },

    drawGround(ctx, game) {
        game.hazards.drawGround(ctx, game.time);
        for (const n of game.netTraps) { ctx.strokeStyle = 'rgba(216,207,168,0.9)'; ctx.lineWidth = 1.5; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(n.x + i * 6, n.y - 14); ctx.lineTo(n.x + i * 6, n.y + 14); ctx.stroke(); ctx.beginPath(); ctx.moveTo(n.x - 14, n.y + i * 6); ctx.lineTo(n.x + 14, n.y + i * 6); ctx.stroke(); } }
        for (const b of game.goonBosses) if (b && b.drawGround && !b.beaten) b.drawGround(ctx, game.time);
    },
    drawAbove(ctx, game) {
        game.hazards.drawAbove(ctx, game.time);
        const nets = [game.player.netT > 0 ? game.player : null, ...game.allies.filter((a) => a.netted > 0)];
        for (const f of nets) { if (!f) continue; ctx.strokeStyle = '#d8cfa8'; ctx.lineWidth = 2; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(f.x + i * 7, f.y - 44); ctx.lineTo(f.x + i * 7, f.y + 10); ctx.stroke(); ctx.beginPath(); ctx.moveTo(f.x - 16, f.y - 36 + (i + 2) * 10); ctx.lineTo(f.x + 16, f.y - 36 + (i + 2) * 10); ctx.stroke(); } }
    },
    drawOverlay(ctx, game) { game.drawCityHaze(); },
    goal(game) {
        const pr = game.progress;
        if (game.goonFight !== null) return `Beat ${GOON_NAMES[game.goonFight]}!`;
        const i = pr.goons.indexOf(false);
        if (i >= 0) return `The Warden's guards block the road! (${3 - pr.goons.filter((x) => !x).length} / 3 beaten)`;
        return pr.done.resort ? 'The Coast Road' : 'The road is clear! Go EAST to the Resort!';
    },
    drawHud(ctx, game) {
        if (game.goonFight !== null) { const b = game.goonBosses[game.goonFight]; drawBossBar(ctx, GOON_NAMES[game.goonFight], Math.max(0, b.hp), b.maxHp, '#ffb347'); return; }
        if (game.progress.goons.every(Boolean) && !game.progress.done.resort && game.coastSpots.east) drawPointer(ctx, game, game.coastSpots.east, 'The Resort', '#ffe066');
    },
    win() { return { title: '', lines: [] }; },
};
