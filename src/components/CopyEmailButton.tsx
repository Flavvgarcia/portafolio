import { useState } from 'react';

interface Props {
  email: string;
  compact?: boolean;
}

export default function CopyEmailButton({ email, compact = false }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={
        compact
          ? 'shrink-0 px-2.5 py-1 rounded-md text-[11px] font-medium border border-white/15 bg-white/5 hover:bg-white/10 text-stone-200 transition-colors cursor-pointer'
          : 'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border border-white/15 bg-white/5 hover:bg-white/10 text-stone-100 transition-colors cursor-pointer'
      }
      aria-label="Copiar correo electrónico"
    >
      {copied ? '¡Copiado!' : compact ? 'Copiar' : 'Copiar correo'}
    </button>
  );
}