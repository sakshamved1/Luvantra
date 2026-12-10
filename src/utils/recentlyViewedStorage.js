const RECENT_KEY = 'Luvantra_recently_viewed';
const MAX_RECENT = 4;

export function getRecentlyViewed() {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function recordRecentlyViewed(product) {
  if (!product?.id) return;
  // Move re-visited item to the front and keep only the latest 4
  const current = getRecentlyViewed().filter((item) => item.id !== product.id);
  const entry = {
    id: product.id,
    title: product.title,
    price: product.price,
    discountPercentage: product.discountPercentage || 0,
    rating: product.rating,
    brand: product.brand,
    category: product.category,
    thumbnail: product.thumbnail,
  };
  const next = [entry, ...current].slice(0, MAX_RECENT);
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}
