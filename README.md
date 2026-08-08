# E-Digi-Shop

A responsive e-commerce single-page app built with React and Firebase. Customers can browse
products by category, search, add items to a cart, and place orders. Admin-only routes exist
for product management (add/update).

## Tech stack

**Frontend** — React 18, Vite, React Router v7, Redux Toolkit, Tailwind CSS, Material Tailwind,
Framer Motion, React Hot Toast, Slick Carousel
**Backend / Data** — Firebase Authentication, Firestore (real-time listeners via `onSnapshot`)

## Features

- Email/password signup & login via Firebase Authentication, with user profile documents
  (role, email, uid) stored in Firestore
- Real-time product catalog synced from Firestore (`onSnapshot`), with category browsing and
  a search bar
- Cart managed with Redux Toolkit, persisted to `localStorage`; add/remove/update quantity
- Order placement — writes cart items, delivery address, and order status to a Firestore
  `order` collection
- "Buy Now" quick-purchase modal on product pages
- Admin-only product creation and update pages (`/addproduct`, `/updateproduct/:id`), gated by
  a role-based protected route
- User dashboard with order history and profile info, and a tabbed admin dashboard
  (overview, products, orders, users) for managing the store
- Wishlist page for logged-in users (`/my-wishlist`)
- Animated route transitions (Framer Motion) and toast notifications for user feedback

## Project structure

```
src/
├── components/       # Navbar, Footer, Category, ProductCard, BuyNowModal, admin sub-components
├── context/           # MyState — Firestore data layer (products, orders, users)
├── firebase/          # FirebaseConfig
├── pages/
│   ├── home/           # Landing page
│   ├── allproduct/      # Full product listing
│   ├── categoryPage/    # Category-filtered listing
│   ├── productInfo/     # Single product detail
│   ├── cart/             # Cart + checkout
│   ├── registration/     # Login, Signup
│   ├── user/              # User dashboard, wishlist
│   └── admin/              # Admin dashboard, add/update product
├── protectedRoute/    # Role-based route guards (user / admin)
└── redux/              # Cart slice + store
```

## Getting started

### 1. Firebase setup

Create a Firebase project with **Authentication (Email/Password)** and **Firestore** enabled.

Create a `.env` file in the project root:

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Update `src/firebase/FirebaseConfig.jsx` to read from `import.meta.env` instead of hardcoded
values before deploying publicly.

### 2. Install & run

```bash
npm install
npm run dev       # starts on http://localhost:5173
npm run build     # production build
```

### 3. Create an admin user

Sign up normally, then manually set `role: "admin"` on that user's document in the Firestore
`user` collection to unlock the admin routes.

## Known limitations / ideas for extension

- Firebase config is currently hardcoded in `FirebaseConfig.jsx`; move to environment variables
  (see above) before any public deployment.
- No payment gateway integration — orders are recorded directly as "confirmed" without a
  payment step.
- No pagination on product listings (fine for demo/portfolio scale).
