const HD_IMAGES = [
  [/laptop|notebook|computer|probook|pro book|macbook|elitebook|\bhp\b|dell|lenovo/i, "photo-1496181133206-80ce9b88a853"],
  [/iphone|mobile|phone|smartphone|samsung|android/i, "photo-1511707171634-5f897ff02aa9"],
  [/headphone|earbud|airpod|speaker/i, "photo-1505740420928-5e560c06d30e"],
  [/watch|smartwatch/i, "photo-1523275335684-37898b6baf30"],
  [/camera/i, "photo-1526170375885-4d8ecf77b99f"],
  [/shoe|sneaker|footwear/i, "photo-1600185365483-26d7a4cc7519"],
  [/book|programming|novel/i, "photo-1544716278-ca5e3f4abd8c"],
  [/shirt|jacket|fashion|suit|cloth|dress|kurta/i, "photo-1445205170230-053b83016050"],
  [/home|kitchen|furniture/i, "photo-1556911220-bff31c812dba"],
  [/electronic|gadget|device/i, "photo-1498049794561-7780e7231661"],
];

export const formatPrice = (price) =>
  `Rs ${Number(price || 0).toLocaleString("en-PK")}`;

export const displayTitle = (title = "") =>
  title
    .trim()
    .replace(/\bfasion\b/gi, "Fashion")
    .replace(/\biphone\b/gi, "iPhone")
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .replace(/\bIPhone\b/g, "iPhone");

// Stored product images are often tiny thumbnails, so cards always show a
// clean HD photo matched to the product instead of the stored file.
export const productImage = (item = {}) => {
  const text = `${item.title || ""} ${item.category || ""}`;
  const match = HD_IMAGES.find(([pattern]) => pattern.test(text));
  const id = match ? match[1] : "photo-1472851294608-062f824d29cc";
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;
};
