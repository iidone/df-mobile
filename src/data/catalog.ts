import type { Product } from '../types';

export const categories = [
  'Все',
  'Кресты',
  'Браслеты',
  'Кольца',
  'Подвески',
  'Иконы',
  'Чётки',
  'Серьги',
  'Шнуры',
  'Бусины',
  'Подарки',
  'Монеты',
];

const braceletSizes = ['17', '18', '19', '20', '21', '22'];
const blackCord = [{ name: 'Чёрный', value: '#242321' }];

export const featuredProducts: Product[] = [
  {
    id: 'bracelet-016',
    name: 'Браслет из серебра и золота 585 на шнуре',
    article: 'Арт. 016',
    price: 320000,
    category: 'Браслеты',
    material: 'Серебро, золото 585',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/26b/450_450_1/u9xk1zi3s39n6hmv0ilf5e2ek8joz48b.jpg',
    gallery: [
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/26b/450_450_1/u9xk1zi3s39n6hmv0ilf5e2ek8joz48b.jpg',
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/b86/450_450_1/5qj7416j10wz5u3s042vcntyz6cd7o43.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/e08/5zsi8kvhbk5uktdsn9wz5vvky45sztg9.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/ab5/pgqg2brxfi0p39yr61rxlweyu9gabe14.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/f7d/j192o1qqo8r1gm16dqtml3rrn8imbf98.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/dc9/tjmxqc411lwnqiz2n7k3wzuqug27u2ib.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/a3d/j7sg9u4ha2bwmekypx8pj2iboorypruy.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/810/jlc5qwewc3ix6xz6ccacm2ot8zid25kt.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/9b0/mwkq4h2r1wqrgqtoid4x0nftpab0mwgz.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/6a9/pw8zynkgx2xr7x1zky87tci36z8oypge.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/b06/cpitm0wltyg4xni836x2di35qoymzv5b.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/abc/86dmpo84dqzyouk8vjf0ljut21kgnmx4.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/332/7i9kqiy3yd9n1mfrauso19i459yjci0l.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/0be/b2y9ma00yc2xr4smgju4lsxfaksvho9k.jpg',
    ],
    cordDiameters: ['5', '8'],
    colors: blackCord,
    description:
      'Браслет с молитвой Псалом 90, образом Спаса Нерукотворного и Голгофским крестом.',
    isHit: true,
  },
  {
    id: 'ring-079',
    name: 'Кольцо «10 заповедей» из золота 750',
    article: 'Арт. 079',
    price: 390000,
    category: 'Кольца',
    material: 'Золото 750',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/757/450_450_1/ghwvno117ywdiusgwu6wv0rpa2olgibd.jpg',
  },
  {
    id: 'icon-010',
    name: 'Настольная икона «Владимирская» из серебра',
    article: 'Арт. 010',
    price: 850000,
    category: 'Иконы',
    material: 'Серебро 925',
    image:
      'https://fedorov-jeweler.ru/upload/iblock/0d2/ig3qg2yslnq83jjlpn136l7km4se370s.jpg',
  },
  {
    id: 'cross-011',
    name: 'Крест из серебра, золота 585 и чёрного дерева',
    article: 'Арт. 011',
    price: 61000,
    category: 'Кресты',
    material: 'Серебро, золото 585, эбен',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/fc2/450_450_1/79jstwki7wct5hu1q1l1vzzx9thpczcd.jpg',
  },
  {
    id: 'bracelet-012',
    name: 'Браслет из серебра с иконами, чёрный шнур 8 мм',
    article: 'Арт. 012',
    price: 95000,
    category: 'Браслеты',
    material: 'Серебро, шёлковый шнур',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/df6/450_450_1/gikh972ymbdc125orhubkd00qs9qhbyd.jpg',
    gallery: [
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/df6/450_450_1/gikh972ymbdc125orhubkd00qs9qhbyd.jpg',
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/dd3/450_450_1/kg3pf1b4duzivnvncas9ylt4kh3lzky7.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/630/eg1ur25c281beqto24jj038h98131f4s.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/f7d/x9ev0y8mo7az59s3kzic4jnu3a1ehnmb.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/3f9/bhwf0c8uymub7obh6b7ix7f9m02m9u5r.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/e97/7bu0p8bdbhr59gx2gpaxmfmtngv6ozei.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/31c/ifh1xc6qnq7q8hf7ss0218lfl3s4pkse.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/68b/wyovvohmvnznul01ktaeq5ww4xbe4y5j.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/2e3/a82m6t1w4nyc5azmjvojpyt1xfohicxr.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/2eb/ez1l1g23w3kw2rkwoiebd7b9y5u8o5ba.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/19d/rs4g3w1077ruwmmoatkt5q4jp0y8a6ai.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/bc1/m0mmz47hy6cxfxl1v97o4d7vwcbxqmlf.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/f19/u36zthownrdvzkqdzcg4zkd3vf6knlxp.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/a1d/ys4rlow2yu7qo6x1yqj6pk2lvbpttk0m.jpg',
    ],
    sizes: braceletSizes,
    colors: blackCord,
    description:
      'Серебряный браслет с образами особо почитаемых святых и Иисусовой молитвой.',
    isHit: true,
  },
  {
    id: 'cross-018',
    name: 'Крест из платины и чёрного дерева',
    article: 'Арт. 018',
    price: 693000,
    category: 'Кресты',
    material: 'Платина, эбен',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/c20/450_450_1/bdyhm4rpzv4yvd0dsjj8bdbl52kb64ra.jpg',
  },
  {
    id: 'pendant-097',
    name: 'Подвес «Воин Христов» из серебра',
    article: 'Арт. 097',
    price: 50000,
    category: 'Подвески',
    material: 'Серебро 925',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/4c7/450_450_1/nlyb24ztnm83itl40finghskbnbkwb52.jpg',
  },
  {
    id: 'beads-005',
    name: 'Чётки из синего лазурита и серебра',
    article: 'Арт. 005',
    price: 76000,
    category: 'Чётки',
    material: 'Лазурит, серебро 925',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/540/450_450_1/jmsaciynpui703f759lcskj971w7zos3.jpg',
  },
  {
    id: 'bracelet-062',
    name: 'Браслет «Святые Воины» из серебра, шнур 8 мм',
    article: 'Арт. 062',
    price: 160000,
    category: 'Браслеты',
    material: 'Серебро, лавсановый шнур',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/653/450_450_1/z0k25niga89uzaecuhpswzxv1vgyiqy1.jpg',
    gallery: [
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/653/450_450_1/z0k25niga89uzaecuhpswzxv1vgyiqy1.jpg',
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/7ba/450_450_1/fg1b9o49ppo1qgzg7hl16i3wvkbmydk0.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/663/ci6oe2e53vjmzxuqaja9mxqdqsgrumkj.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/f75/wzglrahuudtjedc76mndhkyshywdg4s9.jpg',
    ],
    sizes: ['18', '18.5', '20'],
    colors: blackCord,
    description:
      'Браслет, посвящённый святым, чьи жизни стали примером мужества, веры и служения.',
    isHit: true,
  },
  {
    id: 'bracelet-018',
    name: 'Браслет «10 заповедей» из серебра и золота 750',
    article: 'Арт. 018',
    price: 260000,
    category: 'Браслеты',
    material: 'Серебро, золото 750',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/0c3/450_450_1/f1bryiofxjwg7fr2alikrerh1rf6w4jk.jpg',
    gallery: [
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/0c3/450_450_1/f1bryiofxjwg7fr2alikrerh1rf6w4jk.jpg',
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/6d3/450_450_1/x2wbbv8i0ne9xxp61hg6hr78ty05emn8.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/f4a/3fmt6zqamo0xx81s4iaq21n5zsbqark2.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/a29/01kj3kkf37kyq2k2s3ddzly8judtwg57.jpg',
    ],
    cordDiameters: ['8'],
    colors: blackCord,
    sizes: braceletSizes,
  },
  {
    id: 'bracelet-012-thin',
    name: 'Браслет из серебра и золота 585 с иконами, шнур 3,5 мм',
    article: 'Арт. 012',
    price: 165000,
    category: 'Браслеты',
    material: 'Серебро, золото 585',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/df7/450_450_1/iplz72godg6elubcw9ts8vkdfdx8tx3k.jpg',
    gallery: [
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/df7/450_450_1/iplz72godg6elubcw9ts8vkdfdx8tx3k.jpg',
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/3b5/450_450_1/6xkqsrtyy0beir3mp1l8u3wfuq196zni.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/0cb/c14spdy4le7wjf88q7d0ywvfgj5tzqwx.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/d00/ur3ae8wzbx9f9syptdij5qiqe2wmk4rf.jpg',
    ],
    colors: blackCord,
  },
  {
    id: 'bracelet-002',
    name: 'Браслет из серебра с молитвой',
    article: 'Арт. 002',
    price: 53000,
    category: 'Браслеты',
    material: 'Серебро, лавсановый шнур',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/484/450_450_1/64aifvmkurzgfzu6h3zb5bdr2gqn2q27.jpg',
    gallery: [
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/484/450_450_1/64aifvmkurzgfzu6h3zb5bdr2gqn2q27.jpg',
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/1b3/450_450_1/xeblazpzx7mvcb9bjom86vsj406bvqtw.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/63c/m6xc82j7btlnyvz2ito7r5xvbryhr7mw.jpg',
    ],
    colors: blackCord,
  },
  {
    id: 'bracelet-025',
    name: 'Браслет «Внутренняя Тишина» с Архангелом Михаилом',
    article: 'Арт. 025',
    price: 70000,
    category: 'Браслеты',
    material: 'Серебро, агат',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/fcd/450_450_1/jy7a8fs3vr7hed1vw9xwswuqb8odll86.jpg',
    gallery: [
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/fcd/450_450_1/jy7a8fs3vr7hed1vw9xwswuqb8odll86.jpg',
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/cc8/450_450_1/sxjfve87rzn1wysd0egby032fhhcfsrh.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/dc1/tigrmivrn1d1begx5iy2bby8ppr7z78c.jpg',
    ],
    colors: blackCord,
  },
  {
    id: 'bracelet-015',
    name: 'Браслет из серебра, чёрный шнур 8 мм',
    article: 'Арт. 015',
    price: 95000,
    category: 'Браслеты',
    material: 'Серебро, лавсановый шнур',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/919/450_450_1/xkf95g1xgbdiwzj68ghrx7zcja4p4syp.jpg',
    gallery: [
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/919/450_450_1/xkf95g1xgbdiwzj68ghrx7zcja4p4syp.jpg',
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/7fd/450_450_1/y6ztr0s61l2cr24e9nf6z1ondu7fqf22.jpg',
      'https://fedorov-jeweler.ru/upload/iblock/aba/hrkdwxo8h310378dtjghdv4teh1hiu4g.jpg',
    ],
    colors: blackCord,
    isHit: true,
  },
];

export const collections = [
  {
    id: 'ushakov',
    title: 'Федор Ушаков',
    slug: 'ushakov',
    image:
      'https://fedorov-jeweler.ru/upload/iblock/d80/wnsussdk5zn87s7ldw7pglu71a7xcpoa.jpg',
    description: 'Коллекция, посвящённая адмиралу Фёдору Ушакову и силе духа.',
  },
  {
    id: 'defenders',
    title: 'Защитникам Отечества',
    slug: 'zaschitnikam-otechestva',
    image:
      'https://fedorov-jeweler.ru/upload/iblock/001/mac9egpz8z6tthpsrunoiilz5g4k9qzg.jpg',
    description: 'Образы мужества, веры и служения в авторских украшениях.',
  },
  {
    id: 'symbols-of-glory',
    title: 'Символы воинской славы',
    slug: 'simvol-slavy',
    image:
      'https://fedorov-jeweler.ru/upload/iblock/c0d/ei9hiu89tvmrjtbbst4m3q39rsc91fmq.jpg',
    description: 'Коллекция изделий с символами истории и воинской чести.',
  },
  {
    id: 'strength-of-spirit',
    title: 'Сила духа',
    slug: 'sila-duha',
    image:
      'https://fedorov-jeweler.ru/upload/iblock/a78/xems2zkqfy47frh5a13k94lird1kqtv2.jpg',
    description: 'Украшения, в которых воплощены стойкость и внутренняя опора.',
  },
  {
    id: 'easter',
    title: 'Пасхальная коллекция',
    slug: 'paskhalnaya',
    image:
      'https://fedorov-jeweler.ru/upload/iblock/bf6/skq01wsm0q10lrjvmbjdyd84ikwsy2yp.jpg',
    description: 'Авторские изделия к светлому празднику Пасхи.',
  },
  {
    id: 'march-8',
    title: 'Украшения в подарок на 8 марта',
    slug: 'yuvelirnye-ukrasheniya-v-podarok-na-8-marta',
    image:
      'https://fedorov-jeweler.ru/upload/iblock/285/6izuuceyj8627dz53s3er77bx9s09m9u.jpg',
    description: 'Ювелирные украшения, созданные для особенного подарка.',
  },
  {
    id: 'new-year',
    title: 'Новогодняя и рождественская коллекция',
    slug: 'novogodnyaya',
    image:
      'https://fedorov-jeweler.ru/upload/iblock/049/w7p8z65n6rl47hhwnx5amkdsqezc8bex.jpg',
    description: 'Коллекция к зимним праздникам и Рождеству.',
  },
  {
    id: 'diamond',
    title: 'Бриллиантовая коллекция',
    slug: 'brilliantovaya',
    image:
      'https://fedorov-jeweler.ru/upload/iblock/709/ruede5h1z2wklwj6nvkltfr6wzckl1mj.jpg',
    description: 'Ювелирные украшения с бриллиантами.',
  },
];

export const articles = [
  {
    id: 'folding-icons-guide',
    title:
      'Какие святые традиционно изображаются на православных складнях',
    category: 'Православие',
    date: '26.10.2026',
    summary:
      'Образы на створках православного складня объединяются общим молитвенным смыслом. Рассказываем о видах складней и их иконографии.',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/2e4/800_450_1/f1an0djq1h0l6cil7r2a2obd5n5fyme3.jpg',
  },
  {
    id: 'meaning-of-folding-icons',
    title: 'Значение складня в православии: духовный смысл, история и виды',
    category: 'Православие',
    date: '25.10.2026',
    summary:
      'История складней, особенности двухстворчатых и многостворчатых композиций, материалы и традиции дарения.',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/cca/800_450_1/vjstioxtg3ntbo6f6woaxfjqm1pkeg4x.jpg',
  },
  {
    id: 'orthodox-prayer-beads',
    title: 'Что означают православные чётки: глубокий смысл и символика',
    category: 'Православие',
    date: '24.10.2026',
    summary:
      'Назначение чёток и символика круга, креста и количества узлов или бусин в молитвенной традиции.',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/3d9/800_450_1/l4xy191atymmfru7g8v6t3rttkgk5u3a.jpg',
  },
];
