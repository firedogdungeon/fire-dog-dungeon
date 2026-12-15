// ============================================================
//  WEAPONS.JS - everything you can fight with
//
//  Buy new weapons at the SHOP in Cinder City!
//  Press TAB (or 1, 2, 3...) to switch weapons.
//
//  Cheat code ideas: make a price 0, or give the hammer
//  damage: 50. (The hero never uses guns - that's a rule!)
//
//   style 'swing' = swings in an arc (like a sword)
//   style 'poke'  = jabs straight out, reaches far (spear)
//   style 'throw' = flies out and comes back (boomerang)
//   (the SEA TRIDENT is in reef.js: you win it from the Kraken!)
// ============================================================

const WEAPONS = {
    sword: {
        name: 'Sword', price: 0, style: 'swing',
        get reach() { return SETTINGS.swordReach; },
        get damage() { return SETTINGS.swordDamage; },
        arc: 2.2, swingTime: 0.22, cooldown: 0.32, knock: 280,
        desc: 'Your trusty sword. Never leave home without it.',
    },
    spear: {
        name: 'Long Spear', price: 30, style: 'poke',
        reach: 112, damage: 1, arc: 0.7, swingTime: 0.2, cooldown: 0.3, knock: 260,
        desc: 'Pokes bad guys from FAR away.',
    },
    boomerang: {
        name: 'Boomerang', price: 45, style: 'throw',
        range: 300, speed: 560, damage: 1, cooldown: 0.25,
        desc: 'Throw it... and it comes BACK! Hits everything on the way.',
    },
    hammer: {
        name: 'Mega Hammer', price: 60, style: 'swing',
        reach: 78, damage: 3, arc: 2.8, swingTime: 0.34, cooldown: 0.72, knock: 560, shake: 9,
        desc: 'SLOW, but SUPER strong. BONK!',
    },
    flamesword: {
        name: 'Flame Sword', price: 110, style: 'swing',
        reach: 76, damage: 2, arc: 2.4, swingTime: 0.2, cooldown: 0.28, knock: 320, flames: true,
        desc: 'A sword that is ON FIRE. Cool. Well... HOT.',
    },
};
// the order they show up in the shop and when you press TAB
const WEAPON_ORDER = ['sword', 'spear', 'boomerang', 'hammer', 'flamesword'];

// Draws a weapon pointing to the right. (The caller turns it the right way.)
function drawWeapon(ctx, id, len = 44) {
    switch (id) {
        case 'spear': {
            const L = len * 1.6;
            ctx.fillStyle = '#8a5a32'; ctx.fillRect(-6, -2, L, 4);
            ctx.fillStyle = '#dfe6ee';
            ctx.beginPath(); ctx.moveTo(L - 6, -6); ctx.lineTo(L + 12, 0); ctx.lineTo(L - 6, 6); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#c0392b'; ctx.fillRect(L - 10, -3, 4, 6);
            break;
        }
        case 'hammer': {
            const L = len * 0.8;
            ctx.fillStyle = '#7a4b2a'; ctx.fillRect(0, -2.5, L, 5);
            rrect(ctx, L - 4, -13, 16, 26, 3, '#7d8597');
            ctx.fillStyle = '#a3abbb'; ctx.fillRect(L - 4, -13, 16, 4);
            break;
        }
        case 'trident':
            drawTrident(ctx, len);
            break;
        case 'axe':
            drawAxe(ctx, len);
            break;
        case 'timecutter':
            drawTimecutter(ctx, len);
            break;
        case 'boomerang':
            ctx.strokeStyle = '#c98a3c'; ctx.lineWidth = 6; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(4, -10); ctx.lineTo(14, 0); ctx.lineTo(4, 10); ctx.stroke();
            ctx.strokeStyle = '#ffd08a'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(5, -9); ctx.lineTo(13, 0); ctx.stroke();
            break;
        default: {   // sword and flame sword
            const fire = id === 'flamesword';
            ctx.fillStyle = '#7a4b2a'; ctx.fillRect(0, -2, 8, 4);
            ctx.fillStyle = fire ? '#ff5e3a' : '#e0b030'; ctx.fillRect(7, -6, 3, 12);
            if (fire) {
                ctx.globalCompositeOperation = 'lighter';
                ctx.fillStyle = 'rgba(255,140,40,0.45)';
                ctx.beginPath(); ctx.ellipse(10 + len / 2, 0, len / 2 + 4, 8, 0, 0, Math.PI * 2); ctx.fill();
                ctx.globalCompositeOperation = 'source-over';
            }
            ctx.fillStyle = fire ? '#ff8c3a' : '#dfe6ee';
            ctx.beginPath();
            ctx.moveTo(10, -3); ctx.lineTo(10 + len - 6, -3); ctx.lineTo(10 + len, 0);
            ctx.lineTo(10 + len - 6, 3); ctx.lineTo(10, 3);
            ctx.closePath(); ctx.fill();
            ctx.fillStyle = fire ? '#ffe066' : '#ffffff'; ctx.fillRect(10, -3, len - 6, 1.5);
        }
    }
}

// ------------------------------------------------------------
// The boomerang flies out, then flies back to you.
class Boomerang {
    constructor(player, w) {
        this.player = player;
        this.x = player.x; this.y = player.y - 6;
        this.angle = player.facing;
        this.w = w;
        this.out = true;
        this.traveled = 0;
        this.hits = new Set();
        this.spin = 0;
        this.r = 10;
        this.dead = false;
    }
    update(dt, game) {
        this.spin += dt * 22;
        const w = this.w, p = this.player;
        if (this.out) {
            this.x += Math.cos(this.angle) * w.speed * dt;
            this.y += Math.sin(this.angle) * w.speed * dt;
            this.traveled += w.speed * dt;
            const wall = game.level.isSolid(Math.floor(this.x / TILE), Math.floor(this.y / TILE));
            if (this.traveled >= w.range || wall) { this.out = false; this.hits.clear(); if (wall) sparkleBurst(this.x, this.y, '#ffd08a', 5); }
        } else {
            const a = angleTo(this, p);
            this.x += Math.cos(a) * w.speed * 1.15 * dt;
            this.y += Math.sin(a) * w.speed * 1.15 * dt;
            if (dist(this, p) < 22) this.dead = true;   // caught it!
        }
        for (const e of game.enemies) {
            if (!isHostile(e) || this.hits.has(e) || dist(this, e) > e.r + this.r) continue;
            this.hits.add(e);
            e.takeHit(p.power, angleTo(this, e), 220, game);
            Sound.play('hit');
            sparkleBurst(e.x, e.y, '#ffffff', 5);
            p.addSpecial(SETTINGS.specialPerHit * 0.6);
        }
    }
    draw(ctx) {
        ellipse(ctx, this.x, this.y + 18, 8, 3, 'rgba(0,0,0,0.25)');
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.spin);
        ctx.translate(-9, 0);
        drawWeapon(ctx, 'boomerang');
        ctx.restore();
    }
}
