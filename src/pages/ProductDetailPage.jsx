import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import RatingStars from '../components/ui/RatingStars';
import { DUMMY_PRODUCTS } from '../utils/dummyData';
import { formatCurrency } from '../utils/formatCurrency';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product =
    DUMMY_PRODUCTS.find((p) => String(p.id) === String(id)) || DUMMY_PRODUCTS[0];

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      <div className="grid gap-8 rounded-lg border border-surface-border bg-white p-6 shadow-card md:grid-cols-2">
        <div className="flex aspect-square items-center justify-center rounded-md bg-white p-4">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-72 w-full object-contain"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <Badge className="mb-2">{product.category}</Badge>
            <h1 className="text-2xl font-semibold text-ink">{product.title}</h1>
            <div className="mt-2">
              <RatingStars rating={product.rating} />
            </div>
            <p className="mt-4 text-2xl font-bold text-ink">
              {formatCurrency(product.price)}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              {product.description}
            </p>
          </div>

          <div className="mt-6 flex gap-3">
            <Button fullWidth>Add to Cart</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
