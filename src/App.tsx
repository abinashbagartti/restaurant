import { useRef } from 'react';
import { 
  ArrowRight, 
  Cpu, 
  Database, 
  Layers, 
  Sparkles, 
  Monitor, 
  LineChart, 
  Lock, 
  Clock, 
  ArrowUpRight,
  TrendingUp,
  Workflow
} from 'lucide-react';
import WebGLBackground from './components/WebGLBackground';
import Navbar from './components/Navbar';
import Carousel from './components/Carousel';
import NotionISystems from './components/NotionISystems';
import { SimulateurDevis, SimulateurDevisRef } from './components/SimulateurDevis';
import Footer from './components/Footer';

export default function App() {
  const simulatorRef = useRef<SimulateurDevisRef | null>(null);

  const handleScrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Called when clicking "Estimer mon Pack Resto" in the restaurateur carousel card
  const handlePreselectRestaurateur = () => {
    if (simulatorRef.current) {
      simulatorRef.current.activateRestaurateurOptions();
    }
  };

  return (
    <div className="bg-stone-900 text-stone-100 font-sans antialiased overflow-x-hidden selection:bg-accent/30 select-none">
      
      {/* Animated GL Canvas backdrop behind the main layout */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <WebGLBackground />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/60 to-stone-900/20 mix-blend-multiply" />
      </div>

      {/* Navigation header */}
      <Navbar onEstimateClick={() => handleScrollToSection('#simulateur')} />

      {/* 1. HERO MAIN SECTION */}
      <main className="min-h-screen flex flex-col justify-between relative w-full pt-20">
        
        {/* Giant architectural display titles */}
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-12 w-full mt-10 md:mt-16 flex-1 flex flex-col justify-center relative z-10 pointer-events-none select-none">
          <div className="text-left font-oswald uppercase tracking-tighter sm:leading-[0.85] leading-none pt-4 sm:pt-10">
            <span className="block text-[13vw] sm:text-[11vw] md:text-[9.5vw] text-white/95">
              INFRASTRUCTURE
            </span>
            <span className="block text-[13vw] sm:text-[11vw] md:text-[9.5vw] text-accent/90 ml-[4vw] sm:ml-[8vw] md:ml-[16vw]">
              DIGITALE
            </span>
          </div>

          {/* Interactive Absolute Floating Modules — Hidden on small devices, active on desktop */}
          <div className="hidden xl:block">
            {/* Float Card 1: AI Engine */}
            <div className="absolute left-6 top-[55%] flex flex-col pointer-events-auto w-64 p-px rounded-2xl bg-gradient-to-br from-stone-400/40 via-stone-600/10 to-transparent shadow-2xl backdrop-blur-md float-anim">
              <div className="w-full h-full bg-[#1c1917]/90 rounded-[0.95rem] p-5 flex flex-col relative overflow-hidden group">
                <button 
                  onClick={() => handleScrollToSection('#notion')}
                  className="absolute top-4 right-4 text-stone-400 hover:text-white transition-colors cursor-pointer"
                  aria-label="En savoir plus"
                >
                  <ArrowUpRight className="w-4.5 h-4.5" />
                </button>
                
                <div className="w-12 h-12 mb-4 bg-accent/10 rounded-xl flex items-center justify-center border border-accent/25">
                  <Cpu className="w-6 h-6 text-accent animate-pulse" />
                </div>
                
                <span className="text-[10px] font-mono tracking-widest text-accent uppercase font-semibold mb-1">
                  AGENTS INTELLIGENTS
                </span>
                <p className="text-xs text-stone-300 font-light leading-relaxed">
                  Automatisation intégrale de vos canaux de vente & prospection via agents IA et workflows automatisés.
                </p>
              </div>
            </div>

            {/* Float Card 2: Notion System */}
            <div 
              className="absolute right-6 top-[35%] w-80 p-px rounded-2xl bg-gradient-to-br from-white/20 via-white/5 to-transparent shadow-2xl backdrop-blur-xl pointer-events-auto float-anim"
              style={{ animationDelay: '2.5s' }}
            >
              <div className="w-full h-full bg-[#1c1917]/80 rounded-[0.95rem] p-5 relative overflow-hidden flex flex-col group">
                <div className="absolute inset-0 bg-gradient-to-br from-stone-950/70 to-stone-900/90 -z-10" />
                
                <div className="flex justify-between items-center mb-3">
                  <span className="inline-block px-2.5 py-1 bg-accent/10 text-accent text-[9px] font-mono font-semibold uppercase tracking-wider rounded-full border border-accent/25">
                    NOTION WORKFLOWS
                  </span>
                  <Database className="w-4 h-4 text-stone-400" />
                </div>
                
                <h3 className="text-base font-medium font-oswald tracking-wide text-white uppercase mb-1">
                  Pilotez vos Revenus
                </h3>
                <p className="text-xs text-stone-400 font-light leading-relaxed">
                  Bases de données actives synchronisées en temps réel avec vos indicateurs de facturation et de devis.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Hero bottom baseline text with split grids */}
        <div className="relative z-20 w-full px-4 sm:px-6 md:px-12 pb-10 sm:pb-14 pt-12 md:pt-4 border-t border-white/5 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent">
          <div className="max-w-[85rem] mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
            
            {/* Agency description label */}
            <div className="flex items-start gap-4 max-w-sm">
              <Layers className="w-6 h-6 text-stone-400 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-stone-400">
                  LA VISION STUDIO — PARIS
                </span>
                <p className="text-xs text-stone-400 leading-relaxed font-light">
                  Architectes d'écosystèmes technologiques de pointe. Nous construisons des tunnels de vente mûrs et des systèmes Notion connectés.
                </p>
              </div>
            </div>

            {/* Premium punchline callout */}
            <div className="max-w-lg md:text-right flex flex-col gap-3 md:items-end">
              <span className="text-xs text-accent font-semibold tracking-widest font-mono uppercase">
                // LE SITE WEB COMME OUTIL DE CROISSANCE
              </span>
              <p className="text-xl sm:text-2xl md:text-3xl font-light tracking-tight leading-tight text-white/95 max-w-md">
                Nous ne concevons pas de simples sites vitrines. Nous créons des <span className="text-accent underline underline-offset-4 decoration-accent/30">machines performantes à convertir !</span>
              </p>
            </div>

          </div>
        </div>
      </main>

      {/* 2. INFINITE TICKER MARQUEE */}
      <div className="py-3.5 sm:py-4.5 border-y border-white/15 bg-stone-950/90 backdrop-blur-md relative z-20 overflow-hidden select-none">
        <div className="marquee-track flex gap-12 sm:gap-16 items-center">
          <div className="flex items-center gap-12 sm:gap-16 text-[10px] sm:text-xs font-mono tracking-[0.25em] uppercase text-stone-400 whitespace-nowrap">
            <span>Notion Automatisé</span><span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 shadow-[0_0_8px_#B08D6A]" />
            <span>Sites Web Premium High-Speed</span><span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 shadow-[0_0_8px_#B08D6A]" />
            <span>Click &amp; Collect (0% Com)</span><span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 shadow-[0_0_8px_#B08D6A]" />
            <span>Prospection commerciale IA Autonome</span><span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 shadow-[0_0_8px_#B08D6A]" />
            <span>CRM &amp; Pilotage Connectés</span><span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 shadow-[0_0_8px_#B08D6A]" />
            <span>SEO Proximité Ultra-Ciblé</span><span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 shadow-[0_0_8px_#B08D6A]" />
          </div>
          <div className="flex items-center gap-12 sm:gap-16 text-[10px] sm:text-xs font-mono tracking-[0.25em] uppercase text-stone-400 whitespace-nowrap">
            <span>Notion Automatisé</span><span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 shadow-[0_0_8px_#B08D6A]" />
            <span>Sites Web Premium High-Speed</span><span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 shadow-[0_0_8px_#B08D6A]" />
            <span>Click &amp; Collect (0% Com)</span><span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 shadow-[0_0_8px_#B08D6A]" />
            <span>Prospection commerciale IA Autonome</span><span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 shadow-[0_0_8px_#B08D6A]" />
            <span>CRM &amp; Pilotage Connectés</span><span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 shadow-[0_0_8px_#B08D6A]" />
            <span>SEO Proximité Ultra-Ciblé</span><span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 shadow-[0_0_8px_#B08D6A]" />
          </div>
        </div>
      </div>

      {/* 3. EXPERTISES SECTION */}
      <section id="expertises" className="relative bg-[#F5F4F0] text-stone-900 overflow-hidden flex flex-col items-center py-20 sm:py-28 px-4 sm:px-6 md:px-12 z-20">
        <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top,rgba(176,141,106,0.12)_0%,transparent_60%)]" />

        <div className="z-10 w-full max-w-[85rem] relative">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 sm:mb-16">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-md mb-4">
                <Workflow className="w-4.5 h-4.5 text-accent" />
                <span className="text-[10px] font-mono tracking-widest text-stone-700 uppercase font-medium">
                  SOLUTIONS DIRECTES
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-stone-900 font-oswald uppercase leading-none">
                Nos Domaines <span className="text-accent">D'action.</span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-500 font-light max-w-sm leading-relaxed">
              Des infrastructures intelligentes calibrées méticuleusement pour répondre aux frictions industrielles spécifiques de votre métier, avec un seul but : libérer votre croissance.
            </p>
          </div>

          {/* Draggable slider component */}
          <Carousel onRestaurateurPreselect={handlePreselectRestaurateur} />

        </div>
      </section>

      {/* 4. NOTION SYSTEMS & BUSINESS INTELLES */}
      <section id="notion" className="bg-stone-950 py-20 sm:py-28 border-y border-white/5 relative z-20 overflow-hidden">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-12 relative z-10 w-full">
          
          <div className="flex flex-col lg:grid lg:grid-cols-12 gap-6 lg:gap-16 items-start lg:items-end mb-12 sm:mb-16">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 mb-4 bg-white/[0.02] border border-white/[0.05] px-3.5 py-1.5 rounded-full backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-accent animate-pulse" />
                <span className="text-[10px] font-mono text-stone-400 tracking-widest uppercase font-medium">
                  AUTOMATION ET COGNITION
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white font-oswald uppercase leading-none">
                Propulsez Vos Processus <span className="text-accent">Avec Notion &amp; l'IA.</span>
              </h2>
            </div>
            
            <p className="lg:col-span-5 text-xs sm:text-sm text-stone-400 font-light leading-relaxed">
              Ne perdez plus vos heures à faire du copier-coller ou à pourchasser vos prospects de manière manuelle. Nous codons des agents IA capables de générer des listes de prospects, d'envoyer des mails personnalisés et de synchroniser vos ventes directement sur Notion.
            </p>
          </div>

          {/* Sync databases and cognitive pipelines component */}
          <NotionISystems />

        </div>
      </section>

      {/* 5. INTERACTIVE ESTIMATE CALCULATOR */}
      <SimulateurDevis ref={simulatorRef} />

      {/* 6. CREDENTIAL DIRECTORIES & CONTACT FOOTER */}
      <Footer onEstimateClick={() => handleScrollToSection('#simulateur')} />

    </div>
  );
}

