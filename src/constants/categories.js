import batteriesImg from '@/images/cat-batteries.jpg';
import buggiesImg from '@/images/cat-buggies.jpg';
import crawlersImg from '@/images/cat-crawlers.jpg';
import partsImg from '@/images/cat-parts.jpg';
import rcCarsImg from '@/images/cat-rc-cars.jpg';
import trucksImg from '@/images/cat-trucks.jpg';

const categories = [
  { slug: 'rc-cars', name: 'RC Cars', image: rcCarsImg },
  { slug: 'crawlers', name: 'Crawlers', image: crawlersImg },
  { slug: 'buggies', name: 'Buggies', image: buggiesImg },
  { slug: 'trucks', name: 'Trucks', image: trucksImg },
  { slug: 'parts', name: 'Parts & Upgrades', image: partsImg },
  {
    slug: 'batteries',
    name: 'Batteries & Accessories',
    labelLines: ['Batteries &', 'Accessories'],
    image: batteriesImg
  }
];

export const getCategory = (slug) => categories.find((c) => c.slug === slug);

export const categoryPath = (slug) => `/category/${slug}`;

export default categories;
