// ============================================================
//  HUSH.JS - THE BACK WAY, HUSH CITY, and THE QUIET ROOM
//
//  Hush City is where the President keeps his thugs. It isn't on
//  any map. You get there from the Wide Open: at the far EAST end
//  of Burrowtown's main road, the wall... isn't a wall.
//
//  THE BACK WAY - the hidden tunnel behind that wall.
//     ROBOT GLOOM comes crashing through the signpost (it's a FAKE!)
//     THE GRUMBLE GARAGE: thugs hanging out. Hide in a box and LISTEN.
//     SUDS & THUDS: the laundromat. Get THUG GEAR (a logic puzzle!)
//     THE DOOR: secret knock, password, handshake.
//  HUSH CITY - everybody whispers. Robbers everywhere. Hiding spots
//     everywhere. And a scientist in the Lockup...
//  THE QUIET ROOM - BOSS MUFFLER'S clubhouse. He has the President's
//     walkie-talkie. Then the VICE PRESIDENT shows up... and her patrol
//     chases you UP the stairs. Off the roof. By PARAGLIDER.
//
//  Back Way letters:
//    #  rock   .  floor   ,  dirt road   X  back to the Wide Open
//    Y  the signpost   z  where the metal shutters slam down (boss fight)
//    q  rubble   c  crates   B  the barrel fire   n  a cardboard box (HIDE!)
//    U  the laundromat   u  its counter window   t  a table of laundry
//    H  THE DOOR   1 Mrs. Lint   2-4 thugs   5 the lookout   F  Robot Gloom
// ============================================================
const BACK_1 = [
    '################################################################################',
    '################################################################################',
    '##################################....cc.....4.....c.....#UUUUUUUUUUUUU#########',
    '#############...................##.........2.B.3........c#UUUUUUUUUUUUU........#',
    '#############..q.............q..##.n.....................#UUUUUUUUUUUUU........#',
    '#############.........F.........##...........5......n....#UUUUUUUUUUUUU....h...#',
    '#############.............q.....##......n................#UUUUUUUUUUUUU........#',
    '#############...................##c......................#UUUUUUUUUUUUU........#',
    '#############...................##c...ccccccccccccccc...c#UUUUUUuUUUUUU........#',
    'X............z........Y........z...............................1..t............#',
    'X,,P,,,,,,,,,z,,,,,,,,,,,,,,,,,z,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,.......H#',
    'X,,,,,,,,,,,,z,,,,,,,,,,,,,,,,,z,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,........#',
    'X............z.................z...............................................#',
    '#############..................................................................#',
    '#############...................................q..............................#',
    '#############.....q........$................................q..................#',
    '#############.......$...................q.........................$......q.....#',
    '#############..q.............q..............$..................................#',
    '#############..................................................................#',
    '################################################################################',
    '################################################################################',
    '################################################################################'
];
const HUSH_1 = [
    '########################################################################',
    '#......................................................................#',
    '#.L.........................n..............n.........................L.#',
    '#......................................................................#',
    '#...##########....##########...QQQQQQQQQQ...##########....##########...#',
    '#...##########....##########...QQQQQQQQQQ...##########....##########...#',
    '#...##########....##########...QQQQQQQQQQ...##########....##########...#',
    '#...##########....##########...QQQQQQQQQK...##########....##########...#',
    '#...##########....##########...QQQQQQQQQQ...##########....##########...#',
    '#...##########....##########...QQQQQQQQQQ...##########....##########...#',
    '#...####W#####....####W#####...QQQQTQQQQQ...##########....##########...#',
    '#............................n.........................................#',
    '#..............n........e.................n.......e.....n............n.#',
    '#.........$.....................########...............4r.........$....#',
    '#.n..............................VVVVVV................................#',
    '#...##########....#####...,,,,,,,,,,,,,,,,,,,,...#####....##########...#',
    '#...##########....#####...,L,,,,,,,,,,,,,,,,L,...#####....##########...#',
    '#...##########....#####...,,,,,,,,,,,,,,,,,,,,...#####....##########...#',
    '#...##########..1r#####...,,,,,,,,,,,,,,,,3,,,...#####....##########...#',
    '#...##########....#####...,,,,,,,,,,,,,,,,,,,,...#####....##########...#',
    '#...##########....#####...,,,,,,,,,,,,,,,,,,,,...#####....##########E..#',
    '#...##########....#####..$,,,,,,,,,oo,,,,,,,,,...#####....####W#####...#',
    '#X................#####...,,,,,,,,,,,,,,,,,,,,...#####.................#',
    '#X.P...........n..#####...,,,,,,,,,,,,,,,,,,,,...#####.................#',
    '#X................#####...,,,,2,,,,,,,,,,,,,,,...#####..n......6r......#',
    '#.................#####...,,,,,,,,,,,,,,,,,,,,...#####.................#',
    '#...JJJJJJJJJJ....#####...,,,,,,,,,,,,,,,,,,,,...#####....##########...#',
    '#...JJJJJJJJJJ....#####...,L,,,,,,,,,,,,,,,,L,...#####....##########...#',
    '#...JJJJJJJJJJ....##S##...,,,,,,,,,,,,,,,,,,,,...#####....##########...#',
    '#...JJJJJJJJJj.f..........................................##########...#',
    '#...JJJJJJJJJJ..........n.............8.................E.##########.h.#',
    '#...JJJJJJJJJJ.................................n..........##########...#',
    '#...JJJJJJJJJJ................n....e.....n................##########...#',
    '#.h...........n.n...........................................$........n.#',
    '#.................##########................##########.................#',
    '#.................##########................##########.................#',
    '#...##########....##########................##########....##########...#',
    '#...##########....##########................##########....##########...#',
    '#...##########.E..##########................##########....##########...#',
    '#...##########....##########................##########....##########...#',
    '#...##########....##########................####W#####....##########...#',
    '#...##########............................................##########...#',
    '#...##########............................................##########...#',
    '#.L.....................5r....e....n..........7r.....................L.#',
    '#...............n................$......................n..............#',
    '########################################################################'
];
const QUIET_1 = [
    '###########RRRR###########',
    '#........................#',
    '#...oo...................#',
    '#........dddddddd........#',
    '#........................#',
    '#........................#',
    '#w..........F...........w#',
    '#w......................w#',
    '#........................#',
    '#..p..................p..#',
    '#........................#',
    '#........................#',
    '#w......................w#',
    '#w......................w#',
    '#........................#',
    '#..p..................p..#',
    '#........................#',
    '#...........P............#',
    '#........................#',
    '###########XXXX###########'
];
const STAIRS_1 = [      // (each floor is a little maze of crates now)
    '################',
    '##RRR###########',
    '##RRR###########',
    '##RRR###########',
    '##===###########',
    '##===###########',
    '#....c....c....#',
    '#.cc.c.cc.c.cc.#',
    '#..c...c....c..#',
    '#c.cccc.cccc.c.#',
    '#.....c....c...#',
    '#.ccc.c.cc.c.cc#',
    '#.....c........#',
    '###########===##',
    '###########===##',
    '###########===##',
    '#.c.......c....#',
    '#.c.ccc.c.c.cc.#',
    '#.c...c.c...c..#',
    '#.ccc.c.cccc.c.#',
    '#.....c......c.#',
    '#.ccccc...cc.c.#',
    '#.........c....#',
    '##===###########',
    '##===###########',
    '##===###########',
    '#.....c........#',
    '#.cc..c.ccccc..#',
    '#..c..c.....c..#',
    '#c.c.cccc.c.c.c#',
    '#..c......c....#',
    '#.ccccc.c.cccc.#',
    '#.......c......#',
    '###########===##',
    '###########===##',
    '###########===##',
    '#..cc.....c....#',
    '#.....cc..c.cc.#',
    '#.ccc..c..c..c.#',
    '#...c..c.ccc.c.#',
    '#.c.c..P.....c.#',
    '#.c..c....cc...#',
    '#######ee#######',
    '#######..#######'
];

// ============================================================
// PANEL - little puzzle screens that pop up over the game
//   KNOCK      - listen to a knock, then knock it back (SPACE)
//   HANDSHAKE  - do the secret handshake (ARROW keys)
//   LAUNDRY    - match the claim tickets to the right hooks
// ============================================================
const HUSH_KNOCK = [2, 1, 3];                     // the secret knock: knock-knock... knock... knock-knock-knock
const HUSH_SHAKE = ['up', 'down', 'left', 'left', 'right'];   // high, low, fist, fist, elbow
const SHAKE_NAMES = { up: 'HIGH FIVE', down: 'LOW FIVE', left: 'FIST BUMP', right: 'ELBOW' };
const SHAKE_ICONS = { up: '▲', down: '▼', left: '◀', right: '▶' };
function knockDots(pattern) { return pattern.map((n) => '●'.repeat(n)).join('   '); }

// the junk on Boss Muffler's top shelf (Steve's tongue grabs these when he misses)
const TONGUE_JUNK = [
    { dx: -110, y: 150, say: '*SHLURP* ...a potted cactus. OW. OW OW OW.', draw(ctx, x, y) { rrect(ctx, x - 9, y + 4, 18, 14, 3, '#a0522d'); rrect(ctx, x - 5, y - 16, 10, 22, 4, '#3f8a40'); } },
    { dx: -60, y: 146, say: '*SHLURP* ...a trophy. "WORLD\'S QUIETEST BOSS." Huh.', draw(ctx, x, y) { ctx.fillStyle = '#ffd23f'; ctx.fillRect(x - 3, y, 6, 14); ctx.beginPath(); ctx.arc(x, y - 4, 10, 0, Math.PI); ctx.fill(); rrect(ctx, x - 8, y + 12, 16, 6, 2, '#5a3a22'); } },
    { dx: 70, y: 150, say: '*SHLURP* ...his SANDWICH. *chomp* ...Worth it.', draw(ctx, x, y) { rrect(ctx, x - 14, y - 2, 28, 8, 3, '#e8c890'); ctx.fillStyle = '#6fdc5a'; ctx.fillRect(x - 14, y + 5, 28, 3); rrect(ctx, x - 14, y + 8, 28, 8, 3, '#e8c890'); } },
    { dx: 115, y: 146, say: '*SHLURP* ...a jar of buttons? Who KEEPS these?', draw(ctx, x, y) { rrect(ctx, x - 9, y - 6, 18, 22, 4, 'rgba(200,230,255,0.7)'); for (let i = 0; i < 4; i++) circle(ctx, x - 4 + (i % 2) * 8, y + 2 + Math.floor(i / 2) * 7, 3, ['#ff4d6d', '#ffd23f', '#2f80ed', '#6fdc5a'][i]); } },
];

// the laundry hooks at SUDS & THUDS (left to right)
const LAUNDRY_HOOKS = [
    { color: '#1b1b22', name: 'black', size: 0.8, hat: 'stripes' },
    { color: '#6a2a9a', name: 'purple', size: 1.6, hat: null },
    { color: '#1b1b22', name: 'black', size: 1.0, hat: null },
    { color: '#6a6a74', name: 'grey', size: 1.0, hat: 'stripes' },
    { color: '#6a6a74', name: 'grey', size: 0.8, hat: null },
    { color: '#1b1b22', name: 'black', size: 1.0, hat: 'shades' },
];
// the lost tickets. The hook numbers washed off... but the notes didn't.
const LAUNDRY_TICKETS = [
    { owner: 'LEFTY', note: '"Mine\'s grey. I never take my hat off. Not even in the bath."', hook: 3 },
    { owner: 'SID', note: '"Black, and NOT the little one. You know me. I\'m the one with the SUNGLASSES."', hook: 5 },
    { owner: 'MUMBLES', note: '"Mmph. Same color as Sid\'s. Mmph. Stripy hat."', hook: 0 },
    { owner: 'TINY', note: '"Two hooks LEFT of Lefty\'s. Don\'t laugh at the size."', hook: 1 },
];

const Panel = {
    kind: null,
    get active() { return !!this.kind; },
    close(cb) { this.kind = null; if (cb) cb(); },

    // ---- KNOCK ----
    // o = { pattern, demo (play it first?), title, hint, prop ('barrel' or 'door'), onWin, onFail, onQuit }
    openKnock(o) {
        this.kind = 'knock'; this.o = o; this.t = 0; this.taps = []; this.lit = -1; this.result = null;
        this.events = [];
        let at = 0.9;
        o.pattern.forEach((n, g) => { for (let i = 0; i < n; i++) { this.events.push({ at, g }); at += 0.3; } at += 0.55; });
        this.demoEnd = at + 0.2;
        this.phase = o.demo ? 'demo' : 'play';
        if (!o.demo) this.t = 0;
    },
    tapGroups(taps) {
        const g = [];
        taps.forEach((t, i) => { if (i === 0 || t - taps[i - 1] > 0.5) g.push(1); else g[g.length - 1]++; });
        return g;
    },
    updateKnock(dt) {
        const o = this.o;
        this.t += dt;
        if (this.result) {
            this.result.t -= dt;
            if (this.result.t <= 0) { const ok = this.result.ok; this.close(ok ? o.onWin : o.onFail); }
            return;
        }
        if (Input.hit('escape')) { this.close(o.onQuit); return; }
        if (this.phase === 'demo') {
            for (const e of this.events) if (!e.done && this.t >= e.at) { e.done = true; this.flash = 0.15; Sound.play('thud'); }
            if (this.t > this.demoEnd) { this.phase = 'play'; this.t = 0; this.taps = []; }
            return;
        }
        if (Input.hit(' ', 'enter')) { this.taps.push(this.t); this.flash = 0.15; Sound.play('thud'); }
        const last = this.taps[this.taps.length - 1];
        if (this.taps.length && this.t - last > 1.2) {
            const got = this.tapGroups(this.taps);
            const ok = got.length === o.pattern.length && got.every((n, i) => n === o.pattern[i]);
            this.result = { ok, t: 1.3, got };
            Sound.play(ok ? 'unlock' : 'nope');
        }
    },
    drawKnock(ctx, time) {
        const o = this.o, W = VIEW_W, H = VIEW_H;
        ctx.fillStyle = 'rgba(8,5,12,0.88)'; ctx.fillRect(0, 0, W, H);
        outlinedText(ctx, o.title, W / 2, 60, 30, '#ffe066');
        const fl = Math.max(0, (this.flash || 0)); this.flash = fl - 1 / 60;
        const cx = W / 2, cy = 260, sh = fl > 0 ? rand(-4, 4) : 0;
        if (o.prop === 'barrel') {
            rrect(ctx, cx - 70 + sh, cy - 90, 140, 180, 30, '#7a5236');
            ctx.fillStyle = '#4a3020'; ctx.fillRect(cx - 72 + sh, cy - 60, 144, 10); ctx.fillRect(cx - 72 + sh, cy + 50, 144, 10);
        } else {
            rrect(ctx, cx - 90 + sh, cy - 130, 180, 250, 6, '#2a2228');
            for (let i = 0; i < 4; i++) { ctx.fillStyle = '#3a3038'; ctx.fillRect(cx - 80 + sh, cy - 120 + i * 60, 160, 48); }
            rrect(ctx, cx - 40 + sh, cy - 100, 80, 20, 4, '#0a0608');
        }
        if (fl > 0) { ctx.globalCompositeOperation = 'lighter'; circle(ctx, cx, cy, 120, `rgba(255,220,160,${fl * 1.5})`); ctx.globalCompositeOperation = 'source-over'; outlinedText(ctx, 'KNOCK!', cx + rand(-6, 6), cy - 150, 26, '#ffffff'); }
        // the dots
        let line = '';
        if (this.phase === 'demo') {
            const done = this.events.filter((e) => e.done);
            const g = []; for (const e of done) { if (!g[e.g]) g[e.g] = 0; g[e.g]++; }
            line = g.map((n) => '●'.repeat(n || 0)).join('   ');
            outlinedText(ctx, 'LISTEN...', W / 2, 440, 24, '#cfe8ff');
        } else {
            const got = this.result ? this.result.got : this.tapGroups(this.taps);
            line = got.map((n) => '●'.repeat(n)).join('   ');
            outlinedText(ctx, this.taps.length ? '(stop for a moment when you\'re done)' : 'Your turn! Press SPACE to knock. Leave little pauses between the groups.', W / 2, 440, 18, '#cfe8ff');
        }
        outlinedText(ctx, line || ' ', W / 2, 490, 40, '#ffe066');
        if (o.hint) outlinedText(ctx, o.hint, W / 2, 545, 16, '#d8b4ff');
        if (this.result) outlinedText(ctx, this.result.ok ? 'THAT\'S IT!' : 'Hmm... not quite.', W / 2, 395, 30, this.result.ok ? '#b6ff9e' : '#ff8fa3');
        outlinedText(ctx, 'ESC = stop', W - 70, H - 20, 12, 'rgba(255,255,255,0.5)');
    },

    // ---- HANDSHAKE ----
    openShake(o) { this.kind = 'shake'; this.o = o; this.moves = []; this.result = null; this.t = 0; this.pose = null; },
    updateShake(dt) {
        const o = this.o;
        this.t += dt;
        if (this.result) { this.result.t -= dt; if (this.result.t <= 0) { const ok = this.result.ok; this.close(ok ? o.onWin : o.onFail); } return; }
        if (Input.hit('escape')) { this.close(o.onQuit); return; }
        const keys = { up: ['arrowup', 'w'], down: ['arrowdown', 's'], left: ['arrowleft', 'a'], right: ['arrowright', 'd'] };
        for (const [m, ks] of Object.entries(keys)) {
            if (!Input.hit(...ks)) continue;
            this.moves.push(m); this.pose = { m, t: 0.35 }; Sound.play(m === 'right' ? 'bonk' : 'clank');
            if (this.moves.length >= HUSH_SHAKE.length) {
                const ok = this.moves.every((x, i) => x === HUSH_SHAKE[i]);
                this.result = { ok, t: 1.3 }; Sound.play(ok ? 'unlock' : 'nope');
            }
        }
        if (this.pose) { this.pose.t -= dt; if (this.pose.t <= 0) this.pose = null; }
    },
    drawShake(ctx, time) {
        const o = this.o, W = VIEW_W, H = VIEW_H;
        ctx.fillStyle = 'rgba(8,5,12,0.88)'; ctx.fillRect(0, 0, W, H);
        outlinedText(ctx, 'THE HANDSHAKE', W / 2, 60, 30, '#ffe066');
        outlinedText(ctx, 'A big hand comes out of the door slot... and waits.', W / 2, 98, 16, '#cfe8ff');
        // two hands meeting
        const cx = W / 2, cy = 250, m = this.pose && this.pose.m;
        const dy = m === 'up' ? -50 : m === 'down' ? 50 : 0, dx = m ? -30 : 0;
        rrect(ctx, cx + 40, cy - 30 + dy, 130, 60, 26, '#8d5524');       // theirs
        rrect(ctx, cx - 170 - dx, cy - 30 + dy, 130, 60, 26, game.progress.look.skin);   // yours
        if (m === 'left') { circle(ctx, cx - 20, cy + dy, 34, game.progress.look.skin); circle(ctx, cx + 20, cy + dy, 34, '#8d5524'); }
        if (m === 'right') { outlinedText(ctx, 'BONK.', cx, cy - 70, 22, '#ffffff'); }
        if (m) outlinedText(ctx, SHAKE_NAMES[m] + '!', cx, cy + 90, 26, '#ffffff');
        const row = this.moves.map((x) => SHAKE_ICONS[x]).join('  ');
        outlinedText(ctx, row || ' ', W / 2, 420, 34, '#ffe066');
        outlinedText(ctx, `${this.moves.length} / ${HUSH_SHAKE.length}`, W / 2, 460, 16, '#cfe8ff');
        outlinedText(ctx, '▲ = high five    ▼ = low five    ◀ = fist bump    ▶ = elbow', W / 2, 510, 17, '#cfe8ff');
        if (o.hint) outlinedText(ctx, o.hint, W / 2, 550, 16, '#d8b4ff');
        if (this.result) outlinedText(ctx, this.result.ok ? '*nod*' : '"...That ain\'t it."', W / 2, 370, 28, this.result.ok ? '#b6ff9e' : '#ff8fa3');
        outlinedText(ctx, 'ESC = stop', W - 70, H - 20, 12, 'rgba(255,255,255,0.5)');
    },

    // ---- LAUNDRY ----
    openLaundry(o) { this.kind = 'laundry'; this.o = o; this.tk = 0; this.hk = 0; this.claimed = LAUNDRY_TICKETS.map(() => false); this.say = '"Read me a ticket, hon. Point at the hook."'; this.misses = 0; this.doneT = 0; },
    updateLaundry(dt) {
        const o = this.o;
        if (this.doneT > 0) { this.doneT -= dt; if (this.doneT <= 0) this.close(o.onWin); return; }
        if (Input.hit('escape')) { this.close(o.onQuit); return; }
        const n = LAUNDRY_TICKETS.length;
        const step = (d) => { for (let i = 1; i <= n; i++) { const k = (this.tk + d * i + n * 4) % n; if (!this.claimed[k]) { this.tk = k; return; } } };
        if (Input.hit('arrowup', 'w')) { step(-1); Sound.play('select'); }
        if (Input.hit('arrowdown', 's')) { step(1); Sound.play('select'); }
        if (Input.hit('arrowleft', 'a')) { this.hk = (this.hk + 5) % 6; Sound.play('select'); }
        if (Input.hit('arrowright', 'd')) { this.hk = (this.hk + 1) % 6; Sound.play('select'); }
        if (Input.hit('enter', ' ')) {
            const T = LAUNDRY_TICKETS[this.tk];
            if (this.claimed[this.tk]) return;
            if (this.claimed.some((c, i) => c && LAUNDRY_TICKETS[i].hook === this.hk)) { this.say = '"You already took THAT one, hon."'; Sound.play('nope'); return; }
            if (T.hook === this.hk) {
                this.claimed[this.tk] = true; Sound.play('buy');
                this.say = pick(['"Mm-hm. Here you go."', '"That\'s the one."', '"*hands it over without looking up*"']);
                if (this.claimed.every(Boolean)) { this.say = '"That\'s all of \'em. Don\'t tell me who you are. I don\'t wanna know."'; this.doneT = 2.4; Sound.play('win'); }
                else step(1);
            } else {
                this.misses++; Sound.play('nope');
                this.say = this.misses === 2 ? '"...Hm." (She almost looks up. Careful!)' : pick(['"Nope. Read it again, hon."', '"That\'s not what the ticket says."']);
                if (this.misses >= 3) { this.close(o.onFail); return; }
            }
        }
    },
    drawLaundry(ctx, time) {
        const W = VIEW_W;
        ctx.fillStyle = '#2a2430'; ctx.fillRect(0, 0, W, VIEW_H);
        outlinedText(ctx, 'SUDS & THUDS: THE LOST TICKETS', W / 2, 34, 26, '#ffe066');
        // the rail of hooks
        ctx.fillStyle = '#8a8a94'; ctx.fillRect(60, 84, W - 120, 6);
        LAUNDRY_HOOKS.forEach((h, i) => {
            const x = 130 + i * 140, y = 96, taken = this.claimed.some((c, k) => c && LAUNDRY_TICKETS[k].hook === i);
            outlinedText(ctx, String(i + 1), x, 70, 20, i === this.hk ? '#ffe066' : '#cfe8ff');
            if (i === this.hk) rrect(ctx, x - 62, 52, 124, 230, 12, 'rgba(255,224,102,0.18)');
            ctx.strokeStyle = '#c9c9d9'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, 86); ctx.lineTo(x, y + 6); ctx.stroke();
            if (taken) { outlinedText(ctx, '(taken)', x, 170, 14, '#9a9aa8'); return; }
            const s = h.size;
            // the jacket on its hanger
            ctx.strokeStyle = '#c9c9d9'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 30 * s, y + 18); ctx.lineTo(x, y + 6); ctx.lineTo(x + 30 * s, y + 18); ctx.stroke();
            rrect(ctx, x - 30 * s, y + 16, 60 * s, 90 * s, 10, h.color);
            ctx.fillStyle = shadeColor(h.color, 30); ctx.fillRect(x - 2, y + 16, 4, 90 * s);
            rrect(ctx, x - 44 * s, y + 20, 16 * s, 60 * s, 6, h.color); rrect(ctx, x + 28 * s, y + 20, 16 * s, 60 * s, 6, h.color);
            // the hat (or sunglasses) hanging on the hook
            const hy = y + 30 + 90 * s;
            if (h.hat === 'stripes') { ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.arc(x, hy + 22, 16, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 16, hy + 12, 32, 3); ctx.fillRect(x - 13, hy + 5, 26, 3); }
            if (h.hat === 'shades') { ctx.fillStyle = '#0a0a0a'; rrect(ctx, x - 20, hy + 10, 16, 10, 4, '#0a0a0a'); rrect(ctx, x + 4, hy + 10, 16, 10, 4, '#0a0a0a'); ctx.fillRect(x - 4, hy + 13, 8, 2); }
            outlinedText(ctx, s > 1.2 ? 'HUGE' : s < 0.9 ? 'small' : 'medium', x, 290, 13, '#cfe8ff');
        });
        // the tickets
        LAUNDRY_TICKETS.forEach((T, i) => {
            const y = 320 + i * 54, sel = i === this.tk && !this.claimed[i];
            rrect(ctx, 60, y, W - 120, 46, 8, this.claimed[i] ? 'rgba(80,160,80,0.35)' : sel ? 'rgba(255,224,102,0.35)' : 'rgba(255,255,255,0.08)');
            outlinedText(ctx, (sel ? '▶ ' : '') + 'TICKET: ' + T.owner, 76, y + 16, 15, '#ffe066', 'left');
            outlinedText(ctx, T.note, 76, y + 35, 14, '#ffffff', 'left');
            if (this.claimed[i]) outlinedText(ctx, `hook ${T.hook + 1}  ✓`, W - 80, y + 24, 16, '#b6ff9e', 'right');
        });
        rrect(ctx, 60, VIEW_H - 64, W - 120, 30, 8, 'rgba(0,0,0,0.5)');
        outlinedText(ctx, 'Mrs. Lint: ' + this.say, W / 2, VIEW_H - 49, 15, '#ffd0a8');
        for (let i = 0; i < 3; i++) outlinedText(ctx, i < this.misses ? '✖' : '○', W - 110 + i * 22, 34, 16, i < this.misses ? '#ff4d6d' : '#9a9aa8');
        outlinedText(ctx, 'wrong:', W - 130, 34, 12, '#cfe8ff', 'right');
        outlinedText(ctx, 'UP/DOWN = pick a ticket     LEFT/RIGHT = pick a hook     ENTER = "That one!"     ESC = stop', W / 2, VIEW_H - 14, 13, '#cfe8ff');
    },

    // ---- STEVE'S TONGUE: grab the walkie off the rocking shelf ----
    //   LEFT/RIGHT = aim   SPACE = SHLURP!   (aim where it's GOING to be)
    openTongue(o) { this.kind = 'tongue'; this.o = o; this.t = 0; this.aim = -Math.PI / 2; this.shot = null; this.tries = 0; this.got = null; this.gone = []; this.say = 'Steve: "Okay. Okay okay okay. I can do this."'; this.doneT = 0; },
    shelfX() { return VIEW_W / 2 + Math.sin(this.t * 1.15) * 170 + Math.sin(this.t * 2.7) * 30; },
    updateTongue(dt) {
        const o = this.o;
        this.t += dt;
        if (this.doneT > 0) { this.doneT -= dt; if (this.doneT <= 0) this.close(o.onWin); return; }
        if (Input.hit('escape')) { this.close(o.onQuit); return; }
        const base = { x: VIEW_W / 2, y: 560 };
        if (!this.shot) {
            if (Input.down('a', 'arrowleft')) this.aim -= dt * 1.2;
            if (Input.down('d', 'arrowright')) this.aim += dt * 1.2;
            this.aim = clamp(this.aim, -Math.PI + 0.35, -0.35);
            if (Input.hit(' ', 'enter')) { this.shot = { len: 0, out: true }; this.tries++; Sound.play('tongue'); }
            return;
        }
        const S = this.shot;
        if (S.out) {
            S.len += 900 * dt;
            const tip = { x: base.x + Math.cos(this.aim) * S.len, y: base.y + Math.sin(this.aim) * S.len };
            const wx = this.shelfX(), wy = 150;
            if (Math.hypot(tip.x - wx, tip.y - wy) < 26) { S.out = false; S.grab = 'walkie'; Sound.play('freed'); return; }
            // ...or something else on the shelves
            for (const it of TONGUE_JUNK) { if (this.gone.includes(it)) continue; const ix = this.shelfX() + it.dx, iy = it.y; if (Math.hypot(tip.x - ix, tip.y - iy) < 22) { S.out = false; S.grab = it; Sound.play('squeak'); return; } }
            if (S.len > 520 || tip.y < 40) { S.out = false; S.grab = null; Sound.play('bonk'); }
            return;
        }
        S.len -= 1100 * dt;
        if (S.len > 0) return;
        if (S.grab === 'walkie') { this.say = 'Steve: "*SHLURP* ...GOT IT! I got it! Nobody said it was SLIMY! ...Oh. That\'s me."'; this.doneT = 2.2; Sound.play('win'); this.got = 'walkie'; }
        else if (S.grab) { this.say = 'Steve: "' + S.grab.say + '"'; this.gone.push(S.grab); }      // (it's off the shelf now, for good)
        else this.say = 'Steve: "' + pick(['*SHLURP* ...missed.', 'My tongue is TIRED.', 'Hold STILL, shelf!']) + '"' + (this.tries >= 3 ? '   Doc: "Aim where it WILL be. Not where it IS."' : '');
        this.shot = null;
    },
    drawTongue(ctx, time) {
        const W = VIEW_W, H = VIEW_H;
        ctx.fillStyle = '#2a1f30'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#3a2a40'; ctx.fillRect(0, 0, W, 300);
        outlinedText(ctx, 'THE TOP SHELF', W / 2, 28, 26, '#ffe066');
        // the rocking shelf (it sways on its wobbly bracket)
        const sx = this.shelfX(), tilt = Math.cos(this.t * 1.15) * 0.08;
        ctx.save(); ctx.translate(sx, 170); ctx.rotate(tilt);
        rrect(ctx, -150, 0, 300, 14, 3, '#7a5236'); ctx.fillStyle = '#5a3a22'; ctx.fillRect(-4, 14, 8, 30);
        ctx.restore();
        // stuff on the shelf
        for (const it of TONGUE_JUNK) { if (this.gone.includes(it) || (this.shot && this.shot.grab === it && !this.shot.out)) continue; it.draw(ctx, sx + it.dx, it.y, time); }
        if (!(this.got || (this.shot && this.shot.grab === 'walkie' && !this.shot.out))) {
            rrect(ctx, sx - 12, 130, 24, 36, 4, '#2b2b33'); ctx.fillStyle = '#8a8a94'; ctx.fillRect(sx + 6, 110, 3, 22); circle(ctx, sx + 7.5, 108, 3, '#ff4d3a');
            outlinedText(ctx, 'PRES. ONLY', sx, 176, 8, '#ffffff');
        }
        // Steve (and his tongue)
        const base = { x: W / 2, y: 560 };
        drawLizard(ctx, base.x, base.y + 30, { facing: -Math.PI / 2 }, time);
        const len = this.shot ? Math.max(0, this.shot.len) : 30;
        const tip = { x: base.x + Math.cos(this.aim) * len, y: base.y + Math.sin(this.aim) * len };
        if (!this.shot) {
            ctx.setLineDash([8, 8]); ctx.strokeStyle = 'rgba(255,143,163,0.6)'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(base.x, base.y); ctx.lineTo(base.x + Math.cos(this.aim) * 420, base.y + Math.sin(this.aim) * 420); ctx.stroke(); ctx.setLineDash([]);
        }
        ctx.strokeStyle = '#ff6f91'; ctx.lineWidth = 7; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(base.x, base.y); ctx.lineTo(tip.x, tip.y); ctx.stroke();
        circle(ctx, tip.x, tip.y, 8, '#ff8fa3');
        if (this.shot && this.shot.grab && !this.shot.out) { if (this.shot.grab === 'walkie') rrect(ctx, tip.x - 10, tip.y - 14, 20, 28, 4, '#2b2b33'); else this.shot.grab.draw(ctx, tip.x, tip.y, time); }
        // Boss Muffler, glued to the floor, watching
        ctx.save(); ctx.translate(140, 520); ctx.scale(1.6, 1.6); drawPerson(ctx, 0, 0, SPEAKERS.muffler.look, { facing: 0, noShadow: true }); ctx.restore();
        ctx.globalAlpha = 0.6; ellipse(ctx, 140, 536, 40, 24, '#7fffb0'); ctx.globalAlpha = 1;
        rrect(ctx, 60, H - 70, W - 120, 30, 8, 'rgba(0,0,0,0.5)');
        outlinedText(ctx, this.say, W / 2, H - 55, 14, '#b6ff9e');
        outlinedText(ctx, 'LEFT/RIGHT = aim      SPACE = TONGUE!      (the shelf ROCKS... aim where it\'s going)', W / 2, H - 16, 13, '#cfe8ff');
    },

    update(dt) {
        if (this.kind === 'tongue') { this.updateTongue(dt); return; }
        if (this.kind === 'knock') this.updateKnock(dt);
        else if (this.kind === 'shake') this.updateShake(dt);
        else if (this.kind === 'laundry') this.updateLaundry(dt);
    },
    draw(ctx, time) {
        if (this.kind === 'tongue') { this.drawTongue(ctx, time); return; }
        if (this.kind === 'knock') this.drawKnock(ctx, time);
        else if (this.kind === 'shake') this.drawShake(ctx, time);
        else if (this.kind === 'laundry') this.drawLaundry(ctx, time);
    },
};

// ============================================================
// THUG GEAR (the disguises from the laundry)
const THUG_LOOKS = {
    dana: { skin: '#b5774a', hair: '#1b1b1b', hairStyle: 'ponytail', outfit: 'jacket', shirt: '#6a6a74', accent: '#4a4a54', pants: '#2b2b33', shoes: '#111', hat: 'beanie', hatColor: '#c0392b' },
    jupiter: { skin: '#f2c18d', hair: '#e8e2d0', hairStyle: 'long', outfit: 'jacket', shirt: '#1b1b22', accent: '#2b2b33', pants: '#1b1b22', shoes: '#111', hat: 'beanie', hatColor: '#c0392b' },
};
function heroThugLook(look) { return { ...look, outfit: 'jacket', shirt: '#1b1b22', accent: '#2b2b33', pants: '#1b1b22', shoes: '#111', hat: 'none', sunglasses: true }; }
// put the disguises on (or take them off)
function wearThugGear(game, on) {
    game.player.look = on ? heroThugLook(game.progress.look) : game.progress.look;
    game.dogGear = on && !!game.progress.dogGear;
    for (const a of game.allies) {
        if (a.id === 'lizard') a.disguise = on ? 'tiny' : null;
        else a.disguise = on && THUG_LOOKS[a.id] ? { ...SPEAKERS[a.type.speaker].look, ...THUG_LOOKS[a.id] } : null;
    }
    game.thugGear = on;
}
// Steve in Tiny's coat. It is SO big.
function drawTinyCoat(ctx, x, y, time) {
    rrect(ctx, x - 22, y - 30, 44, 46, 12, '#6a2a9a');
    ctx.fillStyle = '#4a1a70'; ctx.fillRect(x - 1, y - 30, 2, 46);
    rrect(ctx, x - 30, y - 26, 12, 30, 5, '#6a2a9a'); rrect(ctx, x + 18, y - 26, 12, 30, 5, '#6a2a9a');
    if (Math.sin(time * 1.3) > 0.9) outlinedText(ctx, '(too big)', x, y + 30, 10, '#d8b4ff');
}

// ============================================================
// ROBOT GLOOM - it LOOKS like Commander Gloom. It TALKS like Gloom.
// ...It also says the same thing over and over. And it clanks.
//   VOLLEY  - a fan of purple orbs (they're just painted metal balls)
//   DASH    - watch the dotted line, then get out of the way!
//   EYE BEAM - a red beam that SWEEPS around. Duck behind rubble or run past it.
// At half health the cape rips off... and there's METAL under there.
const ROBO_GLITCH = ['ERROR. ERROR.', 'IS THAT THE— IS THAT THE— IS THAT THE—', '*BZZZRT*', 'DESTROY. DESTROY. *click* DESTROY.', 'SURRENDER, OUT— OUT— OUTLAWS.', 'HA. HA. HA. HA. HA. HA.'];
const ROBO_TAUNTS = ['Is that the best you can do?', '*click* Is that the best you can do?', 'Surrender, outlaws.', '*bzzt* ...outlaws.', 'Is that the best— *click*', 'HA. HA. HA.'];
class RobotGloom extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 22; this.hp = this.maxHp = SETTINGS.robotGloomHealth;
        this.isBoss = true; this.knockResist = 0.3; this.coinDrop = [16, 22]; this.countsForGate = false; this.touchDamage = 1;
        this.state = 'wait'; this.timer = 0; this.facing = Math.PI / 2; this.moves = 0; this.z = 0;
        this.ripped = false; this.broken = false; this.headOpen = 0; this.sayT = 3; this.beamA = 0;
    }
    canBeHit() { return !this.dead && !this.broken && !['wait', 'drop'].includes(this.state); }
    canTouch() { return !this.dead && !this.broken && this.state === 'dash'; }
    die(game) {
        this.broken = true; this.hp = 0; this.state = 'broken'; this.vx = this.vy = 0;
        Sound.play('powerdown'); game.shake = 10;
        game.dropLoot(this);
    }
    startDrop() { this.state = 'drop'; this.timer = 0.9; this.z = 500; }
    update(dt, game) {
        this.t += dt; this.flash -= dt; this.timer -= dt; this.sayT -= dt;
        const p = game.player, a = angleTo(this, p);
        if (this.broken) {
            if (Math.random() < dt * 8) Particles.add({ x: this.x + rand(-14, 14), y: this.y - 30 + rand(-10, 10), vx: rand(-80, 80), vy: rand(-160, -40), life: 0.5, size: 3, color: pick(['#ffe066', '#ffffff', '#ff9f1c']), glow: true });
            return;
        }
        if (this.state === 'wait') return;
        if (this.state === 'drop') {
            this.z = Math.max(0, 500 * (this.timer / 0.9));
            if (this.timer <= 0) { this.z = 0; this.state = 'float'; this.timer = 1.4; game.shake = 16; Sound.play('crash'); dust(this.x, this.y + 14, 20); }
            return;
        }
        if (!this.ripped && this.hp <= this.maxHp / 2) {
            this.ripped = true; Sound.play('clank'); game.shake = 8;
            for (let i = 0; i < 16; i++) Particles.add({ x: this.x + rand(-20, 20), y: this.y - 20, vx: rand(-200, 200), vy: rand(-220, 0), life: 0.9, size: 5, color: '#5a1f8a', drag: 2 });
            FloatText.add(this.x, this.y - 80, '*RRRIP* ...CLANK.', '#ffffff', 18);
            this.state = 'rip'; this.vx = this.vy = 0; game.shots = game.shots.filter((sh) => sh.team !== 'bad');
            return;
        }
        if (this.state === 'rip') return;          // (waiting for everybody to realize what it is)
        // BERSERK: it's malfunctioning. Sparks everywhere, and it hurts to touch.
        if (this.berserk && Math.random() < dt * 10) Particles.add({ x: this.x + rand(-20, 20), y: this.y - 40 + rand(-16, 16), vx: rand(-160, 160), vy: rand(-200, -40), life: 0.4, size: 3, color: pick(['#ffe066', '#ff4d3a', '#ffffff']), glow: true });
        if (this.sayT <= 0) { this.sayT = rand(this.berserk ? 2.5 : 5, this.berserk ? 4 : 8); FloatText.add(this.x, this.y - 74, pick(this.berserk ? ROBO_GLITCH : ROBO_TAUNTS), this.berserk ? '#ff6a5a' : '#d38bff', 15); }
        this.vx = this.vy = 0;
        switch (this.state) {
            case 'float': {
                this.facing = a;
                const d = dist(this, p);
                const s = d < 170 ? -90 : d > 290 ? 80 : 0, side = Math.sin(this.t * 1.1) * 80;
                this.vx = Math.cos(a) * s + Math.cos(a + Math.PI / 2) * side; this.vy = Math.sin(a) * s + Math.sin(a + Math.PI / 2) * side;
                if (this.timer <= 0 && this.berserk) {
                    // malfunctioning: random moves, faster, and some brand new ones
                    let m; do { m = pick(['volley', 'dash', 'beam', 'sparks', 'glitch']); } while (m === this.lastMove);
                    this.lastMove = m;
                    if (m === 'volley') { this.state = 'volleyWarn'; this.timer = 0.55; }
                    else if (m === 'dash') { this.state = 'dashWarn'; this.timer = 0.65; this.dashes = 3; this.dashA = a; }
                    else if (m === 'beam') { this.state = 'beamWarn'; this.timer = 0.8; this.beamDir = Math.random() < 0.5 ? 1 : -1; this.beamA = a - this.beamDir * 1.3; Sound.play('charge'); }
                    else if (m === 'sparks') { this.state = 'sparks'; this.timer = 1.8; this.sparkT = 0; Sound.play('charge'); }
                    else { this.state = 'glitch'; this.timer = 0.7; }
                } else if (this.timer <= 0) {
                    this.moves++;
                    const m = this.moves % 3;
                    if (m === 1) { this.state = 'volleyWarn'; this.timer = 0.8; }
                    else if (m === 2) { this.state = 'dashWarn'; this.timer = 0.9; this.dashA = a; }
                    else { this.state = 'beamWarn'; this.timer = 1.0; this.beamA = a - 1.3; this.beamDir = Math.random() < 0.5 ? 1 : -1; if (this.beamDir < 0) this.beamA = a + 1.3; Sound.play('charge'); }
                }
                break;
            }
            case 'volleyWarn':
                if (this.timer <= 0) {
                    if (this.berserk) {          // a whole RING of orbs, plus a few aimed right at you
                        for (let i = 0; i < 14; i++) game.shots.push(new Shot(this.x, this.y - 20, a + (i / 14) * Math.PI * 2 + 0.1, { speed: 190, team: 'bad', damage: 1, kind: 'orb', r: 8, life: 3.2, color: '#ff8a6a' }));
                        for (let i = -1; i <= 1; i++) game.shots.push(new Shot(this.x, this.y - 20, a + i * 0.18, { speed: 260, team: 'bad', damage: 1, kind: 'orb', r: 8, life: 3, color: '#b48cff' }));
                        Sound.play('orb'); this.state = 'float'; this.timer = rand(0.8, 1.2); break;
                    }
                    const n = this.ripped ? 7 : 5;
                    for (let i = 0; i < n; i++) game.shots.push(new Shot(this.x, this.y - 20, a + (i - (n - 1) / 2) * 0.24, { speed: 200, team: 'bad', damage: 1, kind: 'orb', r: 8, life: 3, color: '#b48cff' }));
                    Sound.play('orb'); this.state = 'float'; this.timer = rand(1.1, 1.6);
                }
                break;
            case 'dashWarn':
                if (this.timer > 0.3) this.dashA = angleTo(this, p);
                if (this.timer <= 0) { this.state = 'dash'; this.timer = 0.5; Sound.play('swing'); }
                break;
            case 'dash':
                this.vx = Math.cos(this.dashA) * 560; this.vy = Math.sin(this.dashA) * 560;
                if (Math.random() < 0.6) Particles.add({ x: this.x, y: this.y - 10, life: 0.3, size: 4, color: '#ffe066', glow: true });
                if (this.timer <= 0 && this.berserk && --this.dashes > 0) { this.state = 'dashWarn'; this.timer = 0.45; this.dashA = a; break; }
                if (this.timer <= 0) { this.state = 'tired'; this.timer = this.berserk ? 1.8 : 1.5; FloatText.add(this.x, this.y - 60, this.berserk ? '*BZZT* ...OVERHEATING...' : '*whirrrr...* REBOOTING', '#9be7ff', 14); }
                break;
            case 'tired':
                if (this.timer <= 0) { this.state = 'float'; this.timer = 1; }
                break;
            case 'beamWarn':
                if (this.timer <= 0) { this.state = 'beam'; this.timer = this.berserk ? 2.6 : this.ripped ? 2.0 : 1.6; Sound.play('laser'); }
                break;
            case 'beam': {
                this.beamA += this.beamDir * dt * (this.berserk ? 1.9 : this.ripped ? 1.7 : 1.5);
                for (const ba of this.berserk ? [this.beamA, this.beamA + Math.PI] : [this.beamA]) {
                    const len = rayLength(game.level, this.x, this.y - 30, ba, 520);
                    const end = { x: this.x + Math.cos(ba) * len, y: this.y - 30 + Math.sin(ba) * len };
                    if (distToSegment(p, { x: this.x, y: this.y - 30 }, end) < p.r + 6) p.hurt(1, this.x, this.y, game);
                    for (const f of partyFriends(game)) if (distToSegment(f, { x: this.x, y: this.y - 30 }, end) < f.r + 6) hurtFriend(f, 1, this.x, this.y, game);
                }
                if (this.timer <= 0) { this.state = 'float'; this.timer = this.berserk ? rand(0.8, 1.2) : rand(1.2, 1.8); }
                break;
            }
            case 'sparks':          // sparks spray out every which way
                this.sparkT -= dt;
                if (this.sparkT <= 0) { this.sparkT = 0.11; game.shots.push(new Shot(this.x, this.y - 30, rand(0, Math.PI * 2), { speed: rand(170, 250), team: 'bad', damage: 1, kind: 'orb', r: 6, life: 2.4, color: '#ffe066' })); Sound.play('zap'); }
                if (this.timer <= 0) { this.state = 'float'; this.timer = 0.9; }
                break;
            case 'glitch':          // it flickers... and pops up somewhere else
                if (this.timer <= 0) {
                    const L = game.level; let tries = 0, nx, ny;
                    do { nx = p.x + rand(-260, 260); ny = p.y + rand(-200, 200); tries++; } while ((L.isSolid(Math.floor(nx / TILE), Math.floor(ny / TILE)) || !L.inArena(nx, ny, 20) || dist({ x: nx, y: ny }, p) < 150) && tries < 30);
                    if (tries < 30) { poof(this.x, this.y, 0.7, ['#ff4d3a', '#c9c9d9']); this.x = nx; this.y = ny; poof(this.x, this.y, 0.7, ['#ff4d3a', '#c9c9d9']); Sound.play('whoosh'); }
                    this.state = 'volleyWarn'; this.timer = 0.4;
                }
                break;
        }
        this.physics(dt, game);
    }
    draw(ctx, time) {
        const y = this.y - this.z;
        if (this.z > 0) ellipse(ctx, this.x, this.y + 14, 22 * (1 - this.z / 600), 7, 'rgba(0,0,0,0.4)');
        if (this.state === 'dashWarn') {
            ctx.strokeStyle = `rgba(255,220,100,${0.5 + Math.sin(time * 30) * 0.3})`; ctx.lineWidth = 4; ctx.setLineDash([12, 8]);
            ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(this.x + Math.cos(this.dashA) * 280, this.y + Math.sin(this.dashA) * 280); ctx.stroke(); ctx.setLineDash([]);
        }
        if (this.state === 'beamWarn' || this.state === 'beam') {
            const len = this.state === 'beam' ? rayLength(game.level, this.x, this.y - 30, this.beamA, 520) : 520;
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = this.state === 'beam' ? 'rgba(255,60,40,0.9)' : `rgba(255,60,40,${0.15 + Math.sin(time * 25) * 0.1})`;
            ctx.lineWidth = this.state === 'beam' ? 10 : 3; ctx.lineCap = 'round';
            for (const ba of this.berserk ? [this.beamA, this.beamA + Math.PI] : [this.beamA]) {
                const ln = this.state === 'beam' ? rayLength(game.level, this.x, this.y - 30, ba, 520) : len;
                ctx.beginPath(); ctx.moveTo(this.x, y - 30); ctx.lineTo(this.x + Math.cos(ba) * ln, y - 30 + Math.sin(ba) * ln); ctx.stroke();
            }
            ctx.restore();
        }
        ctx.save();
        const glitch = !this.broken && (this.berserk ? Math.random() < 0.25 || this.state === 'glitch' : Math.sin(time * 7.3) > 0.97);
        if (this.berserk && !this.broken) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; circle(ctx, this.x, y - 20, 44 + Math.sin(time * 20) * 6, 'rgba(255,60,40,0.18)'); ctx.restore(); }
        ctx.translate(this.x + (glitch ? rand(-4, 4) : 0), y + (this.broken ? 6 : Math.sin(this.t * 3) * 2));
        if (this.broken) ctx.rotate(0.12);
        ctx.scale(1.4, 1.4);
        const look = this.ripped ? { ...GLOOM_LOOK, outfit: 'armor', skin: '#5a5a64', shirt: '#8a8a94', accent: '#c0392b', pants: '#4a4a54' } : GLOOM_LOOK;
        drawPerson(ctx, 0, 0, look, { facing: this.broken ? Math.PI / 2 : this.facing, glowEyes: !this.broken, noShadow: this.z > 0 });
        // tiny tells: a bolt in the neck. An antenna. (Real Gloom doesn't have those.)
        circle(ctx, -9, -9, 1.6, '#c9c9d9'); circle(ctx, 9, -9, 1.6, '#c9c9d9');
        if (this.headOpen > 0) {            // the head pops open like a lid
            ctx.save(); ctx.translate(0, -30); ctx.rotate(-this.headOpen * 1.2);
            rrect(ctx, -11, -6, 22, 8, 3, '#5a5a64'); ctx.restore();
            ctx.fillStyle = '#2b2b33'; ctx.fillRect(-9, -31, 18, 8);
            for (let i = 0; i < 4; i++) circle(ctx, -6 + i * 4, -27, 1.2, ['#ff4d3a', '#6fdc5a', '#ffe066', '#2f80ed'][i]);
        } else if (Math.floor(time * 2) % 2) circle(ctx, 0, -44, 1.8, '#ff4d3a');
        ctx.restore();
        if (this.broken && this.headOpen >= 1) {
            rrect(ctx, this.x - 130, y - 112, 260, 40, 6, 'rgba(20,20,28,0.85)');
            outlinedText(ctx, 'PROJECT 9 TRILLION', this.x, y - 99, 15, '#ffe066');
            outlinedText(ctx, 'PROTOTYPE G-1', this.x, y - 81, 13, '#cfe8ff');
        }
        if (this.state === 'tired') for (let i = 0; i < 3; i++) { const q = time * 5 + i * 2.1; outlinedText(ctx, '*', this.x + Math.cos(q) * 18, this.y - 60 + Math.sin(q) * 5, 18, '#9be7ff'); }
        this.drawFlash(ctx, 22, 32);
    }
}

// ============================================================
// THE GRUMBLE GARAGE thugs. They're just hanging around, talking.
// (Hide in a box near them and LISTEN!)
class GarageThug {
    constructor(x, y, look, name) { this.x = x; this.y = y; this.r = 14; this.look = look; this.name = name; this.t = rand(0, 5); this.facing = Math.PI / 2; this.sayT = rand(2, 6); }
    update(dt, game) {
        this.t += dt; this.sayT -= dt;
        const fire = game.garage && game.garage.fire;
        if (fire) this.facing = angleTo(this, fire);
        if (this.sayT <= 0 && dist(this, game.player) < 600 && !Dialog.active) { this.sayT = rand(5, 9); FloatText.add(this.x, this.y - 46, pick(['*mumble mumble*', 'heh heh.', '...so then I says...', '*yawn*', 'Pass the marshmallows.']), '#9a9aa8', 12); }
        const p = game.player, d = dist(this, p), overlap = this.r + p.r - d;
        if (overlap > 0 && d > 0) moveAndCollide(p, (p.x - this.x) / d * overlap, (p.y - this.y) / d * overlap, game.level);
    }
    draw(ctx, time) { drawPerson(ctx, this.x, this.y, this.look, { facing: this.facing }); }
}
function thugLook(c) {
    return { skin: pick(['#f2c18d', '#d9a066', '#b5774a', '#8d5524', '#ffdbb5']), hair: pick(['#1b1b1b', '#6b3e1f', '#5a5a5a']), hairStyle: pick(['short', 'bald', 'spiky']),
             outfit: 'jacket', shirt: c || pick(['#1b1b22', '#2b2b33', '#4a4a54']), accent: '#2b2b33', pants: '#1b1b22', shoes: '#111', hat: pick(['none', 'beanie']), hatColor: '#2b2b33' };
}
// the lookout: he sweeps his flashlight around the yard. Don't get caught in it!
class GarageLookout extends GarageThug {
    constructor(x, y) { super(x, y, thugLook('#2b2b33'), 'lookout'); this.lightA = Math.PI / 2; this.len = 370; this.half = 0.46; }
    update(dt, game) {
        this.t += dt;
        this.lightA = Math.PI / 2 + Math.sin(this.t * 0.75) * 1.45 + Math.sin(this.t * 1.9) * 0.2;      // (a little jumpy: harder to time)
        this.facing = this.lightA;
        const p = game.player, d = dist(this, p), overlap = this.r + p.r - d;
        if (overlap > 0 && d > 0) moveAndCollide(p, (p.x - this.x) / d * overlap, (p.y - this.y) / d * overlap, game.level);
    }
    sees(pt) { const d = dist(this, pt); return d < this.len && Math.abs(angleDiff(this.lightA, angleTo(this, pt))) < this.half; }
    drawLight(ctx) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(255,245,190,0.16)';
        ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.arc(this.x, this.y, this.len, this.lightA - this.half, this.lightA + this.half); ctx.closePath(); ctx.fill();
        ctx.restore();
    }
}

// ============================================================
// THE HUSH PATROL - grey coats, flashlights, very quiet shoes.
// While you're in disguise, they just nod at you. But once the city
// is on ALERT... stay out of their light, or HIDE (in a box).
// If one catches you, you get tossed out, back to the Quiet Alley.
// (Bonk one and he's dizzy for a while. He'll get back up.)
class HushPatrol extends Monster {
    constructor(x, y, vertical) {
        super(x, y);
        this.r = 15; this.hp = this.maxHp = 4; this.coinDrop = [0, 1]; this.touchDamage = 0; this.countsForGate = false;
        this.home = { x, y }; this.dirA = vertical ? Math.PI / 2 : 0; this.facing = this.dirA; this.walkT = 0;
        this.state = 'patrol'; this.dizzyT = 0; this.lostT = 0; this.len = 250; this.half = 0.42; this.look = { ...guardLook(), shirt: '#5a5a64', pants: '#3a3a44', hat: 'beanie', hatColor: '#3a3a44' };
        this.travel = 0;
    }
    canBeHit() { return !this.dead && this.dizzyT <= 0 && !!game.alert; }       // (in disguise, you don't pick fights)
    // your cover is blown: these guys are TOUGH
    brute() { this.isBrute = true; this.hp = this.maxHp = 12; this.len = 600; this.half = 1.2; this.punchCD = 0.8; this.r = 16; }
    canTouch() { return false; }
    takeHit(dmg, angle, knock, game) {
        if (!this.canBeHit()) return;
        this.hp -= dmg; this.flash = 0.12; this.kx += Math.cos(angle) * knock; this.ky += Math.sin(angle) * knock;
        if (this.hp <= 0) { this.dizzyT = 7; this.hp = this.maxHp; this.state = 'patrol'; sparkleBurst(this.x, this.y - 20, '#ffe066', 8); Sound.play('bonk'); FloatText.add(this.x, this.y - 44, pick(GUARD_DIZZY_SAYS), '#ffffff', 13); }
        else if (game.alert && this.state !== 'chase') { this.state = 'chase'; this.say('HEY!'); }
    }
    say(t) { FloatText.add(this.x, this.y - 50, t, '#ffb347', 15); }
    sees(game, pt) {
        if (game.player.hidden) return false;
        const d = dist(this, pt);
        return d < 46 || (d < this.len && Math.abs(angleDiff(this.facing, angleTo(this, pt))) < this.half);
    }
    update(dt, game) {
        this.t += dt; this.flash -= dt;
        const p = game.player;
        if (this.dizzyT > 0) { this.dizzyT -= dt; this.vx = this.vy = 0; this.physics(dt, game); if (this.dizzyT <= 0) this.say('...where was I?'); return; }
        if (this.state === 'patrol') {
            this.vx = Math.cos(this.dirA) * 70; this.vy = Math.sin(this.dirA) * 70;
            this.facing = this.dirA; this.walkT += dt;
            const hit = this.physics(dt, game);
            this.travel += 70 * dt;
            if (hit || this.travel > TILE * 7) { this.dirA += Math.PI; this.travel = hit ? TILE * 7 - this.travel : 0; }
            if (!game.alert) {
                if (dist(this, p) < 70 && (!this.noddedT || this.t > this.noddedT)) { this.noddedT = this.t + 8; this.say(pick(['*nod*', 'Evening.', '...', 'Quiet night.'])); }
                return;
            }
            if (this.sees(game, p)) { this.state = 'chase'; this.lostT = 0; this.say(pick(['THERE!', 'HALT!', 'GOT YOU NOW!'])); Sound.play('whistle'); }
            return;
        }
        if (this.state === 'chase') {
            if (this.delay > 0) { this.delay -= dt; this.physics(dt, game); return; }      // (gives you a head start)
            const goal = (game.area.chaseGoal && game.area.chaseGoal(game, this)) || p;
            const a = angleTo(this, goal);
            this.facing = a; this.walkT += dt * 1.4;
            this.vx = Math.cos(a) * 200; this.vy = Math.sin(a) * 200;
            if (p.hidden || dist(this, p) > 460) this.lostT += dt; else this.lostT = 0;
            if (p.hidden) { this.vx *= 0.3; this.vy *= 0.3; }
            if (this.isBrute || (game.alert && game.areaId === 'hush')) {
                if (this.isBrute) { this.vx *= 1.15; this.vy *= 1.15; } else { this.vx *= 0.85; this.vy *= 0.85; }
                this.punchCD = (this.punchCD === undefined ? 0.8 : this.punchCD) - dt;
                if (!this.isBrute && this.lostT > 2) { this.state = 'home'; this.say(pick(['...where\'d they go?', 'Lost \'em.'])); this.windT = 0; return; }
                if (this.windT > 0) { this.vx = this.vy = 0; this.windT -= dt; if (this.windT <= 0) { Sound.play('swing'); if (dist(this, p) < 70) p.hurt(1, this.x, this.y, game); for (const f of partyFriends(game)) if (dist(this, f) < 60) hurtFriend(f, 1, this.x, this.y, game); this.punchCD = 1.0; } }
                else if (dist(this, p) < 62 && this.punchCD <= 0) { this.windT = this.isBrute ? 0.4 : 0.55; }
                this.physics(dt, game);
                return;
            }
            if (this.lostT > 1.6) { this.state = 'home'; this.say(pick(['...where\'d they go?', 'Lost \'em.', 'Hmph.'])); }
            this.physics(dt, game);
            if (!p.hidden && dist(this, p) < this.r + p.r + 4) game.area.caught(game, this);
            return;
        }
        if (this.state === 'home') {
            const a = angleTo(this, this.home);
            this.facing = a; this.walkT += dt;
            this.vx = Math.cos(a) * 90; this.vy = Math.sin(a) * 90;
            this.physics(dt, game);
            if (dist(this, this.home) < 20) { this.state = 'patrol'; this.travel = 0; }
            if (this.sees(game, p)) { this.state = 'chase'; this.lostT = 0; this.say('THERE!'); Sound.play('whistle'); }
        }
    }
    drawLight(ctx, game) {
        if (this.dizzyT > 0) return;
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = game.alert ? (this.state === 'chase' ? 'rgba(255,120,90,0.2)' : 'rgba(255,245,190,0.15)') : 'rgba(255,245,190,0.06)';
        const len = game.alert ? this.len : 120;
        ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.arc(this.x, this.y, len, this.facing - this.half, this.facing + this.half); ctx.closePath(); ctx.fill();
        ctx.restore();
    }
    draw(ctx, time) {
        drawPerson(ctx, this.x, this.y, this.look, { facing: this.facing, moving: this.dizzyT <= 0 && this.state !== 'patrol' || this.dizzyT <= 0, walkT: this.walkT });
        // the flashlight
        ctx.fillStyle = '#2b2b33'; ctx.fillRect(this.x + Math.cos(this.facing) * 12 - 3, this.y - 6 + Math.sin(this.facing) * 8 - 3, 7, 7);
        if (this.windT > 0) outlinedText(ctx, 'POW!', this.x, this.y - 54, 18, '#ff5e3a');
        else if (this.state === 'chase') outlinedText(ctx, '!', this.x, this.y - 52, 22, '#ff5e3a');
        else if (this.state === 'home') outlinedText(ctx, '?', this.x, this.y - 52, 18, '#ffe066');
        if (this.dizzyT > 0) drawDizzyStars(ctx, this.x, this.y - 46, time);
        this.drawFlash(ctx, 13, 20);
    }
}

// a thug who works for Boss Muffler (he calls them in during the fight)
class HushThug extends Monster {
    constructor(x, y) { super(x, y); this.r = 15; this.hp = this.maxHp = 3; this.coinDrop = [1, 2]; this.countsForGate = false; this.touchDamage = 0; this.dizzy = false; this.state = 'walk'; this.cd = rand(0.5, 1.2); this.facing = 0; this.walkT = 0; this.look = thugLook(); this.aggro = true; }
    canBeHit() { return !this.dead && !this.dizzy; }
    canTouch() { return false; }
    die(game) { this.dizzy = true; this.hp = 0; sparkleBurst(this.x, this.y - 20, '#ffe066', 8); Sound.play('bonk'); FloatText.add(this.x, this.y - 44, pick(GUARD_DIZZY_SAYS), '#ffffff', 13); game.dropLoot(this); }
    update(dt, game) {
        this.vx = this.vy = 0;
        if (this.dizzy) { this.physics(dt, game); return; }
        const p = game.player, a = angleTo(this, p);
        this.cd -= dt;
        if (this.state === 'walk') {
            this.facing = a; this.walkT += dt;
            this.vx = Math.cos(a) * 110; this.vy = Math.sin(a) * 110;
            if (dist(this, p) < 70 && this.cd <= 0) { this.state = 'windup'; this.timer = 0.5; }
        } else if (this.state === 'windup') {
            this.timer -= dt;
            if (this.timer <= 0) {
                this.state = 'walk'; this.cd = 1.4; Sound.play('swing');
                if (dist(this, p) < 64 && Math.abs(angleDiff(this.facing, angleTo(this, p))) < 1) p.hurt(1, this.x, this.y, game);
            }
        }
        this.physics(dt, game);
    }
    draw(ctx, time) {
        drawPerson(ctx, this.x, this.y, this.look, { facing: this.facing, moving: !this.dizzy, walkT: this.walkT });
        if (this.state === 'windup') outlinedText(ctx, '!', this.x, this.y - 50, 20, '#ff5e3a');
        if (this.dizzy) drawDizzyStars(ctx, this.x, this.y - 46, time);
        this.drawFlash(ctx, 13, 20);
    }
}

// ============================================================
// BOSS MUFFLER - the head of the Hush City thugs. Big. VERY big.
// Wears a scarf so long it drags on the floor. Never raises his voice.
//   SHUSH       - "Shhhhh." A cone of hush. Get hit and you can't swing for a moment!
//   SCARF WHIP  - his giant scarf sweeps around (watch the red wedge)
//   MONEY BAGS  - he tosses heavy bags of coins. Red circles = where they land.
//   THE CREW    - a quiet little clap... and two thugs come running.
//   ...and when he's REALLY mad, he does the one thing he never does: he YELLS.
class BossMuffler extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 30; this.hp = this.maxHp = SETTINGS.mufflerHealth;
        this.isBoss = true; this.knockResist = 0.1; this.coinDrop = [18, 26]; this.countsForGate = false; this.touchDamage = 1;
        this.awake = false; this.state = 'walk'; this.timer = 0; this.cd = 1.2; this.facing = Math.PI / 2; this.walkT = 0;
        this.crewCalls = 0; this.yelled = 0; this.yellCD = 0; this.bags = []; this.dizzy = false; this.gooed = false; this.windedTimes = 0;
    }
    canBeHit() { return !this.dead && this.awake && !this.dizzy && this.state !== 'winded'; }
    canTouch() { return !this.dead && this.awake && !this.dizzy && this.state !== 'winded'; }
    // out of health... but he's not DONE. He's WINDED. Glue him down before he gets back up!
    die(game) {
        this.hp = 0; this.vx = this.vy = 0; this.state = 'winded'; this.timer = SETTINGS.mufflerWindedTime; this.bags = []; this.windedTimes++;
        Sound.play('thud'); game.shake = 12; sparkleBurst(this.x, this.y - 40, '#ffe066', 16);
        FloatText.add(this.x, this.y - 110, '*huff... huff...*', '#ffffff', 18);
        game.showBanner('HE\'S WINDED!', 'Quick! Doc: press B to GOO him to the floor!', 3);
        const doc = game.allies.find((a) => a.id === 'doc');
        if (doc && doc.down) { reviveFriend(doc); FloatText.add(doc.x, doc.y - 50, 'I\'m up! I\'m up! Science waits for no one!', '#cfe8ff', 14); }
        if (doc) doc.powerCD = 0;
    }
    // Doc's sticky goo lands on him while he's winded = STUCK
    onGoo(game) {
        if (this.state !== 'winded' || this.gooed) return;
        this.gooed = true; this.dizzy = true; this.state = 'gooed';
        Sound.play('steam'); game.dropLoot(this);
        FloatText.add(this.x, this.y - 110, 'STUCK!', '#b6ff9e', 26);
    }
    update(dt, game) {
        this.t += dt; this.flash -= dt;
        if (!this.awake || this.dizzy) { this.physics(dt, game); return; }
        const p = game.player, a = angleTo(this, p), k = this.hp / this.maxHp;
        this.cd -= dt; this.timer -= dt; this.yellCD -= dt;
        if (this.state === 'winded') {         // too slow! He gets back up...
            this.vx = this.vy = 0;
            if (this.timer <= 0) { this.hp = Math.ceil(this.maxHp * 0.35); this.state = 'walk'; this.cd = 0.5; FloatText.add(this.x, this.y - 110, '...Hmph. Again.', '#ff8fa3', 20); Sound.play('grumble'); }
            this.physics(dt, game); return;
        }
        // money bags in the air
        for (const b of this.bags) {
            b.t -= dt;
            if (b.t <= 0 && !b.landed) { b.landed = true; Sound.play('thud'); dust(b.x, b.y, 6); hitCircle(game, b.x, b.y, 46, 1); for (let i = 0; i < 2; i++) game.pickups.push(makePickup('coin', b.x, b.y)); }
        }
        this.bags = this.bags.filter((b) => !b.landed || b.t > -0.3);
        // the crew comes when he's hurt
        if ((this.crewCalls === 0 && k < 0.7) || (this.crewCalls === 1 && k < 0.35)) {
            this.crewCalls++; this.state = 'clap'; this.timer = 0.9;
            FloatText.add(this.x, this.y - 90, '*clap clap* ...Boys.', '#cfe8ff', 16);
        }
        if (k < 0.3 && this.yellCD <= 0 && this.state === 'walk') { this.yelled++; this.yellCD = 9; this.state = 'yellWarn'; this.timer = 1.3; FloatText.add(this.x, this.y - 96, '...That\'s it.', '#ff8fa3', 18); Sound.play('charge'); }
        switch (this.state) {
            case 'walk':
                this.facing = a; this.walkT += dt;
                this.vx = Math.cos(a) * (k < 0.5 ? 115 : 90); this.vy = Math.sin(a) * (k < 0.5 ? 115 : 90);
                if (this.cd <= 0) {
                    const m = pick(dist(this, p) < 200 ? ['shush', 'whip', 'whip', 'bags', 'spin'] : ['shush', 'bags', 'bags', 'spin']);
                    if (m === 'spin') { this.state = 'spinWarn'; this.timer = 0.75; Sound.play('creak'); }
                    if (m === 'shush') { this.state = 'shushWarn'; this.timer = 0.9; this.atkA = a; }
                    if (m === 'whip') { this.state = 'whipWarn'; this.timer = 0.85; this.atkA = a; Sound.play('creak'); }
                    if (m === 'bags') { this.state = 'toss'; this.timer = 0.6; this.tossN = k < 0.5 ? 4 : 3; }
                }
                break;
            case 'shushWarn':
                this.vx = this.vy = 0; this.atkA = angleTo(this, p) * 0 + this.atkA;
                if (this.timer <= 0) {
                    this.state = 'walk'; this.cd = rand(1.1, 1.7);
                    FloatText.add(this.x + Math.cos(this.atkA) * 120, this.y + Math.sin(this.atkA) * 120 - 30, 'SHHHHHHH...', '#cfe8ff', 22);
                    Sound.play('steam');
                    const inCone = (w) => dist(this, w) < 300 && Math.abs(angleDiff(this.atkA, angleTo(this, w))) < 0.55;
                    if (inCone(p)) { p.hurt(1, this.x, this.y, game); p.swingCD = Math.max(p.swingCD, 1.6); FloatText.add(p.x, p.y - 60, '(hushed! can\'t swing!)', '#cfe8ff', 13); }
                    for (const f of partyFriends(game)) if (inCone(f)) hurtFriend(f, 1, this.x, this.y, game);
                }
                break;
            case 'spinWarn':          // the SCARF SPIN: a big circle. Get OUT of it!
                this.vx = this.vy = 0;
                if (this.timer <= 0) { this.state = 'spin'; this.timer = 0.9; Sound.play('swing'); }
                break;
            case 'spin':
                this.vx = Math.cos(a) * 60; this.vy = Math.sin(a) * 60; this.facing += dt * 18;
                if (!this.spinHit) { this.spinHit = 0; }
                this.spinHit -= dt;
                if (this.spinHit <= 0) { this.spinHit = 0.3; hitCircle(game, this.x, this.y, 150, 1); }
                if (this.timer <= 0) { this.state = 'walk'; this.cd = rand(1.2, 1.7); this.spinHit = 0; }
                break;
            case 'whipWarn':
                this.vx = this.vy = 0;
                if (this.timer <= 0) { this.state = 'walk'; this.cd = rand(1.3, 1.9); Sound.play('swing'); hitArc(game, this.x, this.y, 170, this.atkA, 2.4, 1); this.whipFx = 0.3; }
                break;
            case 'toss':
                this.vx = this.vy = 0;
                if (this.timer <= 0) {
                    for (let i = 0; i < this.tossN; i++) {
                        const tx = i === 0 ? p.x : p.x + rand(-170, 170), ty = i === 0 ? p.y : p.y + rand(-130, 130);
                        this.bags.push({ x: tx, y: ty, t: 1.0 + i * 0.15, max: 1.0 + i * 0.15, fx: this.x, fy: this.y - 40 });
                    }
                    Sound.play('swing'); this.state = 'walk'; this.cd = rand(1.6, 2.2);
                }
                break;
            case 'clap':
                this.vx = this.vy = 0;
                if (this.timer <= 0) {
                    const A = game.level.arena || { x1: TILE, x2: game.level.w * TILE - TILE };
                    for (const side of [-1, 1]) { const t = new HushThug(side < 0 ? A.x1 + 80 : A.x2 - 80, this.y + 120); game.enemies.push(t); poof(t.x, t.y, 0.6); }
                    this.state = 'walk'; this.cd = 1.2;
                }
                break;
            case 'yellWarn':
                this.vx = this.vy = 0;
                if (this.timer <= 0) {
                    this.state = 'walk'; this.cd = 1.5;
                    FloatText.add(this.x, this.y - 110, 'KEEP IT DOWN!!!', '#ff4d3a', 34);
                    Sound.play('shout'); Sound.play('crash'); game.shake = 22;
                    hitCircle(game, this.x, this.y, 260, 1);
                    for (const w of [p, ...partyFriends(game)]) { const q = angleTo(this, w); w.kx = Math.cos(q) * 700; w.ky = Math.sin(q) * 700; }
                    for (const e of game.enemies) if (e instanceof HushThug && !e.dizzy) e.die(game);     // even his own crew gets knocked over
                }
                break;
        }
        this.whipFx = (this.whipFx || 0) - dt;
        this.physics(dt, game);
    }
    drawGround(ctx, time) {
        if (this.dizzy) return;
        if (this.state === 'shushWarn') drawWarnWedge(ctx, this.x, this.y, 300, this.atkA, 1.1, time);
        if (this.state === 'whipWarn') drawWarnWedge(ctx, this.x, this.y, 170, this.atkA, 2.4, time);
        if (this.state === 'yellWarn') drawWarnCircle(ctx, this.x, this.y, 260, time);
        if (this.state === 'spinWarn') drawWarnCircle(ctx, this.x, this.y, 150, time);
        if (this.state === 'winded') { ctx.strokeStyle = `rgba(182,255,158,${0.5 + Math.sin(time * 10) * 0.3})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(this.x, this.y, 60, 0, 7); ctx.stroke(); }
        for (const b of this.bags) if (!b.landed) drawWarnCircle(ctx, b.x, b.y, 46, time);
    }
    draw(ctx, time) {
        // the bags flying through the air
        for (const b of this.bags) {
            if (b.landed) { rrect(ctx, b.x - 12, b.y - 14, 24, 22, 8, '#c9a24a'); outlinedText(ctx, '$', b.x, b.y - 3, 12, '#5a3a22'); continue; }
            const q = 1 - b.t / b.max, x = b.fx + (b.x - b.fx) * q, y = b.fy + (b.y - b.fy) * q - Math.sin(q * Math.PI) * 160;
            rrect(ctx, x - 12, y - 14, 24, 22, 8, '#c9a24a'); outlinedText(ctx, '$', x, y - 3, 12, '#5a3a22');
        }
        const look = { skin: '#d9a066', hair: '#2b2b2b', hairStyle: 'bald', outfit: 'jacket', shirt: '#2b2b33', accent: '#4a4a54', pants: '#1b1b22', shoes: '#111', hat: 'none', mustache: '#2b2b2b' };
        ctx.save(); ctx.translate(this.x, this.y + 10); ctx.scale(1.9, 1.9);
        if (this.dizzy) { ctx.rotate(0.15); }
        drawPerson(ctx, 0, 0, look, { facing: this.dizzy ? Math.PI / 2 : this.facing, moving: this.state === 'walk', walkT: this.walkT });
        // THE SCARF. So long. So red.
        ctx.fillStyle = '#a02a2a'; rrect(ctx, -12, -15, 24, 7, 3, '#a02a2a');
        const sw = this.state === 'whipWarn' ? -1.2 : this.whipFx > 0 ? 1.5 : Math.sin(this.t * 2) * 0.2;
        ctx.save(); ctx.translate(8, -11); ctx.rotate(this.state === 'whipWarn' || this.whipFx > 0 ? this.atkA + sw : 0.9 + sw);
        for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 ? '#c0392b' : '#a02a2a'; ctx.fillRect(i * 5, -3, 5, 6); }
        ctx.restore();
        ctx.restore();
        if (this.state === 'shushWarn' && !this.dizzy) outlinedText(ctx, 'shhh...', this.x, this.y - 80, 18, '#cfe8ff');
        if (this.state === 'clap') outlinedText(ctx, '*clap*', this.x, this.y - 80, 16, '#ffffff');
        if (this.state === 'winded') { drawDizzyStars(ctx, this.x, this.y - 70, time); outlinedText(ctx, `GOO HIM! (B)  ${Math.ceil(this.timer)}`, this.x, this.y - 96, 16, '#b6ff9e'); }
        if (this.gooed) { ctx.globalAlpha = 0.7; ellipse(ctx, this.x, this.y + 6, 46, 34, '#7fffb0'); ctx.globalAlpha = 1; for (let i = 0; i < 4; i++) circle(ctx, this.x - 30 + i * 20, this.y + 26 + Math.sin(time * 3 + i) * 2, 5, '#59d14f'); outlinedText(ctx, '*stuck*', this.x, this.y - 80, 14, '#b6ff9e'); }
        this.drawFlash(ctx, 26, 36);
    }
}

// ============================================================
// THE VICE PRESIDENT - a real sorceress (fully trained, NOT in training).
// She isn't on Gloom's side. But she has orders. And everybody is watching.
// So she has to TRY to stop you. (She never goes poof. When she's had
// enough, she just... stops.)
//   SILVER STARS - a spiral of little stars
//   THE RING     - a silver ring appears where you're standing. MOVE!
//   BLINK        - she steps through the air and shows up somewhere else
const VP_LOOK = { skin: '#8d5524', hair: '#e8e8f0', hairStyle: 'long', outfit: 'cape', shirt: '#2a3a5a', accent: '#c9d4e8', pants: '#1b2438', shoes: '#c9d4e8', hat: 'none' };
class ViceVale extends Monster {
    constructor(x, y) {
        super(x, y);
        this.r = 18; this.hp = this.maxHp = SETTINGS.vpHealth;
        this.isBoss = true; this.knockResist = 0; this.coinDrop = [10, 14]; this.countsForGate = false; this.touchDamage = 0;
        this.awake = false; this.state = 'float'; this.timer = 1.2; this.facing = Math.PI / 2; this.alpha = 1; this.rings = []; this.spin = 0; this.yielded = false; this.clock = SETTINGS.vpDuelTime;
    }
    canBeHit() { return !this.dead && this.awake && !this.yielded && this.state !== 'blink'; }
    canTouch() { return false; }
    die(game) { this.yielded = true; this.hp = 0; this.rings = []; this.state = 'yield'; Sound.play('freed'); game.dropLoot(this); }
    update(dt, game) {
        this.t += dt; this.flash -= dt;
        if (!this.awake || this.yielded) { this.physics(dt, game); return; }
        const p = game.player, a = angleTo(this, p);
        this.clock -= dt; this.timer -= dt; this.facing = a;
        if (this.clock <= 0) { this.die(game); return; }      // she's made her point
        for (const r of this.rings) { r.t -= dt; if (r.t <= 0 && !r.hit) { r.hit = true; Sound.play('clang'); hitCircle(game, r.x, r.y, 60, 1); for (let i = 0; i < 14; i++) Particles.add({ x: r.x + rand(-50, 50), y: r.y + rand(-50, 50), vy: -60, life: 0.6, size: 3, color: '#e8eeff', glow: true }); } }
        this.rings = this.rings.filter((r) => r.t > -0.3);
        this.vx = this.vy = 0;
        if (this.state === 'float') {
            const d = dist(this, p), s = d < 200 ? -100 : d > 330 ? 70 : 0;
            this.vx = Math.cos(a) * s + Math.cos(a + Math.PI / 2) * Math.sin(this.t) * 70; this.vy = Math.sin(a) * s + Math.sin(a + Math.PI / 2) * Math.sin(this.t) * 70;
            if (this.timer <= 0) {
                const m = pick(['stars', 'stars', 'ring', 'blink']);
                if (m === 'stars') { this.state = 'stars'; this.timer = 1.4; this.shot = 0; }
                if (m === 'ring') { this.state = 'ring'; this.timer = 0.4; const n = this.hp < this.maxHp / 2 ? 3 : 2; for (let i = 0; i < n; i++) this.rings.push({ x: p.x + (i ? rand(-120, 120) : 0), y: p.y + (i ? rand(-90, 90) : 0), t: 1.1 + i * 0.25, max: 1.1 + i * 0.25 }); Sound.play('charge'); }
                if (m === 'blink') { this.state = 'blink'; this.timer = 0.5; Sound.play('whoosh'); }
            }
        } else if (this.state === 'stars') {
            this.spin += dt * 4;
            if (this.timer < 1.3 - this.shot * 0.14 && this.shot < 9) {
                this.shot++;
                for (let k = 0; k < 3; k++) game.shots.push(new Shot(this.x, this.y - 20, this.spin + k * 2.094, { speed: 210, team: 'bad', damage: 1, r: 6, life: 3, color: '#e8eeff' }));
                Sound.play('pew');
            }
            if (this.timer <= 0) { this.state = 'float'; this.timer = rand(1.0, 1.6); }
        } else if (this.state === 'ring') {
            if (this.timer <= 0) { this.state = 'float'; this.timer = rand(1.2, 1.8); }
        } else if (this.state === 'blink') {
            this.alpha = Math.max(0, this.timer / 0.5);
            if (this.timer <= 0) {
                const A = game.level.arena || { x1: TILE, y1: TILE, x2: (game.level.w - 1) * TILE, y2: (game.level.h - 1) * TILE };
                const q = rand(0, Math.PI * 2);
                this.x = clamp(p.x + Math.cos(q) * 240, A.x1 + 70, A.x2 - 70); this.y = clamp(p.y + Math.sin(q) * 180, A.y1 + 70, A.y2 - 70);
                this.alpha = 1; this.state = 'float'; this.timer = 0.8; sparkleBurst(this.x, this.y - 20, '#e8eeff', 12);
            }
        }
        this.physics(dt, game);
    }
    drawGround(ctx, time) {
        for (const r of this.rings) {
            if (r.hit) continue;
            const k = 1 - r.t / r.max;
            ctx.strokeStyle = `rgba(230,238,255,${0.4 + k * 0.5})`; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(r.x, r.y, 60, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = `rgba(200,215,255,${0.08 + k * 0.2})`; ctx.beginPath(); ctx.arc(r.x, r.y, 60 * k, 0, Math.PI * 2); ctx.fill();
        }
    }
    draw(ctx, time) {
        ctx.globalAlpha = this.alpha;
        ctx.globalCompositeOperation = 'lighter'; circle(ctx, this.x, this.y - 14, 44, `rgba(200,215,255,${0.14 + Math.sin(time * 3) * 0.05})`); ctx.globalCompositeOperation = 'source-over';
        ctx.save(); ctx.translate(this.x, this.y + (this.yielded ? 0 : Math.sin(this.t * 2) * 3 - 4)); ctx.scale(1.25, 1.25);
        drawPerson(ctx, 0, 0, VP_LOOK, { facing: this.facing, noShadow: true });
        // a thin silver circlet, and a staff topped with a star
        ctx.strokeStyle = '#e8eeff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, -21, 11, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
        ctx.fillStyle = '#8a8aa0'; ctx.fillRect(13, -30, 2, 42);
        outlinedText(ctx, '✦', 14, -33, 12, '#ffffff');
        ctx.restore();
        ctx.globalAlpha = 1;
        this.drawFlash(ctx, 16, 26);
    }
}

// ============================================================
// how the Back Way looks
function drawBox(ctx, px, py, time, hidden) {
    // a big cardboard box. Perfect for hiding in.
    const wob = hidden ? Math.sin(time * 3) * 0.8 : 0;
    ellipse(ctx, px + 24, py + 42, 22, 6, 'rgba(0,0,0,0.3)');
    rrect(ctx, px + 4 + wob, py + 10, 40, 32, 3, '#a87a4a');
    ctx.fillStyle = '#8a6038'; ctx.fillRect(px + 4 + wob, py + 10, 40, 5);
    ctx.fillStyle = '#c99a6a'; ctx.fillRect(px + 22 + wob, py + 10, 4, 32);
    if (hidden) { circle(ctx, px + 16 + wob, py + 22, 2, '#ffffff'); circle(ctx, px + 24 + wob, py + 22, 2, '#ffffff'); }
}
const BACK_THEME = {
    tileChars: '#.,XYzZqcBnUutH',
    solid: '#YZqcBUutH',
    floor: '.',
    groundChars: '.,',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#') { drawWall(ctx, L, tx, ty, px, py, v); return; }
        if (t === 'U' || t === 'u') { this.drawLaundromat(ctx, L, t, tx, ty, px, py, time); return; }
        if (t === 'H') { this.drawDoor(ctx, px, py, time); return; }
        ctx.fillStyle = t === ',' ? ['#4a3a2e', '#46372b', '#4d3d30'][v % 3] : ['#2e2834', '#2b2531', '#302a36'][v % 3];
        ctx.fillRect(px, py, TILE, TILE);
        if (v % 7 === 0) circle(ctx, px + (v % 30) + 8, py + ((v >> 3) % 30) + 8, 2.5, 'rgba(0,0,0,0.25)');
        if (L.tile(tx, ty - 1) === '#') { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px, py, TILE, 10); }
        if (t === 'X' && L.tile(tx, ty - 1) !== 'X') outlinedText(ctx, '<- THE WIDE OPEN', px + 10, py + 14, 11, '#9be7ff', 'left');
        if (t === 'Y') {          // the signpost
            ctx.fillStyle = '#5a3a22'; ctx.fillRect(px + 21, py - 4, 6, 48);
            rrect(ctx, px - 40, py - 20, 128, 34, 4, '#7a5236');
            outlinedText(ctx, 'NOTHING DOWN HERE.', px + 24, py - 9, 10, '#f2e6c8');
            outlinedText(ctx, 'GO HOME.', px + 24, py + 5, 10, '#f2e6c8');
        }
        if (t === 'z' || t === 'Z') {       // the slot for a metal shutter
            ctx.fillStyle = '#1b1b22'; ctx.fillRect(px, py, TILE, 4); ctx.fillRect(px, py + TILE - 4, TILE, 4);
            if (t === 'Z') { ctx.fillStyle = '#6a6a74'; ctx.fillRect(px + 6, py, 36, TILE); ctx.fillStyle = '#4a4a54'; for (let i = 0; i < 4; i++) ctx.fillRect(px + 6, py + 4 + i * 12, 36, 3); }
        }
        if (t === 'q') { ellipse(ctx, px + 24, py + 40, 22, 7, 'rgba(0,0,0,0.3)'); circle(ctx, px + 18, py + 28, 14, '#4a4250'); circle(ctx, px + 30, py + 32, 11, '#57505e'); circle(ctx, px + 14, py + 22, 4, '#6a6270'); }
        if (t === 'c') { rrect(ctx, px + 3, py + 6, 42, 38, 3, '#6a4a2a'); ctx.strokeStyle = '#4a3018'; ctx.lineWidth = 3; ctx.strokeRect(px + 5, py + 8, 38, 34); ctx.beginPath(); ctx.moveTo(px + 5, py + 8); ctx.lineTo(px + 43, py + 42); ctx.stroke(); }
        if (t === 'B') {          // the barrel fire
            rrect(ctx, px + 8, py + 10, 32, 34, 8, '#5a5a64');
            for (let i = 0; i < 3; i++) { const f = 14 + Math.sin(time * 9 + i * 2) * 5; ctx.fillStyle = i === 1 ? '#ffe066' : '#ff9f1c'; ctx.beginPath(); ctx.moveTo(px + 12 + i * 8, py + 12); ctx.quadraticCurveTo(px + 16 + i * 8, py + 12 - f * 1.8, px + 22 + i * 8, py + 12); ctx.fill(); }
            ctx.globalCompositeOperation = 'lighter'; circle(ctx, px + 24, py + 16, 70, 'rgba(255,140,40,0.12)'); ctx.globalCompositeOperation = 'source-over';
        }
        if (t === 'n') drawBox(ctx, px, py, time, game.hiding && game.hiding.tx === tx && game.hiding.ty === ty);
        if (t === 't') { rrect(ctx, px + 2, py + 14, 44, 24, 3, '#8a8a94'); for (let i = 0; i < 3; i++) rrect(ctx, px + 6 + i * 13, py + 6, 12, 12, 3, ['#1b1b22', '#6a6a74', '#2b2b33'][i]); }
    },
    drawLaundromat(ctx, L, t, tx, ty, px, py, time) {
        const front = L.tile(tx, ty + 1) !== 'U' && L.tile(tx, ty + 1) !== 'u';
        ctx.fillStyle = front ? '#4a5a6a' : '#2a3440'; ctx.fillRect(px, py, TILE, TILE);
        if (!front) { if ((tx + ty) % 2) { ctx.fillStyle = '#323e4a'; ctx.fillRect(px + 4, py + 4, TILE - 8, TILE - 8); } return; }
        if (t === 'u') { rrect(ctx, px + 4, py + 8, 40, 30, 3, '#ffd27a'); ctx.fillStyle = '#c9a24a'; ctx.fillRect(px, py + 36, TILE, 8); }
        else { circle(ctx, px + 24, py + 22, 15, '#cfe8ff'); circle(ctx, px + 24, py + 22, 11, '#7fb3d8'); const s = time * 4 + tx; circle(ctx, px + 24 + Math.cos(s) * 5, py + 22 + Math.sin(s) * 5, 4, ['#1b1b22', '#6a2a9a', '#6a6a74'][tx % 3]); }
        if (tx === 64) { rrect(ctx, px - 120, py - 40, 288, 30, 6, '#2f80ed'); outlinedText(ctx, 'SUDS & THUDS  -  wash • dry • no questions', px + 24, py - 25, 13, '#ffffff'); }
    },
    drawDoor(ctx, px, py, time) {
        ctx.fillStyle = '#17141c'; ctx.fillRect(px, py, TILE, TILE);
        rrect(ctx, px + 2, py - 30, 44, 78, 4, '#3a3038');
        for (let i = 0; i < 3; i++) { ctx.fillStyle = '#2a2228'; ctx.fillRect(px + 6, py - 24 + i * 24, 36, 18); }
        const D = game.hushDoor;
        rrect(ctx, px + 8, py - 20, 32, 9, 2, '#0a0608');
        if (D && D.slotT > 0) { rrect(ctx, px + 8, py - 20, 32, 9, 2, '#1a1418'); circle(ctx, px + 18, py - 15.5, 2.4, '#ffffff'); circle(ctx, px + 30, py - 15.5, 2.4, '#ffffff'); circle(ctx, px + 18 + (D.look || 0), py - 15.5, 1.2, '#1b1b1b'); circle(ctx, px + 30 + (D.look || 0), py - 15.5, 1.2, '#1b1b1b'); }
        if (D && D.open) { ctx.fillStyle = '#05030a'; ctx.fillRect(px + 4, py - 28, 40, 74); ctx.fillStyle = 'rgba(255,220,140,0.25)'; ctx.fillRect(px + 4, py - 28, 40, 74); }
    },
};

// ============================================================
// THE BACK WAY - the rules for this place
const BACK_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'dark',
    noEmbers: true,
    get music() { return game.bossFight ? 'boss' : 'hush'; },

    spot(game, key) {
        if (key === 'door') return { x: 76.5 * TILE, y: 10.5 * TILE };
        if (key === 'garage') return { x: 36.5 * TILE, y: 11.5 * TILE };
        if (key === 'laundry') return { x: 63.5 * TILE, y: 10.8 * TILE };
        return { x: 3 * TILE, y: 10.6 * TILE };
    },

    setup(game) {
        const L = game.level = new Level(BACK_1, BACK_THEME);
        const pr = game.progress;
        game.boss = null; game.bossFight = false; game.hiding = null; game.hushDoor = { slotT: 0, open: false, look: 0 }; game.fade = null;
        game.ticketBoard = { x: 39.5 * TILE, y: 3.5 * TILE };
        game.boxes = findTiles(L, 'n').map((t, i) => ({ tx: t.tx, ty: t.ty, x: (t.tx + 0.5) * TILE, y: (t.ty + 0.5) * TILE }));
        game.garage = null;
        const fire = tilesCenter(findTiles(L, 'B'));
        if (pr.seen.hushMap) {
            game.garage = { fire, thugs: [], lookout: null, spotCD: 0 };
            for (const m of L.monsterSpawns) {
                if ('234'.includes(m.kind)) { const t = new GarageThug(m.x, m.y, thugLook(), m.kind); game.npcs.push(t); game.garage.thugs.push(t); }
                if (m.kind === '5') { const t = new GarageLookout(m.x, m.y); game.npcs.push(t); game.garage.lookout = t; }
            }
        }
        for (const m of L.monsterSpawns) if (m.kind === '1') game.npcs.push(new NPC(m.x, m.y, 'lint'));
        // each box hears a different conversation (if you hide in it)
        game.boxes.forEach((b) => { b.talk = b.tx === 35 ? 'overhear1' : b.tx === 40 ? 'overhear2' : 'overhear3'; });
        // Robot Gloom is waiting... (only once you have Barnacle's map)
        if (pr.seen.hushMap && !pr.seen.robotGloomDone) { game.boss = new RobotGloom(L.bossSpawn.x, L.bossSpawn.y); game.enemies.push(game.boss); }
        else if (pr.seen.robotGloomDone) setTiles(L, findTiles(L, 'Y'), ',');      // the sign is still smashed
        game.pickups = L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
        L.playerStart = this.spot(game, game.entry);
        L.arena = { x1: 13 * TILE, y1: 3 * TILE, x2: 32 * TILE, y2: 19 * TILE };
        game.campCheckpoint = this.spot(game, game.entry === 'door' ? 'door' : game.entry === 'laundry' ? 'laundry' : 'west');
    },

    onEnter(game) {
        const pr = game.progress;
        if (pr.disguise) wearThugGear(game, true);
        if (!pr.seen.backArrive) {
            pr.seen.backArrive = true; game.save();
            Dialog.start(STORY[pr.seen.hushMap ? 'backArriveMap' : 'backArriveEarly'], () => game.showBanner('THE BACK WAY', pr.seen.hushMap ? 'Barnacle\'s map says: the door is at the far end.' : 'A secret tunnel...', 3));
            return;
        }
        if (game.entry === 'laundry') return;
        game.showBanner('THE BACK WAY', '', 2);
    },

    retry(game) {
        const old = game.player;
        if (game.bossFight) {
            game.makeHero({ x: 16 * TILE, y: 10.5 * TILE });
            game.enemies = game.enemies.filter((e) => !(e instanceof RobotGloom));
            game.boss = new RobotGloom(22.5 * TILE, 6 * TILE); game.boss.state = 'float'; game.boss.timer = 1.5; game.enemies.push(game.boss);
            game.showBanner('TRY AGAIN!', 'Watch for the dotted line... and the red beam!', 3);
        } else game.makeHero(game.campCheckpoint);
        game.player.special = old.special;
        if (game.thugGear) wearThugGear(game, true);
        for (const a of game.allies) a.teleportTo(game.player);
        game.shots = []; Particles.list = []; FloatText.list = []; game.hiding = null;
        game.snapCamera(); game.state = 'play';
        return true;
    },

    startRobot(game) {
        const B = game.boss, L = game.level;
        game.cinematic = true;
        setTiles(L, findTiles(L, 'z'), 'Z');
        Sound.play('clank');
        B.startDrop();
        game.shake = 6;
        game.robotIntroT = 1.2;
    },

    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, B = game.boss;
        const D = game.hushDoor;
        if (game.fade) { this.updateFade(game, dt); return; }
        D.slotT -= dt; D.look = Math.sin(game.time * 2) * 3;
        // ---- ROBOT GLOOM ----
        if (game.robotIntroT > 0) {
            game.robotIntroT -= dt;
            B.update(dt, game);          // (the world is paused for the little movie, so he falls by himself)
            if (B.state === 'float' && game.robotIntroT <= 0) {
                setTiles(L, findTiles(L, 'Y'), ',');
                for (let i = 0; i < 20; i++) Particles.add({ x: B.x + rand(-30, 30), y: 9.5 * TILE, vx: rand(-260, 260), vy: rand(-260, -40), life: 0.9, size: 5, color: pick(['#7a5236', '#5a3a22', '#f2e6c8']), drag: 2 });
                game.focus = B;
                Dialog.start(STORY.robotGloomMeet, () => {
                    game.cinematic = false; game.bossFight = true; game.checkpoint = 'boss';
                    game.showBanner('COMMANDER GLOOM?!', 'Watch the dotted line (DASH) and the red beam (EYE BEAM)!', 3.5);
                });
            }
            return;
        }
        if (B && B.broken && !pr.seen.robotGloomDone && game.robotOpenT !== undefined) {
            game.robotOpenT += dt;
            B.headOpen = Math.min(1, game.robotOpenT * 1.5);
            if (game.robotOpenT > 1.2 && !Dialog.active) {
                game.robotOpenT = undefined;
                Dialog.start(STORY.robotGloomWin, () => {
                    pr.seen.robotGloomDone = true; game.save();
                    poof(B.x, B.y, 1.6, ['#c9c9d9', '#ffe066', '#5a5a64']); B.dead = true;
                    setTiles(L, findTiles(L, 'Z'), 'z');
                    game.cinematic = false;
                    game.showBanner('IT WAS A FAKE!', '"Project 9 Trillion"... what\'s that?', 3.5);
                });
            }
            return;
        }
        if (B && B.state === 'rip' && !Dialog.active && !game.cinematic) {
            const goBerserk = () => { game.cinematic = false; B.state = 'float'; B.timer = 0.6; B.berserk = true; game.shake = 14; Sound.play('clank'); game.showBanner('MALFUNCTION!', 'It\u2019s going HAYWIRE! Rings, double beams, sparks... stay moving!', 3.5); };
            if (pr.seen.roboRip) goBerserk();
            else { pr.seen.roboRip = true; game.save(); game.cinematic = true; game.focus = B; Dialog.start(STORY.robotGloomRip, goBerserk); }
            return;
        }
        if (game.cinematic) return;
        if (B && !B.dead && B.state === 'wait' && p.x > 15.5 * TILE) { this.startRobot(game); return; }
        if (game.bossFight && B && B.broken) {
            game.bossFight = false; game.cinematic = true;
            game.robotOpenT = 0;
            return;
        }
        // ---- hiding in a box ----
        if (game.hiding) { this.updateHiding(game, dt); return; }
        // ---- the garage thugs ----
        const G = game.garage;
        if (G) {
            G.spotCD -= dt;
            const inYard = p.y < 8 * TILE && p.x > 33 * TILE && p.x < 57 * TILE;
            if (inYard && G.spotCD <= 0 && !pr.disguise) {
                const close = G.thugs.some((t) => dist(t, p) < 130);
                if (close || G.lookout.sees(p)) this.spotted(game);
            }
        }
        // back to the Wide Open
        if (L.tileAt(p.x, p.y) === 'X') { game.save(); game.enterArea('wideopen', 'hush'); return; }
        if (Input.hit('t') && !game.bossFight) {
            game.save(); pr.mapId = 'surface'; pr.mapNode = 'backtunnel'; game.goToMap();
            WorldMap.msg = { text: 'Fast travel: Granny\'s Back Tunnel! (Press T to zip back.)', t: 3 }; Sound.play('whoosh');
            return;
        }
        if (game.bossFight) return;
        this.handleTalk(game);
    },

    // SPOTTED! The alarm goes off, everything goes black... and you're back at the start of the Back Way.
    spotted(game) {
        const G = game.garage;
        G.spotCD = 99;
        FloatText.add(G.lookout.x, G.lookout.y - 50, 'HEY! WHO\'S THAT?!', '#ff8fa3', 20);
        Sound.play('whistle'); Sound.play('shout'); game.shake = 6;
        game.cinematic = true;
        game.fade = { t: 0, alarm: true };
    },
    updateFade(game, dt) {
        const F = game.fade, p = game.player;
        F.t += dt;
        if (F.t < 1.2) { if (Math.random() < dt * 4) Sound.play('beep'); return; }
        if (!F.moved) {
            F.moved = true;
            const sp = this.spot(game, 'west');
            p.x = sp.x; p.y = sp.y; p.hidden = false; game.hiding = null;
            for (const a of game.allies) a.teleportTo(p);
            game.dog.x = p.x - 30; game.dog.y = p.y;
            game.snapCamera();
        }
        if (F.t > 2.2) {
            game.fade = null; game.cinematic = false; game.garage.spotCD = 1.5;
            if (!game.progress.seen.garageAlarm) { game.progress.seen.garageAlarm = true; game.save(); Dialog.start(STORY.garageAlarm); }
            else game.showBanner('SPOTTED!', 'Back to the start of the road. Time it better!', 2.5);
        }
    },

    updateHiding(game, dt) {
        const H = game.hiding, p = game.player, pr = game.progress;
        p.x = H.x; p.y = H.y; p.hidden = true;
        H.t += dt;
        // listening...
        if (game.garage && !pr.seen[H.talk] && H.t > 0.6 && !Dialog.active) {
            Dialog.start(STORY[H.talk], () => {
                pr.seen[H.talk] = true; game.save();
                const n = ['overhear1', 'overhear2', 'overhear3'].filter((k) => pr.seen[k]).length;
                game.showBanner('OVERHEARD!', n < 3 ? `${n} of 3 conversations. Keep listening...` : 'You heard everything you need!', 3);
            });
            return;
        }
        game.prompt = { x: H.x, y: H.y - 50, text: game.garage && !pr.seen[H.talk] ? 'Shhh... listening...' : 'ENTER = climb out of the box' };
        if (H.t > 0.4 && (Input.hit('enter') || (pr.seen[H.talk] || !game.garage) && Input.down('a', 'd', 'w', 's', 'arrowleft', 'arrowright', 'arrowup', 'arrowdown') && H.t > 0.8)) {
            game.hiding = null; p.hidden = false; p.y += TILE * 0.9; Sound.play('select');
        }
    },

    handleTalk(game) {
        const p = game.player, pr = game.progress;
        game.prompt = null;
        for (const n of game.npcs) {
            if (n.who !== 'lint' || dist(n, p) > 64) continue;
            game.prompt = { x: n.x, y: n.y - 52, text: 'ENTER = talk' };
            if (Input.hit('enter')) this.talkLint(game);
            return;
        }
        if (game.garage && pr.seen.overhear3 && !pr.seen.tickets && dist(game.ticketBoard, p) < 60) {
            game.prompt = { x: game.ticketBoard.x, y: game.ticketBoard.y - 50, text: 'ENTER = grab the laundry tickets' };
            if (Input.hit('enter')) { pr.seen.tickets = true; game.save(); Sound.play('select'); Dialog.start(STORY.ticketBoard); }
            return;
        }
        for (const b of game.boxes) {
            if (dist(b, p) > 56) continue;
            game.prompt = { x: b.x, y: b.y - 40, text: 'ENTER = hide in the box' };
            if (Input.hit('enter')) {
                game.hiding = { ...b, t: 0, talk: b.talk }; Sound.play('select');
                if (!pr.seen.boxTip) { pr.seen.boxTip = true; FloatText.add(p.x, p.y - 60, Dialog.fill(game.allies.some((a) => a.id === 'lizard') ? 'Is there room in there for me? ...No? Okay.' : '*squeeze*'), '#b6ff9e', 14); }
            }
            return;
        }
        const door = { x: 77.5 * TILE, y: 10.5 * TILE };
        if (dist(door, p) < 80) {
            game.prompt = { x: door.x, y: door.y - 70, text: pr.seen.hushIn ? 'ENTER = go in' : 'ENTER = knock on the door' };
            if (Input.hit('enter')) this.useDoor(game);
        }
    },

    talkLint(game) {
        const pr = game.progress;
        if (pr.disguise) { Dialog.start(STORY.lintAfter); return; }
        if (pr.thugClothes) { Dialog.start(STORY.lintDogAsk, () => this.offerDogSweater(game)); return; }
        if (!pr.seen.tickets) { Dialog.start(STORY[pr.seen.overhear3 ? 'lintNoTicket' : 'lintTalk']); return; }
        Dialog.start(STORY[game.entry === 'laundry' && pr.seen.hushBlownOnce && !game.lintBack ? 'lintTookBack' : 'lintTickets'], () => {
            game.lintBack = true;
            Panel.openLaundry({
                onWin: () => Dialog.start(STORY.laundryDone, () => {
                    pr.thugClothes = true; game.save(); wearThugGear(game, true);
                    Sound.play('powerup');
                    if (pr.dogGear) { pr.disguise = true; game.save(); game.showBanner('THUG GEAR (AGAIN)!', `${SETTINGS.dogName} still has his little sweater.`, 3.5); }
                    else Dialog.start(STORY.lintDogPitch, () => this.offerDogSweater(game));
                }),
                onFail: () => Dialog.start(STORY.lintSuspicious),
                onQuit: () => Dialog.start(STORY.laundryQuit),
            });
        });
    },
    offerDogSweater(game) {
        const pr = game.progress, price = SETTINGS.dogSweaterPrice;
        Choice.open(`A dog sweater + a tiny beanie for ${SETTINGS.dogName}? (${price} coins)`, [
            { label: `Buy it (${price} coins)`, fn: () => {
                if (pr.coins < price) { Sound.play('nope'); Dialog.start(STORY.lintDogBroke); return; }
                pr.coins -= price; pr.dogGear = true; pr.disguise = true; game.save(); Sound.play('buy');
                wearThugGear(game, true);
                Dialog.start(STORY.lintDogBuy, () => game.showBanner('THUG GEAR!', 'Nobody will know it\'s you. (Probably.)', 3.5));
            } },
            { label: 'Not now', fn: () => Dialog.start(STORY.lintDogBroke) },
        ]);
    },

    // THE DOOR: knock... password... handshake.
    useDoor(game) {
        const pr = game.progress, D = game.hushDoor;
        const noEntry = (after) => { D.slotT = 1.4; Sound.play('clank'); FloatText.add(78 * TILE, 9 * TILE, 'NO ENTRY!', '#ff8fa3', 22); Dialog.start(STORY[after]); };
        if (pr.seen.hushIn) { this.enterCity(game); return; }
        if (!pr.seen.hushMap) { D.slotT = 1.4; Sound.play('thud'); Dialog.start(STORY.doorEarly); return; }
        Panel.openKnock({
            pattern: HUSH_KNOCK, demo: false, prop: 'door', title: 'THE SECRET KNOCK',
            hint: game.knockTries ? 'Barnacle\'s knock, remember?   ' + knockDots(HUSH_KNOCK) : 'The knock Barnacle taught you (her 3rd one)...',
            onFail: () => { game.knockTries = (game.knockTries || 0) + 1; noEntry('doorWrongKnock'); },
            onQuit: () => {},
            onWin: () => {
                D.slotT = 3;
                if (!pr.disguise) { noEntry('doorNoDisguise'); return; }
                if (!pr.seen.overhear1) { noEntry('doorNoPassword'); return; }
                Dialog.start(STORY.doorPassword, () => {
                    Choice.open('"What\'s the good word?"', [
                        { label: '"Open sesame."', fn: () => noEntry('doorWrongWord') },
                        { label: '"The mice are sleeping."', fn: () => this.doorShake(game) },
                        { label: '"Hush City rules!"', fn: () => noEntry('doorWrongWord') },
                        { label: '"I like turtles."', fn: () => noEntry('doorWrongWord') },
                    ]);
                });
            },
        });
    },
    doorShake(game) {
        const pr = game.progress;
        if (!pr.seen.overhear2) { Dialog.start(STORY.doorNoShake); return; }
        Dialog.start(STORY.doorShakeAsk, () => {
            Panel.openShake({
                hint: game.shakeTries ? 'Dana whispers: "High, low, fist, fist, elbow. Like the guy at the garage said."' : '',
                onFail: () => { game.shakeTries = (game.shakeTries || 0) + 1; Dialog.start(STORY.doorWrongShake); },
                onQuit: () => {},
                onWin: () => Dialog.start(STORY.doorOpen, () => { pr.seen.hushIn = true; game.save(); game.hushDoor.open = true; Sound.play('gate'); this.enterCity(game); }),
            });
        });
    },
    enterCity(game) { game.save(); game.enterArea('hush', 'door'); },

    drawGround(ctx, game) {
        const G = game.garage;
        if (G && G.lookout && !game.progress.disguise) G.lookout.drawLight(ctx);
        if (G) {           // the laundry-ticket board
            const b = game.ticketBoard;
            ctx.fillStyle = '#5a3a22'; ctx.fillRect(b.x - 2, b.y - 10, 4, 30);
            rrect(ctx, b.x - 20, b.y - 34, 40, 28, 3, '#b08a5a');
            if (!game.progress.seen.tickets) for (let i = 0; i < 4; i++) { rrect(ctx, b.x - 17 + i * 9, b.y - 30, 7, 12, 1, '#efe4c8'); circle(ctx, b.x - 13.5 + i * 9, b.y - 30, 1.5, '#c0392b'); }
        }
        if (game.boss && !game.boss.dead && game.boss.state === 'drop') drawWarnCircle(ctx, game.boss.x, game.boss.y, 60, game.time);
    },
    drawOverlay(ctx, game) {
        const px = game.player.x - game.cam.x, py = game.player.y - game.cam.y;
        const g = ctx.createRadialGradient(px, py, 200, px, py, 640);
        g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(5,3,10,0.7)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        const F = game.fade;
        if (F) {
            if (F.t < 1.2) { ctx.fillStyle = `rgba(255,30,30,${0.18 + Math.sin(F.t * 20) * 0.1})`; ctx.fillRect(0, 0, VIEW_W, VIEW_H); }
            const k = F.t < 1.2 ? F.t / 1.2 : F.t < 1.6 ? 1 : Math.max(0, 1 - (F.t - 1.6) / 0.6);
            ctx.fillStyle = `rgba(0,0,0,${k})`; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
            if (F.t < 1.2) outlinedText(ctx, 'ALARM!', VIEW_W / 2, VIEW_H / 2, 44, '#ff4d6d');
        }
    },
    goal(game) {
        const pr = game.progress;
        if (game.bossFight) return 'Beat COMMANDER GLOOM...?';
        if (!pr.seen.hushMap) return 'A secret tunnel... where does it go?';
        if (!pr.seen.overhear1 || !pr.seen.overhear2 || !pr.seen.overhear3) return 'Hide in a box near the thugs and LISTEN';
        if (!pr.seen.tickets) return 'Sneak up to the ticket BOARD in the garage yard';
        if (!pr.thugClothes) return 'Take the tickets to Suds & Thuds';
        if (!pr.disguise) return `${SETTINGS.dogName} needs a disguise too (Suds & Thuds, ${SETTINGS.dogSweaterPrice} coins)`;
        if (!pr.seen.hushIn) return 'The door at the end: knock, password, handshake';
        return 'The door to Hush City (east)';
    },
    drawHud(ctx, game) {
        const B = game.boss, pr = game.progress;
        if (game.bossFight && B && !B.broken) drawBossBar(ctx, B.ripped ? 'COMMANDER GLOOM...?' : 'COMMANDER GLOOM', Math.max(0, B.hp), B.maxHp, '#8e44ff');
        if (game.cinematic || game.bossFight) return;
        if (pr.seen.hushMap) {
            const heard = ['overhear1', 'overhear2', 'overhear3'].filter((k) => pr.seen[k]).length;
            outlinedText(ctx, `Overheard: ${heard} / 3`, VIEW_W - 16, VIEW_H - 40, 13, heard === 3 ? '#b6ff9e' : '#ffd0a8', 'right');
        }
        if (game.playTime > 15) outlinedText(ctx, 'T = fast travel to Granny\'s Back Tunnel', VIEW_W - 16, VIEW_H - 18, 12, 'rgba(216,208,232,0.75)', 'right');
        if (pr.seen.overhear3 && !pr.seen.tickets && game.garage) drawPointer(ctx, game, game.ticketBoard, 'Ticket board', '#ffe066');
        else if (pr.seen.tickets && !pr.disguise) { const n = game.npcs.find((x) => x.who === 'lint'); if (n) drawPointer(ctx, game, n, 'Suds & Thuds', '#7fd3ff'); }
        else if (pr.disguise && !pr.seen.hushIn) drawPointer(ctx, game, { x: 77.5 * TILE, y: 10.5 * TILE }, 'The door', '#ffe066');
    },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// HUSH CITY
//    Q  the Quiet Room (Boss Muffler's clubhouse)   T  its front door (members only)
//    K  its BACK door (Doc knows about it)   V  the giant TV screen (THE PRESIDENT)
//    J  the Lockup   j  the cell window   f  the Quiet Alley (checkpoint)
//    S  Flint's Hush-Hush Shop   L  street lamp   o  the statue   n  a box (HIDE!)
//    X  the secret door back to the Back Way   W  WANTED poster
//    1-8 citizens   r  a robber   e/E  the Hush Patrol (walks across / up and down)
// The people of Hush City sometimes... skip. They flicker, jump back to where
// they were a couple of seconds ago, and say the same thing again.
// (Nobody in Hush City seems to notice. Dana does.)
class HushCitizen extends NPC {
    constructor(x, y, who) { super(x, y, who); this.home = { x, y }; this.pace = rand(0, 6); this.paceSpeed = rand(0.5, 0.9); this.glitchT = 0; this.hist = []; this.line = null; }
    update(dt, game) {
        this.t += dt;
        if (this.glitchT > 0) {
            this.glitchT -= dt;
            if (this.glitchT <= 0.6 && !this.snapped) {          // ...and SNAP: two seconds back in time
                this.snapped = true;
                const old = this.hist[0];
                if (old) { this.pace = old.pace; this.x = old.x; this.y = old.y; }
                Sound.play('zap');
                if (this.line) FloatText.add(this.x, this.y - 66, this.line, '#cfe8ff', 13);       // ...the SAME words. Again.
            }
        } else if (!(this.robber && !this.robber.dead) && dist(this, game.player) > 70) {
            this.pace += dt * this.paceSpeed;                     // pacing back and forth (people in Hush City don't stand still)
            this.x = this.home.x + Math.sin(this.pace) * 34;
        }
        this.hist.push({ x: this.x, y: this.y, pace: this.pace }); if (this.hist.length > 120) this.hist.shift();
        super.update(dt, game);
    }
    glitch(line) { this.glitchT = 1.6; this.snapped = false; this.line = line; if (line) FloatText.add(this.x, this.y - 50, line, '#ffffff', 13); }
    draw(ctx, time) {
        if (this.glitchT > 0) {
            // flicker + a ghost copy, slightly off to the side
            ctx.globalAlpha = 0.35;
            drawPerson(ctx, this.x + Math.sin(time * 60) * 5, this.y, { ...this.look, shirt: '#8e44ff' }, { facing: this.facing, noShadow: true, glowEyes: true });
            ctx.globalAlpha = Math.floor(time * 24) % 2 ? 0.4 : 1;
            drawPerson(ctx, this.x, this.y, this.look, { facing: this.facing, glowEyes: true });      // (his eyes go PURPLE)
            ctx.globalAlpha = 1;
            return;
        }
        super.draw(ctx, time);
        ctx.globalAlpha = 1;
    }
}
const HUSH_GLITCH_SAYS = {
    pip: 'The screen says it was the dog. The screen is always right.', wendell: 'Shadows? There are no shadows in Hush City. There never were.',
    mags: 'Nobody named Gloom. Never heard of him. It was the DOG.', ferris: 'I saw it. The dog. Nine feet tall. I definitely saw it.',
    bristle: 'The fire dog burned my sister\'s house. I think. Somebody told me.', tobias: 'Robbers are fine. The DOG is the problem.',
    lou: 'If you ever see a fire dog... scream. That\'s the rule.', ivy: 'The statue told me the dog did it. Statues don\'t lie.',
};
// a Hush City robber. While you're in DISGUISE, you're just another thug to him:
// he ignores you (and you can't start a fight without blowing your cover).
// Once the city is on ALERT... he knows exactly who you are.
class HushRobber extends Robber {
    canBeHit() { return !this.dead && !!game.alert; }
    canTouch() { return !this.dead && !!game.alert; }
    noticePlayer(game, range) { if (game.alert) super.noticePlayer(game, range); else this.aggro = false; }
    update(dt, game) {
        super.update(dt, game);
        if (!game.alert && dist(this, game.player) < 80 && (!this.waveT || this.t > this.waveT)) { this.waveT = this.t + 10; FloatText.add(this.x, this.y - 46, pick(['Get your own mark.', '*nod*', 'This one\'s mine, pal.', 'Beat it. I was here first.']), '#cfe8ff', 13); }
    }
}
const HUSH_PEOPLE = { 1: 'pip', 2: 'wendell', 3: 'mags', 4: 'ferris', 5: 'bristle', 6: 'tobias', 7: 'lou', 8: 'ivy' };
const HUSH_THEME = {
    tileChars: '#.,QTKVLoSJjkfnXWR',
    solid: '#QTKVLoSJjkfWR',
    floor: '.',
    groundChars: '.,',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if ('#QTKJjkSWR'.includes(t)) { this.drawBuilding(ctx, L, t, tx, ty, px, py, time, v); return; }
        if (t === 'V') { this.drawScreen(ctx, L, tx, ty, px, py, time); return; }
        ctx.fillStyle = t === ',' ? ((tx + ty) % 2 ? '#3a3a48' : '#363644') : ['#26242e', '#24222c', '#282630'][v % 3];
        ctx.fillRect(px, py, TILE, TILE);
        if (t === '.') { ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fillRect(px, py + 23, TILE, 2); }
        if ('#QJ'.includes(L.tile(tx, ty - 1))) { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px, py, TILE, 10); }
        if (t === 'L') {       // a street lamp (dimmed: it's Hush City)
            ctx.fillStyle = '#1b1b22'; ctx.fillRect(px + 22, py - 20, 4, 60);
            circle(ctx, px + 24, py - 22, 6, '#ffe8a8');
            ctx.globalCompositeOperation = 'lighter'; circle(ctx, px + 24, py - 10, 60, 'rgba(255,220,150,0.08)'); ctx.globalCompositeOperation = 'source-over';
        }
        if (t === 'o' && L.tile(tx - 1, ty) !== 'o') {     // THE QUIET CITIZEN (finger on lips)
            rrect(ctx, px + 4, py + 18, 88, 26, 4, '#5a5a64');
            ctx.save(); ctx.translate(px + 48, py + 18); ctx.scale(1.6, 1.6);
            drawPerson(ctx, 0, 0, { skin: '#8a8a94', hair: '#8a8a94', hairStyle: 'short', outfit: 'jacket', shirt: '#8a8a94', accent: '#7a7a84', pants: '#7a7a84', shoes: '#6a6a74', hat: 'none' }, { noShadow: true });
            ctx.restore();
            outlinedText(ctx, 'SHHH', px + 48, py + 34, 10, '#c9c9d9');
        }
        if (t === 'f') {       // the little barrel fire in the Quiet Alley
            rrect(ctx, px + 12, py + 14, 24, 28, 6, '#5a5a64');
            const f = 12 + Math.sin(time * 9) * 4; ctx.fillStyle = '#ff9f1c'; ctx.beginPath(); ctx.moveTo(px + 15, py + 16); ctx.quadraticCurveTo(px + 24, py + 16 - f * 2, px + 33, py + 16); ctx.fill();
        }
        if (t === 'n') drawBox(ctx, px, py, time, game.hiding && game.hiding.tx === tx && game.hiding.ty === ty);
        if (t === 'X' && L.tile(tx, ty - 1) !== 'X') outlinedText(ctx, '<- the Back Way', px + 6, py + 14, 11, '#9be7ff', 'left');
    },
    drawBuilding(ctx, L, t, tx, ty, px, py, time, v) {
        const below = L.tile(tx, ty + 1), front = !'#QTKJjkSWR'.includes(below) && below !== 'V';
        const jail = t === 'J' || t === 'j' || t === 'k', club = 'QTK'.includes(t);
        const base = jail ? '#3a3a44' : club ? '#2a1f30' : ['#2b2a38', '#2e2a36', '#282c38'][(tx >> 2) % 3];
        ctx.fillStyle = front ? shadeColor(base, 18) : base; ctx.fillRect(px, py, TILE, TILE);
        if (!front && !jail && (tx + ty) % 3 === 0 && t !== 'K') { rrect(ctx, px + 12, py + 12, 24, 20, 2, (v % 5 === 0) ? '#ffd27a' : '#1b1a24'); }     // windows (mostly dark)
        if (jail && !front) { ctx.fillStyle = '#2a2a32'; ctx.fillRect(px, py + 22, TILE, 3); }
        if (front && !jail && !club && t === '#') { rrect(ctx, px + 10, py + 10, 28, 22, 2, '#1b1a24'); }
        if (t === 'W' || t === 'R') WIDE_THEME.drawPoster(ctx, px, py, t === 'R', v);
        if (t === 'T') { rrect(ctx, px + 6, py + 4, 36, 44, 3, '#5a2a3a'); rrect(ctx, px - 50, py - 34, 148, 26, 6, '#1b1b22'); outlinedText(ctx, 'THE QUIET ROOM', px + 24, py - 21, 13, '#d38bff'); outlinedText(ctx, 'members only', px + 24, py + 54, 10, '#9a9aa8'); }
        if (t === 'K') { rrect(ctx, px + 4, py + 4, 40, 40, 3, '#4a4a54'); ctx.fillStyle = '#2b2b33'; ctx.fillRect(px + 8, py + 22, 32, 3); }
        if (t === 'S') { rrect(ctx, px + 8, py + 10, 32, 38, 3, '#3a2414'); rrect(ctx, px - 46, py - 26, 140, 22, 5, '#ff9f1c'); outlinedText(ctx, 'FLINT\'S hush-hush SHOP', px + 24, py - 15, 10, '#ffffff'); }
        if (t === 'j' || t === 'k') {      // the Lockup cell window
            rrect(ctx, px + 8, py + 8, 32, 30, 2, '#0e0c12');
            if (t === 'j' && !game.progress.seen.docJoined) { circle(ctx, px + 24, py + 22, 8, '#e0ac7e'); ctx.fillStyle = '#e6e6e6'; ctx.beginPath(); ctx.arc(px + 24, py + 18, 9, Math.PI, 0); ctx.fill(); ctx.strokeStyle = '#333'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(px + 21, py + 23, 2.5, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(px + 27, py + 23, 2.5, 0, 7); ctx.stroke(); }
            if (t === 'j') { ctx.fillStyle = '#8a8a94'; for (let i = 0; i < 4; i++) ctx.fillRect(px + 11 + i * 8, py + 8, 3, 30); }
            else { ctx.strokeStyle = '#8a8a94'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px + 12, py + 8); ctx.lineTo(px + 4, py + 2); ctx.moveTo(px + 34, py + 38); ctx.lineTo(px + 44, py + 44); ctx.stroke(); }
        }
        if (jail && front && tx === 8) { rrect(ctx, px - 30, py + 6, 108, 22, 4, '#1b1b22'); outlinedText(ctx, 'THE LOCKUP', px + 24, py + 17, 12, '#cfe8ff'); }
    },
    // the giant TV: THE PRESIDENT, talking. All day. Every day.
    drawScreen(ctx, L, tx, ty, px, py, time) {
        ctx.fillStyle = '#0e0c14'; ctx.fillRect(px, py, TILE, TILE);
        if (L.tile(tx - 1, ty) === 'V') return;
        const w = TILE * 6;
        rrect(ctx, px - 4, py - 70, w + 8, 112, 6, '#1b1b22');
        ctx.fillStyle = '#1f2a48'; ctx.fillRect(px + 2, py - 64, w - 4, 100);
        // the President at his desk
        ctx.save(); ctx.translate(px + w / 2, py + 10); ctx.scale(2, 2);
        drawPerson(ctx, 0, 0, PRESIDENT_LOOK, { noShadow: true });
        ctx.restore();
        rrect(ctx, px + w / 2 - 50, py + 10, 100, 20, 3, '#5a3a22');
        const msgs = ['OPERATION LEASH', 'REWARD: 1,000,000 COINS', 'HAVE YOU SEEN THIS DOG?', 'THE PRESIDENT IS WATCHING'];
        rrect(ctx, px + 2, py + 18, w - 4, 18, 0, '#c0392b');
        outlinedText(ctx, msgs[Math.floor(time / 3) % msgs.length], px + w / 2, py + 27, 12, '#ffffff');
        ctx.fillStyle = `rgba(255,255,255,${0.03 + Math.random() * 0.03})`; ctx.fillRect(px + 2, py - 64, w - 4, 100);
        drawClockFace(ctx, px + w / 2, py - 92, 20, '#3a3a44');      // the city clock (stopped. Like all of them.)
    },
};
const PRESIDENT_LOOK = { skin: '#f2c18d', hair: '#e6e6e6', hairStyle: 'short', outfit: 'jacket', shirt: '#1f2a48', accent: '#c0392b', pants: '#1f2a48', shoes: '#111', hat: 'none' };

// shared by Hush City + the Back Way: hiding in a box
function hideInBox(game, b) {
    game.hiding = { ...b, t: 0 };
    Sound.play('select');
}
function updateBoxHide(game, dt) {
    const H = game.hiding, p = game.player;
    p.x = H.x; p.y = H.y; p.hidden = true; H.t += dt;
    game.prompt = { x: H.x, y: H.y - 50, text: 'In the box... (ENTER = climb out)' };
    if (H.t > 0.4 && Input.hit('enter')) { game.hiding = null; p.hidden = false; p.y += TILE * 0.9; Sound.play('select'); }
}

const HUSH_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'dark',
    noEmbers: true,
    get music() { return game.chasing ? 'boss' : 'hush'; },

    spot(game, key) {
        if (key === 'alley') return { x: 16.5 * TILE, y: 30.5 * TILE };
        if (key === 'front') return { x: 35.5 * TILE, y: 11.6 * TILE };
        return { x: 3.5 * TILE, y: 23.5 * TILE };
    },

    setup(game) {
        const L = game.level = new Level(HUSH_1, HUSH_THEME);
        const pr = game.progress;
        game.hiding = null; game.chasing = false;
        game.alert = !!pr.seen.docJoined && !pr.done.muffler;
        game.boxes = findTiles(L, 'n').map((t) => ({ tx: t.tx, ty: t.ty, x: (t.tx + 0.5) * TILE, y: (t.ty + 0.5) * TILE }));
        game.posterSpots = [];
        const s = game.hushSpots = {};
        for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) {
            const t = L.tiles[ty][tx], x = (tx + 0.5) * TILE, y = (ty + 0.5) * TILE;
            if (t === 'j') { s.window = { x, y }; if (pr.seen.docJoined) L.tiles[ty][tx] = 'k'; }
            if (t === 'T') s.front = { x, y };
            if (t === 'K') s.back = { x, y };
            if (t === 'S') s.shop = { x, y };
            if (t === 'V' && L.tile(tx - 1, ty) !== 'V') s.tv = { x: x + TILE * 2.5, y };
            if (t === 'W') { const id = `hush:${tx},${ty}`; if (pr.posters.includes(id)) L.tiles[ty][tx] = 'R'; game.posterSpots.push({ x, y, tx, ty, id }); }
        }
        const robbers = [];
        for (const m of L.monsterSpawns) {
            const who = HUSH_PEOPLE[m.kind];
            if (who) { game.npcs.push(new HushCitizen(m.x, m.y, who)); continue; }
            let e = null;
            if (m.kind === 'r') { e = new HushRobber(m.x, m.y); robbers.push(e); }
            if (m.kind === 'e' || m.kind === 'E') e = new HushPatrol(m.x, m.y, m.kind === 'E');
            if (e) { e.home = e.home || { x: m.x, y: m.y }; e.countsForGate = false; game.enemies.push(e); }
        }
        // the people getting robbed (quietly)
        for (const r of robbers) { const v = game.npcs.find((n) => dist(n, r) < 70); if (v) { v.robber = r; r.victim = v; } }
        game.pickups = L.pickupSpawns.map((p) => makePickup(p.type, p.x, p.y, true));
        L.playerStart = this.spot(game, game.entry);
        game.campCheckpoint = this.spot(game, pr.seen.docJoined ? 'alley' : 'door');
        game.glitchT = 6; game.glitchLine = null; game.blown = false;
    },

    onEnter(game) {
        const pr = game.progress;
        if (pr.disguise && !pr.seen.docJoined) wearThugGear(game, true);
        if (!pr.seen.hushArrive) { pr.seen.hushArrive = true; game.save(); Dialog.start(STORY.hushArrive, () => game.showBanner('HUSH CITY', 'Find the President\'s walkie-talkie. Quietly.', 3.5)); return; }
        game.showBanner('HUSH CITY', game.alert ? 'The city is on ALERT. Stay out of the lights!' : '', 2.5);
    },

    // BLOWN! They're tough, there are a lot of them, and they don't give up.
    blowCover(game) {
        const pr = game.progress, p = game.player;
        game.blown = true; game.alert = true;
        pr.disguise = false; pr.thugClothes = false; pr.seen.hushIn = false; pr.seen.hushBlownOnce = true; game.save();
        wearThugGear(game, false);
        Sound.play('whistle'); Sound.play('shout'); game.shake = 10;
        for (const e of game.enemies) if (e instanceof HushPatrol) { e.brute(); e.state = 'chase'; }
        for (let i = 0; i < 4; i++) {         // ...and more of them come running
            const a = (i / 4) * Math.PI * 2, e = new HushPatrol(p.x + Math.cos(a) * 420, p.y + Math.sin(a) * 320, false);
            if (game.level.isSolid(Math.floor(e.x / TILE), Math.floor(e.y / TILE))) continue;
            e.brute(); e.state = 'chase'; e.delay = 0.6 + i * 0.3; game.enemies.push(e);
        }
        game.cinematic = true;
        Dialog.start(STORY.hushBlown, () => { game.cinematic = false; game.showBanner('YOUR COVER IS BLOWN!', 'They\'re TOUGH. Get out... or go down fighting.', 3.5); });
    },

    // the Hush Patrol caught you! (no hearts lost: they just toss you out)
    caught(game, by) {
        const p = game.player;
        Sound.play('whistle'); game.shake = 6;
        const sp = game.campCheckpoint;
        p.x = sp.x; p.y = sp.y; p.invuln = 2; game.hiding = null; p.hidden = false;
        for (const a of game.allies) a.teleportTo(p);
        game.dog.x = p.x - 30; game.dog.y = p.y;
        for (const e of game.enemies) if (e instanceof HushPatrol) { e.x = e.home.x; e.y = e.home.y; e.state = 'patrol'; e.travel = 0; }
        game.snapCamera();
        game.showBanner('CAUGHT!', 'The Hush Patrol tossed you out. Back to the Quiet Alley!', 3);
        if (!game.progress.seen.caughtTip) { game.progress.seen.caughtTip = true; game.save(); Dialog.start(STORY.hushCaughtTip); }
    },

    retry(game) {
        // lost the fight after blowing your cover: thrown out, gear gone. Back to the laundry!
        if (game.blown) {
            game.blown = false;
            game.enterArea('backway', 'laundry');
            game.cinematic = true;
            Dialog.start(STORY.hushBlownLost, () => { game.cinematic = false; game.showBanner('BACK TO SUDS & THUDS', 'Get new thug gear... and DON\'T swing at anybody.', 4); });
            return true;
        }
        const old = game.player;
        game.makeHero(game.campCheckpoint);
        game.player.special = old.special;
        if (game.progress.disguise && !game.progress.seen.docJoined) wearThugGear(game, true);
        for (const a of game.allies) a.teleportTo(game.player);
        for (const e of game.enemies) if (e.home && !e.dead) { e.x = e.home.x; e.y = e.home.y; e.aggro = false; e.goingHome = false; if (e instanceof HushPatrol) e.state = 'patrol'; }
        game.shots = []; Particles.list = []; FloatText.list = []; game.hiding = null;
        game.snapCamera(); game.state = 'play';
        game.showBanner('BACK ON YOUR FEET!', '(quietly)', 2.5);
        return true;
    },

    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, s = game.hushSpots;
        game.chasing = game.enemies.some((e) => e instanceof HushPatrol && e.state === 'chase');
        if (game.docOut) { this.updateBreakout(game, dt); return; }
        if (game.cinematic) return;
        leashMonsters(game, dt);
        // Jupiter stops at a broken clock (and thinks about her grandpa)
        game.hushWalkT = (game.hushWalkT || 0) + dt;
        if (!pr.seen.jupiterClock && pr.party.includes('jupiter') && game.hushWalkT > 25 && !game.alert && !game.chasing && !game.hiding && !Dialog.active) {
            pr.seen.jupiterClock = true; game.save(); Dialog.start(STORY.jupiterClock); return;
        }
        // every so often, somebody nearby... skips
        game.glitchT -= dt;
        if (game.glitchT <= 0) {
            game.glitchT = rand(9, 16);
            const near = game.npcs.filter((n) => n instanceof HushCitizen && n.glitchT <= 0 && dist(n, p) < 460 && dist(n, p) > 60);
            if (near.length) {
                const n = pick(near); n.glitch(HUSH_GLITCH_SAYS[n.who]);
                if (!pr.seen.hushGlitch && dist(n, p) < 300 && !game.chasing) {
                    pr.seen.hushGlitch = true; game.save();
                    const say = HUSH_GLITCH_SAYS[n.who];
                    const lines = [[n.who, say], ['narrator', '*flicker*'], [n.who, say], ...STORY.hushGlitch];
                    if (pr.party.includes('doc')) lines.push(['doc', '*writes something down. Doesn\'t say what.*']);
                    game.glitchLine = { t: 1.8, lines };       // (let it happen first... then talk)
                }
            }
        }
        if (game.glitchLine) { game.glitchLine.t -= dt; if (game.glitchLine.t <= 0) { const g = game.glitchLine; game.glitchLine = null; Dialog.start(g.lines); return; } }
        if (game.hiding) { updateBoxHide(game, dt); return; }
        // swing at somebody while you're in disguise = you're NOT a thug. Everybody knows it now.
        if (!game.alert && !game.blown && Input.hit(' ', 'j')) {
            const v = game.enemies.find((e) => (e instanceof HushPatrol || e instanceof HushRobber) && !e.dead && dist(e, p) < 90 && Math.abs(angleDiff(p.facing, angleTo(p, e))) < 1.3);
            if (v) { this.blowCover(game); return; }
        }
        if (L.tileAt(p.x, p.y) === 'X') { game.save(); game.enterArea('backway', 'door'); return; }
        // walking past the Lockup... somebody in the window spots the DOG
        if (!pr.seen.docJoined && s.window && dist(p, s.window) < 110 && !game.blown) { this.docBreakout(game); return; }
        if (!pr.seen.docJoined && s.window && dist(p, s.window) < 280 && (game.psstT = (game.psstT || 0) - dt) <= 0) { game.psstT = 4; FloatText.add(s.window.x, s.window.y - 30, pick(['Psst...', 'Psst! Over here...', '*tap tap tap* on the window']), '#cfe8ff', 13); }
        if (Input.hit('t')) {
            if (game.chasing) FloatText.add(p.x, p.y - 50, 'Not while they\'re chasing you!', '#ffd0a8', 15);
            else { game.save(); pr.mapId = 'surface'; pr.mapNode = 'backtunnel'; game.goToMap(); WorldMap.msg = { text: 'Fast travel: Granny\'s Back Tunnel! (Press T to zip back.)', t: 3 }; Sound.play('whoosh'); return; }
        }
        this.handleTalk(game);
    },

    handleTalk(game) {
        const p = game.player, pr = game.progress, s = game.hushSpots;
        game.prompt = null;
        const near = (t, r = 80) => t && dist(t, p) < r;
        for (const n of game.npcs) {
            if (!n.who || dist(n, p) > 64) continue;
            game.prompt = { x: n.x, y: n.y - 52, text: 'ENTER = talk' };
            if (Input.hit('enter')) this.talkTo(game, n);
            return;
        }
        for (const b of game.boxes) {
            if (!near(b, 50)) continue;
            game.prompt = { x: b.x, y: b.y - 40, text: 'ENTER = hide in the box' };
            if (Input.hit('enter')) hideInBox(game, b);
            return;
        }
        for (const sp of game.posterSpots) {
            if (pr.posters.includes(sp.id) || !near({ x: sp.x, y: sp.y + TILE * 0.6 }, 70)) continue;
            game.prompt = { x: sp.x, y: sp.y + 50, text: 'ENTER = tear down the poster!' };
            if (Input.hit('enter')) this.tearPoster(game, sp);
            return;
        }
        if (near(s.tv && { x: s.tv.x, y: s.tv.y + TILE }, 120)) {
            game.prompt = { x: s.tv.x, y: s.tv.y + 60, text: 'ENTER = watch the screen' };
            if (Input.hit('enter')) Dialog.start(STORY[pr.seen.hushTV ? 'presidentTV2' : 'presidentTV'].filter((l) => l[0] !== 'doc' || pr.party.includes('doc')), () => { pr.seen.hushTV = true; game.save(); });
            return;
        }
        if (near(s.shop, 70)) {
            game.prompt = { x: s.shop.x, y: s.shop.y + 40, text: 'ENTER = Flint\'s hush-hush shop' };
            if (Input.hit('enter')) game.openShop();
            return;
        }
        if (near(s.front, 80)) {
            game.prompt = { x: s.front.x, y: s.front.y + 50, text: 'ENTER = knock' };
            if (Input.hit('enter')) Dialog.start(STORY[pr.seen.docJoined ? 'quietFrontDoc' : 'quietFront']);
            return;
        }
        if (near(s.back, 80)) {
            game.prompt = { x: s.back.x + 20, y: s.back.y + 40, text: pr.seen.docJoined ? 'ENTER = slip in the back door' : 'ENTER = look at the door' };
            if (Input.hit('enter')) {
                if (!pr.seen.docJoined) Dialog.start(STORY.quietBackEarly);
                else if (!pr.seen.quietIn) Dialog.start(STORY.quietBackGo, () => { pr.seen.quietIn = true; game.save(); game.enterArea('quiet'); });
                else { game.save(); game.enterArea('quiet'); }
            }
        }
    },

    talkTo(game, n) {
        const pr = game.progress;
        if (n.robber && !n.robber.dead) { Dialog.start(STORY[game.alert ? 'hushVictim' : 'hushVictimDisguised']); return; }
        if (n.robber && n.robber.dead && !pr.seen[n.who + 'Saved']) {
            pr.seen[n.who + 'Saved'] = true; pr.coins += 3; Sound.play('coin');
            Dialog.start(STORY[n.who + 'Thanks'] || STORY.hushThanks); game.save(); return;
        }
        Dialog.start(STORY[n.who + (pr.done.muffler && STORY[n.who + 'After'] ? 'After' : 'Talk')]);
    },

    tearPoster(game, sp) {
        const pr = game.progress;
        pr.posters.push(sp.id); game.level.tiles[sp.ty][sp.tx] = 'R'; Sound.play('swing');
        for (let i = 0; i < 14; i++) Particles.add({ x: sp.x + rand(-14, 14), y: sp.y + rand(-4, 20), vx: rand(-120, 120), vy: rand(-140, 20), life: 0.8, size: 4, color: pick(['#efe4c8', '#c0392b', '#ffffff']), drag: 2 });
        const left = game.posterSpots.filter((q) => !pr.posters.includes(q.id)).length;
        game.save();
        FloatText.add(sp.x, sp.y + 10, left ? `Posters left: ${left}` : 'No more posters in Hush City!', '#ffe066', 16);
        if (!left) { for (let i = 0; i < 8; i++) game.pickups.push(makePickup('coin', game.player.x, game.player.y)); Sound.play('win'); }
    },

    // ---- DOC: the scientist in the Lockup ----
    docBreakout(game) {
        const pr = game.progress, s = game.hushSpots;
        game.cinematic = true;
        game.prompt = null;
        Dialog.start(STORY[pr.notes && pr.notes.length ? 'docWindowNotes' : 'docWindow'], () => {
            // 1) SCIENCE.   2) MAGIC.   3) ...both.
            game.docOut = { t: 0, stage: 'science' };
            Sound.play('steam');
        });
    },
    updateBreakout(game, dt) {
        const D = game.docOut, s = game.hushSpots, L = game.level, pr = game.progress;
        D.t += dt;
        const w = s.window, jup = game.allies.find((a) => a.id === 'jupiter');
        if (Dialog.active) return;
        if (D.stage === 'science') {           // Doc's bubbling flask... *fizzle*
            if (Math.random() < dt * 25) Particles.add({ x: w.x + rand(-10, 10), y: w.y + rand(-10, 10), vy: -40, life: 0.6, size: 6, color: pick(['#b6ff9e', '#7fd3ff', '#ffffff']), glow: true });
            if (D.t > 1.6) { D.stage = 'magic'; D.t = 0; Dialog.start(STORY.docTryScience); }
            return;
        }
        if (D.stage === 'magic') {             // Jupiter's spell... *sparkle sparkle*... nothing
            if (jup && Math.random() < dt * 25) Particles.add({ x: jup.x + (w.x - jup.x) * Math.random(), y: jup.y - 10 + (w.y - jup.y) * Math.random(), vy: -20, life: 0.6, size: 4, color: pick(['#d8b4ff', '#ffe066', '#ffffff']), glow: true });
            if (D.t > 0.1 && !D.cast) { D.cast = true; Sound.play('orb'); }
            if (D.t > 1.6) { D.stage = 'both'; D.t = 0; Dialog.start(STORY.docTryMagic); }
            return;
        }
        if (D.stage === 'both') {              // together, on three...
            if (Math.random() < dt * 40) Particles.add({ x: w.x + rand(-14, 14), y: w.y + rand(-14, 14), vy: -50, life: 0.6, size: 6, color: pick(['#b6ff9e', '#d8b4ff', '#ffe066', '#ffffff']), glow: true });
            if (D.t < 1.4) return;
            D.stage = 'out';
        }
        if (!D.boom) {
            D.boom = true; game.shake = 18; Sound.play('crash'); Sound.play('rumble');
            poof(s.window.x + 20, s.window.y, 2.4, ['#b6ff9e', '#7fd3ff', '#ffffff', '#ffe066']);
            L.tiles[Math.floor(s.window.y / TILE)][Math.floor(s.window.x / TILE)] = 'k';
            D.doc = new NPC(s.window.x + TILE * 1.2, s.window.y + 10, 'doc'); game.npcs.push(D.doc);
        }
        if (D.t > 2.2 && !Dialog.active && !D.talked) {
            D.talked = true;
            Dialog.start(STORY.docJoins, () => {
                game.npcs = game.npcs.filter((n) => n !== D.doc);
                if (!pr.party.includes('doc')) pr.party.push('doc');
                const a = makeAlly('doc', D.doc.x, D.doc.y, game.allies.length); game.allies.push(a);
                pr.seen.docJoined = true;
                wearThugGear(game, false);
                game.alert = true; game.docOut = null; game.cinematic = false;
                game.campCheckpoint = this.spot(game, 'alley');
                game.save();
                Sound.play('freed');
                game.showBanner('DOC JOINED YOUR PARTY!', 'B = his BREW (a sticky goo bomb... or a wake-up tonic)', 4);
                Dialog.start(STORY.hushAlert);
            });
        }
    },

    drawGround(ctx, game) {
        for (const e of game.enemies) if (e instanceof HushPatrol && !e.dead) e.drawLight(ctx, game);
    },
    drawAbove(ctx, game) {
        for (const n of game.npcs) if (n.robber && !n.robber.dead && Math.sin(game.time * 3 + n.x) > 0) outlinedText(ctx, 'help... (quietly)', n.x, n.y - 46, 11, '#ffd0a8');
    },
    // night in a city with a painted sky
    drawOverlay(ctx, game) {
        ctx.fillStyle = game.alert ? `rgba(60,10,20,${0.16 + Math.sin(game.time * 3) * 0.04})` : 'rgba(10,10,40,0.22)';
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        const px = game.player.x - game.cam.x, py = game.player.y - game.cam.y;
        const g = ctx.createRadialGradient(px, py, 220, px, py, 700);
        g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(4,3,12,0.6)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    },
    goal(game) {
        const pr = game.progress;
        if (pr.done.hush) return 'Hush City (quiet again... ish)';
        if (pr.done.muffler) return 'Escape! (the Quiet Room)';
        if (!pr.seen.docJoined) return 'Explore HUSH CITY';
        return 'Sneak to the Quiet Room\'s BACK door (east side)';
    },
    drawHud(ctx, game) {
        const pr = game.progress, s = game.hushSpots;
        if (game.alert) outlinedText(ctx, game.chasing ? 'THEY SEE YOU! Run, or hide in a box!' : 'ALERT: stay out of the flashlights', VIEW_W / 2, VIEW_H - 40, 15, game.chasing ? '#ff8fa3' : '#ffd0a8');
        if (game.playTime > 15) outlinedText(ctx, 'T = fast travel to Granny\'s Back Tunnel', VIEW_W - 16, VIEW_H - 18, 12, 'rgba(216,208,232,0.75)', 'right');
        if (game.cinematic) return;
        if (pr.seen.docJoined && !pr.done.muffler && s.back) drawPointer(ctx, game, s.back, 'Back door', '#d38bff');
    },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// THE QUIET ROOM - Boss Muffler's clubhouse
const QUIET_THEME = {
    tileChars: '#.dowpRX',
    solid: '#dowp',
    floor: '.',
    groundChars: '.',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#' || t === 'w') {
            ctx.fillStyle = '#1b141e'; ctx.fillRect(px, py, TILE, TILE);
            if (!'#w'.includes(L.tile(tx, ty + 1)) && ty < L.h - 1) { ctx.fillStyle = '#3a2a40'; ctx.fillRect(px, py + 12, TILE, 36); ctx.fillStyle = '#c9a24a'; ctx.fillRect(px, py + 44, TILE, 3); }
            if (t === 'w') { rrect(ctx, px + 8, py + 6, 32, 36, 2, '#14182a'); for (let i = 0; i < 3; i++) circle(ctx, px + 14 + i * 10, py + 14 + (i % 2) * 10, 1.2, '#ffe8a8'); }
            return;
        }
        ctx.fillStyle = (tx + ty) % 2 ? '#4a1f2a' : '#451c27'; ctx.fillRect(px, py, TILE, TILE);         // a thick red carpet (very quiet to walk on)
        if (L.tile(tx, ty - 1) === '#') { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px, py, TILE, 10); }
        if (t === 'd') { rrect(ctx, px, py + 4, TILE, 40, 3, '#5a3a22'); ctx.fillStyle = '#7a5236'; ctx.fillRect(px, py + 4, TILE, 6); if (tx === 12) { rrect(ctx, px + 14, py - 8, 12, 20, 3, '#2b2b33'); ctx.fillStyle = '#8a8a94'; ctx.fillRect(px + 22, py - 18, 2, 12); circle(ctx, px + 23, py - 19, 2, game.progress.walkie ? '#333' : '#ff4d3a'); } }
        if (t === 'o' && L.tile(tx - 1, ty) !== 'o') {       // the OPERATION LEASH board
            rrect(ctx, px + 2, py - 6, 92, 50, 3, '#c9b8a0');
            outlinedText(ctx, 'OPERATION LEASH', px + 48, py + 2, 10, '#c0392b');
            for (let i = 0; i < 5; i++) circle(ctx, px + 14 + i * 17, py + 22 + (i % 2) * 8, 3, '#c0392b');
            ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 1; ctx.beginPath(); for (let i = 0; i < 5; i++) ctx.lineTo(px + 14 + i * 17, py + 22 + (i % 2) * 8); ctx.stroke();
        }
        if (t === 'p') { rrect(ctx, px + 14, py + 26, 20, 16, 3, '#5a3a22'); ctx.fillStyle = '#2f6b4a'; ctx.beginPath(); ctx.arc(px + 24, py + 22, 14, 0, 7); ctx.fill(); }
        if (t === 'R') { ctx.fillStyle = '#2a2030'; ctx.fillRect(px, py, TILE, TILE); for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? '#3a3040' : '#4a4050'; ctx.fillRect(px, py + i * 12, TILE, 12); } if (L.tile(tx - 1, ty) !== 'R') outlinedText(ctx, 'STAIRS ^', px + 96, py + 30, 12, '#ffe066'); }
        if (t === 'X' && L.tile(tx - 1, ty) !== 'X') outlinedText(ctx, 'BACK DOOR', px + 96, py + 24, 12, '#cfe8ff');
    },
};
const QUIET_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'dark',
    noEmbers: true,
    get music() { return game.bossFight ? 'boss' : 'hush'; },

    setup(game) {
        const L = game.level = new Level(QUIET_1, QUIET_THEME);
        const pr = game.progress;
        game.boss = null; game.vp = null; game.bossFight = false;
        L.arena = { x1: TILE, y1: TILE, x2: (L.w - 1) * TILE, y2: (L.h - 1) * TILE };
        if (!pr.done.muffler) { game.boss = new BossMuffler(L.bossSpawn.x, L.bossSpawn.y); game.enemies.push(game.boss); }
        game.board = { x: 5 * TILE, y: 2.5 * TILE };
        game.campCheckpoint = L.playerStart;
    },

    onEnter(game) {
        const pr = game.progress;
        if (!pr.done.muffler) {
            game.cinematic = true;
            Dialog.start(STORY[pr.seen.mufflerMet ? 'mufflerAgain' : 'mufflerMeet'], () => {
                pr.seen.mufflerMet = true; game.save();
                game.cinematic = false; game.bossFight = true; game.boss.awake = true; game.checkpoint = 'boss';
                game.showBanner('BOSS MUFFLER', 'Red shapes = MOVE! (Get SHUSHED and you can\'t swing for a moment.)', 4);
            });
            return;
        }
        if (!pr.done.vp) { this.startVP(game, true); return; }
        game.showBanner('THE QUIET ROOM', pr.done.hush ? 'Empty now. The Boss moved out.' : 'Up the STAIRS! Go go go!', 2.5);
    },

    // STEVE'S TONGUE vs THE ROCKING SHELF (a little aim-and-shoot game)
    startShelf(game) {
        const pr = game.progress;
        Panel.openTongue({
            onWin: () => Dialog.start(STORY.mufflerWin, () => {
                pr.done.muffler = true; pr.walkie = true; game.save();
                Sound.play('powerup'); game.showBanner('YOU GOT THE WALKIE-TALKIE!', 'The President\'s direct line...', 3);
                Dialog.start(STORY.presidentCall, () => { game.cinematic = false; this.startVP(game, false); });
            }),
            onQuit: () => Dialog.start(STORY.shelfQuit, () => this.startShelf(game)),
        });
    },

    startVP(game, again) {
        const pr = game.progress;
        game.cinematic = true;
        const vp = game.vp = new ViceVale(12.5 * TILE, 13 * TILE);
        game.enemies.push(vp);
        game.player.x = 12.5 * TILE; game.player.y = 6.5 * TILE; for (const a of game.allies) a.teleportTo(game.player); game.snapCamera();
        Dialog.start(STORY[again ? 'vpAgain' : 'vpArrive'], () => {
            game.cinematic = false; game.bossFight = true; vp.awake = true; game.checkpoint = 'boss';
            game.showBanner('THE VICE PRESIDENT', `Hold out! (She just has to be SEEN trying...)`, 4);
        });
    },

    retry(game) {
        const pr = game.progress, old = game.player;
        game.makeHero(game.level.playerStart); game.player.special = old.special;
        for (const a of game.allies) a.teleportTo(game.player);
        game.shots = []; Particles.list = []; FloatText.list = [];
        game.enemies = [];
        if (!pr.done.muffler) {
            game.boss = new BossMuffler(game.level.bossSpawn.x, game.level.bossSpawn.y); game.boss.awake = true; game.enemies.push(game.boss);
            game.bossFight = true; game.showBanner('TRY AGAIN!', 'Watch the red shapes. Stay out of the SHUSH!', 3);
        } else if (!pr.done.vp) {
            const vp = game.vp = new ViceVale(12.5 * TILE, 9 * TILE); vp.awake = true; game.enemies.push(vp);
            game.bossFight = true; game.showBanner('TRY AGAIN!', 'Keep moving. Watch for the silver rings!', 3);
        }
        game.snapCamera(); game.state = 'play';
        return true;
    },

    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress, B = game.boss, V = game.vp;
        if (game.cinematic) return;
        if (game.bossFight && B && B.gooed && !pr.done.muffler) {
            game.bossFight = false; game.cinematic = true;
            for (const e of game.enemies) if (e instanceof HushThug && !e.dizzy) e.die(game);
            Dialog.start(STORY.mufflerGooed, () => this.startShelf(game));
            return;
        }
        if (game.bossFight && V && V.yielded && !pr.done.vp) {
            game.bossFight = false; game.cinematic = true;
            Dialog.start(STORY.vpWin, () => {
                pr.done.vp = true; game.save();
                game.cinematic = false;
                game.enterArea('stairs');
            });
            return;
        }
        if (game.bossFight) return;
        const t = L.tileAt(p.x, p.y);
        if (t === 'X') { game.save(); game.enterArea('hush', 'front'); return; }
        if (t === 'R' && pr.done.vp) { game.save(); game.enterArea('stairs'); return; }
        game.prompt = null;
        if (dist(p, { x: game.board.x, y: game.board.y + TILE }) < 80) {
            game.prompt = { x: game.board.x, y: game.board.y + 40, text: 'ENTER = read the board' };
            if (Input.hit('enter')) Dialog.start(STORY.leashBoard);
        }
    },
    drawGround(ctx, game) {
        if (game.boss && !game.boss.dead && game.bossFight) game.boss.drawGround(ctx, game.time);
        if (game.vp && game.bossFight) game.vp.drawGround(ctx, game.time);
    },
    drawOverlay(ctx, game) { game.drawVignette(); },
    goal(game) {
        const pr = game.progress;
        if (!pr.done.muffler) return game.boss && game.boss.state === 'winded' ? 'He\'s WINDED! Doc: B = GOO him down!' : 'Beat BOSS MUFFLER!';
        if (!pr.done.vp) return 'Hold out against the Vice President!';
        return pr.done.hush ? 'The Quiet Room' : 'Up the STAIRS to the roof!';
    },
    drawHud(ctx, game) {
        const B = game.boss, V = game.vp;
        if (game.bossFight && B && !B.dizzy) drawBossBar(ctx, 'BOSS MUFFLER', Math.max(0, B.hp), B.maxHp, '#c0392b');
        if (game.bossFight && V && !V.yielded) {
            drawBossBar(ctx, 'THE VICE PRESIDENT', Math.max(0, V.hp), V.maxHp, '#c9d4e8');
            outlinedText(ctx, `Hold out: ${Math.ceil(Math.max(0, V.clock))}`, VIEW_W / 2, VIEW_H - 96, 20, '#e8eeff');
        }
    },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// THE STAIRWELL - RUN! Up four floors to the roof. The Hush Patrol
// is right behind you. (If they catch you, you start this floor over.)
const STAIRS_THEME = {
    tileChars: '#.=cR',
    solid: '#c',
    floor: '.',
    groundChars: '.=',
    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#') { ctx.fillStyle = '#16131a'; ctx.fillRect(px, py, TILE, TILE); if (L.tile(tx, ty + 1) !== '#' && ty < L.h - 1) { ctx.fillStyle = '#34303c'; ctx.fillRect(px, py + 14, TILE, 34); ctx.fillStyle = '#4a4552'; ctx.fillRect(px, py + 14, TILE, 3); } return; }
        if (t === '=') { ctx.fillStyle = '#3a3542'; ctx.fillRect(px, py, TILE, TILE); for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? '#4a4552' : '#55505e'; ctx.fillRect(px, py + i * 12, TILE, 10); } return; }
        if (t === 'R') { ctx.fillStyle = '#0a0812'; ctx.fillRect(px, py, TILE, TILE); if (L.tile(tx, ty + 1) !== 'R') { outlinedText(ctx, 'ROOF', px + 24, py + 30, 12, '#ffe066'); } return; }
        ctx.fillStyle = ['#2c2832', '#2a2630', '#2e2a34'][v % 3]; ctx.fillRect(px, py, TILE, TILE);
        if (L.tile(tx, ty - 1) === '#') { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px, py, TILE, 10); }
        if (t === 'c') { rrect(ctx, px + 4, py + 8, 40, 34, 3, '#6a4a2a'); ctx.strokeStyle = '#4a3018'; ctx.lineWidth = 3; ctx.strokeRect(px + 6, py + 10, 36, 30); }
        if (tx === 7 && (ty === 36 || ty === 26 || ty === 16 || ty === 6)) outlinedText(ctx, `FLOOR ${[0, 4, 3, 2, 1][[0, 6, 16, 26, 36].indexOf(ty)]}`, px + 24, py + 20, 12, '#9a9aa8');
    },
};
const STAIRS_AREA = {
    node: 'exit',
    map: 'tunnels',
    look: 'dark',
    noEmbers: true,
    noNudge: true,
    get music() { return 'boss'; },
    floorY: [40.5, 31.5, 21.5, 11.5],
    // which floor is this? (counting the stairs above each floor as part of it)
    floorOf(y) { const ty = y / TILE; return ty >= 33 ? 0 : ty >= 23 ? 1 : ty >= 13 ? 2 : 3; },
    stairsUp: [[12.5, 33.2], [3.5, 23.2], [12.5, 13.2]],
    // the patrol finds its way through the crate mazes (a "flow map" toward you, redone as you move)
    chaseGoal(game, e) {
        const L = game.level, p = game.player, ptx = Math.floor(p.x / TILE), pty = Math.floor(p.y / TILE);
        const key = ptx + ',' + pty;
        if (game.flowKey !== key) {
            game.flowKey = key;
            const D = game.flow = L.tiles.map((r) => r.map(() => 1e9)), q = [[ptx, pty]]; D[pty][ptx] = 0;
            while (q.length) {
                const [x, y] = q.shift();
                for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
                    const nx = x + dx, ny = y + dy;
                    if (ny < 0 || ny >= L.h || nx < 0 || nx >= L.w || '#c'.includes(L.tiles[ny][nx]) || D[ny][nx] <= D[y][x] + 1) continue;
                    D[ny][nx] = D[y][x] + 1; q.push([nx, ny]);
                }
            }
        }
        const D = game.flow, etx = Math.floor(e.x / TILE), ety = Math.floor(e.y / TILE);
        if (!D[ety] || D[ety][etx] === undefined || D[ety][etx] <= 1) return null;          // close enough: just go for you
        let best = null, bd = D[ety][etx];
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = etx + dx, ny = ety + dy; if (D[ny] && D[ny][nx] < bd) { bd = D[ny][nx]; best = { x: (nx + 0.5) * TILE, y: (ny + 0.5) * TILE }; } }
        return best;
    },

    setup(game) {
        const L = game.level = new Level(STAIRS_1, STAIRS_THEME);
        game.flowKey = null;
        game.alert = true;
        game.stairFloor = game.stairFloor || 0;
        if (game.entry !== 'again') game.stairFloor = 0;
        const fy = this.floorY[game.stairFloor];
        L.playerStart = { x: 7.5 * TILE, y: fy * TILE };
        game.campCheckpoint = L.playerStart;
        this.spawnChasers(game);
        game.spawnT = 6;
    },
    spawnChasers(game) {
        const fy = this.floorY[game.stairFloor];
        const f = game.stairFloor;
        for (const dx of [0, 1]) {
            const [x, y] = f === 0 ? [7.5 + dx, 42.6] : [this.stairsUp[f - 1][0] + dx * 0.6, this.stairsUp[f - 1][1] + 2];
            const e = new HushPatrol(x * TILE, y * TILE, true);
            e.state = 'chase'; e.home = { x: e.x, y: e.y }; e.len = 400; e.delay = 1.2 + dx * 0.6;
            game.enemies.push(e);
        }
    },
    onEnter(game) {
        const pr = game.progress;
        if (!pr.seen.stairsRun) { pr.seen.stairsRun = true; game.save(); game.cinematic = true; Dialog.start(STORY.stairsRun, () => { game.cinematic = false; game.showBanner('RUN!', 'UP the stairs to the ROOF! Don\'t let them catch you!', 3); }); }
        else game.showBanner('RUN!', 'UP to the ROOF!', 2);
    },
    caught(game) {
        Sound.play('whistle');
        game.enterArea('stairs', 'again');
        game.showBanner('CAUGHT!', 'Shake them off... try this floor again!', 2.5);
    },
    retry(game) { game.enterArea('stairs', 'again'); return true; },
    update(game, dt) {
        const L = game.level, p = game.player, pr = game.progress;
        if (game.cinematic) return;
        // reached a new floor? (that's your new checkpoint)
        for (let i = this.floorY.length - 1; i > game.stairFloor; i--) if (p.y < (this.floorY[i] + 1) * TILE) { game.stairFloor = i; game.campCheckpoint = { x: p.x, y: p.y }; FloatText.add(p.x, p.y - 60, `FLOOR ${i + 1}!`, '#ffe066', 20); Sound.play('heart'); break; }
        // more of them keep coming up the stairs
        game.spawnT -= dt;
        if (game.spawnT <= 0) {
            game.spawnT = 7;
            const e = new HushPatrol(7.5 * TILE, 42.6 * TILE, true);
            e.state = 'chase'; e.home = { x: e.x, y: e.y }; e.len = 400; game.enemies.push(e);
        }
        for (const e of game.enemies) if (e instanceof HushPatrol && e.state !== 'chase' && e.dizzyT <= 0) e.state = 'chase';
        if (L.tileAt(p.x, p.y - 10) === 'R') {
            game.cinematic = true;
            Dialog.start(STORY[pr.seen.glideIntro ? 'glideAgain' : 'glideIntro'], () => { pr.seen.glideIntro = true; game.save(); game.cinematic = false; Glide.start(game); });
        }
    },
    drawGround(ctx, game) { for (const e of game.enemies) if (e instanceof HushPatrol && !e.dead) e.drawLight(ctx, game); },
    drawOverlay(ctx, game) {
        ctx.fillStyle = `rgba(80,10,20,${0.12 + Math.sin(game.time * 6) * 0.06})`; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    },
    goal() { return 'UP to the ROOF! RUN!'; },
    drawHud(ctx, game) { outlinedText(ctx, `Floor ${game.stairFloor + 1} of 4`, VIEW_W / 2, VIEW_H - 30, 18, '#ffe066'); },
    win() { return { title: '', lines: [] }; },
};

// ============================================================
// MEANWHILE... the President's office, late at night.
// (a little "cutaway" picture, while the party sleeps at Echo Lake)
function drawOfficeCut(ctx, time) {
    const W = VIEW_W;
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#1a1424'; ctx.fillRect(0, 0, W, 450);
    // the big window: the sky is still burning out there
    const g = ctx.createLinearGradient(0, 40, 0, 300); g.addColorStop(0, '#5a1a0a'); g.addColorStop(1, '#ff7b2e');
    ctx.fillStyle = g; ctx.fillRect(300, 40, 360, 250);
    for (let i = 0; i < 12; i++) { const x = 300 + i * 30 + Math.sin(time * 2 + i) * 4; ctx.fillStyle = 'rgba(255,220,120,0.5)'; ctx.beginPath(); ctx.moveTo(x, 290); ctx.lineTo(x + 15, 250 - Math.abs(Math.sin(time * 3 + i)) * 30); ctx.lineTo(x + 30, 290); ctx.fill(); }
    ctx.fillStyle = '#2a1f30'; ctx.fillRect(476, 40, 8, 250); ctx.fillRect(300, 160, 360, 8);
    ctx.strokeStyle = '#3a2a40'; ctx.lineWidth = 10; ctx.strokeRect(300, 40, 360, 250);
    // a flag, and the floor
    ctx.fillStyle = '#5a4a3a'; ctx.fillRect(220, 90, 4, 260); rrect(ctx, 224, 92, 54, 36, 2, '#1f2a48'); outlinedText(ctx, '★', 240, 106, 14, '#ffd23f');
    ctx.fillStyle = '#2a1e18'; ctx.fillRect(0, 330, W, 120);
    // the President, at his desk (hands on his head)
    ctx.save(); ctx.translate(480, 330); ctx.scale(3, 3); drawPerson(ctx, 0, 0, PRESIDENT_LOOK, { facing: Math.PI / 2, noShadow: true }); ctx.restore();
    rrect(ctx, 380, 330, 200, 80, 6, '#5a3a22'); ctx.fillStyle = '#7a5236'; ctx.fillRect(380, 330, 200, 10);
    rrect(ctx, 405, 318, 40, 14, 2, '#efe4c8'); outlinedText(ctx, 'LEASH', 425, 325, 8, '#c0392b');
    // the Vice President, standing by the window
    ctx.save(); ctx.translate(700, 380); ctx.scale(3, 3); drawPerson(ctx, 0, 0, VP_LOOK, { facing: Math.PI, noShadow: true }); ctx.restore();
    rrect(ctx, W / 2 - 110, 8, 220, 28, 8, 'rgba(0,0,0,0.6)');
    outlinedText(ctx, 'MEANWHILE... the capital', W / 2, 22, 16, '#ffe066');
}
