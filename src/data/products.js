import batteriesImg from '@/images/product-batteries.jpg';
import broncoImg from '@/images/product-bronco.jpg';
import buggyImg from '@/images/product-buggy.jpg';
import communityTruckImg from '@/images/community-truck.jpg';
import crawlerImg from '@/images/product-crawler.jpg';
import heroBroncoImg from '@/images/hero-bronco.jpg';
import rcCarImg from '@/images/product-rc-car.jpg';
import tiresImg from '@/images/product-tires.jpg';
import truckImg from '@/images/product-truck.jpg';

// Local sample catalog. Prices are in INR.
const products = [
  {
    id: 'mjx-h18p-bronco-r',
    name: 'MJX H18P Ford Bronco R',
    name_lower: 'mjx h18p ford bronco r',
    brand: 'MJX',
    category: 'crawlers',
    scale: '1:18',
    subtitle: 'Brushless 4WD Crawler',
    price: 12999,
    originalPrice: 15999,
    badge: 'HOT',
    maxQuantity: 10,
    quantity: 1,
    description: 'A licensed Ford Bronco R body on a brushless 4WD chassis. Portal axles, oil-filled shocks and LED light bars make it equally at home on rock gardens and night trails.',
    specs: [
      { label: 'Scale', value: '1:18' },
      { label: 'Drive', value: '4WD, portal axles' },
      { label: 'Motor', value: 'Brushless' },
      { label: 'Radio', value: '2.4 GHz, 3-channel' },
      { label: 'Lights', value: 'Front & roof LED bars' }
    ],
    keywords: ['mjx', 'h18p', 'bronco', 'ford', 'crawler', 'brushless', '4wd'],
    isFeatured: true,
    isRecommended: true,
    dateAdded: 1733000000000,
    image: broncoImg,
    imageCollection: [
      { id: 'bronco-1', url: broncoImg },
      { id: 'bronco-2', url: heroBroncoImg }
    ]
  },
  {
    id: 'drift-holic-gtr-coupe',
    name: 'Drift Holic GT-R Drift Coupe',
    name_lower: 'drift holic gt-r drift coupe',
    brand: 'Drift Holic',
    category: 'rc-cars',
    scale: '1:10',
    subtitle: 'RWD Brushless Drift Car',
    price: 18499,
    originalPrice: 21999,
    badge: 'NEW',
    maxQuantity: 8,
    quantity: 1,
    description: 'Low, wide and built to slide. Rear-wheel drive with an onboard gyro, adjustable camber and hard drift tyres for smooth, controllable angle on tile or tarmac.',
    specs: [
      { label: 'Scale', value: '1:10' },
      { label: 'Drive', value: 'RWD with gyro' },
      { label: 'Motor', value: 'Brushless sensored' },
      { label: 'Battery', value: '2S LiPo (not included)' }
    ],
    keywords: ['drift', 'gtr', 'coupe', 'rc car', 'onroad', 'rwd'],
    isFeatured: true,
    isRecommended: false,
    dateAdded: 1733100000000,
    image: rcCarImg,
    imageCollection: [{ id: 'gtr-1', url: rcCarImg }]
  },
  {
    id: 'voltx-storm-x-buggy',
    name: 'VoltX Storm X Buggy',
    name_lower: 'voltx storm x buggy',
    brand: 'VoltX',
    category: 'buggies',
    scale: '1:10',
    subtitle: '4WD Brushless Off-Road Buggy',
    price: 14999,
    originalPrice: 16999,
    badge: '',
    maxQuantity: 12,
    quantity: 1,
    description: 'Race-inspired buggy with long-travel suspension, a waterproof ESC and a big rear wing for stability over jumps. Hits 70+ km/h on 3S.',
    specs: [
      { label: 'Scale', value: '1:10' },
      { label: 'Drive', value: '4WD shaft drive' },
      { label: 'Top speed', value: '70+ km/h (3S)' },
      { label: 'Waterproof', value: 'Splash-proof electronics' }
    ],
    keywords: ['buggy', 'storm', 'voltx', 'offroad', 'brushless', '4wd'],
    isFeatured: true,
    isRecommended: true,
    dateAdded: 1733200000000,
    image: buggyImg,
    imageCollection: [{ id: 'buggy-1', url: buggyImg }]
  },
  {
    id: 'rockforce-titan-pro',
    name: 'RockForce Titan Pro Crawler',
    name_lower: 'rockforce titan pro crawler',
    brand: 'RockForce',
    category: 'crawlers',
    scale: '1:10',
    subtitle: '4x4 Scale Rock Crawler',
    price: 16499,
    originalPrice: 18999,
    badge: '',
    maxQuantity: 6,
    quantity: 1,
    description: 'A scale crawler with a steel ladder frame, two-speed transmission and soft-compound tyres. Slow, precise and unstoppable on rocks.',
    specs: [
      { label: 'Scale', value: '1:10' },
      { label: 'Transmission', value: '2-speed' },
      { label: 'Chassis', value: 'Steel ladder frame' },
      { label: 'Tyres', value: '1.9" soft compound' }
    ],
    keywords: ['crawler', 'titan', 'rockforce', 'scale', 'trail', '4x4'],
    isFeatured: false,
    isRecommended: true,
    dateAdded: 1733300000000,
    image: crawlerImg,
    imageCollection: [{ id: 'titan-1', url: crawlerImg }]
  },
  {
    id: 'rockforce-monster-hauler',
    name: 'RockForce Monster Hauler 4x4',
    name_lower: 'rockforce monster hauler 4x4',
    brand: 'RockForce',
    category: 'trucks',
    scale: '1:10',
    subtitle: 'Brushless Monster Truck',
    price: 21999,
    originalPrice: 24999,
    badge: 'HOT',
    maxQuantity: 5,
    quantity: 1,
    description: 'Huge tyres, a bash-ready chassis and a 4S-capable brushless system. Built for big air, backflips and everything in between.',
    specs: [
      { label: 'Scale', value: '1:10' },
      { label: 'Motor', value: 'Brushless, 4S capable' },
      { label: 'Suspension', value: 'Oil-filled big-bore shocks' },
      { label: 'Top speed', value: '80+ km/h (4S)' }
    ],
    keywords: ['monster', 'truck', 'hauler', 'bash', 'brushless', '4x4'],
    isFeatured: true,
    isRecommended: false,
    dateAdded: 1733400000000,
    image: truckImg,
    imageCollection: [{ id: 'hauler-1', url: truckImg }]
  },
  {
    id: 'drift-holic-desert-raider',
    name: 'Drift Holic Desert Raider SCT',
    name_lower: 'drift holic desert raider sct',
    brand: 'Drift Holic',
    category: 'trucks',
    scale: '1:10',
    subtitle: 'Short Course Truck',
    price: 17999,
    originalPrice: 19999,
    badge: '',
    maxQuantity: 7,
    quantity: 1,
    description: 'Short course truck with protective side bumpers and a realistic race livery. Stable at speed and forgiving for first-time racers.',
    specs: [
      { label: 'Scale', value: '1:10' },
      { label: 'Drive', value: '4WD' },
      { label: 'Body', value: 'Pre-painted polycarbonate' },
      { label: 'Radio', value: '2.4 GHz, 2-channel' }
    ],
    keywords: ['short course', 'sct', 'desert', 'raider', 'truck'],
    isFeatured: false,
    isRecommended: true,
    dateAdded: 1733500000000,
    image: communityTruckImg,
    imageCollection: [{ id: 'raider-1', url: communityTruckImg }]
  },
  {
    id: 'drift-holic-crawler-tire-set',
    name: 'All-Terrain Crawler Tyre Set (4 pcs)',
    name_lower: 'all-terrain crawler tyre set (4 pcs)',
    brand: 'Drift Holic',
    category: 'parts',
    scale: '1:10',
    subtitle: 'Pre-mounted Beadlock Wheels',
    price: 2499,
    originalPrice: 2999,
    badge: '',
    maxQuantity: 20,
    quantity: 1,
    description: 'Aggressive mud-terrain tread on aluminium beadlock wheels with foam inserts. A direct upgrade for most 1:10 crawlers.',
    specs: [
      { label: 'Fits', value: '1:10 crawlers, 12 mm hex' },
      { label: 'Wheel', value: '1.9" aluminium beadlock' },
      { label: 'Pack', value: '4 tyres with foam inserts' }
    ],
    keywords: ['tyre', 'tire', 'wheels', 'beadlock', 'upgrade', 'parts'],
    isFeatured: false,
    isRecommended: true,
    dateAdded: 1733600000000,
    image: tiresImg,
    imageCollection: [{ id: 'tires-1', url: tiresImg }]
  },
  {
    id: 'voltx-3s-lipo-kit',
    name: 'VoltX 3S 5200mAh LiPo Kit',
    name_lower: 'voltx 3s 5200mah lipo kit',
    brand: 'VoltX',
    category: 'batteries',
    scale: 'Universal',
    subtitle: 'Hardcase LiPo + Smart Charger',
    price: 6499,
    originalPrice: 7499,
    badge: '',
    maxQuantity: 15,
    quantity: 1,
    description: 'A 50C hardcase LiPo with an XT60 connector, bundled with a balance charger and a fire-resistant charging bag.',
    specs: [
      { label: 'Cells', value: '3S 11.1V, 50C' },
      { label: 'Capacity', value: '5200 mAh' },
      { label: 'Connector', value: 'XT60' },
      { label: 'Includes', value: 'Balance charger, LiPo bag' }
    ],
    keywords: ['battery', 'lipo', '3s', 'charger', 'accessories', 'xt60'],
    isFeatured: true,
    isRecommended: false,
    dateAdded: 1733700000000,
    image: batteriesImg,
    imageCollection: [{ id: 'lipo-1', url: batteriesImg }]
  }
];

export default products;
