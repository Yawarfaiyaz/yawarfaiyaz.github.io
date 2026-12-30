import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Download } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { useConfig } from '../context/ConfigContext';
import { printResume } from '../lib/resume';
import LiquidImage from './LiquidImage';

const CORE_STACK = ['Docker', 'Kubernetes', 'AWS', 'Python / Flask'];

export default function Hero({ ready }: { ready: boolean }) {
  const { config } = useConfig();
  const section = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLDivElement>(null);

  // Multi-layer scroll parallax
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] });
  const frameY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);

  // Staggered kinetic reveal once the preloader has finished
  useEffect(() => {
    if (!ready || !nameRef.current || !subRef.current) return;
    const chars = nameRef.current.querySelectorAll('.char');
    const tl = gsap.timeline();
    tl.fromTo(chars, { yPercent: 115, rotate: 6 }, { yPercent: 0, rotate: 0, duration: 1.1, ease: 'expo.out', stagger: 0.035 })
      .fromTo(subRef.current.children, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12 }, '-=0.7');
    return () => {
      tl.kill();
    };
  }, [ready]);

  return (
    <section id="home" ref={section} className="relative min-h-screen overflow-hidden">
      <div className="relative z-10 mx-auto grid min-h-screen w-full max-w-6xl items-center gap-12 px-6 pb-24 pt-28 md:grid-cols-[1.1fr_0.9fr] md:px-10 md:pt-32">
        <motion.div style={{ y: textY }} className="order-2 md:order-1">
          <p className="eyebrow mb-5">DevOps &amp; Cloud · Class of 2027</p>
          <h1 ref={nameRef} className="display text-[clamp(2.75rem,9.5vw,8.25rem)]" aria-label={config.name}>
            {config.name.split(' ').map((word, wi) => (
              <span key={wi} className="mr-[0.25em] inline-block overflow-hidden align-top">
                {word.split('').map((ch, ci) => (
                  <span key={ci} className="char inline-block origin-bottom-left">
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <div ref={subRef} className="mt-6 max-w-xl">
            <p className="font-display text-2xl italic text-gold-soft md:text-3xl">{config.tagline}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Core stack">
              {CORE_STACK.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line bg-glass px-3 py-1 font-mono text-xs text-champagne/90"
                >
                  {tech}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-gold"
                data-cursor="EXPLORE"
              >
                View Projects →
              </a>
              <button
                type="button"
                onClick={() => printResume(config.name)}
                className="btn-ghost"
                data-cursor="EXPLORE"
              >
                <Download className="size-4" aria-hidden="true" />
                Download Resume
              </button>
            </div>
          </div>
        </motion.div>

        {/* Clean portrait frame without overlay text or hover distortion */}
        <motion.div style={{ y: frameY }} className="order-1 flex justify-center md:order-2">
          <div className="relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-[2rem] border border-line bg-obsidian-2/40 p-2.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)] sm:max-w-sm">
            <div className="h-full w-full overflow-hidden rounded-[1.5rem]">
              <LiquidImage src={config.photo.src} alt={config.photo.alt} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
