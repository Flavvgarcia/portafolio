import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import createGlobe from 'cobe';

interface GlobeProps {
  variant?: 'feature' | 'compact';
  showClock?: boolean;
  className?: string;
}

const MORELIA = {
  lat: 19.706,
  lng: -101.195,
  label: 'Morelia, Mich.',
  coords: '19.7060° N · 101.1950° W',
};

function locationToAngles(lat: number, lng: number): [number, number] {
  return [
    Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2),
    (lat * Math.PI) / 180,
  ];
}

function normalizeDelta(target: number, current: number): number {
  let diff = (target - current) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

const [TARGET_PHI, TARGET_THETA] = locationToAngles(MORELIA.lat, MORELIA.lng);

export default function Globe({
  variant = 'feature',
  showClock = false,
  className = '',
}: GlobeProps) {
  const isCompact = variant === 'compact';
  const maxPx = isCompact ? 216 : 268;

  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const phiRef = useRef(TARGET_PHI);
  const thetaRef = useRef(TARGET_THETA);
  const sizeRef = useRef(0);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  const focusRef = useRef(false);
  const autoRotateRef = useRef(false);
  const centeredRef = useRef(true);

  const [autoRotate, setAutoRotate] = useState(false);
  const [isCentered, setIsCentered] = useState(true);
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    if (!showClock) return;
    const fmt = new Intl.DateTimeFormat('es-MX', {
      timeZone: 'America/Mexico_City',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const tick = () => setLocalTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [showClock]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let globe: ReturnType<typeof createGlobe> | null = null;
    let rafId = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mountGlobe = (pixelSize: number) => {
      if (pixelSize < 40) return;
      sizeRef.current = pixelSize;
      if (globe) return;

      canvas.width = Math.round(pixelSize * dpr);
      canvas.height = Math.round(pixelSize * dpr);

      // Esfera guinda profunda (dark: 1) para recortarse nítida sobre tarjeta crema
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: Math.round(pixelSize * dpr),
        height: Math.round(pixelSize * dpr),
        phi: phiRef.current,
        theta: thetaRef.current,
        dark: 1,
        diffuse: 1.35,
        mapSamples: 18000,
        mapBrightness: 5.8,
        baseColor: [0.56, 0.21, 0.25],
        markerColor: [0.99, 0.90, 0.85],
        glowColor: [0.94, 0.72, 0.71],
        opacity: 1,
        markers: [
          {
            location: [MORELIA.lat, MORELIA.lng],
            size: isCompact ? 0.085 : 0.075,
          },
        ],
        onRender: (state) => {
          if (focusRef.current) {
            if (prefersReduced) {
              phiRef.current = TARGET_PHI;
              thetaRef.current = TARGET_THETA;
              focusRef.current = false;
              if (!centeredRef.current) {
                centeredRef.current = true;
                setIsCentered(true);
              }
            } else {
              const dPhi = normalizeDelta(TARGET_PHI, phiRef.current);
              const dTheta = TARGET_THETA - thetaRef.current;
              phiRef.current += dPhi * 0.11;
              thetaRef.current += dTheta * 0.11;
              if (Math.abs(dPhi) < 0.003 && Math.abs(dTheta) < 0.003) {
                phiRef.current = TARGET_PHI;
                thetaRef.current = TARGET_THETA;
                focusRef.current = false;
                if (!centeredRef.current) {
                  centeredRef.current = true;
                  setIsCentered(true);
                }
              }
            }
          } else if (
            !pointerRef.current &&
            autoRotateRef.current &&
            !prefersReduced
          ) {
            phiRef.current += 0.0032;
            const dist =
              Math.abs(normalizeDelta(TARGET_PHI, phiRef.current)) +
              Math.abs(TARGET_THETA - thetaRef.current);
            const near = dist < 0.18;
            if (near !== centeredRef.current) {
              centeredRef.current = near;
              setIsCentered(near);
            }
          }

          const currentSize = sizeRef.current || pixelSize;
          state.phi = phiRef.current;
          state.theta = thetaRef.current;
          state.width = Math.round(currentSize * dpr);
          state.height = Math.round(currentSize * dpr);
        },
      });
    };

    const measure = () => {
      const rect = canvas.getBoundingClientRect();
      const measured = Math.floor(Math.min(rect.width, rect.height));
      if (measured >= 40) {
        sizeRef.current = measured;
        if (!globe) mountGlobe(measured);
      }
    };

    measure();
    rafId = window.requestAnimationFrame(measure);

    const ro = new ResizeObserver(() => measure());
    ro.observe(wrapper);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      if (globe) {
        globe.destroy();
        globe = null;
      }
    };
  }, [isCompact, maxPx]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    pointerRef.current = { x: e.clientX, y: e.clientY };
    focusRef.current = false;
    autoRotateRef.current = false;
    if (autoRotate) setAutoRotate(false);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!pointerRef.current) return;
    const dx = e.clientX - pointerRef.current.x;
    const dy = e.clientY - pointerRef.current.y;
    pointerRef.current = { x: e.clientX, y: e.clientY };

    phiRef.current += dx * 0.0085;
    thetaRef.current = Math.max(
      -1.05,
      Math.min(1.05, thetaRef.current + dy * 0.0065)
    );

    const dist =
      Math.abs(normalizeDelta(TARGET_PHI, phiRef.current)) +
      Math.abs(TARGET_THETA - thetaRef.current);
    const near = dist < 0.16;
    if (near !== centeredRef.current) {
      centeredRef.current = near;
      setIsCentered(near);
    }
  };

  const endPointer = () => {
    pointerRef.current = null;
  };

  const centerOnMorelia = () => {
    setAutoRotate(false);
    autoRotateRef.current = false;
    focusRef.current = true;
  };

  const toggleRotate = () => {
    focusRef.current = false;
    setAutoRotate((prev) => !prev);
  };

  return (
    <div className={`w-full flex flex-col items-center select-none ${className}`}>
      {showClock && (
        <div className="w-full flex items-center justify-between gap-2 mb-2 px-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#8c523c]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#70020f] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#70020f]" />
            </span>
            Atlas · MX
          </span>
          <span className="font-mono text-[11px] tabular-nums text-[#5a2b31]">
            {localTime ? `${localTime} CST` : 'UTC-6'}
          </span>
        </div>
      )}

      {/* Marco circular ajustado al contorno del globo */}
      <div
        ref={wrapperRef}
        className="relative w-full flex items-center justify-center"
        style={{ maxWidth: `${maxPx}px`, aspectRatio: '1 / 1' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-[#70020f]/25"
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-0.5 left-1/2 -translate-x-1/2 font-display text-[10px] font-semibold text-[#70020f]/75 bg-[#fcf7f2] px-1 rounded leading-none"
        >
          N
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-0.5 left-1/2 -translate-x-1/2 font-display text-[10px] font-semibold text-[#70020f]/75 bg-[#fcf7f2] px-1 rounded leading-none"
        >
          S
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-0.5 top-1/2 -translate-y-1/2 font-display text-[10px] font-semibold text-[#70020f]/75 bg-[#fcf7f2] px-0.5 rounded leading-none"
        >
          O
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-0.5 top-1/2 -translate-y-1/2 font-display text-[10px] font-semibold text-[#70020f]/75 bg-[#fcf7f2] px-0.5 rounded leading-none"
        >
          E
        </span>

        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endPointer}
          onPointerCancel={endPointer}
          onDoubleClick={centerOnMorelia}
          aria-label="Globo terráqueo interactivo centrado en Morelia, Michoacán. Arrastra para girar o haz doble clic para centrar."
          className="relative z-10 w-[88%] h-[88%] cursor-grab active:cursor-grabbing touch-none rounded-full drop-shadow-[0_12px_22px_rgba(112,2,15,0.22)]"
        />
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={centerOnMorelia}
          title="Centrar en Morelia, Michoacán"
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
            isCentered
              ? 'bg-[#70020f] border-[#70020f] text-[#fcf7f2] shadow-[2px_2px_0_rgba(112,2,15,0.25)]'
              : 'bg-[#f4e8dc] border-[#70020f]/25 text-[#2b0a10] hover:border-[#70020f] hover:text-[#70020f]'
          }`}
        >
          <span
            aria-hidden="true"
            className={`inline-block h-1.5 w-1.5 rounded-full ${
              isCentered ? 'bg-[#f7b5b3]' : 'bg-[#70020f]'
            }`}
          />
          {isCentered ? MORELIA.label : 'Volver a Morelia ↺'}
        </button>

        <button
          type="button"
          onClick={toggleRotate}
          aria-pressed={autoRotate}
          className="inline-flex items-center gap-1 rounded-full border border-[#70020f]/20 bg-[#f4e8dc] px-2.5 py-1 font-mono text-[11px] text-[#5a2b31] hover:border-[#70020f]/55 hover:text-[#70020f] transition-colors cursor-pointer"
        >
          {autoRotate ? 'Pausar' : 'Girar'}
        </button>
      </div>

      <p className="mt-1.5 font-mono text-[10px] text-[#825558] text-center">
        {isCompact ? MORELIA.coords : `${MORELIA.coords} · Arrastra para explorar`}
      </p>
    </div>
  );
}