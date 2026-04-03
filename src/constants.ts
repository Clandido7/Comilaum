export const CONTACT = {
  phoneDisplay: '+351 930 654 531',
  phoneHref: 'tel:+351930654531',
  mapHref:
    'https://www.google.com/maps/search/?api=1&query=Rua+Monsenhor+Airosa+62%2C+4705-102+Braga',
  menuPdfHref:
    'https://drive.google.com/file/d/1V02hAOmT-fybOmyurfInKRpzSCdRB8MH/view',
  instagramHref: 'https://www.instagram.com/ocomilaum/',
  tiktokHref: 'https://www.tiktok.com/@comilaum',
  facebookHref: 'https://www.facebook.com/p/Comilaum-100094776077037/',
  tripadvisorHref:
    'https://www.tripadvisor.pt/Restaurant_Review-g189171-d24002611-Reviews-Comilaum-Braga_Braga_District_Northern_Portugal.html',
};

export const LOCATIONS = {
  braga: {
    label: 'Braga',
    addressLine1: 'Rua Monsenhor Airosa 62',
    addressLine2: '4705-102 Braga',
    phoneDisplay: '+351 930 654 531',
    phoneHref: 'tel:+351930654531',
    whatsappNumber: '351930654531',
    mapHref:
      'https://www.google.com/maps/search/?api=1&query=Rua+Monsenhor+Airosa+62%2C+4705-102+Braga',
  },
  porto: {
    label: 'Porto',
    addressLine1: 'Rua da Asprela 90',
    addressLine2: '4200-094 Porto',
    phoneDisplay: '+351 930 655 406',
    phoneHref: 'tel:+351930655406',
    whatsappNumber: '351930655406',
    mapHref:
      'https://www.google.com/maps/search/?api=1&query=Rua+da+Asprela+90%2C+4200-094+Porto',
  },
};

export const ORDER_LINKS = [
  {
    label: 'Glovo',
    href: 'https://glovoapp.com/pt/pt/braga/stores/comilaum-1-brg?utm_source=google&utm_medium=organic&utm_campaign=google_reserve_place_order_action',
  },
  {
    label: 'Bolt Food',
    href: 'https://food.bolt.eu/en/457-braga/p/150681-comilaum-braga/?utm_source=google_integration',
  },
  {
    label: 'Uber Eats',
    href: 'https://www.ubereats.com/pt/store/comilaum/1wQ9g6GLV06L33yxD3soSg?diningMode=PICKUP&utm_campaign=CM2508147-search-free-nonbrand-google-pas_e_all_acq_Global&utm_medium=search-free-nonbrand&utm_source=google-pas',
  },
];

export const REAL_PHOTOS = [
  { src: '/images/comilaum-1.png', alt: 'Foto real do Comilaum' },
  { src: '/images/comilaum-2.png', alt: 'Foto real do Comilaum' },
  { src: '/images/comilaum-3.png', alt: 'Foto real do Comilaum' },
  { src: '/images/comilaum-4.png', alt: 'Foto real do Comilaum' },
];

export const REAL_REVIEWS = [
  {
    author: 'Marco S',
    source: 'Tripadvisor',
    date: 'nov. 2024',
    rating: '5/5',
    text:
      'Surpreendeu pela positiva, do atendimento à comida, com destaque para a francesinha com molho agridoce.',
    href: CONTACT.tripadvisorHref,
  },
  {
    author: 'Ana M',
    source: 'Tripadvisor',
    date: 'ago. 2023',
    rating: '5/5',
    text:
      'Destacou o pão de alho, a decoração e a simpatia do staff, e disse que quer voltar quando regressar a Braga.',
    href: CONTACT.tripadvisorHref,
  },
  {
    author: 'Margarida Silva',
    source: 'Tripadvisor',
    date: 'fev. 2025',
    rating: '5/5',
    text:
      'Referiu bom ambiente, pão de alho memorável, carnes tenras e uma batata rústica muito forte.',
    href: CONTACT.tripadvisorHref,
  },
  {
    author: 'Luís Soares',
    source: 'Google via Restaurant Guru',
    date: 'mar. 2026',
    rating: '4/5',
    text:
      'Falou de refeição bem servida, serviço rápido e eficaz e ambiente tranquilo, apontando uma experiência a repetir.',
    href: 'https://pt.restaurantguru.com/Comilaum-Braga',
  },
];

export const MENU_CATEGORIES = [
  {
    id: 'starters',
    title: 'Entradas',
    items: [
      {
        name: 'Pão de Alho com Queijo e Bacon',
        description: 'O início certo para abrir espaço ao exagero. Cremoso, tostado e nada discreto.',
        price: '4.50€',
      },
      {
        name: 'Croquetes de Alheira e Maçã',
        description: 'Croquetes com contraste sério: gordura, fumo e doçura no ponto certo.',
        price: '5.50€',
      },
      {
        name: 'Asinhas Picantes',
        description: 'Para começar com nervo e preparar o terreno para o resto da mesa.',
        price: '6.00€',
      },
    ],
  },
  {
    id: 'burgers',
    title: 'Hambúrgueres',
    items: [
      {
        name: 'O Atinadinho',
        description: 'A assinatura da casa. Camadas generosas, molho no ponto e vontade de repetir.',
        price: '12.50€',
        highlight: true,
      },
      {
        name: 'Até Choras',
        description: 'Picante, intenso e feito para quem gosta de sentir a refeição chegar.',
        price: '13.00€',
      },
      {
        name: 'O Avec',
        description: 'Um perfil mais ousado, com personalidade e zero vontade de passar despercebido.',
        price: '13.50€',
      },
    ],
  },
  {
    id: 'francesinhas',
    title: 'Francesinhas',
    items: [
      {
        name: 'Francesinha de Novilho',
        description: 'Pesada no melhor sentido: molho, carne e conforto levados a sério.',
        price: '14.50€',
        highlight: true,
      },
      {
        name: 'Francesinha de Frango',
        description: 'Uma versão mais direta, mas ainda plenamente comprometida com a gula.',
        price: '13.50€',
      },
    ],
  },
  {
    id: 'desserts',
    title: 'Sobremesas',
    items: [
      {
        name: 'Banoffee',
        description: 'Doce, cremosa e feita para fechar a refeição com excesso controlado.',
        price: '4.50€',
      },
      {
        name: 'Semifrio de Oreo',
        description: 'Frio, denso e indulgente na medida certa para quem não sabe parar.',
        price: '4.50€',
      },
      {
        name: 'Mousse de Chocolate com Crumble',
        description: 'Chocolate, textura e final forte para acabar em grande.',
        price: '4.00€',
      },
    ],
  },
];
