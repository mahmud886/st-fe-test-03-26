import { Search } from 'lucide-react';

interface ProductFiltersProps {
  searchInput: string;
  onSearchInputChange: (next: string) => void;
  category: string;
  categories: string[];
  onCategoryChange: (next: string) => void;
}

export function ProductFilters({
  searchInput,
  onSearchInputChange,
  category,
  categories,
  onCategoryChange,
}: ProductFiltersProps) {
  return (
    <section className="control-row" aria-label="Product filters">
      <label className="glass-panel search-field" htmlFor="product-search">
        <Search size={20} aria-hidden="true" />
        <input
          id="product-search"
          type="search"
          placeholder="Search products..."
          value={searchInput}
          onChange={(event) => onSearchInputChange(event.target.value)}
        />
      </label>

      <label htmlFor="category-filter" className="sr-only">
        Filter by category
      </label>
      <select
        id="category-filter"
        className="glass-panel category-filter"
        value={category}
        onChange={(event) => onCategoryChange(event.target.value)}
      >
        <option value="" style={{ background: 'var(--surface)' }}>
          All Categories
        </option>
        {categories.map((item) => (
          <option key={item} value={item} style={{ background: 'var(--surface)' }}>
            {item}
          </option>
        ))}
      </select>
    </section>
  );
}

