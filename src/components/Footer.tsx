import React from 'react';
import { ArrowRight, Mail, MapPin, Sparkles } from 'lucide-react';

interface FooterProps {
  onEstimateClick: () => void;
}

export default function Footer({ onEstimateClick }: FooterProps) {
  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollTo = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-stone-950 text-stone-300 border-t border-white/5">
      {/* Background ambience overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(176,141,106,0.06),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.02),transparent_25%)]" />
      </div>

      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-12 pt-16 sm:pt-24 pb-8 relative z-10">
        
        {/* Banner callout */}
        <div className="border border-white/10 bg-white/[0.02] backdrop-blur-md px-6 sm:px-12 py-10 sm:py-16 rounded-3xl mb-16 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-accent/5 blur-[50px] rounded-full pointer-events-none" />
          
          <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 items-start lg:items-end">
            
            <div className="lg:col-span-4 max-w-sm">
              <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-stone-400 mb-4">
                <Sparkles className="w-3.5 h-3.5 text-accent animate-pulse" />
                CONCEVEZ LE MEILLEUR
              </div>
              <p className="text-xs sm:text-sm text-stone-400 leading-relaxed font-light">
                Votre site internet ne doit pas être une simple dépense statique récréative. Il doit s'imposer comme le moteur principal de votre acquisition commerciale.
              </p>
            </div>

            <div className="lg:col-span-8 w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div>
                <h2 className="font-oswald text-white tracking-wide uppercase text-3xl sm:text-4xl md:text-5xl leading-[1.1] max-w-xl">
                  <span className="block text-stone-400 font-light">CONSTRUISONS VOTRE</span>
                  <span className="block">INFRASTRUCTURE <span className="text-accent underline decoration-stone-800 underline-offset-8">DIGITALE</span></span>
                  <span className="block text-stone-400 font-light">DÈS AUJOURD'HUI.</span>
                </h2>
                <p className="mt-4 text-xs sm:text-sm text-stone-400 font-light max-w-md">
                  Des solutions de pointe rattachées à des automatisations robustes, conçues pour les leaders ambitieux de renom.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0 mt-2 sm:mt-0">
                <a
                  href="mailto:hello@lavision.studio"
                  className="group inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full bg-white text-stone-900 hover:bg-stone-200 transition-all duration-300 text-xs font-semibold tracking-wider uppercase"
                >
                  Démarrer mon projet
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
                <button
                  onClick={onEstimateClick}
                  className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full bg-stone-900 text-stone-200 hover:bg-stone-800 border border-stone-800 hover:text-white transition-all text-xs font-semibold tracking-wider uppercase"
                >
                  Faire un devis en ligne
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Informative directories block */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-white/5 pt-12 pb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <a
              href="#"
              onClick={handleScrollToTop}
              className="inline-flex items-center gap-3 select-none"
            >
              {/* Premium abstract background logo placeholder */}
              <div className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(176,141,106,0.35)_0%,transparent_70%)] animate-pulse" />
                <span className="text-white font-oswald text-sm font-medium tracking-widest relative z-10">LV</span>
              </div>
              <div className="flex flex-col leading-none text-left">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-stone-400">LA VISION</span>
                <span className="text-sm font-oswald uppercase tracking-wider text-white">STUDIO</span>
              </div>
            </a>
            
            <p className="max-w-xs text-xs sm:text-sm text-stone-400 leading-relaxed font-light">
              Studio d'ingénierie digitale premium basé à Paris. Nous concevons et déployons les infrastructures technologiques de demain.
            </p>
          </div>

          {/* Links 1: Expertises */}
          <div className="md:col-span-2.5">
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-stone-500 mb-4 select-none">
              EXPERTISES
            </p>
            <nav className="flex flex-col gap-2.5">
              <button
                onClick={() => handleScrollTo('#expertises')}
                className="text-xs sm:text-sm text-stone-400 hover:text-accent font-light text-left transition-colors duration-200"
              >
                Restauration Pro (0%)
              </button>
              <button
                onClick={() => handleScrollTo('#expertises')}
                className="text-xs sm:text-sm text-stone-400 hover:text-accent font-light text-left transition-colors duration-200"
              >
                TPE, PME &amp; Scaleups
              </button>
              <button
                onClick={() => handleScrollTo('#expertises')}
                className="text-xs sm:text-sm text-stone-400 hover:text-accent font-light text-left transition-colors duration-200"
              >
                BTP &amp; Artisanat de luxe
              </button>
              <button
                onClick={() => handleScrollTo('#expertises')}
                className="text-xs sm:text-sm text-stone-400 hover:text-accent font-light text-left transition-colors duration-200"
              >
                Startups &amp; SaaS Tech
              </button>
            </nav>
          </div>

          {/* Links 2: Studio */}
          <div className="md:col-span-2.5">
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-stone-500 mb-4 select-none">
              CONTACT &amp; DEVIS
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:hello@lavision.studio"
                className="text-xs sm:text-sm text-stone-300 hover:text-white flex items-center gap-1.5 font-light"
              >
                <Mail className="w-3.5 h-3.5 text-accent shrink-0" />
                hello@lavision.studio
              </a>
              <span className="text-xs sm:text-sm text-stone-400 flex items-center gap-1.5 font-light">
                <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                Paris, France — Europe
              </span>
              <button
                onClick={onEstimateClick}
                className="text-xs sm:text-sm text-stone-300 hover:text-accent text-left font-light underline underline-offset-4 decoration-accent/40"
              >
                Simulateur de devis pdf
              </button>
            </div>
          </div>

          {/* Links 3: Legals */}
          <div className="md:col-span-2">
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-stone-500 mb-4 select-none">
              POLITIQUES
            </p>
            <nav className="flex flex-col gap-2.5 text-xs sm:text-sm text-stone-400 font-light">
              <a href="#" className="hover:text-white transition-colors duration-200">
                Mentions Légales
              </a>
              <a href="#" className="hover:text-white transition-colors duration-200">
                Confidentialité
              </a>
              <a href="#" className="hover:text-white transition-colors duration-200">
                Conditions de Vente
              </a>
            </nav>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
          <p className="text-[10px] font-mono uppercase tracking-[0.15em] text-stone-600 font-light">
            © 2026 LaVision Studio. Conçu pour inspirer, développé pour convertir.
          </p>
          <div className="flex gap-4 text-[10px] font-mono text-stone-500">
            <span>PROUDLY MADE IN PARIS</span>
            <span>•</span>
            <button onClick={handleScrollToTop} className="hover:text-accent uppercase tracking-wider transition-colors">
              RETOUR EN HAUT ↑
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
