# Drift Holic — Project Documentation

## Stack

| Concern | Library |
| --- | --- |
| UI | React 17, react-router-dom v5 |
| State | Redux, redux-saga, redux-persist (key `driftholic`) |
| Forms | Formik + Yup, react-select, react-phone-input-2 |
| Styling | SCSS (ITCSS folders in `src/styles`), Google Fonts (Barlow Condensed, Roboto) |
| Build | Vite 3 (`@` resolves to `src/`) |

## Folder layout

```
src/
  components/
    layout/     TopBar, Header, SideMenu, BottomNav, Footer, CartButton, StoreChrome
    home/       HeroSlider (+ heroSlides.js), CategoryGrid, FeaturedSpotlight, CommunityBanner
    product/    ProductCard, ProductGrid, CategoryChips, WishlistButton, ProductAppliedFilters
    basket/     Basket drawer, BasketItem, BasketItemControl
    common/     Shared UI: SectionHeader, PageHeader, PriceTag, StockStatus, TrustBar,
                WhatsAppButton, SearchBar, Filters, Modal, Preloader, ...
    formik/     Formik field wrappers
  constants/    routes, categories, site settings (contact links, admin email, currency)
  data/         products.js — seed catalogue
  helpers/      money formatting (INR), totals, basket open/close, toasts
  hooks/        useCatalog, useProductCollection, useProduct, useBasket, useWishlist, ...
  redux/        actions, reducers, sagas, store
  selectors/    product filtering and sorting
  views/        route pages (home, shop, product, wishlist, search, auth, account, checkout, admin)
  styles/       1 settings · 2 tools · 4 elements · 5 components · 6 utils
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home: hero slider, categories, featured, recommended, community |
| `/shop`, `/category/:slug` | Catalogue with category chips, filters and sorting |
| `/featured`, `/recommended` | Curated lists |
| `/product/:id` | Product detail page |
| `/search/:searchKey` | Search results |
| `/wishlist` | Saved products |
| `/signin`, `/signup`, `/forgot_password` | Auth (public only) |
| `/account`, `/account/edit` | Profile, orders and wishlist tabs (signed in) |
| `/checkout/step1..3` | Order summary → shipping → payment (guest checkout, no sign-in) |
| `/payment` | Blank page opened by "Proceed to Pay"; connect a payment gateway here (`views/checkout/payment`) |
| `/admin/*` | Dashboard, product list, add and edit product (admin only) |

## Data and state

- **Products** load from `src/data/products.js` into Redux on first use (`useCatalog`).
  Admin changes stay in memory and reset on reload. Connect a backend in `redux/sagas/productSaga.js`.
- **Persisted to localStorage:** auth, profile, basket, checkout, wishlist and orders.
- **Auth** is a local demo in `redux/sagas/authSaga.js`. Any credentials sign in.
  `ADMIN_EMAIL` in `constants/site.js` gets the admin role.
- **Payments:** no gateway is connected. Step 3 shows a review and "Proceed to Pay" opens the blank `/payment` page; the cart is kept until a gateway confirms payment.
- **Shipping** is free for standard delivery. Express costs `EXPRESS_SHIPPING_FEE` (₹199).

## Design tokens

These are defined in `src/styles/1 - settings`:

- Background `#050506` with surfaces `#0f0f11` and `#16161a`.
- Accent racing red `#e3131b` (bright variant `#ff2a32`).
- Display type: Barlow Condensed, italic, uppercase. Body type: Roboto.
- Breakpoints: 480, 768 (the bottom nav hides above this), 1024 (the desktop nav shows above this) and 1280.

## Customising

- **Contact links:** `src/constants/site.js`
- **Categories and tile images:** `src/constants/categories.js`
- **Hero slides:** `src/components/home/heroSlides.js`
- **Products:** `src/data/products.js`
