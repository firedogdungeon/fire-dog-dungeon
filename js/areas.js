// ============================================================
//  AREAS.JS - the places you can go into from the World Map
//
//  Each area says:
//    setup   - build the map and put the monsters in it
//    onEnter - what happens when you first walk in
//    update  - the special rules for this place
//    goal    - the words at the top right ("Shades left: 3")
//    win     - what the "YOU WIN" screen says
// ============================================================

// Which letter in a map makes which monster
const MONSTER_TYPES = {
    g: Glooblet, z: Zipwing, r: Grumblestone,                     // underground
    a: CinderRat, k: ScorchCrow, b: Robber, x: Shade,              // surface
    q: PatrolDrone, T: LaserTurret, s: SpiderBot, M: ShieldMech,   // Police HQ robots
    B: BombBot, X: SecurityMech,
};
// Which letter makes which person you can talk to
const NPC_LETTERS = { d: 'dana', n: 'hotdog', m: 'mia', C: 'chief' };

function spawnFromLevel(game) {
    for (const m of game.level.monsterSpawns) {
        if (MONSTER_TYPES[m.kind]) game.enemies.push(new MONSTER_TYPES[m.kind](m.x, m.y));
        else if (m.kind === 'o') game.enemies.push(new Police(m.x, m.y));
        else if (m.kind === 'O') game.enemies.push(new Police(m.x, m.y, true));
        else if (NPC_LETTERS[m.kind] && !game.progress.party.includes(NPC_LETTERS[m.kind])) {   // friends in your party travel WITH you
            game.npcs.push(new NPC(m.x, m.y, NPC_LETTERS[m.kind]));
        }
    }
    game.pickups = game.level.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
}

// Walk up to someone and press ENTER to talk. Stand on an exit and press ENTER to leave.
function handleTalkAndExit(game, storyFor, exitTile, exitText, onExit) {
    const p = game.player;
    game.prompt = null;
    let near = null;
    for (const n of game.npcs) if (dist(n, p) < 64) near = n;
    if (near) {
        game.prompt = { x: near.x, y: near.y - 52, text: 'ENTER = talk' };
        if (Input.hit('enter')) Dialog.start(STORY[storyFor(near.who)]);
    } else if (game.level.tileAt(p.x, p.y) === exitTile) {
        game.prompt = { x: p.x, y: p.y - 56, text: exitText };
        if (Input.hit('enter')) { if (onExit) { game.save(); onExit(); } else game.exitToMap(); }
    }
}

// A glowing arrow at the edge of the screen that points at something far away
function drawPointer(ctx, game, target, label, color) {
    const sx = target.x - game.cam.x, sy = target.y - game.cam.y;
    if (sx > 0 && sx < VIEW_W && sy > 0 && sy < VIEW_H) return;      // already on screen
    const a = Math.atan2(sy - VIEW_H / 2, sx - VIEW_W / 2);
    const ax = clamp(VIEW_W / 2 + Math.cos(a) * 1000, 40, VIEW_W - 40);
    const ay = clamp(VIEW_H / 2 + Math.sin(a) * 1000, 170, VIEW_H - 40);   // (stays below the party health bars)
    ctx.save();
    ctx.translate(ax, ay); ctx.rotate(a);
    ctx.globalAlpha = 0.6 + Math.sin(game.time * 6) * 0.3;
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(-10, -12); ctx.lineTo(-4, 0); ctx.lineTo(-10, 12); ctx.closePath(); ctx.fill();
    ctx.restore();
    outlinedText(ctx, label, ax - Math.cos(a) * 34, ay - Math.sin(a) * 26, 12, color);
}

function drawBossBar(ctx, name, hp, maxHp, color) {
    const bw = 420, bx = (VIEW_W - bw) / 2, by = VIEW_H - 44;
    outlinedText(ctx, name, VIEW_W / 2, by - 12, 16, color);
    rrect(ctx, bx, by, bw, 18, 6, 'rgba(0,0,0,0.7)');
    rrect(ctx, bx + 2, by + 2, Math.max(0, (bw - 4) * hp / maxHp), 14, 5, color);
}

const AREAS = {
    // ========================================================
    dungeon: {
        node: 'dungeon',
        look: 'dark',
        winStory: 'dungeonWon',

        setup(game) {
            game.level = new Level(LEVEL_1, DUNGEON_THEME);
            // Croakus is already beaten? Then he STAYS beaten: nobody down here anymore, just the ladder behind
            // his throne. (His second fight is in the Old Tunnel: croak2.js)
            const L = game.level, calm = L.calm = !!game.progress.done.dungeon;
            if (!calm) spawnFromLevel(game);
            else { L.ladder = { x: L.bossSpawn.x, y: L.arena.y1 + 30 }; L.doorLocked = false; }
            game.boss = new FrogBoss(game.level.bossSpawn.x, game.level.bossSpawn.y, game.level.arena);
            if (calm) game.boss.dead = true; else game.enemies.push(game.boss);
            game.gateOpen = calm;
            game.bossFight = false;
            game.bossDefeated = calm;
        },

        onEnter(game) {
            if (game.level.calm) { game.showBanner('THE DEEP DUNGEON', `${SETTINGS.bossName} is gone. It is quiet down here now.`, 3.5); return; }
            game.showBanner('THE DEEP DUNGEON', 'Beat every monster to open the Boss Gate!', 3.5);
        },

        // Lost to the boss? You start again right outside his room.
        // The monsters you already beat stay beaten.
        retry(game) {
            if (game.checkpoint !== 'boss') return false;
            const old = game.player;
            game.makeHero(game.level.doorCheckpoint);
            game.player.special = old.special;
            game.enemies = game.enemies.filter((e) => !e.isBoss && !(e instanceof Tadpolly));
            game.boss = new FrogBoss(game.level.bossSpawn.x, game.level.bossSpawn.y, game.level.arena);
            game.enemies.push(game.boss);
            game.shots = [];
            game.level.doorLocked = false;
            game.bossFight = false;
            Particles.list = [];
            FloatText.list = [];
            game.snapCamera();
            game.state = 'play';
            game.showBanner('TRY AGAIN!', `${SETTINGS.bossName} is waiting down below...`, 2.5);
            return true;
        },

        update(game, dt) {
            const L = game.level, p = game.player;
            if (L.calm) {                                   // already won: look around, and leave by the stairs or the ladder
                game.prompt = null;
                const up = dist(p, L.ladder) < 70, out = dist(p, L.playerStart) < 50;
                if (!up && !out) return;
                game.prompt = { x: p.x, y: p.y - 56, text: up ? 'ENTER = climb the ladder' : 'ENTER = back up the stairs' };
                if (Input.hit('enter')) { game.save(); Sound.play('gate'); game.enterArea('shelter', 'dungeon'); }
                return;
            }
            // every monster gone? open the Boss Gate!
            if (!game.gateOpen && game.monstersLeft() === 0) {
                game.gateOpen = true;
                L.doorLocked = false;
                Sound.play('gate');
                game.shake = 6;
                game.showBanner('THE BOSS GATE IS OPEN!', 'Something BIG is croaking down below...', 3.5);
            }
            // walked into the boss room? the gate slams shut and the fight starts!
            if (game.gateOpen && !game.bossFight && !game.bossDefeated && L.inArena(p.x, p.y, p.r + 2)) {
                game.bossFight = true;
                game.checkpoint = 'boss';
                L.doorLocked = true;
                game.boss.wake(game);
                if (!L.inArena(game.dog.x, game.dog.y)) game.dog.teleportTo(p);
            }
            // boss beaten!
            if (game.bossFight && game.boss.dead && !game.bossDefeated) {
                game.bossDefeated = true;
                game.bossFight = false;
                L.doorLocked = false;
                for (const e of game.enemies) {             // all the tadpoles go poof too
                    if (!e.dead) { e.dead = true; poof(e.x, e.y, 0.6); }
                }
                Sound.play('win');
                game.showBanner(`YOU BEAT ${SETTINGS.bossName}!`, '', 2);
                game.winTimer = 1.5;        // (then 5 seconds to grab your coins: game.areaComplete)
            }
            if (game.bossDefeated && game.state === 'play') {
                game.winTimer -= dt;
                if (game.winTimer <= 0) game.areaComplete();
            }
        },

        gateHint(game) { return game.gateOpen && !game.bossFight && !game.bossDefeated; },

        drawGround(ctx, game) {
            const q = game.level.calm && game.level.ladder;
            if (q) {
                ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(q.x, q.y - 40, 26, 12, 0, 0, 7); ctx.fill();      // the hole it goes up through
                for (const x of [-14, 10]) rrect(ctx, q.x + x, q.y - 44, 4, 56, 2, '#a8763e');
                for (let i = 0; i < 5; i++) rrect(ctx, q.x - 14, q.y - 36 + i * 11, 28, 4, 2, '#c8935a');
            }
            if (!game.boss.dead) game.boss.drawGround(ctx, game.time);
        },

        goal(game) {
            if (game.level.calm) return 'All quiet. (The ladder out is behind his throne)';
            if (game.bossDefeated) return 'You did it!';
            if (game.bossFight) return `Defeat ${SETTINGS.bossName}!`;
            if (game.gateOpen) return 'The Boss Gate is OPEN - go find it!';
            return `Monsters left: ${game.monstersLeft()}`;
        },

        drawHud(ctx, game) {
            if (game.bossFight && !game.boss.dead) {
                const b = game.boss, bw = 420, bx = (VIEW_W - bw) / 2, by = VIEW_H - 44;
                outlinedText(ctx, SETTINGS.bossName, VIEW_W / 2, by - 12, 16, '#b6ff9e');
                rrect(ctx, bx, by, bw, 18, 6, 'rgba(0,0,0,0.7)');
                rrect(ctx, bx + 2, by + 2, Math.max(0, (bw - 4) * b.hp / b.maxHp), 14, 5, b.enraged ? '#ff6a3d' : '#59c25a');
            }
        },

        win(game) {
            return {
                title: 'YOU WIN!',
                lines: [
                    [`${SETTINGS.bossName} went POOF.`, '#b6ff9e', 24],
                    [game.timeText(), '#ffffff', 22],
                    ['Behind his throne you find... a LADDER going UP.', '#ffb38a', 20],
                ],
            };
        },
    },

    // ========================================================
    city: {
        node: 'city',
        look: 'city',

        setup(game) {
            game.level = new Level(CITY_1, CITY_THEME);
            if (game.entry === 'blvd') { const q = tilesCenter(findTiles(game.level, 'Q')); game.level.playerStart = { x: q.x - TILE * 1.5, y: q.y }; }
            spawnFromLevel(game);
            game.hazards = new CityHazards(game.level);
            game.cityCleared = false;
            game.cityWinT = 0;
            game.danaShade = null;
            // ALREADY SAVED the city before? Then it stays safe: no Shades come back, and the police are their normal selves.
            if (game.progress.done.city) {
                game.enemies = game.enemies.filter((e) => e.isPolice);
                for (const e of game.enemies) { e.corrupted = false; e.hp = e.maxHp; e.saidThanks = true; }
                game.cityCleared = true;
            }
            // FIRST visit: a Shade has taken over Officer Dana! Bonk the purple out of her.
            const pr = game.progress;
            if (!pr.seen.cityArrive && !pr.party.includes('dana')) {
                const npc = game.npcs.find((n) => n.who === 'dana');
                if (npc) {
                    game.npcs = game.npcs.filter((n) => n !== npc);
                    const d = new Police(npc.x + TILE * 2, npc.y - TILE, true);
                    d.look = SPEAKERS.dana.look;
                    d.isDana = true;
                    d.home = { x: npc.x, y: npc.y };
                    d.shootCD = 3;           // she takes a moment to wake up... evil
                    game.enemies.push(d);
                    game.danaShade = d;
                }
            }
        },

        onEnter(game) {
            // the morning after Police HQ: straight to Public Safety Blvd (the whole city is there...)
            if (game.progress.done.hq && !game.progress.seen.arrest) { game.enterArea('blvd', 'west'); return; }
            if (game.danaShade) {
                game.cinematic = false;
                Dialog.start(STORY.cityDanaShade, () => game.showBanner('BONK THE PURPLE OUT!', 'A Shade took over Officer Dana!', 3));
            } else if (!game.progress.seen.cityArrive) {
                game.progress.seen.cityArrive = true;
                Dialog.start(STORY.cityArrive, () => game.showBanner('CINDER CITY', 'Beat every Shade in the city!', 3));
            } else if (game.progress.done.city) {
                game.showBanner('CINDER CITY', 'The city is safe now. No Shades here!', 3);
            } else {
                game.showBanner('CINDER CITY', 'Beat every Shade in the city!', 3);
            }
        },

        shadesLeft(game) { return game.enemies.filter((e) => e.isShade && !e.dead).length; },

        update(game, dt) {
            const p = game.player, L = game.level;
            game.hazards.update(dt, game);

            // ---- Dana is FREE! She explains (sort of). ----
            const ds = game.danaShade;
            if (ds && !ds.corrupted) {
                game.danaShade = null;
                game.enemies = game.enemies.filter((e) => e !== ds);
                const npc = new NPC(ds.x, ds.y, 'dana');
                game.npcs.push(npc);
                game.progress.seen.cityArrive = true;
                game.save();
                Dialog.start(STORY.cityArrive, () => game.showBanner('CINDER CITY', 'Beat every Shade in the city!', 3));
            }

            // ---- walk up to people to talk; stand on the ladder to leave ----
            handleTalkAndExit(game, (who) => (who === 'chief' && game.cityCleared ? 'chiefAfter' : who),
                              'L', 'ENTER = climb down to the Underground Home');
            // walked into the shop door?
            if (L.tileAt(p.x, p.y) === 'S') game.openShop();
            // the street east: PUBLIC SAFETY BOULEVARD (Police HQ + the Jail)
            if (L.tileAt(p.x, p.y) === 'Q') {
                if (game.progress.done.city || game.cityCleared || SETTINGS.unlockEverything) { game.save(); Sound.play('gate'); game.enterArea('blvd', 'west'); return; }
                p.x -= 24;
                if (!game.tapeT || game.time > game.tapeT) { game.tapeT = game.time + 2; FloatText.add(p.x, p.y - 50, 'Police tape! Clear the Shades first.', '#ffe066', 14); Sound.play('nope'); }
            }

            // ---- every Shade gone? The city is saved! ----
            if (!game.cityCleared && this.shadesLeft(game) === 0) {
                game.cityCleared = true;
                for (const e of game.enemies) if (e.isPolice && e.corrupted) e.free(game);
                for (const e of game.enemies) if (!e.isPolice && !e.dead) { e.dead = true; poof(e.x, e.y, 0.7); }  // the rest run away
                Sound.play('win');
                game.showBanner('THE SHADES ARE GONE!', 'The dark magic fades away...', 3);
                game.cityWinT = 3;
            }
            if (game.cityCleared && game.cityWinT > 0) {
                game.cityWinT -= dt;
                if (game.cityWinT <= 0) Dialog.start(STORY.cityWon, () => game.areaComplete());
            }
        },

        drawGround(ctx, game) { game.hazards.drawGround(ctx, game.time); },
        drawAbove(ctx, game) { game.hazards.drawAbove(ctx, game.time); },

        goal(game) {
            if (game.danaShade) return 'BONK the purple out of Officer Dana!';
            if (game.cityCleared) return 'Cinder City is SAFE!';
            const bad = game.enemies.filter((e) => e.isPolice && e.corrupted).length;
            return `Shades left: ${this.shadesLeft(game)}` + (bad ? `    Police taken over: ${bad}` : '');
        },

        // a purple arrow at the edge of the screen points to the nearest Shade
        drawHud(ctx, game) {
            const p = game.player;
            if (game.danaShade) { drawPointer(ctx, game, game.danaShade, 'Dana!', '#d38bff'); return; }
            let best = null, bd = Infinity;
            for (const e of game.enemies) {
                if (!e.isShade || e.dead) continue;
                const d = dist(p, e);
                if (d < bd) { bd = d; best = e; }
            }
            if (!best) return;
            drawPointer(ctx, game, best, 'Shade', '#d38bff');
        },

        win(game) {
            return {
                title: 'CINDER CITY IS SAVED!',
                lines: [
                    ['Every Shade went POOF, and the police are good again.', '#b6ff9e', 22],
                    [game.timeText(), '#ffffff', 22],
                    ['NEXT: what IS that giant thing at Police HQ...?', '#ffb38a', 18],
                ],
            };
        },
    },

    // ========================================================
    hq: {
        node: 'city',      // (Police HQ is on Public Safety Blvd, in Cinder City)
        look: 'hq',

        setup(game) {
            const L = game.level = new Level(HQ_1, HQ_THEME);
            spawnFromLevel(game);
            game.hazards = new HqHazards(L);
            game.robot = new GiantRobot(L.bossSpawn.x, L.bossSpawn.y, L.arena);
            game.enemies.push(game.robot);
            game.mech = game.enemies.find((e) => e.isMiniBoss);
            game.gloom = null;
            game.gloomTalkT = 0;
            game.gateOpen = false;
            game.bossFight = false;
            game.bossDefeated = false;
        },

        onEnter(game) {
            const banner = () => game.showBanner('POLICE HQ', 'Beat the Security Mech to open the hangar!', 3);
            if (!game.progress.seen.hqArrive) {
                game.progress.seen.hqArrive = true;
                Dialog.start(STORY.hqArrive, banner);
            } else banner();
        },

        // Lost the boss fight? Start again right outside the hangar door.
        retry(game) {
            if (game.checkpoint !== 'boss') return false;
            const L = game.level, old = game.player;
            const gx = L.doors.reduce((s, d) => s + d.tx, 0) / L.doors.length;
            const gy = Math.max(...L.doors.map((d) => d.ty));
            game.makeHero({ x: (gx + 0.5) * TILE, y: (gy + 1.5) * TILE });
            game.player.special = old.special;
            game.enemies = game.enemies.filter((e) => !e.isBoss && !e.isGloom && !L.inArena(e.x, e.y));
            game.robot = new GiantRobot(L.bossSpawn.x, L.bossSpawn.y, L.arena);
            game.enemies.push(game.robot);
            game.gloom = null; game.gloomTalkT = 0;
            game.shots = [];
            L.doorLocked = false;
            game.bossFight = false;
            Particles.list = []; FloatText.list = [];
            game.snapCamera();
            game.state = 'play';
            game.showBanner('TRY AGAIN!', `${SETTINGS.robotName} is waiting in the hangar...`, 2.5);
            return true;
        },

        update(game, dt) {
            const L = game.level, p = game.player, R = game.robot;
            game.hazards.update(dt, game);
            handleTalkAndExit(game, (who) => (who === 'chief' ? (game.bossDefeated ? 'chiefHqAfter' : 'chiefHq') : who),
                              'E', 'ENTER = back out to Public Safety Blvd', () => game.enterArea('blvd', 'hq'));

            // Security Mech beaten? The hangar opens!
            if (!game.gateOpen && (!game.mech || game.mech.dead)) {
                game.gateOpen = true;
                L.doorLocked = false;
                Sound.play('gate');
                game.shake = 6;
                game.showBanner('THE HANGAR IS OPEN!', 'Go up... something HUGE is waiting.', 3.5);
            }
            // walked into the hangar? Doors slam, Gloom talks, the robot wakes up!
            if (game.gateOpen && !game.bossFight && !game.bossDefeated && L.inArena(p.x, p.y, p.r + 2)) {
                game.bossFight = true;
                game.checkpoint = 'boss';
                L.doorLocked = true;
                if (!L.inArena(game.dog.x, game.dog.y)) game.dog.teleportTo(p);
                Dialog.start(STORY.hqBoss, () => R.wake(game));
            }
            // PART 2: the robot breaks down, and its pilot jumps out!
            if (game.bossFight && R.state === 'down' && R.timer <= 0 && !game.gloom) {
                R.hatch = true;
                game.dropLoot(R);
                for (const e of game.enemies) {
                    if (e !== R && !e.dead && L.inArena(e.x, e.y)) { e.dead = true; boltPoof(e.x, e.y, 0.6); }
                }
                game.gloom = new CommanderGloom(R.x, R.y + 80, L.arena);
                game.enemies.push(game.gloom);
                poof(R.x, R.y - 40, 1, SHADE_COLORS);
                Sound.play('jump');
                game.gloomTalkT = 1.2;
            }
            if (game.gloomTalkT > 0) {
                game.gloomTalkT -= dt;
                if (game.gloomTalkT <= 0) Dialog.start(STORY.gloomAppears);
            }
            // Gloom beaten - he escapes, and the robot turns GOOD again
            if (game.gloom && game.gloom.escaped && !game.bossDefeated) {
                game.bossDefeated = true;
                game.bossFight = false;
                L.doorLocked = false;
                for (const e of game.enemies) {
                    if (e !== R && !e.dead && L.inArena(e.x, e.y)) { e.dead = true; poof(e.x, e.y, 0.6, SHADE_COLORS); }
                }
                R.state = 'good'; R.evil = false; R.hatch = false; R.tilt = 0;
                Sound.play('powerup');
                Sound.play('win');
                Dialog.start(STORY.gloomEscapes, () => game.areaComplete());
            }
        },

        gateHint(game) { return game.gateOpen && !game.bossFight && !game.bossDefeated; },

        drawGround(ctx, game) {
            game.hazards.drawGround(ctx, game.time);
            if (game.bossFight) game.robot.drawGround(ctx, game.time);
        },

        goal(game) {
            if (game.bossDefeated) return 'Police HQ is SAVED!';
            if (game.gloom) return `Defeat ${SETTINGS.gloomName}!`;
            if (game.bossFight) return `Defeat ${SETTINGS.robotName}!`;
            if (game.gateOpen) return 'The hangar is OPEN - go up!';
            return 'Beat the Security Mech to open the hangar!';
        },

        drawHud(ctx, game) {
            const g = game.gloom, R = game.robot, m = game.mech;
            if (game.bossFight && g && !g.dead) drawBossBar(ctx, SETTINGS.gloomName, g.hp, g.maxHp, '#b48cff');
            else if (game.bossFight && R.canBeHit()) drawBossBar(ctx, SETTINGS.robotName, R.hp, R.maxHp, R.enraged ? '#ff6a3d' : '#7fd3ff');
            else if (m && !m.dead && m.aggro) drawBossBar(ctx, 'SECURITY MECH', m.hp, m.maxHp, '#ffb347');
            if (!game.gateOpen && m && !m.dead) drawPointer(ctx, game, m, 'Security Mech', '#ffb347');
            else if (game.gateOpen && !game.bossFight && !game.bossDefeated) {
                const d = game.level.doors[1] || game.level.doors[0];
                drawPointer(ctx, game, { x: (d.tx + 0.5) * TILE, y: d.ty * TILE }, 'Hangar', '#ffe066');
            }
        },

        win(game) {
            return {
                title: 'POLICE HQ IS SAVED!',
                lines: [
                    [`${SETTINGS.robotName} is GOOD again!`, '#7fd3ff', 24],
                    [game.timeText(), '#ffffff', 22],
                    [`${SETTINGS.gloomName} got away... the Shades will be back.`, '#d38bff', 18],
                ],
            };
        },
    },

    // ========================================================
    // CINDER CITY JAIL: break Sparky out!
    //   1. sneak in alone (MEGA-COP shuts off the turrets)
    //   2. Officer Dana joins your party
    //   3. beat the Warden, get the JAIL KEY, free Sparky
    //   4. Chief Brickley blocks the yard... then MEGA-COP shows up
    jail: {
        node: 'city',      // (so is the jail, right across the street)
        look: 'jail',
        winStory: 'jailAfter',

        setup(game) {
            const L = game.level = new Level(JAIL_1, JAIL_THEME);
            game.alarmOn = true;
            game.turretsOff = false;
            game.hasKey = false;
            game.sparkyFree = false;
            game.danaJoined = game.progress.party.includes('dana');
            game.bossFight = false; game.bossDefeated = false;
            game.rescue = null; game.escapeOpen = false;
            game.jailCheckpoint = null;
            game.wardenTalked = false;
            game.trigger = null; game.cellSpot = null; game.warden = null;
            game.doors = { G: findTiles(L, 'G'), K: findTiles(L, 'K'), Y: findTiles(L, 'Y'), w: findTiles(L, 'w') };
            const yard = tilesCenter(game.doors.Y);
            game.bossCheckpoint = { x: yard.x, y: yard.y + TILE * 2.5 };
            const prisonerTalk = ['prisoner1', 'prisoner2', 'prisoner3'];
            let pi = 0;
            for (const m of L.monsterSpawns) {
                switch (m.kind) {
                    case 'g': game.enemies.push(new JailGuard(m.x, m.y)); break;
                    case 'r': game.enemies.push(new RiotGuard(m.x, m.y)); break;
                    case 'q': game.enemies.push(new PatrolDrone(m.x, m.y)); break;
                    case 'T': game.enemies.push(new JailTurret(m.x, m.y)); break;
                    case 'W': game.warden = new WardenBoss(m.x, m.y); game.enemies.push(game.warden); break;
                    case 'd': if (!game.danaJoined) game.npcs.push(new NPC(m.x, m.y, 'dana')); break;
                    case 'p': {
                        const n = new NPC(m.x, m.y, 'prisoner');
                        n.story = prisonerTalk[pi++ % prisonerTalk.length];
                        n.talkRange = 110;                       // you can talk through the bars
                        game.npcs.push(n);
                        break;
                    }
                    case 'S': game.cellSpot = { x: m.x, y: m.y }; break;
                    case '!': game.trigger = { x: m.x, y: m.y }; break;
                }
            }
            game.pickups = L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
            game.chief = new ChiefBoss(L.bossSpawn.x, L.bossSpawn.y, L.arena);
            game.enemies.push(game.chief);
            if (game.danaJoined) setTiles(L, game.doors.G, ':');
        },

        placeDog(game) {
            const d = game.dog;
            d.away = false;
            if (!game.sparkyFree) { d.caged = true; d.x = game.cellSpot.x; d.y = game.cellSpot.y; d.facing = Math.PI / 2; }
            else { d.caged = false; d.x = game.player.x - 30; d.y = game.player.y + 10; }
        },

        onEnter(game) {
            this.placeDog(game);
            const banner = () => game.showBanner('CINDER CITY JAIL', `Find ${SETTINGS.dogName} and break him out!`, 3);
            if (!game.progress.seen.jailArrive) {
                game.progress.seen.jailArrive = true;
                Dialog.start(STORY.jailArrive, banner);
            } else banner();
        },

        // Got toasted? Start again at your last checkpoint. Guards you already beat stay dizzy.
        retry(game) {
            const boss = game.checkpoint === 'boss' && !game.escapeOpen;
            const spot = boss ? game.bossCheckpoint : game.jailCheckpoint;
            if (!spot) return false;
            const L = game.level, old = game.player;
            game.makeHero(spot);
            game.player.special = old.special;
            for (const a of game.allies) a.teleportTo(game.player);
            if (boss) {
                game.enemies = game.enemies.filter((e) => e !== game.chief && !(e.isGuard && L.inArena(e.x, e.y)));
                game.chief = new ChiefBoss(L.bossSpawn.x, L.bossSpawn.y, L.arena);
                game.enemies.push(game.chief);
                setTiles(L, game.doors.Y, ':');
                game.bossFight = false; game.rescue = null; game.cinematic = false;
                game.checkpoint = null;
            }
            this.placeDog(game);
            game.shots = [];
            Particles.list = []; FloatText.list = [];
            game.snapCamera();
            game.state = 'play';
            game.showBanner('TRY AGAIN!', boss ? 'Chief Brickley is waiting in the yard...' : 'Back to your last checkpoint.', 2.5);
            return true;
        },

        update(game, dt) {
            const L = game.level, p = game.player;
            if (game.rescue) this.updateRescue(game, dt);
            if (game.cinematic) return;
            this.handleTalk(game);

            // MEGA-COP secretly switches off the turrets and alarms
            if (!game.turretsOff && game.trigger && p.x > game.trigger.x - 10 && p.y > game.trigger.y - 4 * TILE) {
                game.turretsOff = true;
                game.shots = game.shots.filter((s) => s.team !== 'bad');
                Dialog.start(STORY.megacopRadio, () => {
                    game.alarmOn = false;
                    for (const e of game.enemies) if (e instanceof JailTurret) e.switchOff();
                    Sound.play('powerdown');
                    game.jailCheckpoint = { x: game.player.x, y: game.player.y };
                    game.showBanner('TURRETS: OFF', `Thanks, ${SETTINGS.robotName}! (Shhh...)`, 2.5);
                });
            }

            // the Warden is beaten - he has something to say
            if (game.warden && game.warden.dizzy && !game.wardenTalked) {
                game.wardenTalked = true;
                Dialog.start(STORY.wardenBeaten);
            }

            // walked into the yard? The gate slams, and the Chief is waiting.
            if (game.sparkyFree && !game.bossFight && !game.bossDefeated && L.inArena(p.x, p.y, p.r + 2)) {
                game.bossFight = true;
                game.bossT = 0;
                game.checkpoint = 'boss';
                setTiles(L, game.doors.Y, 'Y');
                if (!L.inArena(game.dog.x, game.dog.y)) { game.dog.x = p.x - 30; game.dog.y = p.y; }
                for (const a of game.allies) if (!L.inArena(a.x, a.y)) { a.x = p.x + 30; a.y = p.y; }
                game.shots = [];
                Sound.play('gate');
                Dialog.start(STORY.chiefBoss, () => game.chief.wake());
            }

            // the Chief's health bar is all the way down... time for a surprise!
            const C = game.chief;
            if (game.bossFight && !game.rescue && C.beaten) this.startRescue(game);
        },

        handleTalk(game) {
            const p = game.player, L = game.level;
            game.prompt = null;
            let near = null;
            for (const n of game.npcs) if (n.who && !n.noTalk && dist(n, p) < (n.talkRange || 64)) near = n;
            if (near) {
                game.prompt = { x: near.x, y: near.y - 52, text: 'ENTER = talk' };
                if (Input.hit('enter')) {
                    if (near.who === 'dana') Dialog.start(STORY.danaJoins, () => this.danaJoins(game, near));
                    else Dialog.start(STORY[near.story]);
                }
                return;
            }
            // Sparky's cell door
            if (!game.sparkyFree && game.doors.K.some((d) => Math.hypot((d.tx + 0.5) * TILE - p.x, (d.ty + 0.5) * TILE - p.y) < 80)) {
                const c = tilesCenter(game.doors.K);
                if (game.hasKey) {
                    game.prompt = { x: c.x, y: c.y + 40, text: `ENTER = unlock ${SETTINGS.dogName}'s cell!` };
                    if (Input.hit('enter')) this.freeSparky(game);
                } else {
                    game.prompt = { x: c.x, y: c.y + 40, text: 'Locked! The Warden has the key.' };
                }
                return;
            }
            // the hole in the wall = the way out
            if (game.escapeOpen && L.tileAt(p.x, p.y) === 'E') {
                game.prompt = { x: p.x, y: p.y + 40, text: 'ENTER = ESCAPE!' };
                if (Input.hit('enter')) Dialog.start(STORY.jailWon, () => game.areaComplete());
            }
        },

        danaJoins(game, npc) {
            game.npcs = game.npcs.filter((n) => n !== npc);
            game.allies.push(makeAlly('dana', npc.x, npc.y, game.allies.length));
            game.danaJoined = true;
            setTiles(game.level, game.doors.G, ':');
            poof(npc.x, npc.y, 0.6, ['#9be7ff', '#ffffff', '#7fd3ff']);
            Sound.play('freed');
            Sound.play('gate');
            game.jailCheckpoint = { x: npc.x, y: npc.y + TILE };
            game.showBanner('OFFICER DANA JOINED YOUR PARTY!', 'Press G for her STUN FLARE', 3.5);
        },

        freeSparky(game) {
            const L = game.level;
            game.sparkyFree = true;
            setTiles(L, game.doors.K, ':');
            Sound.play('unlock');
            poof(game.dog.x, game.dog.y, 0.8, ['#ffe066', '#ff9f1c', '#ffffff']);
            game.dog.caged = false;
            Dialog.start(STORY.sparkyFreed, () => {
                setTiles(L, game.doors.Y, ':');
                Sound.play('gate');
                game.shake = 6;
                game.jailCheckpoint = { x: game.player.x, y: game.player.y };
                game.showBanner(`${SETTINGS.dogName.toUpperCase()} IS FREE!`, 'The yard gate is open. Get out of here!', 3);
            });
        },

        // ---- THE RESCUE: a net, a rumble... and MEGA-COP! ----
        startRescue(game) {
            const C = game.chief, A = game.level.arena;
            game.rescue = { step: 'start', t: 0 };
            C.state = 'held'; C.kx = C.ky = 0; C.flash = 0;
            C.clearGadgets();
            for (const e of game.enemies) {               // the Chief's drones power down
                if (e instanceof PatrolDrone && game.level.inArena(e.x, e.y)) { e.dead = true; boltPoof(e.x, e.y, 0.6); }
            }
            game.shots = [];
            Dialog.start(STORY.rescueStart, () => {
                const p = game.player, R = game.rescue;
                game.cinematic = true;
                R.step = 'net'; R.t = 0;
                R.net = { x: p.x, y: p.y };
                Sound.play('whoosh');
                // the riot squad surrounds you!
                for (let i = 0; i < 4; i++) {
                    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
                    const g = new RiotGuard(clamp(p.x + Math.cos(a) * 110, A.x1 + 30, A.x2 - 30), clamp(p.y + Math.sin(a) * 100, A.y1 + 30, A.y2 - 30));
                    g.facing = a + Math.PI; g.aggro = true;
                    poof(g.x, g.y, 0.6);
                    game.enemies.push(g);
                }
            });
        },

        updateRescue(game, dt) {
            const R = game.rescue, L = game.level, p = game.player;
            if (!game.cinematic) return;
            R.t += dt;
            p.invuln = Math.max(p.invuln, 0.5);
            switch (R.step) {
                case 'net':
                    if (R.t > 1.6) { R.step = 'rumble'; R.t = 0; game.focus = tilesCenter(game.doors.w); Sound.play('rumble'); FloatText.add(p.x, p.y - 70, '*RUMBLE RUMBLE*', '#ffffff', 18); }
                    break;
                case 'rumble':
                    game.shake = Math.max(game.shake, 3 + R.t * 6);
                    if (Math.random() < dt * 10) { const w = pick(game.doors.w); dust((w.tx + 0.5) * TILE, (w.ty + 1) * TILE, 3); }
                    if (R.t > 1.6) {
                        // CRASH! Something smashes through the wall!
                        setTiles(L, game.doors.w, 'E');
                        for (const w of game.doors.w) { dust((w.tx + 0.5) * TILE, (w.ty + 0.5) * TILE, 12); boltPoof((w.tx + 0.5) * TILE, (w.ty + 0.5) * TILE, 0.8); }
                        Sound.play('crash');
                        game.shake = 20;
                        const c = tilesCenter(game.doors.w);
                        game.megacop = new MegaCopCameo(c.x, c.y - 40, L.arena.y1 + 140);
                        game.npcs.push(game.megacop); game.focus = game.megacop;
                        R.step = 'enter'; R.t = 0;
                    }
                    break;
                case 'enter':
                    if (game.megacop.state === 'stand') {
                        // STOMP! Everybody gets dizzy. The net rips right off.
                        Sound.play('thud'); Sound.play('powerup');
                        game.shake = 16;
                        const m = game.megacop;
                        dust(m.x, m.y + 50, 24);
                        for (const e of game.enemies) if (e.isGuard && !e.dizzy) e.die(game);
                        game.chief.sitting = true;
                        if (R.net) sparkleBurst(R.net.x, R.net.y, '#ffffff', 20);
                        R.net = null;
                        R.step = 'talk'; R.t = 0;
                    }
                    break;
                case 'talk':
                    if (R.t > 0.9) {
                        R.step = 'talking';
                        Dialog.start(STORY.rescueTalk, () => { game.megacop.state = 'leave'; R.step = 'leave'; R.t = 0; });
                    }
                    break;
                case 'leave':
                    if (game.megacop.done || R.t > 7) {
                        game.focus = null;
                        game.npcs = game.npcs.filter((n) => n !== game.megacop);
                        R.step = 'done';
                        Dialog.start(STORY.afterRescue, () => {
                            game.cinematic = false;
                            game.escapeOpen = true;
                            game.bossFight = false;
                            game.bossDefeated = true;
                            game.checkpoint = null;
                            game.dropLoot(game.chief);
                            Sound.play('win');
                            game.showBanner('ESCAPE!', 'Go through the hole in the wall!', 3);
                        });
                    }
                    break;
            }
        },

        onFinish(game) {
            const p = game.progress;
            p.sparkyJailed = false;
            if (!p.party.includes('dana')) p.party.push('dana');
        },

        drawGround(ctx, game) { if (game.bossFight) game.chief.drawGround(ctx, game.time); },

        drawAbove(ctx, game) {
            const R = game.rescue;
            if (!R || !R.net) return;
            // the STUN NET (it drops down on top of you)
            const k = Math.min(1, R.t / 0.4), p = game.player;
            const r = 46, y = R.net.y - 120 * (1 - k);
            ctx.save();
            ctx.globalAlpha = 0.85;
            ctx.beginPath(); ctx.arc(R.net.x, y, r, 0, Math.PI * 2); ctx.clip();
            ctx.strokeStyle = '#d8dde6'; ctx.lineWidth = 2;
            for (let i = -r * 2; i < r * 2; i += 10) {
                ctx.beginPath(); ctx.moveTo(R.net.x + i, y - r); ctx.lineTo(R.net.x + i + r * 2, y + r); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(R.net.x + i + r * 2, y - r); ctx.lineTo(R.net.x + i, y + r); ctx.stroke();
            }
            ctx.restore();
            ctx.strokeStyle = '#9be7ff'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(R.net.x, y, r, 0, Math.PI * 2); ctx.stroke();
            if (k >= 1 && Math.random() < 0.3) sparkleBurst(p.x + rand(-30, 30), p.y + rand(-30, 30), '#9be7ff', 1);
        },

        goal(game) {
            if (game.escapeOpen) return 'Escape through the hole in the wall!';
            if (game.bossFight) return 'Get past Chief Brickley!';
            if (game.sparkyFree) return 'Get out through the yard!';
            if (game.hasKey) return `Unlock ${SETTINGS.dogName}'s cell!`;
            if (game.danaJoined) return `Get the JAIL KEY from ${SETTINGS.wardenName}!`;
            if (game.turretsOff) return 'Find a way into the cell block...';
            return `Sneak in and find ${SETTINGS.dogName}!`;
        },

        drawHud(ctx, game) {
            const C = game.chief, W = game.warden;
            if (game.bossFight && !game.rescue) drawBossBar(ctx, 'CHIEF BRICKLEY  (he\'s not a bad guy...)', C.hp, C.maxHp, '#7fa8ff');
            else if (W && !W.dizzy && W.aggro) drawBossBar(ctx, SETTINGS.wardenName, W.hp, W.maxHp, '#ffb347');
            if (game.cinematic || game.bossFight) return;
            // arrows that point where to go next
            const key = game.pickups.find((k) => k.type === 'key');
            if (game.escapeOpen) drawPointer(ctx, game, tilesCenter(game.doors.w), 'Escape!', '#b6ff9e');
            else if (game.sparkyFree && !game.bossFight) drawPointer(ctx, game, tilesCenter(game.doors.Y), 'Yard', '#ffe066');
            else if (game.hasKey && !game.sparkyFree) drawPointer(ctx, game, game.cellSpot, SETTINGS.dogName, '#ffb347');
            else if (key) drawPointer(ctx, game, key, 'KEY', '#ffe066');
            else if (game.danaJoined && W && !W.dizzy) drawPointer(ctx, game, W, 'Warden', '#ffb347');
            else if (game.turretsOff && !game.danaJoined) {
                const d = game.npcs.find((n) => n.who === 'dana');
                if (d) drawPointer(ctx, game, d, '?', '#9be7ff');
            }
        },

        win(game) {
            return {
                title: `${SETTINGS.dogName.toUpperCase()} IS FREE!`,
                lines: [
                    ['You broke out of Cinder City Jail. You\'re OUTLAWS now!', '#b6ff9e', 22],
                    [game.timeText(), '#ffffff', 22],
                    [`${SETTINGS.robotName} stomped off... where is it going?`, '#7fd3ff', 18],
                ],
            };
        },
    },

    // ========================================================
    // THE DRIPPY CAVES (first stop in the Secret Tunnels)
    //   1. fight through the slimy caves
    //   2. find Slimy Steve stuck to the ceiling. He joins you!
    //   3. Steve slurps up his slime wall... the boss door is open
    //   4. THE EVIL FACE
    caves: {
        node: 'caves',
        map: 'tunnels',
        look: 'cave',
        winStory: 'cavesAfter',

        setup(game) {
            const L = game.level = new Level(CAVES_1, CAVE_THEME);
            L.doorLocked = false;
            game.lizardJoined = game.progress.party.includes('lizard');
            game.bossFight = false; game.bossDefeated = false;
            game.rubbleSpots = [];
            game.curtain = findTiles(L, 'm');
            for (const m of L.monsterSpawns) {
                switch (m.kind) {
                    case 'g': game.enemies.push(new Glooblet(m.x, m.y)); break;
                    case 'z': game.enemies.push(new Zipwing(m.x, m.y)); break;
                    case 's': game.enemies.push(new SlimeSpitter(m.x, m.y)); break;
                    case 'Z': if (!game.lizardJoined) game.npcs.push(new StuckLizard(m.x, m.y)); break;
                    case '*': game.rubbleSpots.push({ x: m.x, y: m.y }); break;
                }
            }
            game.pickups = L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
            if (game.lizardJoined) setTiles(L, game.curtain, '.');
            this.makeFace(game);
        },

        makeFace(game) {
            const A = game.level.arena;
            game.face = new EvilFace((A.x1 + A.x2) / 2, A.y1 + 100, A);
            game.enemies.push(game.face);
        },

        onEnter(game) {
            const banner = () => game.showBanner('THE DRIPPY CAVES', 'Something is calling for help...', 3);
            if (!game.progress.seen.cavesArrive) {
                game.progress.seen.cavesArrive = true;
                Dialog.start(STORY.cavesArrive, banner);
            } else banner();
        },

        // Lost to the Face? Start again right outside its door.
        retry(game) {
            if (game.checkpoint !== 'boss') return false;
            const L = game.level, old = game.player;
            game.makeHero(L.doorCheckpoint.y < L.arena.y2 ? { x: L.doorCheckpoint.x, y: L.arena.y2 + TILE * 3.5 } : L.doorCheckpoint);
            game.player.special = old.special;
            for (const a of game.allies) a.teleportTo(game.player);
            game.enemies = game.enemies.filter((e) => e !== game.face && !L.inArena(e.x, e.y));
            this.makeFace(game);
            game.shots = [];
            L.doorLocked = false;
            game.bossFight = false;
            Particles.list = []; FloatText.list = [];
            game.snapCamera();
            game.state = 'play';
            game.showBanner('TRY AGAIN!', 'The Face is waiting...', 2.5);
            return true;
        },

        // when the Face gets angry, rocks fall from the ceiling and the cave changes!
        dropRubble(game) {
            const L = game.level, p = game.player;
            for (const r of game.rubbleSpots) {
                const busy = [p, game.dog, ...game.allies].some((w) => Math.hypot(w.x - r.x, w.y - r.y) < 50);
                if (busy) continue;
                L.tiles[Math.floor(r.y / TILE)][Math.floor(r.x / TILE)] = 'o';
                dust(r.x, r.y, 14);
                poof(r.x, r.y - 20, 0.6, ['#9aa0aa', '#c9d6c0']);
            }
            Sound.play('crash');
            game.showBanner('THE CAVE IS CRUMBLING!', 'Rocks are falling from the ceiling!', 2.5);
        },

        update(game, dt) {
            const L = game.level, p = game.player, F = game.face;
            if (L.tileAt(p.x, p.y) === '~') p.slowT = 0.15;

            // talk to Steve
            game.prompt = null;
            const steve = game.npcs.find((n) => n instanceof StuckLizard);
            if (steve && dist(steve, p) < steve.talkRange) {
                game.prompt = { x: steve.x, y: steve.y - 90, text: 'ENTER = help him down!' };
                if (Input.hit('enter')) Dialog.start(STORY.meetLizard, () => this.lizardJoins(game, steve));
            }

            // into the boss cave
            if (!game.bossFight && !game.bossDefeated && L.inArena(p.x, p.y, p.r + 2)) {
                game.bossFight = true;
                game.checkpoint = 'boss';
                L.doorLocked = true;
                if (!L.inArena(game.dog.x, game.dog.y)) { game.dog.x = p.x - 30; game.dog.y = p.y + 10; }
                for (const a of game.allies) if (!L.inArena(a.x, a.y)) { a.x = p.x + 30; a.y = p.y + 10; }
                game.shake = 10;
                Dialog.start(STORY.faceBoss, () => F.wake());
            }
            // the Face crumbles!
            if (game.bossFight && F.crumbled && !game.bossDefeated) {
                game.bossDefeated = true;
                game.bossFight = false;
                for (const e of game.enemies) if (!e.dead && e !== F) { e.dead = true; poof(e.x, e.y, 0.6); }
                game.dropLoot(F);
                F.dead = true;
                Sound.play('win');
                Dialog.start(STORY.faceDefeated, () => { L.doorLocked = false; game.winTimer = 1; });
            }
            if (game.bossDefeated && game.winTimer > 0) {
                game.winTimer -= dt;
                if (game.winTimer <= 0) game.areaComplete();
            }
        },

        lizardJoins(game, steve) {
            game.npcs = game.npcs.filter((n) => n !== steve);
            poof(steve.x, steve.y - 30, 0.6, ['#8ff07a', '#ffffff', '#59d14f']);
            const s = makeAlly('lizard', steve.x, steve.y, game.allies.length);
            game.allies.push(s);
            game.lizardJoined = true;
            Sound.play('freed');
            game.showBanner(`${SETTINGS.lizardName.toUpperCase()} JOINED YOUR PARTY!`, 'Press R for his TONGUE GRAB', 3.5);
            // he slurps up his own slime wall. Gross. Helpful, but gross.
            const c = tilesCenter(game.curtain);
            FloatText.add(c.x, c.y - 30, '*SLUUUURP*', '#b6ff9e', 22);
            FloatText.add(s.x, s.y - 60, 'Mmm. Tastes like me.', '#b6ff9e', 14);
            for (const t of game.curtain) poof((t.tx + 0.5) * TILE, (t.ty + 0.5) * TILE, 0.6, ['#8ff07a', '#59d14f']);
            setTiles(game.level, game.curtain, '.');
            Sound.play('tongue');
        },

        onFinish(game) {
            if (!game.progress.party.includes('lizard')) game.progress.party.push('lizard');
        },

        gateHint(game) { return game.lizardJoined && !game.bossFight && !game.bossDefeated; },

        // during the boss fight the camera shows the whole cave, so you can SEE the Face
        cameraTarget(game) {
            if (!game.bossFight) return null;
            const A = game.level.arena;
            return { x: clamp(game.player.x - VIEW_W / 2, A.x1 - TILE, A.x2 + TILE - VIEW_W), y: 0 };
        },

        drawGround(ctx, game) { if (game.face && !game.face.dead) game.face.drawGround(ctx, game.time); },
        drawAbove(ctx, game) { if (game.face && !game.face.dead && game.bossFight) game.face.drawAbove(ctx, game, game.time); },

        goal(game) {
            if (game.bossDefeated) return 'You did it!';
            if (game.bossFight) return 'Defeat THE EVIL FACE!';
            if (game.lizardJoined) return 'The slime wall is gone. Go north!';
            return 'Someone is yelling for help...';
        },

        drawHud(ctx, game) {
            const F = game.face;
            if (game.bossFight && !F.crumbled) drawBossBar(ctx, 'THE EVIL FACE', F.hp, F.maxHp, F.phase >= 3 ? '#ff9f1c' : '#8fd18a');
            if (game.bossFight || game.bossDefeated) return;
            const steve = game.npcs.find((n) => n instanceof StuckLizard);
            if (steve) drawPointer(ctx, game, steve, 'HELP!', '#b6ff9e');
            else drawPointer(ctx, game, tilesCenter(game.level.doors), 'Boss', '#ffe066');
        },

        win(game) {
            return {
                title: 'THE DRIPPY CAVES ARE CLEAR!',
                lines: [
                    ['The Evil Face crumbled into a thousand pieces.', '#b6ff9e', 22],
                    [game.timeText(), '#ffffff', 22],
                    [`"The master will rise..." ...who is the master?`, '#d38bff', 18],
                ],
            };
        },
    },
    // The Shivering Dark (scary_cave.js) and The Rumbly Caverns (tail_cave.js)
    scary: SCARY_AREA,
    tailcave: TAIL_AREA,
    // THE OPEN WORLD (wide_open.js)
    wideopen: WIDE_AREA,
    inn: INN_AREA,
    mountain: MOUNT_AREA,
    hollow: HOLLOW_AREA,
    snowinn: SNOWINN_AREA,
    clockville: CLOCK_AREA,
    clockshop: CLOCKSHOP_AREA,
    lowroad: LOW_AREA,
    grincave: GRIN_AREA,
    harbor: HARBOR_AREA,
    warehouse: WARE_AREA,
    reef: REEF_AREA,
    coast: COAST_AREA,
    resort: RESORT_AREA,
    studio: STUDIO_AREA,
    reaper: REAPER_AREA,
    backway: BACK_AREA,
    hush: HUSH_AREA,
    quiet: QUIET_AREA,
    stairs: STAIRS_AREA,
    granny: GRANNY_AREA,
    flashback: FLASH_AREA,
    roots: ROOTS_AREA,
    factory: FACTORY_AREA,
    capital: CAPITAL_AREA,
    rooftop: ROOF_AREA,
    train: TRAIN_AREA,
    club: CLUB_AREA,
    crack: CRACK_AREA,
    timecrack: TIME_AREA,
    past: PAST_AREA,
    corewalk: CORE_AREA,
    home: HOME_AREA,
};
