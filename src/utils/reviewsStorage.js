const REVIEWS_KEY = 'Luvantra_reviews';

function loadAllReviews() {
  try {
    const raw = localStorage.getItem(REVIEWS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function getLocalReviews(productId) {
  const all = loadAllReviews();
  const list = all[String(productId)];
  return Array.isArray(list) ? list : [];
}

export function addLocalReview(productId, review) {
  const all = loadAllReviews();
  const key = String(productId);
  const existing = Array.isArray(all[key]) ? all[key] : [];
  all[key] = [review, ...existing];
  try {
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota errors
  }
  return all[key];
}
