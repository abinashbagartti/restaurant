import React, { useState, useImperativeHandle, forwardRef } from 'react';
import { Check, Info, FileText, Send, HelpCircle, TrendingUp, Sparkles } from 'lucide-react';
import { simulatorOptions } from '../data';
import { SimulatorOption } from '../types';

export interface SimulateurDevisRef {
  activateRestaurateurOptions: () => void;
}

export const SimulateurDevis = forwardRef<SimulateurDevisRef, {}>((_, ref) => {
  // Current activated option IDs
  const [activeIds, setActiveIds] = useState<string[]>(['vitrine']);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerCompany, setCustomerCompany] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Expose function to parent for Restaurateur click activation
  useImperativeHandle(ref, () => ({
    activateRestaurateurOptions: () => {
      setActiveIds((prev) => {
        const next = [...prev];
        if (!next.includes('clickcollect')) next.push('clickcollect');
        if (!next.includes('reservation')) next.push('reservation');
        return next;
      });
      // Scroll to simulator
      const el = document.getElementById('simulateur');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
  }));

  const handleToggleOption = (option: SimulatorOption) => {
    // Site vitrine is the baseline and cannot be disabled
    if (option.isBaseline) return;

    setActiveIds((prev) => {
      if (prev.includes(option.id)) {
        return prev.filter((id) => id !== option.id);
      } else {
        return [...prev, option.id];
      }
    });
  };

  // Calculations
  const selectedOptions = simulatorOptions.filter((opt) => activeIds.includes(opt.id));
  const subtotal = selectedOptions.reduce((acc, curr) => acc + curr.setupCost, 0);
  const tva = Math.round(subtotal * 0.2);
  const totalTtc = subtotal + tva;
  const monthlyCost = selectedOptions.reduce((acc, curr) => acc + curr.monthlyCost, 0);

  const hasClickAndCollect = activeIds.includes('clickcollect');

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerEmail || !customerName) return;

    setSubmitting(true);
    // Simulate API quote delivery
    setTimeout(() => {
      setSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setCustomerEmail('');
    setCustomerName('');
    setCustomerCompany('');
  };

  return (
    <section id="simulateur" className="py-20 sm:py-28 bg-[#F5F4F0] text-stone-900 border-t border-stone-200 relative z-20">
      <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top_right,rgba(176,141,106,0.08)_0%,transparent_60%)]" />

      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-md mb-4 sm:mb-6">
            <Sparkles className="w-4.5 h-4.5 text-accent" />
            <span className="text-[10px] font-mono tracking-widest text-stone-700 uppercase">
              ESTIMATION BUDGETAIRE
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-stone-900 font-oswald uppercase leading-none">
            Simulateur <span className="text-accent">De Devis.</span>
          </h2>
          <p className="text-stone-500 font-light text-xs sm:text-sm mt-3 leading-relaxed max-w-xl">
            Sélectionnez les briques technologiques adaptées à vos objectifs commerciaux. Obtenez instantanément une simulation d'investissement claire et transparente.
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Options Sheet (Left Col) */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {simulatorOptions.map((opt) => {
              const isSelected = activeIds.includes(opt.id);
              return (
                <div
                  key={opt.id}
                  onClick={() => handleToggleOption(opt)}
                  className={`group p-4 rounded-xl border text-left transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? 'bg-accent/[0.04] border-accent/40 shadow-lg shadow-accent/5'
                      : 'bg-white border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    {/* Check indicator circle */}
                    <div
                      className={`w-5 h-5 rounded-full border shrink-0 flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-accent border-accent text-white scale-100'
                          : 'border-stone-300 text-transparent group-hover:border-stone-400'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </div>

                    <div className="flex flex-col gap-0.5 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-normal text-stone-900 text-sm sm:text-base">
                          {opt.name}
                        </span>
                        {opt.isBaseline && (
                          <span className="text-[9px] bg-stone-100 text-stone-500 border border-stone-200 font-mono px-2 py-0.5 rounded uppercase font-medium">
                            Obligatoire
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-stone-500 leading-relaxed font-light">
                        {opt.description}
                      </p>
                    </div>
                  </div>

                  {/* Price Block */}
                  <div className="shrink-0 flex sm:flex-col items-baseline sm:items-end justify-between font-mono border-t sm:border-t-0 border-stone-100 pt-2 sm:pt-0">
                    <span className="text-stone-400 text-[10px] uppercase font-sans tracking-wider block sm:hidden">
                      Tarif :
                    </span>
                    <div className="text-right flex flex-col">
                      <span className="text-stone-900 font-semibold text-sm sm:text-base">
                        {opt.setupCost.toLocaleString('fr-FR')} € Setup
                      </span>
                      {opt.monthlyCost > 0 && (
                        <span className="text-accent text-[10px] sm:text-xs">
                          +{opt.monthlyCost} € / mois
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Checkout desk Summary (Right Col) */}
          <div className="lg:col-span-5 bg-stone-900 text-stone-300 border border-white/5 rounded-2xl p-5 sm:p-6 shadow-2xl relative overflow-hidden flex flex-col gap-6 sticky top-24">
            
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-[50px] rounded-full pointer-events-none" />
            
            {/* Headline bar */}
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <FileText className="w-5 h-5 text-accent" />
                <span className="text-[10px] font-mono tracking-widest text-[#C2A383] uppercase">
                  RECAPITULATIF PROVISOIRE
                </span>
              </div>
              <p className="text-xs text-stone-400 font-light">
                Détail de l'infrastructure digitale sélectionnée :
              </p>
            </div>

            {/* List breakdown block */}
            <div className="border-t border-white/5 pt-4 flex flex-col gap-2.5 max-h-[195px] overflow-y-auto pr-1">
              <div className="flex justify-between items-center text-xs pb-2 border-b border-white/5 border-dashed">
                <span className="text-stone-400 font-light">Intégration &amp; Configuration</span>
                <span className="text-accent font-medium uppercase font-mono text-[10px]">
                  Offerte
                </span>
              </div>
              {selectedOptions.map((opt) => (
                <div key={opt.id} className="flex justify-between items-center gap-4 text-xs font-light">
                  <span className="text-stone-300 truncate">{opt.name}</span>
                  <span className="text-white font-mono">{opt.setupCost.toLocaleString('fr-FR')} €</span>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div className="border-t border-white/10 pt-4 flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs text-stone-400">
                <span>Sous-total Setup (HT)</span>
                <span className="font-mono">{subtotal.toLocaleString('fr-FR')} €</span>
              </div>
              <div className="flex justify-between items-center text-xs text-stone-400">
                <span>TVA (20%)</span>
                <span className="font-mono">{tva.toLocaleString('fr-FR')} €</span>
              </div>
                
              {monthlyCost > 0 && (
                <div className="flex justify-between items-center text-xs text-accent bg-accent/5 px-2.5 py-1.5 rounded-lg border border-accent/15 mt-1 font-mono">
                  <span>Abonnement Maintenance</span>
                  <span className="font-semibold">{monthlyCost.toLocaleString('fr-FR')} € / mois</span>
                </div>
              )}
                
              <div className="flex justify-between items-end border-t border-white/5 pt-3 mt-1">
                <div>
                  <span className="text-[10px] text-stone-400 uppercase tracking-widest font-mono block">
                    Total d'Investissement TTC
                  </span>
                  {monthlyCost > 0 && (
                    <span className="text-[9px] text-stone-500 font-mono">
                      (Hors coût récurrent de {monthlyCost * 12} €/an)
                    </span>
                  )}
                </div>
                <span className="text-2xl sm:text-3xl text-white font-oswald tracking-wide font-normal">
                  {totalTtc.toLocaleString('fr-FR')}{' '}
                  <span className="text-base font-sans font-light text-accent">€</span>
                </span>
              </div>
            </div>

            {/* ROI block (conditional) */}
            {hasClickAndCollect && (
              <div id="roiBlock" className="p-3.5 bg-emerald-500/5 border border-emerald-500/15 rounded-xl flex items-start gap-2.5 transition-all duration-300">
                <TrendingUp className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-[10px] sm:text-xs text-stone-300 leading-relaxed font-light">
                  <span className="text-emerald-400 font-semibold block text-xs mb-0.5 uppercase tracking-wider font-mono">
                    Estimation Retour sur Investissement
                  </span>
                  Le module Click &amp; Collect est amorti dès 12 repas/commandes directes par mois en évitant les commissions UberEats de 30% !
                </p>
              </div>
            )}

            {/* Capture Form or Success State */}
            <div className="border-t border-white/5 pt-4 mt-1">
              {!isSubmitted ? (
                <form onSubmit={handleSubmitQuote} className="flex flex-col gap-3">
                  <span className="text-[10px] text-stone-400 uppercase tracking-widest font-mono font-medium flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 text-accent" /> RECEVOIR CE DEVIS PAR EMAIL
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Nom & Prénom"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-accent font-light"
                    />
                    <input
                      type="text"
                      placeholder="Entreprise"
                      value={customerCompany}
                      onChange={(e) => setCustomerCompany(e.target.value)}
                      className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-accent font-light"
                    />
                  </div>
                  <input
                    type="email"
                    placeholder="Adresse mail professionnelle"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-accent font-light"
                  />
                  <button
                    type="submit"
                    id="ctaBtn"
                    disabled={submitting}
                    className="w-full bg-white text-stone-900 border-none font-semibold text-xs h-11 uppercase tracking-widest rounded-full hover:bg-stone-200 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 border-2 border-stone-800 border-t-transparent rounded-full animate-spin" />
                        Génération en cours...
                      </span>
                    ) : (
                      <>
                        Envoyer ma proposition pdf
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-xl text-center flex flex-col items-center gap-2">
                  <Check className="w-8 h-8 text-emerald-400 bg-emerald-500/10 p-1.5 rounded-full" />
                  <h4 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider font-mono">
                    Devis PDF Envoyé !
                  </h4>
                  <p className="text-xs text-stone-300 leading-relaxed font-light">
                    Merci <span className="font-medium text-white">{customerName}</span>. Nous venons d'envoyer l'estimation budgétaire détaillée à l'adresse <span className="text-white underline">{customerEmail}</span>. Un architecte digital étudiera vos besoins sous 24 heures.
                  </p>
                  <button
                    onClick={handleResetForm}
                    className="text-[10px] text-stone-400 font-mono uppercase tracking-widest hover:text-white transition-colors mt-2 underline"
                  >
                    Faire une autre estimation
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
});

SimulateurDevis.displayName = 'SimulateurDevis';
