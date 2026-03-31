import type { Product, PaginatedResponse, FetchProductsParams } from '../types/product';

/**
 * Static mock data - Generated at module initialization
 * NOTE: Data is stable within a session, but prices and stock regenerate on hot reload.
 * This simulates real-world data variability while being deterministic for the session.
 */
const mockProducts: Product[] = Array.from({ length: 154 }, (_, i) => ({
  id: `prod-${i + 1}`,
  name: `Premium Product ${i + 1}`,
  description: `This is a detailed description for Premium Product ${i + 1}. It features exceptional quality and design, perfect for modern needs.`,
  price: Math.floor(Math.random() * 500) + 50,
  category: ['Electronics', 'Clothing', 'Home', 'Outdoors'][Math.floor(Math.random() * 4)],
  imageUrl: `https://picsum.photos/seed/${i + 1}/400/300`,
  stock: Math.floor(Math.random() * 50),
  brand: ['Fabriclife', 'TrendWear', 'StyleHub', 'QualityMart', 'PremiumBrand'][Math.floor(Math.random() * 5)],
}));

function getStableCategories() {
  const unique = new Set<string>();
  for (const product of mockProducts) unique.add(product.category);
  return Array.from(unique).sort((a, b) => a.localeCompare(b));
}

export const api = {
  /**
   * Returns the list of available categories for filtering.
   * This is stable for the duration of the session.
   */
  getCategories: (): string[] => getStableCategories(),

  /**
   * Fetches products with pagination and optional filtering.
   * 
   * ⚠️ WARNING: This API is intentionally flaky and slow!
   * - Random delay: 500-2500ms (simulates network latency)
   * - Failure rate: 20% chance (simulates unreliable backend)
   * 
   * @param params - Query parameters (page, limit, category, search)
   * @returns Promise<PaginatedResponse<Product>> - Paginated product data
   * @throws Error with descriptive message on network failure
   */
  fetchProducts: async (params: FetchProductsParams = {}): Promise<PaginatedResponse<Product>> => {
      const { page = 1, limit = 12, category, search } = params;
      const safeLimit = Number.isFinite(limit) ? Math.max(1, Math.floor(limit)) : 12;
      const safePage = Number.isFinite(page) ? Math.max(1, Math.floor(page)) : 1;

    // 1. Simulate network delay (500ms - 2500ms)
    const delay = Math.floor(Math.random() * 2000) + 500;
    await new Promise(resolve => setTimeout(resolve, delay));

    // 2. Simulate probabilistic failure (20% chance)
    if (Math.random() < 0.2) {
      throw new Error('Network Error: Failed to fetch products. The server might be overloaded.');
    }

    // 3. Process data
    let filteredData = mockProducts;

    if (category) {
      filteredData = filteredData.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (search) {
      const searchLower = search.toLowerCase();
      filteredData = filteredData.filter(
        p => p.name.toLowerCase().includes(searchLower) || p.description.toLowerCase().includes(searchLower)
      );
    }

    const total = filteredData.length;
    const totalPages = Math.max(1, Math.ceil(total / safeLimit));
    const currentPage = Math.min(safePage, totalPages);

    const startIndex = (currentPage - 1) * safeLimit;
    const endIndex = startIndex + safeLimit;
    const paginatedData = filteredData.slice(startIndex, endIndex);

    return {
      data: paginatedData,
      total,
      page: currentPage,
      limit: safeLimit,
      totalPages,
    };
  },
};
