// ============================================================
//  GAME.JS - Fire Dog Dungeon, 3D TEST: King Croakus's Deep Dungeon
//
//  WASD / arrows = move (the way the camera looks)    SPACE / J / click = sword
//  F = Sparky's fire    Q / E or drag the mouse = turn the camera
//  Phone: left thumb = joystick, ATTACK + FIRE buttons, drag on the right = camera
//
//  Beat every monster -> the Boss Gate opens -> KING CROAKUS.
//  His moves (same as the 2D game): HOP SLAM (red circle = where he lands),
//  TONGUE (red line = where it'll shoot), and at half health: TADPOLES.
// ============================================================
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { toonify, gradientMap } from './toon.js';
import * as W from './world.js';
import { Music } from './music.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
const { clamp } = W;
const rand = (a, b) => a + Math.random() * (b - a);
const angDiff = (a, b) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; };

// ---------- renderer, scene, camera ----------
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.25;      // (film-like light)
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x140e1c);
scene.fog = new THREE.FogExp2(0x1a1226, 0.028);
const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
scene.add(new THREE.HemisphereLight(0x8a7ab8, 0x3a2a22, 1.6));
const fill = new THREE.DirectionalLight(0xc8b8ff, 0.55); fill.position.set(-10, 20, -5); scene.add(fill);
function resize() { renderer.setSize(innerWidth, innerHeight, false); if (composer) composer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

// ---------- sound (tiny beeps made on the spot) ----------
let AC = null;
const beep = (f, d = 0.1, type = 'square', v = 0.08, slide = 0) => {
    if (!AC) return;
    const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f;
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), AC.currentTime + d);
    g.gain.value = v; g.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime + d);
    o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime + d);
};
const SFX = { swing: () => beep(520, 0.08, 'triangle', 0.06, -300), hit: () => beep(180, 0.12, 'square', 0.08, -90), coin: () => { beep(988, 0.06, 'square', 0.05); setTimeout(() => beep(1319, 0.1, 'square', 0.05), 60); },
    hurt: () => beep(140, 0.25, 'sawtooth', 0.09, -80), croak: () => { beep(110, 0.35, 'sawtooth', 0.12, -40); setTimeout(() => beep(90, 0.4, 'sawtooth', 0.12, -30), 260); },
    slam: () => beep(60, 0.5, 'sawtooth', 0.16, -30), fire: () => beep(200, 0.2, 'sawtooth', 0.03, 200), poof: () => beep(400, 0.15, 'sine', 0.07, 500), gate: () => beep(90, 0.9, 'triangle', 0.15, 60), win: () => [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => beep(f, 0.25, 'square', 0.06), i * 140)) };

// ---------- the world ----------
const terrain = W.buildTerrain(scene);
const waterMat = W.buildWater(scene);
const decor = W.buildDecor(scene);
const gate = W.buildGate(scene);

// ---------- models ----------
const MODELS = {};
async function loadModels() {
    // (the models are glTF saved as .json with the mesh data inside. We unpack that ourselves and hand
    //  the loader a normal .glb in memory, because the page isn't allowed to fetch "data:" links.)
    const L = new GLTFLoader(), names = ['hero', 'sparky', 'croakus', 'glooblet', 'tadpolly'];
    let done = 0;
    const toGLB = (j) => {
        const uri = j.buffers[0].uri, b64 = uri.slice(uri.indexOf(',') + 1), raw = atob(b64);
        const bin = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) bin[i] = raw.charCodeAt(i);
        delete j.buffers[0].uri;
        let js = new TextEncoder().encode(JSON.stringify(j));
        const jl = (js.length + 3) & ~3, bl = (bin.length + 3) & ~3, out = new Uint8Array(12 + 8 + jl + 8 + bl), dv = new DataView(out.buffer);
        dv.setUint32(0, 0x46546c67, true); dv.setUint32(4, 2, true); dv.setUint32(8, out.length, true);
        dv.setUint32(12, jl, true); dv.setUint32(16, 0x4e4f534a, true); out.fill(0x20, 20, 20 + jl); out.set(js, 20);
        dv.setUint32(20 + jl, bl, true); dv.setUint32(24 + jl, 0x004e4942, true); out.set(bin, 28 + jl);
        return out.buffer;
    };
    await Promise.all(names.map(async (n) => {
        const r = await fetch('models/' + n + '.json'); if (!r.ok) throw new Error(n + ': ' + r.status);
        const glb = toGLB(await r.json());
        const g = await new Promise((res, rej) => L.parse(glb, '', res, rej));
        MODELS[n] = g.scene; done++; setLoad(done / names.length);
    }));
}
const clone = (n, outline = 0.012) => toonify(MODELS[n].clone(true), { outline: outline * 0.5, outlineColor: 0x1a1210, soft: true });
const part = (root, name) => root.getObjectByName(name);
function setLoad(f) { const b = document.getElementById('loadbar'); if (b) b.style.width = Math.round(f * 100) + '%'; }

// ---------- effects: sparkles, smoke puffs, flames, coins ----------
const FX = [];
const fxGeo = new THREE.SphereGeometry(1, 8, 6);
function puff(x, y, z, color, n = 10, speed = 3, size = 0.18, life = 0.6, glow = false) {
    for (let i = 0; i < n; i++) {
        const m = new THREE.Mesh(fxGeo, new THREE.MeshBasicMaterial({ color, transparent: true, depthWrite: false, blending: glow ? THREE.AdditiveBlending : THREE.NormalBlending }));
        m.position.set(x, y, z); m.scale.setScalar(size * rand(0.6, 1.3)); scene.add(m);
        const a = Math.random() * Math.PI * 2, u = rand(-0.2, 1);
        FX.push({ m, vx: Math.cos(a) * speed * rand(0.3, 1), vy: speed * u, vz: Math.sin(a) * speed * rand(0.3, 1), life, t: 0, grav: glow ? -1 : 4 });
    }
}
function updateFX(dt) {
    for (let i = FX.length - 1; i >= 0; i--) {
        const f = FX[i]; f.t += dt;
        f.m.position.x += f.vx * dt; f.m.position.y += f.vy * dt; f.m.position.z += f.vz * dt; f.vy -= f.grav * dt;
        f.vx *= 0.96; f.vz *= 0.96;
        f.m.material.opacity = 1 - f.t / f.life;
        if (f.t >= f.life) { scene.remove(f.m); f.m.material.dispose(); FX.splice(i, 1); }
    }
}
// floating words (BONK! +1 ...) as HTML over the 3D view
const pops = [];
function pop(text, x, y, z, color = '#ffe066', size = 22) {
    const el = document.createElement('div'); el.className = 'pop'; el.textContent = text; el.style.color = color; el.style.fontSize = size + 'px';
    document.getElementById('pops').appendChild(el);
    pops.push({ el, p: new THREE.Vector3(x, y, z), t: 0 });
}
function updatePops(dt) {
    const v = new THREE.Vector3();
    for (let i = pops.length - 1; i >= 0; i--) {
        const P = pops[i]; P.t += dt; P.p.y += dt * 1.2;
        v.copy(P.p).project(camera);
        P.el.style.transform = `translate(${(v.x * 0.5 + 0.5) * innerWidth}px, ${(-v.y * 0.5 + 0.5) * innerHeight}px) translate(-50%,-50%)`;
        P.el.style.opacity = String(1 - Math.max(0, P.t - 0.6) / 0.5);
        if (P.t > 1.1 || v.z > 1) { P.el.remove(); pops.splice(i, 1); }
    }
}
// round blob shadows (cheap, cartoony, work on every phone)
const shadowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 4, 32, 32, 30); r.addColorStop(0, 'rgba(0,0,0,0.55)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
function blobShadow(r) { const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; scene.add(m); return m; }
const surfY = (x, z) => W.inSwamp(x, z) ? Math.max(W.groundY(x, z), W.SWAMP_Y) : W.groundY(x, z);
const setShadow = (s, x, z, k = 1) => { s.position.set(x, surfY(x, z) + 0.03, z); s.material.opacity = k * (W.inSwamp(x, z) ? 0.5 : 1); };

// COINS: spinning gold discs. Fly to you when you're close.
const coins = [];
const coinGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.05, 20); coinGeo.rotateX(Math.PI / 2);
const coinMat = new THREE.MeshToonMaterial({ color: 0xffd23f, emissive: 0x7a5a00, emissiveIntensity: 0.6, gradientMap: gradientMap() });
function dropCoin(x, z, still = false) {
    const m = new THREE.Mesh(coinGeo, coinMat); scene.add(m);
    const a = Math.random() * Math.PI * 2, s = still ? 0 : rand(2, 5);
    coins.push({ m, x, z, y: W.groundY(x, z) + (still ? 0.5 : 1.2), vx: Math.cos(a) * s, vz: Math.sin(a) * s, vy: still ? 0 : rand(3, 6), t: still ? 1 : 0 });
}

// ---------- input: keyboard, mouse, touch ----------
const keys = {}, hit = {};
addEventListener('keydown', (e) => { const k = e.key.toLowerCase(); if (k === 'm' && !keys.m) Music.toggle(); if ((k === 'p' || k === 'escape') && !keys[k]) togglePause(); if (!keys[k]) hit[k] = true; keys[k] = true; if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault(); });
addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
const down = (...k) => k.some((x) => keys[x]), tapped = (...k) => k.some((x) => hit[x]);
let camYaw = 0, camPitch = 0.42, mouseDrag = null;
canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    mouseDrag = { x: e.clientX, y: e.clientY, moved: false };
});
addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !mouseDrag) return;
    const dx = e.clientX - mouseDrag.x, dy = e.clientY - mouseDrag.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) mouseDrag.moved = true;
    if (mouseDrag.moved) { camYaw -= dx * 0.006; camPitch = clamp(camPitch + dy * 0.004, 0.12, 1.1); mouseDrag.x = e.clientX; mouseDrag.y = e.clientY; }
});
addEventListener('pointerup', (e) => { if (e.pointerType === 'mouse' && mouseDrag && !mouseDrag.moved) clickAt(e.clientX, e.clientY); mouseDrag = null; });
// CLICK somewhere = walk there. Click a monster (or Croakus) = walk over and BONK it.
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
let moveGoal = null, goalRing = null;
function clickAt(cx, cy) {
    if (!game.started || game.over) return;
    const r = canvas.getBoundingClientRect(); ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hitT = ray.intersectObject(terrain, false)[0];
    if (!hitT) { hit[' '] = true; return; }
    const p = hitT.point;
    let target = null, best = 2.4;
    for (const m of monsters) if (!m.dead && !m.lurk) { const d = Math.hypot(m.x - p.x, m.z - p.z) - m.r; if (d < best) { best = d; target = m; } }
    if (game.bossWoke && !boss.dead && Math.hypot(boss.x - p.x, boss.z - p.z) < boss.r * 1.6 + 1) target = boss;
    moveGoal = { x: target ? target.x : p.x, z: target ? target.z : p.z, target, t: 0 };
    if (!goalRing) {   // a little circle of twinkly cartoon STARS (like when a cartoon character gets bonked)
        const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c = cv.getContext('2d');
        c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 12 : 28; c.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r); } c.closePath();
        c.fillStyle = '#fff'; c.fill(); c.lineWidth = 4; c.strokeStyle = 'rgba(60,30,0,0.8)'; c.stroke();
        const tex = new THREE.CanvasTexture(cv);
        goalRing = new THREE.Group(); goalRing.stars = [];
        for (let i = 0; i < 5; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })); sp.renderOrder = 6; goalRing.add(sp); goalRing.stars.push(sp); }
        scene.add(goalRing);
    }
    for (const sp of goalRing.stars) sp.material.color.setHex(target ? 0xffa040 : 0xffe066);
}
// touch: left half = floating joystick; right half = drag to turn the camera; buttons = actions
const stick = { id: null, x0: 0, y0: 0, dx: 0, dy: 0 }, look = { id: null, x: 0, y: 0 };
const isTouch = matchMedia('(pointer: coarse)').matches;
if (isTouch) document.body.classList.add('touch');
canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    e.preventDefault();
    if (e.clientX < innerWidth * 0.5 && stick.id === null) {
        Object.assign(stick, { id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: 0, dy: 0 });
        const b = document.getElementById('stick'); b.style.left = e.clientX + 'px'; b.style.top = e.clientY + 'px'; b.classList.add('on');
    } else if (look.id === null) Object.assign(look, { id: e.pointerId, x: e.clientX, y: e.clientY, t0: performance.now(), moved: false });
}, { passive: false });
addEventListener('pointermove', (e) => {
    if (e.pointerId === stick.id) {
        let dx = e.clientX - stick.x0, dy = e.clientY - stick.y0; const L = Math.hypot(dx, dy), R = 55;
        if (L > R) { dx *= R / L; dy *= R / L; }
        stick.dx = dx / R; stick.dy = dy / R;
        document.getElementById('knob').style.transform = `translate(${dx}px, ${dy}px)`;
    } else if (e.pointerId === look.id) {
        const dx = e.clientX - look.x, dy = e.clientY - look.y; if (Math.abs(dx) + Math.abs(dy) > 6) look.moved = true;
        camYaw -= dx * 0.008; camPitch = clamp(camPitch + dy * 0.005, 0.12, 1.1); look.x = e.clientX; look.y = e.clientY;
    }
}, { passive: false });
const touchUp = (e) => {
    if (e.pointerId === stick.id) { stick.id = null; stick.dx = stick.dy = 0; document.getElementById('stick').classList.remove('on'); document.getElementById('knob').style.transform = ''; }
    if (e.pointerId === look.id) { if (!look.moved && performance.now() - look.t0 < 250) hit[' '] = true; look.id = null; }
};
addEventListener('pointerup', touchUp); addEventListener('pointercancel', touchUp);
for (const [id, k] of [['bAtk', ' '], ['bFire', 'f'], ['bRoll', 'shift'], ['bJump', 'c']]) {
    const b = document.getElementById(id);
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); hit[k] = true; keys[k] = true; b.classList.add('down'); });
    const up = () => { keys[k] = false; b.classList.remove('down'); };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('pointerleave', up);
}

// ============================================================ SWAMP ripples + splashes
const RIPPLES = [];
const rippleGeo = new THREE.RingGeometry(0.85, 1, 40).rotateX(-Math.PI / 2);
function ripple(x, z, size = 1, life = 0.9) {
    if (!W.inSwamp(x, z)) return;
    const m = new THREE.Mesh(rippleGeo, new THREE.MeshBasicMaterial({ color: 0xd8e6b0, transparent: true, opacity: 0.5, depthWrite: false }));
    m.position.set(x, W.SWAMP_Y + 0.015, z); m.renderOrder = 3; scene.add(m); RIPPLES.push({ m, t: 0, life, size });
}
function splash(x, z, n = 14, power = 4) {
    if (!W.inSwamp(x, z)) return;
    puff(x, W.SWAMP_Y + 0.1, z, 0x7a8a4a, n, power, 0.14, 0.6); puff(x, W.SWAMP_Y + 0.1, z, 0xd8e6b0, Math.ceil(n / 2), power * 0.8, 0.09, 0.5);
    for (let i = 0; i < 3; i++) setTimeout(() => ripple(x, z, 1 + i * 0.8, 1.1), i * 120);
}
function updateRipples(dt) {
    for (let i = RIPPLES.length - 1; i >= 0; i--) {
        const r = RIPPLES[i]; r.t += dt; const k = r.t / r.life;
        r.m.scale.setScalar(0.25 + k * 1.6 * r.size); r.m.material.opacity = 0.5 * (1 - k);
        if (k >= 1) { scene.remove(r.m); RIPPLES.splice(i, 1); }
    }
}

// ============================================================ THE HERO
const hero = { x: 0, z: -1, y: 0, face: 0, hp: 8, maxHp: 8, inv: 0, swing: 0, swingCD: 0, walk: 0, kx: 0, kz: 0, coins: 0, moving: false, roll: 0, rollCD: 0, rollA: 0, rippleT: 0 };
let heroM, heroParts;
// ============================================================ SPARKY
const dog = { x: -1.2, z: -2, y: 0, face: 0, walk: 0, fireT: 0, fireCD: 0, moving: false };
let dogM, dogParts, dogFlame, dogLight;

// ============================================================ MONSTERS
const monsters = [];
class Glooblet {
    constructor(x, z) { this.x = x; this.z = z; this.y = W.groundY(x, z); this.hp = 3; this.face = rand(0, 6); this.t = rand(0, 3); this.hopT = 0; this.vx = 0; this.vz = 0; this.kx = 0; this.kz = 0; this.flash = 0; this.r = 0.45; this.aggro = false; this.dead = false;
        this.m = clone('glooblet'); this.m.scale.setScalar(1.1); scene.add(this.m); this.sh = blobShadow(0.55); this.counts = true; }
    update(dt) {
        this.t += dt; this.flash -= dt; this.land = (this.land || 0) - dt;
        const dx = hero.x - this.x, dz = hero.z - this.z, d = Math.hypot(dx, dz);
        // SLIME FROM THE CEILING (Raf's idea): some hang up there and DROP when you walk under them
        if (this.lurk === 'ceil') {
            if (d < 4.2) { this.lurk = 'fall'; this.fy = this.ceil; this.vy = 0; beep(700, 0.25, 'sine', 0.06, -500); }
            return;
        }
        if (this.lurk === 'fall') {
            this.vy -= 24 * dt; this.fy += this.vy * dt;
            if (this.fy <= W.groundY(this.x, this.z)) {
                this.lurk = null; this.aggro = true; this.land = 0.35; this.hopT = 0;
                puff(this.x, W.groundY(this.x, this.z) + 0.2, this.z, 0x8fe08f, 14, 4, 0.18); SFX.slam(); shake = Math.max(shake, 0.15);
                pop('SPLAT!', this.x, W.groundY(this.x, this.z) + 1.4, this.z, '#8fe08f', 24);
                if (d < this.r + 0.8) hurtHero(0.5, this.x, this.z);
            }
            return;
        }
        if (d < 9) this.aggro = true;
        if (this.aggro && this.hopT <= 0 && Math.random() < dt * 1.6) {     // a HOP toward you
            const a = Math.atan2(dx, dz) + rand(-0.4, 0.4); this.face = a; this.hopT = 0.45;
            this.vx = Math.sin(a) * 4.2; this.vz = Math.cos(a) * 4.2;
        } else if (!this.aggro && this.hopT <= 0 && Math.random() < dt * 0.4) { const a = rand(0, 6.3); this.face = a; this.hopT = 0.45; this.vx = Math.sin(a) * 1.8; this.vz = Math.cos(a) * 1.8; }
        if (this.hopT > 0) { this.hopT -= dt; move(this, (this.vx + this.kx) * dt, (this.vz + this.kz) * dt); } else move(this, this.kx * dt, this.kz * dt);
        this.kx *= Math.exp(-8 * dt); this.kz *= Math.exp(-8 * dt);
        if (d < this.r + 0.45) hurtHero(0.5, this.x, this.z);          // monsters: half a heart (Raf's rule)
    }
    draw() {
        if (this.lurk) {        // stuck to the ceiling (upside down, dripping), or falling
            const gy = W.groundY(this.x, this.z), y = this.lurk === 'ceil' ? this.ceil + Math.sin(this.t * 2) * 0.05 : this.fy;
            const k = clamp((y - gy) / (this.ceil - gy), 0, 1);
            this.m.position.set(this.x, y, this.z);
            this.m.rotation.set(this.lurk === 'ceil' ? Math.PI : Math.PI * k, this.face, 0);
            const st = this.lurk === 'ceil' ? 1 + Math.sin(this.t * 3) * 0.08 : 1.25;     // droopy goo
            this.m.scale.set(1.1 / Math.sqrt(st), 1.1 * st, 1.1 / Math.sqrt(st));
            if (this.lurk === 'ceil' && Math.random() < 0.02) puff(this.x, this.ceil - 0.5, this.z, 0x8fe08f, 1, 0.3, 0.06);     // drip...
            setShadow(this.sh, this.x, this.z, this.lurk === 'ceil' ? 0.12 : 0.2 + 0.8 * (1 - k));
            return;
        }
        this.m.rotation.x = 0;
        const hop = this.hopT > 0 ? Math.sin((this.hopT / 0.45) * Math.PI) : 0;
        let sq = this.hopT > 0 ? 1 - hop * 0.15 : 1 + Math.sin(this.t * 6) * 0.06;
        if (this.land > 0) sq = 1 - this.land * 1.2;          // SPLAT squish when it lands
        this.y = W.groundY(this.x, this.z);
        this.m.position.set(this.x, this.y + hop * 0.7, this.z); this.m.rotation.y = this.face;
        this.m.scale.set(1.1 / Math.sqrt(sq), 1.1 * sq * (1 + hop * 0.15), 1.1 / Math.sqrt(sq));
        tint(this.m, this.flash > 0);
        const mo = part(this.m, 'mouth'); if (mo) mo.scale.y = this.aggro ? 1.6 : 1;
        setShadow(this.sh, this.x, this.z, 1 - hop * 0.5);
    }
    takeHit(n, a) { this.hp -= n; this.flash = 0.15; this.aggro = true; this.kx = Math.sin(a) * 9; this.kz = Math.cos(a) * 9; pop('BONK!', this.x, this.y + 1.2, this.z); if (this.hp <= 0) this.die(); }
    die() { this.dead = true; puff(this.x, this.y + 0.4, this.z, 0x8fe08f, 16, 4, 0.22); puff(this.x, this.y + 0.5, this.z, 0xffffff, 8, 3, 0.1, 0.5, true); SFX.poof(); for (let i = 0; i < 2 + (Math.random() < 0.4); i++) dropCoin(this.x, this.z); scene.remove(this.m); scene.remove(this.sh); }
}
class Tadpolly {
    constructor(x, z) { this.x = x; this.z = z; this.hp = 1; this.face = 0; this.t = 0; this.r = 0.3; this.dead = false; this.flash = 0; this.kx = 0; this.kz = 0; this.spawn = 0.5;
        this.m = clone('tadpolly', 0.008); this.m.scale.setScalar(1.3); scene.add(this.m); this.sh = blobShadow(0.35); }
    update(dt) {
        this.t += dt; this.spawn -= dt; this.flash -= dt;
        if (this.spawn <= 0) { const a = Math.atan2(hero.x - this.x, hero.z - this.z) + Math.sin(this.t * 8) * 0.5; this.face = a; move(this, (Math.sin(a) * 3.6 + this.kx) * dt, (Math.cos(a) * 3.6 + this.kz) * dt); }
        this.kx *= Math.exp(-8 * dt); this.kz *= Math.exp(-8 * dt);
        if (Math.hypot(hero.x - this.x, hero.z - this.z) < this.r + 0.45) hurtHero(0.5, this.x, this.z);
    }
    draw() { if (Math.random() < 0.04) ripple(this.x, this.z, 0.5, 0.6); this.m.position.set(this.x, surfY(this.x, this.z) + 0.05 + Math.abs(Math.sin(this.t * 10)) * 0.08, this.z); this.m.rotation.y = this.face; const tl = part(this.m, 'tail'); if (tl) tl.rotation.z = Math.sin(this.t * 18) * 0.5; tint(this.m, this.flash > 0); setShadow(this.sh, this.x, this.z); }
    takeHit(n, a) { this.hp -= n; this.kx = Math.sin(a) * 8; this.kz = Math.cos(a) * 8; if (this.hp <= 0) { this.dead = true; puff(this.x, 0.4 + W.groundY(this.x, this.z), this.z, 0x3e6b3a, 10, 3, 0.15); SFX.poof(); if (Math.random() < 0.4) dropCoin(this.x, this.z); scene.remove(this.m); scene.remove(this.sh); } }
}

// ============================================================ KING CROAKUS
const boss = { x: 0, z: 104, y: 0, face: Math.PI, hp: 16, maxHp: 16, shield: false, shieldT: 0, hitCount: 0, hitCD: 0, shieldTads: [], state: 'sleep', t: 0, r: 2.2, flash: 0, h: 0, enraged: false, toX: 0, toZ: 0, fromX: 0, fromZ: 0, tongue: 0, tongueA: 0, tongueHit: false, hopsLeft: 0, dead: false, summoned: false };
let bossM, bossParts, warnCircle, warnLine, shockRing, bossSh;
function setupBoss() {
    bossM = clone('croakus', 0.02); bossM.scale.setScalar(1.25); scene.add(bossM);
    bossParts = { tongue: part(bossM, 'tongue'), backL: part(bossM, 'backLeg-1'), backR: part(bossM, 'backLeg1'), body: part(bossM, 'body'), crown: part(bossM, 'crown') };
    // the tongue: a long pink rope from his mouth (stretched by scaling)
    const tg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 1, 10), new THREE.MeshToonMaterial({ color: 0xff6f91, gradientMap: gradientMap() }));
    tg.geometry.rotateX(Math.PI / 2); tg.geometry.translate(0, 0, 0.5); tg.visible = false; scene.add(tg); boss.tongueMesh = tg;
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.38, 12, 10), new THREE.MeshToonMaterial({ color: 0xff4f7b, gradientMap: gradientMap() })); tip.visible = false; scene.add(tip); boss.tipMesh = tip;
    warnCircle = new THREE.Mesh(new THREE.RingGeometry(0.1, 1, 48), new THREE.MeshBasicMaterial({ color: 0xff3030, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide }));
    warnCircle.rotation.x = -Math.PI / 2; warnCircle.visible = false; scene.add(warnCircle);
    warnLine = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0xff3030, transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide }));
    warnLine.geometry.rotateX(-Math.PI / 2); warnLine.geometry.translate(0, 0, 0.5); warnLine.visible = false; scene.add(warnLine);
    shockRing = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 64), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
    shockRing.rotation.x = -Math.PI / 2; scene.add(shockRing);
    bossSh = blobShadow(3.2);
    const bub = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.MeshPhongMaterial({ color: 0x9be7ff, emissive: 0x2a6a8a, transparent: true, opacity: 0.28, shininess: 120, depthWrite: false, side: THREE.DoubleSide }));
    bub.visible = false; bub.renderOrder = 5; scene.add(bub); boss.bubble = bub;
}
const SLAM_R = 4.2, TONGUE_LEN = 13;
function bossUpdate(dt) {
    const B = boss; B.t -= dt; B.flash -= dt; B.hitCD -= dt;
    if (B.shield) {
        B.shieldT += dt;
        if (B.shieldTads.every((m) => m.dead) || B.shieldT > 25) {
            B.shield = false; SFX.poof(); shake = 0.3;
            puff(B.x, B.y + 2.5, B.z, 0x9be7ff, 30, 8, 0.2, 0.7, true); pop('SHIELD DOWN!', B.x, B.y + 5.5, B.z, '#9be7ff', 30); banner('SHIELD DOWN!', 'Get him!', 1.6);
        }
    }
    const dx = hero.x - B.x, dz = hero.z - B.z, want = Math.atan2(dx, dz);
    const turn = (rate) => { B.face += clamp(angDiff(B.face, want), -rate * dt, rate * dt); };
    if (B.state === 'sleep') return;
    if (B.state === 'intro') { if (B.t <= 0) { B.state = 'idle'; B.t = 1.2; } return; }
    if (B.state !== 'air' && B.h > 0) B.h = Math.max(0, B.h - dt * 12);     // (never stuck up in the air)
    if (B.state === 'idle') {
        turn(2.5);
        if (B.t <= 0) {
            const r = Math.random();
            if (r < 0.5 || Math.hypot(dx, dz) > TONGUE_LEN - 1) { B.state = 'crouch'; B.t = 0.6; B.hopsLeft = B.enraged ? 2 : 1; }
            else { B.state = 'aim'; B.t = B.enraged ? 1.0 : 1.3; B.tongueA = B.face; }
        }
    } else if (B.state === 'crouch') {
        if (B.t <= 0) {
            B.state = 'air'; B.t = B.enraged ? 0.95 : 1.15; B.air = B.t;
            B.fromX = B.x; B.fromZ = B.z;
            const lead = 0.5; B.toX = hero.x + (hero.vx || 0) * lead; B.toZ = hero.z + (hero.vz || 0) * lead;
            const c = W.ROOMS.arena, cd = Math.hypot(B.toX - c.x, B.toZ - c.z), maxR = c.r - 3.2;
            if (cd > maxR) { B.toX = c.x + (B.toX - c.x) / cd * maxR; B.toZ = c.z + (B.toZ - c.z) / cd * maxR; }
            warnCircle.visible = true; SFX.croak();
        }
    } else if (B.state === 'air') {
        const k = 1 - B.t / B.air;
        B.x = B.fromX + (B.toX - B.fromX) * k; B.z = B.fromZ + (B.toZ - B.fromZ) * k; B.h = Math.sin(k * Math.PI) * 6;
        B.face += clamp(angDiff(B.face, want), -3 * dt, 3 * dt);
        if (B.t <= 0) {      // SLAM!
            B.h = 0; B.x = B.toX; B.z = B.toZ; warnCircle.visible = false; shake = 0.6; SFX.slam();
            shockRing.position.set(B.x, surfY(B.x, B.z) + 0.08, B.z); shockRing.userData.t = 0;
            if (W.inSwamp(B.x, B.z)) { splash(B.x, B.z, 40, 9); for (let i = 0; i < 4; i++) setTimeout(() => ripple(B.x, B.z, 3 + i * 1.5, 1.4), i * 150); } else puff(B.x, W.groundY(B.x, B.z) + 0.3, B.z, 0xb8a890, 30, 7, 0.35, 0.7);
            if (Math.hypot(hero.x - B.x, hero.z - B.z) < SLAM_R && hero.y - Math.max(W.groundY(hero.x, hero.z), W.solidTop(hero.x, hero.z, 0.4)) < 0.5) hurtHero(1, B.x, B.z, 12);     // (in the air? the slam MISSES you)
            B.hopsLeft--; B.state = B.hopsLeft > 0 ? 'crouch' : 'idle'; B.t = B.hopsLeft > 0 ? 0.6 : 2.0;      // long rest after landing = your chance to hit him
        }
    } else if (B.state === 'aim') {
        turn(1.2); B.tongueA = B.face; warnLine.visible = true;
        if (B.t <= 0) { B.state = 'tongue'; B.tongue = 0; B.tongueHit = false; B.t = 1.0; warnLine.visible = false; beep(300, 0.2, 'sine', 0.1, 400); }
    } else if (B.state === 'tongue') {
        const k = 1 - B.t / 1.0; B.tongue = (k < 0.35 ? k / 0.35 : Math.max(0, 1 - (k - 0.45) / 0.55)) * TONGUE_LEN;
        // the tip hurts. (Step out of the line!)
        const tx = B.x + Math.sin(B.tongueA) * (B.tongue + 2.4), tz = B.z + Math.cos(B.tongueA) * (B.tongue + 2.4);
        const ax = B.x + Math.sin(B.tongueA) * 2.4, az = B.z + Math.cos(B.tongueA) * 2.4;
        if (!B.tongueHit && segDist(hero.x, hero.z, ax, az, tx, tz) < 0.9) { B.tongueHit = true; hurtHero(1, tx, tz, 10); }
        if (B.t <= 0) { B.tongue = 0; B.state = 'idle'; B.t = 1.8; }
    } else if (B.state === 'summon') {
        turn(2);
        if (B.t <= 0) {
            B.summoned = true; B.state = 'idle'; B.t = 1.5; SFX.croak();
            for (let i = 0; i < 5; i++) { const a = B.face + (i - 2) * 0.45; monsters.push(new Tadpolly(B.x + Math.sin(a) * 3.4, B.z + Math.cos(a) * 3.4)); }
            pop('BABIES!', B.x, 5, B.z, '#b6ff9e', 26);
            setTimeout(() => { if (!B.dead) B.summoned = false; }, 14000);       // he'll do it again later
        }
    }
}
function bossDraw(t) {
    const B = boss;
    // he stands ON his rock (not sunk inside it): the ground under him = the ground, or the top of the rock
    const baseY = Math.max(W.groundY(B.x, B.z), W.solidTop(B.x, B.z, 1.2));
    B.y = B.y === undefined || B.y === 0 ? baseY : B.y + (baseY - B.y) * Math.min(1, B.state === 'air' ? 0.15 : 0.5);
    const crouch = B.state === 'crouch' ? 1 - B.t / 0.6 : 0, breathe = Math.sin(t * 2.4) * 0.03;
    bossM.position.set(B.x, B.y + B.h, B.z); bossM.rotation.y = B.face;
    const sy = 1.25 * (1 - crouch * 0.18 + breathe + (B.state === 'air' ? 0.12 : 0)), sxz = 1.25 * (1 + crouch * 0.1 - breathe * 0.5);
    bossM.scale.set(sxz, sy, sxz);
    if (B.state === 'sleep') { bossM.scale.y = 1.25 * (1 + Math.sin(t * 1.2) * 0.04); if (Math.random() < 0.01) pop('Z', B.x + 1.5, 4.5, B.z, '#cfe3ff', 20); }
    tint(bossM, B.flash > 0, B.enraged ? 0x8ab84a : null);
    B.bubble.visible = B.shield && !B.dead;
    if (B.bubble.visible) { const w = 1 + Math.sin(t * 5) * 0.03; B.bubble.position.set(B.x, B.y + B.h + 2.2, B.z); B.bubble.scale.set(4.2 * w, 3.6 / w, 4.2 * w); B.bubble.material.opacity = 0.22 + Math.sin(t * 7) * 0.06; }
    // tongue
    const show = B.state === 'tongue' && B.tongue > 0.1;
    B.tongueMesh.visible = B.tipMesh.visible = show;
    if (show) {
        const ox = B.x + Math.sin(B.tongueA) * 2.4, oz = B.z + Math.cos(B.tongueA) * 2.4, oy = B.y + 1.3;
        B.tongueMesh.position.set(ox, oy, oz); B.tongueMesh.rotation.y = B.tongueA; B.tongueMesh.scale.set(1, 1, B.tongue);
        B.tipMesh.position.set(ox + Math.sin(B.tongueA) * B.tongue, oy, oz + Math.cos(B.tongueA) * B.tongue);
    }
    if (warnLine.visible) {
        const ox = B.x + Math.sin(B.tongueA) * 2.4, oz = B.z + Math.cos(B.tongueA) * 2.4;
        warnLine.position.set(ox, surfY(ox, oz) + 0.07, oz); warnLine.rotation.y = B.tongueA; warnLine.scale.set(1.6, 1, TONGUE_LEN + 0.5);
        warnLine.material.opacity = 0.3 + Math.abs(Math.sin(t * 14)) * 0.3;
    }
    if (warnCircle.visible) { warnCircle.position.set(B.toX, surfY(B.toX, B.toZ) + 0.06, B.toZ); warnCircle.scale.setScalar(SLAM_R); warnCircle.material.opacity = 0.3 + Math.abs(Math.sin(t * 12)) * 0.3; }
    if (shockRing.userData.t !== undefined) {
        const k = (shockRing.userData.t += 1 / 60) / 0.5; shockRing.scale.setScalar(1 + k * SLAM_R * 1.3); shockRing.material.opacity = Math.max(0, 0.8 - k * 0.8);
        if (k >= 1) shockRing.userData.t = undefined;
    }
    const k = 1 - Math.min(1, B.h / 8); setShadow(bossSh, B.x, B.z, 0.5 + k * 0.5); bossSh.scale.setScalar(0.6 + k * 0.4);
}
function raiseShield() {
    const B = boss; B.shield = true; B.shieldT = 0; SFX.croak(); shake = 0.4;
    banner('AMPHIBIAN SHIELD!', 'Beat the tadpoles to break it!', 2.4);
    B.shieldTads = [];
    for (let i = 0; i < 4; i++) { const a = B.face + (i - 1.5) * 0.55; const t = new Tadpolly(B.x + Math.sin(a) * 3.4, B.z + Math.cos(a) * 3.4); monsters.push(t); B.shieldTads.push(t); splash(t.x, t.z, 8, 3); }
    if (B.state !== 'air') { B.state = 'idle'; B.t = 1.0; }
}
function bossHit(n, a) {
    const B = boss;
    if (B.state === 'sleep' || B.state === 'air' || B.dead) return false;
    if (B.shield) {         // BONK - the bubble shrugs it off
        if (B.hitCD <= 0) { B.hitCD = 0.35; pop('SHIELDED!', B.x, B.y + 4.6, B.z, '#9be7ff', 26); beep(900, 0.12, 'triangle', 0.06, -200); }
        return false;
    }
    B.hp -= n; B.flash = 0.15; pop(n > 1 ? 'BONK!!' : 'BONK!', B.x, B.y + 4, B.z, '#ffe066', 28);
    if (!B.enraged && B.hp <= B.maxHp / 2) { B.enraged = true; pop('HE\'S MAD!', B.x, B.y + 5.2, B.z, '#ff8fa3', 30); SFX.croak(); }
    if (B.hp <= 0) { bossDie(); return true; }
    if (n >= 1 && B.hitCD <= 0 && game.rematch) { B.hitCD = 0.25; if (++B.hitCount >= 3) { B.hitCount = 0; raiseShield(); } }     // AMPHIBIAN SHIELD = the REMATCH only (the first fight is the easy one)
    return true;
}
function bossDie() {
    const B = boss; B.dead = true; B.state = 'dead';
    for (let i = 0; i < 4; i++) setTimeout(() => puff(B.x + rand(-2, 2), B.y + rand(1, 3), B.z + rand(-2, 2), [0x4caf50, 0xffd23f, 0xffffff][i % 3], 25, 6, 0.35, 0.9, i % 2 === 1), i * 180);
    setTimeout(() => { scene.remove(bossM); scene.remove(bossSh); for (let i = 0; i < 15; i++) dropCoin(B.x, B.z); }, 700);
    B.shield = false; if (B.bubble) B.bubble.visible = false;
    for (const m of monsters) if (!m.dead && m instanceof Tadpolly) m.takeHit(99, 0);
    SFX.win(); banner('YOU BEAT KING CROAKUS!', 'Grab your coins!');
    game.grab = 5.0;
}

// ============================================================ helpers: moving + collision + hurting
function segDist(px, pz, ax, az, bx, bz) { const vx = bx - ax, vz = bz - az, t = clamp(((px - ax) * vx + (pz - az) * vz) / (vx * vx + vz * vz), 0, 1); return Math.hypot(px - ax - vx * t, pz - az - vz * t); }
function move(o, dx, dz) {
    const r = o.r || 0.4;
    const above = o === hero ? hero.y : -1e9;           // (the hero can JUMP over things)
    const solid = o !== boss && !W.solidHit(o.x, o.z, r * 0.8, above);     // (already stuck inside one? then let them walk out)
    const ok = (x, z) => W.sdWalk(x, z) < -r && !(solid && W.solidHit(x, z, r * 0.8, above)) && !(gateClosed() && W.gateDist(x, z).d < r + 0.4) && !(o !== hero && game.bossWoke && W.sdWalk(x, z) > -r);
    if (ok(o.x + dx, o.z + dz)) { o.x += dx; o.z += dz; return; }
    if (ok(o.x + dx, o.z)) { o.x += dx; return; }
    if (ok(o.x, o.z + dz)) { o.z += dz; }
}
function hurtHero(n, fx, fz, push = 8) {
    if (hero.inv > 0 || game.over) return;
    hero.hp -= n; hero.inv = 1.1; SFX.hurt(); shake = Math.max(shake, 0.25);
    const a = Math.atan2(hero.x - fx, hero.z - fz); hero.kx = Math.sin(a) * push; hero.kz = Math.cos(a) * push;
    pop('-' + (n === 0.5 ? '½' : n), hero.x, hero.y + 2, hero.z, '#ff6b6b', 24);
    if (hero.hp <= 0) lose();
}
function tint(root, white, body = null) {
    root.traverse((o) => {
        if (!o.isMesh || !o.material || !(o.material.isMeshToonMaterial || o.material.isMeshStandardMaterial)) return;
        if (o.userData.base === undefined) o.userData.base = o.material.color.getHex();
        if (body && o.material.name === 'frog') o.material.color.setHex(body); else o.material.color.setHex(o.userData.base);
        o.material.emissive.setHex(white ? 0xffffff : o.userData.emis ?? (o.userData.emis = o.material.emissive.getHex()));
    });
}

// ============================================================ the GAME
const game = { started: false, over: false, grab: 0, gateOpen: false, gateY: 0, bossWoke: false, time: 0 };
let shake = 0;
const gateClosed = () => !game.gateOpen || (game.bossWoke && !boss.dead);
function banner(title, sub = '', time = 3) {
    const b = document.getElementById('banner'); b.innerHTML = `<b>${title}</b>${sub ? `<small>${sub}</small>` : ''}`; b.classList.add('on');
    clearTimeout(banner.t); banner.t = setTimeout(() => b.classList.remove('on'), time * 1000);
}
function spawnMonsters() {
    const spots = [[0, 14], [-8, 28], [7, 26], [-4, 35], [9, 34], [-12, 30], [24, 55], [38, 54], [40, 70], [26, 68], [-21, 41]];
    for (const [x, z] of spots) if (W.sdWalk(x, z) < -0.6) { const g = new Glooblet(x, z); if (monsters.length % 2 === 1) { g.lurk = 'ceil'; g.ceil = W.groundY(x, z) + 5.5; } monsters.push(g); }
}
function chests() {
    const out = [];
    const wood = new THREE.MeshToonMaterial({ color: 0x8a5a2a, gradientMap: gradientMap() }), gold = new THREE.MeshToonMaterial({ color: 0xffd23f, gradientMap: gradientMap() });
    for (const [x, z, n] of [[-22, 41.5, 12], [W.ISLAND.x, W.ISLAND.z, 15]]) {
        const g = new THREE.Group(), y = W.groundY(x, z);
        const box = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.6, 0.75), wood); box.position.y = 0.3; g.add(box);
        const lid = new THREE.Group(); lid.position.set(0, 0.6, -0.37); g.add(lid);
        const lm = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.37, 1.1, 12, 1, false, 0, Math.PI), wood); lm.rotation.z = Math.PI / 2; lm.position.z = 0.37; lid.add(lm);
        const band = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.64, 0.78), gold); band.position.y = 0.3; g.add(band);
        g.position.set(x, y, z); g.rotation.y = Math.atan2(-x + 34, -z + 60); scene.add(g); toonify(g, { outline: 0.02 });
        out.push({ x, z, n, g, lid, open: false });
    }
    return out;
}
let CHESTS = [];
const monstersLeft = () => monsters.filter((m) => !m.dead && m instanceof Glooblet).length;

function heroUpdate(dt) {
    const H = hero;
    // move relative to the camera
    let ix = 0, iz = 0;
    if (down('a', 'arrowleft')) ix -= 1; if (down('d', 'arrowright')) ix += 1;
    if (down('w', 'arrowup')) iz += 1; if (down('s', 'arrowdown')) iz -= 1;
    if (stick.id !== null) { ix += stick.dx; iz -= stick.dy; }
    const len = Math.hypot(ix, iz); if (len > 1) { ix /= len; iz /= len; }
    if (len > 0.1) moveGoal = null;          // (using the keys/stick cancels a click-walk)
    if (down('q')) camYaw += 1.8 * dt; if (down('e')) camYaw -= 1.8 * dt;
    const fwdX = Math.sin(camYaw), fwdZ = Math.cos(camYaw), rx = -fwdZ, rz = fwdX;
    let mx = fwdX * iz + rx * ix, mz = fwdZ * iz + rz * ix;      // (right is right now: it used to be backwards)
    if (moveGoal) {
        const G = moveGoal; G.t += dt;
        if (G.target) { if (G.target.dead) moveGoal = null; else { G.x = G.target.x; G.z = G.target.z; } }
        if (moveGoal) {
            const dx = G.x - H.x, dz = G.z - H.z, d = Math.hypot(dx, dz), reach = G.target ? (G.target.r || 0.5) + 1.6 : 0.25;
            if (d <= reach) { if (G.target) { H.face = Math.atan2(dx, dz); hit[' '] = true; } moveGoal = null; }
            else if (G.t > 6) moveGoal = null;                         // (can't get there? give up)
            else { mx = dx / d; mz = dz / d; }
        }
    }
    const wading = W.inSwamp(H.x, H.z);
    const speed = 5.6 * (H.swing > 0 ? 0.55 : 1) * (wading ? 0.85 : 1);
    H.moving = Math.hypot(mx, mz) > 0.15;
    // DODGE ROLL (SHIFT / K / the ROLL button): a quick roll you can't be hurt during
    H.rollCD -= dt;
    if (tapped('shift', 'k') && H.rollCD <= 0 && H.roll <= 0) {
        H.roll = 0.42; H.rollCD = 0.75; H.swing = 0;
        H.rollA = H.moving ? Math.atan2(mx, mz) : H.face; H.face = H.rollA;
        beep(240, 0.14, 'sine', 0.06, 260); wading ? splash(H.x, H.z, 10, 3) : puff(H.x, H.y + 0.2, H.z, 0xb8a890, 8, 2.5, 0.16, 0.5);
    }
    if (H.roll > 0) {
        H.roll -= dt; H.inv = Math.max(H.inv, 0.06);
        move(H, Math.sin(H.rollA) * 12.5 * (wading ? 0.85 : 1) * dt, Math.cos(H.rollA) * 12.5 * (wading ? 0.85 : 1) * dt);
        if (wading && Math.random() < 0.5) ripple(H.x, H.z, 0.7, 0.7);
    }
    if (wading && H.moving) { H.rippleT -= dt; if (H.rippleT <= 0) { H.rippleT = 0.22; ripple(H.x, H.z, 0.8); if (Math.random() < 0.35) puff(H.x, W.SWAMP_Y + 0.1, H.z, 0xd8e6b0, 2, 1.5, 0.07, 0.35); } }
    if (H.moving) { const want = Math.atan2(mx, mz); if (H.swing <= 0) H.face += angDiff(H.face, want) * Math.min(1, dt * 14); H.walk += dt * Math.hypot(mx, mz); }
    const ox = H.x, oz = H.z;
    move(H, (mx * speed + H.kx) * dt, (mz * speed + H.kz) * dt);
    H.vx = (H.x - ox) / dt; H.vz = (H.z - oz) / dt;
    H.kx *= Math.exp(-9 * dt); H.kz *= Math.exp(-9 * dt);
    // JUMP (C): over rocks + logs, or up ONTO them
    const base = Math.max(W.groundY(H.x, H.z), W.solidTop(H.x, H.z, H.r || 0.4));
    if (H.air === undefined) { H.air = false; H.vy = 0; H.y = base; }
    if (tapped('c') && !H.air && H.roll <= 0) { H.air = true; H.vy = 7.8; beep(330, 0.16, 'sine', 0.06, 380); if (wading) splash(H.x, H.z, 8, 2.5); }
    if (!H.air && base < H.y - 0.08) { H.air = true; H.vy = 0; }        // stepped off a log
    if (H.air) {
        H.vy -= 22 * dt; H.y += H.vy * dt;
        if (H.y <= base) { H.y = base; H.air = false; H.vy = 0; H.landT = 0.18; wading ? splash(H.x, H.z, 8, 2.5) : puff(H.x, H.y + 0.1, H.z, 0xb8a890, 6, 2, 0.12, 0.4); }
    } else H.y = base;
    H.landT = (H.landT || 0) - dt;
    H.inv -= dt; H.swingCD -= dt;
    // SWORD
    if (tapped(' ', 'j') && H.swingCD <= 0 && H.roll <= 0) { H.swing = 0.26; H.swingCD = 0.34; H.hits = new Set(); SFX.swing(); }
    if (H.swing > 0) {
        H.swing -= dt;
        const reach = 2.1, arc = 2.2;
        const tryHit = (o, r, fn) => {
            H.hits = H.hits || new Set(); if (H.hits.has(o)) return;
            const d = Math.hypot(o.x - H.x, o.z - H.z); if (d - r > reach) return;
            const a = Math.atan2(o.x - H.x, o.z - H.z);
            if (Math.abs(angDiff(H.face, a)) > arc / 2 + Math.atan2(r, Math.max(d, 0.1)) && d > r + 0.5) return;
            H.hits.add(o); if (fn(a) !== false) { SFX.hit(); puff(o.x - Math.sin(a) * r * 0.6, H.y + 0.9, o.z - Math.cos(a) * r * 0.6, 0xffffff, 6, 3, 0.08, 0.3, true); }
        };
        for (const m of monsters) if (!m.dead && !m.lurk) tryHit(m, m.r, (a) => m.takeHit(1, a));
        if (!boss.dead && game.bossWoke) tryHit(boss, boss.r, (a) => bossHit(1, a));
        for (const c of CHESTS) if (!c.open) tryHit(c, 0.6, () => openChest(c));
    }
    // walk into a chest = open it too
    for (const c of CHESTS) if (!c.open && Math.hypot(c.x - H.x, c.z - H.z) < 1.3) openChest(c);
}
function openChest(c) { c.open = true; SFX.coin(); pop('TREASURE!', c.x, 2, c.z, '#ffe066', 26); for (let i = 0; i < c.n; i++) setTimeout(() => dropCoin(c.x, c.z), i * 50); }
function heroDraw(t) {
    const H = hero, P = heroParts;
    heroM.position.set(H.x, H.y, H.z); heroM.rotation.y = H.face;
    heroM.visible = !(H.inv > 0 && Math.floor(t * 16) % 2 === 0);
    H.walkBlend = (H.walkBlend || 0) + ((H.moving ? 1 : 0) - (H.walkBlend || 0)) * Math.min(1, (1 / 60) * 10);   // ease in + out of walking
    const wb = H.walkBlend, ph = H.walk * 8.5, sw = Math.sin(ph) * wb, bob = Math.abs(Math.sin(ph)) * 0.035 * wb + Math.sin(t * 2) * 0.008 * (1 - wb);
    P.hips.position.y = P.hipsY + bob;
    P.legL.rotation.x = sw * 0.5; P.legR.rotation.x = -sw * 0.5;
    if (H.air) { P.legL.rotation.x = -0.7; P.legR.rotation.x = 0.35; }          // tuck the legs in a JUMP
    P.armL.rotation.set(-sw * 0.4, 0, 0.06);
    if (H.swing > 0) {       // the sword swing: wind up -> big slash across
        const k = 1 - H.swing / 0.26, e = k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k);     // smooth in, smooth out
        P.armR.rotation.order = 'YXZ';
        P.armR.rotation.set(-1.35, 1.3 - e * 2.6, 0);           // arm up in front, then sweeps across
        P.hips.rotation.y = 0.35 - e * 0.7;
    } else { P.armR.rotation.order = 'YXZ'; P.armR.rotation.set(sw * 0.4 - 0.12, 0, 0); P.hips.rotation.y *= 0.8; }
    P.head.rotation.z = Math.sin(t * 1.3) * 0.03;
    if (H.roll > 0) {
        const k = 1 - H.roll / 0.42;
        P.hips.rotation.set(k * Math.PI * 2, 0, 0); P.hips.position.y = P.hipsY * (0.75 + 0.25 * Math.abs(Math.cos(k * Math.PI))) + Math.sin(k * Math.PI) * 0.25;
        P.legL.rotation.x = P.legR.rotation.x = -1.2 * Math.sin(k * Math.PI); P.armL.rotation.x = P.armR.rotation.x = -1.0 * Math.sin(k * Math.PI);
        heroM.visible = true;
    } else P.hips.rotation.x = 0;
    setShadow(heroShadow, H.x, H.z);
}
function dogUpdate(dt) {
    const D = dog, H = hero;
    const behindX = H.x - Math.sin(H.face) * 1.3 + Math.cos(H.face) * 0.9, behindZ = H.z - Math.cos(H.face) * 1.3 - Math.sin(H.face) * 0.9;
    let tx = behindX, tz = behindZ;
    // FIRE! breathe at the nearest monster (or straight ahead)
    D.fireCD -= dt;
    if (tapped('f') && D.fireCD <= 0) { D.fireT = 1.1; D.fireCD = 2.2; SFX.fire(); }
    let target = null, best = 9;
    for (const m of monsters) if (!m.dead && !m.lurk) { const d = Math.hypot(m.x - D.x, m.z - D.z); if (d < best) { best = d; target = m; } }
    if (game.bossWoke && !boss.dead && boss.state !== 'air') { const d = Math.hypot(boss.x - D.x, boss.z - D.z) - boss.r; if (d < best) { best = d; target = boss; } }
    if (D.fireT > 0) {
        D.fireT -= dt;
        if (target) D.face += angDiff(D.face, Math.atan2(target.x - D.x, target.z - D.z)) * Math.min(1, dt * 10);
        const fx = Math.sin(D.face), fz = Math.cos(D.face), hx = D.x + fx * 0.55, hz = D.z + fz * 0.55, hy = D.y + 0.45;
        for (let i = 0; i < 3; i++) {
            const m = new THREE.Mesh(fxGeo, new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xff9f1c, 0xff5e3a][i], transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
            m.position.set(hx, hy, hz); m.scale.setScalar(rand(0.12, 0.22)); scene.add(m);
            const s = rand(7, 10), sp = rand(-0.25, 0.25);
            FX.push({ m, vx: Math.sin(D.face + sp) * s, vy: rand(-0.3, 1.2), vz: Math.cos(D.face + sp) * s, life: 0.45, t: 0, grav: -2 });
        }
        D.burn = (D.burn || 0) - dt;
        if (D.burn <= 0) {
            D.burn = 0.18;
            const hitIt = (o, r) => { const d = Math.hypot(o.x - D.x, o.z - D.z) - r; const a = Math.atan2(o.x - D.x, o.z - D.z); return d < 4.2 && Math.abs(angDiff(D.face, a)) < 0.5; };
            for (const m of monsters) if (!m.dead && !m.lurk && hitIt(m, m.r)) { m.takeHit(1, Math.atan2(m.x - D.x, m.z - D.z)); pop('HOT!', m.x, 1.3 + W.groundY(m.x, m.z), m.z, '#ffb347', 18); }
            if (game.bossWoke && !boss.dead && hitIt(boss, boss.r)) bossHit(1, 0);
        }
        tx = D.x; tz = D.z;
    }
    const d = Math.hypot(tx - D.x, tz - D.z);
    D.moving = d > 0.35 && D.fireT <= 0;
    if (D.moving) {
        const sp = Math.min(d * 3.2, 7.5), a = Math.atan2(tx - D.x, tz - D.z);
        D.face += angDiff(D.face, a) * Math.min(1, dt * 10);
        D.r = 0.3; move(D, Math.sin(a) * sp * dt, Math.cos(a) * sp * dt); D.walk += dt * sp;
        if (W.inSwamp(D.x, D.z) && Math.random() < dt * 5) ripple(D.x, D.z, 0.6);
    }
    if (Math.hypot(H.x - D.x, H.z - D.z) > 12) { D.x = behindX; D.z = behindZ; }      // lost? catch up
    D.y = W.groundY(D.x, D.z);
}
function dogDraw(t) {
    const D = dog, P = dogParts;
    dogM.position.set(D.x, D.y + (D.moving ? Math.abs(Math.sin(D.walk * 4)) * 0.05 : 0), D.z); dogM.rotation.y = D.face;
    const sw = D.moving ? Math.sin(D.walk * 4) : 0;
    P.legs.forEach((l, i) => { if (l) l.rotation.x = sw * 0.8 * (i === 0 || i === 3 ? 1 : -1); });
    if (P.tail) P.tail.rotation.y = Math.sin(t * (D.moving ? 14 : 8)) * 0.5;
    if (P.head) P.head.rotation.x = D.fireT > 0 ? -0.25 : Math.sin(t * 2.2) * 0.04;
    // the little FLAME on his tail (+ the light it gives off)
    P.tailTip.getWorldPosition(dogFlame.position);
    dogFlame.scale.setScalar(0.11 + Math.sin(t * 20) * 0.02);
    dogLight.position.copy(dogFlame.position); dogLight.intensity = 3 + Math.sin(t * 17) * 0.6;
    if (Math.random() < 0.3) puff(dogFlame.position.x, dogFlame.position.y + 0.05, dogFlame.position.z, Math.random() < 0.5 ? 0xffd23f : 0xff7a1a, 1, 0.6, 0.06, 0.35, true);
    setShadow(dogShadow, D.x, D.z, 0.8);
}
let heroShadow, dogShadow;

// ---------- the camera: behind you, a bit above, never inside a wall ----------
const camPos = new THREE.Vector3(0, 6, -8);
function updateCamera(dt) {
    const H = hero;
    let dist = window.__camDist || 7.5, height = 1.2;
    if (game.bossWoke && !boss.dead) { dist = 11; height = 1.6; }
    const cx = H.x - Math.sin(camYaw) * dist * Math.cos(camPitch), cz = H.z - Math.cos(camYaw) * dist * Math.cos(camPitch);
    let cy = H.y + height + Math.sin(camPitch) * dist;
    // pull in if a wall is in the way
    let px = cx, pz = cz;
    for (let k = 1; k >= 0.2; k -= 0.1) {
        px = H.x + (cx - H.x) * k; pz = H.z + (cz - H.z) * k;
        if (W.groundY(px, pz) < cy - 0.8) break;
    }
    cy = Math.max(cy, W.groundY(px, pz) + 1.2);
    camPos.lerp(new THREE.Vector3(px, cy, pz), 1 - Math.exp(-dt * 8));
    camera.position.copy(camPos);
    if (shake > 0) { camera.position.x += rand(-1, 1) * shake * 0.5; camera.position.y += rand(-1, 1) * shake * 0.5; shake = Math.max(0, shake - dt * 1.5); }
    camera.lookAt(H.x, H.y + 1.2, H.z);
    // gently swing the camera around behind you while you run
    if (H.moving && stick.id === null && !mouseDrag && look.id === null && !down('q', 'e')) camYaw += angDiff(camYaw, H.face) * dt * 0.6;
}

// ---------- HUD ----------
function hud() {
    let s = '';
    for (let i = 0; i < hero.maxHp; i++) s += `<i class="${hero.hp >= i + 1 ? 'h' : hero.hp > i ? 'h half' : 'h e'}"></i>`;      // (half hearts too)
    document.getElementById('hearts').innerHTML = s;
    document.getElementById('coins').textContent = hero.coins;
    const left = monstersLeft();
    let goal = game.gateOpen ? (game.bossWoke ? (boss.dead ? 'You did it!' : boss.shield ? 'Beat the tadpoles to break his AMPHIBIAN SHIELD!' : 'Defeat KING CROAKUS!') : 'The Boss Gate is OPEN! Find it (past the lake).') : `Monsters left: ${left}`;
    if (game.grab > 0) goal = `GRAB YOUR COINS! ${Math.ceil(game.grab)}`;
    document.getElementById('goal').textContent = goal;
    const bb = document.getElementById('bossbar');
    bb.classList.toggle('on', game.bossWoke && !boss.dead);
    document.getElementById('bossfill').style.width = Math.max(0, boss.hp / boss.maxHp * 100) + '%';
    document.getElementById('bossfill').style.background = boss.shield ? '#7fd3ff' : '';
    document.getElementById('bRoll').classList.toggle('cool', hero.rollCD > 0);
    document.getElementById('bFire').classList.toggle('cool', dog.fireCD > 0);
}

// ---------- the main loop ----------
let last = performance.now();
function frame(now, test) {
    if (game.paused) { last = now; for (const k in hit) delete hit[k]; render(); requestAnimationFrame(frame); return; }
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = Math.max(last, now);
    game.time += dt;
    if (game.started && !game.over) {
        heroUpdate(dt); dogUpdate(dt);
        for (const m of monsters) if (!m.dead) m.update(dt);
        for (let i = monsters.length - 1; i >= 0; i--) if (monsters[i].dead) monsters.splice(i, 1);
        // the GATE opens once every Glooblet is gone
        if (!game.gateOpen && monstersLeft() === 0) { game.gateOpen = true; SFX.gate(); banner('THE BOSS GATE IS OPEN!', 'Go past the lake...', 3.5); shake = 0.3; }
        // step into the pond arena = KING CROAKUS wakes up
        if (!game.bossWoke && Math.hypot(hero.x - W.ROOMS.arena.x, hero.z - W.ROOMS.arena.z) < W.ROOMS.arena.r - 4) {     // (wakes up whenever you get there: Raf's rule)
            game.gateOpen = true; game.bossWoke = true; boss.state = 'intro'; boss.t = 2.2; SFX.croak(); shake = 0.5; Music.play('boss');
            banner('KING CROAKUS', 'The giant frog king wakes up!', 2.6);
            const D = dog; if (Math.hypot(D.x - hero.x, D.z - hero.z) > 3) { D.x = hero.x - 1; D.z = hero.z - 1; }
        }
        if (game.bossWoke && !boss.dead) bossUpdate(dt);
        // coins: physics + magnet
        for (let i = coins.length - 1; i >= 0; i--) {
            const c = coins[i]; c.t += dt;
            const gy = W.groundY(c.x, c.z) + 0.35;
            const d = Math.hypot(hero.x - c.x, hero.z - c.z), magnet = (c.t > 0.5 && d < 3.2) || (game.grab > 0 && game.grab < 1.2);
            if (magnet) { const a = Math.atan2(hero.x - c.x, hero.z - c.z), s = game.grab > 0 && game.grab < 1.2 ? 22 : 11; c.vx = Math.sin(a) * s; c.vz = Math.cos(a) * s; }
            const nx = c.x + c.vx * dt, nz = c.z + c.vz * dt;
            if (W.sdWalk(nx, nz) < -0.15 || magnet) { c.x = nx; c.z = nz; } else { c.vx *= -0.4; c.vz *= -0.4; }
            c.vy -= 18 * dt; c.y += c.vy * dt; if (c.y < gy) { c.y = gy; c.vy = Math.abs(c.vy) > 2 ? -c.vy * 0.4 : 0; c.vx *= 0.85; c.vz *= 0.85; }
            c.m.position.set(c.x, c.y + Math.sin(game.time * 4 + i) * 0.06, c.z); c.m.rotation.y = game.time * 3 + i;
            if (c.t > 0.3 && Math.hypot(hero.x - c.x, hero.z - c.z) < 0.7) { hero.coins++; SFX.coin(); scene.remove(c.m); coins.splice(i, 1); }
        }
        // after Croakus: 5 seconds to grab your coins (then they fly to you), then the end
        if (game.grab > 0) { game.grab -= dt; if (game.grab <= 0) { for (const c of coins) { hero.coins++; scene.remove(c.m); } coins.length = 0; win(); } }
    }
    for (const k in hit) delete hit[k];
    // gate: sinks into the floor when open (and pops back up behind you during the fight)
    const wantY = gateClosed() ? 0 : -4.6; game.gateY += (wantY - game.gateY) * Math.min(1, 0.06 * 60 * (1 / 60) * 3);
    gate.position.y = W.groundY(gate.position.x, gate.position.z) + game.gateY;
    if (heroM) { heroDraw(game.time); dogDraw(game.time); for (const m of monsters) m.draw(); if (!boss.dead || boss.state === 'dead') { if (bossM && bossM.parent) bossDraw(game.time); } }
    waterMat.uniforms.t.value = game.time; decor.swampMat.uniforms.t.value = game.time;
    for (const m of decor.mist) { m.sp.position.x = m.x0 + Math.sin(game.time * m.s + m.a) * 2; m.sp.position.z = m.z0 + Math.cos(game.time * m.s * 0.7 + m.a) * 1.5; }
    if (Math.random() < dt * 2.5) { const A = W.ROOMS.arena, a = Math.random() * 6.28, r = Math.random() * (A.r - 2); const bx = A.x + Math.cos(a) * r, bz = A.z + Math.sin(a) * r; ripple(bx, bz, 0.4, 0.8); puff(bx, W.SWAMP_Y + 0.05, bz, 0xc8d890, 2, 0.8, 0.06, 0.4); }
    updateRipples(dt);
    if (goalRing) {
        goalRing.visible = !!moveGoal;
        if (moveGoal) {
            const T = moveGoal.target, over = T ? (T === boss ? 6.2 : 1.8) : 0.35, rad = T ? (T === boss ? 1.6 : 0.6) : 0.55;
            goalRing.position.set(moveGoal.x, surfY(moveGoal.x, moveGoal.z) + over + (T ? Math.sin(game.time * 4) * 0.1 : 0), moveGoal.z);
            goalRing.stars.forEach((sp, i) => {
                const a = game.time * 3 + i * Math.PI * 2 / 5, tw = 0.75 + 0.35 * Math.sin(game.time * 12 + i * 1.7);
                sp.position.set(Math.cos(a) * rad, Math.sin(game.time * 5 + i) * 0.08, Math.sin(a) * rad);
                sp.scale.setScalar((T === boss ? 0.6 : 0.34) * tw);
            });
        }
    }
    for (const f of decor.flicker) { const k = 0.8 + Math.sin(game.time * 13 + f.ph) * 0.12 + Math.sin(game.time * 31 + f.ph) * 0.08; f.L.intensity = f.base * k; f.fl.scale.setScalar(k); }
    updateFX(dt);
    if (heroM) updateCamera(dt);
    updatePops(dt);
    if (game.started) hud();
    if (test) return;                 // (the test robot steps the game by itself)
    render();
    requestAnimationFrame(frame);
}
// (for testing: run the game N frames fast, without drawing)
// GLOW: crystals, torches, fire and mushrooms softly bloom (like a real camera sees bright light)
var composer = null;      // (var: resize() may run before this line)
try {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), 0.55, 0.6, 0.72));
    composer.addPass(new OutputPass());
    composer.setSize(innerWidth, innerHeight);
} catch (_) { composer = null; }
function render() { if (composer) composer.render(); else renderer.render(scene, camera); }
window.__ff = (n) => { for (let i = 0; i < n; i++) frame(last + 1000 / 60, true); return game.time; };

function win() {
    game.over = true; Music.play('win');
    const e = document.getElementById('end'); e.querySelector('h2').textContent = 'KING CROAKUS IS BEATEN!';
    e.querySelector('p').textContent = `You found ${hero.coins} coins. This was a 3D TEST of the Deep Dungeon: what do you think?`;
    e.classList.add('on');
}
function lose() {
    game.over = true; Music.play('none');
    const e = document.getElementById('end'); e.querySelector('h2').textContent = 'OUCH! Try again?';
    e.querySelector('p').textContent = 'Tip: get OUT of the red circle, and step out of the red line!';
    e.classList.add('on');
}

// ---------- start ----------
(async () => {
    try { await loadModels(); } catch (err) { document.getElementById('loadmsg').textContent = 'Could not load the 3D models: ' + err; return; }
    heroM = clone('hero'); scene.add(heroM);
    heroParts = { hips: part(heroM, 'hips'), head: part(heroM, 'head'), armL: part(heroM, 'armL'), armR: part(heroM, 'armR'), legL: part(heroM, 'legL'), legR: part(heroM, 'legR') };
    heroParts.hipsY = heroParts.hips.position.y;
    dogM = clone('sparky', 0.008); scene.add(dogM);
    dogParts = { head: part(dogM, 'head'), tail: part(dogM, 'tail'), tailTip: part(dogM, 'tailTip'), legs: [0, 1, 2, 3].map((i) => part(dogM, 'leg' + i)) };
    dogFlame = new THREE.Mesh(fxGeo, new THREE.MeshBasicMaterial({ color: 0xffb347 })); scene.add(dogFlame);
    dogLight = new THREE.PointLight(0xff9f40, 3, 7, 1.8); scene.add(dogLight);
    heroShadow = blobShadow(0.5); dogShadow = blobShadow(0.4);
    hero.y = W.groundY(hero.x, hero.z); dog.y = W.groundY(dog.x, dog.z);
    setupBoss(); boss.y = W.groundY(boss.x, boss.z);
    spawnMonsters(); CHESTS = chests();
    for (const [x, z] of [[0, 9], [0, 12], [0, 15], [-17, 38.5], [-16, 37.8], [18, 44], [20, 46], [28.8, 60.2], [31, 61.5], [14, 76], [16, 74.5]]) dropCoin(x, z, true);
    camYaw = 0; camPos.set(hero.x, hero.y + 5, hero.z - 8);
    document.getElementById('loading').classList.add('done');
    window.READY = 1;
})();
document.getElementById('go').addEventListener('click', () => {
    try { AC = new (window.AudioContext || window.webkitAudioContext)(); Music.start(AC); Music.play('explore'); } catch (_) { }
    document.getElementById('title').classList.add('off'); game.started = true;
    banner('THE DEEP DUNGEON', 'Beat every monster to open the Boss Gate!', 3.5);
});
document.getElementById('again').addEventListener('click', () => location.reload());
requestAnimationFrame(frame);
// (for screenshots/tests)
// PAUSE: P / ESC / the pause button
function togglePause() {
    if (!game.started || game.over) return;
    game.paused = !game.paused;
    document.getElementById('paused').classList.toggle('on', game.paused);
    for (const k in keys) keys[k] = false;
    if (AC) { if (game.paused) AC.suspend(); else AC.resume(); }
}
document.getElementById('pauseBtn').addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); togglePause(); });
document.getElementById('paused').addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); togglePause(); });
window.__G = { game, hero, dog, boss, monsters, raiseShield, bossHit, hit, keys, clickAt, camYawGet: () => camYaw, camera, W, setYaw: (y, p) => { camYaw = y; if (p !== undefined) camPitch = p; }, start: () => document.getElementById('go').click(), coins };
