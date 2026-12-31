import { useMemo, useState } from 'react';
import type { Project } from '../data';

interface Props {
  projects: Project[];
}

export default function ProjectsFilter({ projects }: Props) {
  const [category, setCategory] = useState<string>('Todos');
  const [search, setSearch] = useState('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['Todos', ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const catOk = category === 'Todos' || p.category === category;
      if (!catOk) return false;
      if (!q) return true;
      const stackText = Object.values(p.stack).flat().filter(Boolean).join(' ').toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        (p.metric || '').toLowerCase().includes(q) ||
        stackText.includes(q)
      );
    });
  }, [projects, category, search]);

  return (
    <div className="space-y-6">
      <div className="bento-card p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-rosewood border-rosewood text-[#fcf7f2] font-semibold'
                  : 'bg-paper/[0.03] border-paper/12 text-[#68383d] hover:text-paper hover:border-ochre/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Buscar proyectos por nombre o tecnología"
          placeholder="Buscar por nombre o stack..."
          className="w-full md:w-64 px-3.5 py-2 rounded-xl bg-[#eadace] border border-paper/15 focus:border-ochre/60 text-xs font-mono text-paper placeholder:text-[#825558] outline-none"
        />
      </div>

      <p className="text-xs font-mono text-[#744549]" aria-live="polite">
        Mostrando <span className="text-paper font-semibold">{filtered.length}</span> de {projects.length} proyectos
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((proj, idx) => {
          const allTech = Object.values(proj.stack).flat().filter((t): t is string => Boolean(t));
          const shownTech = allTech.slice(0, 3);
          const extraCount = allTech.length - shownTech.length;
          return (
            <a
              key={proj.slug}
              href={`/proyectos/${proj.slug}`}
              data-astro-prefetch
              className="bento-card bento-link p-6 flex flex-col justify-between gap-5 group reveal"
            >
              <span aria-hidden="true" className="absolute top-2.5 right-3 font-mono text-[10px] text-paper/25">+</span>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-crimson">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-paper/5 border border-paper/15 text-[#381016]">
                      {proj.category}
                    </span>
                  </div>
                  {proj.metric ? (
                    <span className="text-[11px] font-mono text-ochre">{proj.metric}</span>
                  ) : (
                    <span className="text-[11px] font-mono text-[#744549]">{proj.year}</span>
                  )}
                </div>
                <h2 className="text-xl font-bold text-paper group-hover:text-ochre transition-colors mb-1">
                  {proj.title}
                </h2>
                {proj.note && (
                  <p className="font-hand text-base text-ochre/90 mb-2">{proj.note}</p>
                )}
                <p className="text-sm text-[#5a2b31] leading-relaxed">{proj.subtitle}</p>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {shownTech.map((tech) => (
                    <span key={tech} className="text-[11px] font-mono px-2 py-0.5 rounded bg-paper/[0.04] border border-paper/10 text-[#4a1c23]">
                      {tech}
                    </span>
                  ))}
                  {extraCount > 0 && (
                    <span className="text-[11px] font-mono px-1.5 py-0.5 text-[#744549]">+{extraCount}</span>
                  )}
                </div>
                <div className="flex items-center justify-between pt-3 sketch-divider text-xs font-mono text-[#5a2b31] group-hover:text-ochre transition-colors">
                  <span>{proj.status}</span>
                  <span>Leer caso →</span>
                </div>
              </div>
            </a>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="bento-card p-10 text-center space-y-3">
          <p className="text-sm text-[#5a2b31]">No hay proyectos que coincidan con tu búsqueda.</p>
          <button
            type="button"
            onClick={() => { setCategory('Todos'); setSearch(''); }}
            className="px-3.5 py-1.5 rounded-lg text-xs font-mono border border-paper/20 bg-paper/5 hover:bg-paper/10 text-paper cursor-pointer"
          >
            Limpiar filtros
          </button>
        </div>
      )}
    </div>
  );
}