const HD_IMAGES = [
  [/laptop|notebook|computer/i, "photo-1496181133206-80ce9b88a853"],
  [/iphone|mobile|phone|smartphone/i, "photo-1511707171634-5f897ff02aa9"],
  [/shoe|sneaker|footwear/i, "photo-1542291026-7eec264c27ff"],
  [/book|programming|novel/i, "photo-1544716278-ca5e3f4abd8c"],
  [/shirt|jacket|fashion|suit|cloth/i, "photo-1445205170230-053b83016050"],
  [/home|kitchen|furniture/i, "photo-1556911220-bff31c812dba"],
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

export const productImage = (item = {}) => {
  const url = item.productImageUrl || "";
  if (url && !url.startsWith("data:")) return url;
  const text = `${item.title || ""} ${item.category || ""}`;
  const match = HD_IMAGES.find(([pattern]) => pattern.test(text));
  const id = match ? match[1] : "photo-1472851294608-062f824d29cc";
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;
};
