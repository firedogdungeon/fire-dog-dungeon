// ============================================================
//  LEVEL.JS - the dungeon map (and the code that turns
//  ANY letter-map into a place you can walk around in)
//
//  The level is DRAWN WITH LETTERS! Each letter is one square
//  ("tile") of the dungeon. Change the letters to make your
//  own level. Every row should be the same length.
//
//    #  wall              .  floor
//    P  where YOU start   c  glowing crystal (just pretty)
//    g  Glooblet          z  Zipwing        r  Grumblestone
//    h  a heart to pick up
//    D  the Boss Gate (opens when every monster is gone)
//    F  the giant frog boss
// ============================================================

const TILE = 48; // each square is 48 pixels wide

const LEVEL_1 = [
    '##################################',
    '#c......#########.............c###',
    '#.......#########..g......g....###',
    '#..P.......................z...###',
    '#.......#########......z.......###',
    '#c......#########....g.....h...###',
    '#########################...######',
    '#########################...######',
    '#c...............######.....r...c#',
    '#..g....z.....g..######..........#',
    '#............................r...#',
    '#..h.....r.......######...g......#',
    '#c...............######.........c#',
    '#######.....######################',
    '#######DDDDD######################',
    '#..............................###',
    '#c............................c###',
    '#..............................###',
    '#...............F..............###',
    '#..............................###',
    '#c............................c###',
    '##################################',
];

// A THEME says how a place looks: which letters are walls,
// and how to draw each square.
const DUNGEON_THEME = {
    tileChars: '#.cD',    // letters that are ground or walls. Anything else is a monster or item.
    solid: '#',           // letters you can't walk through
    floor: '.',
    drawTile(ctx, L, t, tx, ty, px, py, time, gateHint) {
        if (t === '#') this.drawWall(ctx, L, tx, ty, px, py);
        else {
            this.drawFloor(ctx, L, tx, ty, px, py);
            if (t === 'c') this.drawCrystal(ctx, tx, px, py, time);
            if (t === 'D') this.drawDoor(ctx, L, px, py, time, gateHint);
        }
    },

    drawWall(ctx, L, tx, ty, px, py) {
        ctx.fillStyle = '#1b1520';
        ctx.fillRect(px, py, TILE, TILE);
        // If there's floor below this wall, draw its "front face" so walls look 3D
        if (L.tile(tx, ty + 1) !== '#') {
            const fy = py + TILE * 0.5;
            ctx.fillStyle = '#463850';
            ctx.fillRect(px, fy, TILE, TILE * 0.5);
            ctx.fillStyle = '#5d4b69';
            ctx.fillRect(px, fy, TILE, 4);
            ctx.fillStyle = '#382c40';
            ctx.fillRect(px, fy + 13, TILE, 2);
            ctx.fillRect(px + ((tx % 2) ? 10 : 30), fy + 4, 2, 9);
            ctx.fillRect(px + ((tx % 2) ? 34 : 16), fy + 15, 2, 9);
        }
    },

    drawFloor(ctx, L, tx, ty, px, py) {
        const v = ((tx * 73856093) ^ (ty * 19349663)) >>> 0;
        ctx.fillStyle = ['#3a3243', '#372f40', '#3d3546', '#393142'][v % 4];
        ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.fillRect(px, py, TILE, 2);
        ctx.fillRect(px, py, 2, TILE);
        if (v % 7 === 0) circle(ctx, px + (v % 30) + 8, py + ((v >> 3) % 30) + 8, 2.5, '#4a4153');
        // a shadow under walls makes the room look deeper
        if (L.tile(tx, ty - 1) === '#') {
            ctx.fillStyle = 'rgba(0,0,0,0.35)';
            ctx.fillRect(px, py, TILE, 10);
        }
    },

    drawCrystal(ctx, tx, px, py, time) {
        const cx = px + TILE / 2, cy = py + TILE * 0.62;
        const pulse = 0.75 + Math.sin(time * 2 + tx) * 0.25;
        ctx.globalCompositeOperation = 'lighter';
        const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, 70);
        g.addColorStop(0, `rgba(90,220,255,${0.35 * pulse})`);
        g.addColorStop(1, 'rgba(90,220,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(cx - 70, cy - 70, 140, 140);
        ctx.globalCompositeOperation = 'source-over';
        const shards = [[-9, 0, 6, 22, '#3fc5e8'], [0, 2, 8, 30, '#7fe3ff'], [10, 1, 6, 18, '#3fc5e8']];
        for (const [ox, oy, w, h, col] of shards) {
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.moveTo(cx + ox - w / 2, cy + oy);
            ctx.lineTo(cx + ox, cy + oy - h);
            ctx.lineTo(cx + ox + w / 2, cy + oy);
            ctx.closePath(); ctx.fill();
        }
    },

    drawDoor(ctx, L, px, py, time, gateHint) {
        if (L.doorLocked) {
            ctx.fillStyle = '#241b2b';
            ctx.fillRect(px, py, TILE, TILE);
            ctx.fillStyle = '#7a7287';
            for (let i = 0; i < 4; i++) ctx.fillRect(px + 5 + i * 11, py, 5, TILE);
            ctx.fillRect(px, py + 8, TILE, 5);
            ctx.fillRect(px, py + TILE - 13, TILE, 5);
            const glow = 0.5 + Math.sin(time * 3) * 0.3;
            circle(ctx, px + TILE / 2, py + TILE / 2, 5, `rgba(255,120,40,${glow})`);
        } else {
            ctx.fillStyle = 'rgba(0,0,0,0.3)';
            ctx.fillRect(px, py, TILE, 6);
            ctx.fillRect(px, py + TILE - 6, TILE, 6);
            if (gateHint) {
                // a bouncing arrow saying "go this way!"
                const bob = Math.sin(time * 6) * 5;
                ctx.fillStyle = `rgba(255,224,102,${0.5 + Math.sin(time * 6) * 0.3})`;
                ctx.beginPath();
                ctx.moveTo(px + TILE / 2 - 10, py + 14 + bob);
                ctx.lineTo(px + TILE / 2 + 10, py + 14 + bob);
                ctx.lineTo(px + TILE / 2, py + 30 + bob);
                ctx.closePath(); ctx.fill();
            }
        }
    },
};

class Level {
    constructor(rows, theme = DUNGEON_THEME) {
        this.theme = theme;
        this.h = rows.length;
        this.w = Math.max(...rows.map((r) => r.length));
        this.tiles = [];
        this.monsterSpawns = [];
        this.pickupSpawns = [];
        this.doors = [];
        this.playerStart = { x: TILE * 1.5, y: TILE * 1.5 };
        this.bossSpawn = null;
        this.doorLocked = true;

        for (let ty = 0; ty < this.h; ty++) {
            const row = [];
            for (let tx = 0; tx < this.w; tx++) {
                const ch = rows[ty][tx] || '#';
                const cx = (tx + 0.5) * TILE, cy = (ty + 0.5) * TILE;
                let tile;
                if (ch === ' ') tile = '#';
                else if (theme.tileChars.includes(ch)) tile = ch;
                else {
                    // a monster or item stands here - put the right kind of ground under it
                    tile = this.groundNear(rows, tx, ty);
                    if (ch === 'P') this.playerStart = { x: cx, y: cy };
                    else if (ch === 'F') this.bossSpawn = { x: cx, y: cy };
                    else if (ch === 'h') this.pickupSpawns.push({ type: 'heart', x: cx, y: cy });
                    else if (ch === '$') this.pickupSpawns.push({ type: 'coin', x: cx, y: cy });
                    else this.monsterSpawns.push({ kind: ch, x: cx, y: cy });
                }
                if (tile === 'D') this.doors.push({ tx, ty });
                row.push(tile);
            }
            this.tiles.push(row);
        }
        if (theme.prepare) theme.prepare(this);

        // The boss room ("arena") is found automatically: every floor tile
        // you can reach from the boss without going through the gate.
        this.arena = this.bossSpawn ? this.findRoom(this.bossSpawn) : null;

        // If you get defeated by the boss, you restart just above the gate.
        if (this.doors.length) {
            const avgX = this.doors.reduce((s, d) => s + d.tx, 0) / this.doors.length;
            const topY = Math.min(...this.doors.map((d) => d.ty));
            this.doorCheckpoint = { x: (avgX + 0.5) * TILE, y: (topY - 0.5) * TILE };
        }
    }

    // looks left, right, up and down for ground (road, floor...) to copy
    groundNear(rows, tx, ty) {
        const ground = this.theme.groundChars || this.theme.floor;
        for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
            const c = (rows[ty + dy] || '')[tx + dx];
            if (c && ground.includes(c)) return c;
        }
        return this.theme.floor;
    }

    findRoom(pt) {
        const sx = Math.floor(pt.x / TILE), sy = Math.floor(pt.y / TILE);
        const seen = new Set([sx + ',' + sy]);
        const queue = [[sx, sy]];
        let x1 = sx, x2 = sx, y1 = sy, y2 = sy;
        while (queue.length) {
            const [x, y] = queue.shift();
            x1 = Math.min(x1, x); x2 = Math.max(x2, x); y1 = Math.min(y1, y); y2 = Math.max(y2, y);
            for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
                const t = this.tile(nx, ny);
                const key = nx + ',' + ny;
                if (this.theme.solid.includes(t) || t === 'D' || seen.has(key)) continue;
                seen.add(key); queue.push([nx, ny]);
            }
        }
        return { x1: x1 * TILE, y1: y1 * TILE, x2: (x2 + 1) * TILE, y2: (y2 + 1) * TILE };
    }

    tile(tx, ty) {
        if (tx < 0 || ty < 0 || tx >= this.w || ty >= this.h) return '#';
        return this.tiles[ty][tx];
    }
    tileAt(x, y) { return this.tile(Math.floor(x / TILE), Math.floor(y / TILE)); }
    isSolid(tx, ty) {
        const t = this.tile(tx, ty);
        return this.theme.solid.includes(t) || (t === 'D' && this.doorLocked) || (!!this.blocked && this.blocked.has(tx + ',' + ty));      // (blocked = something built on top, like a post office)
    }
    inArena(x, y, margin = 0) {
        const a = this.arena;
        return a && x - margin >= a.x1 && x + margin <= a.x2 && y - margin >= a.y1 && y + margin <= a.y2;
    }

    draw(ctx, cam, time, gateHint) {
        const x1 = Math.max(0, Math.floor(cam.x / TILE) - 1), x2 = Math.min(this.w - 1, Math.floor((cam.x + VIEW_W) / TILE) + 1);
        const y1 = Math.max(0, Math.floor(cam.y / TILE) - 1), y2 = Math.min(this.h - 1, Math.floor((cam.y + VIEW_H) / TILE) + 1);
        for (let ty = y1; ty <= y2; ty++) {
            for (let tx = x1; tx <= x2; tx++) {
                this.theme.drawTile(ctx, this, this.tiles[ty][tx], tx, ty, tx * TILE, ty * TILE, time, gateHint);
            }
        }
        // glows (lanterns, campfires) go on AFTER all the tiles, so the next tile over doesn't cut them off
        if (this.theme.drawOver) {
            for (let ty = Math.max(0, y1 - 5); ty <= Math.min(this.h - 1, y2 + 1); ty++)
                for (let tx = Math.max(0, x1 - 5); tx <= Math.min(this.w - 1, x2 + 1); tx++)
                    this.theme.drawOver(ctx, this, this.tiles[ty][tx], tx, ty, tx * TILE, ty * TILE, time);
        }
    }
}

// Moves something (player, dog, monster) but stops it at walls.
// Returns true if it bumped into a wall.
function moveAndCollide(e, dx, dy, level) {
    let hit = false;
    // big moves get chopped into small steps so fast things can't skip through walls
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / (TILE / 4)));
    for (let i = 0; i < steps; i++) {
        if (dx) { e.x += dx / steps; if (pushOut(e, level, dx, 0)) hit = true; }
        if (dy) { e.y += dy / steps; if (pushOut(e, level, 0, dy)) hit = true; }
    }
    return hit;
}
function pushOut(e, level, dx, dy) {
    const r = e.r;
    const x1 = Math.floor((e.x - r) / TILE), x2 = Math.floor((e.x + r - 0.001) / TILE);
    const y1 = Math.floor((e.y - r) / TILE), y2 = Math.floor((e.y + r - 0.001) / TILE);
    let hit = false;
    for (let ty = y1; ty <= y2; ty++) {
        for (let tx = x1; tx <= x2; tx++) {
            if (!level.isSolid(tx, ty)) continue;
            hit = true;
            if (dx > 0) e.x = tx * TILE - r;
            else if (dx < 0) e.x = (tx + 1) * TILE + r;
            if (dy > 0) e.y = ty * TILE - r;
            else if (dy < 0) e.y = (ty + 1) * TILE + r;
        }
    }
    return hit;
}
