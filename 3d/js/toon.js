// Shared cartoon look: toon shading + dark outlines (inverted hull)
import * as THREE from 'three';
let grad;
export function gradientMap() {
    if (grad) return grad;
    const d = new Uint8Array([90, 90, 90, 255, 175, 175, 175, 255, 255, 255, 255, 255]);
    grad = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat);
    grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true;
    return grad;
}
export function toonify(root, { outline = 0.012, outlineColor = 0x2a1a12, soft = false } = {}) {
    const meshes = [];
    root.traverse((o) => { if (o.isMesh) meshes.push(o); });
    for (const m of meshes) {
        const old = m.material;
        const em = old.emissive && old.emissiveIntensity > 0 && (old.emissive.r + old.emissive.g + old.emissive.b) > 0;
        m.material = soft
            ? new THREE.MeshStandardMaterial({ color: old.color, roughness: Math.max(0.3, old.roughness ?? 0.7), metalness: 0, emissive: em ? old.emissive : 0x000000, emissiveIntensity: em ? old.emissiveIntensity * 0.6 : 0 })
            : new THREE.MeshToonMaterial({ color: old.color, gradientMap: gradientMap(), emissive: em ? old.emissive : 0x000000, emissiveIntensity: em ? old.emissiveIntensity * 0.6 : 0 });
        m.material.name = old.name; m.castShadow = true; m.receiveShadow = true;
        m.geometry.computeBoundingSphere();
        if (outline && m.geometry.boundingSphere.radius > 0.03 && !/mouth|grin/i.test(m.name)) {   // (no outline on mouths: it looked like a mustache)
            const ol = new THREE.Mesh(m.geometry, new THREE.ShaderMaterial({
                uniforms: { c: { value: new THREE.Color(outlineColor) }, w: { value: outline } },
                vertexShader: 'uniform float w; void main(){ vec3 p = position + normal * w; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }',
                fragmentShader: 'uniform vec3 c; void main(){ gl_FragColor = vec4(c,1.0); }',
                side: THREE.BackSide,
            }));
            ol.name = m.name + '_outline'; ol.raycast = () => {};
            m.add(ol);
        }
    }
    return root;
}
