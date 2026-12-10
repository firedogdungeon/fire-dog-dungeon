// ============================================================
//  TOUCH.JS - play on a PHONE or TABLET!
//
//  The game only ever asks "is this KEY pressed?" (see Input in
//  engine.js). So the touch controls just PRESS KEYS for you:
//
//   LEFT side:  put your thumb down ANYWHERE and drag. A joystick
//               pops up right under your thumb (= WASD + arrows).
//   RIGHT side: ATTACK (space), OK/TALK (enter), FIRE (f),
//               SPECIAL (q), plus a button for each friend's power.
//   TOP:        pause, swap weapon, soup, friends, map, travel,
//               and "..." for every other key in the game.
//   A quick TAP anywhere else = ENTER (next line of talking).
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
            <div id="tStickHint"><span>JOYSTICK HERE!</span></div>
            <div id="tTop">
                <button id="tFull" title="Full screen">&#x26F6; FULL</button>
                <button data-k="escape" title="Pause">II</button>
                <button data-k="tab" title="Swap weapon">WEAPON</button>
                <button data-k="h" title="Soup">SOUP</button>
                <button data-k="e" title="Friends">FRIENDS</button>
                <button data-k="n" title="Map">MAP</button>
                <button data-k="t" title="Fast travel">TRAVEL</button>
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
            <div id="tRotate">Turn your phone sideways!</div>
            <div id="tTip"></div>`;
        document.body.appendChild(ui);

        // the "..." panel: every other key the game ever uses
        const more = ui.querySelector('#tMore');
        const keys = [['x', 'X (leave)'], ['n', 'N'], ['m', 'M (music)'], ['c', 'C (outfit)'], ['r', 'R'], ['j', 'J'], ['k', 'K'], ['l', 'L'],
            ['g', 'G'], ['v', 'V'], ['b', 'B'], ['y', 'Y'], ['p', 'P'], ['1', '1'], ['2', '2'], ['3', '3'], ['4', '4'], ['5', '5'], ['6', '6'],
            ['backspace', 'DEL'], ['enter', 'ENTER'], [' ', 'SPACE']];
        more.innerHTML = keys.map(([k, l]) => `<button data-k="${k === ' ' ? ' ' : k}">${l}</button>`).join('') + '<button id="tMoreClose">CLOSE</button>';

        // every button with data-k presses that key while your finger is on it
        ui.addEventListener('pointerdown', (e) => {
            const b = e.target.closest('button');
            if (!b) return;
            e.preventDefault(); e.stopPropagation();
            if (b.id === 'tMoreBtn') { this.setMore(!this.moreOpen); return; }
            if (b.id === 'tMoreClose') { this.setMore(false); return; }
            if (b.id === 'tFull') return;           // (full screen happens when the finger LIFTS: phones only allow it then)
            if (b.id === 'tTipClose') { this.ui.querySelector('#tTip').classList.remove('on'); return; }
            const k = b.dataset.k;
            if (k == null) return;
            this.press(k);
            this.held[k] = e.pointerId;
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

        setInterval(() => this.refresh(), 200);
        this.refresh();
    },

    // ---------- SAY THE PHONE BUTTONS, NOT THE KEYBOARD KEYS ----------
    // The game's help text says things like "ENTER = talk" or "Press N".
    // On a phone every piece of text gets swapped as it's drawn:
    // ENTER -> OK, SPACE -> ATTACK, N -> MAP, arrow keys -> JOYSTICK...
    // (Story words like "WHO DARES ENTER MY CAVE?" are left alone: only KEY talk changes.)
    BTN: { ENTER: 'OK', SPACE: 'ATTACK', TAB: 'WEAPON', ESC: 'II', N: 'MAP', F: 'FIRE', Q: 'SPECIAL', H: 'SOUP', T: 'TRAVEL', P: 'II' },
    WHOLE: {
        'Type your name, then press ENTER': 'Tap the orange box, type your name, then tap Done',
        'UP/DOWN = pick a row     LEFT/RIGHT = change it     R = random     ENTER = done!': 'JOYSTICK UP/DOWN = pick a row     LEFT/RIGHT = change it     OK = done!',
        'WASD / Arrows = move    SPACE = attack    F = dog fire    Q = special    P = pause    M = sound': 'JOYSTICK = move    ATTACK    FIRE = dog fire    SPECIAL    II = pause',
        'No sound? Press any key to wake it up!': 'No sound? Tap the screen to wake it up!',
        'WASD or ARROWS - move': 'JOYSTICK (left side) - move',
        'ENTER = keep playing        N = new game': 'OK = keep playing        \u00b7\u00b7\u00b7 N = new game',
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

    setMore(open) {
        this.moreOpen = open;
        this.ui.querySelector('#tMore').classList.toggle('open', open);
    },

    // line the name box up with the Name row drawn on the game screen
    placeNameBox() {
        const cv = document.getElementById('game');
        if (!cv) return;
        const r = cv.getBoundingClientRect(), k = r.width / VIEW_W;
        const st = this.input.style;
        st.left = (r.left + (600 + 130) * k) + 'px';     // (the name field: x 600..860, y 104 on the 960x640 screen)
        st.top = (r.top + 104 * k) + 'px';
    },

    // is this finger on a button (or the more panel)?
    onUI(e) { return !!(e.target && e.target.closest && e.target.closest('#touchUI button, #tType, #tMore.open')); },

    down(e) {
        if (e.pointerType === 'mouse' || this.onUI(e)) return;
        e.preventDefault();
        Sound.init();
        const leftSide = e.clientX < window.innerWidth * 0.5;
        if (leftSide && !this.stick) {
            this.stick = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t0: performance.now(), moved: false };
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
        const s = this.stick;
        if (s && e.pointerId === s.id) {
            e.preventDefault();
            s.x = e.clientX; s.y = e.clientY;
            if (Math.hypot(s.x - s.x0, s.y - s.y0) > 12) s.moved = true;
            this.drawKnob();
            this.aim();
            return;
        }
        const t = this.taps[e.pointerId];
        if (t && Math.hypot(e.clientX - t.x0, e.clientY - t.y0) > 14) t.moved = true;
    },

    up(e) {
        const s = this.stick;
        if (s && e.pointerId === s.id) {
            // a quick tap on the left side (no drag) also counts as OK
            if (!s.moved && performance.now() - s.t0 < 300) this.tapKey('enter');
            this.stick = null;
            this.setDirs([]);
            this.ui.querySelector('#tStickBase').classList.remove('on');
            this.ui.querySelector('#tStickHint').classList.remove('off');
            return;
        }
        const t = this.taps[e.pointerId];
        if (t) {
            if (!t.moved && performance.now() - t.t0 < 350) this.tapKey('enter');
            delete this.taps[e.pointerId];
        }
    },

    // turn the joystick into direction keys (8 ways)
    aim() {
        const s = this.stick, dx = s.x - s.x0, dy = s.y - s.y0, len = Math.hypot(dx, dy);
        const dirs = [];
        if (len > 14) {
            const nx = dx / len, ny = dy / len;
            if (nx < -0.38) dirs.push('a', 'arrowleft');
            if (nx > 0.38) dirs.push('d', 'arrowright');
            if (ny < -0.38) dirs.push('w', 'arrowup');
            if (ny > 0.38) dirs.push('s', 'arrowdown');
        }
        this.setDirs(dirs);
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
        ui.querySelector('[data-k="n"]').style.display = pr.name ? '' : 'none';      // (everybody has Granny's map)
        ui.querySelector('#tFull').classList.toggle('hide', this.isFull());
        ui.querySelector('[data-k="e"]').style.display = allies.length ? '' : 'none';
    },
};
Touch.init();
