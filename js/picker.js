// ============================================================
//  PICKER.JS - the character picker. Make your hero YOURS!
//
//  UP / DOWN picks a row, LEFT / RIGHT changes it.
//  Type your name on the Name row. R = random look.
//  Want more colors? Add them to the lists below!
// ============================================================

const PICKER_COLORS = ['#2f80ed', '#c0392b', '#27ae60', '#ffd23f', '#8e44ad', '#ff6fd8', '#ff9f1c',
                       '#1b1b1b', '#f5f5f5', '#00bcd4', '#795548', '#7f8c8d'];

const PICKER_ROWS = [
    { key: 'name',      label: 'Name' },
    { key: 'skin',      label: 'Skin',        options: ['#ffdbb5', '#f2c18d', '#d9a066', '#b5774a', '#8d5524', '#5c3a1e', '#7fd67a', '#9be7ff'] },
    { key: 'hairStyle', label: 'Hair style',  options: ['spiky', 'short', 'long', 'curly', 'mohawk', 'ponytail', 'bald'] },
    { key: 'hair',      label: 'Hair color',  options: ['#6b3e1f', '#1b1b1b', '#e8c15a', '#c0392b', '#f5f5f5', '#ff9f1c', '#8e44ad', '#2f80ed', '#27ae60', '#ff6fd8'] },
    { key: 'outfit',    label: 'Outfit',      options: ['tee', 'tee2', 'hoodie', 'jacket', 'armor', 'cape'] },
    { key: 'shirt',     label: 'Outfit color', options: PICKER_COLORS },
    { key: 'accent',    label: 'Extra color', options: PICKER_COLORS },
    { key: 'pants',     label: 'Pants',       options: ['#2d3a4a', '#1b1b1b', '#5b4636', '#3c5a3c', '#7a1f1f', '#2f80ed', '#888888', '#f5f5f5'] },
    { key: 'hat',       label: 'Hat',         options: ['none', 'beanie', 'headband', 'crown'] },
    { key: 'done',      label: 'LET\'S GO!' },
];
const PICKER_NAMES = {
    spiky: 'Spiky', short: 'Short', long: 'Long', curly: 'Curly', mohawk: 'Mohawk', ponytail: 'Ponytail', bald: 'Bald',
    tee: 'T-shirt', tee2: '2-Color Tee', hoodie: 'Hoodie', jacket: 'Jacket', armor: 'Armor', cape: 'Hero Cape',
    none: 'No hat', beanie: 'Beanie', headband: 'Headband', crown: 'Crown',
};

const Picker = {
    open(look, name, onDone) {
        this.look = { ...DEFAULT_LOOK, ...look };
        this.name = name || '';
        this.row = name ? 1 : 0;
        this.onDone = onDone;
        this.t = 0;
        this.hero = new Player(0, 0, this.look);
        this.dog = new Dog(0, 0);
    },

    change(dir) {
        const row = PICKER_ROWS[this.row];
        if (!row.options) return;
        const i = row.options.indexOf(this.look[row.key]);
        this.look[row.key] = row.options[(i + dir + row.options.length) % row.options.length];
        Sound.play('select');
    },

    randomize() {
        for (const row of PICKER_ROWS) if (row.options) this.look[row.key] = pick(row.options);
        Sound.play('ready');
    },

    update(dt) {
        this.t += dt;
        const onName = PICKER_ROWS[this.row].key === 'name';
        const n = PICKER_ROWS.length;
        if (Input.hit('arrowup') || (!onName && Input.hit('w'))) { this.row = (this.row - 1 + n) % n; Sound.play('select'); }
        if (Input.hit('arrowdown') || (!onName && Input.hit('s'))) { this.row = (this.row + 1) % n; Sound.play('select'); }
        if (Input.hit('arrowleft') || (!onName && Input.hit('a'))) this.change(-1);
        if (Input.hit('arrowright') || (!onName && Input.hit('d'))) this.change(1);
        if (onName) {
            for (const ch of Input.typed) {
                if (/^[a-zA-Z0-9 ]$/.test(ch) && this.name.length < 12 && !(ch === ' ' && !this.name)) this.name += ch;
            }
            if (Input.hit('backspace')) this.name = this.name.slice(0, -1);
        } else if (Input.hit('r')) this.randomize();
        if (Input.hit('enter')) {
            if (onName && !this.name.trim()) { Sound.play('nope'); return; }   // you need a name!
            if (!this.name.trim()) { this.row = 0; Sound.play('nope'); return; }
            if (onName) { this.row = 1; Sound.play('select'); return; }       // ENTER after typing goes to the next row
            Sound.play('gate');
            this.onDone({ ...this.look }, this.name.trim());
        }
    },

    draw(ctx) {
        const t = this.t;
        const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
        g.addColorStop(0, '#2a1420'); g.addColorStop(1, '#0d0a10');
        ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        outlinedText(ctx, 'WHO ARE YOU?', VIEW_W / 2, 46, 40, '#ffe066');

        // ---- the big preview: your hero spins around so you can see every side ----
        const turn = [Math.PI / 2, 0, -Math.PI / 2, Math.PI][Math.floor(t / 1.6) % 4];
        rrect(ctx, 40, 90, 360, 440, 20, 'rgba(0,0,0,0.35)');
        ellipse(ctx, 220, 420, 120, 26, 'rgba(255,140,40,0.12)');
        const h = this.hero;
        h.look = this.look; h.facing = turn; h.moving = true; h.walkT = t;
        ctx.save(); ctx.translate(200, 360); ctx.scale(5, 5); h.draw(ctx, t); ctx.restore();
        const dg = this.dog;
        dg.facing = Math.PI; dg.moving = false;
        ctx.save(); ctx.translate(335, 400); ctx.scale(2.6, 2.6); dg.draw(ctx, t); ctx.restore();
        outlinedText(ctx, this.name || '???', 220, 480, 28, '#ffffff');

        // ---- the rows of choices ----
        const x0 = 440, y0 = 104, rowH = 42;
        PICKER_ROWS.forEach((row, i) => {
            const y = y0 + i * rowH;
            const sel = i === this.row;
            if (sel) rrect(ctx, x0 - 10, y - 18, 500, 36, 10, 'rgba(255,159,28,0.25)');
            if (row.key === 'done') {
                rrect(ctx, x0 + 120, y - 16, 220, 32, 10, sel ? '#ff9f1c' : '#5a3a2a');
                outlinedText(ctx, row.label, x0 + 230, y + 1, 20, '#ffffff');
                return;
            }
            outlinedText(ctx, row.label, x0, y + 1, 18, sel ? '#ffe066' : '#d8d0e8', 'left');
            const vx = x0 + 160;
            if (row.key === 'name') {
                const cursor = sel && Math.floor(t * 3) % 2 ? '|' : '';
                rrect(ctx, vx, y - 14, 260, 28, 6, 'rgba(255,255,255,0.12)');
                outlinedText(ctx, (this.name || (sel ? '' : 'type your name')) + cursor, vx + 10, y + 1, 18, this.name ? '#ffffff' : '#8a8098', 'left');
                return;
            }
            const val = this.look[row.key];
            if (val && val[0] === '#') {
                // color swatches
                row.options.forEach((c, j) => {
                    const sx = vx + j * 26, on = c === val;
                    if (on) rrect(ctx, sx - 3, y - 13, 26, 26, 6, '#ffffff');
                    rrect(ctx, sx, y - 10, 20, 20, 5, c);
                });
            } else {
                outlinedText(ctx, '◀', vx + 8, y + 1, 16, sel ? '#ffe066' : '#8a8098');
                outlinedText(ctx, PICKER_NAMES[val] || val, vx + 110, y + 1, 18, '#ffffff');
                outlinedText(ctx, '▶', vx + 212, y + 1, 16, sel ? '#ffe066' : '#8a8098');
            }
        });

        const onName = PICKER_ROWS[this.row].key === 'name';
        const help = onName ? 'Type your name, then press ENTER'
                            : 'UP/DOWN = pick a row     LEFT/RIGHT = change it     R = random     ENTER = done!';
        outlinedText(ctx, help, VIEW_W / 2, VIEW_H - 40, 16, '#d8d0e8');
    },
};
