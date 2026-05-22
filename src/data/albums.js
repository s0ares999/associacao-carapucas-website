// Photo albums archive — one entry per event.
// To add a new album: copy one of the objects below, update all fields.
// 'cover' is the cover image URL (can be a Facebook photo URL or a local path).
// 'facebookUrl' should point to the specific Facebook album — update each entry
// with the real URL from https://www.facebook.com/carapucaservedosa/photos_albums

const FB_ALBUMS = 'https://www.facebook.com/carapucaservedosa/photos_albums'

export const albums = [
  {
    slug: 'caminhada-natureza-2026',
    title: 'Caminhada pela Natureza',
    date: '10 de Maio de 2026',
    month: 'Maio 2026',
    year: 2026,
    category: 'Desporto',
    description:
      'Percurso pedestre de 12 km pelos trilhos e caminhos rurais de Ervedosa e concelhos vizinhos, com partida e chegada ao centro da freguesia. Participaram dezenas de caminhantes de todas as idades num dia de sol pleno e boa disposição.',
    cover: 'https://picsum.photos/800/500?random=200',
    facebookUrl: 'https://www.facebook.com/media/set/?set=a.2062792320703351&type=3',
  },
  {
    slug: 'convivio-natal-2025',
    title: 'Convívio de Natal',
    date: '20 de Dezembro de 2025',
    month: 'Dezembro 2025',
    year: 2025,
    category: 'Social',
    description:
      'Tarde de convívio natalício na sede da associação, com música ao vivo, troca de prendas entre os sócios e o tradicional caldo verde acompanhado de broa. Um momento de calor humano que encerra sempre o ano em grande.',
    cover: 'https://picsum.photos/800/500?random=300',
    facebookUrl: 'https://www.facebook.com/media/set/?set=a.1949866275329290&type=3',
  },
  {
    slug: 'msf-2025',
    title: 'Massueime Summer Fest — 2ª Edição',
    date: '12 de Julho de 2025',
    month: 'Julho 2025',
    year: 2025,
    category: 'Cultura',
    description:
      'A segunda edição do Massueime Summer Fest confirmou que esta tradição veio para ficar. Com mais participantes, mais artistas e uma energia inigualável, o festival cresceu e tornou o rio Massueime no palco de uma celebração única.',
    cover: 'https://picsum.photos/800/500?random=310',
    facebookUrl: 'https://www.facebook.com/media/set/?set=a.1796244814024771&type=3',
  },
  {
    slug: 'passeio-motas-2025',
    title: 'Passeio de Motas',
    date: '13 de Abril de 2025',
    month: 'Abril 2025',
    year: 2025,
    category: 'Recreativo',
    description:
      'Passeio anual de motociclos pelas estradas e paisagens da Beira Alta. Concentração em Ervedosa, percurso por vários concelhos da região e regresso com almoço de confraternização. Participaram mais de 40 motas.',
    cover: 'https://picsum.photos/800/500?random=320',
    facebookUrl: FB_ALBUMS, // substituir pelo URL do álbum específico
  },
  {
    slug: 'sao-joao-2025',
    title: 'Festa de São João',
    date: '24 de Junho de 2025',
    month: 'Junho 2025',
    year: 2025,
    category: 'Cultura',
    description:
      'Celebração tradicional da Festa de São João no Largo da Igreja. Uma noite de sardinhada, música ao vivo com grupos locais, fogo de artifício e o inevitável convívio entre vizinhos que só as festas populares proporcionam.',
    cover: 'https://picsum.photos/800/500?random=330',
    facebookUrl: FB_ALBUMS, // substituir pelo URL do álbum específico
  },
  {
    slug: 'torneio-futebol-2025',
    title: 'Torneio de Futebol Inter-Freguesias',
    date: '17 de Maio de 2025',
    month: 'Maio 2025',
    year: 2025,
    category: 'Desporto',
    description:
      'Torneio de futebol de 7 entre equipas das freguesias do concelho. Participaram 6 equipas ao longo de um dia intenso no campo municipal, com muita adrenalina, fair-play e um animado convívio no final.',
    cover: 'https://picsum.photos/800/500?random=340',
    facebookUrl: FB_ALBUMS, // substituir pelo URL do álbum específico
  },
  {
    slug: 'convivio-natal-2024',
    title: 'Convívio de Natal',
    date: '21 de Dezembro de 2024',
    month: 'Dezembro 2024',
    year: 2024,
    category: 'Social',
    description:
      'O convívio de Natal de 2024 foi marcado pela presença de um grande número de sócios e pela actuação de um trio musical local. Uma tarde de grande alegria e espírito natalício.',
    cover: 'https://picsum.photos/800/500?random=350',
    facebookUrl: FB_ALBUMS, // substituir pelo URL do álbum específico
  },
  {
    slug: 'msf-2024',
    title: 'Massueime Summer Fest — 1ª Edição',
    date: '13 de Julho de 2024',
    month: 'Julho 2024',
    year: 2024,
    category: 'Cultura',
    description:
      'A primeira edição do Massueime Summer Fest surpreendeu a todos. O que nasceu como uma modesta festa de verão tornou-se num momento marcante para a comunidade de Ervedosa, reunindo dezenas de famílias junto ao rio.',
    cover: 'https://picsum.photos/800/500?random=360',
    facebookUrl: FB_ALBUMS, // substituir pelo URL do álbum específico
  },
  {
    slug: 'sao-joao-2024',
    title: 'Festa de São João',
    date: '24 de Junho de 2024',
    month: 'Junho 2024',
    year: 2024,
    category: 'Cultura',
    description:
      'Mais uma edição da Festa de São João, uma das tradições mais queridas da associação e da freguesia de Ervedosa.',
    cover: 'https://picsum.photos/800/500?random=370',
    facebookUrl: FB_ALBUMS, // substituir pelo URL do álbum específico
  },
]
