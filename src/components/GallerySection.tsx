import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/defaultConfig';
import type { GalleryItem } from '../types/site';

function GalleryTile({
  item,
  onSelect,
}: {
  item: GalleryItem;
  onSelect: () => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#B2ECEF] to-[#7DDCE2]/50 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008E97] ${item.colSpanClass} ${item.aspectClass}`}
      aria-label={`Ampliar foto: ${item.title}`}
    >
      {!imgError ? (
        <img
          src={item.image}
          alt={item.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center p-6 text-[#075B62] font-display font-semibold">
          {item.title}
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05353A]/80 via-[#05353A]/15 to-transparent opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-6">
        <div>
          <p className="text-xs font-medium text-[#B2ECEF]">{item.category}</p>
          <p className="font-display text-lg font-semibold text-white mt-0.5">
            {item.title}
          </p>
        </div>
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm text-white shrink-0">
          <Expand className="w-4 h-4" aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const activeItem =
    activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="galeria"
      className="relative bg-gradient-to-b from-[#07555D] via-[#B2ECEF] via-10% to-[#F6FCFC] to-20% pt-32 pb-24 sm:pt-40 sm:pb-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="max-w-2xl mb-14 sm:mb-18">
          <p className="text-sm font-medium text-[#008E97] mb-3">
            Galeria <span aria-hidden="true">·</span> Momentos reais
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#073A40] text-balance leading-[1.1]">
            Olhares felizes que refletem o nosso cuidado.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 items-center">
          {GALLERY_ITEMS.map((item, idx) => (
            <GalleryTile
              key={item.id}
              item={item}
              onSelect={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>

      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#042A2E]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Fechar foto"
              className="absolute -top-12 right-0 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="relative w-full max-h-[75vh] rounded-[2rem] overflow-hidden bg-[#073A40] flex items-center justify-center">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + GALLERY_ITEMS.length) %
                      GALLERY_ITEMS.length,
                  )
                }
                aria-label="Foto anterior"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#042A2E]/65 hover:bg-[#042A2E]/90 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)
                }
                aria-label="Próxima foto"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#042A2E]/65 hover:bg-[#042A2E]/90 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 text-center text-white">
              <p className="text-xs text-[#B2ECEF]">{activeItem.category}</p>
              <p className="font-display text-lg font-semibold mt-0.5">
                {activeItem.title}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
