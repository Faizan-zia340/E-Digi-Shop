// Display catalog only. Firebase records are never changed.
// Phone prices market checked 2026-12-29: iPhone 11 Pro Rs 207,799,
// Samsung Galaxy A55 Rs 119,999, Google Pixel 8 box pack around Rs 75,000.
// Recheck these prices before changing them.
const CATALOG = {
  mobile: { title: "Samsung Galaxy A55", price: 119999 },
  phone: { title: "Samsung Galaxy A55", price: 119999 },
  smartphone: { title: "Samsung Galaxy A55", price: 119999 },
  "samsung galaxy": { title: "Samsung Galaxy A55", price: 119999 },
  "samsung galaxy a55": { title: "Samsung Galaxy A55", price: 119999 },
  "iphone 11 pro": { title: "iPhone 11 Pro", price: 207799 },
  "google pixel": { title: "Google Pixel 8", price: 75000 },
  "google pixel 8": { title: "Google Pixel 8", price: 75000 },
  "first laptop": { title: "Lenovo IdeaPad Laptop", price: 129999 },
  laptop: { title: "Lenovo IdeaPad Laptop", price: 129999 },
  "hp pro book": { title: "HP ProBook", price: 149999 },
  "hp probook": { title: "HP ProBook", price: 149999 },
  shirt: { title: "Cotton Formal Shirt", price: 2499 },
  jacket: { title: "Winter Jacket", price: 6999 },
  "fasion suits": { title: "Men Fashion Suit", price: 12999 },
  "fashion suits": { title: "Men Fashion Suit", price: 12999 },
  shoes: { title: "Running Shoes", price: 8999 },
  book: { title: "Programming Book", price: 1499 },
  books: { title: "Programming Book", price: 1499 },
  home: { title: "Home Essentials Set", price: 4999 },
};

export const LOCAL_PRODUCTS = [
  { id: "local-google-pixel-8", title: "Google Pixel 8", price: 75000, category: "mobile", description: "Google Pixel 8 with a clean Android experience and a sharp camera." },
  { id: "local-winter-jacket", title: "Winter Jacket", price: 6999, category: "jacket", description: "Warm winter jacket for daily wear in cold weather." },
  { id: "local-home-essentials", title: "Home Essentials Set", price: 4999, category: "home", description: "Useful home essentials set for everyday kitchen and house work." },
  { id: "local-programming-book", title: "Programming Book", price: 1499, category: "books", description: "Programming book for students learning coding basics." },
];

const HD_IMAGES = [
  [/iphone/i, ["photo-1510557880182-3d4d3cba35a5", "photo-1591337676887-a217a6970a8a", "photo-1512499617640-c74ae3a79d37"]],
  [/pixel/i, ["photo-1598327105666-5b89351aff97", "photo-1574944985070-8f3ebc6b79d2"]],
  [/samsung|mobile|phone|smartphone|android/i, ["photo-1610945415295-d9bbf067e59c", "photo-1511707171634-5f897ff02aa9", "photo-1567581935884-3349723552ca"]],
  [/laptop|notebook|computer|probook|macbook|elitebook|lenovo|\bhp\b|dell/i, ["photo-1496181133206-80ce9b88a853", "photo-1517336714731-489689fd1ca8", "photo-1531297484001-80022131f5a1"]],
  [/headphone|earbud|airpod|speaker/i, ["photo-1505740420928-5e560c06d30e"]],
  [/watch|smartwatch/i, ["photo-1523275335684-37898b6baf30"]],
  [/camera/i, ["photo-1526170375885-4d8ecf77b99f"]],
  [/shoe|sneaker|footwear/i, ["photo-1600185365483-26d7a4cc7519", "photo-1542291026-7eec264c27ff", "photo-1595950653106-6c9ebd614d3a"]],
  [/book|programming|novel/i, ["photo-1544716278-ca5e3f4abd8c"]],
  [/jacket/i, ["photo-1551028719-00167b16eac5"]],
  [/shirt/i, ["photo-1521572163474-6864f9cf17ab"]],
  [/suit/i, ["photo-1507679799987-c73779587ccf"]],
  [/fashion|cloth|dress|kurta/i, ["photo-1445205170230-053b83016050"]],
  [/home|kitchen|furniture/i, ["photo-1556911220-bff31c812dba"]],
  [/electronic|gadget|device/i, ["photo-1498049794561-7780e7231661"]],
];

const key = (title = "") => String(title).trim().toLowerCase().replace(/\s+/g, " ");

export const displayTitle = (title = "") => {
  const clean = key(title);
  if (CATALOG[clean]) return CATALOG[clean].title;
  return clean.replace(/\bfasion\b/g, "fashion").replace(/\biphone\b/g, "iPhone")
    .replace(/\b\w/g, (ch) => ch.toUpperCase()).replace(/\bIPhone\b/g, "iPhone");
};

export const displayCategory = (category = "") =>
  String(category).trim().replace(/\b\w/g, (ch) => ch.toUpperCase());

export const displayPrice = (item) => {
  if (item && typeof item === "object") {
    return CATALOG[key(item.title)]?.price ?? Number(item.price || 0);
  }
  return Number(item || 0);
};

export const formatPrice = (item) =>
  `Rs ${displayPrice(item).toLocaleString("en-PK")}`;

export const normalizeProduct = (item = {}) => {
  const found = CATALOG[key(item.title)];
  return found ? { ...item, title: found.title, price: found.price } : item;
};

// Stored images are often tiny thumbnails, so cards show a clean HD photo
// matched to the product. It rotates by id so one category does not repeat.
export const productImage = (item = {}) => {
  const exact = EXACT_IMAGES[key(displayTitle(item.title || ""))];
  if (exact) return exact;
  const text = `${displayTitle(item.title || "")} ${item.category || ""}`;
  const ids = HD_IMAGES.find(([pattern]) => pattern.test(text))?.[1]
    || ["photo-1472851294608-062f824d29cc"];
  const seed = String(item.id || item.title || "");
  const hash = [...seed].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  return `https://images.unsplash.com/${ids[hash % ids.length]}?auto=format&fit=crop&w=900&q=75&fm=webp`;
};

const EXACT_IMAGES = {
  "google pixel 8": "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=75&fm=webp",
  "samsung galaxy a55": "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=900&q=75&fm=webp",
  "lenovo ideapad laptop": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=75&fm=webp",
  "hp probook": "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=900&q=75&fm=webp",
};
export const displayDescription = (text = "") => String(text)
  .replace(/programing/gi, "programming").replace(/eginner/gi, "beginner")
  .replace(/fasion/gi, "fashion");
export const dedupeProducts = (items = []) => {
  const seen = new Set();
  return items.filter((item) => {
    const k = `${displayTitle(item.title).toLowerCase()}|${String(item.category || "").toLowerCase()}`;
    if (seen.has(k)) return false;
    seen.add(k); return true;
  });
};
