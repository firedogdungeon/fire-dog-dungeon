// ============================================================
//  GAME.JS - the boss of all the files
//  It runs the "game loop" (update everything, draw everything,
//  60 times a second) and switches between the screens:
//
//    title -> story -> character picker -> WORLD MAP -> a place
//
//  It also SAVES your game (your look, coins, weapons, and
//  which places you've beaten) so you can keep playing later.
// ============================================================

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

// ---------- SAVING ----------
const SAVE_KEY = 'fireDogDungeon.save.v1';
function freshProgress() {
    return {
        name: '',
        look: { ...DEFAULT_LOOK },
        coins: SETTINGS.startingCoins,
        weapons: ['sword'],
        weapon: 'sword',
        bonusHearts: 0,
        upgrades: {},      // weapon upgrades, like { sword: 2 }
        kibble: 0,         // how much Spicy Kibble the dog has eaten (faster BIG BLAZE)
        done: {},          // places you've beaten, like { dungeon: true }
        seen: {},          // story scenes you've already watched
        mapNode: 'home',
        mapId: 'surface',  // which World Map you're on ('surface' or 'tunnels')
        party: [],         // friends who joined you, like ['dana'] (see party.js)
        soup: 0,           // Granny's Healing Soup (press H to drink one)
        sparkyJailed: false,
        partyHealth: false,   // true = your friends have their own health bars (starts in the Shivering Dark)
        carvings: [],         // ANCIENT CARVINGS you've found
        posters: [],          // WANTED posters you tore down
        pets: [],             // lost pets you brought home
        carryZoom: false,     // carrying Tilly's turtle around? (he rides on Sparky!)
        rested: 0,            // 1 = you slept at an inn: +1 bonus heart until you get toasted
        wideCheck: null,      // your checkpoint in the Wide Open ('camp' or 'inn')
        mountCheck: null,     // your checkpoint on the mountain ('spring', 'hollow' or 'base')
        carryHobbes: false,   // carrying Calvin's cat Hobbes? (Clockville)
        carryBunny: false,    // carrying Benny's bunny Fluffernutter? (she rides on Sparky too!)
        skiBest: 0,           // your best time on the Fire-Ski Run (in seconds)
        mushrooms: 0,         // mushrooms you picked (cook 3 at a campfire = 1 Homemade Soup)
        homeSoup: 0,          // Homemade Mushroom Soup (heals 2 hearts. Granny's heals 4!)
        chests: [],           // treasure chests you opened
        burned: [],           // root walls Sparky burned away
        notes: [],            // hidden notes found in the Wide Open's cracks
        snorkel: false,       // Coral the diver lent you a snorkel (Harbor Town)
        reaperStaff: false,   // THE REAPER\'S STAFF: saves you ONCE when you run out of hearts
        reaperStaffUsed: false,
    };
}
const Save = {
    load() {
        try {
            const s = JSON.parse(localStorage.getItem(SAVE_KEY));
            if (s && s.look) {
                // (for a few minutes coins were worth 10 each. Saves from then get put back to normal.)
                if (s.coinScale === 10) { s.coins = Math.round((s.coins || 0) / 10); delete s.coinScale; }
                return { ...freshProgress(), ...s, look: { ...DEFAULT_LOOK, ...s.look } };
            }
        } catch (e) { /* no save yet */ }
        return null;
    },
    write(p) { try { localStorage.setItem(SAVE_KEY, JSON.stringify(p)); } catch (e) { /* saving not allowed */ } },
};

const HEAT_WHISPERS = {
    hot: ['The fire dog is NINE feet tall now!', 'I heard it eats CHILDREN!', 'It breathes LAVA, you know.', 'Lock your doors! The fire dog gang is near!', 'The posters say it has HORNS!', 'My cousin saw it burn a MOUNTAIN.'],
    warm: ['Did you see the posters? That dog...', 'They say the dog started it all.', 'Keep an eye out for a fire dog.', 'The posters say the dog did it. So...'],
    cool: ['...was it really the dog?', 'I never actually SAW the dog do anything.', 'Funny. All the posters are gone.', 'Maybe the posters were wrong.', 'Who even put those posters up?'],
};
// overheard in the Wide Open: hints that there are GAMES to find out there
const GAME_WHISPERS = [
    '...a secret bocce club? In Burrowtown? Where?',
    '...Dot and Dash have never lost at bocce. Not ONCE.',
    '...you need to know which door. That\'s the whole secret.',
    '...Clockville has a soccer stadium. The Cogs never lose.',
    '...the Cogs can\'t find anybody brave enough to play them.',
    '...snorkeling at Harbor Town! Fish EVERYWHERE.',
    '...the diver at the Harbor docks lends out masks. For FREE.',
    '...Tilly made a map of all the fun stuff. Of COURSE she did.',
];
const HEAT_PATROL_AREAS = ['wideopen', 'mountain', 'clockville', 'harbor', 'coast'];
const game = {
    state: 'title',     // 'title', 'intro', 'picker', 'map', 'play', 'paused', 'shop', 'over', 'areaWin'
    time: 0,
    shake: 0,           // screen shake - big hits make the screen wobble
    cam: { x: 0, y: 0 },
    embers: [],
    banner: null,
    prompt: null,
    progress: Save.load() || freshProgress(),
    hasSave: !!Save.load(),
    enemies: [], pickups: [], shots: [], npcs: [], allies: [],
    cinematic: false,   // true = a little movie is playing (you can't move)

    // ---------- STARTING ----------
    newGame() {
        this.progress = freshProgress();
        this.state = 'intro';
        Dialog.start(STORY.intro, () => this.openPicker(true));
    },

    continueGame() {
        const s = Save.load();
        if (!s) { this.newGame(); return; }
        this.progress = s;
        // pick up right where you left off (the place AND the spot you were standing on)
        let r = s.resume;
        if (r && r.area === 'stitches' && !canMeetStitches(s)) r = { area: 'wideopen', entry: 'stitches' };      // (saved in his cave without Jupiter, before that was a rule)
        if (r && AREAS[r.area]) {
            try {
                this.enterArea(r.area, r.entry || undefined);
                if (r.x !== undefined && !this.level.isSolid(Math.floor(r.x / TILE), Math.floor(r.y / TILE))) {
                    this.player.x = r.x; this.player.y = r.y;
                    this.dog.x = r.x - 40; this.dog.y = r.y;
                    for (const a of this.allies) a.teleportTo(this.player);
                    this.snapCamera();
                }
                return;
            } catch (e) { /* that place changed since you saved: start from the map instead */ }
        }
        this.goToMap();
    },

    openPicker(first) {
        this.state = 'picker';
        Picker.open(this.progress.look, this.progress.name, (look, name) => {
            this.progress.look = look;
            this.progress.name = name;
            if (first) this.progress.seen.grannyMapGift = true;        // (Granny hands you her map in the welcome)
            this.save();
            if (first) { this.progress.mapNode = 'home'; this.goToMap(); Dialog.start(STORY.welcome); }
            else if (this.areaId && AREAS[this.areaId] && this.level) this.state = 'play';      // (changed your look: right back where you were)
            else this.goToMap();
        });
    },

    goToMap() {
        // (in the middle of the ending? There IS no map right now. Straight back in.)
        if (this.endingSpot()) { this.resumeEnding(); return; }
        // the Secret Tunnels aren't a map anymore: you WALK them
        const pm = this.progress;
        if (pm.mapId === 'tunnels' && AREAS.tunnels) {
            if (this.areaId === 'tunnels' && this.state === 'paused') { pm.mapId = 'surface'; pm.mapNode = 'tunnels'; }    // (pause + X in the tunnels = up the ladder)
            else { this.enterArea('tunnels', TUNNEL_NODES[pm.mapNode] ? pm.mapNode : 'entrance'); return; }
        }
        // ...and there's no surface map anymore either: you WALK the Underground Home.
        // (You come out at whichever way in you used: the dungeon stairs, the tunnel up to Cinder City, Granny's tunnel, the secret tunnels.)
        pm.mapId = 'surface';
        if (pm.done.ending && (pm.mapNode === 'home' || !pm.mapNode)) { this.enterArea('home'); return; }      // (after the ending, home is up in the sunshine)
        const from = { dungeon: 'dungeon', city: 'city', hq: 'city', jail: 'city', tunnels: 'tunnels', granny: 'granny' }[pm.mapNode] || 'home';
        this.enterArea('shelter', from);
    },

    save() { this.rememberSpot(); Save.write(this.progress); this.hasSave = true; },

    // remembers where you are, so a refresh puts you back in the same place
    // Granny's letters are OPTIONAL. But if one has been waiting a LONG time,
    // somebody mentions it... once. (Sometimes a friend, sometimes Mossbeard, through the roots.)
    letterNudge(dt) {
        const pr = this.progress, L = WorldMap.newLetter && WorldMap.newLetter(pr);
        if (!L || L.story === 'grannyNoteMountain' || !L.nudge) return;      // the first one is part of the story already
        if (this.cinematic || this.bossFight || Dialog.active || this.state !== 'play' || !AREAS[this.areaId] || AREAS[this.areaId].noNudge) return;
        pr.nudged = pr.nudged || {};
        if (pr.nudged[L.story]) return;
        pr.letterWait = (pr.letterWait || 0) + dt;
        if (pr.letterWait < 420) return;          // about 7 minutes of playing first (only 2 nudges in the WHOLE game)
        pr.letterWait = 0; pr.nudged[L.story] = true; this.save();
        Dialog.start(STORY[L.nudge]);
    },

    rememberSpot() {
        const pr = this.progress;
        if (this.state === 'ski') { pr.resume = { area: 'mountain', entry: 'summit' }; return; }
        if (this.state === 'row') { pr.resume = Row.mode === 'out' ? { area: 'warehouse', entry: null } : { area: 'harbor', entry: 'warehouse' }; return; }
        if (this.state === 'putt') { pr.resume = { area: 'resort', entry: 'coast' }; return; }
        if (this.state === 'kayak') { pr.resume = { area: 'resort', entry: 'beach' }; return; }
        if (this.state === 'rootrun') { pr.resume = { area: 'granny', entry: 'home' }; return; }
        if (this.state === 'glide') { pr.resume = { area: 'quiet', entry: null }; return; }
        if (this.state === 'heli') { pr.resume = { area: 'rooftop', entry: null }; return; }
        if (this.state === 'soccer') { pr.resume = { area: 'clockville', entry: 'plaza' }; return; }
        if (this.state === 'bocce') { pr.resume = { area: 'club', entry: null }; return; }
        if (this.state === 'claw') { pr.resume = { area: 'harbor', entry: null }; return; }
        if (this.state === 'credits') { pr.resume = { area: 'home', entry: null }; return; }
        if (!this.area || !this.player || !['play', 'paused', 'shop', 'over', 'areaWin'].includes(this.state)) return;
        if (this.state === 'areaWin') { pr.resume = null; return; }
        const p = this.player;
        // in the middle of a boss fight (or a little movie)? You'll start that place over instead.
        const busy = this.bossFight || this.cinematic || this.state === 'over' || this.launch;
        pr.resume = busy ? { area: this.areaId, entry: this.entry || null } : { area: this.areaId, entry: this.entry || null, x: Math.round(p.x), y: Math.round(p.y) };
    },

    // go into a place (the dungeon, the city...)
    // entry = where you come in (like 'inn' = right outside the inn door)
    // after the capital, the story is one straight line. Wherever you were bumped to, this puts you back on it.
    resumeEnding() {
        const end = this.endingSpot(), pr = this.progress;
        // (an older save that got bumped out mid-ending can't tell which fight it was in: just ask)
        if (end === 'timecrack' && !pr.seen.timeIn) {
            this.enterArea('timecrack');
            Choice.open('Back into the story! Which fight were you in?', [
                { label: 'The DICE OF ALL TIME', fn: () => { pr.seen.timeIn = true; this.save(); } },
                { label: 'The LAST GLOOM (back in the past)', fn: () => { pr.seen.timeIn = true; pr.done.timecrack = true; this.save(); this.enterArea('past'); } },
            ]);
            return;
        }
        this.enterArea(end);
    },

    enterArea(id, entry) {
        if (this.endingSpot() && !['rooftop', 'crack', 'timecrack', 'past', 'corewalk', 'home'].includes(id)) { this.resumeEnding(); return; }
        if (id === 'stitches' && !canMeetStitches(this.progress)) { id = 'wideopen'; entry = 'stitches'; }      // no Jupiter, no Stitches
        this.entry = entry || null;
        this.coinGrab = null; this.coinGrabDone = false;
        this.areaId = id;
        this.area = AREAS[id];
        this.progress.mapNode = this.area.node;
        this.progress.mapId = this.area.map || 'surface';
        this.enemies = []; this.pickups = []; this.shots = []; this.npcs = [];
        this.hazards = null; this.checkpoint = null; this.banner = null; this.prompt = null;
        this.cinematic = false; this.bossFight = false; this.weirdFight = false; this.weird = null; this.boss2 = null;
        this.campCheckpoint = null; this.scare = null; this.bribes = 0;
        this.jupiterRevived = false;     // Jupiter's WAKE-UP SPELL works once per place
        this.docRevived = false;         // ...and so does Doc's WAKE-UP TONIC
        this.hiding = null; this.thugGear = false; this.dogGear = false; this.mapView = false;
        this.posterSpots = null; this.focus = null; this.patrolT = undefined; this.whisperT = 4;      // (the WANTED heat is per place)
        this.time = 0; this.playTime = 0;
        Particles.list = [];
        FloatText.list = [];
        this.area.setup(this);
        Pong.setup(this);                    // (Raf's PONG machine, in every big town)
        if (typeof PostOffices !== 'undefined') PostOffices.setup(this);      // (a post office in every big town)
        this.makeHero(this.level.playerStart);
        const st = this.level.playerStart;
        this.allies = this.progress.party.map((id, i) => makeAlly(id, st.x + 30, st.y + 20 + i * 20, i));
        this.heroBuddy = null;
        this.snapCamera();
        this.state = 'play';
        this.area.onEnter(this);
    },

    makeHero(spot) {
        const p = new Player(spot.x, spot.y, heroLook(this.progress));
        p.maxHp = SETTINGS.playerHearts + this.progress.bonusHearts + (this.progress.seen.dougScale ? 1 : 0) + (this.progress.rested ? 1 : 0);
        p.hp = p.maxHp;
        p.weaponId = this.progress.weapon;
        p.upgrade = this.progress.upgrades[p.weaponId] || 0;
        this.player = p;
        this.dog = new Dog(spot.x - 40, spot.y);
        this.dog.blazeMax = SETTINGS.dogBigBlazeCooldown * (1 - 0.2 * this.progress.kibble);
        this.dog.away = !!this.progress.sparkyJailed;     // they took him to jail!
        this.dog.maxHp = this.dog.hp = SETTINGS.dogHearts;
        this.dog.old = !!this.progress.done.ending;        // (after the ending: OLD Sparky. Gray muzzle. Still the best.)
        this.dog.invuln = 0; this.dog.down = false;
    },

    retry() {
        if (this.area.retry && this.area.retry(this)) { reviveParty(this); return; }
        this.enterArea(this.areaId);
    },

    exitToMap() { this.save(); this.goToMap(); },

    // E = the FRIENDS MENU: pick a friend, use their power. (The game waits while you pick.)
    openFriendsMenu() {
        const knocked = [this.dog, ...this.allies].find((f) => f && f.down && !f.away);
        const opts = this.allies.map((a) => {
            const T = a.type, key = T.powerKey;
            let label = `${a.name}: ${T.power}`;
            if (knocked && knocked !== a && (a.id === 'jupiter' || a.id === 'doc')) label = `${a.name}: WAKE-UP ${a.id === 'jupiter' ? 'SPELL' : 'TONIC'} for ${knocked === this.dog ? SETTINGS.dogName : knocked.name}`;
            if (a.down) label = `${a.name} is knocked out`;
            else if (a.powerCD > 0) label += `  (recharging: ${Math.ceil(a.powerCD)}s)`;
            label += `   [${key.toUpperCase()}]`;
            return { label, fn: () => { this.pendingPower = key; } };
        });
        opts.unshift({ label: 'SWITCH CHARACTER (play as a friend)', fn: () => openSwitchMenu(this) });
        opts.push({ label: 'Never mind', fn: () => {} });
        Choice.open('FRIENDS: who should help?', opts);
        Sound.play('select');
    },

    // T = FAST TRAVEL to the Wide Open (the middle of everything). Never in a boss fight,
    // and never once the ending has started (after the capital there's no going back).
    fastTravel() {
        const pr = this.progress, p = this.player;
        if (this.endingSpot()) return;
        if (this.bossFight || this.cinematic || Dialog.active) { if (p) FloatText.add(p.x, p.y - 50, 'No fast travel in the middle of a fight!', '#ffd0a8', 14); return; }
        this.save(); Sound.play('whoosh');
        this.enterArea('wideopen', 'camp');
        this.showBanner('FAST TRAVEL', 'The Wide Open! (T again = home, to the Underground Home)', 3);
    },
    // after the capital, the story is a straight line. This says where on it you are.
    endingSpot() {
        const pr = this.progress;
        if (!pr || !pr.done.capital || pr.done.ending) return null;
        if (pr.done.core) return 'home';
        if (pr.done.gloom) return 'corewalk';
        if (pr.done.timecrack) return 'past';
        if (pr.done.crack) return 'timecrack';
        return 'rooftop';             // (the roof: last campfire, then the helicopter)
    },

    // coins still lying on the floor when a place is beaten? You get 5 SECONDS to grab them,
    // then whatever's left flies to you by itself (see updateCoinGrab). Nobody loses coins!
    coinsLeft() { return this.pickups.filter((k) => !k.taken && k.type === 'coin').length; },
    areaComplete() {
        if (this.coinGrab) return;                               // (already counting down)
        if (!this.coinGrabDone && this.coinsLeft()) { this.startCoinGrab(() => this.areaComplete()); return; }
        this.coinGrabDone = false;
        this.state = 'areaWin';
        this.winT = 0;
        this.save();
    },

    startCoinGrab(then, secs = 5) {
        this.coinGrab = { t: secs, then, sucked: false };
    },
    updateCoinGrab(dt) {
        const G = this.coinGrab;
        G.t -= dt;
        const left = this.coinsLeft();
        if (left && G.t <= 1.1 && !G.sucked) { G.sucked = true; Sound.play('coin'); FloatText.add(this.player.x, this.player.y - 50, 'COIN MAGNET!', '#ffe066', 18); }
        if (!left && G.t > 0.7) G.t = 0.7;                       // got them all? on we go
        if (G.t <= 0) {
            // anything still stuck behind a wall: straight into your pocket
            for (const k of this.pickups) if (!k.taken && k.type === 'coin') { k.taken = true; this.progress.coins++; }
            this.coinGrab = null; this.coinGrabDone = true;
            G.then();
        }
    },
    drawCoinGrab(ctx) {
        const G = this.coinGrab;
        if (!G || G.t <= 0) return;
        const n = Math.ceil(G.t), left = this.coinsLeft();
        outlinedText(ctx, left ? `GRAB YOUR COINS!  ${n}` : 'GOT THEM ALL!', VIEW_W / 2, 120, 30, left ? '#ffe066' : '#b6ff9e');
    },

    finishArea() {
        const first = !this.progress.done[this.areaId], winStory = this.area.winStory;     // (grab it now: going "to the map" can put you in the tunnels)
        this.progress.done[this.areaId] = true;
        this.progress.mapNode = this.area.node;
        if (this.area.onFinish) this.area.onFinish(this);
        this.save();
        this.afterWin = null; this.finishing = !!(first && winStory);      // (the place you land waits for the win scene to finish)
        this.goToMap();
        this.finishing = false;
        if (first && winStory) { const after = this.afterWin; this.afterWin = null; Dialog.start(STORY[winStory], after); }
    },

    // ---------- THE SHOP ----------
    openShop() { this.state = 'shop'; Shop.open(); },
    leaveShop() {
        const p = this.player;
        p.y = (Math.floor(p.y / TILE) + 1.5) * TILE;      // step back out onto the sidewalk
        p.x = (Math.floor(p.x / TILE) + 0.5) * TILE;
        p.facing = Math.PI / 2;
        this.dog.x = p.x - 30; this.dog.y = p.y + 10;
        this.state = 'play';
        this.save();
    },

    // ---------- WEAPONS ----------
    ownedWeapons() { return WEAPON_ORDER.filter((id) => this.progress.weapons.includes(id)); },
    switchWeapon(dir) {
        const owned = this.ownedWeapons();
        if (owned.length < 2) { FloatText.add(this.player.x, this.player.y - 44, 'Buy more weapons at the shop!', '#bbbbbb', 14); return; }
        const i = owned.indexOf(this.player.weaponId);
        this.equipWeapon(owned[(i + dir + owned.length) % owned.length]);
    },
    pickWeaponSlot(n) {
        const id = this.ownedWeapons()[n];
        if (id && id !== this.player.weaponId) this.equipWeapon(id);
    },
    equipWeapon(id) {
        this.progress.weapon = id;
        if (this.player) {
            this.player.weaponId = id;
            this.player.upgrade = this.progress.upgrades[id] || 0;
            if (this.state === 'play') FloatText.add(this.player.x, this.player.y - 44, WEAPONS[id].name, '#9be7ff', 16);
        }
        Sound.play('select');
    },

    showBanner(title, sub = '', time = 3) {
        this.banner = { title, sub, t: time, max: time };
    },

    timeText() {
        const mins = Math.floor(this.playTime / 60), secs = Math.floor(this.playTime % 60);
        return `Coins: ${this.progress.coins}     Time: ${mins}:${String(secs).padStart(2, '0')}`;
    },

    // ---------- UPDATING (runs 60 times a second) ----------
    update(dt) {
        if (Input.hit('m') && this.state !== 'picker') {
            Sound.muted = !Sound.muted;
            if (this.player) FloatText.add(this.player.x, this.player.y - 50, Sound.muted ? 'Sound OFF' : 'Sound ON', '#ffffff', 14);
        }
        this.updateEmbers(dt);
        if (Sound.ctx) Sound.healthy();            // checks the sound still works (and fixes it if it doesn't)
        const inPlay = this.state === 'play';
        Music.update(this.state === 'glide' || this.state === 'heli' ? 'boss' : this.state === 'credits' ? 'cozy' : this.state === 'soccer' ? 'clock' : this.state === 'bocce' ? 'cozy' : this.state === 'claw' ? 'resort' : this.state === 'pong' ? (this.area && this.area.music) || null : this.state === 'kayak' ? 'harbor' : this.state === 'rootrun' ? 'boss' : this.state === 'putt' ? 'resort' : this.state === 'row' ? 'reef' : this.state === 'ski' ? 'ski' : inPlay && this.area ? (this.bossFight ? 'boss' : this.area.music || null) : null);
        // a little menu is open ("Sleep here?")
        if (Choice.active) { Choice.update(dt); return; }
        // a puzzle screen is open (the secret knock, the handshake, the laundry...)
        if (Panel.active && !Dialog.active) { Panel.update(dt); return; }
        // while someone is talking, the world waits
        if (Dialog.active) {
            Dialog.update(dt);
            Particles.update(dt);
            if (this.banner && this.state === 'play') { this.banner.t -= dt; if (this.banner.t <= 0) this.banner = null; }
            return;
        }
        switch (this.state) {
            case 'title':
                if (this.hasSave) {
                    if (Input.hit('enter', ' ')) this.continueGame();
                    else if (Input.hit('n')) this.newGame();
                } else if (Input.hit('enter', ' ')) this.newGame();
                break;
            case 'picker':
                Picker.update(dt);
                break;
            case 'map':
                WorldMap.update(dt, this);
                Particles.update(dt);
                break;
            case 'play':
                if (Input.hit('p', 'escape')) { this.state = 'paused'; break; }
                this.updateWorld(dt);
                break;
            case 'paused':
                if (Input.hit('p', 'escape', 'enter')) this.state = 'play';
                else if (Input.hit('x')) this.exitToMap();
                break;
            case 'shop':
                Shop.update(dt, this);
                break;
            case 'ski':
                Ski.update(dt, this);
                break;
            case 'row':
                Row.update(dt, this);
                Particles.update(dt);
                break;
            case 'putt':
                this.time += dt;
                Putt.update(dt, this);
                break;
            case 'kayak':
                Kayak.update(dt, this);
                break;
            case 'rootrun':
                RootRun.update(dt, this);
                break;
            case 'glide':
                Glide.update(dt, this);
                break;
            case 'heli':
                Heli.update(dt, this);
                break;
            case 'soccer':
                Soccer.update(dt, this);
                break;
            case 'bocce':
                Bocce.update(dt, this);
                break;
            case 'pong':
                Pong.update(dt, this);
                break;
            case 'claw':
                Claw.update(dt, this);
                break;
            case 'credits':
                Credits.update(dt, this);
                break;
            case 'over':
                this.overTimer += dt;
                Particles.update(dt);
                FloatText.update(dt);
                if (this.overTimer > 1 && Input.hit('enter', ' ')) this.retry();
                else if (this.overTimer > 1 && Input.hit('x')) this.exitToMap();
                break;
            case 'areaWin':
                this.winT += dt;
                Particles.update(dt);
                if (Math.random() < dt * 4) {   // fireworks!
                    poof(rand(100, VIEW_W - 100) + this.cam.x, rand(80, 300) + this.cam.y, 1.2,
                         ['#ffe066', '#ff6fd8', '#7fffd4', '#ff9f1c']);
                }
                if (this.winT > 1.5 && Input.hit('enter')) this.finishArea();
                break;
        }
    },

    updateWorld(dt) {
        this.time += dt;
        this.playTime += dt;
        this.autoSaveT = (this.autoSaveT || 0) + dt;
        if (this.autoSaveT > 4) { this.autoSaveT = 0; this.save(); }      // quietly saves every few seconds
        this.letterNudge(dt);
        // N = Cap'n Barnacle's map (anywhere, once she's given it to you). The world waits while you read.
        // N = your maps (Cap'n Barnacle's map, Tilly's SPORTS MAP). N again = the next one. The world waits while you read.
        if (this.mapView) {
            if (Input.hit('n')) { this.mapView = nextMap(this.progress, this.mapView); Sound.play(this.mapView ? 'swing' : 'select'); }
            else if (Input.hit('escape', 'enter')) { this.mapView = false; Sound.play('select'); }
            return;
        }
        if (this.pendingPower) { Input.pressed[this.pendingPower] = true; this.pendingPower = null; }      // (a power picked from the friends menu)
        if (Input.hit('e') && this.allies.length && !this.cinematic && !Dialog.active && !(typeof MechPlayer !== 'undefined' && this.player instanceof MechPlayer)) { this.openFriendsMenu(); return; }
        if (Input.hit('n') && mapList(this.progress).length && !this.cinematic && !this.bossFight && !this.endingSpot()) { this.mapView = mapList(this.progress)[0]; Sound.play('swing'); return; }
        if (this.cinematic) {
            // a little movie is playing: only the story stuff moves
            for (const n of this.npcs) n.update(dt, this);
            Particles.update(dt);
            FloatText.update(dt);
            this.area.update(this, dt);
            this.updateCamera(dt);
            if (this.banner) { this.banner.t -= dt; if (this.banner.t <= 0) this.banner = null; }
            this.shake = Math.max(0, this.shake - 30 * dt);
            return;
        }
        if (this.focus && !Dialog.active) this.focus = null;     // (the arrival is over: back to following you)
        this.updateHeat(dt);
        const p = this.player;
        if (typeof Aim !== 'undefined') Aim.tick();             // holding your finger / mouse = keep swinging that way
        p.update(dt, this);
        this.dog.update(dt, this);
        const asFriend = syncHeroBuddy(this);           // (playing as a friend? see playas.js)
        for (const a of this.allies) { if (a === asFriend) updateControlledAlly(a, dt, this); else a.update(dt, this); }
        if (this.heroBuddy) this.heroBuddy.update(dt, this);
        if (Input.hit('h')) this.drinkSoup();
        for (let i = 0; i < this.enemies.length; i++) {
            const e = this.enemies[i];
            if (e.dead) continue;
            if (e.stunT > 0) { e.stunT -= dt; e.flash -= dt; continue; }   // dizzy from Dana's STUN FLARE
            e.update(dt, this);
        }
        for (const n of this.npcs) n.update(dt, this);
        for (const s of this.shots) s.update(dt, this);
        this.shots = this.shots.filter((s) => !s.dead);
        this.separateMonsters();
        // monsters that touch you hurt you
        for (const e of this.enemies) {
            if (e.dead || !e.canTouch() || !e.touchDamage || e.stunT > 0) continue;
            if (dist(e, p) < e.r + p.r - 4) p.hurt(e.isBoss ? e.touchDamage : e.touchDamage * 0.5, e.x, e.y, this);     // regular monsters bump you for HALF a heart (Raf's rule); bosses hit full
        }
        // ...and your friends too (once they have health bars)
        if (this.progress.partyHealth) {
            for (const f of partyFriends(this)) {
                if (f.invuln > 0) continue;
                for (const e of this.enemies) {
                    if (e.dead || !e.canTouch() || !e.touchDamage || e.stunT > 0) continue;
                    if (dist(e, f) < e.r + f.r - 4) { hurtFriend(f, 1, e.x, e.y, this); break; }
                }
            }
        }
        this.enemies = this.enemies.filter((e) => !e.dead);
        this.updatePickups(dt);
        if (this.coinGrab) this.updateCoinGrab(dt);
        Particles.update(dt);
        FloatText.update(dt);
        this.area.update(this, dt);
        if (this.po && this.state === 'play') PostOffices.update(this);
        if (this.pongBox && this.state === 'play') Pong.near(this);
        this.updateCamera(dt);
        if (this.banner) { this.banner.t -= dt; if (this.banner.t <= 0) this.banner = null; }
        this.shake = Math.max(0, this.shake - 30 * dt);
    },

    // keeps monsters from piling up on top of each other
    separateMonsters() {
        const list = this.enemies.filter((e) => !e.dead && !(e.isBoss && e.state === 'air'));
        for (let i = 0; i < list.length; i++) {
            for (let j = i + 1; j < list.length; j++) {
                const a = list[i], b = list[j];
                const d = dist(a, b), overlap = a.r + b.r - d;
                if (overlap <= 0 || d === 0) continue;
                const nx = (b.x - a.x) / d, ny = (b.y - a.y) / d;
                if (a.isBoss) moveAndCollide(b, nx * overlap, ny * overlap, this.level);
                else if (b.isBoss) moveAndCollide(a, -nx * overlap, -ny * overlap, this.level);
                else {
                    moveAndCollide(a, -nx * overlap / 2, -ny * overlap / 2, this.level);
                    moveAndCollide(b, nx * overlap / 2, ny * overlap / 2, this.level);
                }
            }
        }
    },

    updatePickups(dt) {
        const p = this.player;
        for (const k of this.pickups) {
            if (k.taken) continue;
            k.t += dt;
            const friendHurt = this.progress.partyHealth && partyFriends(this).some((f) => f.hp < f.maxHp);
            const wanted = k.type !== 'heart' || p.hp < p.maxHp || friendHurt;   // (mushrooms are always wanted)  // hearts stay put if everyone is already full
            const d = dist(k, p);
            const sucked = this.coinGrab && this.coinGrab.sucked && k.type === 'coin';
            if (sucked) { const a = angleTo(k, p); k.vx = Math.cos(a) * 700; k.vy = Math.sin(a) * 700; k.t = Math.max(k.t, 0.3); }
            else if (wanted && k.t > 0.4 && d < 110) {                 // pickups fly to you like a magnet
                const a = angleTo(k, p);
                k.vx = Math.cos(a) * 420; k.vy = Math.sin(a) * 420;
            }
            moveAndCollide(k, k.vx * dt, k.vy * dt, this.level);
            const f = Math.exp(-5 * dt);
            k.vx *= f; k.vy *= f;
            if (wanted && k.t > 0.25 && d < p.r + 10) {
                k.taken = true;
                if (k.type === 'coin') { this.progress.coins++; Sound.play('coin'); }
                else if (k.type === 'mushroom') {
                    this.progress.mushrooms++;
                    Sound.play('heart');
                    FloatText.add(p.x, p.y - 36, `+1 mushroom (${this.progress.mushrooms})`, '#b6ff9e', 15);
                    if (!this.progress.seen.mushroomTip) { this.progress.seen.mushroomTip = true; this.save(); Dialog.start(STORY.mushroomTip); }
                }
                else if (k.type === 'key') {
                    this.hasKey = true;
                    Sound.play('powerup');
                    FloatText.add(p.x, p.y - 40, 'JAIL KEY!', '#ffe066', 22);
                    this.showBanner('YOU GOT THE JAIL KEY!', `Now find ${SETTINGS.dogName}'s cell!`, 3);
                }
                else if (p.hp < p.maxHp) { p.heal(1); Sound.play('heart'); FloatText.add(p.x, p.y - 36, '+1 heart', '#ff8fa3', 16); }
                else { healFriends(this, 2); Sound.play('heart'); }       // you're full, so a friend gets it
            }
        }
        this.pickups = this.pickups.filter((k) => !k.taken);
    },

    // Granny's Healing Soup: press H!
    drinkSoup() {
        const p = this.player;
        if (!this.progress.seen.carePackage) return;
        const pr = this.progress;
        if (pr.soup <= 0 && pr.homeSoup <= 0) { FloatText.add(p.x, p.y - 44, 'No soup left! (Cook some at a campfire)', '#bbbbbb', 14); return; }
        const friendHurt = pr.partyHealth && partyFriends(this).some((f) => f.hp < f.maxHp);
        if (p.hp >= p.maxHp && !friendHurt) { FloatText.add(p.x, p.y - 44, 'Everybody\'s hearts are already full!', '#bbbbbb', 14); return; }
        // Granny's soup first (it's the best). Then your homemade soup.
        const granny = pr.soup > 0, heal = granny ? SETTINGS.soupHeal : SETTINGS.homeSoupHeal;
        if (granny) pr.soup--; else pr.homeSoup--;
        p.heal(heal);
        healFriends(this, heal, true);            // there's enough soup for everybody
        Sound.play('heart');
        FloatText.add(p.x, p.y - 44, granny ? 'Mmm... Granny\'s soup!' : 'Mmm... homemade soup!', '#ff8fa3', 18);
        for (let i = 0; i < 12; i++) Particles.add({ x: p.x + rand(-12, 12), y: p.y - 10, vy: rand(-80, -40), life: 0.8, size: 4, color: '#ff8fa3', glow: true });
        this.save();
    },

    dropLoot(e) {
        // (after the capital there's nothing left to buy: no coins, just hearts)
        const n = this.endingSpot() ? 0 : randInt(e.coinDrop[0], e.coinDrop[1]);
        for (let i = 0; i < n; i++) this.pickups.push(makePickup('coin', e.x, e.y));
        if (e.isBoss) { this.pickups.push(makePickup('heart', e.x, e.y)); }
        else {
            // hearts come when you NEED them: hardly any at full health, lots when you're low
            const p = this.player, low = p && p.maxHp ? 1 - p.hp / p.maxHp : 0;
            const base = e.heartChance !== undefined ? e.heartChance : SETTINGS.heartDropChance;
            const chance = Math.min(0.85, base * (0.12 + 2.4 * low));
            if (low >= 0.5) this.heartPity = (this.heartPity || 0) + 1;         // (really low? one is guaranteed soon)
            if (Math.random() < chance || this.heartPity >= 4) { this.pickups.push(makePickup('heart', e.x, e.y)); this.heartPity = 0; }
        }
    },

    onMonsterDefeated(e) {
        if (this.areaId !== 'dungeon' || !e.countsForGate) return;
        const left = this.monstersLeft();
        if (left > 0 && left <= 3) FloatText.add(e.x, e.y - 30, `${left} left!`, '#9be7ff', 16);
    },

    monstersLeft() {
        return this.enemies.filter((e) => e.countsForGate && !e.dead).length;
    },

    playerDown() {
        // THE REAPER'S STAFF turns back time... ONCE.
        const pr = this.progress;
        if (pr.reaperStaff && !pr.reaperStaffUsed) {
            pr.reaperStaffUsed = true;
            const p = this.player;
            p.hp = p.maxHp; p.invuln = 3;
            Sound.play('powerup'); this.shake = 10;
            for (let i = 0; i < 40; i++) Particles.add({ x: p.x, y: p.y - 10, vx: rand(-200, 200), vy: rand(-260, 40), life: 1, size: 5, color: pick(['#ffd27a', '#8e44ff', '#ffffff']), drag: 2, glow: true });
            this.showBanner('THE REAPER\'S STAFF SAVES YOU!', 'Time turns back... and the staff crumbles to dust.', 4);
            this.save();
            return;
        }
        poof(this.player.x, this.player.y, 1.2);
        Sound.play('down');
        this.progress.rested = 0;     // the inn's bonus heart is gone
        this.state = 'over';
        this.overTimer = 0;
        this.save();      // you keep the coins you picked up!
    },

    // ---------- THE WANTED HEAT ----------
    // 0.25 (calm-ish) ... 1 (EVERYBODY is looking for you). null = it doesn't apply here.
    wantedHeat() {
        const pr = this.progress, S = this.posterSpots;
        if (pr.done.capital || !S || !S.length || this.state !== 'play' || this.bossFight || (this.area && this.area.noHud)) return null;
        const left = S.filter((sp) => !pr.posters.includes(sp.id)).length;
        return 0.25 + 0.75 * (left / S.length);
    },
    updateHeat(dt) {
        const heat = this.wantedHeat();
        if (heat === null || this.cinematic || this.bossFight || Dialog.active) return;
        const p = this.player;
        // WHISPERS in the crowd: wilder when the posters are up, doubtful when they're down
        this.whisperT = (this.whisperT || 4) - dt;
        if (this.whisperT <= 0) {
            this.whisperT = rand(5, 9);
            const near = this.npcs.filter((n) => n.look && dist(n, p) < 420 && !n.noWhisper);
            if (near.length) {
                const n = pick(near);
                const pool = heat > 0.7 ? HEAT_WHISPERS.hot : heat > 0.45 ? HEAT_WHISPERS.warm : HEAT_WHISPERS.cool;
                // (now and then, in the Wide Open, folks gossip about the fun stuff instead)
                if (this.areaId === 'wideopen' && Math.random() < 0.25) FloatText.add(n.x, n.y - 46, pick(GAME_WHISPERS), '#d8f0c0', 12);
                else FloatText.add(n.x, n.y - 46, pick(pool), heat > 0.7 ? '#ff8fa3' : heat > 0.45 ? '#ffd0a8' : '#cfe8ff', 12);
            }
        }
        // EXTRA PATROLS when it's hot (the Warden's guys come looking)
        if (!HEAT_PATROL_AREAS.includes(this.areaId) || heat < 0.55) return;
        this.patrolT = (this.patrolT === undefined ? 10 : this.patrolT) - dt;
        if (this.patrolT > 0) return;
        this.patrolT = 22 - heat * 10;
        if (this.enemies.filter((e) => e.heatPatrol && !e.dead && !e.dizzy).length >= (heat > 0.85 ? 2 : 1)) return;
        const L = this.level;
        for (let tries = 0; tries < 30; tries++) {
            const a = rand(0, Math.PI * 2), d = rand(460, 620), x = p.x + Math.cos(a) * d, y = p.y + Math.sin(a) * d;
            const tx = Math.floor(x / TILE), ty = Math.floor(y / TILE);
            if (tx < 1 || ty < 1 || tx >= L.w - 1 || ty >= L.h - 1 || L.isSolid(tx, ty)) continue;
            const g = new JailGuard(x, y); g.isGoon = true; g.heatPatrol = true; g.aggro = true; g.home = { x, y }; g.countsForGate = false;
            this.enemies.push(g);
            FloatText.add(p.x, p.y - 60, pick(['*TWEEEET!* "There they are!"', 'A Warden patrol! (Too many posters up...)', '"I KNEW I saw that dog!"']), '#ff8fa3', 14);
            break;
        }
    },

    // ---------- CAMERA (follows you around the map) ----------
    cameraTarget() {
        const p = this.player, L = this.level;
        // somebody is ARRIVING (a robot through the wall, a boss out of nowhere)? Make sure you can see them.
        if (this.focus && (this.cinematic || Dialog.active) && this.focus.x !== undefined) {
            const f = this.focus, far = Math.abs(f.x - p.x) > VIEW_W * 0.6 || Math.abs(f.y - p.y) > VIEW_H * 0.6;
            const cx = far ? f.x : (f.x + p.x) / 2, cy = far ? f.y : (f.y + p.y) / 2;
            return { x: clamp(cx - VIEW_W / 2, Math.min(0, L.w * TILE - VIEW_W), Math.max(0, L.w * TILE - VIEW_W)), y: clamp(cy - VIEW_H / 2, Math.min(0, L.h * TILE - VIEW_H), Math.max(0, L.h * TILE - VIEW_H)) };
        }
        if (this.area.cameraTarget) { const t = this.area.cameraTarget(this); if (t) return t; }
        return {
            x: clamp(p.x - VIEW_W / 2, 0, L.w * TILE - VIEW_W),
            y: clamp(p.y - VIEW_H / 2, 0, L.h * TILE - VIEW_H),
        };
    },
    snapCamera() { const t = this.cameraTarget(); this.cam.x = t.x; this.cam.y = t.y; },
    updateCamera(dt) {
        const t = this.cameraTarget(), k = 1 - Math.exp(-8 * dt);
        this.cam.x += (t.x - this.cam.x) * k;
        this.cam.y += (t.y - this.cam.y) * k;
    },

    // ---------- EMBERS (the world above is burning...) ----------
    updateEmbers(dt) {
        if (Math.random() < dt * 14) {
            this.embers.push({ x: rand(0, VIEW_W), y: -10, vy: rand(25, 60), sway: rand(0, 6), size: rand(1, 2.6), life: rand(6, 12) });
        }
        for (const e of this.embers) { e.y += e.vy * dt; e.sway += dt; e.life -= dt; }
        this.embers = this.embers.filter((e) => e.life > 0 && e.y < VIEW_H + 10);
    },
    drawEmbers() {
        ctx.globalCompositeOperation = 'lighter';
        for (const e of this.embers) {
            ctx.globalAlpha = Math.min(1, e.life / 2) * 0.8;
            circle(ctx, e.x + Math.sin(e.sway * 1.5) * 12, e.y, e.size, '#ff8c3a');
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
    },

    // ---------- DRAWING ----------
    draw() {
        const t = performance.now() / 1000;
        ctx.fillStyle = '#0d0a10';
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        switch (this.state) {
            case 'title':  this.drawTitle(t); break;
            case 'intro':  this.drawIntro(t); break;
            case 'picker': Picker.draw(ctx); break;
            case 'map':
                WorldMap.draw(ctx, this, t);
                Particles.draw(ctx);
                this.drawEmbers();
                break;
            case 'shop':   Shop.draw(ctx, this); break;
            case 'ski':    Ski.draw(ctx, this); break;
            case 'row':    Row.draw(ctx, this); break;
            case 'putt':   Putt.draw(ctx, this); break;
            case 'kayak':  Kayak.draw(ctx, this); break;
            case 'rootrun': RootRun.draw(ctx, this); break;
            case 'glide':  Glide.draw(ctx, this); break;
            case 'heli':   Heli.draw(ctx, this); break;
            case 'soccer': Soccer.draw(ctx, this); break;
            case 'bocce':  Bocce.draw(ctx, this); break;
            case 'claw':   Claw.draw(ctx, this); break;
            case 'pong':   Pong.draw(ctx, this); break;
            case 'credits': Credits.draw(ctx, this); break;
            default:       this.drawWorld(); break;
        }
        if (this.state === 'play' && !this.cutPic && !this.truthPic) { const mp = momentForLine(); if (mp) mp(ctx, this.time); }      // SHOW IT HAPPENING
        if (this.notePic && Dialog.active) this.notePic(ctx, t);                // a grey envelope from Box 9 (post.js)
        if (!Dialog.active) Panel.draw(ctx, t);
        Dialog.draw(ctx, t);
        Choice.draw(ctx, t);
        // so you always know when the sound is off
        if (Sound.muted && this.state !== 'title') outlinedText(ctx, 'SOUND OFF (press M)', VIEW_W / 2, 14, 13, '#ff8fa3');
        else if (Sound.ctx === null && this.state !== 'title' && this.state !== 'intro') outlinedText(ctx, 'No sound? Press any key to wake it up!', VIEW_W / 2, 14, 13, '#ffd0a8');
    },

    drawWorld() {
        const sx = (Math.random() - 0.5) * this.shake, sy = (Math.random() - 0.5) * this.shake;
        const A = this.area;
        ctx.save();
        ctx.translate(Math.round(-this.cam.x + sx), Math.round(-this.cam.y + sy));
        this.level.draw(ctx, this.cam, this.time, A.gateHint ? A.gateHint(this) : false);
        for (const k of this.pickups) drawPickup(ctx, k, this.time);
        if (A.drawGround) A.drawGround(ctx, this);
        // draw things lower on the screen last, so they look "in front"
        const asF = playingAs(this);
        const things = [this.dog, ...this.allies.filter((a) => a !== asF), ...(this.heroBuddy ? [this.heroBuddy] : []), ...this.enemies.filter((e) => !e.dead), ...this.npcs, ...Pong.things(this), ...(this.po ? PostOffices.things(this) : [])];
        if (this.player.hp > 0 && !this.player.hidden) things.push(this.player);
        const sortY = (a) => (a.isBoss && a.state === 'air' ? 1e9 : a.y);
        things.sort((a, b) => sortY(a) - sortY(b));
        for (const th of things) {
            th.draw(ctx, this.time, this);
            if (th.stunT > 0) drawDizzyStars(ctx, th.x, th.y - 46, this.time, '#9be7ff');
        }
        for (const s of this.shots) s.draw(ctx, this.time);
        Particles.draw(ctx);
        FloatText.draw(ctx);
        if (A.drawAbove) A.drawAbove(ctx, this);
        if (this.dogGear && this.dog && !this.dog.away) {        // Sparky's tiny black sweater + beanie (his disguise)
            const d = this.dog, f = Math.cos(d.facing) < 0 ? -1 : 1;
            ctx.fillStyle = '#1b1b22'; ctx.beginPath(); ctx.ellipse(d.x, d.y - 3, 13, 7.5, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#c0392b'; ctx.fillRect(d.x - 13, d.y - 4, 26, 2);
            ctx.fillStyle = '#1b1b22'; ctx.beginPath(); ctx.arc(d.x + f * 12, d.y - 12, 8.5, Math.PI, 0); ctx.fill(); circle(ctx, d.x + f * 12, d.y - 21, 2.6, '#c0392b');
        }
        if (this.prompt && !Dialog.active) {
            const bob = Math.sin(this.time * 5) * 3;
            ctx.font = 'bold 14px "Trebuchet MS", Verdana, sans-serif';
            const w = ctx.measureText(this.prompt.text).width + 20;
            rrect(ctx, this.prompt.x - w / 2, this.prompt.y - 13 + bob, w, 26, 8, 'rgba(0,0,0,0.7)');
            outlinedText(ctx, this.prompt.text, this.prompt.x, this.prompt.y + bob, 14, '#ffe066');
        }
        ctx.restore();

        if (A.drawOverlay) A.drawOverlay(ctx, this);
        if (!A.noEmbers) this.drawEmbers();
        if (A.drawOverlay) { /* the dark cave draws its own lighting */ }
        else if (A.look === 'city') this.drawCityHaze();
        else if (A.look === 'hq') this.drawAlarm();
        else if (A.look === 'jail') this.drawJailLights();
        else this.drawVignette();
        const inCut = this.cutaway || ((this.cutPic || this.truthPic || this.notePic || momentForLine()) && Dialog.active);
        if (!this.flashback && !inCut) {          // (no buttons and health bars during a flashback or a picture scene)
            if (this.coinGrab) this.drawCoinGrab(ctx);
            if (typeof Aim !== 'undefined') Aim.draw(ctx, this.time);
            if (!A.noHud) this.drawHUD();               // (some places draw their OWN, like when you drive MEGA-COP)
            if (A.drawHud) A.drawHud(ctx, this);
        }
        if (!inCut && !this.flashback) {
            const heat = this.wantedHeat();
            if (heat !== null) {
                const stars = Math.max(1, Math.ceil(heat * 5));
                outlinedText(ctx, 'WANTED: ' + '★'.repeat(stars) + '☆'.repeat(5 - stars), VIEW_W - 16, VIEW_H - 62, 15, stars >= 4 ? '#ff6f6f' : stars >= 3 ? '#ffd0a8' : '#b6ff9e', 'right');
            }
        }
        if (this.night) this.drawNight();
        if (this.mapView) drawMapView(ctx, this);
        else if (!inCut) this.drawBanner();
        if (this.state === 'paused') this.drawOverlay('PAUSED', ['Press P to keep playing', 'Press X to leave this place']);
        if (this.state === 'over' && this.overTimer > 0.6) {
            this.drawOverlay('YOU GOT TOASTED!', [
                'Don\'t worry - heroes always get back up. (You keep your coins!)',
                this.checkpoint === 'boss' ? 'You\'ll start right outside the boss room.'
                    : ((this.areaId === 'jail' && this.jailCheckpoint) || this.campCheckpoint ? 'You\'ll start back at your last checkpoint.' : ''),
                'ENTER = try again      X = leave',
            ]);
        }
        if (this.state === 'areaWin') this.drawAreaWin();
    },

    // nighttime (the camp by Echo Lake): everything goes dark blue, with a few stars
    drawNight() {
        const k = clamp(this.night.dark, 0, 1);
        if (k <= 0) return;
        ctx.fillStyle = `rgba(6,8,30,${0.82 * k})`; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        ctx.globalAlpha = k;
        for (let i = 0; i < 50; i++) { const h = tileHash(i, 31); circle(ctx, h % VIEW_W, (h >> 5) % 260, 1 + (h % 3) * 0.5, `rgba(255,250,220,${0.4 + Math.sin(this.time * 2 + i) * 0.3})`); }
        if (this.night.fire) { const f = this.night.fire, x = f.x - this.cam.x, y = f.y - this.cam.y; ctx.globalCompositeOperation = 'lighter'; circle(ctx, x, y, 130, 'rgba(255,150,60,0.22)'); circle(ctx, x, y, 50, 'rgba(255,200,120,0.3)'); ctx.globalCompositeOperation = 'source-over'; }
        if (this.night.cut) drawOfficeCut(ctx, this.time);
        if (this.night.pic) this.night.pic(ctx, this.time);
        if (this.night.zzz) outlinedText(ctx, 'z z z', VIEW_W / 2, VIEW_H / 2 - 40, 30, 'rgba(220,230,255,0.8)');
        ctx.globalAlpha = 1;
    },

    drawVignette() {
        const px = this.player.x - this.cam.x, py = this.player.y - this.cam.y;
        const g = ctx.createRadialGradient(px, py, 180, px, py, 650);
        g.addColorStop(0, 'rgba(0,0,0,0)');
        g.addColorStop(1, 'rgba(0,0,0,0.65)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    },

    // Police HQ is on LOCKDOWN: red alarm lights
    drawAlarm() {
        this.drawVignette();
        if (this.bossDefeated) return;
        const pulse = (Math.sin(this.time * 4) + 1) / 2;
        ctx.fillStyle = `rgba(255,30,30,${0.05 + pulse * 0.07})`;
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    },

    // the jail: red alarm lights... until MEGA-COP switches them off
    drawJailLights() {
        this.drawVignette();
        if (!this.alarmOn) return;
        const pulse = (Math.sin(this.time * 4) + 1) / 2;
        ctx.fillStyle = `rgba(255,30,30,${0.05 + pulse * 0.08})`;
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    },

    // the surface is smoky and orange
    drawCityHaze() {
        const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
        g.addColorStop(0, 'rgba(255,90,30,0.22)');
        g.addColorStop(0.4, 'rgba(255,90,30,0.04)');
        g.addColorStop(1, 'rgba(40,10,0,0.25)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        const px = this.player.x - this.cam.x, py = this.player.y - this.cam.y;
        const v = ctx.createRadialGradient(px, py, 260, px, py, 720);
        v.addColorStop(0, 'rgba(0,0,0,0)');
        v.addColorStop(1, 'rgba(20,5,0,0.45)');
        ctx.fillStyle = v;
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    },

    drawHUD() {
        const p = this.player;
        // hearts
        for (let i = 0; i < p.maxHp; i++) {
            const bonus = this.progress.rested && i === p.maxHp - 1;     // the gold one is from a good night's sleep
            const full = bonus ? '#ffd23f' : '#ff4d6d';
            if (p.hp >= i + 1) drawHeart(ctx, 26 + i * 30, 26, 11, full);
            else if (p.hp > i) {          // HALF a heart
                drawHeart(ctx, 26 + i * 30, 26, 11, '#3a2a35');
                ctx.save(); ctx.beginPath(); ctx.rect(26 + i * 30 - 16, 0, 16, 60); ctx.clip(); drawHeart(ctx, 26 + i * 30, 26, 11, full); ctx.restore();
            } else drawHeart(ctx, 26 + i * 30, 26, 11, '#3a2a35');
        }

        // special meter
        const mx = 14, my = 46, mw = 200, mh = 18;
        const full = p.special >= 100;
        rrect(ctx, mx, my, mw, mh, 6, 'rgba(0,0,0,0.6)');
        if (p.special > 0) {
            const g = ctx.createLinearGradient(mx, 0, mx + mw, 0);
            g.addColorStop(0, '#ffb347'); g.addColorStop(1, '#ffe066');
            rrect(ctx, mx + 2, my + 2, Math.max(8, (mw - 4) * p.special / 100), mh - 4, 4, g);
        }
        if (full) {
            ctx.strokeStyle = `rgba(255,255,255,${0.5 + Math.sin(this.time * 10) * 0.5})`;
            ctx.lineWidth = 3;
            ctx.strokeRect(mx - 1, my - 1, mw + 2, mh + 2);
        }
        outlinedText(ctx, full ? 'SPECIAL READY - press Q!' : 'SPECIAL', mx + mw / 2, my + mh / 2 + 1, 12, '#ffffff');

        // dog's BIG BLAZE recharge
        const dy = 74;
        if (this.dog.away || this.dog.caged) {
            rrect(ctx, mx, dy, 130, 14, 5, 'rgba(0,0,0,0.6)');
            outlinedText(ctx, this.areaId === 'home' ? `${SETTINGS.dogName} stayed behind...` : `${SETTINGS.dogName} is in JAIL!`, mx + 140, dy + 7, 12, '#ff8fa3', 'left');
        } else {
            const ready = this.dog.blazeCD <= 0;
            rrect(ctx, mx, dy, 130, 14, 5, 'rgba(0,0,0,0.6)');
            const charge = ready ? 1 : 1 - this.dog.blazeCD / this.dog.blazeMax;
            rrect(ctx, mx + 2, dy + 2, Math.max(6, 126 * charge), 10, 4, ready ? '#ff7b2e' : '#8a4a2a');
            outlinedText(ctx, ready ? `${SETTINGS.dogName}: F = BIG BLAZE` : `${SETTINGS.dogName} recharging...`, mx + 140, dy + 7, 12, '#ffd0a8', 'left');
        }

        // your weapon
        const owned = this.ownedWeapons().length;
        ctx.save(); ctx.translate(mx + 6, 106); ctx.rotate(-0.5); drawWeapon(ctx, p.weaponId, 18); ctx.restore();
        outlinedText(ctx, p.weapon.name + (p.upgrade ? ` +${p.upgrade}` : '') + (owned > 1 ? '   (TAB = switch)' : ''), mx + 40, 104, 13, '#cfe8ff', 'left');

        // your party (friends who joined you)
        let ry = 124;
        // somebody knocked out? Jupiter (V) and Doc (B) can wake them up: say so, loud and clear
        const knocked = [this.dog, ...this.allies].find((f) => f && f.down && !f.away);
        const knockedName = knocked ? (knocked === this.dog ? SETTINGS.dogName : knocked.name) : '';
        const healers = [];
        for (const a of this.allies) {
            const T = a.type, ready = a.powerCD <= 0;
            rrect(ctx, mx, ry, 130, 14, 5, 'rgba(0,0,0,0.6)');
            const charge = ready ? 1 : 1 - a.powerCD / T.powerCooldown;
            rrect(ctx, mx + 2, ry + 2, Math.max(6, 126 * charge), 10, 4, ready ? '#7fd3ff' : '#2f5a7a');
            let label = ready ? `${a.name}: ${T.powerKey.toUpperCase()} = ${T.power}` : `${a.name} recharging...`;
            if (a.down) label = `${a.name} is KNOCKED OUT`;
            else if (knocked && knocked !== a && (a.id === 'jupiter' || a.id === 'doc')) {
                const used = a.id === 'jupiter' ? this.jupiterRevived : this.docRevived, what = a.id === 'jupiter' ? 'WAKE-UP SPELL' : 'WAKE-UP TONIC';
                if (used) label = `${a.name}: ${what} used up here`;
                else { label = ready ? `${a.name}: ${T.powerKey.toUpperCase()} = ${what} for ${knockedName}!` : `${a.name}: ${what} soon (recharging...)`; if (ready) healers.push(`${T.powerKey.toUpperCase()} (${a.name})`); }
            }
            else if (a.scared) label = `${a.name} is SCARED! ${T.powerKey.toUpperCase()} = pay ${SETTINGS.braveryBribe} coins for bravery`;
            else if (a.braveT > 0 && this.area.scaresSteve) label = `${a.name} is BRAVE (for ${Math.ceil(a.braveT)}s)`;
            outlinedText(ctx, label, mx + 140, ry + 7, 12, a.down ? '#ff8fa3' : /WAKE-UP/.test(label) && ready ? '#ffe066' : '#cfe8ff', 'left');
            ry += 22;
        }
        if (this.allies.length) { outlinedText(ctx, 'E = friends menu', mx + 4, ry + 7, 12, '#9be7ff', 'left'); ry += 20; }
        if (knocked && healers.length && Math.sin(this.time * 5) > -0.6)
            outlinedText(ctx, `${knockedName} is KNOCKED OUT!  Press ${healers.join(' or ')} to wake them up!`, VIEW_W / 2, VIEW_H - 92, 17, '#ffe066');
        // Granny's soup
        if (this.progress.seen.carePackage) {
            const pr = this.progress;
            ellipse(ctx, mx + 10, ry + 9, 10, 6, '#c98a3c');
            ellipse(ctx, mx + 10, ry + 5, 9, 3, '#e8a87c');
            let soupText = `Healing Soup x${pr.soup}`;
            if (pr.homeSoup || pr.mushrooms) soupText += `   Homemade x${pr.homeSoup}   Mushrooms x${pr.mushrooms}`;
            outlinedText(ctx, soupText + (pr.soup || pr.homeSoup ? '  (H = drink)' : ''), mx + 26, ry + 7, 12, '#ffd0a8', 'left');
        }
        if (this.progress.reaperStaff && !this.progress.reaperStaffUsed) {
            ry += 20;
            ctx.fillStyle = '#5a4a3a'; ctx.fillRect(mx + 8, ry, 3, 16); circle(ctx, mx + 9.5, ry, 4, '#8e44ff');
            outlinedText(ctx, 'Reaper\'s Staff (saves you ONCE)', mx + 26, ry + 8, 12, '#d8b4ff', 'left');
        }
        // coins
        circle(ctx, VIEW_W - 110, 26, 10, '#ffd23f');
        circle(ctx, VIEW_W - 110, 26, 6, '#f0b400');
        outlinedText(ctx, `x ${this.progress.coins}`, VIEW_W - 94, 27, 20, '#ffe066', 'left');

        // what to do next
        outlinedText(ctx, this.area.goal(this), VIEW_W - 16, 56, 15, '#cfe8ff', 'right');

        // your party's health bars
        if (this.progress.partyHealth) {
            let py = 82;
            for (const f of [this.dog, ...this.allies]) {
                if (!f || f.away || f.caged || f.maxHp === undefined) continue;
                const name = friendName(f, this), bx = VIEW_W - 136;
                outlinedText(ctx, name, bx - 8, py + 6, 12, '#ffffff', 'right');
                rrect(ctx, bx, py, 120, 12, 4, 'rgba(0,0,0,0.6)');
                if (f.down) outlinedText(ctx, f === this.dog ? 'DIZZY...' : 'KNOCKED OUT', bx + 60, py + 6, 10, '#ff8fa3');
                else {
                    const k = f.hp / f.maxHp;
                    rrect(ctx, bx + 2, py + 2, Math.max(4, 116 * k), 8, 3, k > 0.5 ? '#6fdc5a' : k > 0.25 ? '#ffd23f' : '#ff4d6d');
                }
                py += 18;
            }
        }

        // controls reminder for the first little while
        if (this.playTime < 15 && !this.bossFight) {
            ctx.globalAlpha = Math.min(1, (15 - this.playTime) / 2);
            outlinedText(ctx, 'WASD / Arrows = move    SPACE = attack    F = dog fire    Q = special    P = pause    M = sound',
                         VIEW_W / 2, VIEW_H - 18, 13, '#d8d0e8');
            ctx.globalAlpha = 1;
        }
    },

    drawBanner() {
        if (!this.banner) return;
        const b = this.banner;
        const shown = b.max - b.t;
        const alpha = Math.min(1, shown * 3, b.t * 2);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = 'rgba(0,0,0,0.55)';
        ctx.fillRect(0, 120, VIEW_W, b.sub ? 92 : 64);
        const pop = 1 + Math.max(0, 0.3 - shown) * 1.5;
        outlinedText(ctx, b.title, VIEW_W / 2, 152, 38 * pop, '#ffe066');
        if (b.sub) outlinedText(ctx, b.sub, VIEW_W / 2, 192, 18, '#ffffff');
        ctx.globalAlpha = 1;
    },

    drawOverlay(title, lines) {
        ctx.fillStyle = 'rgba(10,5,15,0.7)';
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        outlinedText(ctx, title, VIEW_W / 2, VIEW_H / 2 - 50, 48, '#ffb347');
        lines.filter(Boolean).forEach((line, i) => outlinedText(ctx, line, VIEW_W / 2, VIEW_H / 2 + 10 + i * 32, 20, '#ffffff'));
    },

    drawAreaWin() {
        ctx.fillStyle = 'rgba(10,5,15,0.6)';
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        const w = this.area.win(this);
        outlinedText(ctx, w.title, VIEW_W / 2, 150, 56, '#ffe066');
        w.lines.forEach(([text, color, size], i) => outlinedText(ctx, text, VIEW_W / 2, 225 + i * 50, size, color));
        if (this.winT > 1.5) outlinedText(ctx, 'Press ENTER to keep going', VIEW_W / 2, 470, 22, `rgba(255,255,255,${0.6 + Math.sin(this.winT * 4) * 0.4})`);
    },

    drawBurningSky(t) {
        const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
        g.addColorStop(0, '#5a1a0a'); g.addColorStop(0.35, '#1d0f14'); g.addColorStop(1, '#0d0a10');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        this.drawEmbers();
    },

    drawIntro(t) {
        this.drawBurningSky(t);
        // a little underground home, far away
        for (let x = 0; x <= VIEW_W; x += 30) {
            const h = 30 + Math.sin(x * 0.05 + t * 3) * 12 + Math.sin(x * 0.13 + t * 5) * 6;
            ctx.fillStyle = 'rgba(255,120,40,0.35)';
            ctx.beginPath(); ctx.moveTo(x - 20, 170); ctx.lineTo(x, 170 - h); ctx.lineTo(x + 20, 170); ctx.fill();
        }
        ctx.fillStyle = '#1a120e'; ctx.fillRect(0, 170, VIEW_W, VIEW_H);
        if (!this.titleDog) this.titleDog = new Dog(0, 0);
        const dog = this.titleDog;
        dog.moving = true; dog.walkT = t; dog.facing = 0;
        drawScaled(ctx, dog, VIEW_W / 2, 330, 3, t);
    },

    drawTitle(t) {
        this.drawBurningSky(t);
        const tg = ctx.createLinearGradient(0, 70, 0, 130);
        tg.addColorStop(0, '#ffe066'); tg.addColorStop(1, '#ff5e3a');
        outlinedText(ctx, SETTINGS.gameTitle, VIEW_W / 2, 105, 64, tg);
        outlinedText(ctx, 'The surface is burning. Down in the dungeon, you\'re safe... mostly.', VIEW_W / 2, 165, 19, '#ffd0a8');
        outlinedText(ctx, 'Someday you\'ll face the living fire... and follow it all the way back to the beginning of time.', VIEW_W / 2, 193, 15, '#c9b8d8');

        // show off the hero and the dog
        if (!this.titleHero) {
            this.titleHero = new Player(0, 0, this.progress.look);
            this.titleDog = new Dog(0, 0);
        }
        const hero = this.titleHero, dog = this.titleDog;
        hero.look = this.progress.look; hero.weaponId = this.progress.weapon;
        hero.moving = true; hero.walkT = t; hero.facing = Math.PI / 2;
        dog.moving = true; dog.walkT = t; dog.facing = 0;
        drawScaled(ctx, hero, VIEW_W / 2 - 50, 320, 2.6, t);
        drawScaled(ctx, dog, VIEW_W / 2 + 60, 335, 2.6, t);
        const who = this.hasSave && this.progress.name ? this.progress.name : 'You';
        outlinedText(ctx, `${who} and ${SETTINGS.dogName}, the fire-breathing dog`, VIEW_W / 2, 395, 16, '#ffffff');

        const controls = [
            'WASD or ARROWS - move',
            'SPACE - attack      TAB - switch weapon',
            `F - ${SETTINGS.dogName} breathes a BIG BLAZE`,
            'Q - SPIN STORM special (when the meter is full)',
            'ENTER - talk      P - pause      M - sound on/off',
        ];
        rrect(ctx, VIEW_W / 2 - 230, 420, 460, 150, 14, 'rgba(0,0,0,0.45)');
        controls.forEach((c, i) => outlinedText(ctx, c, VIEW_W / 2, 443 + i * 26, 16, '#e8ddff'));
        const pulse = `rgba(255,224,102,${0.6 + Math.sin(t * 4) * 0.4})`;
        if (this.hasSave) outlinedText(ctx, 'ENTER = keep playing        N = new game', VIEW_W / 2, 605, 24, pulse);
        else outlinedText(ctx, 'Press ENTER to start', VIEW_W / 2, 605, 26, pulse);
    },
};

// ---------- PICKUPS (coins and hearts) ----------
function makePickup(type, x, y, still = false) {
    const a = rand(0, Math.PI * 2), s = still ? 0 : rand(60, 160);
    return { type, x, y, r: 6, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: still ? 1 : 0 };
}
function drawPickup(ctx, k, time) {
    const bob = Math.sin(time * 4 + k.x) * 3;
    ellipse(ctx, k.x, k.y + 9, 7, 3, 'rgba(0,0,0,0.3)');
    if (k.type === 'key') {
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, k.x, k.y + bob, 18, `rgba(255,224,102,${0.3 + Math.sin(time * 6) * 0.15})`);
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(k.x - 6, k.y + bob, 5, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#ffd23f';
        ctx.fillRect(k.x - 1, k.y + bob - 1.5, 13, 3); ctx.fillRect(k.x + 8, k.y + bob, 3, 6); ctx.fillRect(k.x + 4, k.y + bob, 2.5, 4);
        return;
    }
    if (k.type === 'mushroom') {      // a little glowing mushroom to pick
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, k.x, k.y + bob - 2, 14, `rgba(120,255,170,${0.18 + Math.sin(time * 3 + k.x) * 0.08})`);
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = '#e8e2f0'; ctx.fillRect(k.x - 2, k.y + bob - 2, 4, 8);
        ctx.fillStyle = '#7fffb0'; ctx.beginPath(); ctx.arc(k.x, k.y + bob - 1, 7, Math.PI, 0); ctx.fill();
        circle(ctx, k.x - 3, k.y + bob - 4, 1.5, '#ffffff'); circle(ctx, k.x + 2, k.y + bob - 5, 1.2, '#ffffff');
        return;
    }
    if (k.type === 'coin') {
        const squish = Math.abs(Math.cos(time * 4 + k.y));
        ellipse(ctx, k.x, k.y + bob, 7 * squish + 1, 7, '#ffd23f');
        ellipse(ctx, k.x, k.y + bob, 4 * squish + 0.5, 4, '#f0b400');
    } else {
        const pulse = 1 + Math.sin(time * 6) * 0.1;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, k.x, k.y + bob, 14, 'rgba(255,77,109,0.25)');
        ctx.globalCompositeOperation = 'source-over';
        drawHeart(ctx, k.x, k.y + bob, 9 * pulse, '#ff4d6d');
    }
}

// ---------- THE GAME LOOP ----------
// Every frame: figure out how much time passed, update the
// world, draw it, and ask the browser for the next frame.
let lastTime = performance.now();
function frame(now) {
    const dt = Math.min(1 / 30, (now - lastTime) / 1000);
    lastTime = now;
    game.update(dt);
    game.draw();
    Input.endFrame();
    requestAnimationFrame(frame);
}
Input.init();
// closing or refreshing the page? Save where you are first.
window.addEventListener('pagehide', () => { if (game.hasSave && !['title', 'intro', 'picker'].includes(game.state)) game.save(); });
window.addEventListener('beforeunload', () => { if (game.hasSave && !['title', 'intro', 'picker'].includes(game.state)) game.save(); });
requestAnimationFrame(frame);
