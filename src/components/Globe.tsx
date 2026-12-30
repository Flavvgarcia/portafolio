import { useEffect, useRef } from 'react';

const DOTS: [number, number][] = [
  [58, -110], [54, -120], [54, -104], [50, -118], [50, -106], [50, -94],
  [48, -122], [46, -112], [46, -98], [46, -86], [44, -76],
  [42, -122], [42, -110], [42, -96], [42, -84], [40, -76],
  [38, -120], [38, -108], [38, -96], [38, -86], [36, -116],
  [34, -112], [34, -102], [34, -90], [34, -82], [32, -108],
  [30, -104], [30, -94], [28, -106], [28, -98], [26, -102],
  [24, -106], [24, -100], [22, -104], [21, -98], [20, -101],
  [19, -99], [18, -96], [17, -92], [15, -88], [13, -86], [10, -84], [8, -80],
  [6, -74], [4, -72], [0, -76], [-6, -74], [-12, -70], [-18, -68], [-24, -64],
  [52, -2], [48, 4], [42, -4], [40, 14], [50, 14], [58, 12], [32, 30], [18, 16]
];

export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let lon0 = -101;
    let lat0 = 24;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let t = 0;

    const project = (lat: number, lon: number, r: number, cx: number, cy: number) => {
      const phi = (lat * Math.PI) / 180;
      const dLon = ((lon - lon0) * Math.PI) / 180;
      const phi0 = (lat0 * Math.PI) / 180;
      return {
        x: cx + r * Math.cos(phi) * Math.sin(dLon),
        y: cy - r * (Math.cos(phi0) * Math.sin(phi) - Math.sin(phi0) * Math.cos(phi) * Math.cos(dLon)),
        z: Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(dLon)
      };
    };

    const renderFrame = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(rect.width, 1);
      const h = Math.max(rect.height, 1);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.56;
      const cy = h * 1.12;
      const r = Math.min(w * 0.72, h * 1.38);

      const halo = ctx.createRadialGradient(cx, cy, r * 0.85, cx, cy, r * 1.24);
      halo.addColorStop(0, 'rgba(217, 155, 78, 0.25)');
      halo.addColorStop(0.45, 'rgba(180, 120, 55, 0.08)');
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.24, 0, Math.PI * 2);
      ctx.fill();

      const sphere = ctx.createRadialGradient(cx - r * 0.2, cy - r * 0.75, r * 0.1, cx, cy, r);
      sphere.addColorStop(0, '#2a2016');
      sphere.addColorStop(0.65, '#12100e');
      sphere.addColorStop(1, '#09090b');
      ctx.fillStyle = sphere;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(245, 195, 130, 0.22)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 220, 180, 0.06)';
      for (let lat = -40; lat <= 60; lat += 20) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const p = project(lat, lon, r, cx, cy);
          if (p.z > 0) {
            if (!started) { ctx.moveTo(p.x, p.y); started = true; }
            else ctx.lineTo(p.x, p.y);
          } else started = false;
        }
        ctx.stroke();
      }
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -60; lat <= 80; lat += 6) {
          const p = project(lat, lon, r, cx, cy);
          if (p.z > 0) {
            if (!started) { ctx.moveTo(p.x, p.y); started = true; }
            else ctx.lineTo(p.x, p.y);
          } else started = false;
        }
        ctx.stroke();
      }

      for (const [lat, lon] of DOTS) {
        const p = project(lat, lon, r, cx, cy);
        if (p.z > 0.05) {
          ctx.fillStyle = `rgba(225, 190, 145, ${0.22 + p.z * 0.45})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const m = project(19.7, -101.2, r, cx, cy);
      if (m.z > 0) {
        const pulse = reduceMotion ? 7 : 5 + Math.abs(Math.sin(t * 2)) * 7;
        ctx.strokeStyle = 'rgba(245, 178, 90, 0.48)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(m.x, m.y, pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#fbbf24';
        ctx.shadowBlur = reduceMotion ? 0 : 12;
        ctx.shadowColor = '#f59e0b';
        ctx.beginPath();
        ctx.arc(m.x, m.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    };

    const tick = () => {
      t += 0.015;
      if (!dragging) {
        lon0 += (-101 + Math.sin(t * 0.4) * 8 - lon0) * 0.015;
        lat0 += (24 - lat0) * 0.02;
      }
      renderFrame();
      raf = requestAnimationFrame(tick);
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      lon0 -= dx * 0.45;
      lat0 = Math.max(-45, Math.min(60, lat0 + dy * 0.35));
      if (reduceMotion) renderFrame();
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      try { canvas.releasePointerCapture(e.pointerId); } catch {}
    };
    const onResize = () => {
      if (reduceMotion) renderFrame();
    };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    window.addEventListener('resize', onResize);

    if (reduceMotion) {
      renderFrame();
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Globo interactivo centrado en Morelia, Michoacán"
      className="w-full h-full block cursor-grab active:cursor-grabbing touch-none"
    />
  );
}