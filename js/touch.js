// ============================================================
//  TOUCH.JS - play on a PHONE or TABLET!
//
//  The game only ever asks "is this KEY pressed?" (see Input in
//  engine.js). So the touch controls just PRESS KEYS for you:
//
//   JOYSTICK:   put your thumb down ANYWHERE (not on a button) and drag.
//               A joystick pops up right under your thumb (= WASD + arrows).
//               Slide past the edge and it follows your thumb. 8 directions,
//               with a little "stickiness" so diagonals don't flicker.
//   RIGHT side: ATTACK (space), OK/TALK (enter), FIRE (f),
//               SPECIAL (q), plus a button for each friend's power.
//   TOP:        pause, swap weapon, soup, friends, map, travel,
//               and "..." for every other key in the game.
//   A quick TAP (no drag) anywhere = ENTER (next line of talking),
//               or, while you're just exploring, a swing in FRONT of you.
//   HOLD your finger still (or hold the MOUSE button) = your hero swings
//               toward that spot, over and over: behind you, beside you, anywhere!
//   On the "WHO ARE YOU?" screen you just tap what you want.
//   HOLD ATTACK = keeps swinging.  Buttons buzz a tiny bit (Android).
//
//  The controls only show up once you touch the screen, so
//  keyboard players never see them.
// ============================================================

const Touch = {
    on: false,
    stick: null,          // { id, x0, y0, x, y, t0, moved }
    taps: {},             // other fingers: pointerId -> { x0, y0, t0, moved }
    dirKeys: [],          // the direction keys the joystick is holding right now
    held: {},             // button keys held by a finger: key -> pointerId
    moreOpen: false,

    init() {
        const startIfTouch = (e) => { if (e.pointerType === 'touch' || e.pointerType === 'pen') this.show(); };
        window.addEventListener('pointerdown', startIfTouch, true);
        if (window.matchMedia && matchMedia('(pointer: coarse)').matches && 'ontouchstart' in window) this.show();
    },

    // ---------- pressing keys (exactly like a real keyboard would) ----------
    press(k) {
        if (!Input.keys[k]) Input.pressed[k] = true;
        Input.keys[k] = true;
        Sound.init();
    },
    release(k) { Input.keys[k] = false; },
    tapKey(k) { this.press(k); setTimeout(() => this.release(k), 90); },
    buzz(ms = 8) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (_) { } },


    // ---------- build the buttons ----------
    show() {
        if (this.on) return;
        this.on = true;
        document.body.classList.add('touch');
        this.patchText();
        const ui = this.ui = document.createElement('div');
        ui.id = 'touchUI';
        ui.innerHTML = `
            <div id="tStickBase"><div id="tStickKnob"></div></div>
            <div id="tStickHint">JOYSTICK: touch anywhere and slide</div>
            <div id="tSafe" style="position:fixed;visibility:hidden;padding-left:env(safe-area-inset-left)"></div>
            <div id="tTop">
                <button id="tFull" title="Full screen">&#x26F6; FULL</button>
                <button data-k="escape" title="Pause">II</button>
                <button data-k="tab" title="Swap weapon">WEAPON</button>
                <button data-k="h" title="Soup">SOUP</button>
                <button data-k="e" title="Friends">FRIENDS</button>
                <button data-k="n" title="Map">MAP</button>
                <button data-k="t" title="Fast travel">TRAVEL</button>
                <button data-k="c" id="tLook" title="Change how you look">MY LOOK</button>
                <button id="tMoreBtn" title="More keys">&middot;&middot;&middot;</button>
            </div>
            <div id="tRight">
                <div id="tParty"></div>
                <button class="big" data-k="enter" id="tOk">OK</button>
                <button class="big" data-k=" " id="tAtk">ATTACK</button>
                <button class="mid" data-k="f" id="tFire">FIRE</button>
                <button class="mid" data-k="q" id="tSpec">SPECIAL</button>
            </div>
            <div id="tMore"></div>
            <input id="tType" type="text" placeholder="TAP HERE: YOUR NAME" maxlength="12" enterkeyhint="done"
                autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false">
            <div id="tTitle">
                <button id="tKeep">&#9654; KEEP PLAYING</button>
                <button id="tNew">NEW GAME</button>
            </div>
            <div id="tSure">Start a brand new game?<br><small>Your old game gets erased once you pick your new hero.</small><br>
                <button id="tSureYes">YES, NEW GAME</button> <button id="tSureNo">NO, GO BACK</button></div>
            <button id="tUpdate">&#10024; NEW STUFF! TAP TO UPDATE</button>
            <div id="tRotate">Turn your phone sideways!</div>
            <div id="tTip"></div>`;
        document.body.appendChild(ui);
        this.stickUses = 0;        // (the hint shows for your first 15 joystick uses EVERY time you open the game)

        // the "..." panel: every other key the game ever uses
        const more = ui.querySelector('#tMore');
        const keys = [['x', 'X (leave)'], ['n', 'N'], ['m', 'M (music)'], ['c', 'C (outfit)'], ['r', 'R'], ['j', 'J'], ['k', 'K'], ['l', 'L'],
            ['g', 'G'], ['v', 'V'], ['b', 'B'], ['y', 'Y'], ['p', 'P'], ['1', '1'], ['2', '2'], ['3', '3'], ['4', '4'], ['5', '5'], ['6', '6'],
            ['backspace', 'DEL'], ['enter', 'ENTER'], [' ', 'SPACE']];
        more.innerHTML = keys.map(([k, l]) => `<button data-k="${k === ' ' ? ' ' : k}">${l}</button>`).join('') + '<button id="tUpdate2">&#8635; UPDATE GAME</button><button id="tMoreClose">CLOSE</button>';

        // every button with data-k presses that key while your finger is on it
        ui.addEventListener('pointerdown', (e) => {
            const b = e.target.closest('button');
            if (!b) return;
            e.preventDefault(); e.stopPropagation();
            if (b.id === 'tMoreBtn') { this.setMore(!this.moreOpen); return; }
            if (b.id === 'tMoreClose') { this.setMore(false); return; }
            if (b.id === 'tFull') return;           // (full screen happens when the finger LIFTS: phones only allow it then)
            if (b.id === 'tTipClose') { this.ui.querySelector('#tTip').classList.remove('on'); return; }
            if (b.id === 'tKeep') { this.tapKey('enter'); return; }
            if (b.id === 'tNew') { this.ui.querySelector('#tSure').classList.add('on'); return; }
            if (b.id === 'tSureNo') { this.ui.querySelector('#tSure').classList.remove('on'); return; }
            if (b.id === 'tSureYes') { this.ui.querySelector('#tSure').classList.remove('on'); this.tapKey('n'); return; }
            if (b.id === 'tUpdate' || b.id === 'tUpdate2') { this.update(); return; }
            const k = b.dataset.k;
            if (k == null) return;
            this.press(k);
            this.held[k] = e.pointerId;
            if (k === ' ') this.atkT = performance.now();
            this.buzz();
            b.classList.add('down');
            try { b.setPointerCapture(e.pointerId); } catch (_) { }
            if (this.moreOpen && b.closest('#tMore')) setTimeout(() => this.setMore(false), 120);
        });
        const up = (e) => {
            for (const k in this.held) if (this.held[k] === e.pointerId) { this.release(k); delete this.held[k]; }
            ui.querySelectorAll('button.down').forEach((b) => { if (!this.held[b.dataset.k]) b.classList.remove('down'); });
        };
        ui.addEventListener('pointerup', up);
        ui.addEventListener('pointerup', (e) => { if (e.target.closest && e.target.closest('#tFull')) this.fullscreen(true); });
        // the very first tap goes full screen by itself (where the phone allows it)
        const firstTap = (e) => {
            if (e.pointerType !== 'touch') return;
            window.removeEventListener('pointerup', firstTap, true);
            if (!(e.target.closest && e.target.closest('#tFull, #tType'))) this.fullscreen(false);   // (going full screen would close the keyboard)
        };
        window.addEventListener('pointerup', firstTap, true);
        ui.addEventListener('pointercancel', up);

        // the joystick + quick taps (anything that ISN'T a button)
        window.addEventListener('pointerdown', (e) => this.down(e), { passive: false });
        window.addEventListener('pointermove', (e) => this.move(e), { passive: false });
        window.addEventListener('pointerup', (e) => this.up(e));
        window.addEventListener('pointercancel', (e) => this.up(e));
        // no zooming / scrolling / long-press menus while playing
        document.addEventListener('contextmenu', (e) => { if (this.on) e.preventDefault(); });
        document.addEventListener('gesturestart', (e) => e.preventDefault());

        // typing your name with the phone's own keyboard.
        // The box is a REAL text box you tap, so the phone keeps its keyboard open.
        // Whatever is in the box IS the name (works with autocorrect + swipe typing too).
        const inp = this.input = ui.querySelector('#tType');
        inp.addEventListener('focus', () => { if (typeof Picker !== 'undefined' && game.state === 'picker') Picker.row = 0; });
        inp.addEventListener('input', () => {
            const clean = inp.value.replace(/[^a-zA-Z0-9 ]/g, '').replace(/^ +/, '').slice(0, 12);
            if (clean !== inp.value) inp.value = clean;
            if (typeof Picker !== 'undefined') Picker.name = clean;
        });
        const done = () => { this.tapKey('enter'); inp.blur(); };
        inp.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); done(); } });
        inp.addEventListener('keyup', (e) => e.stopPropagation());

        setInterval(() => this.refresh(), 120);
        // HOLD ATTACK = keep swinging (each swing as soon as your weapon is ready)
        setInterval(() => this.checkHolds(), 50);
        setInterval(() => {
            if (this.held[' '] === undefined || typeof game === 'undefined') return;
            const w = game.player && game.player.weapon, gap = Math.max(200, ((w && w.cooldown) || 0.3) * 1000 + 30);
            if (performance.now() - (this.atkT || 0) >= gap) { this.atkT = performance.now(); Input.pressed[' '] = true; }
        }, 40);
        this.refresh();
        // look for a newer version of the game now, every few minutes, and whenever you come back to it
        this.checkUpdate();
        setInterval(() => this.checkUpdate(), 3 * 60 * 1000);
        document.addEventListener('visibilitychange', () => { if (!document.hidden) this.checkUpdate(); });
    },

    // ---------- SAY THE PHONE BUTTONS, NOT THE KEYBOARD KEYS ----------
    // The game's help text says things like "ENTER = talk" or "Press N".
    // On a phone every piece of text gets swapped as it's drawn:
    // ENTER -> OK, SPACE -> ATTACK, N -> MAP, arrow keys -> JOYSTICK...
    // (Story words like "WHO DARES ENTER MY CAVE?" are left alone: only KEY talk changes.)
    BTN: { C: 'MY LOOK', ENTER: 'OK', SPACE: 'ATTACK', TAB: 'WEAPON', ESC: 'II', N: 'MAP', F: 'FIRE', Q: 'SPECIAL', H: 'SOUP', T: 'TRAVEL', P: 'II' },
    WHOLE: {
        'Type your name, then press ENTER': 'Tap the orange box, type your name, then tap Done',
        'UP/DOWN = pick a row     LEFT/RIGHT = change it     R = random     ENTER = done!': 'JOYSTICK UP/DOWN = pick a row     LEFT/RIGHT = change it     OK = done!',
        'WASD / Arrows = move    SPACE = attack    F = dog fire    Q = special    P = pause    M = sound': 'JOYSTICK = move    ATTACK    FIRE = dog fire    SPECIAL    II = pause',
        'No sound? Press any key to wake it up!': 'No sound? Tap the screen to wake it up!',
        'WASD or ARROWS - move': 'JOYSTICK (touch anywhere + slide) - move',
        'ENTER = keep playing        N = new game': '',        // (big KEEP PLAYING / NEW GAME buttons instead)
    },
    keyName(k) {
        if (this.BTN[k]) return this.BTN[k];
        const lo = k.toLowerCase();
        const ally = (typeof game !== 'undefined' && game.allies || []).find((a) => a && a.type && a.type.powerKey === lo);
        if (ally) return ally.name.toUpperCase();
        return '\u00b7\u00b7\u00b7 ' + k;        // the other keys live in the "..." panel
    },
    phoneText(str) {
        if (typeof str !== 'string' || !/[A-Z]/.test(str)) return str;
        const sig = (typeof game !== 'undefined' && game.allies || []).map((a) => a && a.name).join();
        if (sig !== this.txtSig) { this.txtSig = sig; this.txtCache = new Map(); }
        let out = this.txtCache.get(str);
        if (out !== undefined) return out;
        out = this.WHOLE[str];
        if (out === undefined) {
            const K = '(ENTER|SPACE|TAB|ESC|[NFQHTPXCMRGBVEJKLY])';
            out = str
                .replace(/\bWASD ?(\/|or) ?(ARROWS|Arrows|arrows)\b/g, 'JOYSTICK')
                .replace(/\bthe arrow keys\b/g, 'the joystick')
                .replace(/\barrow keys\b/g, 'joystick')
                .replace(/\b(ARROWS|Arrows|WASD)(?= *[=-] )/g, 'JOYSTICK')
                .replace(/\bPress any key\b/g, 'Tap the screen')
                // "G (Dana)" -> "DANA"
                .replace(/\b([GRBVEJKL]) \(([^)]+)\)/g, (m, k, n) => (this.keyName(k) === n.toUpperCase() ? n.toUpperCase() : m))
                // "Press N", "press ENTER", "hold SPACE", "Mash SPACE", "TAP SPACE"
                .replace(new RegExp('\\b(Press|press|PRESS|Hold|hold|HOLD|Mash|mash|TAP|Tap) ' + K + '\\b', 'g'), (m, v, k) => {
                    const verb = { Press: 'Tap', press: 'tap', PRESS: 'TAP' }[v] || v;
                    return verb + ' \u0001' + this.keyName(k) + '\u0002';
                })
                // "ENTER = talk", "N or ENTER", "(ENTER)", "TAB to switch", "F tells him", "ENTER ▼"
                .replace(new RegExp('(^|[\\s(])(?<!\u0001)' + K + '(?=( *[=\\-\u25bc)]| or | to | for | tells |[.!]?$))', 'g'), (m, pre, k) => pre + '\u0001' + this.keyName(k) + '\u0002')
                .replace(/\bSPACE\b/g, 'ATTACK')
                .replace(/[\u0001\u0002]/g, '');
        }
        if (this.txtCache.size > 3000) this.txtCache.clear();
        this.txtCache.set(str, out);
        return out;
    },
    patchText() {
        const P = CanvasRenderingContext2D.prototype, self = this;
        for (const f of ['fillText', 'strokeText', 'measureText']) {
            const orig = P[f];
            P[f] = function (text, ...rest) { return orig.call(this, self.phoneText(text), ...rest); };
        }
    },

    // ---------- FULL SCREEN ----------
    // Android: the real Fullscreen API (and lock it sideways).
    // iPhone: Safari won't do full screen for web pages... unless you add the game to your HOME SCREEN.
    standalone() { return !!(navigator.standalone || (window.matchMedia && matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches)); },
    isFull() { return !!(document.fullscreenElement || document.webkitFullscreenElement) || this.standalone(); },
    canFull() { const el = document.documentElement; return !!(el.requestFullscreen || el.webkitRequestFullscreen); },
    fullscreen(fromButton) {
        if (this.isFull()) return;
        const el = document.documentElement, req = el.requestFullscreen || el.webkitRequestFullscreen;
        if (req) {
            try {
                const p = req.call(el, { navigationUI: 'hide' });
                const lock = () => { try { const o = screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape'); if (o && o.catch) o.catch(() => {}); } catch (_) { } };
                if (p && p.then) p.then(lock, () => { if (fromButton) this.homeScreenTip(); }); else lock();
            } catch (_) { if (fromButton) this.homeScreenTip(); }
        } else if (fromButton) this.homeScreenTip();
    },
    homeScreenTip() {
        const tip = this.ui.querySelector('#tTip');
        const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        tip.innerHTML = (ios
            ? 'This phone won\'t do full screen inside the browser. But here\'s the trick:<br><br>Tap <b>Share</b> (the square with the arrow), then <b>Add to Home Screen</b>.<br>Open <b>Fire Dog</b> from your home screen, and the whole screen is the game!'
            : 'This browser won\'t do full screen.<br><br>Try the browser menu (&#8942;), then <b>Add to Home screen</b> (or <b>Install app</b>). Open it from there for the whole screen!')
            + '<br><button id="tTipClose">OK!</button>';
        tip.classList.add('on');
    },

    // ---------- GETTING THE NEWEST VERSION ----------
    // index.html has <meta name="fdd-version">, changed every time the game is published.
    // If the one on the internet is different from the one we're running: show the UPDATE button.
    myVersion() { const m = document.querySelector('meta[name="fdd-version"]'); return m ? m.content : ''; },
    async checkUpdate() {
        if (location.protocol === 'file:' || this.updating) return;
        try {
            const html = await (await fetch('index.html?check=' + Date.now(), { cache: 'no-store' })).text();
            const m = html.match(/name="fdd-version" content="([^"]+)"/);
            if (m && m[1] !== this.myVersion()) this.ui.querySelector('#tUpdate').classList.add('on');
        } catch (_) { /* no internet right now: try again later */ }
    },
    async update() {
        if (this.updating) return;
        this.updating = true;
        const btn = this.ui.querySelector('#tUpdate');
        btn.classList.add('on'); btn.textContent = 'UPDATING...';
        try { if (typeof game !== 'undefined' && game.hasSave && !['title', 'intro', 'picker'].includes(game.state)) game.save(); } catch (_) { }
        // grab fresh copies of every file (so the phone doesn't use its old saved ones), then restart
        const files = ['index.html', 'manifest.json', ...(typeof RAF_ART_FILES !== 'undefined' ? RAF_ART_FILES : []), ...[...document.scripts].map((sc) => sc.getAttribute('src')).filter(Boolean)];
        try { await Promise.all(files.map((f) => fetch(f, { cache: 'reload' }).catch(() => {}))); } catch (_) { }
        location.reload();
    },

    setMore(open) {
        this.moreOpen = open;
        this.ui.querySelector('#tMore').classList.toggle('open', open);
    },

    // where do the top buttons go? Beside the game if there's room, otherwise in a row above it.
    layout() {
        const W = window.innerWidth, H = window.innerHeight;
        const gameW = Math.min(W, H * VIEW_W / VIEW_H);
        const safe = parseFloat(getComputedStyle(this.ui.querySelector('#tSafe')).paddingLeft) || 0;
        const room = (W - gameW) / 2 - Math.max(6, safe) - 4;
        const side = room >= 54 && H >= 300;
        const key = (side ? 's' : 't') + Math.round(room);
        if (key === this.layoutKey) return;
        this.layoutKey = key;
        document.body.classList.toggle('sidebar', side);
        document.body.classList.toggle('strip', !side);
        if (side) document.body.style.setProperty('--sideW', Math.min(92, Math.floor(room)) + 'px');
    },

    // line the name box up with the Name row drawn on the game screen
    placeNameBox() {
        const cv = document.getElementById('game');
        if (!cv) return;
        const r = cv.getBoundingClientRect(), k = r.width / VIEW_W;
        const st = this.input.style;
        st.left = (r.left + (600 + 130) * k) + 'px';     // (the name field: x 600..860, y 104 on the 960x640 screen)
        st.top = (r.top + 104 * k) + 'px';
        // exactly as big as the Name row, so it never covers the Skin colors underneath
        st.width = Math.round(270 * k) + 'px'; st.height = Math.round(36 * k) + 'px';
        st.fontSize = Math.max(12, Math.round(20 * k)) + 'px'; st.borderWidth = '2px'; st.borderRadius = Math.round(8 * k) + 'px';
    },

    // is this finger on a button (or the more panel)?
    onUI(e) { return !!(e.target && e.target.closest && e.target.closest('#touchUI button, #tType, #tMore.open, #tSure.on, #tTip.on')); },

    down(e) {
        if (e.pointerType === 'mouse' || this.onUI(e)) return;
        e.preventDefault();
        Sound.init();
        const picking = typeof game !== 'undefined' && game.state === 'picker';
        if (picking) { this.taps[e.pointerId] = { x0: e.clientX, y0: e.clientY, t0: performance.now(), moved: false }; return; }
        if (!this.stick) {          // the joystick pops up wherever your thumb goes down (anywhere but a button)
            this.stick = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t0: performance.now(), moved: false, sector: null };
            const base = this.ui.querySelector('#tStickBase');
            base.style.left = e.clientX + 'px'; base.style.top = e.clientY + 'px';
            base.classList.add('on');
            this.ui.querySelector('#tStickHint').classList.add('off');
            this.drawKnob();
        } else {
            this.taps[e.pointerId] = { x0: e.clientX, y0: e.clientY, t0: performance.now(), moved: false };
        }
    },

    move(e) {
        if (Aim.on && Aim.id === e.pointerId) { e.preventDefault(); Aim.at(e.clientX, e.clientY); return; }
        const s = this.stick;
        if (s && e.pointerId === s.id) {
            e.preventDefault();
            s.x = e.clientX; s.y = e.clientY;
            if (s.aimed) return;
            if (Math.hypot(s.x - s.x0, s.y - s.y0) > 12) s.moved = true;
            this.aim();
            return;
        }
        const t = this.taps[e.pointerId];
        if (t && Math.hypot(e.clientX - t.x0, e.clientY - t.y0) > 14) t.moved = true;
    },

    up(e) {
        const s = this.stick;
        if (Aim.id === e.pointerId) Aim.stop();
        if (s && e.pointerId === s.id) {
            // a quick tap (no drag) = OK... or a swing in front of you
            if (!s.moved && !s.aimed && performance.now() - s.t0 < 300) this.quickTap();
            this.stick = null;
            this.setDirs([]);
            this.ui.querySelector('#tStickBase').classList.remove('on');
            if (s.moved) this.stickUses = (this.stickUses || 0) + 1;
            if ((this.stickUses || 0) < 15) this.ui.querySelector('#tStickHint').classList.remove('off');
            return;
        }
        const t = this.taps[e.pointerId];
        if (t) {
            if (!t.moved && !t.aimed && performance.now() - t.t0 < 350) {
                if (typeof game !== 'undefined' && game.state === 'picker') { const v = this.toView(e.clientX, e.clientY); Picker.tap(v.x, v.y); }
                else this.quickTap();
            }
            delete this.taps[e.pointerId];
        }
    },

    // a quick tap: talking / menus / anything else = OK.  Just walking around = swing in front of you.
    quickTap() {
        if (Aim.canAttack() && !game.prompt) { Input.pressed[' '] = true; Sound.init(); return; }
        this.tapKey('enter');
    },
    // phone/mouse spot -> game-screen pixels (960 x 640)
    toView(cx, cy) {
        const r = document.getElementById('game').getBoundingClientRect();
        return { x: (cx - r.left) * VIEW_W / r.width, y: (cy - r.top) * VIEW_H / r.height };
    },
    // a finger held STILL turns into aiming (checked a few times a second)
    checkHolds() {
        if (Aim.on || !Aim.canAttack()) return;
        const now = performance.now(), s = this.stick;
        if (s && !s.moved && !s.aimed && now - s.t0 > 350) {
            s.aimed = true;
            this.ui.querySelector('#tStickBase').classList.remove('on');
            Aim.start(s.id, s.x, s.y);
            return;
        }
        for (const id in this.taps) {
            const t = this.taps[id];
            if (!t.moved && !t.aimed && now - t.t0 > 250) { t.aimed = true; Aim.start(+id, t.x0, t.y0); return; }
        }
    },

    // turn the joystick into direction keys (8 ways)
    aim() {
        const s = this.stick, R = 52;
        // dragged way past the edge? The joystick FOLLOWS your thumb (no need to come back).
        let dx = s.x - s.x0, dy = s.y - s.y0, len = Math.hypot(dx, dy);
        if (len > R * 1.25) {
            const k = (len - R * 1.25) / len; s.x0 += dx * k; s.y0 += dy * k;
            const base = this.ui.querySelector('#tStickBase'); base.style.left = s.x0 + 'px'; base.style.top = s.y0 + 'px';
            dx = s.x - s.x0; dy = s.y - s.y0; len = Math.hypot(dx, dy);
        }
        // dead zone (with a little give: start at 16px, stop under 10px)
        if (len < (s.sector == null ? 16 : 10)) { s.sector = null; this.setDirs([]); this.drawKnob(); return; }
        // 8 directions. Stay in the one you're in until you've clearly moved to the next (no flicker).
        const a = Math.atan2(dy, dx), step = Math.PI / 4;
        let sec = ((Math.round(a / step) % 8) + 8) % 8;
        if (s.sector != null && sec !== s.sector) {
            const center = s.sector * step, off = Math.abs(Math.atan2(Math.sin(a - center), Math.cos(a - center)));
            if (off < step / 2 + 0.17) sec = s.sector;
        }
        s.sector = sec;
        const DIRS = [['d', 'arrowright'], ['d', 'arrowright', 's', 'arrowdown'], ['s', 'arrowdown'], ['a', 'arrowleft', 's', 'arrowdown'],
            ['a', 'arrowleft'], ['a', 'arrowleft', 'w', 'arrowup'], ['w', 'arrowup'], ['d', 'arrowright', 'w', 'arrowup']];
        this.setDirs(DIRS[sec]);
        this.drawKnob();
    },
    setDirs(dirs) {
        for (const k of this.dirKeys) if (!dirs.includes(k)) this.release(k);
        for (const k of dirs) if (!this.dirKeys.includes(k)) this.press(k);
        this.dirKeys = dirs;
    },
    drawKnob() {
        const s = this.stick, R = 52;
        let dx = s.x - s.x0, dy = s.y - s.y0;
        const len = Math.hypot(dx, dy);
        if (len > R) { dx = dx / len * R; dy = dy / len * R; }
        this.ui.querySelector('#tStickKnob').style.transform = `translate(${dx}px, ${dy}px)`;
    },

    // show the right buttons for what's going on right now
    refresh() {
        if (!this.on || typeof game === 'undefined') return;
        const ui = this.ui, pr = game.progress || {};
        // a button for each friend's special power
        const allies = (game.allies || []).filter((a) => a && a.type && a.type.powerKey);
        const sig = allies.map((a) => a.type.powerKey + a.name).join('|');
        if (sig !== this.partySig) {
            this.partySig = sig;
            ui.querySelector('#tParty').innerHTML = allies.map((a) => `<button data-k="${a.type.powerKey}">${a.name.toUpperCase()}</button>`).join('');
        }
        // the name box sits right on top of the NAME row of the "pick your hero" screen,
        // the whole time you're on that screen (tap it any time to type)
        const picking = game.state === 'picker' && typeof Picker !== 'undefined';
        this.input.classList.toggle('on', picking);
        if (!picking && document.activeElement === this.input) this.input.blur();
        if (picking) {
            if (document.activeElement !== this.input && this.input.value !== Picker.name) this.input.value = Picker.name;
            this.placeNameBox();
        }
        // a few buttons only matter sometimes
        ui.querySelector('[data-k="t"]').style.display = pr.seen && pr.seen.caveFinale ? '' : 'none';
        ui.querySelector('#tLook').style.display = game.state === 'map' || (game.state === 'play' && game.areaId === 'shelter' && !(typeof Dialog !== 'undefined' && Dialog.active)) ? '' : 'none';
        this.layout();
        const onTitle = game.state === 'title';
        ui.querySelector('#tStickHint').classList.toggle('play', game.state === 'play' && !(typeof Dialog !== 'undefined' && Dialog.active));
        ui.querySelector('[data-k="n"]').style.display = pr.name && !onTitle ? '' : 'none';
        ui.querySelector('#tTitle').classList.toggle('on', onTitle && !!game.hasSave);
        if (!onTitle) ui.querySelector('#tSure').classList.remove('on');      // (everybody has Granny's map)
        ui.querySelector('#tFull').classList.toggle('hide', this.isFull());
        ui.querySelector('[data-k="e"]').style.display = allies.length ? '' : 'none';
        const playing = game.state === 'play';
        ui.querySelector('#tOk').classList.toggle('hot', playing && (!!game.prompt || (typeof Dialog !== 'undefined' && Dialog.active)));
        ui.querySelector('#tSpec').classList.toggle('ready', playing && !!game.player && game.player.special >= 100);
        ui.querySelector('#tFire').style.display = !playing || (game.dog && !game.dog.away) ? '' : 'none';
        ui.classList.toggle('talking', typeof Dialog !== 'undefined' && Dialog.active);
    },
};

// ============================================================
//  AIM - hold your finger (or the mouse button) somewhere and your
//  hero swings TOWARD that spot, again and again, as fast as the
//  weapon allows. Let go = back to normal (swinging in front of you).
//  (player.js asks Aim which way to swing.)
// ============================================================
const Aim = {
    on: false, id: null, vx: 0, vy: 0, atkT: 0,
    canAttack() {
        return typeof game !== 'undefined' && game.state === 'play' && !!game.player && !game.cinematic
            && !(typeof Dialog !== 'undefined' && Dialog.active) && !(typeof Choice !== 'undefined' && Choice.active);
    },
    start(id, cx, cy) { this.on = true; this.id = id; this.at(cx, cy); this.atkT = 0; Sound.init(); },
    at(cx, cy) { const v = Touch.toView(cx, cy); this.vx = v.x; this.vy = v.y; },
    stop() { this.on = false; this.id = null; },
    // where the hero should swing (world angle), or null to swing in front like always
    angleFor(p) {
        if (!this.on || typeof game === 'undefined' || !game.cam) return null;
        return Math.atan2(this.vy + game.cam.y - (p.y - 6), this.vx + game.cam.x - p.x);
    },
    tick() {
        if (!this.on) return;
        if (!this.canAttack()) { this.stop(); return; }
        const w = game.player.weapon, gap = Math.max(200, ((w && w.cooldown) || 0.3) * 1000 + 30);
        if (performance.now() - this.atkT >= gap) { this.atkT = performance.now(); Input.pressed[' '] = true; }
    },
    // a little target where your finger is
    draw(ctx, t) {
        if (!this.on) return;
        const x = this.vx, y = this.vy, r = 16 + Math.sin(t * 10) * 2;
        ctx.save();
        ctx.strokeStyle = 'rgba(255,224,102,0.9)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x - r - 6, y); ctx.lineTo(x - r + 6, y); ctx.moveTo(x + r - 6, y); ctx.lineTo(x + r + 6, y);
        ctx.moveTo(x, y - r - 6); ctx.lineTo(x, y - r + 6); ctx.moveTo(x, y + r - 6); ctx.lineTo(x, y + r + 6); ctx.stroke();
        ctx.restore();
    },
};

// ---------- THE MOUSE (computer players) ----------
//  CLICK = swing in front of you.  HOLD the button = swing toward the mouse.
//  On the "WHO ARE YOU?" screen: click whatever you want to change.
const Mouse = {
    down: null,
    init() {
        window.addEventListener('pointerdown', (e) => {
            if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.id !== 'game') return;
            Sound.init();
            if (typeof game === 'undefined') return;
            if (game.state === 'picker') { const v = Touch.toView(e.clientX, e.clientY); Picker.tap(v.x, v.y); return; }
            if (!Aim.canAttack()) return;
            e.preventDefault();
            const d = this.down = { id: e.pointerId, x: e.clientX, y: e.clientY, t0: performance.now() };
            setTimeout(() => { if (this.down === d && Aim.canAttack()) Aim.start(d.id, d.x, d.y); }, 220);
        });
        window.addEventListener('pointermove', (e) => {
            if (e.pointerType !== 'mouse' || !this.down) return;
            this.down.x = e.clientX; this.down.y = e.clientY;
            if (Aim.on && Aim.id === e.pointerId) Aim.at(e.clientX, e.clientY);
        });
        const up = (e) => {
            if (e.pointerType !== 'mouse' || !this.down) return;
            const quick = !Aim.on;
            this.down = null;
            if (Aim.on) Aim.stop();
            else if (quick && Aim.canAttack()) Input.pressed[' '] = true;     // just a click: swing in front
        };
        window.addEventListener('pointerup', up);
        window.addEventListener('pointercancel', up);
    },
};
Mouse.init();
Touch.init();
