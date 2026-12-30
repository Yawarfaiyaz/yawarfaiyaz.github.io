import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './lib/gsap';
import { ConfigProvider } from './context/ConfigContext';
import { ToastProvider } from './context/ToastContext';
import { UiProvider } from './context/UiContext';
import Preloader from './components/Preloader';
import Cursor from './components/Cursor';
import Nav from './components/Nav';
import Hero from './components/Hero';

const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Learning = lazy(() => import('./components/Learning'));
const Resume = lazy(() => import('./components/Resume'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const ChatWidget = lazy(() => import('./components/ChatWidget'));
const DevCustomizer = lazy(() => import('./components/DevCustomizer'));

function Site() {
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);

  // Inertial smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.25, smoothWheel: true, anchors: true });
    lenis.on('scroll', () => ScrollTrigger.update());
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (ready) ScrollTrigger.refresh();
  }, [ready]);

  return (
    <>
      <div className="ambient-bg fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
        <div className="ambient-dots absolute inset-0" />
      </div>
      <div className="grain" aria-hidden="true" />
      <Cursor />
      {!ready && <Preloader onDone={handleReady} />}
      <Nav />
      <main>
        <Hero ready={ready} />
        <Suspense fallback={null}>
          <About />
          <Skills />
          <Projects />
          <Learning />
          <Resume />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
        <ChatWidget />
        {import.meta.env.DEV && <DevCustomizer />}
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <ConfigProvider>
      <UiProvider>
      <ToastProvider>
        <Site />
      </ToastProvider>
      </UiProvider>
    </ConfigProvider>
  );
}
