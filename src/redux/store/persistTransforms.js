import { createTransform } from 'redux-persist';

// Bundled image URLs change between builds (content hashes), so saved products
// and cart items store a stable "asset:<file>" key instead and get the current
// URL back when the state is loaded.
const assets = import.meta.glob('../../images/*.{jpg,jpeg,png,svg,webp}', { eager: true, import: 'default' });

const urlToKey = {};
const keyToUrl = {};
Object.entries(assets).forEach(([path, url]) => {
  const key = `asset:${path.split('/').pop()}`;
  urlToKey[url] = key;
  keyToUrl[key] = url;
});

const encode = (url) => urlToKey[url] || url;
const decode = (url) => keyToUrl[url] || url;

const mapImages = (fn) => (product) => ({
  ...product,
  image: fn(product.image),
  ...(product.imageCollection && {
    imageCollection: product.imageCollection.map((img) => ({ ...img, url: fn(img.url) }))
  })
});

export const productsTransform = createTransform(
  (state) => ({ items: state.items.map(mapImages(encode)), seeded: state.seeded }),
  (state) => ({
    items: (state.items || []).map(mapImages(decode)),
    seeded: Boolean(state.seeded),
    searchedProducts: { items: [] }
  }),
  { whitelist: ['products'] }
);

export const basketTransform = createTransform(
  (state) => state.map(mapImages(encode)),
  (state) => state.map(mapImages(decode)),
  { whitelist: ['basket'] }
);
