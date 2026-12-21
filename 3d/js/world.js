// ============================================================
//  WORLD.JS - KING CROAKUS'S DEEP DUNGEON, in 3D (a TEST level)
//
//  The cave is made from SHAPES (round rooms + tunnels) on the ground.
//  Inside the shapes = floor you can walk on. Outside = the rock rises
//  up into cave walls. One big bumpy "height map" makes both.
//
//   Start Grotto -> tunnel -> CRYSTAL HALL (+ a secret crack to a hidden nook)
//   -> tunnel -> THE SUNLIT LAKE (stepping stones to an island) -> tunnel
//   -> the BOSS GATE -> KING CROAKUS'S POND
// ============================================================
import * as THREE from 'three';
import { gradientMap } from './toon.js';

// ---------- little math helpers ----------
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smin = (a, b, k) => { const h = clamp(0.5 + 0.5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h); };
function hash(x, z) { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); }
export function noise(x, z) {
    const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi;
    const u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
    const a = hash(xi, zi), b = hash(xi + 1, zi), c = hash(xi, zi + 1), d = hash(xi + 1, zi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x, z) => noise(x, z) * 0.6 + noise(x * 2.1, z * 2.1) * 0.28 + noise(x * 4.3, z * 4.3) * 0.12;

// ---------- THE MAP (meters; x = east, z = north) ----------
const circle = (x, z, r) => ({ t: 'c', x, z, r });
const ellipse = (x, z, rx, rz) => ({ t: 'e', x, z, rx, rz });
const tube = (x1, z1, x2, z2, r) => ({ t: 's', x1, z1, x2, z2, r });
export const ROOMS = {
    start: circle(0, 0, 7),
    crystal: ellipse(0, 30, 16, 12),
    nook: circle(-21, 40, 4),
    lake: ellipse(32, 62, 16, 14),
    arena: circle(0, 98, 17),
};
const SHAPES = [
    ROOMS.start, tube(0, 5, 0, 19, 2.6), ROOMS.crystal,
    tube(-13, 36, -18, 39, 1.25), ROOMS.nook,                    // the secret crack
    tube(11, 37, 24, 50, 3), ROOMS.lake,
    tube(21, 71, 8, 80, 3), tube(8, 80, 4, 84, 3), ROOMS.arena,
];
const LAKE = ellipse(34, 63, 9.5, 7.5);
export const ISLAND = circle(34, 63, 2.6);
export const STONES = [circle(26.5, 58.5, 1.05), circle(28.8, 60.2, 1.0), circle(31.0, 61.5, 1.0)];
export const GATE = { x1: 8.6, z1: 82.2, x2: 1.8, z2: 85.2 };       // across the last tunnel
export const SKY = { x: 30, z: 57, r: 7 };                          // the hole in the ceiling over the lake

function sdShape(s, x, z) {
    if (s.t === 'c') return Math.hypot(x - s.x, z - s.z) - s.r;
    if (s.t === 'e') { const dx = (x - s.x) / s.rx, dz = (z - s.z) / s.rz; return (Math.hypot(dx, dz) - 1) * Math.min(s.rx, s.rz); }
    const vx = s.x2 - s.x1, vz = s.z2 - s.z1, wx = x - s.x1, wz = z - s.z1;
    const t = clamp((wx * vx + wz * vz) / (vx * vx + vz * vz), 0, 1);
    return Math.hypot(wx - vx * t, wz - vz * t) - s.r;
}
// walkable ground: < 0 inside. (wobbly edges so it looks like rock, not circles)
export function sdWalk(x, z) {
    let d = 1e9;
    for (const s of SHAPES) d = smin(d, sdShape(s, x, z), 2.2);
    d += (noise(x * 0.35, z * 0.35) - 0.5) * 1.6;
    const lake = sdLake(x, z);
    if (lake < 0) d = Math.max(d, -lake);                              // the lake isn't floor...
    let st = sdShape(ISLAND, x, z);
    for (const s of STONES) st = Math.min(st, sdShape(s, x, z));
    if (st < 0) d = Math.min(d, st);                                   // ...except the stones + island
    return d;
}
export const sdLake = (x, z) => sdShape(LAKE, x, z) + (noise(x * 0.5 + 9, z * 0.5) - 0.5) * 1.2;

// how high the ground is
export const SWAMP_Y = -0.1;          // the water surface in the boss swamp
export function inSwamp(x, z) { return sdShape(ROOMS.arena, x, z) < -0.3 && !(Math.hypot(x - 0, z - 108) < 3.6); }
export function groundY(x, z) {
    const d = sdWalk(x, z);
    let floor = (fbm(x * 0.18, z * 0.18) - 0.5) * 0.7;
    // stones + island poke up out of the water
    let st = sdShape(ISLAND, x, z); for (const s of STONES) st = Math.min(st, sdShape(s, x, z));
    if (st < 0.6 && sdLake(x, z) < 1) floor = Math.max(-1.6, 0.25 + Math.min(0, -st) * 0.15 - Math.max(0, st) * 3);
    if (sdLake(x, z) < 0 && st >= 0) floor = -1.6 + (fbm(x * 0.5, z * 0.5) - 0.5) * 0.4;   // lake bottom
    // KING CROAKUS'S SWAMP: a flat muddy bottom, under shin-deep murky water
    const sw = sdShape(ROOMS.arena, x, z);
    if (sw < 1.5) { const k = clamp(1 - (sw + 1.5) / 3, 0, 1); floor = floor * (1 - k) + (SWAMP_Y - 0.32 + (fbm(x * 0.4, z * 0.4) - 0.5) * 0.16) * k; }
    if (d <= 0) return floor;
    // the walls: rise fast, bumpy, with ledges
    const rise = 11 * (1 - Math.exp(-d * 0.55)) + (fbm(x * 0.3 + 5, z * 0.3) - 0.5) * 3 * Math.min(1, d * 0.4);
    return Math.max(floor, (sdLake(x, z) < 0 ? -1.6 : floor)) + rise;
}

// what color the ground is
const C = (h) => new THREE.Color(h);
const COL = { rock: C('#7a6a5e'), rockDark: C('#4d4240'), rockHi: C('#9c8a78'), floor: C('#8a7a66'), moss: C('#5e8a3e'), grass: C('#7cbf4a'),
    crystal: C('#7d6aa8'), sand: C('#c9b48a'), mud: C('#5a5040'), lakeBed: C('#3f6b5a'), arena: C('#4a4130') };
function groundColor(x, z, y, d) {
    const n = fbm(x * 0.25, z * 0.25);
    let c;
    if (d > 0.3) {          // wall rock, in bands
        const band = Math.sin(y * 1.7 + n * 4) * 0.5 + 0.5;
        c = COL.rockDark.clone().lerp(COL.rock, band).lerp(COL.rockHi, Math.max(0, n - 0.6) * 2);
        if (y > 7) c.lerp(COL.rockDark, Math.min(1, (y - 7) / 5));
        return c;
    }
    c = COL.floor.clone().lerp(COL.mud, n * 0.6);
    const cr = sdShape(ROOMS.crystal, x, z); if (cr < 2) c.lerp(COL.crystal, clamp(0.35 - cr * 0.1, 0, 0.35));
    const lk = sdShape(ROOMS.lake, x, z); if (lk < 2) c.lerp(COL.moss, clamp(0.5 - lk * 0.2, 0, 0.6) * (0.6 + n * 0.6));
    const sky = Math.hypot(x - SKY.x, z - SKY.z); if (sky < SKY.r + 3) c.lerp(COL.grass, clamp((SKY.r + 3 - sky) / 4, 0, 0.9));
    const ar = sdShape(ROOMS.arena, x, z); if (ar < 2) c.lerp(COL.arena, clamp(0.75 - ar * 0.25, 0, 0.9));
    if (y < -1) c.lerp(COL.lakeBed, 0.8);
    if (sdLake(x, z) < 0.8 && y > -1) c.lerp(COL.sand, 0.4);
    return c;
}

// ---------- build the ground + walls mesh ----------
// "12% more real" (Raf): real light + rough surfaces instead of flat cartoon bands
function realMat(o) {
    delete o.gradientMap;
    const shiny = o.emissive !== undefined;          // glowing things (crystals, mushrooms) are smooth + glassy
    return new THREE.MeshStandardMaterial({ roughness: shiny ? 0.25 : 0.88, metalness: 0, ...o });
}
export function buildTerrain(scene) {
    const X0 = -32, X1 = 54, Z0 = -12, Z1 = 120, STEP = 0.5;
    const nx = Math.round((X1 - X0) / STEP) + 1, nz = Math.round((Z1 - Z0) / STEP) + 1;
    const pos = new Float32Array(nx * nz * 3), col = new Float32Array(nx * nz * 3);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
        const x = X0 + i * STEP, z = Z0 + j * STEP, k = (j * nx + i) * 3;
        const y = groundY(x, z), d = sdWalk(x, z);
        pos[k] = x; pos[k + 1] = y; pos[k + 2] = z;
        const c = groundColor(x, z, y, d); col[k] = c.r; col[k + 1] = c.g; col[k + 2] = c.b;
    }
    const idx = [];
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
        const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
        idx.push(a, c, b, b, c, d);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, realMat({ vertexColors: true, gradientMap: gradientMap() }));
    m.receiveShadow = true;
    scene.add(m);
    return m;
}

// ---------- the LAKE (shimmery water) ----------
export function buildWater(scene) {
    const g = new THREE.CircleGeometry(1, 64); g.rotateX(-Math.PI / 2);
    const mat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false,
        uniforms: { t: { value: 0 }, sky: { value: new THREE.Vector2(SKY.x, SKY.z) } },
        vertexShader: 'varying vec3 wp; void main(){ vec4 w = modelMatrix * vec4(position,1.0); wp = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: `uniform float t; uniform vec2 sky; varying vec3 wp;
            void main(){
              float r = sin(wp.x*1.7 + t*1.3) * sin(wp.z*1.3 - t*1.1) + sin((wp.x+wp.z)*0.9 + t*0.7);
              float sun = smoothstep(9.0, 2.0, distance(wp.xz, sky));
              vec3 deep = vec3(0.08,0.28,0.34), light = vec3(0.35,0.75,0.78);
              vec3 c = mix(deep, light, 0.25 + sun*0.55) + step(1.55, r) * (0.18 + sun*0.3);
              gl_FragColor = vec4(pow(c, vec3(2.2)), 0.82);      // (colors -> linear light, for the glow pass)
            }`,
    });
    const w = new THREE.Mesh(g, mat);
    w.scale.set(LAKE.rx + 1.5, 1, LAKE.rz + 1.5); w.position.set(LAKE.x, -0.35, LAKE.z);
    scene.add(w);
    return mat;
}

// ---------- decorations ----------
function crystalCluster(color, size) {
    const grp = new THREE.Group();
    const mat = realMat({ color, emissive: color, emissiveIntensity: 0.55, gradientMap: gradientMap() });
    const n = 3 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) {
        const h = size * (0.6 + Math.random() * 0.8);
        const m = new THREE.Mesh(new THREE.ConeGeometry(size * 0.22, h, 6), mat);
        m.position.set((Math.random() - 0.5) * size * 0.6, h / 2 - 0.05, (Math.random() - 0.5) * size * 0.6);
        m.rotation.set((Math.random() - 0.5) * 0.7, Math.random() * 3, (Math.random() - 0.5) * 0.7);
        grp.add(m);
    }
    return grp;
}
// things you BUMP into (stalagmites, crystals, logs): circles {x,z,r} + log segments {ax,az,bx,bz,r}
export const SOLIDS = [];
export function solidHit(x, z, r, y = -1e9) {
    for (const o of SOLIDS) {
        if (y > o.top - (o.step ? 0.45 : 0.05)) continue;          // (you're up above it: jumped over / standing on it. STEPS: you can walk up them)
        if (o.ax !== undefined) { const vx = o.bx - o.ax, vz = o.bz - o.az, t = clamp(((x - o.ax) * vx + (z - o.az) * vz) / (vx * vx + vz * vz), 0, 1); if (Math.hypot(x - o.ax - vx * t, z - o.az - vz * t) < o.r + r) return true; }
        else if (Math.hypot(x - o.x, z - o.z) < o.r + r) return true;
    }
    return false;
}
// the highest thing you could STAND on right here (a log, a rock, a crystal), or -1e9
export function solidTop(x, z, r) {
    let top = -1e9;
    for (const o of SOLIDS) {
        let d;
        if (o.ax !== undefined) { const vx = o.bx - o.ax, vz = o.bz - o.az, t = clamp(((x - o.ax) * vx + (z - o.az) * vz) / (vx * vx + vz * vz), 0, 1); d = Math.hypot(x - o.ax - vx * t, z - o.az - vz * t); }
        else d = Math.hypot(x - o.x, z - o.z);
        if (d < o.r + r * 0.5) top = Math.max(top, o.top);
    }
    return top;
}
export function buildDecor(scene) {
    const lights = [], flicker = [];
    const rnd = (a, b) => a + Math.random() * (b - a);
    const onFloorNearWall = (cx, cz, rx, rz, n) => {
        const out = [];
        for (let i = 0; i < n * 8 && out.length < n; i++) {
            const a = Math.random() * Math.PI * 2, r = rnd(0.7, 1.05);
            const x = cx + Math.cos(a) * rx * r, z = cz + Math.sin(a) * rz * r, d = sdWalk(x, z);
            if (d > -1.6 && d < -0.2) out.push([x, z]);
        }
        return out;
    };
    // CRYSTALS: lots in the Crystal Hall, a few elsewhere. Some carry a light.
    const crystalSpots = [...onFloorNearWall(0, 30, 16, 12, 22), ...onFloorNearWall(-21, 40, 4, 4, 5), ...onFloorNearWall(0, 0, 7, 7, 4), ...onFloorNearWall(0, 98, 17, 17, 8)];
    const cols = [0xb48cff, 0x7fdcff, 0xff8fd8];
    crystalSpots.forEach(([x, z], i) => {
        const c = cols[i % 3], sc = rnd(0.8, 1.8), cl = crystalCluster(c, sc);
        SOLIDS.push({ x, z, r: 0.5 * sc, top: groundY(x, z) + 1.1 * sc });      // (the whole cluster, not just the middle)
        cl.position.set(x, groundY(x, z) - 0.1, z); scene.add(cl);
        if (i % 4 === 0 && lights.length < 9) { const L = new THREE.PointLight(c, 9, 12, 1.6); L.position.set(x, groundY(x, z) + 1.4, z); scene.add(L); lights.push(L); }
    });
    // glowing MUSHROOMS
    const capM = realMat({ color: 0x6fe0c8, emissive: 0x3fbfa8, emissiveIntensity: 0.6, gradientMap: gradientMap() });
    const stemM = realMat({ color: 0xf0e6d0, gradientMap: gradientMap() });
    for (const [x, z] of [...onFloorNearWall(32, 62, 16, 14, 16), ...onFloorNearWall(0, 30, 16, 12, 8)]) {
        const s = rnd(0.25, 0.7), g = new THREE.Group();
        const st = new THREE.Mesh(new THREE.CylinderGeometry(s * 0.18, s * 0.24, s * 0.8, 8), stemM); st.position.y = s * 0.4; g.add(st);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(s * 0.5, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), capM); cap.scale.y = 0.7; cap.position.y = s * 0.78; g.add(cap);
        g.position.set(x, groundY(x, z), z); scene.add(g);
        if (s > 0.4) SOLIDS.push({ x, z, r: s * 0.45, top: groundY(x, z) + s * 0.9 });     // the bigger mushrooms are solid
    }
    // STALAGMITES (floor) + STALACTITES (hanging off the wall tops)
    const rockM = realMat({ color: 0x86756a, gradientMap: gradientMap() });
    for (let i = 0; i < 70; i++) {
        const x = rnd(-30, 52), z = rnd(-10, 118), d = sdWalk(x, z);
        if (d > -2.2 || d < -6 || sdLake(x, z) < 1) continue;
        const h = rnd(0.8, 2.6), m = new THREE.Mesh(new THREE.ConeGeometry(h * 0.28, h, 7), rockM);
        m.position.set(x, groundY(x, z) + h / 2 - 0.1, z); m.rotation.z = rnd(-0.15, 0.15); scene.add(m);
        SOLIDS.push({ x, z, r: h * 0.24, top: groundY(x, z) + h * 0.8 });
    }
    for (let i = 0; i < 160; i++) {
        const x = rnd(-30, 52), z = rnd(-10, 118), d = sdWalk(x, z);
        if (d < 0.6 || d > 3.5 || Math.hypot(x - SKY.x, z - SKY.z) < SKY.r + 2) continue;
        const h = rnd(1.2, 4), m = new THREE.Mesh(new THREE.ConeGeometry(h * 0.22, h, 6), rockM);
        m.rotation.x = Math.PI; m.position.set(x, groundY(x, z) + 1.5 + rnd(0, 2), z); scene.add(m);
    }
    // a sunlit GRASS patch under the skylight (instanced tufts) + ferns
    const bladeG = new THREE.ConeGeometry(0.05, 0.5, 3); bladeG.translate(0, 0.25, 0);
    const grassM = realMat({ color: 0x8fd45a, gradientMap: gradientMap() });
    const N = 900, inst = new THREE.InstancedMesh(bladeG, grassM, N), mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    let n = 0;
    for (let i = 0; i < N * 3 && n < N; i++) {
        const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * (SKY.r + 2), x = SKY.x + Math.cos(a) * r, z = SKY.z + Math.sin(a) * r;
        if (sdWalk(x, z) > -0.3 || sdLake(x, z) < 0.3) continue;
        e.set(rnd(-0.3, 0.3), rnd(0, 3), rnd(-0.3, 0.3)); q.setFromEuler(e);
        const s = rnd(0.6, 1.4); mtx.compose(new THREE.Vector3(x, groundY(x, z) - 0.02, z), q, new THREE.Vector3(s, s, s));
        inst.setMatrixAt(n++, mtx);
    }
    inst.count = n; scene.add(inst);
    let swampMat, mist;
    {   // KING CROAKUS'S SWAMP: murky water, scum, lily pads, reeds + cattails, logs, mist
    const A = ROOMS.arena;
    swampMat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false,
        uniforms: { t: { value: 0 } },
        vertexShader: 'varying vec3 wp; void main(){ vec4 w = modelMatrix * vec4(position,1.0); wp = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: `uniform float t; varying vec3 wp;
            float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
            float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
              return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
            void main(){
              vec2 p = wp.xz;
              float scum = smoothstep(0.6, 0.78, n(p*0.35 + vec2(t*0.03, 0.0)) * 0.7 + n(p*1.1) * 0.3);
              float r = sin(p.x*2.1 + t*1.1) * sin(p.y*1.7 - t*0.9) + n(p*2.0 + t*0.2);
              vec3 murk = mix(vec3(0.07,0.085,0.05), vec3(0.12,0.13,0.07), n(p*0.6));
              vec3 V = normalize(cameraPosition - wp);
              float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 3.0);
              vec3 c = mix(murk, vec3(0.25,0.3,0.24), fres * 0.6);              // the water reflects the cave a little
              c += smoothstep(1.55, 1.9, r) * 0.08 * (0.4 + fres);              // little moving glints
              c = mix(c, vec3(0.23,0.29,0.1), scum * 0.75);                     // green scum patches
              gl_FragColor = vec4(pow(c, vec3(2.2)), 0.86 + scum * 0.1);
            }`,
    });
    const swamp = new THREE.Mesh(new THREE.CircleGeometry(A.r + 1.5, 72).rotateX(-Math.PI / 2), swampMat);
    swamp.position.set(A.x, SWAMP_Y, A.z); swamp.renderOrder = 2; scene.add(swamp);
    // lily pads float ON the water
    const padM = realMat({ color: 0x4f8a3a, gradientMap: gradientMap() });
    for (let i = 0; i < 14; i++) {
        const a = rnd(0, 6.28), r = rnd(5, A.r - 2), x = A.x + Math.cos(a) * r, z = A.z + Math.sin(a) * r;
        if (!inSwamp(x, z)) continue;
        const pad = new THREE.Mesh(new THREE.CylinderGeometry(rnd(0.4, 0.8), rnd(0.4, 0.8), 0.04, 16, 1, false, 0.4, Math.PI * 2 - 0.4), padM);
        pad.position.set(x, SWAMP_Y + 0.02, z); pad.rotation.y = rnd(0, 6); scene.add(pad);
    }
    // REEDS + CATTAILS crowding the edges of the swamp
    const reedM = realMat({ color: 0x6b8a3a, gradientMap: gradientMap() });
    const reedGeo = new THREE.ConeGeometry(0.035, 1, 4); reedGeo.translate(0, 0.5, 0);
    const NR = 700, reeds = new THREE.InstancedMesh(reedGeo, reedM, NR);
    const tailGeo = new THREE.CapsuleGeometry(0.06, 0.22, 3, 6);
    const tails = new THREE.InstancedMesh(tailGeo, realMat({ color: 0x5a3a1e, gradientMap: gradientMap() }), 160);
    let nr = 0, nt = 0; const rq = new THREE.Quaternion(), e = new THREE.Euler(), mt = new THREE.Matrix4();
    for (let tries = 0; tries < 6000 && nr < NR; tries++) {
        const a = rnd(0, 6.28), r = rnd(A.r - 4.5, A.r + 1), x = A.x + Math.cos(a) * r, z = A.z + Math.sin(a) * r;
        const sd = sdWalk(x, z); if (sd > -0.2 || sd < -4) continue;
        if (Math.hypot(x - 4, z - 82) < 5) continue;        // keep the way in clear
        const hgt = rnd(0.9, 2.2), y = groundY(x, z);
        e.set(rnd(-0.18, 0.18), rnd(0, 6), rnd(-0.18, 0.18)); rq.setFromEuler(e);
        mt.compose(new THREE.Vector3(x, y, z), rq, new THREE.Vector3(1, hgt, 1)); reeds.setMatrixAt(nr++, mt);
        if (nt < 160 && Math.random() < 0.25) { mt.compose(new THREE.Vector3(x + Math.sin(e.z) * hgt * 0.2, y + hgt * 0.95, z - Math.sin(e.x) * hgt * 0.2), rq, new THREE.Vector3(1, 1, 1)); tails.setMatrixAt(nt++, mt); }
    }
    reeds.count = nr; tails.count = nt; scene.add(reeds, tails);
    // old rotten LOGS half sunk in the muck
    const logM = realMat({ color: 0x4a3622, gradientMap: gradientMap() });
    for (const [x, z, ry, L] of [[-9, 96, 0.6, 3.5], [10, 102, -0.4, 3], [-6, 110, 1.4, 2.5], [8, 90, 1.1, 2.2]]) {
        const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, L, 10), logM);
        lg.rotation.set(0, ry, Math.PI / 2 - 0.08); lg.position.set(x, SWAMP_Y + 0.05, z); scene.add(lg);
        SOLIDS.push({ ax: x - Math.cos(ry) * L / 2, az: z + Math.sin(ry) * L / 2, bx: x + Math.cos(ry) * L / 2, bz: z - Math.sin(ry) * L / 2, r: 0.35, top: SWAMP_Y + 0.38 });
        const st = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.5, 8), logM); st.position.set(x + Math.cos(ry) * L * 0.4, SWAMP_Y + 0.3, z - Math.sin(ry) * L * 0.4); scene.add(st);
        SOLIDS.push({ x: x + Math.cos(ry) * L * 0.4, z: z - Math.sin(ry) * L * 0.4, r: 0.32, top: SWAMP_Y + 0.55 });      // the stump
    }
    // low MIST drifting over the water
    const cv = document.createElement('canvas'); cv.width = cv.height = 128;
    const cx = cv.getContext('2d'), gr = cx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(225,240,210,0.55)'); gr.addColorStop(1, 'rgba(225,240,210,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 128, 128);
    const mistTex = new THREE.CanvasTexture(cv); mist = [];
    for (let i = 0; i < 16; i++) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: mistTex, transparent: true, depthWrite: false, opacity: rnd(0.12, 0.22) }));
        const a = rnd(0, 6.28), r = rnd(0, A.r - 3); sp.position.set(A.x + Math.cos(a) * r, SWAMP_Y + rnd(0.4, 1.1), A.z + Math.sin(a) * r);
        sp.scale.set(rnd(6, 10), rnd(1.6, 2.6), 1); scene.add(sp); mist.push({ sp, a: rnd(0, 6), s: rnd(0.2, 0.5), x0: sp.position.x, z0: sp.position.z });
    }
    // a sickly green glow over the swamp
    const sl = new THREE.PointLight(0x9ccf6a, 6, 30, 1.4); sl.position.set(A.x, 6, A.z); scene.add(sl);
    }
    // the throne ROCK at the back of the arena
    const throne = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 4.2, 1.2, 12), realMat({ color: 0x6e6a5e, gradientMap: gradientMap() }));
    throne.position.set(0, groundY(0, 108) + 0.4, 108); scene.add(throne);
    const tg = groundY(0, 108);
    SOLIDS.push({ x: 0, z: 108, r: 3.9, top: tg + 1.0, step: true });       // solid: jump UP onto it (C), or walk up the STEPS
    // STONE STEPS up the side of the rock (so you can climb up onto Croakus's rock)
    const stepM = realMat({ color: 0x7a7466, gradientMap: gradientMap() });
    for (const [x, z, r, h] of [[5.6, 108.4, 0.85, 0.36], [4.5, 108.2, 0.85, 0.7]]) {
        const st = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.92, r, h + 0.4, 10), stepM); st.position.set(x, tg + h / 2 - 0.2, z); scene.add(st);
        SOLIDS.push({ x, z, r, top: tg + h, step: true });
    }
    // TORCHES in the Start Grotto (they flicker)
    for (const [x, z] of [[-5.5, 2], [5.5, 2], [-2, 5.8], [2, 5.8]]) {
        const y = groundY(x, z);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 1.6, 6), realMat({ color: 0x5b3a1e, gradientMap: gradientMap() }));
        post.position.set(x, y + 0.8, z); scene.add(post);
        SOLIDS.push({ x, z, r: 0.14, top: y + 1.6 });
        const fl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffb347 }));
        fl.position.set(x, y + 1.72, z); scene.add(fl);
        const L = new THREE.PointLight(0xff9f40, 6, 9, 1.6); L.position.set(x, y + 1.9, z); scene.add(L);
        flicker.push({ L, fl, base: 6, ph: Math.random() * 9 });
    }
    // the SUN SHAFT down through the hole over the lake
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(SKY.r * 0.7, SKY.r * 1.1, 26, 24, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: 0.09, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
    shaft.position.set(SKY.x, 12, SKY.z); scene.add(shaft);
    const sun = new THREE.SpotLight(0xfff1c8, 260, 40, 0.42, 0.6, 1.2);
    sun.position.set(SKY.x - 2, 24, SKY.z - 2); sun.target.position.set(SKY.x, 0, SKY.z); scene.add(sun, sun.target);
    // the far-away SKY you can see through the hole (a bright disc up top)
    const hole = new THREE.Mesh(new THREE.CircleGeometry(SKY.r * 0.8, 32), new THREE.MeshBasicMaterial({ color: 0xcfeaff }));
    hole.rotation.x = Math.PI / 2; hole.position.set(SKY.x, 22, SKY.z); scene.add(hole);
    return { lights, flicker, swampMat, mist };
}

// ---------- the BOSS GATE (wooden bars; sinks into the floor when it opens) ----------
export function buildGate(scene) {
    const g = new THREE.Group();
    const wood = realMat({ color: 0x6b4a2a, gradientMap: gradientMap() }), iron = realMat({ color: 0x3a3a44, gradientMap: gradientMap() });
    const dx = GATE.x2 - GATE.x1, dz = GATE.z2 - GATE.z1, len = Math.hypot(dx, dz) + 2;
    for (let i = 0; i <= 9; i++) {
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 4.2, 8), wood);
        bar.position.set(-len / 2 + (i / 9) * len, 2.1, 0); g.add(bar);
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.4, 8), iron); tip.position.set(bar.position.x, 4.35, 0); g.add(tip);
    }
    for (const y of [0.8, 3.2]) { const b = new THREE.Mesh(new THREE.BoxGeometry(len, 0.22, 0.22), iron); b.position.y = y; g.add(b); }
    const mx = (GATE.x1 + GATE.x2) / 2, mz = (GATE.z1 + GATE.z2) / 2;
    g.position.set(mx, groundY(mx, mz), mz); g.rotation.y = -Math.atan2(dz, dx);
    scene.add(g);
    return g;
}
// distance from a point to the gate line (for blocking the player)
export function gateDist(x, z) {
    const vx = GATE.x2 - GATE.x1, vz = GATE.z2 - GATE.z1, wx = x - GATE.x1, wz = z - GATE.z1;
    const t = clamp((wx * vx + wz * vz) / (vx * vx + vz * vz), -0.4, 1.4);
    return { d: Math.hypot(wx - vx * t, wz - vz * t), nx: (wx - vx * t), nz: (wz - vz * t) };
}
