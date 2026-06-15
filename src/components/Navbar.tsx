import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, HelpCircle } from 'lucide-react';

interface NavbarProps {
  onEstimateClick: () => void;
}

export default function Navbar({ onEstimateClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLinkClick = (selector: string) => {
    setIsOpen(false);
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed z-[100] w-full top-0 left-0 right-0 transition-all duration-300 ${
          isScrolled
            ? 'bg-stone-900/85 backdrop-blur-xl border-b border-white/5 py-3'
            : 'bg-transparent py-4 sm:py-6'
        }`}
      >
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="uppercase select-none text-xl font-normal text-white tracking-widest font-oswald z-[110]"
          >
            LaVision<span className="text-accent font-sans">.</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-light tracking-[0.12em] text-stone-300 bg-stone-900/40 backdrop-blur-sm px-7 py-2.5 rounded-full border border-white/5 shadow-2xl">
            <button
              onClick={() => handleLinkClick('#expertises')}
              className="hover:text-white transition-colors duration-300 cursor-pointer"
            >
              EXPERTISES
            </button>
            <button
              onClick={() => handleLinkClick('#notion')}
              className="hover:text-white transition-colors duration-300 cursor-pointer"
            >
              NOTION &amp; IA COMMERCE
            </button>
            <button
              onClick={() => handleLinkClick('#simulateur')}
              className="hover:text-white transition-colors duration-300 cursor-pointer"
            >
              SIMULATEUR DE PROJET
            </button>
          </nav>

          {/* Desktop Call to Action */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              onClick={onEstimateClick}
              className="group flex items-center gap-2 bg-gradient-to-r from-accent to-[#C2A383] text-white px-5 py-2.5 rounded-full text-xs font-medium tracking-wider hover:brightness-105 active:scale-95 transition-all duration-300 shadow-xl shadow-accent/10"
            >
              ESTIMER UN PROJET
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile hamburger menu trigger */}
          <button
            onClick={toggleMenu}
            className="md:hidden relative z-[110] w-10 h-10 flex items-center justify-center text-white bg-stone-800/50 hover:bg-stone-800 rounded-full border border-white/5 transition-all"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Backdrop */}
      <div
        onClick={toggleMenu}
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[101] md:hidden transition-all duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Mobile Menu Slideout */}
      <div
        className={`fixed top-0 right-0 w-[80%] max-w-[340px] h-full bg-stone-950 border-l border-white/5 z-[102] flex flex-col pt-24 px-8 pb-10 md:hidden transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex-1 flex flex-col gap-6">
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-accent/80 border-b border-white/5 pb-2">
            LaVision Studio — Navigation
          </span>
          <nav className="flex flex-col gap-4">
            <button
              onClick={() => handleLinkClick('#expertises')}
              className="text-left py-2 border-b border-white/5 text-stone-200 hover:text-white font-oswald text-lg uppercase tracking-wider transition-colors"
            >
              Nos Expertises
            </button>
            <button
              onClick={() => handleLinkClick('#notion')}
              className="text-left py-2 border-b border-white/5 text-stone-200 hover:text-white font-oswald text-lg uppercase tracking-wider transition-colors"
            >
              Notion &amp; IA Commerce
            </button>
            <button
              onClick={() => handleLinkClick('#simulateur')}
              className="text-left py-2 border-b border-white/5 text-stone-200 hover:text-white font-oswald text-lg uppercase tracking-wider transition-colors"
            >
              Simulateur de Devis
            </button>
            <button
              onClick={() => handleLinkClick('#contact')}
              className="text-left py-2 text-stone-200 hover:text-white font-oswald text-lg uppercase tracking-wider transition-colors"
            >
              Nous Contacter
            </button>
          </nav>
        </div>

        <div className="mt-auto flex flex-col gap-4">
          <button
            onClick={() => {
              setIsOpen(false);
              onEstimateClick();
            }}
            className="flex items-center justify-center gap-2 w-full bg-white text-stone-900 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-lg hover:bg-stone-200 transition-colors"
          >
            Estimer un Projet
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <div className="text-[10px] text-center text-stone-500 font-light mt-2">
            © 2026 LaVision Studio. Paris, FR.
          </div>
        </div>
      </div>
    </>
  );
}
