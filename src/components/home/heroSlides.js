import { categoryPath } from '@/constants/categories';
import heroBronco from '@/images/hero-bronco.jpg';
import batteriesImg from '@/images/product-batteries.jpg';
import rcCarImg from '@/images/product-rc-car.jpg';

// Each title is [white line(s), red line(s)].
// layout "full": the image fills the slide; "spot": the image sits on a lit floor.
const heroSlides = [
  {
    id: 'bronco',
    layout: 'full',
    image: heroBronco,
    imageAlt: 'MJX H18P Ford Bronco R crawler on rocky terrain',
    title: [['Built to', 'Explore.'], ['Born to', 'Drive.']],
    text: 'Premium RC Machines for True Enthusiasts!',
    cta: { label: 'Shop Now', to: '/product/mjx-h18p-bronco-r' },
    specs: ['MJX H18P', 'Ford Bronco R', '1:18 Brushless Crawler']
  },
  {
    id: 'drift',
    layout: 'spot',
    image: rcCarImg,
    imageAlt: 'Red Drift Holic GT-R drift coupe',
    title: [['Built to', 'Drift.'], ['Made to', 'Slide.']],
    text: 'Gyro-assisted drift cars tuned for perfect angle.',
    cta: { label: 'Shop RC Cars', to: categoryPath('rc-cars') },
    specs: ['Drift Holic GT-R', 'RWD Drift Coupe', '1:10 Brushless']
  },
  {
    id: 'power',
    layout: 'spot',
    image: batteriesImg,
    imageAlt: 'LiPo battery packs and charger',
    title: [['Power', 'Up.'], ['Go', 'Further.']],
    text: 'LiPo packs, chargers and upgrade parts, ready to ship.',
    cta: { label: 'Shop Batteries', to: categoryPath('batteries') },
    specs: ['3S 5200mAh LiPo', 'Smart Chargers', 'Upgrade Parts']
  }
];

export default heroSlides;
