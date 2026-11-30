// Todo el texto y las imágenes editables de la página están acá.

export const EMAIL = 'notengomail@gmail.com'

export const NAV = [
  { label: 'Stickers', href: '#stickers' },
  { label: 'Albums', href: '#albums' },
  { label: 'Otros', href: '#logos' },
  { label: 'Contacto', href: '#contacto', pink: true },
]

// Pestañas de la carpeta rosa
export const ABOUT_TABS = [
  { id: 'que', label: 'Qué hago', color: '#B9A0F5', text: '#0E0E0E', x: 40 },
  { id: 'exp', label: 'Experiencia', color: '#D9F26B', text: '#0E0E0E', x: 165 },
  { id: 'quien', label: 'Quién soy', color: '#F47FB0', text: '#ffffff', x: 330 },
]

export const QUE_HAGO = {
  title: 'Qué hago',
  text: 'Diseño piezas gráficas que se pegan: stickers, álbumes de recuerdos, logos y contenido para redes.',
  items: [
    { label: 'Stickers', href: '#stickers' },
    { label: 'Albums', href: '#albums' },
    { label: 'Logos / Marcas', href: '#logos' },
    { label: 'Redes sociales', href: '#contacto' },
  ],
}

// BORRADOR: revisá y cambiá estos puntos por tu experiencia real
export const EXPERIENCIA = [
  { title: 'Diller Teen Fellows', detail: 'Diseño de cronogramas' },
  { title: 'BBYO Argentina', detail: 'Álbumes y piezas para la comunidad' },
  { title: 'GIZ', detail: 'Merch y stickers para recaudar fondos' },
  { title: 'ORT Belgrano', detail: 'Diseño para materias y extracurriculares' },
]

export const QUIEN_SOY = {
  title: ['Hola!', 'Soy Maia'],
  text: 'Una estudiante de ORT Belgrano en Argentina que hace diseño grafico tanto para extracurriculares, materias, amigos y por diversion.',
  photo: '/photos/maia.jpg',
}

// Categorías de stickers (botones debajo de la tarjeta negra)
export const STICKER_TABS = [
  {
    id: 'giz',
    label: 'Merch GIZ',
    items: [
      { file: 'grid/gizwins', w: 150, rot: 3, alt: 'Giz wins' },
      { file: 'grid/gizborim', w: 110, rot: -6, alt: '#Gizborim' },
      { file: 'grid/giz-girlies', w: 170, rot: 4, alt: 'Giz girlies' },
      { file: 'grid/credit-card', w: 140, rot: -3, alt: 'Tarjeta de crédito' },
      { file: 'grid/gizbor', w: 105, rot: 6, alt: 'Gizbor' },
      { file: 'grid/bbyo-coin', w: 85, rot: 0, alt: 'Moneda BBYO' },
      { file: 'grid/giz', w: 160, rot: -5, alt: 'Giz' },
      { file: 'grid/bill', w: 100, rot: 8, alt: 'Billete' },
      { file: 'grid/gizborit', w: 105, rot: -4, alt: 'Gizborit' },
    ],
  },
  { id: 'ticx', label: 'TICX', items: [] },
  { id: 'bakery', label: 'Bakery', items: [] },
  {
    id: 'otros',
    label: 'Otros',
    items: [
      { file: 'chanchito', w: 120, rot: -6, alt: 'Chanchito' },
      { file: 'lampara', w: 95, rot: 6, alt: 'Lamparita' },
      { file: 'paleta', w: 120, rot: -3, alt: 'Paleta' },
      { file: 'joystick', w: 140, rot: 5, alt: 'Joystick' },
      { file: 'teclado-rosa', w: 150, rot: -8, alt: 'Teclado' },
      { file: 'figma', w: 80, rot: 4, alt: 'Figma' },
      { file: 'cd', w: 90, rot: 0, alt: 'CD' },
      { file: 'globo', w: 70, rot: 0, alt: 'Globo' },
      { file: 'mano-violeta', w: 90, rot: -6, alt: 'Mano' },
    ],
  },
]

export const ALBUMS = [
  { color: '#1B1F4B', pages: ['/photos/album-bbyo-1.png', '/photos/album-bbyo-2.png'], alt: 'Álbum BBYO' },
  { color: '#0B5132', pages: ['/photos/album-amigos-1.png', '/photos/album-amigos-2.png'], alt: 'Álbum de cumpleaños' },
]

export const LOGOS = [
  { file: 'logo-mano', alt: 'Logo mano con galletita' },
  { file: 'logo-chat', alt: 'Logo globo de chat' },
  { file: 'logo-lego', alt: 'LEGO Slippers', wide: true },
]

export const MARQUEE = 'STICKERS · ALBUMS · REDES SOCIALES · OTROS · '
