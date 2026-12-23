// 天堕みるあ: teatrito partido a la mitad, blanco de un lado y negro del otro. El
// telón abre a la página, la aureola flota arriba y caen plumas.

export default function crear(k, pieza, sala) {
  const { T, mat, pintura, caja, placa, cilindro, barra, liston, cable, pon, grupo, bola, persona, torno, vivo } = k;
  const raiz = new T.Group(), r = k.azar(44), ROSA = '#f7a1c4';
  const blanco = pintura('#ebe7e2', 0.75), negro = pintura('#0b0f1c', 0.82), rosa = pintura(ROSA, 0.65), gris = pintura('#8d8b93', 0.8), laton = mat('laton'), lado = (s) => (s < 0 ? blanco : negro), otro = (s) => (s < 0 ? negro : blanco);

  /* base: mitad y mitad, con trama de puntos en medio */
  raiz.add(k.peana(2.75, 1.9, negro));
  const trama = (w, h, ini = 0.38, fin = 0.62, paso = 22) => k.lienzo(w, h, (g) => { g.fillStyle = '#ebe7e2'; g.fillRect(0, 0, w, h); g.fillStyle = '#17161b'; g.fillRect(w * fin, 0, w, h); let f = 0; for (let y = 0; y < h + paso; y += paso * 0.5, f++) for (let x = w * ini + (f % 2) * paso * 0.5; x < w * fin + paso; x += paso) { const q = Math.min(1, Math.max(0, (x / w - ini) / (fin - ini))); g.beginPath(); g.arc(x, y, q * paso * 0.56, 0, 7); g.fill(); } });
  const piso = new T.Mesh(new T.PlaneGeometry(2.62, 1.77), new T.MeshStandardMaterial({ roughness: 0.8, map: k.textura(trama(1400, 946), { repite: false }) })); piso.receiveShadow = true; piso.userData.suelto = true; raiz.add(pon(piso, 0, 0.002, 0, -Math.PI / 2));

  /* caja del escenario */
  const E = 0.36, ZF = 0.02, ZA = -0.82, V = 1.6, H = 1.0; // piso del escenario, frente, atrás, vano
  for (const s of [-1, 1]) {
    raiz.add(pon(caja(1.12, E, 0.9, lado(s), { r: 0.01 }), s * 0.56, E / 2, -0.38)); raiz.add(pon(caja(0.06, 1.42, 0.8, lado(s), { r: 0.008 }), s * 1.07, E + 0.7, -0.42)); raiz.add(pon(caja(1.1, 0.05, 0.82, lado(s), { r: 0.008 }), s * 0.55, E + 1.42, -0.42));
    for (let i = 0; i < 6; i++) raiz.add(pon(caja(0.176, 0.016, 0.96, otro(s), { r: 0.003, veta: 'z' }), s * (0.09 + i * 0.18), E + 0.006, -0.3)); // tablas del color contrario
    // fachada con arco
    const f = new T.Shape(); f.moveTo(0, E + H + 0.16); f.lineTo(0, 2.22); f.absarc(0, 1.62, 0.6, Math.PI / 2, s > 0 ? 0.2 : Math.PI - 0.2, s > 0); f.lineTo(s * 0.72, 1.86); f.lineTo(s * 1.16, 1.86); f.lineTo(s * 1.16, 0); f.lineTo(s * (V / 2 + 0.02), 0); f.lineTo(s * (V / 2 + 0.02), E + H - 0.24); f.bezierCurveTo(s * (V / 2 + 0.02), E + H, s * V * 0.3, E + H + 0.14, 0, E + H + 0.16); raiz.add(pon(placa(f, 0.09, lado(s), { bisel: 0.012 }), 0, 0, ZF));
    raiz.add(cable([[s * (V / 2 + 0.02), E, 0], [s * (V / 2 + 0.02), E + H - 0.24, 0], [s * (V * 0.42), E + H - 0.02, 0], [s * V * 0.2, E + H + 0.13, 0], [0, E + H + 0.16, 0]].map(([x, y]) => [x, y, ZF + 0.05]), 0.014, rosa, 50, 8));
    for (const x of [0.93, 1.07]) { raiz.add(pon(cilindro(0.035, 0.035, 1.24, otro(s), 20), s * x, 1.0, ZF + 0.075)); for (const y of [0.36, 1.63]) raiz.add(pon(caja(0.1, 0.05, 0.1, otro(s), { r: 0.01 }), s * x, y, ZF + 0.075)); }
    raiz.add(pon(caja(0.34, 0.33, 0.1, otro(s), { r: 0.01 }), s * 1.0, 0.17, ZF + 0.075)); raiz.add(pon(caja(0.5, 0.06, 0.18, otro(s), { r: 0.012 }), s * 0.95, 1.86, ZF + 0.02));
    raiz.add(pon(bola(0.055, lado(s), 20), s * 1.0, 1.945, ZF + 0.02)); raiz.add(pon(new T.Mesh(new T.ConeGeometry(0.03, 0.12, 14), lado(s)), s * 1.0, 2.03, ZF + 0.02));
    // cuernitos de encaje
    for (let i = 0; i < 9; i++) { const o = new T.Mesh(k.vestir(new T.TorusGeometry(0.042, 0.012, 7, 16, Math.PI)), i % 2 ? rosa : otro(s)); o.castShadow = true; raiz.add(pon(o, s * (0.055 + i * 0.112), 0.365, 0.105, Math.PI, 0, 0)); }
    for (let i = 0; i < 11; i++) { const a = 0.24 + i * 0.128, o = new T.Mesh(k.vestir(new T.TorusGeometry(0.036, 0.011, 7, 14, Math.PI)), otro(s)); o.castShadow = true; raiz.add(pon(o, s * Math.cos(a) * 0.6, 1.62 + Math.sin(a) * 0.6, ZF + 0.02, 0, 0, s > 0 ? a - Math.PI / 2 : Math.PI / 2 - a)); }
  }
  raiz.add(pon(caja(2.2, 0.05, 0.05, rosa, { r: 0.014, lados: 2 }), 0, E - 0.005, 0.095)); // orilla rosa
  const faldon = new T.Mesh(new T.PlaneGeometry(1.64, 0.31), new T.MeshStandardMaterial({ roughness: 0.8, map: k.textura(trama(1312, 248, 0.1, 0.9, 26), { repite: false }) })); faldon.userData.suelto = true; faldon.receiveShadow = true; raiz.add(pon(faldon, 0, 0.17, 0.0745));
  // rosetón con cruz y reloj de media luna
  raiz.add(pon(cilindro(0.2, 0.2, 0.05, rosa, 40), 0, 1.78, ZF + 0.05, Math.PI / 2)); raiz.add(pon(cilindro(0.17, 0.17, 0.03, negro, 40), 0, 1.78, ZF + 0.066, Math.PI / 2)); for (const s of [-1, 1]) { const q = new T.Shape(); for (let i = 0; i < 5; i++) { const g = new T.Shape(); const a = s > 0 ? 0.25 + i * 0.26 : Math.PI - 0.25 - i * 0.26; g.absellipse(0.07, 0, 0.068, 0.018, 0, 6.283); raiz.add(pon(placa(g, 0.014, i % 2 ? gris : blanco, { bisel: 0.004, curvas: 8 }), Math.cos(a) * 0.02, 1.71 + Math.sin(a) * 0.02, ZF + 0.088, 0, 0, a)); } } raiz.add(pon(bola(0.026, laton, 14), 0, 1.71, ZF + 0.098));

  /* al fondo, la página */
  raiz.add(pon(caja(2.08, 1.36, 0.02, gris), 0, E + 0.7, ZA)); raiz.add(pon(k.marcoPantalla(1.42, pieza.capturas.pc, sala.refresca, negro, { borde: 0.025, fondo: 0.04 }), 0, E + 0.545, ZA + 0.2));
  for (const s of [-1, 1]) { raiz.add(barra([s * 0.5, E + 1.0, ZA + 0.2], [s * 0.5, E + 1.42, ZA + 0.2], 0.005, laton, 6)); for (let i = 0; i < 2; i++) { const f = new T.Shape(); f.moveTo(0, 0); f.lineTo(0.2, 0); f.lineTo(0.2, 1.3); f.lineTo(0.02, 1.3); f.bezierCurveTo(0.12, 0.9, -0.06, 0.6, 0.03, 0.3); f.closePath(); const o = placa(f, 0.018, i ? otro(s) : gris, { bisel: 0.003 }); o.rotation.y = s > 0 ? 0 : Math.PI; raiz.add(pon(o, s * (0.76 + i * 0.03), E + 0.01, ZA + 0.36 + i * 0.16, 0, s > 0 ? 0 : Math.PI, 0)); } }

  /* telón de tela y bambalina */
  const tela = (w, h, n, m, amp = 0.028) => { const g = new T.PlaneGeometry(w, h, 72, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / w + 0.5) * Math.PI * 2 * n) * amp); g.computeVertexNormals(); const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; };
  const dosCaras = (c) => new T.MeshStandardMaterial({ color: c, roughness: 0.9, side: 2 });
  const telon = [-1, 1].map((s) => { const g = vivo(new T.Group()), o = tela(0.84, 1.16, 9, dosCaras(s < 0 ? '#e9e4df' : '#1d1b22')); o.geometry.translate(-s * 0.42, 0, 0); g.add(o); const orla = tela(0.84, 0.05, 9, dosCaras(ROSA), 0.03); orla.geometry.translate(-s * 0.42, 0, 0); g.add(pon(orla, 0, -0.55, 0.004)); pon(g, s * 0.86, E + 0.6, -0.09); raiz.add(g); return g; });
  for (let i = 0; i < 7; i++) { const s = i - 3, f = new T.Shape(); f.moveTo(-0.125, 0); f.lineTo(0.125, 0); f.bezierCurveTo(0.12, -0.2, -0.12, -0.2, -0.125, 0); raiz.add(pon(placa(f, 0.03, i % 2 ? rosa : s < 0 ? blanco : s > 0 ? negro : gris, { bisel: 0.01 }), s * 0.235, E + H + 0.13 - Math.abs(s) * 0.028, -0.045 - (i % 2) * 0.02)); }

  /* conejito de los dos colores, sobre el escenario */
  const conejo = vivo(new T.Group()); { const c = new T.Group(); const parte = (ra, x, y, z, sx, sy, sz) => { for (const s of [-1, 1]) { const o = new T.Mesh(k.vestir(new T.SphereGeometry(ra, 22, 16, s < 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI)), lado(s)); o.castShadow = true; o.scale.set(sx, sy, sz); o.position.set(x, y, z); c.add(o); } };
    parte(0.12, 0, 0.1, 0, 1.12, 0.9, 1); parte(0.105, 0, 0.255, 0.03, 1.16, 0.92, 0.95); for (const s of [-1, 1]) { const o = bola(0.034, otro(s), 14); o.scale.set(0.85, 2.7, 0.55); c.add(pon(o, s * 0.055, 0.405, 0.0, -0.1, 0, -s * 0.24)); c.add(pon(bola(0.04, lado(s), 14), s * 0.07, 0.025, 0.09)); c.add(pon(bola(0.012, otro(s), 10), s * 0.05, 0.27, 0.122)); const m = bola(0.02, rosa, 12); m.scale.set(1.2, 0.7, 0.4); c.add(pon(m, s * 0.082, 0.235, 0.108)); }
    c.add(pon(bola(0.009, rosa, 8), 0, 0.25, 0.133)); for (const s of [-1, 1]) { const f = new T.Shape(); f.moveTo(0, 0); f.lineTo(s * 0.07, 0.035); f.lineTo(s * 0.07, -0.035); f.closePath(); c.add(pon(placa(f, 0.02, rosa, { bisel: 0.006 }), 0, 0.165, 0.112)); } conejo.add(k.fundir(c)); } pon(conejo, 0.5, E + 0.014, 0.0, 0, -0.3, 0); conejo.scale.setScalar(0.86); raiz.add(conejo);

  /* aureola con espinas, colgada de un arco de alambre */
  const aureola = vivo(new T.Group()); { const g = new T.Group(); for (const [a, m] of [[0.33, negro], [0.29, rosa]]) g.add(pon(new T.Mesh(k.vestir(new T.TorusGeometry(a, a > 0.3 ? 0.02 : 0.011, 10, 64)), m), 0, 0, 0, Math.PI / 2)); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, o = new T.Mesh(k.vestir(new T.ConeGeometry(0.017, 0.085, 8)), i % 2 ? rosa : negro); o.castShadow = true; o.position.set(Math.cos(a) * 0.375, 0, Math.sin(a) * 0.375); o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(Math.cos(a), 0.25, Math.sin(a)).normalize()); g.add(o); } for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; g.add(barra([Math.cos(a) * 0.29, 0, Math.sin(a) * 0.29], [Math.cos(a + 0.5) * 0.33, 0, Math.sin(a + 0.5) * 0.33], 0.006, laton, 6)); } aureola.add(k.fundir(g)); }
  pon(aureola, 0, 2.5, -0.1, 0.24, 0, -0.1); raiz.add(aureola); raiz.add(cable([[0, 1.84, -0.8], [0, 2.4, -0.82], [0, 2.86, -0.5], [0, 2.86, -0.14], [0, 2.8, -0.1]], 0.009, laton, 40, 7)); for (let i = 0; i < 3; i++) { const a = i * 2.094; aureola.add(barra([0, 0.3, 0], [Math.cos(a) * 0.32, 0, Math.sin(a) * 0.32], 0.0025, laton, 4)); }

  /* escalera rosa, candilejas y público */
  for (let i = 0; i < 3; i++) raiz.add(pon(caja(0.4, 0.115, 0.115, i % 2 ? rosa : pintura('#f3c4d8', 0.7), { r: 0.01 }), -0.46, 0.0575 + (2 - i) * 0.115 * 0.98, 0.16 + i * 0.112)); raiz.add(pon(caja(0.4, 0.12, 0.225, rosa, { r: 0.006 }), -0.46, 0.06, 0.18));
  for (let i = 0; i < 7; i++) { const x = -0.1 + i * 0.165; if (i === 3) continue; raiz.add(pon(torno([[0.036, 0], [0.034, 0.02], [0.024, 0.036], [0, 0.042]], laton, 16), x, E + 0.014, 0.075)); raiz.add(pon(bola(0.015, k.luzPropia('#ffe3bd', 2), 8), x, E + 0.028, 0.055)); }
  for (let f = 0; f < 2; f++) for (let i = 0; i < 7; i++) { const x = 0.02 + (i - 0) * 0.185 + (f ? 0.09 : 0) - (f ? 0.18 : 0), z = 0.5 + f * 0.25; if (x > 1.25) continue; const s = x > 0.33 ? 1 : -1; const S = new T.Group(); pon(S, x, 0, z, 0, Math.PI, 0); S.add(pon(caja(0.13, 0.025, 0.11, rosa, { r: 0.008 }), 0, 0.07, 0.01)); S.add(pon(caja(0.13, 0.1, 0.02, rosa, { r: 0.01, lados: 2 }), 0, 0.12, -0.055)); S.add(pon(caja(0.1, 0.06, 0.08, gris), 0, 0.03, 0)); if ((i + f * 2) % 3 !== 1) S.add(persona({ sentada: true, material: otro(s), brazoI: [r(0.2, 0.8), 0.1], brazoD: [r(0.2, 0.7), 0.1] })); raiz.add(S); }
  raiz.add(pon(persona({ gira: -0.5, brazoD: [2.6, 0.1], material: negro }), -0.98, 0, 0.52)); raiz.add(barra([-1.02, 0.36, 0.55], [-0.9, 0.62, 0.62], 0.004, laton, 5));
  // focos en postes
  for (const s of [-1, 1]) { raiz.add(barra([s * 1.24, 0, 0.3], [s * 1.24, 1.35, 0.3], 0.013, mat('hierro'), 10)); raiz.add(pon(cilindro(0.075, 0.085, 0.02, mat('hierro'), 22), s * 1.24, 0.012, 0.3)); for (const y of [1.1, 1.3]) { const g = grupo(cilindro(0.045, 0.055, 0.13, mat('hierro'), 20), pon(cilindro(0.046, 0.046, 0.006, k.luzPropia('#ffe9cf', 1.5), 20), 0, -0.064, 0)); raiz.add(pon(g, s * 1.2, y, 0.27, 0.9, 0, -s * 0.75)); } }
  raiz.add(pon(k.sombra(2.55, 1.25, 0.5), 0, 0.004, -0.34, -Math.PI / 2));
  k.fundir(raiz);

  /* plumas */
  const pl = new T.Shape(); pl.moveTo(0, -0.09); pl.bezierCurveTo(0.045, -0.04, 0.035, 0.05, 0, 0.09); pl.bezierCurveTo(-0.03, 0.05, -0.04, -0.04, 0, -0.09); const gp = new T.ShapeGeometry(pl, 8), pp = gp.attributes.position; for (let i = 0; i < pp.count; i++) pp.setZ(i, -Math.abs(pp.getX(i)) * 0.5 + pp.getY(i) ** 2 * 1.6); gp.computeVertexNormals();
  const NP = 14, plumas = k.muchas(gp, new T.MeshStandardMaterial({ roughness: 0.85, side: 2 }), NP, (i, o, c) => c.set(['#f2eeea', '#2a2830', '#9a98a0', ROSA][i % 4 === 3 && i % 8 !== 3 ? 2 : i % 4]), { colores: true }); raiz.add(plumas);
  const vuela = Array.from({ length: NP }, (_, i) => ({ x: r(-1.15, 1.15), z: r(0.16, 0.75), f: i / NP, p: r(0, 6), e: r(0.7, 1.2) })), o = new T.Object3D(); let reloj = 2, cierra = 0;
  const mueve = (dt) => {
    reloj += dt; cierra = Math.max(0, cierra - dt * 0.36); const c = cierra > 0 ? Math.sin(Math.min(1, cierra) * Math.PI) ** 0.8 : 0, ancho = 0.17 + Math.sin(reloj * 0.8) * 0.008 + c * 0.84;
    telon.forEach((g) => { g.scale.x = ancho; g.scale.z = 1.5 - ancho * 0.6; });
    aureola.rotation.y += dt * (0.35 + c * 5); aureola.position.y = 2.5 + Math.sin(reloj * 1.3) * 0.03; const t = reloj % 4.6, sal = t < 0.7 ? Math.sin(t / 0.7 * Math.PI) : 0; conejo.position.y = E + 0.014 + sal * 0.09 + c * 0.05; conejo.scale.set(0.86 - sal * 0.02, 0.86 + sal * 0.05, 0.86); conejo.rotation.z = Math.sin(reloj * 2) * 0.03;
    vuela.forEach((p, i) => { p.f += dt * (0.07 + c * 0.12); if (p.f > 1) p.f -= 1; const y = 2.7 * (1 - p.f) + 0.03, b = Math.sin(reloj * 1.5 + p.p); o.position.set(p.x + b * 0.14, y, p.z + Math.cos(reloj * 1.1 + p.p) * 0.06); o.rotation.set(-1.1 + b * 0.35, p.p + reloj * 0.3, b * 0.9); o.scale.setScalar(p.e * Math.min(1, p.f * 12, (1 - p.f) * 14)); o.updateMatrix(); plumas.setMatrixAt(i, o.matrix); }); plumas.instanceMatrix.needsUpdate = true;
  };
  mueve(0.03);
  return {
    grupo: raiz, base: k.ALTO_PEANA, marco: { ancho: 3.05, alto: 3.1, centro: [0, 1.28, 0] }, cerca: { ancho: 2.75, alto: 2.9, centro: [0, 1.28, 0], giro: 0.08 },
    foco: { x: 0, y: 1.42, z: -0.22, color: '#fff0f4', fuerza: () => 1.1 + cierra, alcance: 1.8 }, anima: mueve, toca() { if (cierra < 0.25) cierra = 1; },
    plano(g, w, h) { const e = w / 2.8, X = (x) => w / 2 + x * e, Y = (y) => h * 0.88 - y * e; g.lineWidth = 2.4; g.beginPath(); g.moveTo(X(-1.16), Y(0)); g.lineTo(X(-1.16), Y(1.86)); g.lineTo(X(-0.58), Y(1.86)); g.arc(X(0), Y(1.62), 0.6 * e, Math.PI + 0.35, -0.35); g.lineTo(X(1.16), Y(1.86)); g.lineTo(X(1.16), Y(0)); g.closePath(); g.stroke(); g.lineWidth = 1.3; g.beginPath(); g.moveTo(X(-0.82), Y(E)); g.lineTo(X(-0.82), Y(1.12)); g.quadraticCurveTo(X(-0.8), Y(1.5), X(0), Y(1.52)); g.quadraticCurveTo(X(0.8), Y(1.5), X(0.82), Y(1.12)); g.lineTo(X(0.82), Y(E)); g.closePath(); g.stroke(); g.save(); g.beginPath(); g.rect(X(0), 0, w, h); g.clip(); g.globalAlpha = 0.45; for (let i = -20; i < 40; i++) { g.beginPath(); g.moveTo(X(i * 0.1), Y(0)); g.lineTo(X(i * 0.1 + 1.86), Y(1.86)); if (i * 0.1 > -1.8 && i * 0.1 < 1.1) g.stroke(); } g.restore(); g.fillStyle = '#efe9db'; g.fillRect(X(1.17), 0, w, h); for (const a of [0.33, 0.27]) { g.beginPath(); g.ellipse(X(0), Y(2.5), a * e, a * 0.26 * e, 0, 0, 7); g.stroke(); } g.setLineDash([12, 5, 2, 5]); g.beginPath(); g.moveTo(X(0), Y(-0.15)); g.lineTo(X(0), Y(2.75)); g.stroke(); g.setLineDash([]); },
  };
}
