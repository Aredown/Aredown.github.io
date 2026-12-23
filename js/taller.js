// Caja de herramientas para armar maquetas: materiales, cortes y piezas pequeñas.
// Las maquetas reciben este módulo como "k". Medidas: una persona a escala mide 0.3.
import * as T from '../lib/three.min.js';
export { T };

/* ---------- azar con semilla: cada maqueta sale siempre igual ---------- */
export function azar(semilla = 7) {
  let a = semilla >>> 0;
  return (min = 0, max = 1) => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return min + (((t ^ (t >>> 14)) >>> 0) / 4294967296) * (max - min);
  };
}

/* ---------- texturas dibujadas ---------- */
let nitidez = 1; // 1 en computadora, 0.5 en teléfonos lentos
let filtro = 4;
export const ajustes = (n, f) => { nitidez = n; filtro = f; };

export function lienzo(w, h, dibuja) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  dibuja(c.getContext('2d'), w, h);
  return c;
}
export function textura(c, { repite = true, color = true } = {}) {
  const t = new T.CanvasTexture(c);
  if (repite) t.wrapS = t.wrapT = T.RepeatWrapping;
  if (color) t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = filtro;
  return t;
}
const mezcla = (a, b, f) => '#' + new T.Color(a).lerp(new T.Color(b), f).getHexString();

// Veta de madera a lo largo de la vertical de la imagen. Se repite sin costura.
function vetaMadera(base, veta, { lineas = 150, fuerza = 0.3, onda = 5, poros = 500, nudos = 0, semilla = 3 } = {}) {
  const s = Math.round(512 * nitidez);
  return lienzo(s, s, (g) => {
    const r = azar(semilla), u = s / 512;
    g.fillStyle = base; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 14; i++) { // manchas anchas y suaves
      const x = r(0, s), w = r(30, 120) * u;
      g.globalAlpha = r(0.03, 0.12); g.fillStyle = r() > 0.5 ? veta : mezcla(base, '#ffffff', 0.35);
      for (const d of [-s, 0, s]) { const q = g.createLinearGradient(x + d - w, 0, x + d + w, 0); const c = g.fillStyle; q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(0.5, c); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x + d - w, 0, 2 * w, s); g.fillStyle = c; }
    }
    g.strokeStyle = veta;
    for (let i = 0; i < lineas; i++) {
      const x = r(0, s), f1 = Math.round(r(1, 3)), p = r(0, 6.3), a = r(0.3, 1) * onda * u;
      g.globalAlpha = r(0.25, 1) * fuerza; g.lineWidth = r(0.5, 2.2) * u;
      for (const d of [-s, 0, s]) {
        if (x + d < -20 || x + d > s + 20) continue;
        g.beginPath();
        for (let y = 0; y <= s; y += s / 24) g.lineTo(x + d + Math.sin((y / s) * 6.2832 * f1 + p) * a, y);
        g.stroke();
      }
    }
    g.fillStyle = mezcla(veta, '#000000', 0.35);
    for (let i = 0; i < poros; i++) { g.globalAlpha = r(0.08, 0.35) * fuerza * 2; g.fillRect(r(0, s), r(0, s), 1 * u, r(4, 18) * u); }
    for (let i = 0; i < nudos; i++) { const x = r(60, s - 60), y = r(60, s - 60); for (let j = 9; j > 0; j--) { g.globalAlpha = 0.12; g.beginPath(); g.ellipse(x, y, j * 1.7 * u, j * 4 * u, 0, 0, 7); g.stroke(); } }
    g.globalAlpha = 1;
  });
}
function fibra(base, oscuro, claro, { n = 5000, largo = 7, fuerza = 0.16, semilla = 5 } = {}) {
  const s = Math.round(512 * nitidez);
  return lienzo(s, s, (g) => {
    const r = azar(semilla), u = s / 512;
    g.fillStyle = base; g.fillRect(0, 0, s, s); g.lineWidth = u;
    for (let i = 0; i < n; i++) {
      const x = r(0, s), y = r(0, s), a = r(0, 6.3), l = r(1, largo) * u;
      g.globalAlpha = r(0.2, 1) * fuerza; g.strokeStyle = r() > 0.5 ? oscuro : claro;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
    }
    g.globalAlpha = 1;
  });
}
function yeso(base, semilla = 9) {
  const s = Math.round(1024 * nitidez);
  return lienzo(s, s, (g) => {
    const r = azar(semilla), u = s / 1024;
    g.fillStyle = base; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 90; i++) {
      const x = r(0, s), y = r(0, s), q = r(60, 240) * u, c = r() > 0.5 ? '255,255,255' : '0,0,0';
      for (const dx of [-s, 0, s]) for (const dy of [-s, 0, s]) {
        if (x + dx + q < 0 || x + dx - q > s || y + dy + q < 0 || y + dy - q > s) continue;
        const d = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, q);
        d.addColorStop(0, `rgba(${c},.035)`); d.addColorStop(1, `rgba(${c},0)`);
        g.fillStyle = d; g.fillRect(x + dx - q, y + dy - q, 2 * q, 2 * q);
      }
    }
    for (let i = 0; i < 26000; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.05)'; g.fillRect(r(0, s), r(0, s), 2 * u, 2 * u); }
  });
}
function duela(base, veta) { // piso de tablones
  const s = Math.round(1024 * nitidez);
  return lienzo(s, s, (g) => {
    const r = azar(21), filas = 6, h = s / filas, u = s / 1024;
    for (let i = 0; i < filas; i++) {
      const corte = r(0.2, 0.8) * s;
      for (const [x0, x1] of [[0, corte], [corte, s]]) {
        g.save(); g.beginPath(); g.rect(x0, i * h, x1 - x0, h); g.clip();
        g.fillStyle = mezcla(base, r() > 0.5 ? '#000000' : '#d9b892', r(0.02, 0.16)); g.fillRect(x0, i * h, x1 - x0, h);
        g.strokeStyle = veta;
        for (let j = 0; j < 46; j++) {
          const y = i * h + r(0, h), p = r(0, 6), a = r(1, 7) * u; g.globalAlpha = r(0.05, 0.3); g.lineWidth = r(0.6, 2.4) * u;
          g.beginPath(); for (let x = x0; x <= x1 + 20; x += 24 * u) g.lineTo(x, y + Math.sin(x / (140 * u) + p) * a); g.stroke();
        }
        g.globalAlpha = 1; g.restore();
        g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(x0, i * h, 2.5 * u, h);
      }
      g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, i * h, s, 3 * u);
    }
  });
}
// Canto de triplay: capas claras y oscuras
const canto = () => lienzo(64, 128, (g) => {
  const r = azar(4);
  for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#a9794a' : '#e3c193'; g.fillRect(0, i * 14.3, 64, 14.4); for (let j = 0; j < 12; j++) { g.fillStyle = `rgba(80,45,20,${r(0.05, 0.25)})`; g.fillRect(r(0, 64), i * 14.3 + r(0, 13), r(3, 16), 1); } }
});

/* ---------- materiales ---------- */
const guarda = new Map();
const RECETAS = {
  // [dibujo, rugosidad, relieve, otros]
  abeto: () => [vetaMadera('#e2b273', '#a9692c', { lineas: 230, fuerza: 0.34, onda: 1.2, poros: 80 }), 0.42, 0.15],
  abedul: () => [vetaMadera('#e6cda3', '#b98f5b', { lineas: 90, fuerza: 0.22, onda: 9 }), 0.62, 0.3],
  balsa: () => [vetaMadera('#e9d3ab', '#c49c66', { lineas: 60, fuerza: 0.22, onda: 4, poros: 900 }), 0.78, 0.4],
  cedro: () => [vetaMadera('#a7683a', '#6b3514', { lineas: 150, fuerza: 0.32, onda: 4, semilla: 8 }), 0.5, 0.25],
  palisandro: () => [vetaMadera('#5e2d1c', '#22100a', { lineas: 170, fuerza: 0.5, onda: 9, semilla: 12 }), 0.34, 0.2],
  ebano: () => [vetaMadera('#2b2220', '#0d0908', { lineas: 120, fuerza: 0.5, onda: 2, semilla: 14 }), 0.42, 0.2],
  nogal: () => [vetaMadera('#6d4a31', '#3a2314', { lineas: 150, fuerza: 0.4, onda: 8, semilla: 17 }), 0.52, 0.3],
  arce: () => [vetaMadera('#d9b27c', '#a4743e', { lineas: 70, fuerza: 0.2, onda: 10, semilla: 19 }), 0.4, 0.2],
  canto: () => [canto(), 0.75, 0.3],
  carton: () => [fibra('#b98d5c', '#86602f', '#dcb78a'), 0.92, 0.5],
  cartongris: () => [fibra('#a39c90', '#6f6a62', '#cfc9bd'), 0.93, 0.5],
  papel: () => [fibra('#f2ede2', '#cfc7b6', '#ffffff', { fuerza: 0.12 }), 0.9, 0.3],
  pizarra: () => [fibra('#2a303d', '#1b1f29', '#4a5264', { fuerza: 0.2, largo: 4 }), 0.8, 0.4],
  fieltro: () => [fibra('#7c3a30', '#5b241d', '#a3584b', { n: 9000, fuerza: 0.3 }), 1, 0.8],
  pared: () => [yeso('#24485a'), 0.93, 0.5],
  piso: () => [duela('#5b4130', '#24150c'), 0.5, 0.5],
  resina: () => [null, 0.55, 0, { color: '#efeae0' }],
  hueso: () => [null, 0.4, 0, { color: '#f4ead2' }],
  nacar: () => [null, 0.22, 0, { color: '#f3ece2' }],
  laton: () => [null, 0.28, 0, { color: '#c99a4b', metalness: 1 }],
  acero: () => [null, 0.32, 0, { color: '#b9bec4', metalness: 1 }],
  hierro: () => [null, 0.55, 0, { color: '#24282b', metalness: 0.6 }],
};
export function mat(nombre, extra) {
  const clave = nombre + (extra ? JSON.stringify(extra) : '');
  if (guarda.has(clave)) return guarda.get(clave);
  const [dibujo, roughness, relieve, otros] = RECETAS[nombre]();
  const m = new T.MeshStandardMaterial({ roughness, ...otros });
  if (dibujo) {
    const base = guarda.get('tex ' + nombre) || textura(dibujo);
    guarda.set('tex ' + nombre, base);
    m.map = base; if (relieve) { m.bumpMap = base; m.bumpScale = relieve; }
  }
  if (extra) for (const [a, b] of Object.entries(extra)) { if (m[a]?.isColor) m[a].set(b); else m[a] = b; }
  m.name = clave;
  guarda.set(clave, m);
  return m;
}
export const pintura = (color, roughness = 0.7, extra) => {
  const clave = 'p' + color + roughness + (extra ? JSON.stringify(extra) : '');
  if (!guarda.has(clave)) guarda.set(clave, new T.MeshStandardMaterial({ color, roughness, ...extra }));
  return guarda.get(clave);
};
export const luzPropia = (color, fuerza = 1) => {
  const clave = 'l' + color + fuerza;
  if (!guarda.has(clave)) guarda.set(clave, new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(fuerza) }));
  return guarda.get(clave);
};

/* ---------- cortes ---------- */
// Reparte la textura según el tamaño real de la pieza. veta = eje por donde corre la madera.
export function vestir(geo, veta = 'y', escala = 1) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const p = g.attributes.position, uv = new Float32Array(p.count * 2);
  const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), n = new T.Vector3(), eje = { x: 0, y: 1, z: 2 }[veta];
  g.computeBoundingBox(); const corre = (g.boundingBox.min.x * 3.7 + g.boundingBox.max.y * 1.9 + g.boundingBox.max.z * 2.3) % 1;
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2);
    n.copy(b).sub(a).cross(c.clone().sub(a));
    const q = [Math.abs(n.x), Math.abs(n.y), Math.abs(n.z)], m = q.indexOf(Math.max(...q));
    const otros = [0, 1, 2].filter((e) => e !== m);
    const v = otros.includes(eje) ? eje : otros[1], u = otros.find((e) => e !== v);
    [a, b, c].forEach((w, j) => { uv[(i + j) * 2] = w.getComponent(u) / escala + corre; uv[(i + j) * 2 + 1] = w.getComponent(v) / escala + corre * 0.7; });
  }
  g.setAttribute('uv', new T.BufferAttribute(uv, 2));
  return g;
}
const malla = (geo, material, veta, escala) => { const m = new T.Mesh(vestir(geo, veta, escala), material); m.castShadow = m.receiveShadow = true; return m; };

// Bloque con las orillas matadas
export function caja(w, h, d, material, { r = 0.012, veta, escala = 1, lados = 1 } = {}) {
  r = Math.min(r, w / 2.01, h / 2.01, d / 2.01);
  const s = lados * 2 + 1, g = new T.BoxGeometry(1, 1, 1, s, s, s).toNonIndexed();
  const p = g.attributes.position, n = g.attributes.normal, v = new T.Vector3(), q = new T.Vector3(), t = [w / 2 - r, h / 2 - r, d / 2 - r], medio = 0.5 / s;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    q.set(...[v.x, v.y, v.z].map((e) => (Math.abs(e) < medio + 1e-4 ? 0 : (Math.abs(e) - medio) / (0.5 - medio) * Math.sign(e))));
    const e = q.clone().normalize();
    p.setXYZ(i, t[0] * Math.sign(v.x) + e.x * r, t[1] * Math.sign(v.y) + e.y * r, t[2] * Math.sign(v.z) + e.z * r);
    n.setXYZ(i, e.x, e.y, e.z);
  }
  if (!veta) veta = w >= h && w >= d ? 'x' : h >= d ? 'y' : 'z';
  return malla(g, material, veta, escala);
}
// Lámina recortada con cualquier forma, con filo biselado. Queda centrada en z.
export function placa(forma, grueso, material, { bisel = 0.006, veta = 'y', escala = 1, curvas = 24 } = {}) {
  const b = Math.min(bisel, grueso * 0.49);
  const g = new T.ExtrudeGeometry(forma, { depth: grueso - 2 * b, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 2, curveSegments: curvas });
  g.translate(0, 0, -(grueso - 2 * b) / 2);
  return malla(g, material, veta, escala);
}
export function torno(perfil, material, lados = 28, veta = 'y') {
  return malla(new T.LatheGeometry(perfil.map(([x, y]) => new T.Vector2(x, y)), lados), material, veta);
}
export function cilindro(r1, r2, h, material, lados = 18, veta = 'y') { return malla(new T.CylinderGeometry(r1, r2, h, lados), material, veta); }
export function bola(r, material, lados = 18) { return malla(new T.SphereGeometry(r, lados, Math.ceil(lados * 0.7)), material); }
// Varilla o cable entre puntos
export function barra(a, b, r, material, lados = 8) {
  const A = new T.Vector3(...a), B = new T.Vector3(...b), l = A.distanceTo(B);
  const m = cilindro(r, r, l, material, lados);
  m.position.copy(A).lerp(B, 0.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), B.sub(A).normalize());
  return m;
}
// Listón cuadrado de maqueta entre dos puntos
export function liston(a, b, w, material, d = w) {
  const A = new T.Vector3(...a), B = new T.Vector3(...b), l = A.distanceTo(B);
  const m = caja(w, l, d, material, { r: w * 0.12, veta: 'y' });
  m.position.copy(A).lerp(B, 0.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), B.sub(A).normalize());
  return m;
}
export function cable(puntos, r, material, tramos = 40, lados = 7, cerrado = false) {
  return malla(new T.TubeGeometry(new T.CatmullRomCurve3(puntos.map((p) => new T.Vector3(...p)), cerrado), tramos, r, lados, cerrado), material);
}
export function rectangulo(w, h, r = 0.02) {
  const s = new T.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
export function grupo(...hijos) { const g = new T.Group(); hijos.flat().forEach((h) => h && g.add(h)); return g; }
export function pon(o, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; }

/* ---------- láminas con dibujo, pantallas y sombras ---------- */
export function lamina(w, h, canvas, { brillo = false, transparente = false, rugosidad = 0.85 } = {}) {
  const map = textura(canvas, { repite: false });
  const m = brillo ? new T.MeshBasicMaterial({ map, transparent: transparente, toneMapped: false })
    : new T.MeshStandardMaterial({ map, transparent: transparente, depthWrite: !transparente, roughness: rugosidad });
  const o = new T.Mesh(new T.PlaneGeometry(w, h), m);
  o.receiveShadow = !brillo; o.userData.suelto = true;
  return o;
}
// Pantalla encendida con una captura real de la página
export function pantalla(w, h, ruta, listo) {
  const m = new T.MeshBasicMaterial({ color: 0x20242e, toneMapped: false });
  new T.TextureLoader().load(ruta, (t) => {
    t.colorSpace = T.SRGBColorSpace; t.anisotropy = Math.max(8, filtro); m.map = t; m.color.set(0xe9e9e9); m.needsUpdate = true; listo && listo();
  });
  const o = new T.Mesh(new T.PlaneGeometry(w, h), m); o.userData.suelto = true;
  return o;
}
let manchaTex;
export function sombra(w, d, fuerza = 0.5) { // sombra suave de contacto
  manchaTex ||= new T.CanvasTexture(lienzo(128, 128, (g) => {
    const im = g.createImageData(128, 128);
    for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) {
      const a = Math.max(0, Math.abs(x - 63.5) / 63.5 - 0.45) / 0.55, b = Math.max(0, Math.abs(y - 63.5) / 63.5 - 0.45) / 0.55, q = Math.max(0, 1 - Math.hypot(a, b));
      im.data[(y * 128 + x) * 4 + 3] = 255 * q * q * (3 - 2 * q);
    }
    g.putImageData(im, 0, 0);
  }));
  const o = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshBasicMaterial({ map: manchaTex, transparent: true, opacity: fuerza, depthWrite: false, color: 0x05080a }));
  o.rotation.x = -Math.PI / 2; o.renderOrder = 1; o.userData.suelto = true;
  return o;
}
export function escribe(g, texto, x, y, ancho, alto) { // texto con saltos de línea; devuelve la última y
  let linea = '';
  for (const p of texto.split(' ')) { const q = linea ? linea + ' ' + p : p; if (g.measureText(q).width > ancho && linea) { g.fillText(linea, x, y); y += alto; linea = p; } else linea = q; }
  g.fillText(linea, x, y); return y;
}

/* ---------- gente a escala, de resina blanca ---------- */
export function persona({ brazoI = [0.2, 0.1], brazoD = [0.2, 0.1], sentada = false, gira = 0, inclina = 0, material = mat('resina') } = {}) {
  const g = new T.Group(), cadera = sentada ? 0.075 : 0.145, cuerpo = new T.Group();
  const capsula = (r, l) => malla(new T.CapsuleGeometry(r, l, 4, 10), material);
  cuerpo.position.y = cadera; cuerpo.rotation.x = inclina;
  const torso = capsula(0.03, 0.062); torso.scale.set(1.18, 1, 0.78); torso.position.y = 0.056; cuerpo.add(torso);
  const cabeza = bola(0.0235, material, 16); cabeza.scale.set(0.92, 1.14, 1); cabeza.position.set(0, 0.139, 0.004); cuerpo.add(cabeza);
  cuerpo.add(pon(cilindro(0.01, 0.012, 0.03, material, 10), 0, 0.112, 0));
  for (const [lado, [adelante, abre]] of [[-1, brazoI], [1, brazoD]]) {
    const brazo = new T.Group(); brazo.position.set(lado * 0.036, 0.092, 0); brazo.rotation.set(-adelante, 0, lado * abre);
    brazo.add(pon(capsula(0.0105, 0.042), 0, -0.026, 0));
    const ante = new T.Group(); ante.position.y = -0.052; ante.rotation.x = -Math.min(0.9, 0.2 + adelante * 0.35); ante.add(pon(capsula(0.0092, 0.044), 0, -0.024, 0)); brazo.add(ante); cuerpo.add(brazo);
  }
  g.add(cuerpo);
  for (const lado of [-1, 1]) {
    if (sentada) { g.add(pon(capsula(0.0145, 0.055), lado * 0.018, cadera, 0.036, Math.PI / 2)); g.add(pon(capsula(0.012, 0.058), lado * 0.018, cadera - 0.036, 0.072)); }
    else g.add(pon(capsula(0.0145, 0.115), lado * 0.0175, 0.072, lado * 0.008, 0, 0, lado * 0.03));
  }
  g.rotation.y = gira;
  return g;
}

/* ---------- junta las piezas quietas para que la sala vaya fluida ---------- */
// Lo que se mueve va en un grupo con userData.vivo = true y no se toca.
export function fundir(raiz) {
  raiz.updateMatrixWorld(true);
  const inv = raiz.matrixWorld.clone().invert(), lotes = new Map(), fuera = [];
  (function anda(o) {
    if (o.userData.vivo) return;
    if (o.isMesh && !o.userData.suelto && !o.isInstancedMesh) { if (!lotes.has(o.material)) lotes.set(o.material, []); lotes.get(o.material).push(o); fuera.push(o); }
    o.children.forEach(anda);
  })(raiz);
  for (const [material, mallas] of lotes) {
    let n = 0; const partes = mallas.map((m) => { const g = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(inv.clone().multiply(m.matrixWorld)); n += g.attributes.position.count; return g; });
    const G = new T.BufferGeometry();
    for (const [a, s] of [['position', 3], ['normal', 3], ['uv', 2]]) { const d = new Float32Array(n * s); let i = 0; for (const p of partes) { d.set(p.attributes[a].array, i); i += p.attributes[a].array.length; } G.setAttribute(a, new T.BufferAttribute(d, s)); }
    const M = new T.Mesh(G, material); M.castShadow = M.receiveShadow = true; raiz.add(M);
  }
  fuera.forEach((o) => { o.geometry.dispose(); if (o.children.length) { const s = new T.Group(); s.position.copy(o.position); s.quaternion.copy(o.quaternion); s.scale.copy(o.scale); s.add(...o.children); o.parent.add(s); } o.removeFromParent(); });
  return raiz;
}

/* ---------- piezas que se repiten en varias maquetas ---------- */
// Base de maqueta: zócalo, triplay y la superficie que pidas. Su cara de arriba queda en y = 0.
export const ALTO_PEANA = 0.205;
export function peana(w, d, superficie) {
  return grupo(pon(caja(w - 0.14, 0.07, d - 0.14, mat('hierro')), 0, -0.165, 0), pon(caja(w, 0.085, d, mat('canto'), { r: 0.01, veta: 'z' }), 0, -0.085, 0),
    pon(caja(w, 0.012, d, mat('abedul'), { r: 0.005 }), 0, -0.038, 0), pon(caja(w - 0.1, 0.04, d - 0.1, superficie, { r: 0.012 }), 0, -0.02, 0));
}
// Letras recortadas con la letra de la página. Centradas, apoyadas en y = 0.
let abecedario = {};
export async function cargaLetras() { abecedario = await (await fetch('lib/letras.json')).json(); }
export function letras(texto, alto, grueso, material, { bisel = 0.008, ancho = 1, curvas = 10, escala = 1.2 } = {}) {
  const g = new T.Group(), e = alto / 0.7; let x = 0; // 0.7 = alto de una mayúscula
  for (const ch of texto) {
    const q = abecedario[ch]; if (!q || !q.d) { x += (q?.a || 300) / 1000; continue; }
    const s = new T.ShapePath();
    for (const c of q.d.match(/[MLCQZ][^MLCQZ]*/g)) { const n = c.slice(1).trim().split(/\s+/).map((v, i) => (i % 2 ? -v : +v * ancho) * e / 1000); ({ M: () => s.moveTo(...n), L: () => s.lineTo(...n), Q: () => s.quadraticCurveTo(...n), C: () => s.bezierCurveTo(...n), Z() {} })[c[0]](); }
    for (const f of s.toShapes()) g.add(pon(placa(f, grueso, material, { bisel, curvas, escala }), x * e * ancho, 0, 0));
    x += q.a / 1000;
  }
  const w = x * e * ancho; g.children.forEach((o) => { o.position.x -= w / 2; }); g.userData.w = w; return g;
}
// Marco con la captura real de la página. Queda centrado; la pantalla mira hacia +z.
export function marcoPantalla(w, ruta, listo, material, { borde = 0.05, fondo = 0.05, h = w * 0.625 } = {}) {
  return grupo(caja(w + borde * 2, h + borde * 2, fondo, material, { r: Math.min(0.014, fondo / 3), lados: 2 }), pon(caja(w + 0.016, h + 0.016, 0.006, pintura('#0c0e12', 0.4), { r: 0.002 }), 0, 0, fondo / 2), pon(pantalla(w, h, ruta, listo), 0, 0, fondo / 2 + 0.0045));
}
// Muchas piezas iguales en un solo dibujo. pone(i, objeto, color) coloca cada una.
export function muchas(geo, material, n, pone, { sombra: s = true, colores = false } = {}) {
  const m = new T.InstancedMesh(geo, material, n), o = new T.Object3D(), c = new T.Color();
  for (let i = 0; i < n; i++) { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); pone(i, o, c); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (colores) m.setColorAt(i, c); }
  m.castShadow = m.receiveShadow = s; m.frustumCulled = false; return m;
}
export const vidrio = (color = '#dff0f4', opacity = 0.16, extra) => pintura(color, 0.04, { transparent: true, opacity, depthWrite: false, metalness: 0, envMapIntensity: 2.2, ...extra });
export const vivo = (o) => { o.userData.vivo = true; return o; };
