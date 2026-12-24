// Une el contenido con la sala, las fichas, la lista y el contacto.
import datos from '../contenido.js';

const $ = (id) => document.getElementById(id), cuerpo = document.body;
const nada = 'Por definir';
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ESTADO = { publica: 'Página pública', privada: 'Vista privada', proceso: 'En progreso', montaje: 'En montaje', proximamente: 'Próximamente' };
const icono = { x: 'M6 6l12 12M18 6L6 18', ir: 'M7 17L17 7M9 7h8v8' };
let sala = null, abierta = -1, regreso = null;

// crea un elemento; los textos entran siempre como texto
const el = (tag, props = {}, ...hijos) => { const e = document.createElement(tag); for (const [a, v] of Object.entries(props)) { if (v == null) continue; if (a === 'clic') e.addEventListener('click', v); else if (a === 'clase') e.className = v; else e.setAttribute(a, v); } e.append(...hijos.filter((h) => h != null)); return e; };
const svg = (d) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', d); s.append(p); return s; };
const visitar = (p) => (p.estado === 'publica' && p.link ? el('a', { clase: 'fuerte', href: p.link, target: '_blank', rel: 'noopener' }, 'Visitar', svg(icono.ir)) : null);
const tieneFicha = (p) => !!p.que;

/* ---------- letrero de abajo ---------- */
function letrero(i) {
  cuerpo.classList.toggle('entrada', i < 0);
  const p = datos.piezas[i];
  $('cual').textContent = p ? `${i + 1} de ${datos.piezas.length}` : '';
  $('titulo').textContent = p ? p.titulo : datos.muestra;
  $('linea').textContent = p ? p.linea : 'Arrastra, usa las flechas o toca una maqueta.';
  $('abrir').textContent = p ? 'Ver ficha' : 'Empezar'; $('abrir').hidden = !!p && !tieneFicha(p);
  $('antes').disabled = i < 0; $('despues').disabled = i >= datos.piezas.length - 1;
  espacios();
}
function espacios() {
  if (!sala) return;
  const f = $('ficha'), arr = 64; let panel = { der: 0, aba: 0 };
  if (abierta >= 0) { const b = f.getBoundingClientRect(); panel = b.width > innerWidth * 0.8 ? { der: 0, aba: innerHeight - b.top } : { der: innerWidth - b.left, aba: 12 }; }
  sala.espacios(panel, { arr, aba: $('pie').offsetHeight + 4 });
}

/* ---------- ficha ---------- */
function llena(p) {
  const f = $('ficha'), parrafo = (t, x) => el('section', {}, el('h3', {}, t), el('p', {}, x || nada));
  f.replaceChildren(
    el('div', { clase: 'cabeza' }, el('h2', { id: 'f-titulo', tabindex: '-1' }, p.titulo), el('button', { type: 'button', clase: 'cierra', 'aria-label': 'Cerrar ficha', clic: cierra }, svg(icono.x))),
    el('div', { clase: 'cuerpo' },
      el('p', { clase: 'estado ' + p.estado }, ESTADO[p.estado] || ''),
      sala ? null : foto(p),
      parrafo('Qué es', p.que),
      ...(p.proyectos || []).map((q) => parrafo(q.titulo, q.que)),
      p.capturas ? el('figure', { clase: 'capturas' },
        el('img', { src: p.capturas.pc, alt: `${p.titulo} en computadora`, width: 1600, height: 1000 }), el('img', { src: p.capturas.tel, alt: `${p.titulo} en teléfono`, width: 780, height: 1688 }),
        el('figcaption', {}, 'Capturas de la página en computadora y teléfono.')) : null,
      parrafo('Para quién', p.paraQuien),
      el('section', {}, el('h3', {}, 'Qué tiene de especial'), p.especial?.length ? el('ul', {}, ...p.especial.map((t) => el('li', {}, t))) : el('p', {}, nada)),
      p.creditos ? el('section', {}, el('h3', {}, 'De quién es'), el('ul', {}, ...p.creditos.map((c) => el('li', {}, `${c.que}: `, c.link ? el('a', { href: c.link, target: '_blank', rel: 'noopener' }, c.de) : c.de || nada)))) : null,
      visitar(p)));
  f.scrollTop = 0;
}
function abre(i) {
  const p = datos.piezas[i]; if (!p) return; if (!tieneFicha(p)) { sala?.ve(i); return; }
  regreso = document.activeElement; $('lista').hidden = !!sala; abierta = i; llena(p); $('ficha').hidden = false; cuerpo.classList.add('leyendo');
  if (sala) { sala.ve(i); espacios(); sala.acerca(true); }
  $('f-titulo').focus({ preventScroll: true });
}
function cierra() {
  if (abierta < 0) return; abierta = -1; $('ficha').hidden = true; cuerpo.classList.remove('leyendo'); if (sala) { sala.acerca(false); espacios(); } (regreso?.isConnected ? regreso : $('lienzo')).focus({ preventScroll: true });
}

/* ---------- lista: también es la versión sin 3D ---------- */
function muestraLista() {
  cierraSinFoco(); const l = $('lista');
  l.replaceChildren(
    el('div', { clase: 'arriba' }, el('h2', { id: 'l-titulo', tabindex: '-1' }, sala ? 'Todas las páginas' : datos.nombre), el('button', { type: 'button', clase: 'suave', clic: contacto }, 'Contacto'), sala ? el('button', { type: 'button', clase: 'cierra', 'aria-label': 'Volver a la sala', clic: quitaLista }, svg(icono.x)) : null),
    el('ol', {}, ...datos.piezas.map((p, i) => el('li', {},
      foto(p), el('div', {}, el('h3', {}, p.titulo), el('p', {}, p.linea || nada), el('p', { clase: 'estado ' + p.estado }, ESTADO[p.estado] || '')),
      el('div', { clase: 'acciones' }, tieneFicha(p) ? el('button', { type: 'button', clase: 'suave', clic: () => abre(i) }, 'Ver ficha') : null, visitar(p))))), aviso());
  l.hidden = false; l.scrollTop = 0; $('l-titulo').focus({ preventScroll: true });
}
const foto = (p) => { const i = el('img', { clase: 'foto', src: `img/maquetas/${p.estado === 'montaje' ? 'caja' : p.id}.webp`, alt: `Maqueta de ${p.titulo}`, loading: 'lazy', width: 800, height: 600 }); i.onerror = () => { i.onerror = null; i.src = 'img/maquetas/caja.webp'; }; return i; };
function quitaLista() { $('lista').hidden = true; $('b-lista').focus({ preventScroll: true }); }
function cierraSinFoco() { if (abierta >= 0) { abierta = -1; $('ficha').hidden = true; cuerpo.classList.remove('leyendo'); sala?.acerca(false); espacios(); } }

/* ---------- contacto ---------- */
const precios = (e) => (typeof e === 'string' && e ? [e] : e?.precios?.length ? [el('ul', { clase: 'precios' }, ...e.precios.map((q) => el('li', {}, el('b', {}, q.que), el('b', {}, `desde ${q.desde}`), el('span', {}, q.incluye || '')))), e.nota ? el('p', {}, e.nota) : ''] : [nada]);
const aviso = () => (datos.aviso ? el('section', { clase: 'legal' }, el('h3', {}, 'Aviso y derechos'), ...datos.aviso.textos.map((t) => el('p', {}, t)), el('p', {}, datos.aviso.quitar.texto), el('a', { clase: 'suave', href: datos.aviso.quitar.link, target: '_blank', rel: 'noopener' }, datos.aviso.quitar.boton)) : '');
function contacto() {
  const d = $('contacto'), fila = (t, ...v) => el('div', {}, el('dt', {}, t), el('dd', {}, ...v));
  d.replaceChildren(el('div', { clase: 'cabeza' }, el('h2', { id: 'c-titulo' }, datos.nombre), el('button', { type: 'button', clase: 'cierra', 'aria-label': 'Cerrar contacto', clic: () => d.close() }, svg(icono.x))),
    el('dl', {}, fila('Qué hago', datos.queHago || nada),
      fila('Contacto', ...(datos.contacto.length ? datos.contacto.map((c) => (c.link ? el('a', { href: c.link, target: '_blank', rel: 'noopener' }, `${c.tipo}: ${c.texto}`) : `${c.tipo}: ${c.texto} `)) : [nada])),
      fila('Encargos y precios', ...precios(datos.encargos))), aviso());
  d.showModal();
}
$('contacto').addEventListener('click', (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });

/* ---------- botones y teclado ---------- */
$('nombre').textContent = datos.nombre; document.title = datos.nombre;
$('b-lista').onclick = muestraLista; $('salta').onclick = (e) => { e.preventDefault(); muestraLista(); }; $('b-contacto').onclick = contacto;
$('antes').onclick = () => sala?.ve(sala.lugar - 1); $('despues').onclick = () => sala?.ve(sala.lugar + 1);
$('abrir').onclick = () => (sala.lugar < 0 ? sala.ve(0) : abre(sala.lugar));
addEventListener('keydown', (e) => {
  if ($('contacto').open || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'Escape') { if (abierta >= 0) cierra(); else if (!$('lista').hidden && sala) quitaLista(); return; }
  if (!sala || !$('lista').hidden || abierta >= 0) return;
  if (e.key === 'ArrowRight') sala.ve(sala.lugar + 1); else if (e.key === 'ArrowLeft') sala.ve(sala.lugar - 1); else if (e.key === 'Home') sala.ve(-1); else if (e.key === 'End') sala.ve(datos.piezas.length - 1);
  else if (e.key === 'Enter' && e.target === $('lienzo')) $('abrir').hidden || $('abrir').click(); else return;
  e.preventDefault();
});
addEventListener('resize', () => requestAnimationFrame(espacios));

/* ---------- arranque ---------- */
const sin3D = () => { sala = null; cuerpo.classList.add('plana'); cuerpo.classList.remove('cargando'); $('pie').hidden = true; $('sala').hidden = true; document.querySelector('header').hidden = true; muestraLista(); };
datos.sinLuz = sin3D;
(async () => {
  const barra = document.querySelector('#carga b'), avance = (f) => { barra.style.width = f * 100 + '%'; };
  try {
    if (new URLSearchParams(location.search).has('sin3d')) throw new Error('lista pedida');
    const c = document.createElement('canvas'); if (!c.getContext('webgl2')) throw new Error('sin 3D');
    await Promise.all([document.fonts.load('700 40px Familjen'), document.fonts.load('500 40px Familjen')]).catch(() => {});
    avance(0.3); const m = await import('./sala.js'); avance(0.45);
    sala = await m.abreSala({ lienzo: $('lienzo'), datos, quieto, alCambiar: letrero, alElegir: abre, avance });
    sala.ve(-1, true); espacios(); sala.mide(); avance(1); sala.arranca(); cuerpo.classList.remove('cargando'); window.sala = sala;
  } catch (e) { console.warn(e); sin3D(); }
})();
