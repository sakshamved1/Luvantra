import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://dummyjson.com',
  timeout: 10000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected network error occurred.';
    return Promise.reject(new Error(message));
  }
);

/**
 * Fetch a paginated list of products with optional sorting.
 * @param {Object} [params]
 * @param {number} [params.limit=12]
 * @param {number} [params.skip=0]
 * @param {string} [params.sortBy]
 * @param {'asc'|'desc'} [params.order]
 * @returns {Promise<{products: Array, total: number, skip: number, limit: number}>}
 */
export async function getProducts({ limit = 12, skip = 0, sortBy, order } = {}) {
  const params = { limit, skip };
  if (sortBy) {
    params.sortBy = sortBy;
    params.order = order || 'asc';
  }
  const { data } = await apiClient.get('/products', { params });
  return data;
}

/**
 * Fetch a single product by its ID.
 * @param {string|number} id
 * @returns {Promise<Object>}
 */
export async function getProductById(id) {
  const { data } = await apiClient.get(`/products/${id}`);
  return data;
}

/**
 * Search products by query string with pagination and optional sorting.
 * @param {Object} params
 * @param {string} params.q
 * @param {number} [params.limit=12]
 * @param {number} [params.skip=0]
 * @param {string} [params.sortBy]
 * @param {'asc'|'desc'} [params.order]
 * @returns {Promise<{products: Array, total: number, skip: number, limit: number}>}
 */
export async function searchProducts({ q, limit = 12, skip = 0, sortBy, order }) {
  const params = { q, limit, skip };
  if (sortBy) {
    params.sortBy = sortBy;
    params.order = order || 'asc';
  }
  const { data } = await apiClient.get('/products/search', { params });
  return data;
}

/**
 * Fetch all product categories from DummyJSON.
 * @returns {Promise<Array<{slug: string, name: string, url: string}>>}
 */
export async function getCategories() {
  const { data } = await apiClient.get('/products/categories');
  return data;
}

/**
 * Fetch products belonging to a specific category slug.
 * @param {Object} params
 * @param {string} params.slug
 * @param {number} [params.limit=12]
 * @param {number} [params.skip=0]
 * @param {string} [params.sortBy]
 * @param {'asc'|'desc'} [params.order]
 * @returns {Promise<{products: Array, total: number, skip: number, limit: number}>}
 */
export async function getProductsByCategory({
  slug,
  limit = 12,
  skip = 0,
  sortBy,
  order,
}) {
  const params = { limit, skip };
  if (sortBy) {
    params.sortBy = sortBy;
    params.order = order || 'asc';
  }
  const { data } = await apiClient.get(`/products/category/${slug}`, { params });
  return data;
}

export default apiClient;
