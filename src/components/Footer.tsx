import { useConfig } from '../context/ConfigContext';

export default function Footer() {
  const { config } = useConfig();
  return (
    <footer className="border-t border-line no-print">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 font-mono text-xs text-ash md:flex-row md:px-10">
        <p>© {new Date().getFullYear()} {config.name}. Built with React, TypeScript &amp; Tailwind CSS.</p>
        <div className="flex gap-6">
          <a href={config.links.github} target="_blank" rel="noreferrer" data-cursor="EXPLORE" className="hover:text-gold">GitHub</a>
          <a href="#contact" data-cursor="EXPLORE" className="hover:text-gold">Contact</a>
        </div>
      </div>
    </footer>
  );
}
