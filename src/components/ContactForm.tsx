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
      <h2 className="text-lg font-bold text-[#2b0a10]">Envíame un mensaje</h2>
      <p className="text-xs sm:text-sm text-[#5a2b31]">
        El botón abre tu app de correo con el mensaje listo, o puedes copiar el texto y enviarlo desde donde prefieras.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5 text-xs text-[#2b0a10]">
          <span>Nombre</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-rosewood/20 focus:border-ochre/50 text-sm text-[#2b0a10] placeholder:text-[#5a2b31] outline-none"
          />
        </label>
        <label className="block space-y-1.5 text-xs text-[#2b0a10]">
          <span>Tu correo</span>
          <input
            type="email"
            required
            value={sender}
            onChange={(e) => setSender(e.target.value)}
            placeholder="tu@correo.com"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-rosewood/20 focus:border-ochre/50 text-sm text-[#2b0a10] placeholder:text-[#5a2b31] outline-none"
          />
        </label>
      </div>

      <label className="block space-y-1.5 text-xs text-[#2b0a10]">
        <span>Mensaje</span>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Cuéntame sobre tu proyecto, colaboración u oportunidad..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-rosewood/20 focus:border-ochre/50 text-sm text-[#2b0a10] placeholder:text-[#5a2b31] outline-none resize-y"
        />
      </label>

      <div className="flex flex-wrap gap-3 pt-1">
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-ochre hover:bg-[#fbd0ce] text-stone-950 transition-colors cursor-pointer"
        >
          Abrir en correo →
        </button>
        <button
          type="button"
          onClick={copyMsg}
          aria-live="polite"
          className="px-4 py-2.5 rounded-xl text-xs font-medium bg-[#f4e8dc] hover:bg-[#eadace] border border-rosewood/20 text-[#2b0a10] transition-colors cursor-pointer"
        >
          {copied ? '¡Mensaje copiado!' : 'Copiar mensaje'}
        </button>
      </div>
    </form>
  );
}