import { useState } from 'react';

export default function ProductGallery({ images = [], thumbnail, title }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const gallery = images.length ? images : [thumbnail];

  return (
    <div>
      <div className="flex aspect-square items-center justify-center rounded-md border border-gray-100 bg-white p-4">
        <img
          src={gallery[activeIndex] || thumbnail}
          alt={title}
          className="max-h-80 w-full object-contain"
        />
      </div>
      {gallery.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {gallery.map((img, idx) => (
            <button
              key={img}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View image ${idx + 1}`}
              className={`h-16 w-16 shrink-0 rounded-md border p-1 ${
                activeIndex === idx
                  ? 'border-primary ring-2 ring-primary/20'
                  : 'border-surface-border'
              }`}
            >
              <img src={img} alt="" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
