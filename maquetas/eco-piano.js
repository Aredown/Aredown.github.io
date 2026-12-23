// Eco Piano: un piano vertical abierto. Las notas de la app (Himno a la alegría)
// bajan como barras de luz por las cuerdas, el martillo golpea y la tecla se hunde.

const MANO = { d: '#f6ab3c', i: '#4fc3dc' }; // derecha ámbar, izquierda celeste, como en la página
// tecla, pulso en que empieza, cuánto dura, mano
const NOTAS = [[9, 0, 1], [9, 1, 1], [10, 2, 1], [11, 3, 1], [11, 4, 1], [10, 5, 1], [9, 6, 1], [8, 7, 1], [7, 8, 1], [7, 9, 1], [8, 10, 1], [9, 11, 1], [9, 12, 1.5], [8, 13.5, 0.5], [8, 14, 2]].map((n) => [...n, 'd'])
  .concat([[0, 0, 4], [4, 0, 4], [4, 4, 4], [0, 8, 4], [4, 8, 4], [4, 12, 4]].map((n) => [...n, 'i']));

export default function crear(k, pieza, sala) {
  const { T, mat, pintura, caja, placa, cilindro, barra, liston, cable, pon, grupo, bola, persona, torno, vivo } = k;
  const raiz = new T.Group(), r = k.azar(5);
  const laca = pintura('#16181f', 0.16, { envMapIntensity: 1.7 }), laton = mat('laton'), nogal = mat('nogal'), hueso = mat('hueso'), oro = pintura('#c8903c', 0.34, { metalness: 0.75 }), rojo = pintura('#b3372b', 0.7), fieltro = pintura('#f1ead9', 0.95);

  /* base: tarima de tablas y alfombra */
  raiz.add(k.peana(3.3, 2.2, nogal));
  for (let i = 0; i < 14; i++) raiz.add(pon(caja(0.222, 0.014, 2.06, mat(['cedro', 'nogal', 'cedro'][i % 3]), { r: 0.003, veta: 'z' }), -1.482 + i * 0.228, 0.005, 0));
  raiz.add(pon(caja(2.7, 0.014, 1.25, mat('fieltro'), { r: 0.005 }), 0, 0.017, 0.36)); raiz.add(pon(caja(2.56, 0.004, 1.12, pintura('#d9a05a', 0.95), { r: 0.001 }), 0, 0.0245, 0.36)); raiz.add(pon(caja(2.52, 0.005, 1.08, mat('fieltro'), { r: 0.001 }), 0, 0.0255, 0.36));

  /* mueble */
  const P = new T.Group(); pon(P, 0.06, 0.014, -0.3); raiz.add(P);
  const W = 2.42, ATRAS = -0.52;
  for (const s of [-1, 1]) {
    P.add(pon(caja(0.075, 1.64, 0.56, laca, { r: 0.014 }), s * (W / 2 - 0.037), 0.82, -0.25));
    P.add(pon(caja(0.11, 0.15, 0.46, laca, { r: 0.03, lados: 2 }), s * (W / 2 - 0.055), 0.7, 0.2));
    P.add(pon(torno([[0, 0], [0.05, 0], [0.055, 0.03], [0.034, 0.07], [0.032, 0.22], [0.052, 0.34], [0.06, 0.46], [0.045, 0.55], [0.06, 0.585], [0, 0.6]], laca, 24), s * (W / 2 - 0.07), 0.0, 0.33));
    for (const z of [-0.44, 0.36]) P.add(pon(cilindro(0.03, 0.03, 0.03, laton, 16), s * (W / 2 - 0.07), 0.018, z, 0, 0, Math.PI / 2));
  }
  P.add(pon(caja(W, 1.6, 0.03, mat('cedro'), { r: 0.004 }), 0, 0.82, ATRAS));
  P.add(pon(caja(W - 0.12, 0.52, 0.035, laca, { r: 0.01 }), 0, 0.34, -0.03)); // tablero de abajo con marquetería
  for (const [w, h, x, y] of [[1.9, 0.008, 0, 0.52], [1.9, 0.008, 0, 0.16], [0.008, 0.368, -0.95, 0.34], [0.008, 0.368, 0.95, 0.34]]) P.add(pon(caja(w, h, 0.006, laton, { r: 0.002 }), x, y, -0.011));
  P.add(pon(caja(W + 0.02, 0.07, 0.98, laca, { r: 0.016 }), 0, 0.6, -0.03)); P.add(pon(caja(W - 0.24, 0.026, 0.014, rojo, { r: 0.004 }), 0, 0.648, 0.03));
  P.add(pon(caja(W + 0.08, 0.05, 0.66, laca, { r: 0.018, lados: 2 }), 0, 1.655, -0.24)); P.add(pon(caja(W - 0.14, 0.17, 0.05, laca, { r: 0.01 }), 0, 1.545, 0.0));
  P.add(pon(caja(W - 0.24, 0.11, 0.028, laca, { r: 0.01 }), 0, 0.735, -0.005)); P.add(pon(caja(W - 0.14, 0.02, 0.04, laton, { r: 0.004 }), 0, 1.455, 0.012));
  for (const s of [-1, 1]) P.add(pon(caja(0.06, 0.76, 0.05, laca, { r: 0.01 }), s * (W / 2 - 0.1), 1.1, 0.0));
  for (let i = 0; i < 3; i++) P.add(pon(caja(0.05, 0.016, 0.2, laton, { r: 0.008, lados: 2 }), -0.09 + i * 0.09, 0.075, 0.05)); // pedales
  P.add(pon(caja(0.36, 0.09, 0.05, laca), 0, 0.08, -0.02));

  /* arpa dorada, cuerdas y martillos */
  const LX = (i) => -1.0276 + i * 0.1468, usados = [...new Set(NOTAS.map((n) => n[0]))];
  P.add(pon(caja(W - 0.18, 0.76, 0.012, pintura('#5a1f1a', 0.95), { r: 0.002 }), 0, 1.1, -0.48));
  const placaOro = new T.Shape(); placaOro.moveTo(-1.11, 0); placaOro.lineTo(1.11, 0); placaOro.lineTo(1.11, 0.72); placaOro.lineTo(-1.11, 0.72); placaOro.closePath();
  for (let i = 0; i < 5; i++) { const x = -0.88 + i * 0.44, q = new T.Path(); q.absellipse(x, 0.36, 0.17, 0.25, 0, 6.2832, true); placaOro.holes.push(q); }
  P.add(pon(placa(placaOro, 0.03, oro, { bisel: 0.01 }), 0, 0.75, -0.445));
  for (let i = 0; i < 15; i++) {
    for (const q of i < 5 ? [0] : [-0.012, 0.012]) P.add(barra([LX(i) + q, 0.78, -0.39], [LX(i) + q, 1.47, -0.4], i < 5 ? 0.0065 : 0.0036, i < 5 ? pintura('#b5713a', 0.35, { metalness: 0.8 }) : mat('acero'), 6));
    P.add(pon(cilindro(0.011, 0.011, 0.05, mat('acero'), 10), LX(i), 1.445, -0.39, Math.PI / 2));
  }
  P.add(pon(caja(2.16, 0.024, 0.04, nogal, { r: 0.004 }), 0, 0.83, -0.19));
  const martillos = [], hazMartillo = (i) => { const g = new T.Group(); pon(g, LX(i), 0.835, -0.19); g.add(barra([0, 0, 0], [0, 0.13, -0.035], 0.007, mat('abedul'), 6)); const f = k.placa(k.rectangulo(0.036, 0.1, 0.017), 0.036, fieltro, { bisel: 0.006, curvas: 4 }); f.rotation.y = Math.PI / 2; g.add(pon(f, 0, 0.145, -0.045, 0.25, Math.PI / 2, 0)); return g; };
  for (let i = 0; i < 15; i++) { const g = hazMartillo(i); if (usados.includes(i)) martillos[i] = vivo(g); P.add(g); }

  /* teclado: Do3 a Do5 */
  const teclas = [], marfil = pintura('#efe9da', 0.28);
  for (let i = 0; i < 15; i++) {
    const g = new T.Group(); pon(g, LX(i), 0.655, 0.0); const m = usados.includes(i) ? new T.MeshStandardMaterial({ color: '#efe9da', roughness: 0.28, emissive: MANO[i < 5 ? 'i' : 'd'], emissiveIntensity: 0 }) : marfil;
    g.add(pon(caja(0.141, 0.045, 0.4, m, { r: 0.007, lados: 2 }), 0, 0.012, 0.21)); g.add(pon(caja(0.138, 0.034, 0.012, hueso, { r: 0.002 }), 0, -0.012, 0.408));
    if (usados.includes(i)) teclas[i] = { g: vivo(g), m, luz: 0 }; P.add(g);
  }
  for (let i = 0; i < 14; i++) if (![2, 6].includes(i % 7)) P.add(pon(caja(0.078, 0.06, 0.25, pintura('#101217', 0.25), { r: 0.012, lados: 2 }), LX(i) + 0.0734, 0.71, 0.135));

  /* barras de luz */
  const HIT = 0.795, TOPE = 1.53, VEL = 0.42, PULSO = 0.52, CICLO = 16 * PULSO + 1.4, zB = -0.105;
  const luz = Object.fromEntries(Object.entries(MANO).map(([m, c]) => [m, new T.MeshStandardMaterial({ color: m === 'd' ? '#b9690a' : '#0f7f9c', roughness: 0.35, emissive: c, emissiveIntensity: 0.5, transparent: true, opacity: 0.94 })]));
  const barras = NOTAS.map(([t, a, d, m]) => { const o = k.placa(k.rectangulo(0.106, 1, 0.012), 0.03, luz[m], { bisel: 0.006, curvas: 4 }); vivo(o); o.castShadow = false; o.position.set(LX(t), 1, zB); P.add(o); return { o, t, a: a * PULSO, d: d * PULSO - 0.05, m, dio: -1 }; });
  const chispa = usados.map((t) => { const o = new T.Mesh(new T.PlaneGeometry(0.24, 0.24), new T.MeshBasicMaterial({ map: brillo(k), color: MANO[t < 5 ? 'i' : 'd'], transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false })); vivo(o); P.add(pon(o, LX(t), HIT + 0.03, zB + 0.03)); return { o, t }; });

  /* arriba: la página en pantalla, metrónomo y partituras */
  const S = new T.Group(); pon(S, -0.2, 1.68, -0.28, -0.09); P.add(S);
  S.add(pon(k.marcoPantalla(1.36, pieza.capturas.pc, sala.refresca, nogal, { borde: 0.045, fondo: 0.06 }), 0, 0.49, 0)); S.add(pon(caja(1.0, 0.04, 0.2, nogal, { r: 0.01 }), 0, 0.02, 0)); for (const s of [-1, 1]) S.add(liston([s * 0.4, 0.03, -0.09], [s * 0.4, 0.5, -0.035], 0.03, nogal));
  const M = new T.Group(); pon(M, 0.93, 1.68, -0.22, 0, -0.25, 0); P.add(M);
  M.add(pon(caja(0.27, 0.045, 0.22, nogal, { r: 0.01 }), 0, 0.022, 0)); { const f = new T.Shape(); f.moveTo(-0.115, 0); f.lineTo(0.115, 0); f.lineTo(0.05, 0.44); f.lineTo(-0.05, 0.44); f.closePath(); M.add(pon(placa(f, 0.15, mat('cedro'), { bisel: 0.012 }), 0, 0.045, -0.015)); }
  M.add(pon(caja(0.05, 0.33, 0.006, hueso, { r: 0.002 }), 0, 0.25, 0.063)); M.add(pon(caja(0.08, 0.03, 0.06, nogal), 0, 0.5, -0.015));
  const pendulo = vivo(new T.Group()); pon(pendulo, 0, 0.1, 0.08); pendulo.add(barra([0, 0, 0], [0, 0.42, 0], 0.005, mat('acero'), 6)); pendulo.add(pon(caja(0.055, 0.04, 0.02, laton, { r: 0.006 }), 0, 0.29, 0)); M.add(pendulo);
  for (let i = 0; i < 5; i++) P.add(pon(caja(0.24, 0.014, 0.32, mat(['papel', 'cartongris', 'papel', 'carton', 'papel'][i]), { r: 0.002 }), -1.07 + r(-0.012, 0.012), 1.688 + i * 0.0145, -0.2, 0, r(-0.14, 0.14), 0));

  /* gente trabajando */
  const escalera = (g, a, b, w = 0.1) => { const n = Math.round(Math.hypot(b[1] - a[1], b[0] - a[0], b[2] - a[2]) / 0.075); for (const s of [-w / 2, w / 2]) g.add(liston([a[0], a[1], a[2] + s], [b[0], b[1], b[2] + s], 0.013, mat('balsa'))); for (let i = 1; i < n; i++) { const f = i / n, q = a.map((v, j) => v + (b[j] - v) * f); g.add(barra([q[0], q[1], q[2] - w / 2], [q[0], q[1], q[2] + w / 2], 0.005, mat('balsa'), 5)); } };
  escalera(P, [1.5, 0, -0.2], [1.25, 1.72, -0.2]); P.add(pon(persona({ brazoI: [1.9, 0.1], brazoD: [2.4, 0.1], gira: -Math.PI / 2 }), 1.38, 0.99, -0.2, 0, -Math.PI / 2));
  P.add(pon(persona({ sentada: true, brazoI: [0.5, 0.2], brazoD: [0.7, 0.1] }), W / 2 - 0.055, 0.7, 0.3, 0, -0.45)); // sentada en la orilla
  raiz.add(pon(persona({ brazoI: [1.3, 0.1], brazoD: [1.3, 0.1], inclina: 0.2, gira: Math.PI - 0.15 }), 0.62, 0.028, 0.52));
  /* banco con cojín */
  const B = new T.Group(); pon(B, -0.18, 0.028, 0.62, 0, 0.1, 0); raiz.add(B);
  B.add(pon(caja(0.72, 0.05, 0.3, laca, { r: 0.012 }), 0, 0.29, 0)); B.add(pon(caja(0.68, 0.055, 0.27, mat('fieltro', { color: '#d06a58' }), { r: 0.025, lados: 3 }), 0, 0.335, 0)); for (const x of [-0.31, 0.31]) for (const z of [-0.11, 0.11]) B.add(pon(cilindro(0.02, 0.013, 0.27, laca, 14), x, 0.135, z));
  for (const x of [-0.2, 0, 0.2]) B.add(pon(bola(0.011, laton, 10), x, 0.363, 0));
  /* micrófono que oye al piano, con su cable */
  const mic = new T.Group(); pon(mic, -1.3, 0.012, 0.62, 0, 0.75, 0); raiz.add(mic);
  mic.add(pon(cilindro(0.13, 0.145, 0.025, mat('hierro'), 28), 0, 0.014, 0)); mic.add(barra([0, 0.02, 0], [0, 0.66, 0], 0.012, mat('acero'))); mic.add(barra([-0.08, 0.6, 0], [0.24, 0.78, 0], 0.01, mat('acero'))); mic.add(pon(cilindro(0.02, 0.02, 0.05, laton, 14), 0, 0.645, 0));
  const cap = grupo(cilindro(0.036, 0.026, 0.12, mat('hierro'), 20), pon(bola(0.045, mat('acero', { roughness: 0.55 }), 18), 0, 0.09, 0), pon(cilindro(0.04, 0.04, 0.012, laton, 20), 0, 0.058, 0)); mic.add(pon(cap, 0.28, 0.8, 0, 0, 0, -1.1));
  raiz.add(cable([[-1.3, 0.03, 0.68], [-1.12, 0.022, 0.86], [-0.75, 0.034, 0.93], [-0.4, 0.036, 0.86], [0.1, 0.036, 0.95], [0.6, 0.034, 0.88], [1.05, 0.034, 0.92], [1.36, 0.02, 0.7], [1.42, 0.02, 0.2], [1.3, 0.1, -0.05]], 0.0085, rojo, 90, 7));
  raiz.add(pon(k.sombra(2.8, 1.3, 0.6), 0.06, 0.0135, -0.25, -Math.PI / 2)); raiz.add(pon(k.sombra(0.95, 0.5, 0.45), -0.18, 0.03, 0.62, -Math.PI / 2));
  k.fundir(raiz);

  let reloj = 2.2, empuje = 0, brilla = 0;
  const mueve = (dt) => {
    reloj += dt; const t = reloj % CICLO, vuelta = Math.floor(reloj / CICLO), pisa = {};
    for (const b of barras) {
      let falta = b.a + 1.2 - t; if (falta < -b.d - 0.4) falta += CICLO; // cuánto falta para que toque
      const ab = HIT + falta * VEL, ar = ab + b.d * VEL, y0 = Math.max(HIT, ab), y1 = Math.min(TOPE, ar); b.o.visible = y1 - y0 > 0.012; if (!b.o.visible) continue;
      b.o.scale.y = y1 - y0; b.o.position.y = (y0 + y1) / 2; if (ab <= HIT) pisa[b.t] = 1;
    }
    for (const i of usados) { const q = teclas[i], a = pisa[i] ? 1 : 0; q.luz += (a - q.luz) * (1 - Math.exp(-dt * 22)); q.g.rotation.x = q.luz * 0.075 + empuje * 0.05 * Math.max(0, Math.sin(reloj * 14 + i)); q.m.emissiveIntensity = q.luz * 0.75 + empuje * 0.3; martillos[i].rotation.x = -q.luz * 0.34; }
    for (const c of chispa) c.o.material.opacity = teclas[c.t].luz * 0.85;
    brilla = Object.keys(pisa).length; empuje = Math.max(0, empuje - dt * 0.9); pendulo.rotation.z = Math.sin(reloj * Math.PI / PULSO) * (0.3 + empuje * 0.12);
  };
  mueve(0.05);
  return {
    grupo: raiz, base: k.ALTO_PEANA, marco: { ancho: 3.5, alto: 2.95, centro: [0, 1.2, 0.05] }, cerca: { ancho: 2.95, alto: 2.85, centro: [0.02, 1.24, 0], giro: 0.1 },
    foco: { x: 0.2, y: 1.2, z: 0.08, color: '#ffb75e', fuerza: () => 0.6 + brilla * 0.22 + empuje, alcance: 1.7 }, anima: mueve, toca() { empuje = 1; },
    plano(g, w, h) {
      const e = w / 3.1, X = (x) => w / 2 + x * e, Y = (y) => h * 0.82 - y * e, q = (x, y, a, b) => g.strokeRect(X(x), Y(y + b), a * e, b * e);
      g.lineWidth = 2.4; q(-1.2, 0, 2.4, 1.64); g.lineWidth = 1.2; q(-1.24, 1.64, 2.48, 0.05); q(-1.1, 0.8, 2.2, 0.68); q(-1.1, 0.62, 2.2, 0.12); q(-0.88, 1.7, 1.36, 0.88); for (let i = 0; i < 15; i++) { q(-1.1 + i * 0.1468, 0.62, 0.1468, 0.12); g.beginPath(); g.moveTo(X(LX(i)), Y(0.8)); g.lineTo(X(LX(i)), Y(1.48)); g.stroke(); }
      g.fillStyle = '#1c3a3f'; for (const [t, a, d] of NOTAS.slice(0, 7)) g.fillRect(X(LX(t) - 0.04), Y(0.86 + a * 0.08 + d * 0.07), 0.08 * e, d * 0.07 * e);
      g.setLineDash([12, 5, 2, 5]); g.beginPath(); g.moveTo(X(0), Y(-0.15)); g.lineTo(X(0), Y(2.8)); g.stroke(); g.setLineDash([]); g.beginPath(); g.moveTo(X(-1.2), Y(-0.3)); g.lineTo(X(1.2), Y(-0.3)); for (const x of [-1.2, 1.2]) { g.moveTo(X(x), Y(-0.38)); g.lineTo(X(x), Y(-0.08)); } g.stroke();
    },
  };
}
let mancha;
function brillo(k) { return (mancha ||= new k.T.CanvasTexture(k.lienzo(64, 64, (g) => { const d = g.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, '#fff'); d.addColorStop(0.35, 'rgba(255,255,255,.4)'); d.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = d; g.fillRect(0, 0, 64, 64); }))); }
