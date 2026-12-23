// 寝琴れな: una pecera con orejas de gata y boina. Adentro nadan los peces de su
// portada y, en el fondo, una gatita duerme en su cama.

export default function crear(k, pieza, sala) {
  const { T, mat, pintura, caja, placa, cilindro, barra, liston, cable, pon, grupo, bola, persona, torno, vivo } = k;
  const raiz = new T.Group(), r = k.azar(77);
  const CIELO = '#bcd6f3', AZUL = '#48629c', NOCHE = '#2b3150', ROSA = '#f4a3b1', PELO = '#dfe5ee';
  const azul = pintura(AZUL, 0.55), noche = pintura(NOCHE, 0.85), pelo = pintura(PELO, 0.8), rosa = pintura(ROSA, 0.7), claro = pintura('#eef1f5', 0.6);

  /* base con los rayos celestes de la portada */
  const rayos = new T.MeshStandardMaterial({ roughness: 0.85, map: k.textura(k.lienzo(1024, 768, (g, w, h) => { g.fillStyle = '#8fb6e4'; g.fillRect(0, 0, w, h); g.fillStyle = '#c3daf5'; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.2832 + 0.2; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 + Math.cos(a) * 900, h / 2 + Math.sin(a) * 900); g.lineTo(w / 2 + Math.cos(a + 0.34) * 900, h / 2 + Math.sin(a + 0.34) * 900); g.fill(); } }), { repite: false }) });
  raiz.add(k.peana(2.75, 1.9, azul)); const tapete = new T.Mesh(new T.PlaneGeometry(2.6, 1.75), rayos); tapete.receiveShadow = true; tapete.userData.suelto = true; raiz.add(pon(tapete, 0, 0.002, 0, -Math.PI / 2));

  /* banco de madera */
  const CX = -0.1, CZ = -0.18, R = 0.74, CY = 1.03;
  raiz.add(pon(cilindro(0.62, 0.6, 0.06, mat('abedul'), 56, 'x'), CX, 0.25, CZ)); raiz.add(pon(new T.Mesh(new T.TorusGeometry(0.61, 0.012, 8, 60), mat('laton')), CX, 0.25, CZ, Math.PI / 2));
  for (let i = 0; i < 4; i++) { const a = i * 1.5708 + 0.6; raiz.add(liston([CX + Math.cos(a) * 0.42, 0.23, CZ + Math.sin(a) * 0.42], [CX + Math.cos(a) * 0.54, 0, CZ + Math.sin(a) * 0.54], 0.055, mat('abedul'))); }
  raiz.add(pon(cilindro(0.42, 0.45, 0.05, noche, 48), CX, 0.3, CZ));

  /* pecera */
  const arco = (a0, a1, q, n = 26) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [Math.max(0, Math.sin(a) * q), CY - Math.cos(a) * q]; });
  const BOCA = 2.42, vidrio = (lado, op) => new T.MeshStandardMaterial({ color: '#d8ecf6', roughness: 0.03, transparent: true, opacity: op, depthWrite: false, side: lado, envMapIntensity: 2.6 });
  const perfil = [...arco(0.42, BOCA, R), [Math.sin(BOCA) * R + 0.03, CY - Math.cos(BOCA) * R + 0.025], [Math.sin(BOCA) * R + 0.055, CY - Math.cos(BOCA) * R + 0.03]].map(([x, y]) => new T.Vector2(x, y));
  const tras = new T.Mesh(new T.LatheGeometry(perfil, 64), vidrio(T.BackSide, 0.16)), frente = new T.Mesh(tras.geometry, vidrio(T.FrontSide, 0.13)); frente.renderOrder = 6; tras.renderOrder = 1;
  const filo = new T.Mesh(new T.TorusGeometry(Math.sin(BOCA) * R + 0.05, 0.016, 10, 64), new T.MeshStandardMaterial({ color: '#e9f6fb', roughness: 0.05, transparent: true, opacity: 0.55, envMapIntensity: 2.5 })); filo.renderOrder = 7;
  const pecera = vivo(new T.Group()); pon(pecera, CX, 0, CZ); raiz.add(pecera); pecera.add(tras, frente, pon(filo, 0, CY - Math.cos(BOCA) * R + 0.03, 0, Math.PI / 2));
  const NIVEL = 2.0, aguaR = Math.sin(NIVEL) * (R - 0.02), aguaY = CY - Math.cos(NIVEL) * (R - 0.02);
  const agua = new T.Mesh(new T.LatheGeometry(arco(0.42, NIVEL, R - 0.02).map(([x, y]) => new T.Vector2(x, y)), 56), new T.MeshStandardMaterial({ color: '#6fa9dd', roughness: 0.1, transparent: true, opacity: 0.2, depthWrite: false, side: T.BackSide })); agua.renderOrder = 2; pecera.add(agua);
  const lamina = new T.Mesh(new T.CircleGeometry(aguaR, 60), new T.MeshStandardMaterial({ color: '#a9d2f0', roughness: 0.06, transparent: true, opacity: 0.42, depthWrite: false, side: 2, envMapIntensity: 1.8 })); lamina.renderOrder = 5; pecera.add(pon(lamina, 0, aguaY, 0, -Math.PI / 2));

  /* fondo: grava, plantas de papel, cama con la gatita */
  const F = new T.Group(); pon(F, CX, 0, CZ); raiz.add(F); const FY = CY - Math.cos(0.72) * (R - 0.03);
  F.add(torno([[0, FY - 0.13], [Math.sin(0.5) * R * 0.94, FY - 0.12], [Math.sin(0.72) * (R - 0.03), FY - 0.012], [0.3, FY + 0.015], [0, FY + 0.02]], pintura('#e8e3d8', 0.95), 48));
  F.add(vivo(k.muchas(new T.IcosahedronGeometry(1, 0), new T.MeshStandardMaterial({ roughness: 0.6 }), 420, (i, o, c) => { const a = r(0, 6.283), q = Math.sqrt(r()) * 0.46, t = r(0.012, 0.026); o.position.set(Math.cos(a) * q, FY + 0.012 + r(0, 0.012), Math.sin(a) * q); o.scale.set(t, t * 0.75, t); o.rotation.set(r(0, 3), r(0, 3), 0); c.set(['#ffffff', '#cfe0f5', '#8fb1df', AZUL, '#f3c3cb'][Math.floor(r(0, 4.99))]); }, { colores: true })));
  const algas = []; [[-0.38, -0.1, 0.62, '#5f86c4'], [-0.3, -0.24, 0.8, '#8fb4e6'], [0.36, -0.16, 0.72, '#6d93d0'], [0.27, -0.3, 0.55, '#a9c8f0'], [0.42, 0.06, 0.4, '#8fb4e6'], [-0.44, 0.08, 0.36, '#f0a9b6']].forEach(([x, z, h, c], j) => {
    const g = vivo(new T.Group()), s = new T.Shape(), n = 10; pon(g, x, FY, z); for (let i = 0; i <= n; i++) s[i ? 'lineTo' : 'moveTo'](-0.034 * (1 - i / n * 0.8) + Math.sin(i * 0.9 + j) * 0.026, h * i / n); for (let i = n; i >= 0; i--) s.lineTo(0.034 * (1 - i / n * 0.8) + Math.sin(i * 0.9 + j) * 0.026, h * i / n);
    const m = pintura(c, 0.85), a = placa(s, 0.01, m, { bisel: 0.002 }), b = placa(s, 0.01, m, { bisel: 0.002 }); b.scale.set(0.8, 0.72, 1); g.add(a, pon(b, 0.03, 0, 0.02, 0, 1.3, 0)); F.add(g); algas.push({ g, j }); });
  const Cama = new T.Group(); pon(Cama, 0.0, FY + 0.02, 0.17, 0, -0.22, 0); F.add(Cama);
  Cama.add(pon(caja(0.4, 0.05, 0.25, mat('abedul'), { r: 0.012 }), 0, 0.05, 0)); for (const x of [-0.17, 0.17]) for (const z of [-0.1, 0.1]) Cama.add(pon(cilindro(0.012, 0.01, 0.05, mat('abedul'), 10), x, 0.015, z)); Cama.add(pon(caja(0.03, 0.17, 0.26, mat('abedul'), { r: 0.014, lados: 2 }), -0.2, 0.11, 0));
  Cama.add(pon(caja(0.38, 0.045, 0.23, claro, { r: 0.02, lados: 3 }), 0, 0.09, 0)); Cama.add(pon(caja(0.1, 0.045, 0.17, claro, { r: 0.022, lados: 3 }), -0.13, 0.128, 0));
  const gata = vivo(new T.Group()); { const c = new T.Group(); const cab = bola(0.056, pelo, 22); cab.scale.set(1, 0.85, 1.05); c.add(pon(cab, -0.115, 0.178, 0)); for (const s of [-1, 1]) { const o = new T.Mesh(k.vestir(new T.ConeGeometry(0.022, 0.045, 12)), pelo); o.castShadow = true; c.add(pon(o, -0.125, 0.225, s * 0.034, s * 0.35, 0, 0)); } for (const s of [-1, 1]) c.add(pon(cable([[0, 0, -0.011], [0.0, -0.007, 0], [0, 0, 0.011]], 0.0022, noche, 8, 5), -0.062, 0.182, s * 0.022, 0, 0, 0)); gata.add(k.fundir(c)); }
  const cobija = vivo(caja(0.27, 0.085, 0.235, azul, { r: 0.04, lados: 4 })); pon(cobija, 0.055, 0.138, 0); Cama.add(gata, cobija); Cama.add(pon(caja(0.02, 0.02, 0.24, rosa, { r: 0.008 }), -0.075, 0.168, 0)); // orilla de la cobija

  /* orejas, moños y boina sobre la boca de la pecera */
  const oreja = (s) => { const g = new T.Group(), f = new T.Shape(); f.moveTo(-0.2, 0); f.bezierCurveTo(-0.17, 0.18, -0.08, 0.33, 0.02, 0.41); f.bezierCurveTo(0.13, 0.3, 0.2, 0.15, 0.2, 0); f.quadraticCurveTo(0, -0.07, -0.2, 0); const d = new T.Shape(); d.moveTo(-0.12, 0.02); d.bezierCurveTo(-0.1, 0.14, -0.05, 0.24, 0.015, 0.31); d.bezierCurveTo(0.08, 0.22, 0.12, 0.12, 0.12, 0.02); d.quadraticCurveTo(0, -0.02, -0.12, 0.02);
    g.add(placa(f, 0.07, pelo, { bisel: 0.03 })); g.add(pon(placa(d, 0.02, rosa, { bisel: 0.008 }), 0, 0.01, 0.036)); for (let i = 0; i < 5; i++) g.add(pon(new T.Mesh(k.vestir(new T.ConeGeometry(0.016, 0.13, 6)), claro), -0.07 + i * 0.03, 0.07, 0.05, 0.15, 0, 0.35 - i * 0.15)); g.scale.x = 1; const q = vivo(new T.Group()); q.add(k.fundir(g)); pon(q, CX + s * 0.44, 1.56, CZ + 0.12, -0.1, s * 0.22, -s * 0.36); raiz.add(q); return q; };
  const orejas = [oreja(-1), oreja(1)];
  const mono = (x, y, z, rz, e = 1) => { const g = new T.Group(); for (const s of [-1, 1]) { const f = new T.Shape(); f.moveTo(0, 0); f.bezierCurveTo(s * 0.05, 0.07, s * 0.12, 0.08, s * 0.13, 0.05); f.lineTo(s * 0.13, -0.05); f.bezierCurveTo(s * 0.12, -0.08, s * 0.05, -0.07, 0, 0); g.add(placa(f, 0.035, noche, { bisel: 0.012, curvas: 8 })); } g.add(pon(caja(0.036, 0.05, 0.05, noche, { r: 0.012, lados: 2 }), 0, 0, 0)); g.scale.setScalar(e); raiz.add(pon(g, x, y, z, 0, 0, rz)); };
  mono(CX - 0.7, 1.2, CZ + 0.32, 0.5); mono(CX + 0.68, 1.3, CZ + 0.28, -0.5);
  const boina = vivo(new T.Group()); { const g = new T.Group(); g.add(torno([[0, 0.17], [0.16, 0.165], [0.33, 0.13], [0.42, 0.06], [0.41, 0.01], [0.33, -0.02], [0.25, -0.03], [0.25, -0.075], [0.235, -0.075], [0.23, -0.02], [0, 0.0]], noche, 48)); g.add(pon(new T.Mesh(new T.TorusGeometry(0.245, 0.018, 8, 40), azul), 0, -0.055, 0, Math.PI / 2)); g.add(cable([[0, 0.16, 0], [0.01, 0.2, 0], [0.04, 0.235, 0]], 0.012, noche, 10, 8)); boina.add(k.fundir(g)); } pon(boina, CX + 0.13, 1.7, CZ - 0.02, 0.06, 0, -0.2); raiz.add(boina);
  // la boina va colgada: así la boca de la pecera queda abierta
  raiz.add(barra([CX + 0.17, 1.9, CZ - 0.02], [CX + 0.17, 2.75, CZ - 0.02], 0.004, mat('laton'), 5)); raiz.add(barra([CX + 0.17, 2.75, CZ - 0.02], [CX + 0.17, 2.75, -0.84], 0.013, mat('laton'), 10)); raiz.add(barra([CX + 0.17, 2.76, -0.84], [CX + 0.17, 0, -0.84], 0.016, mat('laton'), 12)); raiz.add(pon(cilindro(0.07, 0.08, 0.02, mat('laton'), 24), CX + 0.17, 0.01, -0.84));

  /* letras de la portada en tarjetas */
  [['寝', -1.12, 1.52, -0.5, 0.06], ['れ', -1.16, 0.86, -0.28, -0.05], ['琴', 0.92, 1.78, -0.52, -0.05], ['な', 1.13, 1.2, -0.42, 0.06]].forEach(([c, x, y, z, g]) => {
    const l = 0.56, q = new T.Group(), dib = k.lienzo(384, 384, (t, w) => { t.fillStyle = AZUL; t.fillRect(0, 0, w, w); t.font = '900 290px "Zen Maru Gothic","Hiragino Maru Gothic ProN","Hiragino Sans","Noto Sans CJK JP","Noto Sans JP",sans-serif'; t.textAlign = 'center'; t.textBaseline = 'middle'; t.lineJoin = 'round'; t.strokeStyle = '#fff'; t.lineWidth = 9; t.strokeText(c, w / 2, w / 2 + 12); t.fillStyle = '#fff'; t.fillText(c, w / 2, w / 2 + 12); });
    q.add(placa(k.rectangulo(l, l, 0.12), 0.05, azul, { bisel: 0.014, curvas: 8 })); q.add(pon(k.lamina(l * 0.9, l * 0.9, dib, { rugosidad: 0.6 }), 0, 0, 0.0265)); raiz.add(pon(q, x, y, z, 0, x < 0 ? 0.16 : -0.12, g)); raiz.add(barra([x, y - 0.2, z - 0.03], [x, 0, z - 0.03], 0.011, mat('abedul'), 8)); raiz.add(pon(cilindro(0.05, 0.055, 0.016, mat('abedul'), 20), x, 0.01, z - 0.03));
  });

  /* la página en pantalla */
  const S = new T.Group(); pon(S, 0.86, 0, 0.44, 0, -0.2, 0); raiz.add(S); S.add(pon(k.marcoPantalla(0.88, pieza.capturas.pc, sala.refresca, pintura('#e9eef6', 0.5), { borde: 0.04, fondo: 0.05 }), 0, 0.46, 0, -0.1)); for (const s of [-1, 1]) { S.add(liston([s * 0.3, 0.42, -0.03], [s * 0.36, 0, 0.08], 0.03, rosa)); S.add(liston([s * 0.24, 0.55, -0.045], [s * 0.26, 0, -0.2], 0.026, rosa)); }

  /* quien les da de comer y quien mira */
  const esc = [[-0.98, 0, 0.18], [-0.66, 1.62, -0.02]]; for (const s of [-0.055, 0.055]) raiz.add(liston([esc[0][0], 0, esc[0][2] + s], [esc[1][0], esc[1][1], esc[1][2] + s], 0.015, mat('abedul'))); for (let i = 1; i < 22; i++) { const f = i / 22, x = esc[0][0] + 0.32 * f, y = 1.62 * f, z = esc[0][2] - 0.2 * f; raiz.add(barra([x, y, z - 0.055], [x, y, z + 0.055], 0.005, mat('abedul'), 5)); }
  raiz.add(pon(persona({ brazoI: [1.6, 0.1], brazoD: [2.1, 0.1], inclina: 0.12, gira: Math.PI / 2 }), -0.735, 1.32, 0.02)); raiz.add(pon(cilindro(0.03, 0.026, 0.05, rosa, 16), -0.57, 1.55, 0.0, 0, 0, -0.9));
  raiz.add(pon(persona({ gira: Math.PI - 0.5, brazoD: [1.5, 0.1] }), 0.13, 0, 0.62)); raiz.add(pon(persona({ gira: Math.PI + 0.35, inclina: 0.1 }), -0.08, 0, 0.66)); raiz.add(pon(persona({ sentada: true, gira: 2.6 }), -0.6, 0.0, 0.55));
  raiz.add(pon(k.sombra(1.75, 1.6, 0.42), CX, 0.004, CZ, -Math.PI / 2)); raiz.add(pon(k.sombra(1.2, 0.6, 0.35), 0.86, 0.005, 0.4, -Math.PI / 2));
  k.fundir(raiz);

  /* peces: cartón pintado, como los de la portada */
  const s = new T.Shape(); s.moveTo(0.075, 0); s.bezierCurveTo(0.05, 0.045, -0.01, 0.045, -0.042, 0.01); s.lineTo(-0.085, 0.04); s.quadraticCurveTo(-0.07, 0, -0.085, -0.036); s.lineTo(-0.042, -0.008); s.bezierCurveTo(-0.01, -0.042, 0.05, -0.04, 0.075, 0); { const o = new T.Path(); o.absarc(0.042, 0.009, 0.0075, 0, 6.283, true); s.holes.push(o); }
  const geo = new T.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelOffset: -0.004, bevelSegments: 1, curveSegments: 6 }); geo.translate(0, 0, -0.004);
  const N = 18, peces = k.muchas(geo, new T.MeshStandardMaterial({ roughness: 0.45 }), N, (i, o, c) => c.set(i % 5 === 2 ? '#ec7d90' : ['#4a6fb8', '#7da4dc', '#35539a'][i % 3]), { colores: true }); peces.renderOrder = 3; pecera.add(peces);
  const nada = Array.from({ length: N }, (_, i) => ({ q: r(0.2, 0.52), y: r(0.86, 1.22), v: r(0.3, 0.55) * (i % 4 === 3 ? -1 : 1), a: r(0, 6.3), f: r(0, 6), e: r(0.75, 1.25) }));
  const M = 16, burbujas = k.muchas(new T.SphereGeometry(1, 10, 8), new T.MeshStandardMaterial({ color: '#f4fbff', roughness: 0.05, transparent: true, opacity: 0.6, envMapIntensity: 2.5, depthWrite: false }), M, () => {}, { sombra: false }); burbujas.renderOrder = 4; pecera.add(burbujas); const sube = Array.from({ length: M }, (_, i) => ({ f: i / M, x: r(-0.02, 0.02), t: r(0.007, 0.017) }));
  const o = new T.Object3D(); let reloj = 3, susto = 0;
  const mueve = (dt) => {
    reloj += dt; susto = Math.max(0, susto - dt * 0.5); const e = susto * susto;
    nada.forEach((p, i) => {
      p.a += dt * p.v * (1 + e * 4.5); const y = p.y + Math.sin(reloj * 0.7 + p.f) * 0.06 + e * Math.sin(p.f * 3) * 0.12, tope = Math.sqrt(Math.max(0.02, (R - 0.12) ** 2 - (y - CY) ** 2)), q = Math.min(tope, p.q + Math.sin(reloj * 0.5 + p.f) * 0.06 + e * 0.2), d = Math.sign(p.v);
      o.position.set(Math.cos(p.a) * q, y, Math.sin(p.a) * q); o.rotation.set(0, -p.a - d * Math.PI / 2 + Math.sin(reloj * (7 + e * 14) + p.f) * 0.24, Math.cos(reloj * 0.7 + p.f) * 0.15); o.scale.setScalar(p.e); o.updateMatrix(); peces.setMatrixAt(i, o.matrix);
    }); peces.instanceMatrix.needsUpdate = true;
    sube.forEach((b, i) => { b.f += dt * (0.13 + e * 0.35); if (b.f > 1) b.f -= 1; const y = FY + 0.26 + b.f * (aguaY - FY - 0.27); o.position.set(-0.1 + b.x * 2 + Math.sin(reloj * 2 + i) * 0.012 * (1 + b.f * 2), y, 0.17 - b.f * 0.1); o.rotation.set(0, 0, 0); o.scale.setScalar(b.t * (0.5 + b.f)); o.updateMatrix(); burbujas.setMatrixAt(i, o.matrix); }); burbujas.instanceMatrix.needsUpdate = true;
    for (const { g, j } of algas) { g.rotation.z = Math.sin(reloj * 0.9 + j) * 0.07; g.rotation.x = Math.sin(reloj * 0.7 + j * 2) * 0.05; }
    const resp = Math.sin(reloj * 1.5); cobija.scale.y = 1 + resp * 0.05; gata.position.y = resp * 0.0025;
    boina.position.y = 1.7 + e * 0.12 * Math.abs(Math.sin(reloj * 6)); boina.rotation.z = -0.2 + Math.sin(reloj * 0.8) * 0.02;
    orejas.forEach((q, i) => { const t = (reloj + i * 2.3) % 5, pic = t < 0.36 ? Math.sin(t / 0.36 * Math.PI * 2) * 0.1 : 0; q.rotation.z = (i ? -0.36 : 0.36) + pic + e * Math.sin(reloj * 22) * 0.06; });
  };
  mueve(0.03);
  return {
    grupo: raiz, base: k.ALTO_PEANA, marco: { ancho: 3.05, alto: 3.0, centro: [0, 1.22, 0] }, cerca: { ancho: 2.75, alto: 2.75, centro: [0, 1.15, 0], giro: 0.06 },
    foco: { x: CX, y: 1.32, z: CZ + 0.1, color: '#cfe6ff', fuerza: () => 1.3 + susto, alcance: 1.9 }, anima: mueve, toca() { susto = 1; },
    plano(g, w, h) { const e = w / 2.4, X = (x) => w / 2 + x * e, Y = (y) => h * 0.86 - y * e; g.lineWidth = 2.4; g.beginPath(); g.arc(X(0), Y(0.95), R * e, -Math.PI / 2 + 0.72, Math.PI * 1.5 - 0.72); g.stroke(); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(X(s * 0.24), Y(1.62)); g.quadraticCurveTo(X(s * 0.42), Y(1.95), X(s * 0.6), Y(1.98)); g.quadraticCurveTo(X(s * 0.68), Y(1.7), X(s * 0.64), Y(1.36)); g.stroke(); } g.lineWidth = 1.3; g.beginPath(); g.moveTo(X(-0.66), Y(1.24)); g.lineTo(X(0.66), Y(1.24)); g.moveTo(X(-0.5), Y(0.42)); g.lineTo(X(0.5), Y(0.42)); g.stroke(); g.strokeRect(X(-0.62), Y(0.2), 1.24 * e, 0.06 * e); for (const [x, y, d] of [[-0.3, 1, 1], [0.2, 0.8, -1], [0.3, 1.1, 1]]) { g.beginPath(); g.ellipse(X(x), Y(y), 0.08 * e, 0.045 * e, 0, 0, 7); g.moveTo(X(x - d * 0.08), Y(y)); g.lineTo(X(x - d * 0.14), Y(y + 0.05)); g.lineTo(X(x - d * 0.14), Y(y - 0.05)); g.closePath(); g.stroke(); } g.setLineDash([12, 5, 2, 5]); g.beginPath(); g.moveTo(X(0), Y(-0.1)); g.lineTo(X(0), Y(2.2)); g.stroke(); g.setLineDash([]); },
  };
}
