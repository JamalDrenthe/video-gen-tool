import React, { useEffect, useRef, useState } from 'react';
import VideoGenerator from './components/VideoGenerator';

const App: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRoot = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const dismissOutside = (event: Event) => {
      if (event.target instanceof Node && !menuRoot.current?.contains(event.target)) setMenuOpen(false);
    };
    const dismissEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      setMenuOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('focusin', dismissOutside);
    document.addEventListener('keydown', dismissEscape);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('focusin', dismissOutside);
      document.removeEventListener('keydown', dismissEscape);
    };
  }, [menuOpen]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-indigo-500/30">
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <i className="fa-solid fa-video text-white text-lg"></i>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
              JD Video Studio
            </h1>
          </div>
          </div>
          <div className="relative" ref={menuRoot}>
            <button type="button" ref={trigger} aria-expanded={menuOpen} aria-controls="video-site-navigation"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="grid h-11 w-11 place-items-center rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400"
              onClick={() => setMenuOpen(!menuOpen)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <nav id="video-site-navigation" aria-label="Site navigation" hidden={!menuOpen}
              className="absolute right-0 top-full mt-2 w-60 max-w-[calc(100vw-2rem)] space-y-1 rounded-xl border border-slate-700 bg-slate-900 p-3 shadow-xl">
              <a href="#studio" className="block rounded-lg px-3 py-2 hover:bg-slate-800" onClick={() => setMenuOpen(false)}>Studio</a>
              <a href="#about" className="block rounded-lg px-3 py-2 hover:bg-slate-800" onClick={() => setMenuOpen(false)}>About</a>
              <p className="border-t border-slate-800 px-3 pt-2 text-xs text-slate-400">Scene-based video creation and editing.</p>
            </nav>
          </div>
        </div>
      </header>

      <main id="studio" tabIndex={-1} className="scroll-mt-24 max-w-6xl mx-auto px-4 py-8">
        <VideoGenerator />
      </main>

      <footer id="about" tabIndex={-1} className="scroll-mt-24 max-w-6xl mx-auto px-4 py-6 border-t border-slate-800 text-center text-slate-500 text-sm mt-auto">
        Generative video models can occasionally produce unexpected results.
      </footer>
    </div>
  );
};

export default App;
