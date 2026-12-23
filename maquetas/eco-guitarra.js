// Eco Guitarra: la guitarra es el edificio. Está cortada como las maquetas de
// arquitectura y adentro hay un taller. Las notas son las de la app (Himno a la
// alegría, frase 1): bajan por las cuerdas, caen en la boca y encienden el piso.

const NOTAS = [[1, 0], [1, 0], [1, 1], [1, 3], [1, 3], [1, 1], [1, 0], [2, 3], [2, 1], [2, 1], [2, 3], [1, 0], [1, 0], [2, 3]]; // cuerda, traste
const COLOR = { 0: '#efeae0', 1: '#f5b04a', 3: '#b79bf4' };

export default function crear(k, pieza, sala) {
  const { T, mat, pintura, caja, placa, cilindro, barra, liston, cable, pon, grupo, bola, persona, azar } = k;
  const raiz = new T.Group(), r = azar(11);
  const abeto = mat('abeto'), palisandro = mat('palisandro'), cedro = mat('cedro'), ebano = mat('ebano'), laton = mat('laton'), hueso = mat('hueso'), abedul = mat('abedul'), balsa = mat('balsa'), nogal = mat('nogal');
  const corteColor = pintura('#f0a93f', 0.6);

  /* ---------- base: zócalo, triplay y pizarra ---------- */
  raiz.add(pon(caja(3.16, 0.07, 2.06, mat('hierro')), 0, -0.165, 0));
  raiz.add(pon(caja(3.3, 0.085, 2.2, mat('canto'), { r: 0.01, veta: 'z' }), 0, -0.085, 0));
  raiz.add(pon(caja(3.3, 0.012, 2.2, abedul, { r: 0.005 }), 0, -0.038, 0));
  raiz.add(pon(caja(3.2, 0.04, 2.1, mat('pizarra'), { r: 0.012 }), 0, -0.02, 0));
  // tablatura incrustada en el piso
  for (let i = 0; i < 6; i++) raiz.add(pon(caja(2.0, 0.007, 0.007 + i * 0.0012, i > 2 ? laton : mat('acero'), { r: 0.002 }), 0.5, 0.002, 0.5 + i * 0.088));
  for (const x of [-0.49, 0.5, 1.49]) raiz.add(pon(caja(0.009, 0.008, 0.45, mat('acero'), { r: 0.002 }), x, 0.002, 0.72));

  /* ---------- guitarra ---------- */
  const G = new T.Group(); pon(G, 0.28, 0.1, -0.42, -0.045, 0, 0); raiz.add(G);
  const D = 0.5, CORTE = 0.235;
  const lado = [[0, 0], [0.3, 0.012], [0.53, 0.095], [0.675, 0.27], [0.7, 0.46], [0.63, 0.67], [0.505, 0.83], [0.452, 0.95], [0.475, 1.08], [0.525, 1.23], [0.505, 1.385], [0.38, 1.5], [0.18, 1.545], [0, 1.55]];
  const curva = new T.SplineCurve([...lado, ...lado.slice(1, -1).reverse().map(([x, y]) => [-x, y])].map(([x, y]) => new T.Vector2(x, y)).concat(new T.Vector2(0, 0)));
  const orilla = curva.getSpacedPoints(120).slice(0, -1);
  const adentro = (d) => orilla.map((p, i) => { const a = orilla[(i + 119) % 120], b = orilla[(i + 1) % 120], t = b.clone().sub(a).normalize(); return new T.Vector2(p.x - t.y * d, p.y + t.x * d); });
  const anchoEn = (y) => { let m = 0; orilla.forEach((p, i) => { const q = orilla[(i + 1) % 120]; if ((p.y - y) * (q.y - y) <= 0 && p.x > 0) m = Math.max(m, p.x + (q.x - p.x) * ((y - p.y) / (q.y - p.y || 1))); }); return m; };

  // fondo y aros
  G.add(pon(placa(new T.Shape(orilla), 0.03, palisandro), 0, 0, -D / 2));
  const aro = new T.Shape(orilla); aro.holes.push(new T.Path(adentro(0.03).reverse()));
  G.add(placa(aro, D, palisandro, { veta: 'z', bisel: 0.004 }));
  G.add(pon(placa(new T.Shape(adentro(0.028)), 0.012, mat('cedro', { color: '#d9b48c' })), 0, 0, -D / 2 + 0.022));
  // tapa cortada, con la boca
  let tapa;
  { // se arma en orden: de abajo del corte, por la izquierda, hasta arriba del corte
    const n = orilla.length, ini = orilla.findIndex((p, i) => p.x >= CORTE && orilla[(i + n - 1) % n].x < CORTE), fin = orilla.findIndex((p, i) => p.x < CORTE && orilla[(i + n - 1) % n].x >= CORTE && p.y > 1);
    const pts = []; for (let i = fin; i !== ini; i = (i + 1) % n) pts.push(orilla[i].clone());
    const yArr = orilla[fin].y - 0.012, yAb = orilla[(ini + n - 1) % n].y + 0.03;
    tapa = new T.Shape([new T.Vector2(CORTE, yArr), ...pts, new T.Vector2(CORTE, yAb)]);
    G.add(pon(caja(0.012, yArr - yAb - 0.01, 0.036, corteColor, { r: 0.003 }), CORTE + 0.003, (yArr + yAb) / 2, D / 2 + 0.008));
  }
  const BOCA = 1.0; tapa.holes.push(new T.Path().absarc(0, BOCA, 0.158, 0, Math.PI * 2, true));
  G.add(pon(placa(tapa, 0.03, abeto, { curvas: 48, escala: 0.8 }), 0, 0, D / 2 + 0.006));
  // filete claro en toda la orilla
  G.add(cable(orilla.filter((_, i) => i % 2 === 0).map((p) => [p.x, p.y, D / 2 + 0.018]), 0.011, hueso, 180, 6, true));
  G.add(cable(adentro(0.022).filter((_, i) => i % 2 === 0).map((p) => [p.x, p.y, -D / 2 - 0.012]), 0.008, hueso, 160, 5, true));
  // roseta: mosaico dibujado
  const ros = k.lamina(0.5, 0.5, k.lienzo(512, 512, (g) => {
    const c = 256, e = 512 / 0.5;
    const anillo = (a, b, f) => { g.strokeStyle = f; g.lineWidth = (b - a) * e; g.beginPath(); g.arc(c, c, ((a + b) / 2) * e, 0, 7); g.stroke(); };
    anillo(0.166, 0.222, '#2b1610'); anillo(0.17, 0.174, '#e9cf9c'); anillo(0.214, 0.218, '#e9cf9c');
    for (let i = 0; i < 72; i++) for (let j = 0; j < 4; j++) { const a = (i / 72) * 6.2832, q = (0.181 + j * 0.0082) * e; g.fillStyle = ['#d98a34', '#f1ddb0', '#2f6f73', '#a83a28'][(i + j * ((i >> 2) % 2 ? 1 : 3)) % 4]; g.save(); g.translate(c + Math.cos(a) * q, c + Math.sin(a) * q); g.rotate(a); g.fillRect(-3.4, -5, 6.8, 10); g.restore(); }
  }), { transparente: true, rugosidad: 0.4 });
  G.add(pon(ros, 0, BOCA, D / 2 + 0.0225));

  // puente
  const pte = new T.Shape(); pte.moveTo(-0.27, -0.028); pte.lineTo(0.215, -0.028); pte.lineTo(0.215, 0.028); pte.lineTo(-0.27, 0.028);
  G.add(pon(placa(pte, 0.02, palisandro, { veta: 'x', bisel: 0.008 }), 0, 0.42, D / 2 + 0.03));
  G.add(pon(caja(0.25, 0.05, 0.034, palisandro, { r: 0.008 }), 0, 0.42, D / 2 + 0.045));
  G.add(pon(caja(0.225, 0.009, 0.022, hueso, { r: 0.003 }), 0, 0.436, D / 2 + 0.068));

  // brazo, diapasón y trastes
  const S0 = 0.436, L = 2.04, NUEZ = S0 + L, zD = D / 2 + 0.034;
  const trap = (y0, y1, w0, w1) => { const s = new T.Shape(); s.moveTo(-w0 / 2, y0); s.lineTo(w0 / 2, y0); s.lineTo(w1 / 2, y1); s.lineTo(-w1 / 2, y1); return s; };
  G.add(pon(placa(trap(1.5, NUEZ + 0.01, 0.17, 0.142), 0.09, cedro, { bisel: 0.02 }), 0, 0, D / 2 - 0.028));
  G.add(pon(placa(trap(1.165, NUEZ, 0.186, 0.15), 0.026, ebano, { bisel: 0.004 }), 0, 0, zD));
  const tacon = new T.Shape(); tacon.moveTo(0, 0); tacon.quadraticCurveTo(-0.05, 0.02, -0.4, -0.02); tacon.lineTo(-0.4, -0.06); tacon.lineTo(0.02, -0.06); tacon.lineTo(0, 0.3); tacon.closePath();
  G.add(pon(placa(tacon, 0.09, cedro, { bisel: 0.015 }), 0, 1.575, D / 2 - 0.06, 0, -Math.PI / 2, 0));
  for (let n = 1; n <= 18; n++) { const y = NUEZ - L * (1 - 2 ** (-n / 12)); if (y < 1.18) break; const w = 0.15 + ((NUEZ - y) / (NUEZ - 1.165)) * 0.036; G.add(pon(caja(w - 0.004, 0.0065, 0.012, laton, { r: 0.0025 }), 0, y, zD + 0.014)); }
  const centro = (n) => { const f = (m) => NUEZ - L * (1 - 2 ** (-m / 12)); return (f(n) + f(n - 1)) / 2; };
  for (const n of [3, 5, 7, 9]) G.add(pon(cilindro(0.0085, 0.0085, 0.006, mat('nacar'), 14), 0, centro(n), zD + 0.0125, Math.PI / 2));
  for (const x of [-0.034, 0.034]) G.add(pon(cilindro(0.0085, 0.0085, 0.006, mat('nacar'), 14), x, centro(12), zD + 0.0125, Math.PI / 2));
  G.add(pon(caja(0.156, 0.016, 0.044, hueso, { r: 0.004 }), 0, NUEZ + 0.006, zD + 0.004));

  // cabeza con ranuras y clavijas que giran
  const C = new T.Group(); pon(C, 0, NUEZ + 0.01, D / 2 + 0.008, -0.2); G.add(C);
  const cab = new T.Shape(); cab.moveTo(-0.078, 0); cab.lineTo(0.078, 0); cab.lineTo(0.112, 0.05); cab.lineTo(0.118, 0.37); cab.quadraticCurveTo(0.112, 0.43, 0.066, 0.425); cab.quadraticCurveTo(0.04, 0.47, 0, 0.47); cab.quadraticCurveTo(-0.04, 0.47, -0.066, 0.425); cab.quadraticCurveTo(-0.112, 0.43, -0.118, 0.37); cab.lineTo(-0.112, 0.05); cab.closePath();
  for (const s of [-1, 1]) { const q = new T.Path(), x = s * 0.054; q.absarc(x, 0.09, 0.018, Math.PI, Math.PI * 2); q.absarc(x, 0.35, 0.018, 0, Math.PI); q.closePath(); cab.holes.push(q); }
  C.add(placa(cab, 0.07, palisandro, { bisel: 0.006 }));
  const clavijas = [];
  for (const s of [-1, 1]) {
    C.add(pon(caja(0.007, 0.29, 0.04, laton, { r: 0.003 }), s * 0.12, 0.215, 0, 0, 0, -s * 0.018));
    for (let i = 0; i < 3; i++) {
      const y = 0.115 + i * 0.1, q = new T.Group(); q.userData.vivo = true; pon(q, s * 0.095, y, 0);
      q.add(pon(cilindro(0.0085, 0.0085, 0.075, hueso, 10), -s * 0.035, 0, 0, 0, 0, Math.PI / 2));
      q.add(pon(cilindro(0.0055, 0.0055, 0.07, laton, 8), s * 0.05, 0, 0, 0, 0, Math.PI / 2));
      const b = caja(0.018, 0.05, 0.034, mat('nacar'), { r: 0.0085, lados: 2 }); q.add(pon(b, s * 0.092, 0, 0)); C.add(q); clavijas.push(q);
    }
  }

  /* ---------- cuerdas: 1 es la más delgada, a la derecha ---------- */
  const zCuerda = (y) => D / 2 + 0.083 - ((y - S0) / L) * 0.022;
  const xCuerda = (c, y) => (3.5 - c) * (0.0385 - ((y - S0) / L) * 0.0145);
  const N = 36, cuerdas = [];
  const vivas = new T.Group(); vivas.userData.vivo = true; G.add(vivas);
  for (let c = 1; c <= 6; c++) {
    const radio = c > 3 ? 0.0052 + (c - 4) * 0.0009 : 0.0042 + (c - 1) * 0.0004, m = c > 3 ? mat('laton', { color: '#d7ac68', roughness: 0.4 }) : pintura('#fbf4e4', 0.35);
    const g = new T.CylinderGeometry(radio, radio, L, 6, N, true); g.translate(0, S0 + L / 2, 0);
    const base = g.attributes.position.array.slice(), o = new T.Mesh(g, m); o.castShadow = true; o.frustumCulled = false;
    const v = new T.PlaneGeometry(1, L, 1, N); v.translate(0, S0 + L / 2, 0);
    const velo = new T.Mesh(v, new T.MeshBasicMaterial({ color: c > 3 ? '#e9c07c' : '#fff6e2', transparent: true, opacity: 0, depthWrite: false })); velo.frustumCulled = false;
    vivas.add(o, velo); cuerdas.push({ c, g, base, v, vb: v.attributes.position.array.slice(), velo, radio, amp: 0, fase: c * 1.7 });
    // tramo quieto hacia la clavija y amarre en el puente
    const s = c <= 3 ? 1 : -1, i = c <= 3 ? c - 1 : 6 - c, p = new T.Vector3(s * 0.05, 0.115 + i * 0.1, 0.012).applyEuler(C.rotation).add(C.position);
    G.add(barra([xCuerda(c, NUEZ), NUEZ, zCuerda(NUEZ)], p.toArray(), radio, m, 5));
    G.add(barra([xCuerda(c, S0), S0, zCuerda(S0)], [xCuerda(c, S0), 0.402, D / 2 + 0.06], radio, m, 5));
  }
  const dibujaCuerda = (q, t) => {
    const p = q.g.attributes.position, a = q.base, vp = q.v.attributes.position, onda = Math.sin(t * 61 + q.fase);
    for (let i = 0; i < p.count; i++) {
      const y = a[i * 3 + 1], s = Math.sin(((y - S0) / L) * Math.PI);
      p.setXYZ(i, a[i * 3] + xCuerda(q.c, y) + q.amp * s * onda, y, a[i * 3 + 2] + zCuerda(y));
    }
    p.needsUpdate = true;
    for (let i = 0; i < vp.count; i++) { const y = q.vb[i * 3 + 1], s = Math.sin(((y - S0) / L) * Math.PI); vp.setXYZ(i, xCuerda(q.c, y) + Math.sign(q.vb[i * 3]) * (q.amp * s + 0.001), y, zCuerda(y) - 0.001); }
    vp.needsUpdate = true; q.velo.material.opacity = Math.min(0.34, q.amp * 16); q.velo.visible = q.amp > 0.0008;
  };

  /* ---------- notas ---------- */
  const caraNota = (n) => k.textura(k.lienzo(96, 96, (g) => { g.fillStyle = COLOR[n]; g.fillRect(0, 0, 96, 96); g.fillStyle = '#191c24'; g.font = '700 66px Familjen, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 48, 53); }), { repite: false });
  const caras = Object.fromEntries([0, 1, 3].map((n) => [n, caraNota(n)]));
  const matNota = Object.fromEntries([0, 1, 3].map((n) => [n, new T.MeshStandardMaterial({ map: caras[n], roughness: 0.45, emissive: '#ffffff', emissiveMap: caras[n], emissiveIntensity: 0.18 })]));
  const ficha = (n, l) => {
    const o = new T.Group(); o.userData.vivo = true;
    const q = placa(k.rectangulo(l, l, l * 0.24), 0.022, pintura(COLOR[n], 0.45), { bisel: 0.005, curvas: 5 }); o.add(q);
    const f = new T.Mesh(new T.ShapeGeometry(k.rectangulo(l * 0.9, l * 0.9, l * 0.2)), matNota[n]); const uv = f.geometry.attributes.uv, p = f.geometry.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / (l * 0.9) + 0.5, p.getY(i) / (l * 0.9) + 0.5);
    f.position.z = 0.0115; o.add(f); return o;
  };
  const PASO = 0.62, CAIDA = 4.6, ciclo = NOTAS.length * PASO + 1.2;
  const bajan = NOTAS.map(([c, n], i) => { const o = ficha(n, 0.088); G.add(o); return { o, c, i, sono: -1 }; });
  const enPiso = NOTAS.map(([c, n], i) => { const o = ficha(n, 0.118), m = new T.MeshStandardMaterial({ map: caras[n], roughness: 0.45, emissive: '#ffffff', emissiveMap: caras[n], emissiveIntensity: 0.05 }); o.children[1].material = m; pon(o, -0.39 + i * 0.1395, 0.016, 0.5 + (c - 1) * 0.088, -Math.PI / 2); raiz.add(o); return { o, m, luz: 0 }; });

  /* ---------- el taller, dentro del cuerpo ---------- */
  const piso = (y, clar) => { const w = anchoEn(y) - 0.03; const a = -w, b = w; G.add(pon(caja(b - a, 0.026, D - 0.05, balsa, { r: 0.004 }), (a + b) / 2, y, 0.004)); G.add(pon(caja(b - CORTE - 0.006, 0.03, 0.01, corteColor, { r: 0.003 }), (CORTE + b) / 2 + 0.003, y, D / 2 - 0.018)); return y + 0.013; };
  const p0 = piso(0.17), p1 = piso(0.84);
  const zf = -D / 2 + 0.035;
  // planta baja: banco, panel de herramientas, guitarra en proceso
  const foco = (x, y, alto) => { G.add(barra([x, alto, 0], [x, y + 0.04, 0], 0.0025, mat('hierro'), 5)); G.add(pon(k.torno([[0.012, 0.035], [0.02, 0.03], [0.05, 0]], pintura('#d8452e', 0.45, { side: 2 }), 18), x, y, 0)); G.add(pon(bola(0.017, k.luzPropia('#ffdca0', 1.6), 10), x, y + 0.004, 0)); };
  foco(0.47, 0.67, 0.83); foco(0.36, 1.3, 1.47);
  G.add(pon(caja(0.36, 0.022, 0.16, nogal, { r: 0.004 }), 0.45, p0 + 0.15, zf + 0.1));
  for (const x of [0.3, 0.6]) for (const z of [zf + 0.04, zf + 0.16]) G.add(pon(caja(0.02, 0.14, 0.02, nogal, { r: 0.003 }), x, p0 + 0.07, z));
  G.add(pon(caja(0.27, 0.16, 0.01, mat('cartongris'), { r: 0.003 }), 0.44, p0 + 0.35, zf));
  for (let i = 0; i < 6; i++) { const x = 0.335 + i * 0.042, h = r(0.05, 0.1); G.add(pon(caja(0.007, h, 0.006, i % 2 ? mat('acero') : laton, { r: 0.002 }), x, p0 + 0.41 - h / 2, zf + 0.01)); G.add(pon(caja(0.013, 0.035, 0.012, i % 2 ? pintura('#d8452e') : nogal, { r: 0.004 }), x, p0 + 0.405 - h, zf + 0.011)); }
  G.add(pon(persona({ brazoI: [1.1, 0.1], brazoD: [1.25, 0.05], inclina: 0.18, gira: Math.PI - 0.5 }), 0.33, p0, zf + 0.25));
  // planta alta: maderas secándose y guitarras colgadas
  for (let i = 0; i < 5; i++) G.add(pon(caja(0.03, r(0.3, 0.42), 0.012, [abeto, palisandro, cedro, abedul, nogal][i], { r: 0.002, veta: 'y' }), 0.44 - i * 0.006 + i * 0.004, p1 + 0.19, zf + 0.03 + i * 0.03, -0.09, 0, -0.03 + i * 0.012));
  G.add(pon(caja(0.17, 0.012, 0.09, abedul, { r: 0.003 }), 0.3, p1 + 0.19, zf + 0.045));
  for (let i = 0; i < 5; i++) G.add(pon(cilindro(0.013, 0.013, r(0.035, 0.06), [pintura('#d8452e', 0.35), pintura('#e9b04a', 0.35), pintura('#2f6f73', 0.35), hueso, pintura('#8a4a22', 0.3)][i], 12), 0.245 + i * 0.029, p1 + 0.22, zf + 0.045));

  // Guitarras chicas: las terminadas y la que está en el banco
  const mini = (madera, e, conBrazo = true) => {
    const g = new T.Group(), f = new T.Shape(orilla.filter((_, i) => i % 2 === 0)); f.holes.push(new T.Path().absarc(0, BOCA, 0.16, 0, 6.2832, true));
    const f2 = new T.Shape(orilla.filter((_, i) => i % 2 === 0));
    g.add(pon(placa(f2, 0.3, palisandro, { bisel: 0.02 }), 0, 0, -0.02)); g.add(pon(placa(f, 0.04, madera, { bisel: 0.012 }), 0, 0, 0.15));
    g.add(pon(cilindro(0.155, 0.155, 0.01, pintura('#120d0a'), 20), 0, BOCA, 0.134, Math.PI / 2)); g.add(pon(caja(0.4, 0.05, 0.04, palisandro), 0, 0.42, 0.18));
    if (conBrazo) { g.add(pon(caja(0.17, 1.3, 0.1, cedro, { r: 0.02 }), 0, 1.83, 0.1)); g.add(pon(caja(0.18, 1.32, 0.03, ebano), 0, 1.83, 0.17)); g.add(pon(caja(0.24, 0.4, 0.07, palisandro, { r: 0.02 }), 0, 2.68, 0.06, -0.15)); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) g.add(pon(bola(0.03, hueso, 8), s * 0.15, 2.58 + i * 0.1, 0.06)); }
    g.scale.setScalar(e); return g;
  };

  /* ---------- andamio, con gente afinando ---------- */
  const A = new T.Group(); pon(A, -0.72, 0, -0.46); raiz.add(A);
  const ax = [-0.24, 0.24], az = [-0.2, 0.2], alto = 2.52;
  for (const x of ax) for (const z of az) { A.add(liston([x, 0, z], [x, alto, z], 0.026, abedul)); A.add(pon(caja(0.07, 0.016, 0.07, laton, { r: 0.003 }), x, 0.008, z)); }
  const niveles = [0.62, 1.24, 1.86, 2.42];
  niveles.forEach((y, i) => {
    for (const z of az) { A.add(liston([-0.28, y - 0.03, z], [0.28, y - 0.03, z], 0.019, abedul)); const f = i % 2 ? 1 : -1, ya = i ? niveles[i - 1] : 0; A.add(liston([-0.24 * f, ya + 0.03, z + 0.014], [0.24 * f, y - 0.06, z + 0.014], 0.013, balsa)); }
    for (const x of ax) { A.add(liston([x, y - 0.03, -0.24], [x, y - 0.03, 0.24], 0.019, abedul)); if (i < 3) A.add(liston([x, y + 0.2, -0.2], [x, y + 0.2, 0.2], 0.012, balsa)); }
    const largo = i === 3 ? 1.0 : 0.54, dx = i === 3 ? 0.22 : 0;
    for (let j = 0; j < 4; j++) A.add(pon(caja(largo - r(0, 0.03), 0.014, 0.1, j % 2 ? balsa : abedul, { r: 0.003 }), dx, y - 0.013, -0.165 + j * 0.11));
  });
  A.add(liston([0.24, 1.86, 0.17], [0.66, 2.39, 0.17], 0.02, abedul)); A.add(liston([0.24, 1.86, -0.17], [0.66, 2.39, -0.17], 0.02, abedul));
  // barandal de arriba, con listón de color
  for (const x of [-0.26, 0.02, 0.3]) A.add(liston([x, 2.42, 0.215], [x, 2.62, 0.215], 0.014, abedul));
  A.add(liston([-0.28, 2.615, 0.215], [0.32, 2.615, 0.215], 0.014, pintura('#d8452e', 0.6)));
  const escalera = (x0, y0, z0, x1, y1, z1, w = 0.075) => { const n = Math.round(Math.hypot(x1 - x0, y1 - y0, z1 - z0) / 0.062); for (const s of [-1, 1]) A.add(liston([x0, y0, z0 + s * w / 2], [x1, y1, z1 + s * w / 2], 0.011, balsa)); for (let i = 1; i < n; i++) { const f = i / n; A.add(barra([x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, z0 - w / 2], [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, z0 + w / 2], 0.0036, balsa, 5)); } };
  escalera(-0.36, 0, 0.05, -0.27, 0.7, 0.05); escalera(-0.36, 0.62, -0.08, -0.27, 1.32, -0.08); escalera(-0.36, 1.24, 0.05, -0.27, 1.94, 0.05); escalera(-0.36, 1.86, -0.08, -0.27, 2.5, -0.08);
  A.add(pon(persona({ brazoI: [2.1, 0.05], brazoD: [1.5, 0.1], gira: Math.PI / 2 }), 0.62, 2.422, 0.02));
  A.add(pon(persona({ brazoI: [0.5, 0.2], brazoD: [2.7, 0.15], gira: 0.4 }), -0.08, 1.248, 0.06));
  A.add(pon(grupo(caja(0.09, 0.06, 0.06, pintura('#d8452e', 0.6), { r: 0.006 }), pon(caja(0.045, 0.008, 0.008, laton), 0, 0.038, 0)), -0.1, 2.45, -0.06));
  { const m = mini(abeto, 0.115); A.add(pon(m, 0.1, 1.868, -0.02, -0.12, 0.3, 0)); }

  /* ---------- atril con la app en pantalla ---------- */
  const M = new T.Group(); pon(M, -0.98, 0, 0.52, 0, 0.3, 0); raiz.add(M);
  for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.55; M.add(barra([0, 0.17, 0], [Math.sin(a) * 0.24, 0.012, Math.cos(a) * 0.24], 0.011, mat('hierro'))); M.add(pon(bola(0.017, pintura('#d8452e'), 10), Math.sin(a) * 0.24, 0.014, Math.cos(a) * 0.24)); }
  M.add(barra([0, 0.1, 0], [0, 0.5, 0], 0.015, mat('hierro'), 12)); M.add(pon(cilindro(0.023, 0.023, 0.05, laton, 16), 0, 0.34, 0)); M.add(pon(cilindro(0.021, 0.021, 0.035, laton, 16), 0, 0.17, 0));
  const P = new T.Group(); pon(P, 0, 0.66, 0.02, -0.2); M.add(P);
  P.add(pon(caja(1.14, 0.74, 0.02, mat('hierro'), { r: 0.009 }), 0, 0, -0.034)); P.add(pon(caja(1.14, 0.022, 0.085, mat('hierro'), { r: 0.008 }), 0, -0.365, 0.005)); P.add(pon(caja(1.14, 0.034, 0.012, laton, { r: 0.004 }), 0, -0.354, 0.046));
  P.add(pon(caja(1.06, 0.68, 0.028, pintura('#15171c', 0.35), { r: 0.012, lados: 2 }), 0, 0.0, -0.008));
  P.add(pon(k.pantalla(1.0, 0.625, pieza.capturas.pc, sala.refresca), 0, 0.0, 0.0075));

  /* ---------- patio de trabajo ---------- */
  const B = new T.Group(); pon(B, 1.18, 0, 0.02, 0, -0.28, 0); raiz.add(B);
  B.add(pon(caja(0.62, 0.035, 0.27, nogal, { r: 0.006 }), 0, 0.235, 0)); B.add(pon(caja(0.56, 0.02, 0.21, abedul, { r: 0.004 }), 0, 0.09, 0));
  for (const x of [-0.27, 0.27]) for (const z of [-0.1, 0.1]) B.add(liston([x, 0, z], [x, 0.22, z], 0.032, nogal));
  B.add(pon(caja(0.075, 0.07, 0.05, mat('acero'), { r: 0.005 }), 0.3, 0.25, 0.13)); B.add(barra([0.24, 0.245, 0.17], [0.36, 0.245, 0.17], 0.005, mat('acero')));
  { const m = mini(abeto, 0.2, false); B.add(pon(m, -0.25, 0.283, 0.02, -Math.PI / 2, 0, -Math.PI / 2)); }
  B.add(pon(grupo(caja(0.085, 0.024, 0.03, abedul, { r: 0.004 }), pon(caja(0.014, 0.03, 0.02, nogal), 0.026, 0.022, 0), pon(caja(0.022, 0.02, 0.022, laton), -0.012, 0.018, 0)), 0.17, 0.267, -0.03, 0, 0.5));
  B.add(pon(persona({ brazoI: [1.0, 0.05], brazoD: [1.2, 0.05], inclina: 0.25, gira: Math.PI + 0.2 }), 0.12, 0, 0.27));
  for (let i = 0; i < 26; i++) { // virutas
    const g = new T.Mesh(new T.TorusGeometry(r(0.009, 0.02), r(0.0018, 0.0032), 4, 12, r(2, 5.4)), i % 3 ? balsa : abeto); g.scale.z = 2.6; g.castShadow = g.receiveShadow = true;
    raiz.add(pon(g, 1.15 + r(-0.42, 0.4), 0.014, 0.24 + r(-0.1, 0.2), r(0, 3), r(0, 3), r(0, 3)));
  }
  // perchero con guitarras terminadas
  const R = new T.Group(); pon(R, 1.2, 0, -0.66, 0, -0.2, 0); raiz.add(R);
  for (const x of [-0.34, 0.34]) { R.add(liston([x, 0, 0], [x, 1.02, 0], 0.03, nogal)); R.add(liston([x, 0.016, -0.16], [x, 0.016, 0.16], 0.03, nogal)); R.add(liston([x, 0.02, 0.13], [x, 0.22, 0.012], 0.018, nogal)); }
  R.add(liston([-0.4, 1.0, 0.012], [0.4, 1.0, 0.012], 0.034, nogal));
  [cedro, abeto, mat('abeto', { color: '#c9853f' })].forEach((m, i) => { const x = -0.22 + i * 0.22; R.add(pon(mini(m, 0.262), x, 0.21 + (i % 2) * 0.012, 0.05, 0.02, 0, (i - 1) * 0.02)); R.add(barra([x, 0.985, 0.03], [x, 0.965, 0.085], 0.006, laton)); });
  // tablas recargadas en el cuerpo y cuna de apoyo
  for (let i = 0; i < 4; i++) raiz.add(pon(caja(0.1, r(0.62, 0.92), 0.018, [abeto, palisandro, abedul, cedro][i], { r: 0.003, veta: 'y' }), -0.42 + i * 0.012 + 0.0, 0.4, 0.02 - i * 0.026 - 0.18, -0.16, 0.25, 0.06 - i * 0.03));
  for (const x of [-0.12, 0.68]) { raiz.add(pon(caja(0.1, 0.13, 0.66, nogal, { r: 0.01, veta: 'z' }), x, 0.06, -0.42)); }
  raiz.add(pon(caja(0.98, 0.05, 0.1, nogal, { r: 0.008 }), 0.28, 0.04, -0.62));
  // sombras de contacto
  for (const [x, z, w, d, f] of [[0.28, -0.42, 1.7, 1.05, 0.6], [-0.72, -0.46, 0.85, 0.75, 0.35], [-0.98, 0.5, 0.75, 0.65, 0.35], [1.18, 0.02, 0.95, 0.55, 0.45], [1.2, -0.66, 1.0, 0.5, 0.4]]) raiz.add(pon(k.sombra(w, d, f), x, 0.0035, z, -Math.PI / 2));

  k.fundir(raiz);

  /* ---------- movimiento ---------- */
  let reloj = 5.2, gira = 0, pulso = 0;
  const tocaCuerda = (c, f = 0.02) => { const q = cuerdas[c - 1]; q.amp = Math.max(q.amp, f); };
  const rasguea = () => { for (let c = 6; c >= 1; c--) sala.luego(() => tocaCuerda(c, 0.034), (6 - c) * 55); gira = 1; pulso = 1; };
  const mueve = (dt) => {
    reloj += dt;
    for (const b of bajan) {
      const t0 = b.i * PASO, vuelta = Math.floor((reloj - t0) / ciclo), t = (((reloj - t0) % ciclo) + ciclo) % ciclo, f = t / CAIDA;
      b.o.visible = f < 1.04; if (!b.o.visible) continue;
      const y = NUEZ - 0.05 - Math.min(1, f) * (NUEZ - 0.05 - BOCA), cae = Math.max(0, (f - 0.97) / 0.07);
      b.o.position.set(xCuerda(b.c, y) + 0.012, y - cae * 0.05, zCuerda(y) + 0.02 - cae * 0.26);
      b.o.scale.setScalar(Math.max(0.001, Math.min(1, f * 14) * (1 - cae * 0.55)));
      if (f >= 0.97 && b.sono !== vuelta) { b.sono = vuelta; tocaCuerda(b.c, 0.021); enPiso[b.i].luz = 1; pulso = Math.max(pulso, 0.55); }
    }
    for (const p of enPiso) { p.luz = Math.max(0, p.luz - dt * 0.75); p.m.emissiveIntensity = 0.04 + p.luz * 0.75; p.o.position.y = 0.016 + Math.sin(Math.min(1, p.luz) * Math.PI) * 0.022; }
    for (const q of cuerdas) { q.amp *= Math.exp(-dt * 1.7); if (q.amp < 0.0006) q.amp = 0; dibujaCuerda(q, reloj); }
    if (gira > 0) { gira = Math.max(0, gira - dt * 0.7); clavijas.forEach((c, i) => { c.rotation.x += dt * gira * (i % 2 ? 3.4 : -3.4); }); }
    pulso = Math.max(0, pulso - dt * 1.1);
  };
  for (let i = 0; i < 40; i++) mueve(0.05); // que al abrir ya haya notas y cuerdas en marcha

  return {
    grupo: raiz, base: 0.205,
    marco: { ancho: 3.6, alto: 3.35, centro: [0, 1.42, 0.1] },
    cerca: { ancho: 2.7, alto: 3.2, centro: [0.02, 1.45, 0.1], giro: 0.12 },
    foco: { x: 0.72, y: 0.62, z: 0.02, color: '#ffc27a', fuerza: () => 1.1 + pulso * 1.3, alcance: 1.5 }, // luz dentro del cuerpo
    anima: mueve,
    toca: rasguea,
    plano(g, w, h) { // dibujo técnico para el cuadro de la pared
      const e = h / 3.5, x0 = w / 2, y0 = h * 0.9, X = (x) => x0 + x * e, Y = (y) => y0 - y * e;
      const traza = (pts, c) => { g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1])))); c && g.closePath(); g.stroke(); };
      g.lineWidth = 2.4; traza(orilla.map((p) => [p.x, p.y]), true); g.lineWidth = 1.1; traza(adentro(0.03).map((p) => [p.x, p.y]), true);
      for (const q of [0.158, 0.17, 0.218]) { g.beginPath(); g.arc(X(0), Y(BOCA), q * e, 0, 7); g.stroke(); }
      traza([[-0.27, 0.392], [0.215, 0.392], [0.215, 0.448], [-0.27, 0.448]], true); traza([[-0.093, 1.165], [-0.075, NUEZ], [-0.118, NUEZ + 0.09], [-0.118, NUEZ + 0.4], [0, NUEZ + 0.47], [0.118, NUEZ + 0.4], [0.118, NUEZ + 0.09], [0.075, NUEZ], [0.093, 1.165]], true);
      for (let c = 1; c <= 6; c++) traza([[xCuerda(c, S0), S0], [xCuerda(c, NUEZ), NUEZ]]);
      for (let n = 0; n <= 12; n++) { const y = NUEZ - L * (1 - 2 ** (-n / 12)); traza([[-0.08, y], [0.08, y]]); }
      g.setLineDash([12, 5, 2, 5]); traza([[0, -0.12], [0, 3.1]]); traza([[CORTE, 0.02], [CORTE, 1.52]]); g.setLineDash([]);
      traza([[-0.95, 0], [-0.95, 1.55]]); for (const y of [0, 1.55]) { traza([[-1.02, y], [-0.75, y]]); traza([[-0.98, y - 0.03], [-0.92, y + 0.03]]); }
      traza([[0.95, S0], [0.95, NUEZ]]); for (const y of [S0, NUEZ]) { traza([[0.3, y], [1.02, y]]); traza([[0.92, y - 0.03], [0.98, y + 0.03]]); }
    },
  };
}
