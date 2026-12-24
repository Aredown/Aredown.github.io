// ─────────────────────────────────────────────────────────────
//  TODO el contenido de la página está aquí. Cambia solo lo que
//  está entre comillas. Lo que diga "" se muestra "Por definir".
// ─────────────────────────────────────────────────────────────
//  estado:   'publica'    → sale el botón Visitar (necesita link)
//            'privada'    → dice "Vista privada", sin botón
//            'proceso'    → dice "En progreso", sin link
//            'montaje'    → la caja cerrada: la maqueta aún no está
//            'proximamente'
//  maqueta:  nombre del archivo en la carpeta /maquetas
//  mueble:   'mesa' o 'pedestal'
//  color:    solo para la maqueta 'generica' (ejemplo: '#2f7f8f')
//  creditos: de quién son el personaje y los dibujos (si no son tuyos)
//  Para agregar una página nueva, lee GUIA.md
// ─────────────────────────────────────────────────────────────
export default {
  nombre: 'Aredown',
  muestra: 'Páginas web en maqueta',
  queHago: 'Hago páginas web a la medida, con animación y 3D.',
  contacto: [],          // ejemplo: [{ tipo: 'Correo', texto: 'hola@…', link: 'mailto:hola@…' }]
  // Precios de partida. Cambia los números o borra una línea; si dejas precios: [] dice "Por definir".
  encargos: {
    precios: [
      { que: 'Página sencilla', incluye: 'Una sola página, hecha para ti, en computadora y teléfono.', desde: '$2,500 MXN' },
      { que: 'Página con animación', incluye: 'Portada animada, varias secciones y más de un idioma si lo necesitas.', desde: '$4,500 MXN' },
      { que: 'Página con 3D o app', incluye: 'Una sala, una galería o una herramienta que se usa en el navegador.', desde: '$9,000 MXN' },
    ],
    nota: 'Son precios aproximados y se pueden negociar. Cuéntame qué necesitas y lo vemos juntos.',
  },

  // Aviso que sale en Contacto y al final de la lista.
  aviso: {
    textos: [
      'Los personajes, nombres, logotipos y dibujos que salen en las capturas son de sus dueños y de quienes los ilustraron. No son míos y no los vendo.',
      'Este portafolio solo muestra mi trabajo como creador de páginas. No es un sitio oficial de esas personas ni de esas marcas.',
      'Los precios son orientativos. Cada encargo se acuerda por escrito antes de empezar.',
      'Esta página no usa cookies ni pide datos. Está alojada en GitHub, que puede registrar visitas.',
    ],
    quitar: { texto: '¿Algo es tuyo y quieres que lo cambie o lo quite? Avísame y lo hago.', boton: 'Pedir un cambio', link: 'https://github.com/Aredown/Aredown.github.io/issues/new' },
  },

  piezas: [
    {
      id: 'eco-guitarra',
      titulo: 'Eco Guitarra',
      linea: 'App gratis que oye tu guitarra y te enseña frase por frase.',
      estado: 'publica',
      link: 'https://aredown.github.io/eco-guitarra/',
      maqueta: 'eco-guitarra',
      mueble: 'mesa',
      que: 'Una app para aprender guitarra. Oye lo que tocas por el micrófono y te enseña cada canción frase por frase. Muestra la tablatura y qué dedo va en qué lugar.',
      paraQuien: 'Para quien empieza de cero y para quien ya toca y quiere aprender canciones.',
      especial: [
        'En el modo «Espérame» no avanza hasta que oye la nota correcta.',
        'Trae piezas clásicas, rock, blues y corridos, y puedes agregar las tuyas.',
        'Lo que tocas se queda en tu aparato. Sin cuenta y sin anuncios.',
        'Funciona sin internet después de abrirla la primera vez.',
      ],
      capturas: { pc: 'img/capturas/eco-guitarra-pc.webp', tel: 'img/capturas/eco-guitarra-tel.webp' },
    },
    {
      id: 'eco-piano',
      titulo: 'Eco Piano',
      linea: 'App gratis que oye tu piano y te muestra las notas cayendo.',
      estado: 'publica',
      link: 'https://aredown.github.io/eco-piano/',
      maqueta: 'eco-piano',
      mueble: 'mesa',
      que: 'Una app para aprender piano. Las notas caen sobre las teclas y te enseña cada pieza frase por frase, mientras oye lo que tocas.',
      paraQuien: 'Para quien quiere aprender piano en casa, con un piano o un teclado.',
      especial: [
        'Oye el piano por el micrófono o por un cable MIDI.',
        'Trae música clásica, y puedes agregar tu propia partitura o audio.',
        'Practicas cada mano por separado o las dos juntas.',
        'Sin cuenta y sin anuncios.',
      ],
      capturas: { pc: 'img/capturas/eco-piano-pc.webp', tel: 'img/capturas/eco-piano-tel.webp' },
    },
    {
      id: 'lydrak',
      titulo: 'Lydrak',
      linea: 'Comisiones de ilustración, avatar animado y una galería en 3D.',
      estado: 'publica',
      link: 'https://claude.ai/artifact/En46yAJ3DWsMw5XDS7ZzUv',
      maqueta: 'lydrak',
      mueble: 'mesa',
      que: 'Una página para mostrar ilustraciones y pedir comisiones, con una galería 3D que se recorre caminando. Varias partes son ejemplos: los precios y el estado de las comisiones todavía están por definir.',
      paraQuien: 'Para quien quiere ver el trabajo de Lydrak o pedirle una ilustración.',
      especial: [
        'Un avatar animado recibe a las visitas en la portada.',
        'La galería 3D tiene varias salas y un río de pintura verde.',
        'Servicios, portafolio, fila y términos en un solo lugar.',
      ],
      creditos: [{ que: 'Personaje y dibujos', de: 'Lydrak', link: 'https://ko-fi.com/lydrak' }],
      capturas: { pc: 'img/capturas/lydrak-pc.webp', tel: 'img/capturas/lydrak-tel.webp' },
    },
    {
      id: 'rena',
      titulo: '寝琴れな',
      linea: 'Página de una VTuber gata, con portada tipo pecera.',
      estado: 'privada',
      maqueta: 'rena',
      mueble: 'pedestal',
      que: 'Una página para 寝琴れな (Nekoto Rena). La portada parece una pecera: los peces nadan entre las letras de su nombre y su dibujo sigue el cursor.',
      paraQuien: 'Para quien la ve en vivo o la acaba de descubrir.',
      especial: [
        'Muestra la hora de Japón y a qué hora suele transmitir, también en tu horario.',
        'Está en japonés y en inglés.',
        'Junta directos, videos, reglas y enlaces.',
      ],
      creditos: [{ que: 'Personaje', de: '寝琴れな (Nekoto Rena)' }, { que: 'Ilustración', de: 'なむ (@X___Xww)', link: 'https://x.com/X___Xww' }],
      capturas: { pc: 'img/capturas/rena-pc.webp', tel: 'img/capturas/rena-tel.webp' },
    },
    {
      id: 'mirua',
      titulo: '天堕みるあ',
      linea: 'Página de una VTuber, partida en blanco y negro.',
      estado: 'privada',
      maqueta: 'mirua',
      mueble: 'pedestal',
      que: 'Una página para 天堕みるあ (Amaochi Mirua). La portada se parte en dos, un lado blanco y otro negro, y su personaje queda en medio.',
      paraQuien: 'Para quien la ve en vivo o la acaba de descubrir.',
      especial: [
        'Está en japonés, inglés y español.',
        'El horario se muestra en hora de Japón y en la tuya.',
        'Junta directos, clips, canciones y reglas.',
      ],
      creditos: [{ que: 'Personaje', de: '天堕みるあ (Amaochi Mirua)' }, { que: 'Ilustración', de: '' }],
      capturas: { pc: 'img/capturas/mirua-pc.webp', tel: 'img/capturas/mirua-tel.webp' },
    },
    {
      id: 'semlia',
      titulo: 'Semlia',
      linea: 'Marca de ropa que mezcla México y Japón.',
      estado: 'privada',
      maqueta: 'semlia',
      mueble: 'mesa',
      que: 'La página de una marca de ropa hecha en Guadalajara. Presenta su primera colección, Jacaranda, en una noche índigo con luna y pétalos que caen. Las fotos son imágenes de concepto.',
      paraQuien: 'Para quien quiere conocer la colección y apartar una pieza.',
      especial: [
        'Cada pieza junta una prenda mexicana con una japonesa.',
        'Las fotos cambian a luz neón.',
        'Tiene guía de tallas y lista de espera.',
      ],
      capturas: { pc: 'img/capturas/semlia-pc.webp', tel: 'img/capturas/semlia-tel.webp' },
    },
    {
      id: 'taller',
      titulo: 'En el taller',
      linea: 'INOA y Companion, en progreso.',
      estado: 'proceso',
      maqueta: 'en-progreso',
      mueble: 'mesa',
      que: 'Dos proyectos que todavía se están armando. Aún no hay nada que abrir.',
      proyectos: [
        { titulo: 'INOA', que: 'Asistente que funciona en tu propia computadora.' },
        { titulo: 'Companion', que: 'Personaje animado que vive en el escritorio.' },
      ],
      paraQuien: '',
      especial: [],
    },
    { id: 'proximamente', titulo: 'Próximamente', linea: 'Este pedestal espera la siguiente página.', estado: 'proximamente', maqueta: 'pedestal-vacio', mueble: 'pedestal' },
  ],
};
