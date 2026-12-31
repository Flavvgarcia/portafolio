import { useState } from 'react';

interface Props {
  name: string;
  avatarSrc: string;
  photoSrc: string;
  compact?: boolean;
}

interface AvatarStickerProps {
  defaultMode?: 'dibujo' | 'foto';
}

export default function AvatarSticker({ name, avatarSrc, photoSrc, compact = false, defaultMode = 'dibujo' }: Props) {
  const [mode, setMode] = useState<'dibujo' | 'foto'>(defaultMode);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const showingDrawing = mode === 'dibujo' && !avatarFailed;

  return (
    <div className="flex flex-col items-center gap-3 shrink-0">
      <div className="relative group">
        {/* Cinta adhesiva estilo sketchbook */}
        <span
          aria-hidden="true"
          className="tape-strip absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 rotate-[-3deg] z-10 rounded-[2px]"
        />

        {/* Sticker die-cut crema para que el trazo a mano resalte sobre fondo oscuro */}
        <div
          className={`sticker-paper relative overflow-hidden transition-transform duration-300 ease-out rotate-[-2deg] group-hover:rotate-0 ${
            compact ? 'w-44 h-44 sm:w-52 sm:h-52' : 'w-48 h-48 sm:w-56 sm:h-56'
          }`}
        >
          {showingDrawing ? (
            <img
              src={avatarSrc}
              alt={`Ilustración hecha a mano de ${name}`}
              onError={() => setAvatarFailed(true)}
              className="w-full h-full object-contain pt-2 px-1"
            />
          ) : (
            <img
              src={photoSrc}
              alt={`Fotografía de ${name}`}
              className="w-full h-full object-cover object-top grayscale contrast-115"
            />
          )}
        </div>

        {/* Nota manuscrita sutil */}
        <span
          aria-hidden="true"
          className="hidden sm:block font-hand text-xl text-ochre absolute -bottom-3 -right-4 rotate-[-6deg] bg-card border border-paper/15 px-2.5 py-0.5 rounded-lg shadow-lg"
        >
          {showingDrawing ? 'hola, soy yo' : 'versión real'}
        </span>
      </div>

      {/* Selector discreto Dibujo / Foto */}
      {!avatarFailed && (
        <div
          role="group"
          aria-label="Cambiar vista del retrato"
          className="inline-flex items-center p-1 rounded-full bg-card border border-paper/15 mt-2"
        >
          <button
            type="button"
            onClick={() => setMode('dibujo')}
            aria-pressed={mode === 'dibujo'}
            className={`px-3 py-1 rounded-full text-[11px] font-mono transition-colors cursor-pointer ${
              mode === 'dibujo'
                ? 'bg-rosewood text-[#fcf7f2] font-semibold'
                : 'text-[#68383d] hover:text-paper'
            }`}
          >
            Dibujo
          </button>
          <button
            type="button"
            onClick={() => setMode('foto')}
            aria-pressed={mode === 'foto'}
            className={`px-3 py-1 rounded-full text-[11px] font-mono transition-colors cursor-pointer ${
              mode === 'foto'
                ? 'bg-rosewood text-[#fcf7f2] font-semibold'
                : 'text-[#68383d] hover:text-paper'
            }`}
          >
            Foto
          </button>
        </div>
      )}
    </div>
  );
}