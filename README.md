💇🏾‍♀️ Stacy’s Trails

An online storefront for a Bamenda hair business that sells German-imported wigs, extensions and breathable mesh, with exact pricing by length and density, a cart, and a checkout built around MTN MoMo, Orange Money and WhatsApp.

Stacy’s Trails home page

Live demo: https://stacy-s-trails.vercel.app/

Table of contents
The problem
Features
Screenshots
Tech stack
Getting started
Project structure
Configuration
Deployment
Challenges faced
What I learned
Known limitations and future improvements
Author

🎯 The problem

Selling hair over chat means every customer has to ask for each price, length and density, and the owner answers the same questions again and again. Customers in Cameroon also pay mostly with MTN MoMo and Orange Money, which most online shop templates do not support.

Stacy’s Trails puts the whole catalogue online with a clear price for every combination, and ends the order in the tools customers already use: WhatsApp for confirmation and mobile money for payment.

✨ Features

Browsing and finding products

Catalogue of 14 products across three categories: Wigs, Hair Extensions and Mesh
Filter by category, texture, lace or mesh type, length and density; sort by price
Search with a short delay (debounce) so the list does not re-filter on every keystroke
Filters slide up as a bottom sheet on phones

Product page

Choose length, density and cap size, and the price updates instantly (longer and denser hair costs more)
Photo gallery with zoomed views, tabs for German origin, hair care and shipping, and related products
404 page for products that do not exist

Cart and wishlist

Cart drawer with quantity controls and a free-delivery progress message
Cart and wishlist are saved in the browser, so they survive a page refresh
Free delivery above 150 000 FCFA, otherwise a flat fee; free pickup in Bamenda

Checkout built for Cameroon

Delivery form with validation and a pickup option
Four payment methods: MTN MoMo, Orange Money, bank transfer and Payoneer
For mobile money: a button that opens the phone’s MoMo or Orange Money menu, the merchant number with a copy button, and the exact amount to pay
After ordering, a numbered confirmation with a pre-written WhatsApp message containing the full order, plus a “copy the message” fallback

General

Floating WhatsApp chat button and a contact page
Fully responsive, from phones to large desktops
Real URLs for every page (/shop, /product/p2, /checkout) that still work after a refresh
Fonts are bundled with the site, so there is no dependency on Google Fonts
📷 Screenshots
Shop with filters Product page
Shop page with the Body Wave filter on Product page with length and density options
Cart Checkout
Cart drawer Checkout with payment methods

Order confirmation

Order received screen with payment and WhatsApp steps

On a phone

<table> <tr> <td><img src="docs/screenshots/mobile-home.jpg" alt="Mobile home page" width="260"></td> <td><img src="docs/screenshots/mobile-shop.jpg" alt="Mobile shop page" width="260"></td> </tr> </table>
🧰 Tech stack
Area	Tools
UI library	React 18
Build tool and dev server	Vite 8
Routing	React Router 7
Styling	Tailwind CSS 3.4 with PostCSS and Autoprefixer
State	React Context and useReducer, plus custom hooks
Fonts	Cormorant Garamond, Jost and Allura, self-hosted with Fontsource
Deployment	Vercel
Version control	Git and GitHub

There is no backend yet. Products live in src/data/products.js, and src/services/api.js mimics a real API so a backend can replace it later without changing the pages.

🚀 Getting started
Requirements
Node.js 20.19 or newer (or 22.12 or newer). Check with node -v.
npm (comes with Node)
Run it locally
bash

# 1. Clone the repository

git clone https://github.com/swiftnathanx2/stacy-s-trails.git
cd stacy-s-trails

# 2. Install the dependencies

npm install

# 3. Start the development server

npm run dev

Open the address it prints (usually http://localhost:5173) in a normal browser such as Chrome or Firefox.

Tip: use a real browser, not VS Code’s built-in preview. The built-in preview blocks the WhatsApp tab and the phone-dial buttons.

Scripts
Command What it does
npm run dev Starts the development server with live reload
npm run build Creates the optimised production build in dist/
npm run preview Serves the production build locally to check it before deploying
🗂 Project structure
text
stacys-trails/
├── index.html # HTML shell Vite starts from
├── vite.config.js # Vite + React plugin
├── tailwind.config.js # Brand colours and fonts
├── postcss.config.js # Runs Tailwind and Autoprefixer
├── vercel.json # Rewrites and security headers for Vercel
├── docs/screenshots/ # Images used in this README
├── public/ # Files served as-is (favicon)
└── src/
├── main.jsx # Entry point: Router + Store wrap the app
├── App.jsx # Route table: which URL shows which page
├── index.css # Tailwind layers + reusable classes
├── layouts/
│ └── MainLayout.jsx # Navbar, footer and drawers around every page
├── pages/ # One file per screen
│ ├── Home.jsx Shop.jsx ProductDetails.jsx
│ └── About.jsx Contact.jsx Checkout.jsx NotFound.jsx
├── components/ # Reusable pieces
│ ├── layout/ # Navbar, Footer, MobileMenu, CartDrawer
│ ├── ui/ # Icon, Logo, Heading, Section, Stars, Pimg
│ └── ProductCard, FilterPanel, OptionPicker, PaymentDetails, ...
├── contexts/ # Shared state: cart, wishlist, filters
├── hooks/ # useDebounce, useLocalStorage, useMediaQuery
├── services/ # api.js (mock API, ready to swap for a real one)
├── utils/ # Pure helpers: price format, WhatsApp link, clipboard
├── data/ # products.js and siteConfig.js
└── assets/ # Product photos and logo
⚙️ Configuration

Everything a shop owner changes often is in one of two files, so no other code needs touching.

What to change File
Products, prices (FCFA), categories src/data/products.js
WhatsApp number, email src/data/siteConfig.js
MTN MoMo and Orange Money numbers, bank and Payoneer details src/data/siteConfig.js (the account field of each method)
Length and density surcharges, delivery fee, free-delivery limit src/utils/format.js
Brand colours and fonts tailwind.config.js

Until an account is filled in, the payment panel offers a WhatsApp button that asks the shop for the details, so nothing is left as a dead end.

🌍 Deployment

The site is a static build, so deploying to Vercel takes a few minutes:

Push the project to a GitHub repository.
On vercel.com, choose Add New → Project and import the repository.
Vercel detects Vite automatically (build command npm run build, output folder dist). Click Deploy.
Optional: add a custom domain under Settings → Domains.

vercel.json contains a rewrite that sends every path to index.html, so links such as /shop or /product/p2 keep working when someone refreshes the page or shares the link.

🧩 ## Challenges faced
Turning a single-file prototype into a real project. The first version was one HTML file with everything inline, loading React and Tailwind from CDNs, and it showed a blank page when parts of the code were missing. I rebuilt it as a Vite project with a proper folder structure (pages, components, contexts, hooks, utils, services) and moved the pictures out of base64 text into real image files.
Routing on a static host. With real URLs, refreshing /shop on Vercel returns a 404 unless every path is rewritten to index.html. Adding the rewrite in vercel.json fixed it.
Sharing state without messy props. The cart, wishlist and filters are needed in many places (navbar, drawer, shop, checkout). I used Context for the shared data and a reducer for the filters, so each change is a named action instead of scattered setState calls.
Payments without a server. MTN MoMo and Orange Money APIs need merchant credentials that must never sit in front-end code. Instead of faking a payment button, I designed the flow customers already use: dial the mobile-money menu, pay the merchant number, then confirm the order on WhatsApp.
Typography and sizing. The first design used a decorative script font for every heading, which felt heavy. Pairing Cormorant Garamond with Jost and scaling sizes down made the site calmer and easier to read.

📚 ## What I learned
How to structure a React project so each folder has one job, and how to split a large file without breaking it
Using Context, useReducer and custom hooks (useDebounce, useLocalStorage) to manage shared state
Setting up Tailwind CSS properly with a build step instead of a CDN script
Client-side routing with React Router, including nested layouts and URL parameters
Why secrets and payment APIs belong on a server, and how to design a good experience without them
Checking my own work in a real browser instead of trusting that the code compiles
🔮 Known limitations and future improvements

Limitations today

Orders are not stored anywhere. They are confirmed through WhatsApp.
Payments are confirmed manually by the shop owner.
Products are static data in the code.

Planned improvements

[ ] Automatic mobile-money payments through a provider such as CinetPay or Flutterwave, using serverless functions to keep keys private
[ ] A backend and database (for example Node.js and PostgreSQL) for products and orders
[ ] An admin dashboard to add products and track orders
[ ] Customer accounts and order history
[ ] Product reviews
[ ] A French version of the site
[ ] Unit and end-to-end tests
👤 Author

Nyoh Jonathan Smith || Junior Fullstack Developer

📧 Email: swiftnathan702@gmail.com
💼 LinkedIn:www.linkedin.com/in/nyoh-jonathan-smith-kakiyi-1745a1328
🐙 GitHub: github.com/swiftnathanx2
🌍 Based in Cameroon
