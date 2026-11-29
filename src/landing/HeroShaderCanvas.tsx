/*
 * Wizual hero — JEDYNY moduł importujący @paper-design/shaders-react.
 * Landing ładuje go przez dynamiczny import(), więc paczka shaderów trafia
 * do osobnego chunka i nie powiększa bundle'a stron dokumentacji.
 * Port z referencji creu-hero-page.tsx (paleta właściciela bez zmian).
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
   * Przejęcie scrolla siedzi na elemencie tarczy, nie na window — hijack
   * działa dokładnie nad shaderem, a kursor obok scrolluje stronę normalnie.
   * Pod prefers-reduced-motion nic nie podepinamy: speed 0 = jedna martwa klatka.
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
    // Pas na mobile: canvas 1440x810 wycentrowany i przycinany pasem (jak w tarczy),
    // żeby kolory sięgały krawędzi. Czysto dekoracyjny, bez hijacku scrolla.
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
