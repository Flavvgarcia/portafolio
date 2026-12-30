import { useEffect, useMemo, useRef, useState } from 'react';

interface PaletteProject {
  slug: string;
  title: string;
  category: string;
}

interface Props {
  projects: PaletteProject[];
  email: string;
  github: string;
  linkedin: string;
}

interface Item {
  id: string;
  label: string;
  hint: string;
  kind: 'route' | 'external' | 'copy';
  href?: string;
}

export default function CommandPalette({ projects, email, github, linkedin }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

  const items = useMemo<Item[]>(() => [
    { id: 'home', label: 'Inicio', hint: '/', kind: 'route', href: '/' },
    { id: 'proj', label: 'Proyectos', hint: '/proyectos', kind: 'route', href: '/proyectos' },
    { id: 'about', label: 'Sobre mí', hint: '/sobre-mi', kind: 'route', href: '/sobre-mi' },
    { id: 'contact', label: 'Contacto', hint: '/contacto', kind: 'route', href: '/contacto' },
    ...projects.map((p) => ({
      id: `p-${p.slug}`,
      label: p.title,
      hint: p.category,
      kind: 'route' as const,
      href: `/proyectos/${p.slug}`
    })),
    { id: 'copy', label: 'Copiar correo', hint: email, kind: 'copy' },
    { id: 'gh', label: 'Abrir GitHub', hint: 'github.com/Flavvgarcia', kind: 'external', href: github },
    { id: 'li', label: 'Abrir LinkedIn', hint: 'LinkedIn', kind: 'external', href: linkedin }
  ], [projects, email, github, linkedin]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q));
  }, [items, query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-cmd-palette', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-cmd-palette', onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const runItem = async (item: Item) => {
    setOpen(false);
    if (item.kind === 'copy') {
      try { await navigator.clipboard.writeText(email); } catch {}
      setToast('Correo copiado al portapapeles');
      window.setTimeout(() => setToast(''), 2000);
    } else if (item.kind === 'external' && item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    } else if (item.kind === 'route' && item.href && linkRef.current) {
      linkRef.current.setAttribute('href', item.href);
      linkRef.current.click();
    }
  };

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => (filtered.length ? (a + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => (filtered.length ? (a - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[active]) {
      e.preventDefault();
      runItem(filtered[active]);
    }
  };

  return (
    <>
      <a ref={linkRef} href="/" className="hidden" aria-hidden="true" tabIndex={-1} />
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Buscador rápido"
            className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#121215] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
              <svg className="w-4 h-4 text-stone-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
              </svg>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setActive(0); }}
                onKeyDown={onInputKey}
                placeholder="Ir a página, proyecto o acción..."
                className="w-full bg-transparent text-sm text-stone-100 placeholder:text-stone-400 outline-none"
              />
              <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-white/15 text-stone-300">ESC</kbd>
            </div>
            <ul className="max-h-72 overflow-y-auto p-2 space-y-1">
              {filtered.map((item, idx) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(idx)}
                    onClick={() => runItem(item)}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                      idx === active ? 'bg-amber-400/15 text-amber-100 border border-amber-300/30' : 'text-stone-200 border border-transparent hover:bg-white/5'
                    }`}
                  >
                    <span className="truncate font-medium">{item.label}</span>
                    <span className="shrink-0 text-[11px] font-mono text-stone-400">{item.hint}</span>
                  </button>
                </li>
              ))}
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center text-xs text-stone-400">Sin resultados para "{query}"</li>
              )}
            </ul>
          </div>
        </div>
      )}
      {toast && (
        <div role="status" aria-live="polite" className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl border border-emerald-500/35 bg-[#121614] text-emerald-200 text-xs font-medium shadow-xl">
          {toast}
        </div>
      )}
    </>
  );
}