// Home page projects grid data — mirrors en.japoneson.com Projects section.
// Future: add Mentai Rock as 4th item in row 2 after migration.
// Image URLs point to en.japoneson.com for now; will migrate to local public/images/ later.

export type ProjectTranslation = {
  title?: string;
  subtitle?: string;
  taglineBold?: string;
  description?: string;
};

export type Project = {
  title: string;
  subtitle?: string;
  flag?: string;
  image: string;
  imageAlt: string;
  taglineBold?: string;
  description?: string;
  href: string;
  external?: boolean;
  es?: ProjectTranslation;
};

const IMG = (path: string) => `/images/wp/${path}`;

export const projects: Project[] = [
  {
    title: 'Angels Swing',
    flag: '🇺🇸',
    image: IMG('2026/05/CDjacket-1024x1024.jpg'),
    imageAlt: 'I Have a Dream — Seina album cover',
    description: 'Sharing 1930s–40s American popular songs across war, age, and oceans—with the musicians who swung alongside me in New York and the music that carried them.',
    href: '/en/swing/',
    es: {
      description: 'Compartir las canciones populares estadounidenses de los años 30 y 40 más allá de la guerra, la edad y los océanos, con los músicos que swinguearon conmigo en Nueva York y la música que nos llevó.',
    },
  },
  {
    title: 'JAPONÉSON',
    flag: '🇨🇺',
    image: IMG('2026/05/jk-400.jpg'),
    imageAlt: 'Por La Chocolate — JAPONÉSON album cover',
    description: 'From a chance encounter in East Harlem to living in Havana—an archive of post-revolution Cuban music and the people who lived it.',
    href: '/en/cuba/',
    es: {
      description: 'De un encuentro casual en East Harlem a la vida en La Habana: un archivo de la música cubana posrevolucionaria y de la gente que la vivió.',
    },
  },
  {
    title: 'MURAKAMI MAMBO!!',
    flag: '🇨🇺',
    image: IMG('2026/05/murakami02-1024x1020.jpg'),
    imageAlt: 'Murakami Mambo',
    taglineBold: 'Ryu Murakami (Almost Transparent Blue) — The novelist who collaborated with José Luis Cortés of NG La Banda through Cuba\'s "Special Period."',
    href: '/en/murakami/',
    es: {
      taglineBold: 'Ryu Murakami (Azul casi transparente) — El novelista que colaboró con José Luis Cortés de NG La Banda durante el "Período Especial" de Cuba.',
    },
  },
  {
    title: 'Cupie Danny',
    flag: '🇨🇺',
    image: IMG('2026/02/raibowd03-1-scaled-e1771762858743-1-600x567.jpg'),
    imageAlt: 'Cupie Danny',
    description: 'A wild, unscripted trail of smiles and raw encounters across the Americas and Cuba—all sparked by a single, cheap plastic doll that refused to let the music die.',
    href: '/en/cupie/',
    es: {
      description: 'Un rastro salvaje y sin guion de sonrisas y encuentros crudos por las Américas y Cuba — todo desatado por una simple muñeca de plástico barata que se negó a dejar morir la música.',
    },
  },
  {
    title: 'We Live with Cats',
    image: IMG('2026/02/img_6194-1-e1724569568281-1-600x569.jpg'),
    imageAlt: 'Black cat',
    description: 'A record of our life with over 40 local cats. Our efforts, our heartbreaks, and the tiny lives we shared.',
    href: 'https://cat.japoneson.com/en',
    external: true,
    es: {
      title: 'Vivimos con gatos',
      description: 'Un registro de nuestra vida con más de 40 gatos locales. Nuestros esfuerzos, nuestros duelos y las pequeñas vidas que compartimos.',
    },
  },
  {
    title: 'CRYSTALLIZE',
    image: IMG('2026/04/logobluebg-YOUTUBE.jpg'),
    imageAlt: 'Crystallize logo',
    description: 'A journey of 17 years. The business and blogs of spiritual, emotional release with essential oils.',
    href: 'https://crystallize.jp/',
    external: true,
    es: {
      description: 'Un viaje de 17 años. El negocio y los blogs de liberación espiritual y emocional con aceites esenciales.',
    },
  },
];
