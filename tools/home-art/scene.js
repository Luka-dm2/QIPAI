import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import * as F from './faces.js';

export function setup(W, H, pr = 2) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(pr); renderer.setSize(W, H); renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap;
  renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.03).texture;
  return { renderer, scene };
}
const MAXA = 8;
function tex(cv) { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = MAXA; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; }
function rrShape(w, h, r) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; }
function fitUV(g, w, h) { const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); uv.needsUpdate = true; }
function shadows(o) { o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; }

const BACK = {};
export function card(face, back) { // a slab with softly rounded edges; the printed faces sit just inside the edge
  const W = 2.5, H = 3.5, T = .075, R = .18, BV = .022, g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(rrShape(W - BV * 2, H - BV * 2, R - BV), { depth: T - BV * 2, bevelEnabled: true, bevelThickness: BV, bevelSize: BV, bevelSegments: 4, curveSegments: 12 }), new THREE.MeshStandardMaterial({ color: 0xF4F1EA, roughness: .55, envMapIntensity: .6 })); body.position.z = -T / 2 + BV; g.add(body);
  const fs = rrShape(W - BV * 2.2, H - BV * 2.2, R - BV), fg = new THREE.ShapeGeometry(fs, 12); fitUV(fg, W - BV * 2.2, H - BV * 2.2);
  const fm = new THREE.Mesh(fg, new THREE.MeshPhysicalMaterial({ map: tex(face), roughness: .6, metalness: 0, envMapIntensity: .45, clearcoat: .25, clearcoatRoughness: .35 })); fm.position.z = T / 2 + .0012; g.add(fm);
  const bk = back || (BACK.c || (BACK.c = F.cardBack()));
  const bm = new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ map: tex(bk), roughness: .7, envMapIntensity: .35 })); bm.rotation.y = Math.PI; bm.position.z = -T / 2 - .0012; g.add(bm);
  return shadows(g);
}
export function tile(face, o = {}) {
  const W = 2.4, H = 3.2, D = 1.45, R = .2, g = new THREE.Group();
  const ivory = new THREE.MeshPhysicalMaterial({ color: 0xF4EDDA, roughness: .34, clearcoat: .55, clearcoatRoughness: .25, envMapIntensity: .55 });
  const green = new THREE.MeshPhysicalMaterial({ color: o.back || 0x0A9A58, roughness: .3, clearcoat: .7, clearcoatRoughness: .2, envMapIntensity: .7 });
  const a = new THREE.Mesh(new RoundedBoxGeometry(W, H, D * .6, 8, R), ivory); a.position.z = D * .2; g.add(a);
  const b = new THREE.Mesh(new RoundedBoxGeometry(W, H, D * .5, 8, R), green); b.position.z = -D * .25; g.add(b);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(W * .9, H * .9), new THREE.MeshStandardMaterial({ map: tex(face), transparent: true, roughness: .6, envMapIntensity: .3 })); f.position.z = D * .5 + .003; g.add(f);
  shadows(g); f.castShadow = false; return g;
}
const GOLD = () => new THREE.MeshStandardMaterial({ color: 0xFFC53D, metalness: .92, roughness: .26, envMapIntensity: 2.6, emissive: 0x7A4300, emissiveIntensity: .55 });
export function ingot() { // 元宝: boat-shaped hull with swept-up ends and a round mound in the middle
  const g = new THREE.Group(), hull = new THREE.SphereGeometry(1, 72, 48), p = hull.attributes.position;
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const e = Math.abs(x), e2 = e * e;
    const lift = .78 * Math.pow(e, 2.6);                      // the two ends rise
    if (y > 0) y = y * .1 + lift; else y = y * .7 * (1 - .3 * e2) + lift * (1 - Math.min(1, -y * 1.6));
    p.setXYZ(i, x * 1.5, y, z * (.88 - .26 * e2)); }
  hull.computeVertexNormals(); const m = GOLD(); g.add(new THREE.Mesh(hull, m));
  const dome = new THREE.Mesh(new THREE.SphereGeometry(.56, 48, 32), m); dome.scale.set(1.08, .9, .92); dome.position.y = .12; g.add(dome);
  g.position.y = .7; const w = new THREE.Group(); w.add(g); return shadows(w);
}
export function coin() { // round coin with a square hole
  const s = new THREE.Shape(); s.absarc(0, 0, .56, 0, Math.PI * 2, false); const h = new THREE.Path(); const q = .17; h.moveTo(-q, -q); h.lineTo(-q, q); h.lineTo(q, q); h.lineTo(q, -q); h.closePath(); s.holes.push(h);
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .07, bevelEnabled: true, bevelThickness: .02, bevelSize: .02, bevelSegments: 3, curveSegments: 40 }), GOLD());
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.5, .035, 10, 60), GOLD()); rim.position.z = .09; const rim2 = new THREE.Mesh(new THREE.TorusGeometry(.26, .03, 10, 4), GOLD()); rim2.rotation.z = Math.PI / 4; rim2.position.z = .09;
  const g = new THREE.Group(); g.add(m, rim, rim2); return shadows(g);
}
export function chip(c1, c2) {
  const top = new THREE.MeshStandardMaterial({ map: tex(F.chipTop(c1, c2)), roughness: .45, envMapIntensity: .5 }), st = tex(F.chipSide(c1, c2)); st.wrapS = THREE.RepeatWrapping;
  const side = new THREE.MeshStandardMaterial({ map: st, roughness: .5, envMapIntensity: .5 });
  return shadows(new THREE.Mesh(new THREE.CylinderGeometry(.62, .62, .13, 64), [side, top, top]));
}
export function die() { // opposite faces add up to seven: +x 3 / -x 4, +y 1 / -y 6, +z 2 / -z 5
  const mats = [3, 4, 1, 6, 2, 5].map(n => new THREE.MeshPhysicalMaterial({ map: tex(F.dieFace(n)), roughness: .3, clearcoat: .5, clearcoatRoughness: .2, envMapIntensity: .5 }));
  return shadows(new THREE.Mesh(new RoundedBoxGeometry(1, 1, 1, 6, .16), mats));
}
export function lights(scene, o = {}) {
  const key = new THREE.DirectionalLight(o.key || 0xFFF4E2, o.keyI || 2.25); key.position.set(...(o.keyPos || [-4, 9, 7])); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.radius = o.soft || 9; key.shadow.blurSamples = 20; key.shadow.bias = -.0004; key.shadow.normalBias = .02;
  const c = key.shadow.camera; c.left = -9; c.right = 9; c.top = 9; c.bottom = -9; c.near = 1; c.far = 40; scene.add(key);
  const rim = new THREE.DirectionalLight(o.rim || 0xffffff, o.rimI || .9); rim.position.set(...(o.rimPos || [6, 4, -6])); scene.add(rim);
  const fill = new THREE.DirectionalLight(o.fill || 0xffffff, o.fillI || .5); fill.position.set(5, 2, 8); scene.add(fill);
  scene.add(new THREE.HemisphereLight(0xffffff, o.bounce || 0x888888, o.amb === undefined ? .92 : o.amb));
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: o.shadow === undefined ? .34 : o.shadow, color: o.shadowColor || 0x000000 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
}
export function place(o, x, y, z, rx = 0, ry = 0, rz = 0, s = 1) { o.position.set(x, y, z); o.rotation.set(rx, ry, rz, 'YXZ'); o.scale.setScalar(s); return o; }
export { THREE, F };
