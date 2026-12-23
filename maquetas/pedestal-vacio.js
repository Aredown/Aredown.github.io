// El último pedestal: la base lista, con las marcas de lo que sigue.
export default function crear(k) {
  const { T, mat, caja, pon, cilindro } = k, raiz = new T.Group();
  raiz.add(pon(caja(1.7, 0.07, 1.3, mat('canto'), { r: 0.01, veta: 'z' }), 0, 0.035, 0)); raiz.add(pon(caja(1.7, 0.012, 1.3, mat('abedul'), { r: 0.005 }), 0, 0.075, 0));
  raiz.add(pon(k.lamina(1.5, 1.1, k.lienzo(1200, 880, (g) => { g.strokeStyle = 'rgba(70,45,25,.62)'; g.lineWidth = 4; g.setLineDash([26, 14]); g.strokeRect(180, 150, 840, 580); g.setLineDash([]); for (const [x, y] of [[180, 150], [1020, 150], [180, 730], [1020, 730]]) { g.beginPath(); g.moveTo(x - 50, y); g.lineTo(x + 50, y); g.moveTo(x, y - 50); g.lineTo(x, y + 50); g.stroke(); } }), { transparente: true }), 0, 0.0825, 0, -Math.PI / 2));
  const lapiz = new T.Group(); lapiz.add(cilindro(0.018, 0.018, 0.5, k.pintura('#d8452e', 0.4), 6)); lapiz.add(pon(cilindro(0.004, 0.018, 0.07, mat('abedul'), 6), 0, 0.285, 0)); lapiz.add(pon(cilindro(0.0181, 0.0181, 0.04, mat('laton'), 12), 0, -0.26, 0));
  raiz.add(pon(lapiz, 0.36, 0.1, 0.2, Math.PI / 2, 0, 0.9)); raiz.add(pon(caja(0.72, 0.012, 0.07, mat('acero'), { r: 0.003 }), -0.22, 0.09, 0.33, 0, 0.12));
  k.fundir(raiz);
  return { grupo: raiz, marco: { ancho: 2.6, alto: 2.2, centro: [0, 0.35, 0] }, anima() {}, toca() {} };
}
