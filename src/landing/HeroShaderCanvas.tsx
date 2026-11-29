/*
 * Hero visual — the ONLY module importing @paper-design/shaders-react.
 * The landing loads it through a dynamic import(), so the shader package lands
 * in a separate chunk and never grows the docs pages' bundle.
 * Ported from the creu-hero-page.tsx reference (owner palette unchanged).
 */
import { useEffect, useRef, useState } from 'react';
import { ColorPanels } from '@paper-design/shaders-react';

const shaderBase = {
  colors: ['#ed40b3', '#6ef7cc', '#adfa1e', '#b054de'],
  colorBack: '#ffffff00',
  density: 5.03,
  angle1: 0.68,
  angle2: 0.28,
  length: 1.13,
  edges: true,
  blur: 0.25,
  fadeIn: 0.85,
  fadeOut: 0.3,
  gradient: 0.56,
  scale: 0.96,
  rotation: 180,
};

const BASE_SPEED = 4;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

interface HeroShaderCanvasProps {
  variant: 'disc' | 'strip';
}

export default function HeroShaderCanvas({ variant }: HeroShaderCanvasProps) {
  const reduced = usePrefersReducedMotion();
  const discRef = useRef<HTMLDivElement>(null);
  const speedRef = useRef(BASE_SPEED);
  const [speed, setSpeed] = useState(BASE_SPEED);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  /*
   * The scroll hijack sits on the disc element, not on window — it applies exactly
   * over the shader while a cursor next to it scrolls the page normally.
   * Under prefers-reduced-motion nothing is attached: speed 0 = one frozen frame.
   */
  useEffect(() => {
    if (reduced || variant !== 'disc') return;
    const el = discRef.current;
    if (!el) return;

    let rafId: number | null = null;
    let timeoutId: number | null = null;

    const returnToBase = () => {
      const current = speedRef.current;
      if (Math.abs(current - BASE_SPEED) < 0.01) {
        speedRef.current = BASE_SPEED;
        setSpeed(BASE_SPEED);
        rafId = null;
        return;
      }
      const next = current + (BASE_SPEED - current) * 0.04;
      speedRef.current = next;
      setSpeed(next);
      rafId = requestAnimationFrame(returnToBase);
    };

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (timeoutId !== null) clearTimeout(timeoutId);

      const delta = event.deltaY * 0.15;
      speedRef.current = delta > 0
        ? Math.min(50, Math.abs(speedRef.current) + delta)
        : Math.max(-50, -(Math.abs(speedRef.current) + Math.abs(delta)));
      setSpeed(speedRef.current);

      timeoutId = window.setTimeout(() => {
        rafId = requestAnimationFrame(returnToBase);
      }, 400);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (timeoutId !== null) clearTimeout(timeoutId);
      el.removeEventListener('wheel', onWheel);
    };
  }, [reduced, variant]);

  if (variant === 'strip') {
    // Mobile strip: a 1440x810 canvas centered and cropped to the band (like in the
    // disc), so the colors reach the edges. Purely decorative, no scroll hijack.
    return (
      <div className="landing-shader-canvas">
        <ColorPanels {...shaderBase} speed={reduced ? 0 : BASE_SPEED} width={1440} height={810} />
      </div>
    );
  }

  return (
    <div ref={discRef} className="landing-shader-canvas">
      <ColorPanels {...shaderBase} speed={reduced ? 0 : speed} width={1440} height={810} />
    </div>
  );
}
