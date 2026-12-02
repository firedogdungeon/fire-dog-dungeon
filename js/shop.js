// ============================================================
//  SHOP.JS - Flint's shop in Cinder City. Spend your coins!
//
//  Weapon prices are in weapons.js. The other stuff is below.
//  UP / DOWN to pick, ENTER to buy, ESC to leave.
// ============================================================

const SHOP_ITEMS = [
    { kind: 'weapon', id: 'spear' },
    { kind: 'weapon', id: 'boomerang' },
    { kind: 'weapon', id: 'hammer' },
    { kind: 'weapon', id: 'flamesword' },
    { kind: 'upgrade', name: 'Weapon Upgrade', prices: [20, 35, 55], desc: 'Makes the weapon you\'re HOLDING stronger! (+1 damage, up to 3 times per weapon)' },
    { kind: 'kibble', name: 'Spicy Kibble', prices: [25, 40, 60], desc: 'Dog food! {dog} LOVES it. BIG BLAZE recharges faster. (Up to 3 bags.)' },
    { kind: 'heal',  name: 'Roasted Marshmallow', price: 10, desc: 'Fills up ALL your hearts. Toasty!' },
    { kind: 'heart', name: 'Heart Container',     prices: [2000, 3000, 4000, 5000], desc: '+1 heart, forever! VERY rare, VERY pricey. (Up to 4 extra. Each one costs more.)' },
    { kind: 'leave', name: 'Leave the shop', desc: 'Back out into the fire. Good luck!' },
];
const MAX_BONUS_HEARTS = 4;
const MAX_UPGRADE = 3;   // max weapon upgrades AND max bags of kibble

const FLINT_SAYS = {
    hello: ['Welcome, welcome! Don\'t mind the smoke.', 'Flint\'s Shop: still open, even during the end of the world!',
            'Back again? I like you. You have COINS.'],
    bought: ['Pleasure doing business!', 'Ooh, good choice. Try it on a Shade!', 'Sold! No refunds. Okay, maybe refunds.'],
    broke: ['Hmm, not enough coins. Go bonk some robbers!', 'You\'re a little short, kid. Robbers carry LOTS of coins...'],
    owned: ['You already have that one! Equipped it for you.'],
    full: ['Your hearts are already full! Save your coins.', 'You can\'t carry any more hearts! Wow.'],
};

const Shop = {
    sel: 0,
    say: '',
    t: 0,

    open() {
        this.sel = 0;
        this.t = 0;
        this.say = pick(FLINT_SAYS.hello);
        Sound.play('gate');
    },

    itemInfo(item, game) {
        const p = game.progress;
        if (item.kind === 'weapon') {
            const w = WEAPONS[item.id];
            const owned = p.weapons.includes(item.id);
            return { name: w.name, price: w.price, desc: w.desc, tag: owned ? (p.weapon === item.id ? 'HOLDING' : 'OWNED') : null };
        }
        if (item.kind === 'heart') return { ...item, price: item.prices[p.bonusHearts], tag: p.bonusHearts >= MAX_BONUS_HEARTS ? 'MAXED' : null };
        if (item.kind === 'upgrade') {
            const lv = p.upgrades[p.weapon] || 0, w = WEAPONS[p.weapon];
            return { ...item, name: `Upgrade: ${w.name} +${Math.min(lv + 1, MAX_UPGRADE)}`, price: item.prices[lv], level: lv, tag: lv >= MAX_UPGRADE ? 'MAXED' : null };
        }
        if (item.kind === 'kibble') {
            const lv = p.kibble;
            return { ...item, desc: item.desc.replace('{dog}', SETTINGS.dogName), price: item.prices[lv], level: lv, tag: lv >= MAX_UPGRADE ? 'MAXED' : null };
        }
        return { ...item };
    },

    buy(item, game) {
        const p = game.progress, pl = game.player;
        const info = this.itemInfo(item, game);
        if (item.kind === 'leave') { game.leaveShop(); return; }
        if (item.kind === 'weapon' && p.weapons.includes(item.id)) {
            game.equipWeapon(item.id);
            this.say = pick(FLINT_SAYS.owned); Sound.play('select');
            return;
        }
        if (item.kind === 'heal' && pl.hp >= pl.maxHp) { this.say = pick(FLINT_SAYS.full); Sound.play('nope'); return; }
        if (item.kind === 'heart' && p.bonusHearts >= MAX_BONUS_HEARTS) { this.say = pick(FLINT_SAYS.full); Sound.play('nope'); return; }
        if ((item.kind === 'upgrade' || item.kind === 'kibble') && info.level >= MAX_UPGRADE) {
            this.say = item.kind === 'kibble' ? `${SETTINGS.dogName} is FULL. Any more and he'll explode. (Not really.)` : 'That weapon is as strong as it gets! Try upgrading a different one.';
            Sound.play('nope'); return;
        }
        if (p.coins < info.price) {
            this.say = pick(FLINT_SAYS.broke) + ` (You need ${info.price - p.coins} more.)`;
            Sound.play('nope');
            return;
        }
        p.coins -= info.price;
        if (item.kind === 'weapon') { p.weapons.push(item.id); game.equipWeapon(item.id); }
        if (item.kind === 'heal') pl.hp = pl.maxHp;
        if (item.kind === 'heart') { p.bonusHearts++; pl.maxHp++; pl.hp = pl.maxHp; }
        if (item.kind === 'upgrade') { p.upgrades[p.weapon] = info.level + 1; pl.upgrade = info.level + 1; }
        if (item.kind === 'kibble') {
            p.kibble++;
            game.dog.blazeMax = SETTINGS.dogBigBlazeCooldown * (1 - 0.2 * p.kibble);
            this.say = `${SETTINGS.dogName} gobbles it up! *CHOMP* *BURP* ...a little fire comes out.`;
            Sound.play('buy'); game.save(); return;
        }
        this.say = pick(FLINT_SAYS.bought);
        Sound.play('buy');
        game.save();
    },

    update(dt, game) {
        this.t += dt;
        const n = SHOP_ITEMS.length;
        if (Input.hit('arrowup', 'w')) { this.sel = (this.sel - 1 + n) % n; Sound.play('select'); }
        if (Input.hit('arrowdown', 's')) { this.sel = (this.sel + 1) % n; Sound.play('select'); }
        if (Input.hit('enter', ' ')) this.buy(SHOP_ITEMS[this.sel], game);
        if (Input.hit('escape', 'x')) game.leaveShop();
    },

    draw(ctx, game) {
        const t = this.t;
        // wooden walls + shelves
        ctx.fillStyle = '#4a3426'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        for (let y = 0; y < VIEW_H; y += 32) { ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(0, y, VIEW_W, 2); }
        for (const sy of [150, 215]) {
            ctx.fillStyle = '#2b1d12'; ctx.fillRect(30, sy, 340, 10);
            for (let i = 0; i < 6; i++) rrect(ctx, 44 + i * 54, sy - 30, 30, 30, 4, ['#c0392b', '#2f80ed', '#27ae60', '#ffd23f', '#8e44ad', '#ff9f1c'][(i + sy) % 6]);
        }
        // Flint, behind the counter
        const fl = SPEAKERS.flint.look;
        ctx.save(); ctx.translate(200, 330); ctx.scale(4, 4);
        drawPerson(ctx, 0, Math.sin(t * 2) * 0.6, fl, { facing: Math.PI / 2, noShadow: true });
        ctx.restore();
        rrect(ctx, 20, 360, 380, 160, 8, '#7a4b2a');
        ctx.fillStyle = '#5a3a22'; ctx.fillRect(20, 360, 380, 14);
        outlinedText(ctx, 'FLINT\'S SHOP', 210, 440, 30, '#ffe066');
        outlinedText(ctx, 'open through the end of the world', 210, 472, 14, '#ffd0a8');

        // what Flint is saying
        const lines = wrapText(ctx, this.say, 330, 16);
        const bt = 16, bh = 22 + lines.length * 22;
        rrect(ctx, 30, bt, 360, bh, 12, '#ffffff');
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.moveTo(185, bt + bh - 2); ctx.lineTo(200, bt + bh + 22); ctx.lineTo(215, bt + bh - 2); ctx.fill();
        lines.forEach((ln, i) => {
            ctx.font = 'bold 16px "Trebuchet MS", Verdana, sans-serif';
            ctx.fillStyle = '#2b1d12'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
            ctx.fillText(ln, 46, bt + 22 + i * 22);
        });

        // the list of stuff to buy
        const x0 = 430, y0 = 62, rowH = 52;
        rrect(ctx, x0 - 14, 20, VIEW_W - x0 - 6, 560, 14, 'rgba(0,0,0,0.4)');
        SHOP_ITEMS.forEach((item, i) => {
            const info = this.itemInfo(item, game);
            const y = y0 + i * rowH;
            const sel = i === this.sel;
            rrect(ctx, x0, y - 22, VIEW_W - x0 - 34, 46, 10, sel ? 'rgba(255,159,28,0.45)' : 'rgba(255,255,255,0.07)');
            // icon
            ctx.save(); ctx.translate(x0 + 34, y);
            if (item.kind === 'weapon') { ctx.rotate(-0.6); ctx.translate(-24, 0); drawWeapon(ctx, item.id, 30); }
            else if (item.kind === 'heal') { ctx.fillStyle = '#8a5a32'; ctx.fillRect(-16, -1, 26, 2); rrect(ctx, 8, -7, 14, 14, 5, '#f2e0c0'); ellipse(ctx, 18, -2, 4, 3, '#c98a3c'); }
            else if (item.kind === 'heart') drawHeart(ctx, 0, 0, 13, '#ff4d6d');
            else if (item.kind === 'upgrade') { ctx.rotate(-0.6); ctx.translate(-20, 0); drawWeapon(ctx, game.progress.weapon, 24); ctx.setTransform(1, 0, 0, 1, 0, 0); outlinedText(ctx, '+', x0 + 50, y - 10, 22, '#7fffd4'); }
            else if (item.kind === 'kibble') { rrect(ctx, -12, -14, 24, 28, 4, '#c0392b'); outlinedText(ctx, 'HOT', 0, 0, 9, '#ffe066'); }
            else outlinedText(ctx, '←', 0, 0, 26, '#ffffff');
            ctx.restore();
            outlinedText(ctx, info.name, x0 + 74, y, 20, '#ffffff', 'left');
            if (info.tag) outlinedText(ctx, info.tag, VIEW_W - 60, y, 15, info.tag === 'HOLDING' ? '#7fffd4' : '#9be7ff', 'right');
            else if (info.price !== undefined) {
                const can = game.progress.coins >= info.price;
                circle(ctx, VIEW_W - 116, y, 8, '#ffd23f');
                outlinedText(ctx, String(info.price), VIEW_W - 100, y + 1, 20, can ? '#ffe066' : '#ff8fa3', 'left');
            }
        });
        const info = this.itemInfo(SHOP_ITEMS[this.sel], game);
        const dl = wrapText(ctx, info.desc || '', VIEW_W - x0 - 60, 15);
        dl.forEach((ln, i) => outlinedText(ctx, ln, x0 + 10, 540 + i * 20, 15, '#ffd0a8', 'left'));

        // your coins and hearts
        circle(ctx, 40, 560, 12, '#ffd23f'); circle(ctx, 40, 560, 7, '#f0b400');
        outlinedText(ctx, `x ${game.progress.coins}`, 58, 561, 24, '#ffe066', 'left');
        const pl = game.player;
        for (let i = 0; i < pl.maxHp; i++) drawHeart(ctx, 30 + i * 26, 600, 10, i < pl.hp ? '#ff4d6d' : '#3a2a35');
        outlinedText(ctx, 'UP/DOWN = pick     ENTER = buy     ESC = leave', 660, 620, 14, '#d8d0e8');
    },
};
