import { useState } from 'react';

interface Props {
  email: string;
}

export default function ContactForm({ email }: Props) {
  const [name, setName] = useState('');
  const [sender, setSender] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const buildText = () =>
    `Hola Flavio,\n\nSoy ${name || 'alguien interesado'}${sender ? ` (${sender})` : ''}.\n\n${message || 'Me gustaría platicar contigo sobre un proyecto.'}\n`;

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contacto portafolio — ${name || 'Nuevo mensaje'}`);
    const body = encodeURIComponent(buildText());
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const copyMsg = async () => {
    try { await navigator.clipboard.writeText(buildText()); } catch {}
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <form onSubmit={onSubmit} className="bento-card p-6 sm:p-7 space-y-4">
      <h2 className="text-lg font-bold text-stone-50">Envíame un mensaje</h2>
      <p className="text-xs sm:text-sm text-stone-300">
        El botón abre tu app de correo con el mensaje listo, o puedes copiar el texto y enviarlo desde donde prefieras.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5 text-xs text-stone-200">
          <span>Nombre</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre"
            className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 focus:border-amber-300/50 text-sm text-stone-100 placeholder:text-stone-400 outline-none"
          />
        </label>
        <label className="block space-y-1.5 text-xs text-stone-200">
          <span>Tu correo</span>
          <input
            type="email"
            required
            value={sender}
            onChange={(e) => setSender(e.target.value)}
            placeholder="tu@correo.com"
            className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 focus:border-amber-300/50 text-sm text-stone-100 placeholder:text-stone-400 outline-none"
          />
        </label>
      </div>

      <label className="block space-y-1.5 text-xs text-stone-200">
        <span>Mensaje</span>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Cuéntame sobre tu proyecto, colaboración u oportunidad..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 focus:border-amber-300/50 text-sm text-stone-100 placeholder:text-stone-400 outline-none resize-y"
        />
      </label>

      <div className="flex flex-wrap gap-3 pt-1">
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-amber-300 hover:bg-amber-200 text-stone-950 transition-colors cursor-pointer"
        >
          Abrir en correo →
        </button>
        <button
          type="button"
          onClick={copyMsg}
          aria-live="polite"
          className="px-4 py-2.5 rounded-xl text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/15 text-stone-100 transition-colors cursor-pointer"
        >
          {copied ? '¡Mensaje copiado!' : 'Copiar mensaje'}
        </button>
      </div>
    </form>
  );
}