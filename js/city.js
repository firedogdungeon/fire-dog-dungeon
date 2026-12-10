// ============================================================
//  CITY.JS - CINDER CITY, the burning city on the surface
//
//  Just like the dungeon, the city is DRAWN WITH LETTERS!
//
//    #  building           .  road          ,  sidewalk
//    _  burnt grass        t  burnt tree    c  wrecked car
//    f  burning rubble (OUCH - don't touch!)
//    v  broken gas pipe (it goes FWOOSH every few seconds)
//    S  the SHOP door      L  ladder back down to the World Map
//    P  where YOU start    h  heart         $  coin
//
//  People and creatures:
//    o  police officer (good guy)
//    O  police officer who's been TAKEN OVER by a Shade
//    x  Shade (the dark force)    b  robber
//    a  cinder rat                k  scorch crow
//    d  Officer Dana   C  Chief Brickley   n  Hot Dog Hank   m  Mia
// ============================================================

const CITY_1 = [
    '##################################################',
    '#................................................#',
    '#............a........ff..x...h..o......k...v....#',
    '#................................................#',
    '#...,,,,,,,,,,,,...,,,,,,,,,,,,...,,,,,,,,,,,,...#',
    '#...,####,,####,...,##########,...,##########,...#',
    '#...,####,,####,.c.,##########,...,##########,...#',
    '#...,####h,####,...,##########,...,,,,,,,,x,,,...#',
    '#.c.,####,,####,...,##########,...,,,,,,$$$,,,O..#',
    '#...,####x,####,...,##########,.v.,##########,...#',
    '#...,####,,####,.k.,##########,...,##########,...#',
    '#...,,,,,,,,,,,,...,,,,,,,,,,,,...,,,,,,,,,,,,...#',
    '#..a.............................................Q',
    '#......ff...v...........O.......c.......f...b....Q',
    '#................................................#',
    '#...,,,,,,,,,,,,...,,,,,,,,,,,,...,,,,,,,,,,,,...#',
    '#...,##########,...,__________,...,##########,...#',
    '#...,##########,...,_t______t_,...,##########,.x.#',
    '#.v.,##########,...,____C_____,...,##########,...#',
    '#...,##########,.f.,___o__o___,...,##########,...#',
    '#...,##########,...,_t___m__t_,...,##########,.c.#',
    '#...,##########,...,__________,...,##########,...#',
    '#...,,,,,,,,,,,,...,,,,,,,,,,,,...,,,,,,,,,,,,...#',
    '#.............................b..................#',
    '#.......b...c..............f.....v............b..#',
    '#...................b............................#',
    '#...,,,,,,,,,,,,...,,,,,,,,,,,,...,,,,,,,,,,,,...#',
    '#...,##########,...,#####,####,...,####,,####,...#',
    '#.k.,##########,...,#####,####,...,####,,####,...#',
    '#...,##########,...,#####,####,...,##,x,,f,##,...#',
    '#..o,##########,..c,#####,####,..k,##,f,,x,##,.f.#',
    '#...,##########,...,#####,####,...,##,,,,,,##,.f.#',
    '#...,####S#####,...,#####,####,...,##########,...#',
    '#...,,,,,,,,,,,,...,,,,,,,,,,,,...,,,,,,,,,,,,...#',
    '#..P...n....a.................a..................#',
    '#.L..d....a......v......v......a......c.......h..#',
    '#.............a..................................#',
    '##################################################',
];

// a "random" number that's always the same for the same square
function tileHash(tx, ty) { return ((tx * 73856093) ^ (ty * 19349663)) >>> 0; }

const BUILDING_COLORS = [
    { roof: '#4a3f3a', edge: '#6b5d55', wall: '#7a4a3a' },   // red brick
    { roof: '#3d4250', edge: '#5b6274', wall: '#5b6274' },   // grey concrete
    { roof: '#4d4434', edge: '#6e624c', wall: '#8a7656' },   // tan stone
    { roof: '#433848', edge: '#615268', wall: '#6a5072' },   // purple-ish
    { roof: '#37463f', edge: '#53665c', wall: '#4f6a5e' },   // green-grey
];

const CITY_THEME = {
    tileChars: '#.,_tcfvSLQ',
    solid: '#ct',
    floor: '.',
    groundChars: '.,_',

    // figure out which squares belong to the same building, so each building gets one color
    prepare(L) {
        L.region = L.tiles.map((row) => row.map(() => -1));
        let id = 0;
        for (let ty = 0; ty < L.h; ty++) {
            for (let tx = 0; tx < L.w; tx++) {
                if (L.tiles[ty][tx] !== '#' || L.region[ty][tx] >= 0) continue;
                const queue = [[tx, ty]];
                L.region[ty][tx] = id;
                while (queue.length) {
                    const [x, y] = queue.pop();
                    for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
                        if (L.tile(nx, ny) === '#' && L.region[ny] && L.region[ny][nx] === -1) {
                            L.region[ny][nx] = id; queue.push([nx, ny]);
                        }
                    }
                }
                id++;
            }
        }
    },

    drawTile(ctx, L, t, tx, ty, px, py, time) {
        const v = tileHash(tx, ty);
        if (t === '#') { this.drawBuilding(ctx, L, tx, ty, px, py, time, v); return; }
        if (t === 'S') { this.drawShopDoor(ctx, L, tx, ty, px, py, time); return; }

        // ---- the ground ----
        if (t === ',') {                                       // sidewalk
            ctx.fillStyle = ['#6e665f', '#6a625b', '#726a63'][v % 3];
            ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = 'rgba(0,0,0,0.18)';
            ctx.fillRect(px, py, TILE, 2); ctx.fillRect(px, py, 2, TILE);
            ctx.fillRect(px + 24, py, 1, TILE); ctx.fillRect(px, py + 24, TILE, 1);
        } else if (t === '_' || t === 't') {                   // burnt grass
            ctx.fillStyle = ['#4b4a2c', '#46452a', '#4f4c2e'][v % 3];
            ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = '#5c5a33';
            for (let i = 0; i < 3; i++) ctx.fillRect(px + ((v >> (i * 3)) % 40) + 2, py + ((v >> (i * 4 + 2)) % 40) + 4, 2, 5);
        } else {                                               // road
            ctx.fillStyle = ['#3a3635', '#373332', '#3d3938'][v % 3];
            ctx.fillRect(px, py, TILE, TILE);
            if (v % 9 === 0) {                                  // cracks
                ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.moveTo(px + 8, py + 10); ctx.lineTo(px + 20, py + 22); ctx.lineTo(px + 18, py + 34); ctx.lineTo(px + 32, py + 40); ctx.stroke();
            }
            // yellow lines down the middle of the big roads
            if (ty % 11 === 2 && v % 2 === 0) { ctx.fillStyle = 'rgba(230,190,60,0.5)'; ctx.fillRect(px + 8, py + 22, 22, 4); }
            if (tx % 15 === 2 && v % 2 === 0) { ctx.fillStyle = 'rgba(230,190,60,0.5)'; ctx.fillRect(px + 22, py + 8, 4, 22); }
        }
        // shadow under buildings
        if (L.tile(tx, ty - 1) === '#' || L.tile(tx, ty - 1) === 'S') {
            ctx.fillStyle = 'rgba(0,0,0,0.35)';
            ctx.fillRect(px, py, TILE, 12);
        }

        // ---- things on the ground ----
        if (t === 'c') this.drawCar(ctx, px, py, v);
        if (t === 't') this.drawTree(ctx, px, py);
        if (t === 'f') this.drawRubble(ctx, px, py, time, v);
        if (t === 'v') this.drawVent(ctx, px, py);
        if (t === 'L') this.drawLadder(ctx, px, py, time);
        if (t === 'Q' && L.tile(tx, ty - 1) !== 'Q') {         // the street to PUBLIC SAFETY BOULEVARD
            rrect(ctx, px - 150, py - 30, 150, 22, 4, '#1d6a3a');
            outlinedText(ctx, 'PUBLIC SAFETY BLVD ▶', px - 75, py - 19, 12, '#ffffff');
            if (!game.progress.done.city && !game.cityCleared) {
                ctx.save(); ctx.translate(px + 4, py); ctx.rotate(Math.PI / 2 + 0.06);
                ctx.fillStyle = '#ffd23f'; ctx.fillRect(4, -8, TILE * 2 - 8, 10);
                ctx.fillStyle = '#111'; for (let i = 8; i < TILE * 2 - 10; i += 18) ctx.fillRect(i, -8, 8, 10);
                ctx.restore();
            }
        }
    },

    drawBuilding(ctx, L, tx, ty, px, py, time, v) {
        const reg = L.region[ty][tx];
        const border = reg === L.region[0][0];
        const pal = border ? { roof: '#2a2321', edge: '#3d3330', wall: '#4a3a34' } : BUILDING_COLORS[(reg * 7) % BUILDING_COLORS.length];
        const below = L.tile(tx, ty + 1);
        if (below !== '#' && below !== 'S') {
            // the FRONT of the building, with windows
            ctx.fillStyle = pal.wall;
            ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = pal.edge;
            ctx.fillRect(px, py, TILE, 6);
            ctx.fillStyle = 'rgba(0,0,0,0.25)';
            ctx.fillRect(px, py + TILE - 4, TILE, 4);
            for (let i = 0; i < 2; i++) {
                const wx = px + 7 + i * 22, wy = py + 14;
                const burning = (v >> i) % 4 === 0;
                rrect(ctx, wx - 2, wy - 2, 16, 22, 2, 'rgba(0,0,0,0.35)');
                if (burning) {
                    const flick = 0.7 + Math.sin(time * 9 + tx * 3 + i) * 0.2 + Math.sin(time * 23 + ty) * 0.1;
                    ctx.fillStyle = `rgba(255,${120 + flick * 60 | 0},40,${flick})`;
                    ctx.fillRect(wx, wy, 12, 18);
                    ctx.globalCompositeOperation = 'lighter';
                    circle(ctx, wx + 6, wy + 8, 16, `rgba(255,110,30,${0.18 * flick})`);
                    ctx.globalCompositeOperation = 'source-over';
                } else {
                    ctx.fillStyle = '#1d1a22'; ctx.fillRect(wx, wy, 12, 18);
                    ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(wx, wy, 5, 18);
                }
            }
        } else {
            // the ROOF
            ctx.fillStyle = pal.roof;
            ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = pal.edge;
            if (L.tile(tx - 1, ty) !== '#') ctx.fillRect(px, py, 5, TILE);
            if (L.tile(tx + 1, ty) !== '#') ctx.fillRect(px + TILE - 5, py, 5, TILE);
            if (L.tile(tx, ty - 1) !== '#') ctx.fillRect(px, py, TILE, 5);
            if (!border) {
                if (v % 13 === 0) { rrect(ctx, px + 12, py + 12, 22, 16, 3, '#77777f'); ctx.fillStyle = '#55555c'; ctx.fillRect(px + 15, py + 16, 16, 2); ctx.fillRect(px + 15, py + 21, 16, 2); }
                else if (v % 7 === 0) ellipse(ctx, px + 24, py + 24, 14, 9, 'rgba(0,0,0,0.3)');   // scorch mark
            }
        }
    },

    drawShopDoor(ctx, L, tx, ty, px, py, time) {
        const reg = L.region[ty][tx - 1];
        const pal = BUILDING_COLORS[((reg || 0) * 7) % BUILDING_COLORS.length];
        ctx.fillStyle = pal.wall; ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = pal.edge; ctx.fillRect(px, py, TILE, 6);
        rrect(ctx, px + 10, py + 14, 28, 34, 3, '#5a3a22');                     // door
        ctx.fillStyle = `rgba(255,220,120,${0.7 + Math.sin(time * 3) * 0.2})`;   // warm light inside
        ctx.fillRect(px + 15, py + 19, 18, 10);
        circle(ctx, px + 33, py + 34, 2, '#ffd23f');
        for (let i = 0; i < 6; i++) {                                           // striped awning
            ctx.fillStyle = i % 2 ? '#f2efe6' : '#c0392b';
            ctx.fillRect(px - 8 + i * 10.67, py + 4, 10.67, 9);
        }
        // the big sign
        rrect(ctx, px - 14, py - 26, 76, 26, 5, '#2b1d12');
        rrect(ctx, px - 12, py - 24, 72, 22, 4, '#ffd23f');
        outlinedText(ctx, 'SHOP', px + 24, py - 13, 17, '#c0392b');
    },

    drawCar(ctx, px, py, v) {
        const col = ['#6b2e2a', '#3d4a5c', '#5a5a52', '#2f5a3a'][v % 4];
        ellipse(ctx, px + 24, py + 38, 22, 6, 'rgba(0,0,0,0.35)');
        circle(ctx, px + 11, py + 34, 5, '#151515'); circle(ctx, px + 37, py + 34, 5, '#151515');
        rrect(ctx, px + 2, py + 14, 44, 22, 6, col);
        rrect(ctx, px + 10, py + 6, 28, 14, 4, shadeColor(col, -20));
        ctx.fillStyle = '#20232b'; ctx.fillRect(px + 13, py + 9, 10, 8); ctx.fillRect(px + 25, py + 9, 10, 8);
        ellipse(ctx, px + 30, py + 22, 9, 5, 'rgba(0,0,0,0.35)');                // scorch
        circle(ctx, px + 4, py + 22, 2.5, '#ffe9a8');
    },

    drawTree(ctx, px, py) {
        ellipse(ctx, px + 24, py + 40, 14, 5, 'rgba(0,0,0,0.35)');
        ctx.fillStyle = '#2b211c'; ctx.fillRect(px + 20, py + 8, 8, 32);
        ctx.strokeStyle = '#2b211c'; ctx.lineWidth = 3; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(px + 24, py + 18); ctx.lineTo(px + 10, py + 4);
        ctx.moveTo(px + 24, py + 14); ctx.lineTo(px + 38, py + 2);
        ctx.moveTo(px + 24, py + 24); ctx.lineTo(px + 40, py + 16);
        ctx.moveTo(px + 24, py + 10); ctx.lineTo(px + 22, py - 6);
        ctx.stroke();
        circle(ctx, px + 10, py + 4, 2, '#ff8c3a');
        circle(ctx, px + 38, py + 2, 1.5, '#ff8c3a');
    },

    drawRubble(ctx, px, py, time, v) {
        const glow = 0.5 + Math.sin(time * 6 + v) * 0.15;
        ctx.globalCompositeOperation = 'lighter';
        circle(ctx, px + 24, py + 28, 30, `rgba(255,90,20,${0.22 * glow})`);
        ctx.globalCompositeOperation = 'source-over';
        circle(ctx, px + 14, py + 32, 9, '#3b3534'); circle(ctx, px + 30, py + 30, 11, '#463f3d');
        circle(ctx, px + 24, py + 38, 8, '#2f2a29');
        ctx.fillStyle = '#ff7b2e'; ctx.fillRect(px + 20, py + 28, 6, 3); ctx.fillRect(px + 12, py + 36, 4, 2);
    },

    drawVent(ctx, px, py) {
        rrect(ctx, px + 8, py + 14, 32, 24, 4, '#55504c');
        ctx.fillStyle = '#1e1b1a';
        for (let i = 0; i < 4; i++) ctx.fillRect(px + 12 + i * 7, py + 18, 3, 16);
    },

    drawLadder(ctx, px, py, time) {
        circle(ctx, px + 24, py + 24, 18, '#1a1716');
        ctx.fillStyle = '#9a8a70';
        ctx.fillRect(px + 15, py + 10, 3, 28); ctx.fillRect(px + 30, py + 10, 3, 28);
        for (let i = 0; i < 4; i++) ctx.fillRect(px + 15, py + 13 + i * 7, 18, 2);
        const bob = Math.sin(time * 4) * 3;
        outlinedText(ctx, 'DOWN', px + 24, py - 4 + bob, 11, '#9be7ff');
    },
};

// ------------------------------------------------------------
// FIRE HAZARDS: the city is burning, so be careful!
//   - burning rubble hurts if you walk into it
//   - broken gas pipes glow orange... then go FWOOSH
//   - burning chunks fall from the sky (watch for the red circle!)
class CityHazards {
    constructor(L) {
        this.fires = []; this.vents = []; this.roofFires = []; this.debris = [];
        this.debrisT = 7;
        for (let ty = 0; ty < L.h; ty++) {
            for (let tx = 0; tx < L.w; tx++) {
                const t = L.tiles[ty][tx], x = (tx + 0.5) * TILE, y = (ty + 0.5) * TILE;
                if (t === 'f') this.fires.push({ x, y });
                if (t === 'v') this.vents.push({ x, y, phase: 'idle', timer: rand(1, 4) });
                if (t === '#' && L.tile(tx, ty + 1) === '#' && L.region[ty][tx] !== L.region[0][0] && tileHash(tx, ty) % 9 === 0) {
                    this.roofFires.push({ x, y });
                }
            }
        }
    }

    onScreen(o, cam, m = 80) {
        return o.x > cam.x - m && o.x < cam.x + VIEW_W + m && o.y > cam.y - m && o.y < cam.y + VIEW_H + m;
    }

    update(dt, game) {
        const p = game.player, cam = game.cam;
        // burning rubble
        for (const f of this.fires) {
            if (this.onScreen(f, cam) && Math.random() < dt * 16) flame(f.x + rand(-14, 14), f.y + rand(-2, 12), -Math.PI / 2, 80, 0.9);
            if (dist(p, f) < 22 + p.r * 0.6) p.hurt(1, f.x, f.y, game);
        }
        // burning rooftops (just for looks)
        for (const r of this.roofFires) {
            if (this.onScreen(r, cam) && Math.random() < dt * 10) flame(r.x + rand(-16, 16), r.y + rand(-6, 10), -Math.PI / 2, 90, 1.1);
        }
        // gas pipes: idle -> warn (glowing) -> FWOOSH!
        for (const v of this.vents) {
            v.timer -= dt;
            if (v.phase === 'idle' && v.timer <= 0) { v.phase = 'warn'; v.timer = 1.0; }
            else if (v.phase === 'warn') {
                if (Math.random() < dt * 20) sparkleBurst(v.x + rand(-10, 10), v.y, '#ffb347', 1);
                if (v.timer <= 0) { v.phase = 'blast'; v.timer = 1.1; if (this.onScreen(v, cam, 0)) Sound.play('whoosh'); }
            } else if (v.phase === 'blast') {
                if (this.onScreen(v, cam)) for (let i = 0; i < 3; i++) flame(v.x + rand(-8, 8), v.y + 6, -Math.PI / 2, 380, 1.4);
                if (dist(p, v) < 30) p.hurt(1, v.x, v.y + 20, game);
                if (v.timer <= 0) { v.phase = 'idle'; v.timer = rand(2, 3.5); }
            }
        }
        // falling burning chunks
        if (SETTINGS.fallingDebris) {
            this.debrisT -= dt;
            if (this.debrisT <= 0) {
                this.debrisT = rand(6, 9);
                for (let tries = 0; tries < 10; tries++) {
                    const x = p.x + rand(-220, 220), y = p.y + rand(-150, 150);
                    if (!game.level.isSolid(Math.floor(x / TILE), Math.floor(y / TILE))) {
                        this.debris.push({ x, y, t: 0, fall: 1.5 });
                        break;
                    }
                }
            }
        }
        for (const d of this.debris) {
            d.t += dt;
            if (d.t >= d.fall && !d.done) {
                d.done = true;
                if (dist(p, d) < 46) p.hurt(1, d.x, d.y, game);
                for (const e of game.enemies) if (isHostile(e) && dist(e, d) < 46 + e.r) e.takeHit(2, angleTo(d, e), 300, game);
                dust(d.x, d.y, 10);
                for (let i = 0; i < 10; i++) flame(d.x, d.y, rand(0, Math.PI * 2), 160, 1);
                if (this.onScreen(d, cam, 0)) { Sound.play('crash'); game.shake = Math.max(game.shake, 6); }
            }
        }
        this.debris = this.debris.filter((d) => !d.done);
    }

    // drawn on the ground, under everyone
    drawGround(ctx, time) {
        for (const v of this.vents) {
            if (v.phase === 'idle') continue;
            const a = v.phase === 'warn' ? 0.35 + Math.sin(time * 25) * 0.25 : 0.7;
            ctx.globalCompositeOperation = 'lighter';
            circle(ctx, v.x, v.y + 2, v.phase === 'warn' ? 26 : 34, `rgba(255,120,30,${a})`);
            ctx.globalCompositeOperation = 'source-over';
        }
        for (const d of this.debris) {
            const prog = Math.min(1, d.t / d.fall);
            ctx.strokeStyle = `rgba(255,60,40,${0.4 + prog * 0.5})`;
            ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(d.x, d.y, 46, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = `rgba(255,60,40,${0.12 + prog * 0.2})`;
            ctx.beginPath(); ctx.arc(d.x, d.y, 46 * prog, 0, Math.PI * 2); ctx.fill();
        }
    }

    // drawn on top of everything: the chunks falling from the sky
    drawAbove(ctx, time) {
        for (const d of this.debris) {
            const prog = Math.min(1, d.t / d.fall);
            const y = d.y - (1 - prog) * 520;
            ctx.globalCompositeOperation = 'lighter';
            circle(ctx, d.x, y, 22, 'rgba(255,120,30,0.4)');
            ctx.globalCompositeOperation = 'source-over';
            circle(ctx, d.x, y, 13, '#4a403c');
            circle(ctx, d.x - 4, y - 4, 5, '#6a5d57');
            ctx.fillStyle = '#ff7b2e'; ctx.fillRect(d.x + 2, y + 2, 5, 3);
        }
    }
}
