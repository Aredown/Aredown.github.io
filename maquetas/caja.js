// Caja de embalaje: guarda el lugar de una pieza que todavía no se monta.
export default function crear(k, pieza, sala) {
  const { T, mat, pintura, caja, placa, pon, liston } = k;
  const raiz = new T.Group(), r = k.azar([...pieza.id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7));
  const w = r(1.25, 1.75), h = r(0.95, 1.9), d = r(1.0, 1.2), carton = mat('carton');
  for (const z of [-0.36, 0.36]) raiz.add(pon(caja(w + 0.16, 0.09, 0.14, mat('abedul'), { r: 0.008 }), 0, 0.045, z));
  for (let i = 0; i < 5; i++) raiz.add(pon(caja(0.26, 0.028, d + 0.1, mat(i % 2 ? 'balsa' : 'abedul'), { r: 0.006, veta: 'z' }), -w / 2 + 0.05 + (i * (w - 0.1)) / 4, 0.104, 0));
  const C = new T.Group(); C.position.y = 0.12; raiz.add(C);
  C.add(pon(caja(w, h, d, carton, { r: 0.018, veta: 'y' }), 0, h / 2, 0));
  C.add(pon(caja(w + 0.012, 0.012, d / 2 - 0.003, carton, { r: 0.004, veta: 'x' }), 0, h + 0.004, d / 4)); C.add(pon(caja(w + 0.012, 0.012, d / 2 - 0.003, carton, { r: 0.004, veta: 'x' }), 0, h + 0.004, -d / 4));
  const cinta = pintura('#c79a5e', 0.35);
  C.add(pon(caja(w + 0.018, 0.004, 0.11, cinta, { r: 0.001 }), 0, h + 0.0115, 0));
  for (const s of [-1, 1]) C.add(pon(caja(0.004, 0.2, 0.11, cinta, { r: 0.001 }), s * (w / 2 + 0.002), h - 0.085, 0));
  for (const x of [-w * 0.3, w * 0.3]) { C.add(pon(caja(0.035, h + 0.03, 0.006, mat('hierro'), { r: 0.002 }), x, h / 2, d / 2 + 0.002)); C.add(pon(caja(0.035, 0.006, d + 0.014, mat('hierro'), { r: 0.002 }), x, h + 0.014, 0)); }
  const eti = k.lamina(0.62, 0.42, k.lienzo(744, 504, (g) => {
    g.fillStyle = '#f4efe4'; g.fillRect(0, 0, 744, 504); g.fillStyle = '#d8452e'; g.fillRect(0, 0, 744, 92);
    g.fillStyle = '#fff'; g.font = '700 46px Familjen, sans-serif'; g.fillText('En montaje', 40, 62);
    g.fillStyle = '#17211f'; g.font = '700 74px Familjen, sans-serif'; k.escribe(g, pieza.titulo, 40, 190, 670, 80);
    g.lineWidth = 5; g.strokeStyle = '#17211f'; g.strokeRect(560, 380, 140, 86); g.beginPath(); g.moveTo(630, 460); g.lineTo(630, 396); g.moveTo(604, 422); g.lineTo(630, 394); g.lineTo(656, 422); g.stroke();
  }));
  C.add(pon(eti, r(-0.04, 0.04), h * 0.56, d / 2 + 0.0075, 0, 0, r(-0.02, 0.02)));
  raiz.add(pon(k.sombra(w + 0.5, d + 0.4, 0.5), 0, 0.003, 0, -Math.PI / 2));
  k.fundir(raiz); raiz.rotation.y = r(-0.14, 0.14);
  let brinco = 0;
  return {
    grupo: raiz, marco: { ancho: 2.9, alto: 2.5, centro: [0, 0.8, 0] },
    toca() { brinco = 1; },
    anima(dt) { if (brinco > 0) { brinco = Math.max(0, brinco - dt * 1.6); C.rotation.z = Math.sin(brinco * 22) * brinco * 0.012; C.position.y = 0.12 + Math.abs(Math.sin(brinco * 9)) * brinco * 0.03; } },
  };
}
