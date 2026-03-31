export function ProductCardSkeleton() {
  return (
    <article className="product-card" aria-label="Loading product" aria-hidden="true">
      <div className="product-image-wrap">
        <div className="skeleton skeleton-image" />
      </div>
      <div className="m-2">
        <div>
          <div className="skeleton skeleton-brand" />
          <div className="skeleton skeleton-title" />
        </div>
        <p className="skeleton skeleton-price" />
      </div>
    </article>
  );
}

