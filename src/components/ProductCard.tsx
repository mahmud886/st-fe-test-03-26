import type { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('en-BD', {
    style: 'currency',
    currency: 'BDT',
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: 0,
  }).format(price);
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card" aria-label={product.name}>
      <div className="product-image-wrap">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
      </div>
      <div className="m-2">
          <div>
              {product.brand && <div className="product-brand">{product.brand}</div>}
              <h3 className="product-title" title={product.name}>
                  {product.name}
              </h3>
          </div>
          <p className="product-price">{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}

