import { useState } from 'react';
import ProductCard from '../components/product/ProductCard';
import { DUMMY_PRODUCTS } from '../utils/dummyData';

export default function HomePage() {
  const [search, setSearch] = useState('');

  const filtered = DUMMY_PRODUCTS.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-8 flex flex-col items-center">
        <h1 className="mb-3 text-2xl font-medium text-ink">Home</h1>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search a product"
          aria-label="Search a product"
          className="w-full max-w-xs rounded-lg border border-ink px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
