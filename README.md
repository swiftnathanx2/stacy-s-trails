# Stacy’s Trails storefront

React + Vite + Tailwind CSS 3. Deploys to Vercel with no extra settings.

## Run it
```
npm install
npm run dev        # opens at http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

## Where to edit things
| What | File |
|---|---|
| Products, prices (FCFA) | `src/data/products.js` |
| WhatsApp number, email, payment methods | `src/data/siteConfig.js` |
| Length / density surcharges, delivery fee | `src/utils/format.js` |
| Colours and fonts | `tailwind.config.js` |
| Pictures | `src/assets/images/` then `src/assets/index.js` |
| Pages and their URLs | `src/pages/` and `src/App.jsx` |

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com choose Add New, Project, then import the repository.
3. Vercel detects Vite by itself (build `npm run build`, output `dist`). Click Deploy.
4. Add your domain under Project, Settings, Domains.

`vercel.json` already contains the rewrite that makes links like `/shop` and `/product/p1` keep working when someone refreshes the page.
