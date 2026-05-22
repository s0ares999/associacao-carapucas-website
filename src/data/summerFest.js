// ─── Massueime Summer Fest — data file ─────────────────────────────────────
// Update this file each year to reflect the current edition and add a new
// entry to summerFestEditions for the past year.

// Current / upcoming edition
export const summerFestCurrent = {
  edition: 4,
  year: 2026,
  date: '18 de Julho de 2026',
  time: '18:00',
  location: 'Praia Fluvial do Massueime, Ervedosa — Pinhel',
  // Replace the value below with the real poster path, e.g. '/posters/msf-2026.jpg'
  poster: null,
  tagline: 'O verão encontra o Massueime.',
  description: 'O Massueime Summer Fest regressa pela quarta vez às margens do rio Massueime, em Ervedosa. Um fim de tarde cheio de boa música, sabores regionais e o melhor convívio que a nossa freguesia tem para oferecer. Mais do que um festival, é uma celebração da nossa terra, da nossa gente e do verão que merece ser vivido a pleno.',
  highlights: [
    { icon: '🎵', label: 'Música ao vivo' },
    { icon: '🍢', label: 'Gastronomia local' },
    { icon: '🏊', label: 'Praia fluvial' },
    { icon: '🎉', label: 'Animação todo o dia' },
    { icon: '👨‍👩‍👧‍👦', label: 'Família e amigos' },
  ],
}

// Archive of past editions — add a new entry at the end of the array each year.
export const summerFestEditions = [
  {
    edition: 1,
    year: 2024,
    tagline: 'O início de uma tradição.',
    description: `A primeira edição do Massueime Summer Fest surpreendeu a todos.
O que nasceu como uma modesta festa de verão tornou-se rapidamente num 
momento marcante para a comunidade de Ervedosa, reunindo dezenas de famílias 
junto ao rio para uma tarde inesquecível.`,
    // Replace with real poster: '/posters/msf-2024.jpg'
    poster: 'https://picsum.photos/400/600?random=50',
    photos: [
      { url: 'https://picsum.photos/600/400?random=60', alt: 'Animação na praia fluvial — 2024' },
      { url: 'https://picsum.photos/600/400?random=61', alt: 'Público no festival — 2024' },
      { url: 'https://picsum.photos/600/400?random=62', alt: 'Gastronomia local — 2024' },
      { url: 'https://picsum.photos/600/400?random=63', alt: 'Música ao vivo — 2024' },
    ],
  },
  {
    edition: 2,
    year: 2025,
    tagline: 'O Massueime volta a ganhar vida.',
    description: `A segunda edição consolidou o Summer Fest como o evento do verão 
em Ervedosa. Com mais participantes, mais artistas e uma energia inigualável, 
o festival cresceu e confirmou que esta tradição veio para ficar. O rio 
Massueime tornou-se palco de uma celebração única.`,
    // Replace with real poster: '/posters/msf-2025.jpg'
    poster: 'https://picsum.photos/400/600?random=51',
    photos: [
      { url: 'https://picsum.photos/600/400?random=64', alt: 'Concerto ao pôr do sol — 2025' },
      { url: 'https://picsum.photos/600/400?random=65', alt: 'Mergulho no Massueime — 2025' },
      { url: 'https://picsum.photos/600/400?random=66', alt: 'Convívio entre vizinhos — 2025' },
      { url: 'https://picsum.photos/600/400?random=67', alt: 'Palco principal — 2025' },
    ],
  },
]
