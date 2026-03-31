import type { Product } from '../types/product';
import { ProductCard } from './ProductCard';
import { ProductCardSkeleton } from './ProductCardSkeleton';

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
  pageSize?: number;
}

export function ProductGrid({ products, isLoading, pageSize = 12 }: ProductGridProps) {
  const skeletonArray = Array.from({ length: pageSize }, (_, i) => i);

  return (
    <section className="product-grid" aria-label="Product list" aria-busy={isLoading}>
      {isLoading
        ? skeletonArray.map((i) => <ProductCardSkeleton key={`skeleton-${i}`} />)
        : products.map((product) => <ProductCard key={product.id} product={product} />)}
    </section>
  );
}

