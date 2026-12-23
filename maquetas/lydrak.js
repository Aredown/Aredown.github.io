// Lydrak: el museo abierto por un lado. La pintura verde de su portada escurre por
// el techo, sale de un bote gigante y cruza la sala como río.

const VERDE = '#23a63f', ROJO = '#d9291f', AMARILLO = '#f2bf12', AZUL = '#1a3fe0';
export default function crear(k, pieza, sala) {
  const { T, mat, pintura, caja, placa, cilindro, barra, liston, cable, pon, grupo, bola, persona, torno, vivo } = k;
  const raiz = new T.Group(), r = k.azar(31);
  const negro = pintura('#15171a', 0.62), blanco = pintura('#e4dfd3', 0.92), verde = pintura(VERDE, 0.13, { envMapIntensity: 1.6 }), hierro = mat('hierro'), nogal = mat('nogal');
  const col = [pintura(VERDE, 0.4), pintura(ROJO, 0.4), pintura(AMARILLO, 0.4), pintura(AZUL, 0.4)];

  raiz.add(k.peana(3.3, 2.2, mat('cartongris')));
  /* edificio: piso de terrazo, muros blancos por dentro y negros por fuera */
  const X0 = -1.42, X1 = 1.3, Z0 = -0.93, Z1 = 0.62, ALTO = 1.46, P = 0.07;
  const terrazo = new T.MeshStandardMaterial({ roughness: 0.38, map: k.textura(k.lienzo(1024, 640, (g, w, h) => { g.fillStyle = '#cbc7bd'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { g.fillStyle = ['#9b978d', '#e6e2d8', '#7c7970', '#b4afa4', '#9b978d', VERDE, ROJO, AZUL, AMARILLO][Math.floor(r(0, i % 5 ? 4.99 : 8.99))]; g.beginPath(); g.ellipse(r(0, w), r(0, h), r(1.5, 7), r(1.5, 5), r(0, 3), 0, 7); g.fill(); } }), { repite: false }) });
  raiz.add(pon(caja(X1 - X0, 0.05, Z1 - Z0, negro, { r: 0.008 }), (X0 + X1) / 2, 0.025, (Z0 + Z1) / 2));
  const suelo = new T.Mesh(new T.PlaneGeometry(X1 - X0 - 0.04, Z1 - Z0 - 0.04), terrazo); suelo.receiveShadow = true; suelo.userData.suelto = true; raiz.add(pon(suelo, (X0 + X1) / 2, 0.0515, (Z0 + Z1) / 2, -Math.PI / 2));
  const muro = (w, h, d, x, y, z) => { raiz.add(pon(caja(w, h, d, negro, { r: 0.008 }), x, y, z)); };
  muro(X1 - X0, ALTO, P, (X0 + X1) / 2, 0.05 + ALTO / 2, Z0); raiz.add(pon(caja(X1 - X0 - 0.09, ALTO - 0.02, 0.02, blanco, { r: 0.003 }), (X0 + X1) / 2, 0.05 + ALTO / 2, Z0 + P / 2 + 0.008));
  { // muro izquierdo con ventana, cortado en escalón
    const f = new T.Shape(); f.moveTo(0, 0); f.lineTo(1.55, 0); f.lineTo(1.55, 0.42); f.lineTo(1.22, 0.42); f.lineTo(1.22, 0.95); f.lineTo(0.9, 0.95); f.lineTo(0.9, ALTO); f.lineTo(0, ALTO); f.closePath();
    const v = new T.Path(); v.moveTo(0.22, 0.5); v.lineTo(0.22, 1.12); v.lineTo(0.78, 1.12); v.lineTo(0.78, 0.5); v.closePath(); f.holes.push(v);
    raiz.add(pon(placa(f, P, negro, { bisel: 0.006 }), X0, 0.05, Z0, 0, -Math.PI / 2, 0)); raiz.add(pon(placa(f, 0.02, blanco, { bisel: 0.002 }), X0 + P / 2 + 0.008, 0.05, Z0, 0, -Math.PI / 2, 0));
    for (const [y, z, a, b] of [[0.86, Z0 + 0.5, 0.02, 0.58], [0.86, Z0 + 0.5, 0.63, 0.02]]) raiz.add(pon(caja(0.03, a, b, hierro, { r: 0.004 }), X0, y, z));
    raiz.add(pon(caja(0.008, 0.62, 0.56, k.vidrio('#a9d3dd', 0.35), { r: 0.001 }), X0, 0.86, Z0 + 0.5));
  }
  muro(P, ALTO, 0.62, X1, 0.05 + ALTO / 2, Z0 + 0.31); muro(P, 0.5, 0.5, X1, 0.3, Z0 + 0.84); raiz.add(pon(caja(0.02, ALTO - 0.02, 0.58, blanco, { r: 0.003 }), X1 - P / 2 - 0.008, 0.05 + ALTO / 2, Z0 + 0.32));
  // muro intermedio con arco: separa la rotonda
  { const f = new T.Shape(); f.moveTo(0, 0); f.lineTo(0.12, 0); f.lineTo(0.12, 0.6); f.absarc(0.33, 0.6, 0.21, Math.PI, 0, true); f.lineTo(0.54, 0); f.lineTo(0.72, 0); f.lineTo(0.72, ALTO); f.lineTo(0, ALTO); f.closePath(); raiz.add(pon(placa(f, 0.05, blanco, { bisel: 0.005 }), 0.38, 0.05, Z0 + 0.02, 0, -Math.PI / 2, 0)); }

  /* techo cortado, tragaluz y pintura que escurre */
  const TY = 0.05 + ALTO + 0.03, ZT = Z0 + 0.72;
  { const f = new T.Shape(); f.moveTo(X0 - 0.06, 0); f.lineTo(X1 + 0.06, 0); f.lineTo(X1 + 0.06, 0.8); f.lineTo(X0 - 0.06, 0.8); f.closePath(); const v = new T.Path(); v.moveTo(-1.0, 0.24); v.lineTo(-1.0, 0.6); v.lineTo(-0.25, 0.6); v.lineTo(-0.25, 0.24); v.closePath(); f.holes.push(v); raiz.add(pon(placa(f, 0.065, negro, { bisel: 0.008 }), 0, TY, ZT, -Math.PI / 2)); }
  for (let i = 0; i < 4; i++) raiz.add(pon(caja(0.014, 0.02, 0.36, hierro, { r: 0.003 }), -1.0 + i * 0.25, TY + 0.03, ZT - 0.42));
  const gotas = [], goteo = () => { // el borde escurrido de su portada
    const s = new T.Shape(), a = X0 - 0.07, b = X1 + 0.07; s.moveTo(a, 0.02); s.lineTo(b, 0.02); let x = b; const g = 0.026;
    while (x > a + 0.22) { const q = r(0.034, 0.058), h = r() > 0.78 ? r(0.26, 0.4) : r(0.09, 0.2), cx = x - q; s.lineTo(x, -h + q); s.absarc(cx, -h + q, q, 0, -Math.PI, true); gotas.push([cx, -h, q]); s.lineTo(cx - q, -0.06); s.absarc(cx - q - g, -0.06, g, 0, Math.PI, false); x = cx - q - 2 * g; }
    s.lineTo(x, -0.1); s.absarc((x + a) / 2, -0.1, (x - a) / 2, 0, -Math.PI, true); s.closePath(); return s; };
  raiz.add(pon(placa(goteo(), 0.05, verde, { bisel: 0.02, curvas: 14 }), 0, TY + 0.03, ZT + 0.03)); raiz.add(pon(caja(X1 - X0 + 0.13, 0.026, 0.22, verde, { r: 0.012, lados: 2 }), (X0 + X1) / 2, TY + 0.04, ZT - 0.065));
  const L = k.letras('LYDRAK', 0.4, 0.13, pintura('#f0ece2', 0.55), { ancho: 1.42, bisel: 0.01 }); raiz.add(pon(L, -0.1, TY + 0.06, ZT - 0.2)); for (let i = 0; i < 6; i++) raiz.add(liston([-1.05 + i * 0.38, TY, ZT - 0.42], [-1.05 + i * 0.38, TY + 0.34, ZT - 0.28], 0.018, hierro));

  /* río y bote gigante */
  const rio = cable([[0, 0, 0], [0, 0, 1]], 0.01, verde, 2, 3); rio.geometry.dispose();
  const camino = new T.CatmullRomCurve3([[1.26, 0, 0.72], [0.98, 0, 0.6], [0.72, 0, 0.34], [0.35, 0, 0.3], [0.05, 0, 0.02], [-0.32, 0, -0.08], [-0.62, 0, 0.12]].map((p) => new T.Vector3(...p))).getSpacedPoints(60);
  const ladoA = [], ladoB = []; camino.forEach((p, i) => { const q = camino[Math.min(60, i + 1)], o = camino[Math.max(0, i - 1)], t = q.clone().sub(o).normalize(), w = 0.085 + Math.sin(i * 0.42) * 0.022 + (i < 10 ? (10 - i) * 0.007 : 0); ladoA.push(new T.Vector2(p.x - t.z * w, -(p.z + t.x * w))); ladoB.unshift(new T.Vector2(p.x + t.z * w, -(p.z - t.x * w))); });
  raiz.add(pon(placa(new T.Shape([...ladoA, ...ladoB]), 0.026, verde, { bisel: 0.012 }), 0, 0.062, 0, -Math.PI / 2));
  raiz.add(pon(cilindro(0.24, 0.255, 0.026, verde, 40), -0.68, 0.062, 0.14)); { const s = new T.Shape(); for (let i = 0; i < 40; i++) { const a = i / 40 * 6.2832, q = 0.27 + Math.sin(a * 3) * 0.05 + Math.sin(a * 5 + 1) * 0.03; s[i ? 'lineTo' : 'moveTo'](1.32 + Math.cos(a) * q, -0.8 + Math.sin(a) * q * 0.72); } raiz.add(pon(placa(s, 0.03, verde, { bisel: 0.013 }), 0, 0.012, 0, -Math.PI / 2)); }
  const bote = new T.Group(); pon(bote, 1.37, 0.31, 0.62, 0.0, 0.0, 1.95); bote.rotation.order = 'YXZ'; bote.rotation.y = 0.9;
  bote.add(torno([[0, -0.3], [0.25, -0.3], [0.262, -0.29], [0.262, -0.27], [0.25, -0.26], [0.25, 0.25], [0.262, 0.26], [0.262, 0.285], [0.24, 0.29], [0.235, 0.24], [0.235, -0.27]], mat('acero', { roughness: 0.42, side: 2 }), 44)); bote.add(pon(cilindro(0.236, 0.236, 0.01, verde, 40), 0, 0.2, 0));
  const eti = new T.Mesh(new T.CylinderGeometry(0.2525, 0.2525, 0.36, 44, 1, true), new T.MeshStandardMaterial({ roughness: 0.6, map: k.textura(k.lienzo(1024, 256, (g, w, h) => { g.fillStyle = '#111214'; g.fillRect(0, 0, w, h); g.fillStyle = VERDE; for (let x = 0; x < w; x += 46) { const q = r(40, 130); g.beginPath(); g.roundRect(x, -30, 34, q + 30, 17); g.fill(); g.fillRect(x, -10, 46, 48); } }), { repite: false }) })); eti.userData.suelto = true; eti.castShadow = true; bote.add(eti); raiz.add(bote);

  /* obras: la página grande y cuadros de muestra propios */
  raiz.add(pon(k.marcoPantalla(1.18, pieza.capturas.pc, sala.refresca, negro, { borde: 0.03, fondo: 0.045 }), -0.5, 0.78, Z0 + 0.075));
  const cuadro = (w, h, f) => grupo(caja(w + 0.03, h + 0.03, 0.03, negro, { r: 0.004 }), pon(k.lamina(w, h, k.lienzo(Math.round(w * 700), Math.round(h * 700), f), { rugosidad: 0.4 }), 0, 0, 0.0165));
  const rayas = (g, w, h) => { const c = [AZUL, ROJO, AMARILLO, VERDE]; g.fillStyle = '#efeade'; g.fillRect(0, 0, w, h); c.forEach((q, i) => { g.fillStyle = q; const y = h * (0.78 - i * 0.2); g.fillRect(0, 0, w, y); for (let x = 0; x < w; x += w / 9) { g.beginPath(); g.roundRect(x, y - 10, w / 15, r(12, h * 0.2), w / 30); g.fill(); } }); };
  const aros = (g, w, h) => { g.fillStyle = AMARILLO; g.fillRect(0, 0, w, h); [AZUL, '#efeade', ROJO, VERDE].forEach((q, i) => { g.fillStyle = q; g.beginPath(); g.ellipse(w * 0.52, h * 0.5, w * (0.42 - i * 0.1), h * (0.42 - i * 0.1), 0.3, 0, 7); g.fill(); }); };
  const ondas = (g, w, h) => { g.fillStyle = '#15171a'; g.fillRect(0, 0, w, h); g.lineWidth = w * 0.1; [VERDE, AMARILLO, AZUL, ROJO].forEach((q, i) => { g.strokeStyle = q; g.beginPath(); g.arc(w, h, w * (1.15 - i * 0.24), 0, 7); g.stroke(); }); };
  raiz.add(pon(cuadro(0.3, 0.42, rayas), 0.62, 0.8, Z0 + 0.068)); raiz.add(pon(cuadro(0.3, 0.3, aros), 1.0, 0.92, Z0 + 0.068)); raiz.add(pon(cuadro(0.3, 0.22, ondas), 1.0, 0.6, Z0 + 0.068)); raiz.add(pon(cuadro(0.3, 0.38, ondas), X1 - 0.062, 0.85, Z0 + 0.36, 0, -Math.PI / 2, 0));
  // rieles con focos
  raiz.add(pon(caja(1.5, 0.014, 0.02, hierro, { r: 0.003 }), -0.5, TY - 0.05, Z0 + 0.42)); raiz.add(pon(caja(0.75, 0.014, 0.02, hierro, { r: 0.003 }), 0.88, TY - 0.05, Z0 + 0.42));
  for (const x of [-1.05, -0.68, -0.32, 0.05, 0.68, 1.02]) raiz.add(pon(grupo(barra([0, 0, 0], [0, -0.06, 0], 0.005, hierro, 6), pon(cilindro(0.022, 0.026, 0.07, hierro, 14), 0, -0.085, -0.012, 0.6), pon(cilindro(0.02, 0.02, 0.004, k.luzPropia('#ffe6b8', 1.7), 14), 0, -0.114, -0.033, 0.6)), x, TY - 0.05, Z0 + 0.42));

  /* mostrador verde con caja registradora */
  const M = new T.Group(); pon(M, 0.9, 0.05, -0.05, 0, -0.35, 0); raiz.add(M); M.add(pon(caja(0.56, 0.23, 0.2, col[0], { r: 0.03, lados: 3 }), 0, 0.13, 0)); M.add(pon(caja(0.6, 0.03, 0.24, blanco, { r: 0.014, lados: 2 }), 0, 0.26, 0)); M.add(pon(caja(0.5, 0.012, 0.19, col[2], { r: 0.003 }), 0, 0.012, 0.012));
  M.add(pon(caja(0.17, 0.05, 0.13, col[1], { r: 0.01 }), -0.08, 0.3, 0)); M.add(pon(caja(0.15, 0.07, 0.07, col[1], { r: 0.014, lados: 2 }), -0.08, 0.35, -0.02, -0.35)); M.add(pon(caja(0.1, 0.035, 0.02, hierro, { r: 0.004 }), -0.08, 0.405, -0.035)); for (let i = 0; i < 12; i++) M.add(pon(bola(0.007, blanco, 8), -0.128 + (i % 4) * 0.032, 0.352 + Math.floor(i / 4) * 0.016, 0.022 - Math.floor(i / 4) * 0.008));
  M.add(barra([0.02, 0.33, 0], [0.05, 0.4, 0], 0.005, mat('acero'))); M.add(pon(bola(0.012, hierro, 10), 0.05, 0.4, 0));
  /* caballete, banquito y planta */
  const C = new T.Group(); pon(C, -1.1, 0.05, 0.12, 0, 0.55, 0); raiz.add(C); for (const s of [-1, 1]) C.add(liston([s * 0.13, 0, 0.05], [s * 0.05, 0.6, -0.02], 0.017, nogal)); C.add(liston([0, 0, -0.17], [0, 0.56, -0.03], 0.017, nogal)); C.add(pon(caja(0.34, 0.02, 0.05, nogal), 0, 0.2, 0.05));
  C.add(pon(grupo(caja(0.3, 0.3, 0.02, mat('papel'), { r: 0.003 }), pon(k.lamina(0.29, 0.29, k.lienzo(300, 300, (g, w) => { g.fillStyle = '#efeade'; g.fillRect(0, 0, w, w); g.lineWidth = 26; g.lineCap = 'round'; g.strokeStyle = ROJO; g.beginPath(); g.moveTo(40, 215); g.lineTo(130, 190); g.moveTo(190, 225); g.lineTo(255, 205); g.stroke(); g.strokeStyle = AMARILLO; g.beginPath(); g.moveTo(120, 262); g.lineTo(220, 258); g.stroke(); g.fillStyle = VERDE; g.fillRect(0, 0, w, 70); for (let x = 0; x < w; x += 34) { g.beginPath(); g.roundRect(x, 40, 22, r(40, 150), 11); g.fill(); } }), { rugosidad: 0.4 }), 0, 0, 0.0115)), 0, 0.36, 0.045, -0.12));
  C.add(pon(cilindro(0.06, 0.06, 0.014, col[2], 20), 0.26, 0.19, 0.06)); for (let i = 0; i < 3; i++) C.add(barra([0.26 + Math.sin(i * 2.1) * 0.03, 0.185, 0.06 + Math.cos(i * 2.1) * 0.03], [0.26 + Math.sin(i * 2.1) * 0.06, 0, 0.06 + Math.cos(i * 2.1) * 0.06], 0.006, col[2], 6)); C.add(pon(cilindro(0.02, 0.018, 0.04, hierro, 12), 0.26, 0.217, 0.06)); for (let i = 0; i < 4; i++) C.add(barra([0.26, 0.22, 0.06], [0.26 + r(-0.02, 0.02), 0.31, 0.06 + r(-0.02, 0.02)], 0.003, nogal, 5));
  const H = new T.Group(); pon(H, -1.22, 0.05, -0.66); raiz.add(H); H.add(pon(torno([[0, 0], [0.06, 0], [0.085, 0.13], [0.09, 0.14], [0.075, 0.14], [0.07, 0.12], [0, 0.12]], col[2], 24), 0, 0, 0)); const hoja = new T.Shape(); hoja.moveTo(0, 0); hoja.bezierCurveTo(0.1, 0.03, 0.09, 0.15, 0, 0.21); hoja.bezierCurveTo(-0.09, 0.15, -0.1, 0.03, 0, 0); for (const s of [-1, 1]) for (const y of [0.07, 0.115]) { const q = new T.Path(); q.absellipse(s * 0.04, y, 0.017, 0.007, 0, 6.28, true); hoja.holes.push(q); }
  for (let i = 0; i < 9; i++) { const a = i * 2.4, q = 0.09 + (i % 3) * 0.035, y = 0.24 + (i % 4) * 0.075; H.add(cable([[0, 0.1, 0], [Math.sin(a) * q * 0.4, y * 0.75, Math.cos(a) * q * 0.4], [Math.sin(a) * q, y, Math.cos(a) * q]], 0.004, pintura('#1f6e35', 0.6), 8, 5)); const o = placa(hoja, 0.006, pintura(i % 2 ? '#1f7a38' : '#2b8f45', 0.55), { bisel: 0.002, curvas: 8 }); o.rotation.set(1.05, a, 0, 'YXZ'); o.position.set(Math.sin(a) * q, y, Math.cos(a) * q); H.add(o); }

  /* escultura que gira en el charco */
  raiz.add(pon(cilindro(0.13, 0.14, 0.11, blanco, 36), -0.68, 0.13, 0.14)); const G = vivo(new T.Group()); pon(G, -0.68, 0.19, 0.14); raiz.add(G);
  { const q = new T.Group(); q.add(pon(cilindro(0.11, 0.11, 0.014, mat('laton'), 36), 0, 0, 0)); [[0, 0.09, 0, 0.082, 1], [0.05, 0.22, 0.01, 0.062, 2], [-0.03, 0.325, 0, 0.048, 3], [0.02, 0.405, 0.01, 0.034, 0]].forEach(([x, y, z, a, c]) => q.add(pon(bola(a, pintura([VERDE, ROJO, AMARILLO, AZUL][c], 0.18), 26), x, y, z))); G.add(k.fundir(q)); }

  /* visitas */
  raiz.add(pon(persona({ gira: Math.PI + 0.3, brazoD: [1.5, 0.1] }), -0.28, 0.052, -0.36)); raiz.add(pon(persona({ gira: Math.PI - 0.2 }), -0.15, 0.052, -0.33)); raiz.add(pon(persona({ gira: 0.4, brazoI: [0.9, 0.1] }), 0.88, 0.052, -0.26)); raiz.add(pon(persona({ gira: -0.9, brazoI: [1.9, 0.2], inclina: 0.1 }), -0.24, 0.052, 0.36)); raiz.add(pon(persona({ gira: 2.6, brazoI: [2.6, 0.1], brazoD: [2.4, 0.15] }), 1.02, 0.0, 0.92));
  raiz.add(pon(persona({ gira: 0.3, brazoD: [1.4, 0.2] }), 1.08, TY + 0.055, ZT - 0.28)); raiz.add(barra([1.12, TY + 0.02, ZT - 0.12], [1.13, TY + 0.36, ZT - 0.2], 0.005, nogal, 6)); raiz.add(pon(caja(0.1, 0.03, 0.03, col[0], { r: 0.012, lados: 2 }), 1.12, TY + 0.06, ZT - 0.12));
  raiz.add(pon(k.sombra(3.05, 1.95, 0.45), -0.06, 0.0035, -0.12, -Math.PI / 2)); raiz.add(pon(k.sombra(0.9, 0.7, 0.4), 1.35, 0.004, 0.62, -Math.PI / 2));
  k.fundir(raiz);

  /* gotas que caen */
  const largas = gotas.filter((g) => g[0] < 1.1 && g[0] > X0 + 0.1).sort((a, b) => a[1] - b[1]).slice(0, 8), PISO = 0.056;
  const caen = largas.map(([x, y, q], i) => { const o = vivo(bola(1, verde, 14)), c = vivo(new T.Mesh(new T.CircleGeometry(1, 24), verde)); c.rotation.x = -Math.PI / 2; c.receiveShadow = true; raiz.add(o, c); return { o, c, x, y: TY + 0.03 + y, q: q * 0.55, t: r(0, 3.4), cada: r(2.6, 4.2), i }; });
  let gira = 0, prisa = 0;
  const mueve = (dt) => {
    gira += dt * (0.5 + prisa * 5); prisa = Math.max(0, prisa - dt * 0.55); G.rotation.y = gira;
    for (const g of caen) {
      g.t += dt * (1 + prisa * 1.6); if (g.t > g.cada) g.t -= g.cada; const nace = 0.9, z = ZT + 0.03, t = g.t;
      if (t < nace) { const f = t / nace; g.o.visible = true; g.o.position.set(g.x, g.y + 0.008 - f * 0.03, z); g.o.scale.set(g.q * f, g.q * f * 1.35, g.q * f); } // se hincha en la punta
      else { const y = g.y - 0.022 - 2.4 * (t - nace) ** 2; g.o.visible = y > PISO; g.o.position.set(g.x, y, z); g.o.scale.set(g.q * 0.85, g.q * 1.5, g.q * 0.85); }
      const cae = nace + Math.sqrt((g.y - PISO) / 2.4), f = t - cae; g.c.visible = f > 0; if (f > 0) { const e = Math.min(1, f * 5) * g.q * 2.3 * Math.max(0, 1 - Math.max(0, f - 0.5) * 1.1); g.c.scale.setScalar(Math.max(0.001, e)); g.c.position.set(g.x, 0.0545 + g.i * 0.0002, z); }
    }
  };
  mueve(0.03);
  return {
    grupo: raiz, base: k.ALTO_PEANA, marco: { ancho: 3.5, alto: 2.6, centro: [0, 0.95, 0.05], giro: 0.16 }, cerca: { ancho: 3.05, alto: 2.35, centro: [0, 0.95, 0], giro: 0.1 },
    foco: { x: -0.3, y: 1.2, z: -0.2, color: '#ffe7c4', fuerza: () => 1.5 + prisa * 1.2, alcance: 2.4 }, anima: mueve, toca() { prisa = 1; },
    plano(g, w, h) { // planta del museo
      const e = w / 3.1, X = (x) => w / 2 + (x + 0.06) * e, Y = (z) => h * 0.47 + z * e; g.lineWidth = 9; g.beginPath(); g.moveTo(X(X0), Y(Z1)); g.lineTo(X(X0), Y(Z0)); g.lineTo(X(X1), Y(Z0)); g.lineTo(X(X1), Y(Z1 - 0.46)); g.moveTo(X(0.38), Y(Z0)); g.lineTo(X(0.38), Y(Z0 + 0.13)); g.moveTo(X(0.38), Y(Z0 + 0.56)); g.lineTo(X(0.38), Y(Z0 + 0.74)); g.stroke();
      g.lineWidth = 1.4; g.beginPath(); [...ladoA, ...ladoB].forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](X(p.x), Y(-p.y))); g.closePath(); g.stroke(); for (const q of [0.13, 0.24]) { g.beginPath(); g.arc(X(-0.68), Y(0.14), q * e, 0, 7); g.stroke(); } g.beginPath(); g.arc(X(1.37), Y(0.62), 0.25 * e, 0, 7); g.stroke(); g.save(); g.translate(X(0.9), Y(-0.05)); g.rotate(0.35); g.strokeRect(-0.28 * e, -0.1 * e, 0.56 * e, 0.2 * e); g.restore();
      g.setLineDash([12, 5, 2, 5]); g.beginPath(); g.moveTo(X(X0 - 0.12), Y(ZT)); g.lineTo(X(X1 + 0.12), Y(ZT)); g.stroke(); g.setLineDash([]); g.beginPath(); g.moveTo(X(X0), Y(1.15)); g.lineTo(X(X1), Y(1.15)); for (const x of [X0, X1]) { g.moveTo(X(x), Y(1.07)); g.lineTo(X(x), Y(1.23)); } g.stroke();
    },
  };
}
