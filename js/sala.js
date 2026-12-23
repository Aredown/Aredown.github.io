// La sala: paredes, piso, mesas, lámparas, cámara y orden de las piezas.
// Se acomoda sola según la lista de contenido.js.
import * as k from './taller.js';
const { T, mat, pintura, caja, cilindro, barra, liston, pon, grupo } = k;

const PASO = 5.4, PARED = -2.75, MESA = 1.5;
const suave = (a, b, v, dt) => a + (b - a) * (1 - Math.exp(-v * dt));
const lerp = (a, b, f) => a + (b - a) * f;

export async function abreSala({ lienzo, datos, quieto, alCambiar, alElegir, avance }) {
  const movil = matchMedia('(pointer: coarse)').matches || innerWidth < 700;
  const render = new T.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: 'high-performance' });
  k.ajustes(movil ? 0.75 : 1, Math.min(8, render.capabilities.getMaxAnisotropy()));
  const tope = Math.min(devicePixelRatio || 1, 2); let escala = tope;
  render.shadowMap.enabled = true; render.shadowMap.type = T.PCFShadowMap; render.shadowMap.autoUpdate = true;
  render.toneMapping = T.ACESFilmicToneMapping; render.toneMappingExposure = 1.12;

  const escena = new T.Scene(); escena.background = new T.Color('#0b1a1d'); escena.fog = new T.Fog('#0b1a1d', 12, 30);
  const camara = new T.PerspectiveCamera(30, 1, 0.3, 60);
  const piezas = datos.piezas, largo = (piezas.length - 1) * PASO;

  /* luz general y reflejos */
  escena.add(new T.HemisphereLight('#c3d6d4', '#5a3d28', 1.05));
  { const e = new T.Scene(); e.background = new T.Color('#0d2023'); const b = (w, h, d, x, y, z, c, f) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(f) })); m.position.set(x, y, z); e.add(m); };
    b(5, 0.2, 5, -2, 7, 3, '#ffd9a6', 9); b(0.2, 6, 5, 9, 3, 3, '#9fc7cf', 1.6); b(6, 3, 0.2, 0, 4, 10, '#ffe9cc', 1.2); b(20, 0.2, 20, 0, -3, 0, '#4a3220', 0.7);
    const p = new T.PMREMGenerator(render); escena.environment = p.fromScene(e, 0.04).texture; escena.environmentIntensity = 0.55; p.dispose(); }

  /* cuarto */
  const x0 = -13, x1 = largo + 12, an = x1 - x0, cx = (x0 + x1) / 2;
  const plano = (w, h, m, u, v) => { const g = new T.PlaneGeometry(w, h); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / u, uv.getY(i) * h / v); const o = new T.Mesh(g, m); o.receiveShadow = true; return o; };
  escena.add(pon(plano(an, 9, mat('pared'), 4.5, 4.5), cx, 4.5, PARED));
  escena.add(pon(plano(an, 16, mat('piso'), 5, 5), cx, 0, 5, -Math.PI / 2));
  const cuarto = new T.Group();
  cuarto.add(pon(caja(an, 0.26, 0.05, pintura('#163338', 0.6), { r: 0.012 }), cx, 0.13, PARED + 0.025)); cuarto.add(pon(caja(an, 0.03, 0.07, pintura('#163338', 0.6), { r: 0.01 }), cx, 0.275, PARED + 0.035));
  cuarto.add(pon(caja(an, 0.05, 0.05, mat('laton'), { r: 0.01 }), cx, 6.35, PARED + 0.04));
  for (const z of [1.5]) cuarto.add(pon(caja(an, 0.09, 0.09, mat('hierro'), { r: 0.01 }), cx, 7.9, z));

  /* mesas y pedestales */
  const cartela = (p, i) => { // placa de museo
    const priv = { publica: 'Página pública', privada: 'Vista privada', proceso: 'En progreso', montaje: 'En montaje', proximamente: '' }[p.estado] ?? '';
    const c = k.lienzo(1040, 400, (g, w, h) => {
      g.fillStyle = '#f5f1e7'; g.fillRect(0, 0, w, h); g.fillStyle = '#17211f'; g.font = '700 92px Familjen, "Hiragino Sans", "Noto Sans CJK JP", sans-serif';
      let t = 92; while (g.measureText(p.titulo).width > w - 120 && t > 50) { t -= 4; g.font = `700 ${t}px Familjen, "Hiragino Sans", "Noto Sans CJK JP", sans-serif`; }
      g.fillText(p.titulo, 56, 128); g.font = '500 42px Familjen, sans-serif'; g.fillStyle = '#3b4744'; k.escribe(g, p.linea, 58, 202, w - 130, 54);
      if (priv) { g.font = '600 36px Familjen, sans-serif'; g.fillStyle = p.estado === 'publica' ? '#17615f' : '#a8341f'; g.fillText(priv, 58, h - 42); }
    });
    const g = grupo(caja(1.06, 0.42, 0.024, mat('hueso'), { r: 0.006 }), pon(k.lamina(1.04, 0.4, c, { rugosidad: 0.7 }), 0, 0, 0.0126), pon(caja(1.1, 0.03, 0.09, mat('laton'), { r: 0.006 }), 0, -0.215, 0.02));
    g.rotation.x = -0.42; return g;
  };
  const mueble = (p) => {
    const g = new T.Group();
    if (p.mueble === 'mesa') {
      g.add(pon(caja(4.1, 0.075, 2.95, mat('arce'), { r: 0.014, escala: 1.3 }), 0, MESA - 0.0375, 0.12)); g.add(pon(caja(4.0, 0.05, 2.85, mat('canto'), { r: 0.004, veta: 'z' }), 0, MESA - 0.09, 0.12));
      for (const s of [-1, 1]) { const x = s * 1.42; g.add(liston([x, MESA - 0.17, -1.12], [x, MESA - 0.17, 1.36], 0.11, mat('nogal')));
        for (const z of [-0.95, 1.19]) for (const q of [-1, 1]) g.add(liston([x + q * 0.05, MESA - 0.2, z], [x + q * 0.34, 0, z + Math.sign(z) * 0.08], 0.075, mat('nogal')));
        for (const z of [-0.98, 1.22]) g.add(liston([x - 0.2, 0.62, z], [x + 0.2, 0.62, z], 0.05, mat('nogal'))); g.add(liston([x, 0.62, -0.98], [x, 0.62, 1.22], 0.05, mat('nogal'))); }
      g.add(pon(k.sombra(4.6, 3.3, 0.55), 0, 0.006, 0.12, -Math.PI / 2)); g.userData.frente = 1.42;
    } else {
      const w = p.estado === 'proximamente' ? 2.1 : 2.95, d = p.estado === 'proximamente' ? 2.0 : 2.15; g.add(pon(caja(w, MESA - 0.1, d, pintura('#d9d4c8', 0.82), { r: 0.014 }), 0, (MESA - 0.1) / 2 + 0.1, 0)); g.add(pon(caja(w - 0.16, 0.1, d - 0.16, mat('hierro')), 0, 0.05, 0));
      g.add(pon(k.sombra(w + 0.9, d + 0.9, 0.6), 0, 0.006, 0, -Math.PI / 2)); g.userData.frente = d / 2;
    }
    const c = cartela(p); if (p.mueble === 'mesa') pon(c, -1.02, MESA + 0.2, 1.36, -0.42, 0.0); else pon(c, 0, 1.12, g.userData.frente + 0.02, 0);
    if (p.mueble !== 'mesa') c.children[2].visible = false; g.add(c);
    return k.fundir(g);
  };
  const lampara = () => { // campana esmaltada
    const g = new T.Group(), rojo = pintura('#d8452e', 0.28, { side: 2 }), claro = pintura('#fff2dc', 0.6, { side: 1, emissive: '#ffcf94', emissiveIntensity: 0.9 });
    const perfil = [[0.05, 0.36], [0.075, 0.345], [0.09, 0.27], [0.16, 0.22], [0.36, 0.11], [0.47, 0.0], [0.475, -0.02]];
    g.add(k.torno(perfil, rojo, 48)); g.add(k.torno(perfil.map(([x, y]) => [x * 0.975, y - 0.004]), claro, 48)); g.add(pon(cilindro(0.05, 0.05, 0.1, mat('laton'), 20), 0, 0.4, 0)); g.add(barra([0, 0.4, 0], [0, 6, 0], 0.012, mat('hierro'), 6)); g.add(pon(k.bola(0.085, k.luzPropia('#ffe2b4', 3), 16), 0, 0.05, 0));
    k.fundir(g); g.children.forEach((m) => { m.castShadow = false; }); return g;
  };
  const marcos = (x, dibuja) => { // plano técnico enmarcado
    const c = k.lienzo(560, 760, (g, w, h) => { g.fillStyle = '#efe9db'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1c3a3f'; g.lineJoin = 'round'; dibuja(g, w, h); });
    const g = grupo(pon(k.lamina(1.12, 1.52, c, { rugosidad: 0.95 }), 0, 0, 0.02));
    for (const [w, h, a, b] of [[1.26, 0.06, 0, 0.79], [1.26, 0.06, 0, -0.79], [0.06, 1.64, 0.6, 0], [0.06, 1.64, -0.6, 0]]) g.add(pon(caja(w, h, 0.075, mat('abedul'), { r: 0.008 }), a, b, 0.0375));
    k.fundir(g); return pon(g, x, 3.35, PARED + 0.01);
  };

  // la luz de cada lámpara que resbala por la pared
  const halo = new T.CanvasTexture(k.lienzo(256, 256, (g) => { const d = g.createRadialGradient(128, 104, 0, 128, 128, 128); for (let i = 0; i <= 10; i++) d.addColorStop(i / 10, `rgba(255,255,255,${(1 - i / 10) ** 2.2})`); g.fillStyle = d; g.fillRect(0, 0, 256, 256); }));
  const bano = (x, y, w, h, f) => { const o = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: halo, transparent: true, blending: T.AdditiveBlending, depthWrite: false, color: new T.Color('#5f6d70').multiplyScalar(f), fog: false })); return pon(o, x, y, PARED + 0.004); };

  const puestos = piezas.map((p, i) => {
    const g = new T.Group(), z = i % 2 && p.mueble !== 'mesa' ? -0.35 : 0; g.position.set(i * PASO, 0, z);
    g.add(mueble(p)); g.add(pon(lampara(), -0.75, 5.75, 0.85)); g.add(bano(0.3, 3.5, 7.4, 6.6, p.estado === 'montaje' ? 0.3 : 0.55)); escena.add(g);
    return { p, g, z, luz: g.children[1], x: i * PASO, m: null, cargando: null };
  });

  /* tres lámparas reales que se turnan entre las mesas que se ven */
  const luces = [0, 1, 2].map(() => { const l = new T.SpotLight('#ffd7a3', 0, 14, 0.62, 0.75, 1.6); l.castShadow = true; l.shadow.mapSize.setScalar(movil ? 1024 : 2048); l.shadow.bias = -0.0006; l.shadow.normalBias = 0.012; l.shadow.radius = 3.2; l.shadow.camera.near = 1; l.shadow.camera.far = 11; l.shadow.autoUpdate = false; escena.add(l, l.target); l.userData.i = -9; return l; });
  const foco = new T.PointLight('#ffc27a', 0, 1.5, 1.4); escena.add(foco);
  const relleno = new T.DirectionalLight('#cfe3e4', 0.8); relleno.position.set(6, 5, 9); escena.add(relleno);

  /* nombre en letras recortadas sobre la pared */
  const muro = new T.Group(); escena.add(muro); const luzMuro = new T.SpotLight('#fff0dd', 60, 16, 0.5, 1, 1.6); luzMuro.target.position.y = 3; escena.add(luzMuro, luzMuro.target); const banoMuro = bano(0, 0, 9, 6.4, 0.32); escena.add(banoMuro);
  try {
    await k.cargaLetras(); const letras = k.letras(datos.nombre, 0.7, 0.1, mat('abeto')), x = letras.userData.w;
    for (const q of [-0.4, 0.4]) letras.add(barra([x * q, 0.3, 0], [x * q, 9, 0], 0.008, mat('laton'), 6)); // cuelga de dos cables
    k.fundir(letras); muro.add(letras); muro.userData.w = x;
  } catch (e) { console.warn('letras', e); }

  /* cámara */
  const N = piezas.length;
  const est = { pos: -1, meta: -1, zoom: 0, zoomMeta: 0, giro: 0, giroMeta: 0, alza: 0, alzaMeta: 0, ox: 0, oy: 0, oxM: 0, oyM: 0, w: 1, h: 1, ancho: 0, entrada: 0 };
  let sucio = 3, panel = { der: 0, aba: 0 }, barra0 = { arr: 70, aba: 150 };
  const vista = (i, cerca) => { // dónde se para la cámara para ver la pieza i completa
    const vertical = est.w / est.h < 0.85;
    if (i < 0) {
      const w = vertical ? 4.4 : 12.4, h = vertical ? 7.9 : 5.6, c = vertical ? [0, 3.15, 0] : [-2.9, 2.75, -0.6];
      return encuadra(c, w, h, vertical ? 0 : 0.2, vertical ? 0.07 : 0.09);
    }
    const s = puestos[i], m = (cerca && s.m?.cerca) || s.m?.marco || { ancho: 3, alto: 2.6, centro: [0, 0.9, 0] };
    const c = [s.x + m.centro[0], MESA + m.centro[1] - (cerca ? 0 : 0.16), s.z + m.centro[2]];
    return encuadra(c, m.ancho * (cerca ? 1 : 1.12), m.alto * (cerca ? 1.04 : 1.2) + (cerca ? 0 : 0.25), m.giro ?? 0.13, 0.2);
  };
  const encuadra = (c, w, h, giro, alza) => {
    const W = Math.max(120, est.w - panel.der), H = Math.max(120, est.h - Math.max(panel.aba, 0) - barra0.arr - (panel.aba ? 0 : barra0.aba));
    const t = Math.tan((camara.fov * Math.PI) / 360) * 2; // alto visible a distancia 1, en toda la pantalla
    const d = Math.max((h * est.h) / (H * t), (w * est.h) / (W * t));
    return { c: new T.Vector3(...c), d, giro, alza };
  };
  const p1 = new T.Vector3(), aqui = { c: new T.Vector3(), d: 10, giro: 0, alza: 0.1 };
  const camina = () => {
    const a = Math.max(-1, Math.min(N - 1, est.pos)), i = Math.floor(a), f = a - i, s = f * f * (3 - 2 * f);
    const mezc = (A, B, q) => ({ c: A.c.clone().lerp(B.c, q), d: lerp(A.d, B.d, q), giro: lerp(A.giro, B.giro, q), alza: lerp(A.alza, B.alza, q) });
    let v = f < 1e-4 ? vista(i) : mezc(vista(i), vista(i + 1), s);
    if (f > 1e-4) v.d += Math.sin(f * Math.PI) * 0.9;
    if (est.zoom > 1e-3) v = mezc(v, vista(Math.max(0, Math.round(a)), true), est.zoom);
    Object.assign(aqui, v);
    const g = v.giro + est.giro, e = Math.max(0.02, v.alza + est.alza);
    p1.set(Math.sin(g) * Math.cos(e), Math.sin(e), Math.cos(g) * Math.cos(e)).multiplyScalar(v.d).add(v.c);
    camara.position.copy(p1); camara.lookAt(v.c);
    const arr = barra0.arr, aba = panel.aba || barra0.aba;
    est.oxM = panel.der / 2; est.oyM = (aba - arr) / 2;
    camara.setViewOffset(est.w, est.h, est.ox, est.oy, est.w, est.h);
    escena.fog.near = v.d + 4; escena.fog.far = v.d + 21;
  };

  const mide = () => {
    est.w = lienzo.clientWidth || innerWidth; est.h = lienzo.clientHeight || innerHeight; camara.aspect = est.w / est.h; camara.fov = est.w / est.h < 0.85 ? 34 : 30; camara.updateProjectionMatrix();
    render.setPixelRatio(escala); render.setSize(est.w, est.h, false);
    const v = est.w / est.h < 0.85, e = muro.userData.w ? (v ? 3.7 : 5.0) / muro.userData.w : 1;
    if (muro.children[0]) { muro.children[0].scale.set(e, e, 1); pon(muro, v ? 0 : -6.9, v ? 5.2 : 3.45, PARED + 0.13); muro.userData.v = v; puestos.forEach((s) => { s.luz.position.y = v ? 6.4 : 5.75; }); luzMuro.position.set(muro.position.x - 1.2, muro.position.y + 3.4, PARED + 4.4); luzMuro.target.position.copy(muro.position); pon(banoMuro, muro.position.x, muro.position.y, PARED + 0.004); }
    sucio = 3; camina(); est.ox = est.oxM; est.oy = est.oyM; camina(); luces.forEach((l) => { l.shadow.needsUpdate = true; });
  };

  /* carga de maquetas: primero la que se ve */
  const ayuda = { quieto, refresca: () => { sucio = 3; }, luego: (f, ms) => (quieto ? 0 : setTimeout(f, ms)) };
  const monta = (i) => {
    const s = puestos[i]; if (!s || s.m || s.cargando) return s?.cargando;
    return (s.cargando = (async () => {
      let mod; try { mod = await import(`../maquetas/${s.p.maqueta}.js`); } catch (e) { console.warn('No abrió la maqueta', s.p.maqueta, e); mod = await import('../maquetas/caja.js'); }
      const m = mod.default(k, s.p, ayuda); m.grupo.position.y += MESA + (m.base || 0);
      m.grupo.traverse((o) => { if (o.isMesh) o.userData.i = i; }); s.g.add(m.grupo); s.m = m;
      if (m.plano) escena.add((s.cuadro = marcos(s.x + 2.72, m.plano)));
      luces.forEach((l) => { l.shadow.needsUpdate = true; }); sucio = 3;
    })());
  };

  const reparte = (dt) => {
    const a = Math.max(0, est.pos), n = Math.round(a);
    for (const l of luces) {
      const q = luces.indexOf(l); let i = n - 1; while (((i % 3) + 3) % 3 !== q) i++;
      if (l.userData.i !== i) { l.userData.i = i; const s = puestos[i]; if (s) { l.position.set(s.x - 0.75, 6.0, 0.85 + s.z + 0.35); l.target.position.set(s.x + 0.08, MESA + 0.7, s.z - 0.1); l.shadow.needsUpdate = true; } }
      const s = puestos[i], lejos = Math.abs(i - a); l.intensity = suave(l.intensity, s ? (s.p.estado === 'montaje' ? 58 : 104 * (s.m?.luz ?? 1)) * (1 - Math.min(0.5, lejos * 0.32)) : 0, 6, dt);
    }
    puestos.forEach((s, i) => { s.g.visible = Math.abs(i - est.pos) < 3.4; });
    const s = puestos[n], F = s?.m?.foco; const hayFoco = !!F && Math.abs(n - a) < 0.6; if (!hayFoco) foco.intensity = 0; // las luces nunca se quitan: cambiar su número traba la cámara
    if (hayFoco) { const v = new T.Vector3(F.x, F.y, F.z); s.m.grupo.localToWorld(v); foco.position.copy(v); foco.color.set(F.color); foco.distance = F.alcance; foco.intensity = F.fuerza(); }
  };

  /* señalar y tocar */
  const rayo = new T.Raycaster(), raton = new T.Vector2(); let encima = -1;
  const queHay = (x, y) => { const b = lienzo.getBoundingClientRect(); raton.set(((x - b.left) / b.width) * 2 - 1, -((y - b.top) / b.height) * 2 + 1); rayo.setFromCamera(raton, camara); const h = rayo.intersectObjects(puestos.filter((s) => s.g.visible).map((s) => s.g), true)[0]; if (!h) return -1; let o = h.object; while (o && !puestos.some((s) => s.g === o)) o = o.parent; return puestos.findIndex((s) => s.g === o); };
  const reacciona = (i) => { const m = puestos[i]?.m; if (m?.toca) { m.toca(); vivo = Math.max(vivo, 2.4); sucio = 3; } };
  let baja = null;
  lienzo.addEventListener('pointerdown', (e) => { if (e.button) return; baja = { x: e.clientX, y: e.clientY, pos: est.meta, g: est.giroMeta, a: est.alzaMeta, t: performance.now(), mov: 0, id: e.pointerId }; lienzo.setPointerCapture(e.pointerId); });
  lienzo.addEventListener('pointermove', (e) => {
    if (!baja) { if (e.pointerType === 'mouse') { const i = queHay(e.clientX, e.clientY); if (i !== encima) { encima = i; lienzo.style.cursor = i >= 0 ? 'pointer' : 'grab'; if (i >= 0) reacciona(i); } } return; }
    const dx = e.clientX - baja.x, dy = e.clientY - baja.y; baja.mov = Math.max(baja.mov, Math.hypot(dx, dy)); if (baja.mov < 7) return; lienzo.style.cursor = 'grabbing';
    if (est.zoomMeta) { est.giroMeta = Math.max(-0.75, Math.min(0.75, baja.g - dx * 0.006)); est.alzaMeta = Math.max(-0.16, Math.min(0.6, baja.a + dy * 0.004)); }
    else { est.meta = Math.max(-1.12, Math.min(N - 0.88, baja.pos - (dx / Math.max(320, est.w * 0.62)))); }
    sucio = 3;
  });
  const suelta = (e) => {
    if (!baja) return; const b = baja; baja = null; lienzo.style.cursor = 'grab';
    if (e.type === 'pointercancel') { if (!est.zoomMeta) api.ve(Math.round(b.pos)); return; }
    if (b.mov < 7) { const i = queHay(e.clientX, e.clientY); if (i >= 0) { reacciona(i); if (!est.zoomMeta) alElegir(i); } return; }
    if (!est.zoomMeta) { const dx = e.clientX - b.x, rapido = performance.now() - b.t < 450 && Math.abs(dx) > 36; let q = Math.round(est.meta); if (q === b.pos && (rapido || Math.abs(dx) > est.w * 0.16)) q = b.pos - Math.sign(dx); api.ve(q); }
  };
  lienzo.addEventListener('pointerup', suelta); lienzo.addEventListener('pointercancel', suelta);
  let rueda = 0, ultima = 0;
  lienzo.addEventListener('wheel', (e) => { e.preventDefault(); if (est.zoomMeta) return; const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY, t = performance.now(); if (t - ultima > 260) rueda = 0; ultima = t; rueda += d; if (Math.abs(rueda) > 60 && t - (api.salto || 0) > 520) { api.salto = t; api.ve(est.meta + Math.sign(rueda)); rueda = 0; } }, { passive: false });

  /* reloj: solo dibuja cuando hace falta y baja el detalle si va lento */
  let antes = 0, vivo = quieto ? 0 : 1e9, lentos = 0, cuenta = 0, cuadro = 0;
  const paso = (dt) => {
    if (quieto) { est.pos = est.meta; est.zoom = est.zoomMeta; est.giro = est.giroMeta; est.alza = est.alzaMeta; est.ox = est.oxM; est.oy = est.oyM; }
    else { est.pos = suave(est.pos, est.meta, 4.2, dt); if (Math.abs(est.pos - est.meta) < 5e-4) est.pos = est.meta; est.zoom = suave(est.zoom, est.zoomMeta, 4.5, dt); est.giro = suave(est.giro, est.giroMeta, 9, dt); est.alza = suave(est.alza, est.alzaMeta, 9, dt); est.ox = suave(est.ox, est.oxM, 5, dt); est.oy = suave(est.oy, est.oyM, 5, dt); }
    camina(); reparte(quieto ? 9 : dt); const ida = Math.min(1, Math.max(0, est.pos + 1)); muro.visible = banoMuro.visible = ida < 0.999; // el letrero sube al avanzar
    muro.position.y = (muro.userData.v ? 5.2 : 3.3) + ida * 3.6; luzMuro.intensity = 60 * (1 - ida); banoMuro.material.opacity = 1 - ida;
    vivo = Math.max(0, vivo - dt);
    if (vivo > 0) puestos.forEach((s, i) => { if (s.m && Math.abs(i - Math.max(0, est.pos)) < 0.75) s.m.anima(dt); });
  };
  const dibuja = () => { render.render(escena, camara); };
  const vuelta = (t) => {
    api.id = requestAnimationFrame(vuelta);
    const dt = Math.min(0.05, (t - antes) / 1000 || 0.016), real = t - antes; antes = t;
    const mueve = vivo > 0 || est.pos !== est.meta || Math.abs(est.zoom - est.zoomMeta) > 1e-3 || Math.abs(est.ox - est.oxM) > 0.3 || Math.abs(est.oy - est.oyM) > 0.3 || Math.abs(est.giro - est.giroMeta) > 1e-3;
    if (!mueve && sucio <= 0) return; sucio--;
    if ((cuadro++ % 6) === 0) { const a = luces.find((l) => l.userData.i === Math.round(Math.max(0, est.pos))); if (a && vivo > 0) a.shadow.needsUpdate = true; }
    paso(dt); dibuja();
    if (real < 400 && cuadro > 20) { cuenta++; if (real > 27) lentos++; if (cuenta >= 45) { if (lentos > 26 && escala > 0.8) { escala = Math.max(0.8, escala * 0.8); if (escala < 1.2) luces.forEach((l) => { if (l.shadow.mapSize.x > 1024) { l.shadow.mapSize.setScalar(1024); l.shadow.map?.dispose(); l.shadow.map = null; l.shadow.needsUpdate = true; } }); mide(); } cuenta = lentos = 0; } }
  };

  const api = {
    get lugar() { return Math.round(est.meta); }, total: N, est,
    ve(i, ya) { i = Math.max(-1, Math.min(N - 1, Math.round(i))); est.meta = i; if (ya) est.pos = i; est.giroMeta = est.alzaMeta = 0; sucio = 3; alCambiar(i); const c = Math.max(0, i); monta(c)?.then?.(() => { monta(c + 1); if (c) monta(c - 1); monta(c + 2); }); monta(c + 1); monta(c - 1); },
    acerca(si) { est.zoomMeta = si ? 1 : 0; est.giroMeta = est.alzaMeta = 0; sucio = 3; if (si) reacciona(Math.max(0, api.lugar)); },
    espacios(p, b) { panel = p; if (b) barra0 = b; sucio = 3; }, reacciona, mide,
    foto(seg = 0, listo = true) { cancelAnimationFrame(api.id); if (listo) { est.pos = est.meta; est.zoom = est.zoomMeta; est.giro = est.giroMeta; est.alza = est.alzaMeta; camina(); est.ox = est.oxM; est.oy = est.oyM; } for (let i = 0; i < Math.max(1, seg * 30); i++) paso(1 / 30); luces.forEach((l) => { l.shadow.needsUpdate = true; reparte(5); }); camina(); dibuja(); return { ...render.info.render, prog: render.info.programs.length }; },
  };
  lienzo.addEventListener('webglcontextlost', (e) => { e.preventDefault(); cancelAnimationFrame(api.id); datos.sinLuz?.(); });
  await monta(0); avance?.(0.7); await Promise.all([monta(1), monta(2)]); avance?.(0.9);
  mide(); reparte(9); try { await render.compileAsync(escena, camara); } catch {}
  new ResizeObserver(mide).observe(lienzo);
  api.arranca = () => { antes = performance.now(); api.id = requestAnimationFrame(vuelta); };
  return api;
}
