# Drift Holic — RC Hobby Store (React)

A mobile-first storefront for RC cars, crawlers, buggies, trucks, parts and batteries.
It is built with React 17, Vite, Redux and redux-saga, and styled with SCSS.

## Getting started

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # production build in dist/
npm run serve    # preview the production build
```

## Before going live

- **Contact details:** `src/constants/site.js` holds placeholder values for `WHATSAPP_NUMBER`,
  `INSTAGRAM_URL`, `YOUTUBE_URL` and `SUPPORT_EMAIL`. Replace them with the real ones.
- **Images:** the images in `src/images/` are sample assets cropped from the design references.
  Replace them with real product photos.
- **Catalogue:** products are seeded from `src/data/products.js`.
- **Checkout:** no sign-in needed. "Proceed to Pay" opens a blank `/payment` page where a payment gateway can be added later.
- **Accounts:** sign-in is a local demo. Any email and password work.
  Signing in as `admin@driftholic.com` opens the admin panel at `/admin/dashboard`.

See [PROJECT_DOCUMENTATION.md](PROJECT_DOCUMENTATION.md) for the architecture.
