// Maqueta para páginas nuevas: la página como fachada en obra, con andamio, grúa y
// su versión de teléfono al lado. Toma el color de la pieza (color: '#...').
// Si todavía no hay capturas, el hueco se llena con un paisaje de papel recortado.

export default function crear(k, pieza, sala) {
  const { T, mat, pintura, caja, placa, cilindro, barra, liston, cable, pon, grupo, bola, persona, vivo } = k;
  const raiz = new T.Group(), r = k.azar([...pieza.id].reduce((a, c) => a * 31 + c.charCodeAt(0), 11));
  const base = new T.Color(pieza.color || '#c8402c'), tono = (h, s, l) => { const q = base.clone().offsetHSL(h, s, l), o = q.getHSL({}); return '#' + q.setHSL(o.h, o.s, Math.min(0.8, Math.max(0.17, o.l))).getHexString(); };
  const color = pintura(tono(0, 0, 0), 0.6), hondo = pintura(tono(0.01, -0.05, -0.16), 0.75), claro = pintura(tono(-0.01, -0.12, 0.2), 0.75), abedul = mat('abedul'), balsa = mat('balsa'), laton = mat('laton'), papel = mat('papel');
  raiz.add(k.peana(2.75, 1.9, claro)); raiz.add(pon(caja(2.1, 0.05, 0.95, mat('cartongris'), { r: 0.01 }), 0, 0.022, -0.22)); const Y = 0.047;

  /* la ventana del navegador, en madera */
  const W = 1.56, H = 0.975, X = -0.14, F = new T.Group(); pon(F, X, Y, -0.3); raiz.add(F);
  F.add(pon(caja(W + 0.16, 0.12, 0.36, abedul, { r: 0.01 }), 0, 0.06, 0)); F.add(pon(caja(0.08, H + 0.02, 0.24, abedul, { r: 0.01, veta: 'y' }), -W / 2 - 0.04, 0.12 + H / 2, 0)); F.add(pon(caja(0.08, H + 0.02, 0.24, abedul, { r: 0.01, veta: 'y' }), W / 2 + 0.04, 0.12 + H / 2, 0));
  F.add(pon(caja(W + 0.18, 0.2, 0.3, color, { r: 0.022, lados: 2 }), 0, 0.22 + H, 0)); for (let i = 0; i < 3; i++) F.add(pon(bola(0.03, [laton, papel, hondo][i], 18), -W / 2 + 0.03 + i * 0.1, 0.22 + H, 0.155)); F.add(pon(caja(0.9, 0.085, 0.02, papel, { r: 0.008 }), 0.18, 0.22 + H, 0.152)); F.add(pon(caja(W, H, 0.02, hondo), 0, 0.12 + H / 2, -0.1));
  if (pieza.capturas?.pc) F.add(pon(k.marcoPantalla(W - 0.03, pieza.capturas.pc, sala.refresca, hondo, { borde: 0.012, fondo: 0.03 }), 0, 0.12 + H / 2, 0.03));
  else for (let i = 0; i < 5; i++) { const s = new T.Shape(), y = H * (0.8 - i * 0.16), a = r(0, 6); s.moveTo(-W / 2, 0); for (let j = 0; j <= 24; j++) s.lineTo(-W / 2 + W * j / 24, y + Math.sin(j * 0.42 + a) * 0.055 + Math.sin(j * 0.9 + a * 2) * 0.022); s.lineTo(W / 2, 0); s.closePath(); F.add(pon(placa(s, 0.012, pintura(tono(i * 0.012, -0.08, 0.26 - i * 0.1), 0.9), { bisel: 0.002, escala: 1 }), 0, 0.12, -0.075 + i * 0.036)); }
  if (!pieza.capturas?.pc) F.add(pon(cilindro(0.11, 0.11, 0.012, papel, 40), 0.36, 0.12 + H * 0.84, -0.078, Math.PI / 2));
  // techo de una casita: que se lea como edificio
  for (let i = 0; i < 6; i++) F.add(pon(caja(0.1, 0.05 + i % 2 * 0.03, 0.2, i % 2 ? papel : hondo, { r: 0.008 }), -0.6 + i * 0.16, 0.345 + H + (i % 2) * 0.015, -0.02));

  /* teléfono */
  const S = new T.Group(); pon(S, 0.98, 0, 0.36, 0, -0.34, 0); raiz.add(S); S.add(pon(caja(0.42, 0.06, 0.24, abedul, { r: 0.01 }), 0, 0.03, 0)); const tel = new T.Group(); pon(tel, 0, 0.45, 0, -0.1); S.add(tel); tel.add(pon(placa(k.rectangulo(0.4, 0.82, 0.05), 0.045, hondo, { bisel: 0.01, curvas: 8 }), 0, 0, 0)); if (pieza.capturas?.tel) tel.add(pon(k.pantalla(0.35, 0.7575, pieza.capturas.tel, sala.refresca), 0, 0, 0.0245)); else for (let i = 0; i < 4; i++) tel.add(pon(caja(0.3, i ? 0.1 : 0.26, 0.012, i % 2 ? claro : color, { r: 0.006 }), 0, [0.2, -0.03, -0.16, -0.29][i], 0.028));

  /* andamio, a un costado para no tapar la página */
  const B = new T.Group(); pon(B, X - W / 2 - 0.24, Y, -0.28); raiz.add(B); for (const x of [-0.1, 0.1]) for (const z of [-0.2, 0.2]) B.add(liston([x, 0, z], [x, 1.42, z], 0.014, balsa)); for (const y of [0.4, 0.8, 1.2]) { for (const x of [-0.1, 0.1]) B.add(liston([x, y - 0.012, -0.22], [x, y - 0.012, 0.22], 0.012, balsa)); B.add(pon(caja(0.2, 0.01, 0.44, abedul, { r: 0.002, veta: 'z' }), 0, y, 0)); B.add(liston([-0.1, y - 0.4, 0.2], [0.1, y, 0.2], 0.009, balsa)); }
  B.add(pon(persona({ gira: 0.6, brazoD: [1.8, 0.1] }), 0, 0.805, 0.08)); B.add(pon(persona({ gira: 1.2, sentada: true }), 0.0, 1.2, 0.12)); B.add(pon(cilindro(0.03, 0.026, 0.05, color, 14), -0.03, 0.43, 0.12));

  /* grúa con una pieza colgando */
  const G = new T.Group(); pon(G, X + W / 2 + 0.3, Y, -0.42); raiz.add(G); G.add(pon(caja(0.24, 0.07, 0.24, hondo, { r: 0.01 }), 0, 0.035, 0)); for (const x of [-0.05, 0.05]) for (const z of [-0.05, 0.05]) G.add(liston([x, 0.05, z], [x, 1.95, z], 0.012, laton)); for (let i = 0; i < 16; i++) { const y = 0.1 + i * 0.115, s = i % 2 ? 1 : -1; for (const q of [-0.05, 0.05]) { G.add(liston([-0.05 * s, y, q], [0.05 * s, y + 0.115, q], 0.007, laton)); G.add(liston([q, y, -0.05 * s], [q, y + 0.115, 0.05 * s], 0.007, laton)); } }
  const pluma = vivo(new T.Group()); pon(pluma, 0, 1.98, 0); G.add(pluma); { const g = new T.Group(); g.add(pon(caja(0.16, 0.12, 0.14, color, { r: 0.012 }), 0, 0.02, 0)); for (const y of [0, 0.09]) for (const z of [-0.035, 0.035]) if (y === 0 || z > 0) g.add(liston([0.42, y, y ? 0 : z], [-1.15, y, y ? 0 : z], 0.01, laton)); for (let i = 0; i < 14; i++) { const x = 0.38 - i * 0.11; g.add(liston([x, 0, 0.035], [x - 0.055, 0.09, 0], 0.006, laton)); g.add(liston([x - 0.055, 0.09, 0], [x - 0.11, 0, -0.035], 0.006, laton)); } g.add(pon(caja(0.14, 0.14, 0.12, mat('hierro'), { r: 0.01 }), 0.38, -0.05, 0)); g.add(barra([0, 0.09, 0], [0, 0.3, 0], 0.01, laton)); g.add(barra([0, 0.3, 0], [-0.9, 0.09, 0], 0.003, laton, 5)); g.add(barra([0, 0.3, 0], [0.38, 0.09, 0], 0.003, laton, 5)); pluma.add(k.fundir(g)); }
  const carga = vivo(new T.Group()); pon(carga, -0.78, 0, 0); pluma.add(carga); { const g = new T.Group(); g.add(barra([0, 0, 0], [0, -0.26, 0], 0.003, mat('hierro'), 5)); for (const s of [-1, 1]) g.add(barra([0, -0.26, 0], [s * 0.1, -0.34, 0], 0.003, mat('hierro'), 5)); g.add(pon(caja(0.24, 0.09, 0.11, color, { r: 0.012, lados: 2 }), 0, -0.385, 0)); g.add(pon(caja(0.17, 0.02, 0.004, papel, { r: 0.001 }), 0, -0.385, 0.057)); carga.add(k.fundir(g)); }

  /* material y gente */
  for (let i = 0; i < 4; i++) raiz.add(pon(caja(0.24, 0.05, 0.11, [color, papel, hondo, abedul][i], { r: 0.008 }), -0.98 + (i % 2) * 0.03, 0.026 + i * 0.051, 0.46, 0, r(-0.25, 0.25), 0)); raiz.add(pon(persona({ gira: 2.7, brazoI: [1.5, 0.1], brazoD: [1.5, 0.1] }), -0.62, 0, 0.5)); raiz.add(pon(persona({ gira: Math.PI - 0.2 }), 0.12, 0, 0.58)); raiz.add(pon(persona({ gira: Math.PI + 0.4, brazoD: [2.2, 0.1] }), 0.3, 0, 0.55));
  for (const [x, z] of [[-1.18, 0.02], [0.62, 0.72]]) { raiz.add(barra([x, 0, z], [x, 0.18, z], 0.012, mat('nogal'), 8)); for (let i = 0; i < 3; i++) { const o = new T.Mesh(k.vestir(new T.ConeGeometry(0.11 - i * 0.025, 0.16, 7)), i % 2 ? color : hondo); o.castShadow = true; raiz.add(pon(o, x, 0.2 + i * 0.09, z, 0, i, 0)); } }
  raiz.add(pon(k.sombra(2.1, 0.8, 0.45), X, Y + 0.004, -0.28, -Math.PI / 2)); raiz.add(pon(k.sombra(0.7, 0.5, 0.4), 0.98, 0.004, 0.36, -Math.PI / 2));
  k.fundir(raiz);

  let reloj = 0, prisa = 0;
  const mueve = (dt) => { reloj += dt * (1 + prisa * 2); prisa = Math.max(0, prisa - dt * 0.5); pluma.rotation.y = 0.12 + Math.sin(reloj * 0.35) * 0.3; carga.rotation.z = Math.sin(reloj * 1.7) * (0.05 + prisa * 0.22); carga.rotation.x = Math.cos(reloj * 1.3) * 0.04; };
  mueve(0.03);
  return { grupo: raiz, base: k.ALTO_PEANA, marco: { ancho: 3.05, alto: 2.8, centro: [0, 1.1, 0] }, cerca: { ancho: 2.7, alto: 2.4, centro: [0, 1.0, 0], giro: 0.08 }, foco: { x: X, y: 0.75, z: 0.2, color: '#ffe3bd', fuerza: () => 0.7 + prisa, alcance: 1.6 }, anima: mueve, toca() { prisa = 1; } };
}
