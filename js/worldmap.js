// ============================================================
//  WORLDMAP.JS - the World Map, old-school style!
//
//  Walk along the paths with the arrow keys and press ENTER
//  to go into a place. The top half is the burning surface,
//  the bottom half is underground where everyone is hiding.
//
//  To add a new place: add it to MAP_NODES, then connect it
//  with a path in MAP_PATHS. (Someday: an AIRSHIP!)
// ============================================================

const MAP_GROUND_Y = 300;    // where the surface is

const MAP_NODES = {
    home:    { name: 'Underground Home', x: 150, y: 500, icon: 'home',
               desc: 'Granny Tunnels and the shelter. Press ENTER to talk.' },
    dungeon: { name: 'The Deep Dungeon', x: 420, y: 560, icon: 'cave', area: 'dungeon',
               desc: 'Monsters, crystals, and KING CROAKUS.' },
    city:    { name: 'Cinder City', x: 640, y: 225, icon: 'city', area: 'city', needs: 'dungeon',
               desc: 'A burning city full of robbers, police... and Shades.' },
    hq:      { name: 'Police HQ', x: 860, y: 140, icon: 'hq', area: 'hq', needs: 'city',
               desc: 'Taken over by robots, Shades... and something HUGE.' },
    jail:    { name: 'Cinder City Jail', x: 880, y: 262, icon: 'jail', area: 'jail', needs: 'hq',
               desc: 'Guards, laser turrets, and a Warden with a BIG key.' },
    // secret places only show up on the map once you find out about them
    backtunnel: { name: 'The Back Tunnel', x: 70, y: 410, icon: 'tunnel', secret: 'grannyShun',
                  desc: 'Granny\'s secret meeting spot. Shhh!' },
    tunnels: { name: 'The Secret Tunnels', x: 300, y: 400, icon: 'tunnelDeep', secret: 'carePackage', toMap: 'tunnels', toNode: 'entrance',
               desc: 'Granny\'s grandpa dug these. Press ENTER to go down!' },
};

// each path: [from, to, [the bendy points in between]]
const MAP_PATHS = [
    ['home', 'dungeon', [[280, 500], [300, 560]]],
    ['dungeon', 'city', [[590, 560], [590, 320], [610, 275]]],
    ['city', 'hq', [[760, 225], [780, 150]]],
    ['hq', 'jail', [[905, 200]]],
    ['home', 'backtunnel', [[110, 450]]],
    ['backtunnel', 'tunnels', [[70, 360], [300, 360]]],
];

// ---------- THE TUNNEL MAP: three caves between you and the way out ----------
const TUNNEL_NODES = {
    entrance: { name: 'Tunnel Entrance', x: 110, y: 520, icon: 'exitUp', toMap: 'surface', toNode: 'tunnels',
                desc: 'Climb back up to the surface (and Granny).' },
    caves:    { name: 'The Drippy Caves', x: 300, y: 470, icon: 'slime', area: 'caves',
                desc: 'Cave 1 of 3. Green, gooey, and drippy. Someone is yelling for help...' },
    scary:    { name: 'The Shivering Dark', x: 500, y: 320, icon: 'dark', area: 'scary', needs: 'caves',
                desc: 'Cave 2 of 3. So dark that even Granny won\'t go in.' },
    tailcave: { name: 'The Rumbly Caverns', x: 720, y: 470, icon: 'tail', area: 'tailcave', needs: 'scary',
                desc: 'Cave 3 of 3. Something in the ceiling is SNORING.' },
    exit:     { name: 'The Way Out', x: 870, y: 230, icon: 'exitOut', needs: 'tailcave',
                desc: 'Up through Uncle Doug\'s nap hole... into THE WIDE OPEN! Press ENTER.' },
};
// a path can have a STORY BEAT: a little scene that plays the first time you walk it
const TUNNEL_PATHS = [
    ['entrance', 'caves', [[200, 520], [240, 470]]],
    ['caves', 'scary', [[380, 430], [430, 340]], 'beatCarving'],
    ['scary', 'tailcave', [[600, 320], [680, 400]], 'beatSnore'],
    ['tailcave', 'exit', [[820, 470], [870, 340]]],
];

// every World Map in the game
const MAPS = {
    surface: { nodes: MAP_NODES, paths: MAP_PATHS },
    tunnels: { nodes: TUNNEL_NODES, paths: TUNNEL_PATHS },
};

const WorldMap = {
    at: 'home',
    walk: null,     // when walking: { pts, i, to }
    x: 0, y: 0,
    facing: 0,
    walkT: 0,
    msg: null,
    mapId: 'surface',
    get nodes() { return MAPS[this.mapId].nodes; },
    get paths() { return MAPS[this.mapId].paths; },

    enter(game) {
        this.mapId = MAPS[game.progress.mapId] ? game.progress.mapId : 'surface';
        this.at = game.progress.mapNode || 'home';
        if (!this.nodes[this.at] && this.mapId === 'tunnels') this.at = 'caves';    // (old saves: those places moved)
        if (!this.nodes[this.at]) { this.mapId = 'surface'; this.at = 'home'; }
        this.x = this.nodes[this.at].x; this.y = this.nodes[this.at].y;
        this.walk = null;
        if (!this.dog) { this.dog = new Dog(this.x - 20, this.y); this.hero = new Player(0, 0); }
        this.dog.x = this.x - 20; this.dog.y = this.y;
    },

    unlocked(id, game) {
        const n = this.nodes[id];
        if (this.hidden(id, game)) return false;
        return !n.needs || game.progress.done[n.needs] || SETTINGS.unlockEverything;
    },

    // secret places stay invisible until you learn about them
    hidden(id, game) {
        const n = this.nodes[id];
        return !!n.secret && !game.progress.seen[n.secret] && !SETTINGS.unlockEverything;
    },

    update(dt, game) {
        this.walkT += dt;
        if (this.msg) { this.msg.t -= dt; if (this.msg.t <= 0) this.msg = null; }

        if (this.walk) {
            // walking along the path, point by point
            const w = this.walk;
            let step = 240 * dt;
            while (step > 0 && w.i < w.pts.length) {
                const [tx, ty] = w.pts[w.i];
                const d = Math.hypot(tx - this.x, ty - this.y);
                if (d > 0.01) this.facing = Math.atan2(ty - this.y, tx - this.x);
                if (d <= step) { this.x = tx; this.y = ty; step -= d; w.i++; }
                else { this.x += (tx - this.x) / d * step; this.y += (ty - this.y) / d * step; step = 0; }
                // halfway down a path with a story beat? Stop and watch the little scene.
                if (w.beat && w.i >= Math.ceil(w.pts.length / 2) && !game.progress.seen[w.beat]) {
                    game.progress.seen[w.beat] = true;
                    this.playBeat(game, w.beat);
                    break;
                }
            }
            if (w.i >= w.pts.length) {
                this.at = w.to; this.walk = null;
                game.progress.mapNode = this.at;
                Sound.play('select');
            }
        } else {
            let dx = 0, dy = 0;
            if (Input.hit('arrowleft', 'a')) dx = -1;
            else if (Input.hit('arrowright', 'd')) dx = 1;
            else if (Input.hit('arrowup', 'w')) dy = -1;
            else if (Input.hit('arrowdown', 's')) dy = 1;
            if (dx || dy) this.tryWalk(dx, dy, game);
            if (Input.hit('enter', ' ')) this.enterPlace(game);
            if (Input.hit('c')) game.openPicker(false);
            if (Input.hit('t')) this.fastTravel(game);
        }
        // the dog trots along behind you
        const d = this.dog;
        const tx = this.x - Math.cos(this.facing) * 22, ty = this.y - Math.sin(this.facing) * 14;
        d.moving = Math.hypot(tx - d.x, ty - d.y) > 3;
        if (d.moving) { d.facing = Math.atan2(ty - d.y, tx - d.x); d.walkT += dt; }
        d.x += (tx - d.x) * Math.min(1, dt * 8); d.y += (ty - d.y) * Math.min(1, dt * 8);
    },

    // find the path that goes the way you pressed
    tryWalk(dx, dy, game) {
        let best = null, bestScore = 0.35;
        for (const [a, b, via, beat] of this.paths) {
            let pts, to;
            if (a === this.at) { pts = [...via, [this.nodes[b].x, this.nodes[b].y]]; to = b; }
            else if (b === this.at) { pts = [...via].reverse().concat([[this.nodes[a].x, this.nodes[a].y]]); to = a; }
            else continue;
            if (this.hidden(to, game)) continue;
            const [fx, fy] = pts[0];
            const len = Math.hypot(fx - this.x, fy - this.y) || 1;
            const score = ((fx - this.x) * dx + (fy - this.y) * dy) / len;
            if (score > bestScore) { bestScore = score; best = { pts, to, beat }; }
        }
        if (!best) return;
        if (!this.unlocked(best.to, game)) {
            const need = this.nodes[this.nodes[best.to].needs];
            this.msg = { text: `Locked! Beat ${need.name} first.`, t: 2.2 };
            Sound.play('nope');
            return;
        }
        this.walk = { pts: best.pts, i: 0, to: best.to, beat: best.beat };
    },

    playBeat(game, beat) {
        Dialog.start(STORY[beat], () => {
            if (beat === 'beatCarving') readCarvingDone(game, 'carving1');
            game.save();
        });
    },

    // FAST TRAVEL (once you're out of the caves): T zips you to Granny's Back Tunnel
    // to check your mail... and T again from there zips you back to The Way Out.
    canFastTravel(game) { return !!game.progress.seen.caveFinale; },
    fastTravel(game) {
        if (!this.canFastTravel(game)) return;
        const back = this.mapId === 'surface' && this.at === 'backtunnel';
        if (back) this.switchMap(game, 'tunnels', 'exit');
        else this.switchMap(game, 'surface', 'backtunnel');
        this.msg = { text: back ? 'Fast travel: back to The Way Out!' : 'Fast travel: Granny\'s Back Tunnel! (Check your mail!)', t: 2.5 };
        Sound.play('whoosh');
    },

    // go down into the tunnels (or back up to the surface)
    switchMap(game, mapId, node) {
        const p = game.progress;
        Sound.play('gate');
        p.mapId = mapId; p.mapNode = node;
        this.enter(game);
        game.save();
        if (mapId === 'tunnels' && !p.seen.tunnelsArrive) {
            p.seen.tunnelsArrive = true;
            Dialog.start(STORY.tunnelsArrive);
        }
    },

    enterPlace(game) {
        const n = this.nodes[this.at];
        const p = game.progress;
        if (n.toMap) { this.switchMap(game, n.toMap, n.toNode); return; }
        if (n.icon === 'exitOut') {
            // THE OPEN WORLD starts here!
            if (!p.seen.caveFinale) {
                // Uncle Doug sees you off first
                const sendoff = p.seen.dougSendoff ? [] : STORY.dougSendoff;
                p.seen.dougSendoff = true;
                Dialog.start([...sendoff, ...STORY.caveFinale], () => {
                    p.seen.caveFinale = true;
                    game.save();
                    Sound.play('gate');
                    game.enterArea('wideopen');
                });
            } else { Sound.play('gate'); game.enterArea('wideopen'); }
            return;
        }
        if (n.icon === 'home' && p.seen.lakeCamp && !p.done.granny) { Dialog.start(STORY.homeRaid); return; }
        if (n.icon === 'home' && p.done.ending) { Sound.play('gate'); game.enterArea('home'); return; }      // (after the ending, home is up in the sunshine)
        if (n.icon === 'home') {
            if (p.done.jail && !p.seen.grannyShun) {
                // in front of everybody, Granny has to pretend she doesn't like outlaws...
                Dialog.start(STORY.grannyShun, () => {
                    p.seen.grannyShun = true;
                    game.save();
                    this.msg = { text: 'The BACK TUNNEL is on the map now!', t: 3 };
                });
            } else if (p.done.granny && !p.done.capital) {
                Sound.play('gate'); game.enterArea('granny', 'home');          // Granny's house is HERE, in the Underground Home
            } else if (p.seen.lakeCamp && !p.done.granny) {
                // SAVE GRANNY! (her house, in the Underground Home)
                if (!p.seen.helpLetter) Dialog.start(STORY.helpLetter, () => { p.seen.helpLetter = true; game.save(); Sound.play('gate'); game.enterArea('granny'); });
                else { Sound.play('gate'); game.enterArea('granny'); }
            } else if (p.done.jail) Dialog.start(STORY.grannyCold);
            else if (p.sparkyJailed) Dialog.start(STORY.grannyJail);
            else Dialog.start(p.done.hq ? STORY.grannyAfterHq : p.done.city ? STORY.grannyAfterCity : p.done.dungeon ? STORY.grannyAfterDungeon : STORY.granny);
        } else if (n.icon === 'tunnel' && p.done.granny && !p.done.capital) {
            this.msg = { text: "Granny's house is in the UNDERGROUND HOME. Her giant mushroom is there!", t: 4 };
        } else if (n.icon === 'tunnel' && p.seen.lakeCamp && !p.done.granny) {
            // the basket's knocked over... she's in trouble. (Her house is in the Underground Home.)
            // ...so you RUN: straight to the Underground Home, and to her house
            const go = () => { p.mapNode = 'home'; this.at = 'home'; game.save(); Sound.play('gate'); game.enterArea('granny'); };
            if (!p.seen.helpLetter) Dialog.start(STORY.helpLetter, () => { p.seen.helpLetter = true; go(); });
            else go();
        } else if (n.icon === 'tunnel') {
            // ...but in secret, she helps you!
            if (!p.seen.carePackage) {
                Dialog.start(STORY.carePackage, () => {
                    p.seen.carePackage = true;
                    p.seen.grannyNoteCaves = true;   // she told you in person, so no letter needed
                    p.soup = Math.max(p.soup, 3);
                    game.save();
                    this.msg = { text: 'The SECRET TUNNELS are on the map now!', t: 3 };
                });
            } else if (!p.seen.grannyNoteCaves) {
                // Granny's first letter: the three caves
                Dialog.start(STORY.grannyNoteCaves, () => { p.seen.grannyNoteCaves = true; p.soup = Math.max(p.soup, 3); game.save(); Sound.play('heart'); });
            } else if (p.seen.caveFinale && !p.seen.grannyNoteMountain) {
                // Granny's next letter: an old friend in the mountains...
                Dialog.start(STORY.grannyNoteMountain, () => {
                    p.seen.grannyNoteMountain = true; p.soup = Math.max(p.soup, 3); game.save(); Sound.play('heart');
                    this.msg = { text: 'Press T to zip back to the Wide Open. Then head NORTH!', t: 4 };
                });
            } else if (this.newLetter(p)) {
                // Granny's next letter
                const L = this.newLetter(p);
                Dialog.start(STORY[L.story], () => { p.seen[L.story] = true; if (L.soup) { p.soup = Math.max(p.soup, 3); Sound.play('heart'); } game.save(); });
            } else if (p.soup < 3) {
                Dialog.start(STORY.backTunnelSoup, () => { p.soup = 3; game.save(); Sound.play('heart'); });
            } else Dialog.start(STORY.backTunnelEmpty);
        } else if (n.soon) {
            Dialog.start(STORY[n.story || 'comingSoon']);
        } else if (n.area) {
            Sound.play('gate');
            game.enterArea(n.area);
        }
    },

    // Granny's letters, in order. Each one shows up after a big adventure.
    LETTERS: [
        { story: 'grannyNoteMountain', when: (p) => p.seen.caveFinale },
        { story: 'grannyNoteClock', when: (p) => p.done.mountain, soup: true },                            // (no nudge: just a nice surprise)
        { story: 'grannyNoteHarbor', when: (p) => p.done.clockville, nudge: 'nudgeFriend' },
        { story: 'grannyNoteResort', when: (p) => p.done.harbor },                             // (no nudge)
        { story: 'grannyNoteTV', when: (p) => p.done.resort, nudge: 'nudgeRoots', soup: true },
        // (story-essential, like the first letter: after the walkie-talkie hears a squad is coming for Granny,
        //  the back tunnel just says "HELP!" ...and that starts SAVE GRANNY. See enterPlace.)
    ],
    // is there a letter from Granny waiting in the back tunnel?
    newLetter(p) {
        if (!p || !p.seen || !p.seen.carePackage) return null;
        return this.LETTERS.find((L) => !p.seen[L.story] && L.when(p)) || null;
    },

    // ---------- DRAWING ----------
    draw(ctx, game, time) {
        if (this.mapId === 'tunnels') this.drawTunnelBg(ctx, time);
        else this.drawSurfaceBg(ctx, time);

        // the paths
        for (const [a, b, via] of this.paths) {
            if (this.hidden(a, game) || this.hidden(b, game)) continue;
            const pts = [[this.nodes[a].x, this.nodes[a].y], ...via, [this.nodes[b].x, this.nodes[b].y]];
            const open = this.unlocked(b, game) && this.unlocked(a, game);
            ctx.lineCap = 'round'; ctx.lineJoin = 'round';
            ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 22;
            ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
            ctx.strokeStyle = open ? '#8a6a4a' : '#4a3e36'; ctx.lineWidth = 12;
            ctx.stroke();
            ctx.setLineDash([2, 14]); ctx.strokeStyle = open ? '#ffe9b0' : '#6a5e56'; ctx.lineWidth = 5;
            ctx.stroke(); ctx.setLineDash([]);
        }

        // the places
        for (const [id, n] of Object.entries(this.nodes)) if (!this.hidden(id, game)) this.drawNode(ctx, id, n, game, time);

        // you + the dog
        const h = this.hero;
        h.look = game.progress.look; h.moving = !!this.walk; h.walkT = this.walkT;
        h.facing = this.walk ? this.facing : Math.PI / 2;
        h.weaponId = game.progress.weapon;
        const bob = this.walk ? 0 : Math.sin(time * 3) * 1.5;
        // your party walks behind you (Dana trails the dog)
        if (game.progress.party.includes('dana')) {
            const d = this.dog;
            if (!this.friend) this.friend = { x: d.x - 16, y: d.y };
            const fx = d.x - Math.cos(this.facing) * 20, fy = d.y - Math.sin(this.facing) * 12;
            const moving = Math.hypot(fx - this.friend.x, fy - this.friend.y) > 3;
            this.friend.x += (fx - this.friend.x) * 0.12; this.friend.y += (fy - this.friend.y) * 0.12;
            ctx.save(); ctx.translate(this.friend.x, this.friend.y - 12); ctx.scale(1.25, 1.25);
            drawPerson(ctx, 0, 0, SPEAKERS.dana.look, { facing: moving ? this.facing : Math.PI / 2, moving, walkT: this.walkT });
            ctx.restore();
        }
        if (!game.progress.sparkyJailed) drawScaled(ctx, this.dog, this.dog.x, this.dog.y - 6, 1.2, time);
        drawScaled(ctx, h, this.x, this.y - 14 + bob, 1.4, time);

        // the info box at the top
        const n = this.nodes[this.at];
        rrect(ctx, VIEW_W / 2 - 240, 10, 480, 62, 12, 'rgba(10,5,15,0.75)');
        outlinedText(ctx, this.walk ? '...' : n.name, VIEW_W / 2, 32, 22, '#ffe066');
        if (!this.walk) outlinedText(ctx, Dialog.fill(n.desc), VIEW_W / 2, 56, 14, '#ffffff');

        // coins
        circle(ctx, VIEW_W - 110, 100, 10, '#ffd23f'); circle(ctx, VIEW_W - 110, 100, 6, '#f0b400');
        outlinedText(ctx, `x ${game.progress.coins}`, VIEW_W - 94, 101, 20, '#ffe066', 'left');

        if (this.msg) outlinedText(ctx, this.msg.text, VIEW_W / 2, 100, 20, '#ff8fa3');
        outlinedText(ctx, 'ARROWS = walk     ENTER = go in     C = change your look' + (this.canFastTravel(game) ? '     T = fast travel' : ''), VIEW_W / 2, VIEW_H - 16, 14, '#d8d0e8');
    },

    drawSurfaceBg(ctx, time) {
        // the burning sky
        const sky = ctx.createLinearGradient(0, 0, 0, MAP_GROUND_Y);
        sky.addColorStop(0, '#2a0c0a'); sky.addColorStop(0.6, '#6a1e10'); sky.addColorStop(1, '#c2461c');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, VIEW_W, MAP_GROUND_Y);
        // flames along the horizon
        for (let x = 0; x <= VIEW_W; x += 24) {
            const h = 18 + Math.sin(x * 0.07 + time * 3) * 8 + Math.sin(x * 0.19 + time * 5) * 5;
            ctx.fillStyle = 'rgba(255,140,40,0.35)';
            ctx.beginPath(); ctx.moveTo(x - 16, MAP_GROUND_Y); ctx.lineTo(x, MAP_GROUND_Y - h); ctx.lineTo(x + 16, MAP_GROUND_Y); ctx.fill();
        }
        // the scorched surface
        ctx.fillStyle = '#3b2a22';
        ctx.beginPath(); ctx.moveTo(0, MAP_GROUND_Y);
        for (let x = 0; x <= VIEW_W; x += 40) ctx.lineTo(x, MAP_GROUND_Y - 8 - Math.sin(x * 0.05) * 6);
        ctx.lineTo(VIEW_W, MAP_GROUND_Y + 10); ctx.lineTo(0, MAP_GROUND_Y + 10); ctx.closePath(); ctx.fill();
        // underground dirt
        const dirt = ctx.createLinearGradient(0, MAP_GROUND_Y, 0, VIEW_H);
        dirt.addColorStop(0, '#3a2a1e'); dirt.addColorStop(1, '#140d0a');
        ctx.fillStyle = dirt; ctx.fillRect(0, MAP_GROUND_Y + 8, VIEW_W, VIEW_H);
        for (let i = 0; i < 70; i++) {
            const h = tileHash(i, 7);
            circle(ctx, h % VIEW_W, MAP_GROUND_Y + 20 + (h >> 10) % (VIEW_H - MAP_GROUND_Y - 20), 2 + h % 4, 'rgba(0,0,0,0.25)');
        }
        outlinedText(ctx, 'THE SURFACE (burning!)', 16, MAP_GROUND_Y - 30, 13, '#ffb38a', 'left');
        outlinedText(ctx, 'UNDERGROUND', 16, MAP_GROUND_Y + 28, 13, '#c9b8d8', 'left');

    },

    // the tunnel world: dark rock, glowing mushrooms, roots, drips
    drawTunnelBg(ctx, time) {
        const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
        g.addColorStop(0, '#3a1a10'); g.addColorStop(0.16, '#1c1a1e'); g.addColorStop(1, '#0a0a0e');
        ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        // the burning surface, far far above
        for (let x = 0; x <= VIEW_W; x += 24) {
            const h = 10 + Math.sin(x * 0.07 + time * 3) * 5;
            ctx.fillStyle = 'rgba(255,140,40,0.3)';
            ctx.beginPath(); ctx.moveTo(x - 14, 92); ctx.lineTo(x, 92 - h); ctx.lineTo(x + 14, 92); ctx.fill();
        }
        ctx.fillStyle = '#2b2026'; ctx.fillRect(0, 92, VIEW_W, 22);
        outlinedText(ctx, 'THE SURFACE (way up there!)', 16, 84, 12, '#ffb38a', 'left');
        // stalactites
        for (let i = 0; i < 30; i++) {
            const h = tileHash(i, 3), x = (i * 33 + h % 20) % VIEW_W, len = 14 + h % 30;
            ctx.fillStyle = '#2b2a30';
            ctx.beginPath(); ctx.moveTo(x - 7, 114); ctx.lineTo(x, 114 + len); ctx.lineTo(x + 7, 114); ctx.fill();
            if (h % 4 === 0) circle(ctx, x, 118 + len + ((time * 40 + h) % 60), 2, 'rgba(140,240,120,0.6)');   // drip!
        }
        // rocks and glowing mushrooms
        for (let i = 0; i < 60; i++) {
            const h = tileHash(i, 11), x = h % VIEW_W, y = 140 + (h >> 10) % (VIEW_H - 160);
            circle(ctx, x, y, 3 + h % 5, 'rgba(0,0,0,0.3)');
            if (h % 5 === 0) {
                const glow = 0.5 + Math.sin(time * 2 + i) * 0.3;
                ctx.globalCompositeOperation = 'lighter';
                circle(ctx, x, y, 14, `rgba(${h % 2 ? '120,255,140' : '120,200,255'},${0.15 * glow})`);
                ctx.globalCompositeOperation = 'source-over';
                ctx.fillStyle = h % 2 ? '#8ff07a' : '#7fd3ff';
                ctx.beginPath(); ctx.arc(x, y, 5, Math.PI, 0); ctx.fill();
            }
        }
        outlinedText(ctx, 'THE SECRET TUNNELS', 16, 140, 13, '#b6ff9e', 'left');
    },

    drawNode(ctx, id, n, game, time) {
        const open = this.unlocked(id, game);
        const done = game.progress.done[n.area];
        const here = this.at === id && !this.walk;
        if (here) {
            ctx.strokeStyle = `rgba(255,224,102,${0.5 + Math.sin(time * 5) * 0.4})`; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(n.x, n.y, 40, 0, Math.PI * 2); ctx.stroke();
        }
        circle(ctx, n.x, n.y, 32, 'rgba(0,0,0,0.5)');
        const x = n.x, y = n.y;
        if (!open || (n.soon && n.icon === 'soon')) {
            circle(ctx, x, y, 28, '#4a3e46');
            if (open) outlinedText(ctx, '?', x, y + 2, 30, '#c9b8d8');
            else {                                   // a padlock
                ctx.strokeStyle = '#c9b8d8'; ctx.lineWidth = 4;
                ctx.beginPath(); ctx.arc(x, y - 4, 8, Math.PI, 0); ctx.stroke();
                rrect(ctx, x - 12, y - 4, 24, 18, 4, '#c9b8d8');
                circle(ctx, x, y + 4, 3, '#4a3e46');
            }
        } else if (n.icon === 'home') {
            circle(ctx, x, y, 28, '#5a3e2a');
            ctx.fillStyle = '#2b1d12';
            ctx.beginPath(); ctx.arc(x, y + 6, 14, Math.PI, 0); ctx.lineTo(x + 14, y + 20); ctx.lineTo(x - 14, y + 20); ctx.fill();
            circle(ctx, x + 18, y - 8, 4, `rgba(255,200,80,${0.7 + Math.sin(time * 4) * 0.3})`);   // lantern
            rrect(ctx, x - 4, y + 4, 8, 16, 2, '#7a4b2a');
        } else if (n.icon === 'cave') {
            circle(ctx, x, y, 28, '#3a3243');
            ellipse(ctx, x, y + 6, 18, 14, '#0d0a10');
            for (const [ox, h] of [[-10, 12], [0, 18], [10, 12]]) {
                ctx.fillStyle = '#7fe3ff';
                ctx.beginPath(); ctx.moveTo(x + ox - 3, y - 8); ctx.lineTo(x + ox, y - 8 - h); ctx.lineTo(x + ox + 3, y - 8); ctx.fill();
            }
        } else if (n.icon === 'city') {
            circle(ctx, x, y, 28, '#6a2a1a');
            const bldg = [[-20, 18, 10], [-8, 28, 12], [6, 22, 10], [17, 14, 7]];
            for (const [ox, h, w] of bldg) { ctx.fillStyle = '#2b2026'; ctx.fillRect(x + ox, y + 16 - h, w, h); }
            for (let i = 0; i < 3; i++) flame(x + rand(-16, 16), y - 6, -Math.PI / 2, 50, 0.6);
        } else if (n.icon === 'hq') {
            circle(ctx, x, y, 28, '#1f3a6b');
            ctx.fillStyle = '#2b2b33'; ctx.fillRect(x - 16, y - 10, 32, 24);
            circle(ctx, x - 6, y - 14, 4, Math.sin(time * 8) > 0 ? '#ff3b3b' : '#3b7bff');
            circle(ctx, x + 6, y - 14, 4, Math.sin(time * 8) > 0 ? '#3b7bff' : '#ff3b3b');
        } else if (n.icon === 'jail') {
            circle(ctx, x, y, 28, '#3a3d44');
            rrect(ctx, x - 16, y - 12, 32, 26, 3, '#6b6e76');
            ctx.fillStyle = '#d9822b'; ctx.fillRect(x - 16, y - 12, 32, 4);
            ctx.fillStyle = '#1b1b22';
            for (let i = 0; i < 4; i++) ctx.fillRect(x - 12 + i * 8, y - 6, 3, 18);
            if (game.progress.sparkyJailed) outlinedText(ctx, '!', x + 22, y - 18, 20, `rgba(255,143,163,${0.6 + Math.sin(time * 6) * 0.4})`);
        } else if (n.icon === 'tunnelDeep') {
            circle(ctx, x, y, 28, '#1b2a22');
            ellipse(ctx, x, y + 4, 18, 14, '#050806');
            ctx.globalCompositeOperation = 'lighter';
            circle(ctx, x, y + 4, 12 + Math.sin(time * 3) * 2, 'rgba(120,255,140,0.25)');
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = '#b6ff9e';
            ctx.beginPath(); ctx.moveTo(x - 7, y - 16); ctx.lineTo(x + 7, y - 16); ctx.lineTo(x, y - 8); ctx.fill();   // "go down" arrow
        } else if (n.icon === 'exitUp') {
            circle(ctx, x, y, 28, '#4a3a2a');
            ctx.fillStyle = '#8a6a4a';
            ctx.fillRect(x - 10, y - 16, 4, 32); ctx.fillRect(x + 6, y - 16, 4, 32);
            for (let i = 0; i < 4; i++) ctx.fillRect(x - 10, y - 12 + i * 8, 20, 3);
            ctx.fillStyle = '#ffe066';
            ctx.beginPath(); ctx.moveTo(x - 8, y - 20); ctx.lineTo(x + 8, y - 20); ctx.lineTo(x, y - 30); ctx.fill();
        } else if (n.icon === 'slime') {
            circle(ctx, x, y, 28, '#2f5a2a');
            ellipse(ctx, x, y + 6, 18, 13, '#0d140c');
            for (const ox of [-10, 0, 10]) {
                const len = 6 + ((time * 12 + ox * 3) % 10);
                ctx.fillStyle = '#8ff07a'; ctx.fillRect(x + ox - 2, y - 14, 4, len);
            }
        } else if (n.icon === 'dark') {
            circle(ctx, x, y, 28, '#120c1c');
            ellipse(ctx, x, y + 6, 18, 14, '#000000');
            if (Math.sin(time * 1.4) < 0.9) {
                ctx.globalCompositeOperation = 'lighter';
                circle(ctx, x - 6, y + 2, 2.5, '#ffe066'); circle(ctx, x + 6, y + 2, 2.5, '#ffe066');
                ctx.globalCompositeOperation = 'source-over';
            }
        } else if (n.icon === 'tail') {
            circle(ctx, x, y, 28, '#4a3626');
            ellipse(ctx, x, y - 16, 14, 5, '#120c08');
            ctx.strokeStyle = '#c98a3c'; ctx.lineWidth = 6; ctx.lineCap = 'round';
            const sw = Math.sin(time * 2) * 8;
            ctx.beginPath(); ctx.moveTo(x, y - 14); ctx.quadraticCurveTo(x + sw, y, x - sw, y + 14); ctx.stroke();
            if (Math.sin(time * 1.5) > 0.3) outlinedText(ctx, 'z', x + 16, y - 18, 12, '#ffffff');
        } else if (n.icon === 'exitOut') {
            circle(ctx, x, y, 28, '#3a3a2a');
            ctx.globalCompositeOperation = 'lighter';
            circle(ctx, x, y, 16 + Math.sin(time * 3) * 3, 'rgba(255,240,180,0.45)');
            for (let i = 0; i < 6; i++) {
                const a = time * 0.5 + i * Math.PI / 3;
                ctx.strokeStyle = 'rgba(255,230,150,0.35)'; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14); ctx.lineTo(x + Math.cos(a) * 26, y + Math.sin(a) * 26); ctx.stroke();
            }
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.moveTo(x - 7, y - 4); ctx.lineTo(x + 7, y - 4); ctx.lineTo(x, y - 14); ctx.fill();
        } else if (n.icon === 'ladder') {
            circle(ctx, x, y, 28, open ? '#3a3d44' : '#4a3e46');
            ctx.fillStyle = '#9aa0aa';
            ctx.fillRect(x - 10, y - 18, 4, 36); ctx.fillRect(x + 6, y - 18, 4, 36);
            for (let i = 0; i < 4; i++) ctx.fillRect(x - 10, y - 13 + i * 9, 20, 3);
            outlinedText(ctx, '?', x + 18, y - 18, 18, '#c9b8d8');
        } else if (n.icon === 'tunnel') {
            circle(ctx, x, y, 28, '#4a3a2a');
            ctx.fillStyle = '#0d0a10';
            ctx.beginPath(); ctx.arc(x, y + 8, 15, Math.PI, 0); ctx.lineTo(x + 15, y + 18); ctx.lineTo(x - 15, y + 18); ctx.fill();
            circle(ctx, x, y - 2, 4, `rgba(255,200,80,${0.6 + Math.sin(time * 3) * 0.4})`);   // Granny's lantern
        }
        if (done || (n.icon === 'exitOut' && game.progress.seen.caveFinale)) outlinedText(ctx, '★', x + 26, y - 24, 24, '#ffe066');
        outlinedText(ctx, open ? n.name : '???', x, y + 46, 14, open ? '#ffffff' : '#8a8098');
    },
};

// draws a character (who normally draws at their own x, y) somewhere else, bigger or smaller
function drawScaled(ctx, who, x, y, scale, time) {
    const ox = who.x, oy = who.y;
    who.x = 0; who.y = 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    who.draw(ctx, time);
    ctx.restore();
    who.x = ox; who.y = oy;
}
