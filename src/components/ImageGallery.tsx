import { useEffect, useState } from 'react';

interface Props {
  title: string;
  screenshots: string[];
}

export default function ImageGallery({ title, screenshots }: Props) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {screenshots.map((src, idx) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(src)}
            className="overflow-hidden rounded-xl border border-white/10 bg-black hover:border-amber-300/45 transition-colors cursor-zoom-in"
            aria-label={`Ampliar captura ${idx + 1} de ${title}`}
          >
            <img src={src} alt={`Captura ${idx + 1} de ${title}`} className="w-full h-56 object-cover" loading="lazy" />
          </button>
        ))}
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada de ${title}`}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            className="fixed top-4 right-4 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-medium text-stone-100 cursor-pointer"
          >
            Cerrar (ESC)
          </button>
          <img
            src={active}
            alt={`Vista ampliada de ${title}`}
            className="max-w-full max-h-[86vh] rounded-xl border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}