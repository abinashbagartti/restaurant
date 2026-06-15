import { useState, useEffect } from 'react';
import { Share2, RefreshCw, Terminal, Users, Database, Wallet, Bot, FileCheck, MailCheck, ClipboardList } from 'lucide-react';
import { syncDatabases, pipelineEvents } from '../data';

export default function NotionISystems() {
  const [taskCount, setTaskCount] = useState(1242);
  const [activeSyncId, setActiveSyncId] = useState<string | null>('db1');
  const [logs, setLogs] = useState(pipelineEvents);

  // Slowly increment processed tasks to mimic true background execution
  useEffect(() => {
    const interval = setInterval(() => {
      setTaskCount((prev) => prev + Math.floor(Math.random() * 2) + 1);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // Alternate the "highly active" syncing item in our visual database
  useEffect(() => {
    const interval = setInterval(() => {
      const idx = Math.floor(Math.random() * syncDatabases.length);
      setActiveSyncId(syncDatabases[idx].id);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const getSourceIcon = (iconName: string, active: boolean) => {
    switch (iconName) {
      case 'Users':
        return <Users className={`w-4 h-4 ${active ? 'text-accent animate-pulse' : 'text-stone-500'}`} />;
      case 'FolderKanban':
        return <ClipboardList className={`w-4 h-4 ${active ? 'text-accent animate-pulse' : 'text-stone-500'}`} />;
      case 'Wallet':
        return <Wallet className={`w-4 h-4 ${active ? 'text-accent animate-pulse' : 'text-stone-500'}`} />;
      default:
        return <Database className="w-4 h-4 text-stone-500" />;
    }
  };

  const getEventIcon = (status: string) => {
    switch (status) {
      case 'positive':
        return (
          <div className="w-6 h-6 rounded-full bg-emerald-500/15 flex items-center justify-center border border-emerald-500/25">
            <FileCheck className="w-3 h-3 text-emerald-400" />
          </div>
        );
      case 'sent':
        return (
          <div className="w-6 h-6 rounded-full bg-accent/15 flex items-center justify-center border border-accent/25">
            <MailCheck className="w-3 h-3 text-accent" />
          </div>
        );
      default:
        return (
          <div className="w-6 h-6 rounded-full bg-stone-500/15 flex items-center justify-center border border-stone-500/25">
            <Bot className="w-3 h-3 text-stone-400" />
          </div>
        );
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 z-10 mb-8 relative w-full">
      
      {/* Notion Sync Panel */}
      <div className="bg-stone-900/60 border border-stone-800/80 rounded-2xl p-5 sm:p-6 flex flex-col gap-5 sm:gap-6 relative overflow-hidden group hover:border-stone-700/85 transition-all duration-300 shadow-2xl">
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-stone-500/5 blur-[100px] rounded-full pointer-events-none group-hover:bg-stone-500/10 transition-colors" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-stone-400" />
            <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">
              NOTION DATASPACE
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-normal font-oswald tracking-wide text-white/95 uppercase">
            Workspaces Notion Connectés.
          </h3>
          <p className="text-xs text-stone-400 font-light mt-1 max-w-md">
            Synchronisation de vos bases de données en temps réel via des webhooks sécurisés. Fini la double saisie d'informations.
          </p>
        </div>

        {/* Sync Component Box */}
        <div className="flex-1 bg-stone-950/80 border border-white/5 rounded-2xl overflow-hidden flex flex-col relative shadow-[0_4px_30px_rgba(0,0,0,0.5)] ring-1 ring-white/10">
          <div className="flex flex-col sm:flex-row h-full min-h-[280px]">
            {/* Sidebar list */}
            <div className="w-full sm:w-[45%] border-b sm:border-b-0 sm:border-r border-white/5 flex flex-col bg-white/[0.01]">
              <div className="p-3.5 border-b border-white/5 flex justify-between items-center bg-stone-900/40">
                <span className="text-[10px] text-stone-400 uppercase tracking-widest font-mono">
                  Bases Actives
                </span>
                <span className="text-[8px] bg-accent/20 text-accent border border-accent/25 px-1.5 py-0.5 rounded font-mono uppercase tracking-wider">
                  SYNCED
                </span>
              </div>
              
              <div className="flex-1 p-3 flex flex-col gap-2">
                {syncDatabases.map((db) => {
                  const isActive = activeSyncId === db.id;
                  return (
                    <div
                      key={db.id}
                      onClick={() => setActiveSyncId(db.id)}
                      className={`p-2.5 rounded-xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                        isActive
                          ? 'border-accent/30 bg-accent/5 shadow-inner'
                          : 'border-white/5 hover:border-white/10 bg-white/[0.02]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative shrink-0">
                          {isActive && (
                            <div className="absolute inset-0 bg-emerald-500/20 rounded-full animate-ping" />
                          )}
                          <div
                            className={`w-2 h-2 rounded-full relative z-10 transition-all ${
                              isActive
                                ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]'
                                : 'bg-stone-600'
                            }`}
                          />
                        </div>
                        <div className="flex flex-col gap-0.5 min-w-0">
                          <span className="text-xs text-stone-200 font-light truncate">
                            {db.name.replace('%20', '_')}
                          </span>
                          <span className="text-[9px] text-stone-500 font-mono">
                            {db.source}
                          </span>
                        </div>
                      </div>
                      
                      <div className="shrink-0 pl-1">
                        {getSourceIcon(db.icon, isActive)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Panel details */}
            <div className="w-full sm:w-[55%] flex flex-col justify-between p-4 bg-stone-900/10">
              <div className="flex p-3 border border-white/5 rounded-xl gap-4 bg-stone-950/40 shadow-inner">
                <div className="flex-1 flex flex-col gap-0.5">
                  <span className="text-[10px] text-stone-500 uppercase tracking-widest font-mono">
                    Actions / Mois
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl text-accent font-oswald tracking-wide font-normal">
                      {taskCount.toLocaleString('fr-FR')}
                    </span>
                    <span className="text-[9px] text-emerald-400 font-mono uppercase">
                      +LIVE
                    </span>
                  </div>
                </div>
                <div className="w-px bg-white/5" />
                <div className="flex-1 flex flex-col justify-center">
                  <span className="text-[9px] text-stone-400 font-light max-w-[80px] leading-tight flex items-center gap-1">
                    <RefreshCw className="w-2.5 h-2.5 text-accent animate-spin" />
                    Bande passante 100% stable
                  </span>
                </div>
              </div>

              {/* Central vector abstract diagram mimicking database flux */}
              <div className="flex-1 flex flex-col items-center justify-center py-4 text-center">
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <div className="absolute inset-0 border border-dotted border-white/10 rounded-full animate-[spin_12s_linear_infinite]" />
                  <Database className="w-7 h-7 text-stone-600 group-hover:text-accent group-hover:scale-105 duration-500 transition-all" />
                  <Share2 className="w-3.5 h-3.5 text-accent absolute top-0 right-0 animate-bounce" />
                </div>
                <span className="text-[10px] text-stone-500 font-light mt-2">
                  Flux crypté de bout en bout (SSL HTTPS)
                </span>
              </div>

              <button
                onClick={() => {
                  const element = document.querySelector('#simulateur');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full bg-white text-stone-900 text-xs py-2.5 rounded-full font-semibold hover:bg-stone-200 active:scale-95 transition-all uppercase tracking-wider"
              >
                Intégrer mes outils
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* AI Agent Panel */}
      <div className="bg-stone-900/60 border border-stone-800/80 rounded-2xl p-5 sm:p-6 flex flex-col gap-5 sm:gap-6 relative overflow-hidden group hover:border-stone-700/85 transition-all duration-300 shadow-2xl">
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-accent/5 blur-[100px] rounded-full pointer-events-none group-hover:bg-accent/10 transition-colors" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-accent relative">
              <span className="absolute inset-0 bg-accent rounded-full animate-ping" />
            </div>
            <span className="text-[10px] font-mono tracking-widest text-accent uppercase">
              COGNITIVE AGENT
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-normal font-oswald tracking-wide text-white/95 uppercase">
            Agents de Prospection IA.
          </h3>
          <p className="text-xs text-stone-400 font-light mt-1 max-w-md">
            Scraping stratégique de leads, qualification personnalisée par IA (LLM) et séquences d'emails interactives ultra-pertinentes.
          </p>
        </div>

        {/* AI Action Component Box */}
        <div className="flex-1 bg-stone-950/80 border border-white/5 rounded-2xl overflow-hidden flex flex-col relative shadow-[0_4px_30px_rgba(0,0,0,0.5)] ring-1 ring-white/10">
          <div className="flex flex-col sm:flex-row h-full min-h-[280px]">
            
            {/* Visualizer Radar */}
            <div className="w-full sm:w-[45%] border-b sm:border-b-0 sm:border-r border-white/5 flex flex-col items-center justify-center relative p-6 bg-[radial-gradient(circle_at_center,rgba(176,141,106,0.02)_0%,transparent_70%)]">
              <span className="absolute top-3 left-3 text-[9px] text-stone-500 font-mono tracking-widest border border-white/5 bg-white/[0.02] px-2 py-0.5 rounded-md uppercase">
                STATUS: RUNNING
              </span>
              
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
                {/* Background circles */}
                <div className="absolute inset-0 border border-white/5 rounded-full" />
                <div className="absolute inset-[25%] border border-white/10 rounded-full bg-accent/5 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-accent animate-pulse" />
                </div>
                
                {/* Pulse lights */}
                <div className="absolute top-[10%] right-[15%] w-2 h-2 bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                <div className="absolute bottom-[15%] left-[20%] w-1.5 h-1.5 bg-stone-500 rounded-full" />
                
                {/* Conic scanning overlay */}
                <div
                  className="absolute inset-0 rounded-full border-r border-accent/40 animate-[spin_5s_linear_infinite]"
                  style={{
                    background: 'conic-gradient(from 0deg, transparent 60%, rgba(176, 141, 106, 0.15) 100%)',
                    mixBlendMode: 'screen',
                  }}
                />
              </div>
              <span className="text-[10px] text-stone-500 font-mono mt-4 uppercase tracking-[0.1em] flex items-center gap-1">
                <Terminal className="w-3 h-3 text-accent" /> Scraping local v2.4
              </span>
            </div>

            {/* Logs timeline */}
            <div className="w-full sm:w-[55%] flex flex-col bg-stone-900/10 p-3 justify-between">
              <div className="flex-1 flex flex-col gap-2 overflow-y-auto max-h-[170px] pr-1">
                {logs.map((evt) => (
                  <div
                    key={evt.id}
                    className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all duration-300 flex items-start gap-3 shadow-inner"
                  >
                    <div className="shrink-0 mt-0.5">{getEventIcon(evt.status)}</div>
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs text-stone-300 font-medium truncate">
                          {evt.title}
                        </span>
                        <span className="text-[9px] text-stone-500 font-mono whitespace-nowrap">
                          {evt.timeAgo}
                        </span>
                      </div>
                      <span className="text-[10px] text-stone-400 leading-relaxed font-light line-clamp-2">
                        {evt.description}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/5 pt-2.5 mt-2 text-center">
                <span className="text-[9px] text-stone-500 font-light">
                  *Taux d'ouverture moyen observé : 74.2% (Cold Campaigning)
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}
