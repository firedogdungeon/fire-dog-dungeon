// ============================================================
//  HQ.JS - POLICE HQ, taken over by the Shades!
//
//  Drawn with letters, like the other places:
//    #  wall            .  floor          k  desk
//    l  lockers         c  police car     ~  ZAPPY electric floor
//    D  the hangar door (opens when you beat the Security Mech)
//    E  exit (back to the World Map)
//    P  where YOU start  F  MEGA-COP 9000 (the giant robot)
//    h  heart            $  coin
//
//  Robots:  q patrol drone   T laser turret   s spider bot
//           M shield mech    B bomb bot       X SECURITY MECH
//  People:  o police   O police taken over   x Shade   C Chief
// ============================================================

const HQ_1 = [
    '########################################',
    '####................................####',
    '####................................####',
    '####................................####',
    '####................................####',
    '####...............F................####',
    '####................................####',
    '####................................####',
    '####................................####',
    '####................................####',
    '####................................####',
    '##################DDDD##################',
    '####.T............................T.####',
    '####.....................h..........####',
    '####......q........X.........q......####',
    '####................................####',
    '########..#########..#########..########',
    '#...........#..............#.........T.#',
    '#l...s......#.......x......#.....M.....#',
    '#..h......o.#..kk..kk..kk.....~~~......#',
    '#l..........#.........s.......~~~......#',
    '#.............O............#.....q...$.#',
    '#l.....M.......kk..kk..kk..#.........$$#',
    '#...........#....s.........#......~~~..#',
    '#l.h........#............O.#.~~...~~~..#',
    '#........x..#..kk..kk..kk..#.~~x.......#',
    '#...........#.....q..q.....#........q..#',
    '#####..############..############..#####',
    '#.........B..#.........................#',
    '#............#.................s...O...#',
    '#..c.....c...#...kkkkkk......o.........#',
    '#.....B.................o..............#',
    '#...............C...................x..#',
    '#..c....B..h.#.....P........q..........#',
    '#............#.....E.................B.#',
    '########################################',
];

const HQ_THEME = {
    tileChars: '#.klc~DE',
    solid: '#klc',
    floor: '.',

    drawTile(ctx, L, t, tx, ty, px, py, time, gateHint) {
        const v = tileHash(tx, ty);
        if (t === '#') { this.drawWall(ctx, L, tx, ty, px, py, v); return; }
        // floor tiles: the hangar is metal, everywhere else is office tile
        const hangar = L.inArena(px + 24, py + 24);
        if (hangar) {
            ctx.fillStyle = (tx + ty) % 2 ? '#3a3f48' : '#363b44';
            ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = 'rgba(255,255,255,0.05)';
            circle(ctx, px + 5, py + 5, 1.5, '#5a606c'); circle(ctx, px + 43, py + 43, 1.5, '#5a606c');
            if (ty === 1 || ty === 10) { ctx.fillStyle = (tx % 2) ? '#ffd23f' : '#222'; ctx.fillRect(px, ty === 1 ? py + 40 : py, TILE, 8); }
        } else {
            ctx.fillStyle = (tx + ty) % 2 ? '#4a5262' : '#454d5c';
            ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = 'rgba(0,0,0,0.2)';
            ctx.fillRect(px, py, TILE, 2); ctx.fillRect(px, py, 2, TILE);
        }
        if (L.tile(tx, ty - 1) === '#') { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(px, py, TILE, 12); }
        if (t === 'k') this.drawDesk(ctx, px, py, time, v);
        if (t === 'l') this.drawLocker(ctx, px, py);
        if (t === 'c') this.drawCopCar(ctx, px, py, time);
        if (t === '~') this.drawZapFloor(ctx, px, py);
        if (t === 'D') this.drawGate(ctx, L, px, py, time, gateHint);
        if (t === 'E') this.drawExit(ctx, px, py, time);
    },

    drawWall(ctx, L, tx, ty, px, py, v) {
        ctx.fillStyle = '#1a1e28';
        ctx.fillRect(px, py, TILE, TILE);
        const below = L.tile(tx, ty + 1);
        if (below !== '#') {
            ctx.fillStyle = '#5a6478'; ctx.fillRect(px, py + 10, TILE, TILE - 10);
            ctx.fillStyle = '#717c92'; ctx.fillRect(px, py + 10, TILE, 4);
            ctx.fillStyle = '#2f4f8a'; ctx.fillRect(px, py + 30, TILE, 6);           // police-blue stripe
            if (v % 6 === 0) {                                                       // a wall screen
                rrect(ctx, px + 10, py + 16, 28, 12, 2, '#0d0f14');
                ctx.fillStyle = '#c77dff'; ctx.fillRect(px + 13, py + 19, 10 + (v % 12), 2); ctx.fillRect(px + 13, py + 23, 6 + (v % 15), 2);
            }
        }
    },

    drawDesk(ctx, px, py, time, v) {
        rrect(ctx, px + 2, py + 12, 44, 30, 4, '#6b4a32');
        ctx.fillStyle = '#5a3c28'; ctx.fillRect(px + 2, py + 34, 44, 8);
        rrect(ctx, px + 14, py + 4, 20, 16, 2, '#2b2f38');
        ctx.fillStyle = v % 3 ? '#7fd3ff' : '#c77dff';
        ctx.globalAlpha = 0.6 + Math.sin(time * 3 + v) * 0.2;
        ctx.fillRect(px + 16, py + 6, 16, 11);
        ctx.globalAlpha = 1;
        if (v % 4 === 0) circle(ctx, px + 40, py + 20, 3, '#f2efe6');                 // coffee cup
    },

    drawLocker(ctx, px, py) {
        rrect(ctx, px + 4, py + 2, 40, 44, 3, '#7d8597');
        ctx.fillStyle = '#5c6373';
        ctx.fillRect(px + 23, py + 2, 2, 44);
        for (let i = 0; i < 3; i++) { ctx.fillRect(px + 9, py + 8 + i * 4, 10, 1.5); ctx.fillRect(px + 29, py + 8 + i * 4, 10, 1.5); }
    },

    drawCopCar(ctx, px, py, time) {
        ellipse(ctx, px + 24, py + 38, 22, 6, 'rgba(0,0,0,0.35)');
        circle(ctx, px + 11, py + 34, 5, '#151515'); circle(ctx, px + 37, py + 34, 5, '#151515');
        rrect(ctx, px + 2, py + 14, 44, 22, 6, '#f2f2f2');
        ctx.fillStyle = '#1b1b1b'; ctx.fillRect(px + 2, py + 24, 44, 6);
        rrect(ctx, px + 10, py + 6, 28, 14, 4, '#e0e0e0');
        ctx.fillStyle = '#20232b'; ctx.fillRect(px + 13, py + 9, 10, 8); ctx.fillRect(px + 25, py + 9, 10, 8);
        const f = Math.sin(time * 8) > 0;
        rrect(ctx, px + 16, py + 2, 8, 5, 2, f ? '#ff3b3b' : '#5a1a1a'); rrect(ctx, px + 24, py + 2, 8, 5, 2, f ? '#1a2a5a' : '#3b7bff');
    },

    drawZapFloor(ctx, px, py) {
        rrect(ctx, px + 3, py + 3, 42, 42, 4, '#2b2f38');
        ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
        ctx.strokeRect(px + 5, py + 5, 38, 38); ctx.setLineDash([]);
        ctx.fillStyle = '#ffd23f';
        ctx.beginPath(); ctx.moveTo(px + 26, py + 12); ctx.lineTo(px + 18, py + 26); ctx.lineTo(px + 24, py + 26);
        ctx.lineTo(px + 20, py + 37); ctx.lineTo(px + 30, py + 22); ctx.lineTo(px + 24, py + 22); ctx.closePath(); ctx.fill();
    },

    drawGate(ctx, L, px, py, time, gateHint) {
        if (L.doorLocked) {
            ctx.fillStyle = '#3a404c'; ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = '#2b2f38';
            for (let i = 0; i < 4; i++) ctx.fillRect(px, py + 4 + i * 11, TILE, 5);
            ctx.fillStyle = '#ffd23f'; ctx.fillRect(px, py, TILE, 4); ctx.fillRect(px, py + TILE - 4, TILE, 4);
            circle(ctx, px + 24, py + 24, 5, `rgba(255,60,60,${0.6 + Math.sin(time * 6) * 0.4})`);
        } else if (gateHint) {
            const bob = Math.sin(time * 6) * 5;
            ctx.fillStyle = `rgba(255,224,102,${0.5 + Math.sin(time * 6) * 0.3})`;
            ctx.beginPath(); ctx.moveTo(px + 14, py + 32 - bob); ctx.lineTo(px + 34, py + 32 - bob); ctx.lineTo(px + 24, py + 16 - bob); ctx.closePath(); ctx.fill();
        }
    },

    drawExit(ctx, px, py, time) {
        rrect(ctx, px + 4, py + 8, 40, 36, 4, '#2a6b3a');
        outlinedText(ctx, 'EXIT', px + 24, py + 26 + Math.sin(time * 4) * 2, 13, '#b6ff9e');
    },
};

// ------------------------------------------------------------
// ZAPPY FLOORS: they spark yellow... then ZAP! Don't stand on them.
class HqHazards {
    constructor(L) {
        this.pads = [];
        for (let ty = 0; ty < L.h; ty++) for (let tx = 0; tx < L.w; tx++) {
            if (L.tiles[ty][tx] === '~') this.pads.push({ x: (tx + 0.5) * TILE, y: (ty + 0.5) * TILE });
        }
        this.phase = 'idle'; this.timer = 2.5;
    }
    update(dt, game) {
        // all the pads zap together
        this.timer -= dt;
        if (this.phase === 'idle' && this.timer <= 0) { this.phase = 'warn'; this.timer = 1.0; }
        else if (this.phase === 'warn') {
            for (const p of this.pads) if (Math.random() < dt * 6) sparkleBurst(p.x + rand(-18, 18), p.y + rand(-18, 18), '#ffe066', 1);
            if (this.timer <= 0) { this.phase = 'zap'; this.timer = 0.9; if (this.near(game)) Sound.play('zapfloor'); }
        } else if (this.phase === 'zap') {
            const pl = game.player;
            if (game.level.tileAt(pl.x, pl.y) === '~') pl.hurt(1, pl.x, pl.y - 30, game);
            if (this.timer <= 0) { this.phase = 'idle'; this.timer = 2.5; }
        }
    }
    near(game) { return this.pads.some((p) => dist(p, game.player) < 500); }
    drawGround(ctx, time) {
        if (this.phase === 'idle') return;
        for (const p of this.pads) {
            if (this.phase === 'warn') {
                ctx.fillStyle = `rgba(255,224,102,${0.12 + Math.sin(time * 25) * 0.1})`;
                ctx.fillRect(p.x - 24, p.y - 24, 48, 48);
            } else {
                ctx.globalCompositeOperation = 'lighter';
                ctx.fillStyle = 'rgba(160,220,255,0.45)';
                ctx.fillRect(p.x - 24, p.y - 24, 48, 48);
                ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.moveTo(p.x - 20, p.y + rand(-15, 15));
                for (let i = 1; i <= 4; i++) ctx.lineTo(p.x - 20 + i * 10, p.y + rand(-18, 18));
                ctx.stroke();
                ctx.globalCompositeOperation = 'source-over';
            }
        }
    }
}
