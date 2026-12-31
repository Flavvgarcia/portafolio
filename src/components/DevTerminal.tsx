import { useEffect, useRef, useState } from 'react';

interface Entry {
  id: number;
  cmd: string;
  lines: string[];
}

const COMMANDS: Record<string, string[]> = {
  help: [
    'Comandos disponibles:',
    '  whoami     -> perfil rápido',
    '  stack      -> herramientas por capa',
    '  ia         -> flujo con agentes e IA aplicada',
    '  proyectos  -> resumen de sistemas publicados',
    '  cafe       -> estado actual',
    '  contacto   -> correo y perfiles',
    '  clear      -> limpiar consola'
  ],
  whoami: [
    'Flavio García Herrera',
    'ISC en el ITM (Morelia, Michoacán)',
    'Enfoque: arquitectura modular, IA y código legible.'
  ],
  stack: [
    'Front / Móvil : Astro · React · Next.js · Flutter',
    'Back / Datos  : Django · NestJS · PostgreSQL · Docker',
    'IA & CI/CD    : Scikit-learn · CNN · NLP · GitHub Actions'
  ],
  ia: [
    'Uso agentes de código como multiplicador controlado:',
    '1) documento contratos y reglas de arquitectura',
    '2) delego módulos repetitivos sin perder patrones',
    '3) valido con build local, Docker y CI'
  ],
  proyectos: [
    '01 HydroClean OS       [97.33% precisión Random Forest]',
    '02 Paquetería TWAM     [microservicios + API Gateway :8080]',
    '03 IA & Visión         [CNN 5 especies + agente autónomo]',
    '04 Sistemas Embebidos  [8086 + ATmega328P + Proteus]'
  ],
  cafe: [
    'Estado: editor abierto, música tranquila y una taza lista.',
    'Regla personal: mejor un módulo claro hoy que un parche mañana.'
  ],
  contacto: [
    'Correo   : flavv.garciaherrera@gmail.com',
    'GitHub   : github.com/Flavvgarcia',
    'Ubicación: Morelia, Michoacán (CST)'
  ]
};

const QUICK_CHIPS = ['whoami', 'stack', 'proyectos', 'ia', 'cafe'];

export default function DevTerminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<Entry[]>([
    {
      id: 0,
      cmd: 'whoami',
      lines: COMMANDS.whoami
    }
  ]);
  const outputRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(1);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  const run = (raw: string) => {
    const clean = raw.trim().toLowerCase().replace(/^flavio\s+--?/, '');
    if (!clean) return;
    if (clean === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }
    const response =
      COMMANDS[clean] || [
        `Comando no encontrado: "${raw.trim()}"`,
        'Escribe "help" o pulsa uno de los botones.'
      ];
    setHistory((prev) => [
      ...prev.slice(-5),
      { id: idRef.current++, cmd: clean, lines: response }
    ]);
    setInput('');
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    run(input);
  };

  return (
    <section data-dev-terminal="true" className="dark-console bento-card flex flex-col justify-between overflow-hidden">
      {/* Barra superior estilo ventana editorial */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-paper/10 bg-[#150a0d]">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-rosewood ring-1 ring-ochre/30"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-ochre/85"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-paper/25"></span>
        </div>
        <span className="text-[11px] font-mono text-[#c7aba4]">flavio@morelia:~</span>
        <span className="font-hand text-base text-[#70020f] leading-none">pruébala</span>
      </div>

      {/* Salida */}
      <div
        ref={outputRef}
        aria-live="polite"
        className="p-4 font-mono text-xs space-y-3 h-44 overflow-y-auto bg-[#12080b]"
      >
        {history.length === 0 && (
          <p className="text-[#9b7c76]">Consola limpia. Escribe "help" para empezar.</p>
        )}
        {history.map((item) => (
          <div key={item.id} className="space-y-1">
            <p className="text-[#70020f]">
              <span className="text-crimson">$</span> {item.cmd}
            </p>
            <div className="pl-3 space-y-0.5 text-[#ecdad4]">
              {item.lines.map((line, i) => (
                <p key={i} className="leading-relaxed whitespace-pre-wrap">{line}</p>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Chips rápidos + input */}
      <div className="p-3 border-t border-paper/10 bg-[#180c0f] space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          {QUICK_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => run(chip)}
              className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-paper/5 hover:bg-ochre/15 border border-paper/12 hover:border-ochre/40 text-[#ecdad4] transition-colors cursor-pointer"
            >
              {chip}
            </button>
          ))}
          <button
            type="button"
            onClick={() => run('clear')}
            className="px-2 py-0.5 rounded-md text-[11px] font-mono text-[#9b7c76] hover:text-paper transition-colors cursor-pointer"
          >
            clear
          </button>
        </div>

        <form onSubmit={onSubmit} className="flex items-center gap-2 rounded-lg bg-[#0d0608] border border-paper/12 px-2.5 py-1.5 focus-within:border-ochre/55">
          <span className="font-mono text-xs text-crimson select-none">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Comando para la terminal interactiva"
            placeholder="escribe help y pulsa Enter..."
            className="w-full bg-transparent font-mono text-xs text-paper placeholder:text-[#9b7c76] outline-none"
          />
        </form>
      </div>
    </section>
  );
}