import { useEffect, useRef } from 'react';
import './BlurLens.css';

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

/* Must match the -60px inset of the blur layer in BlurLens.css */
const LAYER_BLEED = 60;

export interface BlurLensProps {
  src: string;
  alt?: string;
  blur?: number;
  /** Lens radius as a fraction of the smaller logo side. */
  lensSize?: number;
  idle?: boolean;
}

/*
 * Blur lens over a real image: the colorful logo stays untouched, and the
 * circle behind the cursor shows a blurred copy of it (with a soft edge).
 * The cursor is tracked across the whole page — outside the logo the lens
 * presses against its nearest edge. Without a cursor the lens slowly drifts
 * (like the idle state in ShapeBlur).
 */
export default function BlurLens({ src, alt = '', blur = 14, lensSize = 0.3, idle = true }: BlurLensProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const layer = layerRef.current;
    if (!root || !layer) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const pointer = { x: 0, y: 0, active: false };
    const pos = { x: 0, y: 0, power: 0, placed: false };
    let raf = 0;
    let last = 0;
    let time = 0;
    let alive = true;

    const frame = (now: number) => {
      raf = 0;
      if (!alive) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      time += dt;

      const width = root.clientWidth;
      const height = root.clientHeight;
      const radius = lensSize * Math.min(width, height);

      const drifting = !pointer.active && idle && !reduce;
      let tx = pos.x;
      let ty = pos.y;
      let tp = 0;
      if (pointer.active) {
        /* The cursor is tracked across the whole page: when it leaves the logo,
           the lens presses against the nearest edge (Y holds onto the letters band). */
        tx = clamp(pointer.x, 0, width);
        ty = clamp(pointer.y, height * 0.32, height * 0.62);
        tp = 1;
      } else if (drifting) {
        tx = width / 2 + width * 0.3 * Math.sin(time * 0.43);
        ty = height / 2 + height * 0.09 * Math.sin(time * 0.31 + 1.2);
        tp = 0.85;
      }

      if (!pos.placed) {
        pos.x = tx;
        pos.y = ty;
        pos.placed = true;
      }
      const follow = 1 - Math.exp(-dt * (pointer.active ? 10 : 3));
      pos.x += (tx - pos.x) * follow;
      pos.y += (ty - pos.y) * follow;
      pos.power += (tp - pos.power) * (1 - Math.exp(-dt * 4));

      layer.style.setProperty('--lens-x', `${(pos.x + LAYER_BLEED).toFixed(1)}px`);
      layer.style.setProperty('--lens-y', `${(pos.y + LAYER_BLEED).toFixed(1)}px`);
      layer.style.setProperty('--lens-r', `${radius.toFixed(1)}px`);
      layer.style.opacity = pos.power.toFixed(3);

      const settled =
        Math.abs(tx - pos.x) < 0.1 &&
        Math.abs(ty - pos.y) < 0.1 &&
        Math.abs(tp - pos.power) < 0.002;
      if (!settled || drifting) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    const wake = () => {
      if (!raf && alive) raf = requestAnimationFrame(frame);
    };

    const onMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
      wake();
    };

    const onLeave = () => {
      pointer.active = false;
      wake();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    wake();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [blur, lensSize, idle]);

  return (
    <div className="blur-lens" ref={rootRef}>
      <img className="blur-lens__img" src={src} alt={alt} draggable={false} />
      <div
        className="blur-lens__blur-layer"
        ref={layerRef}
        style={{ '--lens-blur': `${blur}px` } as React.CSSProperties}
        aria-hidden="true"
      >
        <img className="blur-lens__img" src={src} alt="" draggable={false} />
      </div>
    </div>
  );
}
