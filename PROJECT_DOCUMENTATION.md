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
  constants/    routes, categories, site settings (contact links, low-stock level, currency)
  data/         products.js — seed catalogue
  helpers/      money formatting (INR), totals, toasts, inventory (stock levels), image compression
  hooks/        useCatalog, useProductCollection, useProduct, useBasket, useWishlist, ...
  redux/        actions, reducers, sagas, store (+ persist transforms)
  services/     api client, adminAuthService, productService (backend seam)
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
| `/admin/login` | Admin login (separate from customer accounts) |
| `/admin/dashboard` | Inventory stats and stock alerts (admin session required) |
| `/admin/products` | Inventory: search, category and stock filters, quick price/stock edits, delete |
| `/admin/add`, `/admin/edit/:id` | Full product form |

## Data and state

- **Products** load from `src/data/products.js` into Redux on first use (`useCatalog`) and are saved
  in the browser, so inventory changes survive a reload and show in the store straight away.
  Stock is each product's `maxQuantity`; `LOW_STOCK_THRESHOLD` (5) in `constants/site.js` sets "low stock".
  "Restore demo catalogue" on the dashboard resets the inventory.
- **Cart sync:** the cart follows inventory changes. Deleted or sold-out products are removed,
  quantities are capped at the stock level, and name, price and image are refreshed.
- **Persisted to localStorage:** auth, adminAuth, profile, basket, checkout, wishlist, orders and products.
  Bundled image URLs are saved as stable `asset:<file>` keys (`redux/store/persistTransforms.js`).
- **Customer auth** is a local demo in `redux/sagas/authSaga.js`. Any credentials sign in.
- **Admin auth** is separate (`adminAuth` state, `services/adminAuthService.js`); see below.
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

## Admin login and inventory

### Demo login (temporary)

> **Demo only.** Replace with secure, database-backed authentication before production.

- The admin login is at `/admin/login`. Admin pages redirect there without a valid session.
  Sessions last 8 hours, and Logout ends them.
- The temporary admin ID and password are **not** in the source code or in Git. The browser
  compares a SHA-256 hash of what is typed with `VITE_ADMIN_DEMO_HASH` from `.env.local`
  (git-ignored). Set it up with:

  ```sh
  cp .env.example .env.local
  npm run admin:hash -- <adminId> <password>   # paste the printed line into .env.local
  ```

  Restart `npm run dev` after editing `.env.local`.
- Limits of the demo: the hash ships in the built JavaScript, and a browser-side check can be
  bypassed with developer tools. It keeps casual visitors out of the demo; it is not security.
- After 5 failed attempts the form locks for 30 seconds (per page load).

### Moving to Node.js, Express and MongoDB Atlas

Set `VITE_API_URL` in `.env.local` to the API base URL. The services in `src/services/` then call
the API instead of using local data. Every admin request sends `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/admin/auth/login` | Body `{ adminId, password }` → `{ token, admin: { adminId }, expiresAt }` |
| POST | `/api/admin/auth/logout` | End the session |
| GET | `/api/products` | Public catalogue (array of products) |
| POST | `/api/admin/products` | Create; returns the saved product with its `id` |
| PATCH | `/api/admin/products/:id` | Partial update (e.g. `{ price, maxQuantity }`); returns the updated fields |
| DELETE | `/api/admin/products/:id` | Delete |

Backend checklist:

- Store admins in MongoDB with bcrypt or argon2 password hashes. Never store plain passwords.
- Issue short-lived signed tokens (JWT, or httpOnly session cookies), check them on every
  `/api/admin/*` route, and rate-limit the login.
- Validate price (whole number, at least 1) and stock (whole number, at least 0) on the server too.
- Product images arrive as compressed JPEG data URLs. Upload them to object storage and save the URL.
- Once the backend is live, remove `VITE_ADMIN_DEMO_HASH` and the demo branch in
  `services/adminAuthService.js`.
