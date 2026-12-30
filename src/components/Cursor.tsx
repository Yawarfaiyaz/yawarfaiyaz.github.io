import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], [data-cursor="EXPLORE"], [data-cursor="CARD"]';

/**
 * Sleek custom cursor: crisp center dot + smoothly lagging outer ring with
 * subtle accent glow on interactive hover. Automatically disabled on touch devices
 * and free of mix-blend-mode distortion over images.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(hover: none)').matches;
    if (!finePointer) return;

    document.documentElement.classList.add('has-cursor');

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;
    let initialized = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      x = e.clientX;
      y = e.clientY;
      if (!initialized) {
        rx = x;
        ry = y;
        initialized = true;
      }
      if (dot.current) {
        dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      setVisible(true);
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      setHovered(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      setVisible(false);
      setHovered(false);
      setPressed(false);
    };

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.documentElement.classList.remove('has-cursor');
    };
  }, []);

  const ringSize = pressed ? 'h-7 w-7' : hovered ? 'h-12 w-12' : 'h-8 w-8';

  return (
    <>
      <div
        ref={ring}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[90] hidden [@media(pointer:fine)]:block transition-opacity duration-200 ${visible ? 'opacity-100' : 'opacity-0'}`}
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,background-color,border-color,box-shadow] duration-200 ease-out ${ringSize}`}
          style={{
            borderColor: hovered
              ? 'var(--color-gold)'
              : 'color-mix(in srgb, var(--color-gold) 65%, transparent)',
            backgroundColor: hovered
              ? 'color-mix(in srgb, var(--color-gold) 14%, transparent)'
              : 'transparent',
            boxShadow: hovered
              ? '0 0 20px color-mix(in srgb, var(--color-gold) 28%, transparent)'
              : 'none',
          }}
        />
      </div>
      <div
        ref={dot}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[90] hidden [@media(pointer:fine)]:block transition-opacity duration-150 ${visible ? 'opacity-100' : 'opacity-0'}`}
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full bg-gold transition-transform duration-150 ${
            pressed ? 'h-2 w-2 scale-75' : hovered ? 'h-1.5 w-1.5 scale-75' : 'h-1.5 w-1.5 scale-100'
          }`}
        />
      </div>
    </>
  );
}
