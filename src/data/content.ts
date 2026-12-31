export const INSTAGRAM_PROFILE = 'https://www.instagram.com/celeiro_velho/';
export const INSTAGRAM_DM = 'https://ig.me/m/celeiro_velho';

export const LINKS = {
  trio: 'https://www.instagram.com/celeiro_velho/p/Ddg4W1GuM9p/',
  canelinha: 'https://www.instagram.com/celeiro_velho/p/Dby4gnlhCjD/',
  piacatu: 'https://www.instagram.com/celeiro_velho/p/DZ2pmDZuoOw/',
  sabores: 'https://www.instagram.com/celeiro_velho/p/DZjJX6uOzWX/',
};

export type Flavor = {
  id: string;
  name: string;
  tag: string;
  ghostWord: string;
  description: string;
  quote?: string;
  notes: string[];
  moment: string;
  woodAged: boolean;
  labelPrefix1: string;
  labelPrefix2: string;
  liquidLight: string;
  liquid: string;
  liquidDeep: string;
  accent: string;
  realPhoto: string;
  realPhotoAlt: string;
  realPhotoCaption: string;
  postUrl: string;
  postLabel: string;
};

export const FLAVORS: Flavor[] = [
  {
    id: 'tradicional',
    name: 'Tradicional',
    tag: 'A clássica da casa',
    ghostWord: 'CANA',
    description:
      'Cana-de-açúcar em primeiro plano, sabor limpo e direto. É a essência do Celeiro Velho: feita para a caipirinha bem batida, para o drink do boteco ou pura, sem pressa.',
    notes: ['Cana fresca', 'Perfil limpo', 'Final direto'],
    moment: 'Na caipirinha clássica com limão e gelo, ou naquela dose pura que acompanha boa conversa.',
    woodAged: false,
    labelPrefix1: 'Cachaça',
    labelPrefix2: 'artesanal',
    liquidLight: '#FFF3C4',
    liquid: '#F1D78D',
    liquidDeep: '#C99B39',
    accent: '#F2CE73',
    realPhoto: '/images/tres-sabores.webp',
    realPhotoAlt: 'Publicação oficial do Celeiro Velho com as garrafas Canelinha, Tradicional e Cabreúva',
    realPhotoCaption:
      'Registro oficial do Celeiro Velho com a linha Tradicional, Canelinha e Cabreúva em garrafas de 500 ml.',
    postUrl: LINKS.sabores,
    postLabel: 'Ver post das três no Instagram',
  },
  {
    id: 'canelinha',
    name: 'Canelinha',
    tag: 'A queridinha aromática',
    ghostWord: 'CANELA',
    description:
      'Aconchegante, aromática e de presença marcante. A canela aparece no aroma e fica na memória — perfeita para apreciar devagar, pura ou com gelo.',
    quote: 'Um sabor marcante, feito para quem aprecia uma boa cachaça.',
    notes: ['Canela', 'Toque adocicado', 'Especiarias'],
    moment: 'Pura ou com uma pedra de gelo, acompanhando sobremesas e conversas que esticam.',
    woodAged: false,
    labelPrefix1: 'Toque de',
    labelPrefix2: 'canela',
    liquidLight: '#F8CB72',
    liquid: '#D98B2B',
    liquidDeep: '#8E4510',
    accent: '#F3B25C',
    realPhoto: '/images/canelinha.webp',
    realPhotoAlt: 'Garrafa de Canelinha Celeiro Velho em foto oficial de 500 ml',
    realPhotoCaption:
      'Foto oficial da Canelinha Celeiro Velho — garrafa de 500 ml, produzida em Piacatu-SP.',
    postUrl: LINKS.canelinha,
    postLabel: 'Ver publicação da Canelinha',
  },
  {
    id: 'cabreuva',
    name: 'Cabreúva',
    tag: 'Envelhecida em barris',
    ghostWord: 'BARRIL',
    description:
      'Como diz o rótulo: envelhecida em barris de cabreúva. A madeira brasileira presenteia a cachaça com cor dourada, corpo mais redondo e final cheio de personalidade.',
    notes: ['Madeira macia', 'Âmbar dourado', 'Final persistente'],
    moment: 'Servida pura, em copo baixo, para apreciar a cor e o perfume antes do primeiro gole.',
    woodAged: true,
    labelPrefix1: 'Envelhecida',
    labelPrefix2: 'em barris de',
    liquidLight: '#F1A252',
    liquid: '#C06322',
    liquidDeep: '#6A2A0B',
    accent: '#EE9E58',
    realPhoto: '/images/hero-trio.webp',
    realPhotoAlt: 'Trio oficial de garrafas com rótulo de envelhecida em barris de cabreúva à esquerda',
    realPhotoCaption:
      'Na foto oficial do trio, a garrafa da esquerda traz no rótulo: “Envelhecida em barris de cabreúva”.',
    postUrl: LINKS.trio,
    postLabel: 'Ver foto oficial do trio',
  },
  {
    id: 'umburana',
    name: 'Umburana',
    tag: 'Intensa & especial',
    ghostWord: 'UMBURANA',
    description:
      'Uma das estrelas dos destaques do Celeiro Velho. A umburana é madeira de personalidade marcante: inspira notas especiadas, cor profunda e um gole que pede calma.',
    notes: ['Especiarias', 'Âmbar intenso', 'Final marcante'],
    moment: 'Para quem gosta de cachaças intensas, apreciadas puras e sem pressa.',
    woodAged: true,
    labelPrefix1: 'Personalidade',
    labelPrefix2: 'de madeira',
    liquidLight: '#E38645',
    liquid: '#9E431B',
    liquidDeep: '#481708',
    accent: '#F09359',
    realPhoto: '/images/campo-trio.webp',
    realPhotoAlt: 'Garrafas Celeiro Velho no campo em Piacatu-SP',
    realPhotoCaption:
      'O perfil Umburana tem destaque próprio no Instagram da marca. A disponibilidade por lote pode variar — confirme no direct.',
    postUrl: INSTAGRAM_PROFILE,
    postLabel: 'Consultar destaque no Instagram',
  },
  {
    id: 'jequitiba',
    name: 'Jequitibá',
    tag: 'Envelhecida em barris',
    ghostWord: 'JEQUITIBÁ',
    description:
      'Envelhecida em barris de jequitibá, outra madeira brasileira estampada nos rótulos do celeiro. Equilíbrio entre o perfume da cana e as camadas que vêm do descanso.',
    notes: ['Madeira elegante', 'Dourado brilhante', 'Final macio'],
    moment: 'Ideal para provar lado a lado com a Cabreúva e comparar o jeito de cada madeira.',
    woodAged: true,
    labelPrefix1: 'Envelhecida',
    labelPrefix2: 'em barris de',
    liquidLight: '#F2C26E',
    liquid: '#B9772B',
    liquidDeep: '#66390F',
    accent: '#EFBE6D',
    realPhoto: '/images/hero-trio.webp',
    realPhotoAlt: 'Trio oficial de garrafas com rótulo de envelhecida em barris de jequitibá à direita',
    realPhotoCaption:
      'Na foto oficial do trio, a garrafa da direita traz no rótulo: “Envelhecida em barris de jequitibá”.',
    postUrl: LINKS.trio,
    postLabel: 'Ver foto oficial do trio',
  },
];

export const GALLERY_ITEMS = [
  {
    src: '/images/hero-trio.webp',
    alt: 'As três garrafas Celeiro Velho alinhadas em foto oficial',
    title: 'Nosso trio que não pode faltar',
    caption: 'Da esquerda para a direita: barris de cabreúva, Canelinha e barris de jequitibá — cada garrafa com 500 ml.',
    tag: 'Trio da casa',
    postUrl: LINKS.trio,
    ratio: 'tall',
  },
  {
    src: '/images/piacatu-neblina.webp',
    alt: 'Paisagem com neblina ao amanhecer em Piacatu-SP',
    title: 'Piacatu amanheceu daquele jeito',
    caption: '“Neblina, campo e um clima perfeito para apreciar uma boa cachaça.”',
    tag: 'Piacatu · SP',
    postUrl: LINKS.piacatu,
    ratio: 'wide',
  },
  {
    src: '/images/canelinha.webp',
    alt: 'Garrafa de Canelinha Celeiro Velho ao ar livre',
    title: 'Canelinha: sabor marcante',
    caption: 'Um sabor marcante, feito para quem aprecia uma boa cachaça. Garrafa de 500 ml.',
    tag: 'Canelinha',
    postUrl: LINKS.canelinha,
    ratio: 'tall',
  },
  {
    src: '/images/tres-sabores.webp',
    alt: 'Garrafas Canelinha, Tradicional e Cabreúva em mesa',
    title: 'Três sabores, três experiências',
    caption: 'Canelinha, Tradicional e Cabreúva: uma opção perfeita para cada momento.',
    tag: 'Sabores',
    postUrl: LINKS.sabores,
    ratio: 'square',
  },
  {
    src: '/images/campo-trio.webp',
    alt: 'Três garrafas Celeiro Velho no meio do campo',
    title: 'No campo, como tem que ser',
    caption: 'Registro das garrafas Celeiro Velho junto ao campo de Piacatu — produção artesanal do início ao rótulo.',
    tag: 'Bastidores',
    postUrl: INSTAGRAM_PROFILE,
    ratio: 'tall',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Quais sabores posso encontrar?',
    answer:
      'A marca apresenta a Tradicional e a Canelinha, além de cachaças envelhecidas com madeiras como cabreúva e jequitibá, e a Umburana nos destaques do perfil. Por ser produção artesanal, o lote disponível pode variar — chame no Instagram para saber o que está pronto agora.',
  },
  {
    question: 'Qual é o tamanho das garrafas?',
    answer:
      'As garrafas Celeiro Velho têm 500 ml, conforme indicado no rótulo oficial. É um tamanho ótimo para compartilhar, presentear ou montar uma caixa degustação com mais de um sabor.',
  },
  {
    question: 'Como faço para comprar?',
    answer:
      'O caminho mais direto é chamar a @celeiro_velho no direct do Instagram. Você também pode montar seu trio aqui no site: o botão prepara a mensagem completa para colar na conversa e combinar valores, disponibilidade e retirada ou entrega.',
  },
  {
    question: 'Vocês entregam fora de Piacatu?',
    answer:
      'As condições de retirada em Piacatu, entrega na região ou envio para outras cidades devem ser combinadas diretamente com a marca. Pelo direct, você confirma atendimento na sua localidade, prazos e valores antes de fechar.',
  },
];
