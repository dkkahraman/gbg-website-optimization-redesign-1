import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ArrowDownRight, ArrowRight as ArrowRightIcon, RefreshCw, Radio } from 'lucide-react';

export default function RechnungszinsWidget() {
  const [data, setData] = useState({
    rechnungszins_10y: 1.82,
    rechnungszins_10y_prev: 1.78,
    rechnungszins_7y: 1.74,
    rechnungszins_7y_prev: 1.46,
    bbg_dotierung_jahr: 7728,
    stichtag: "Mai 2026",
    updated_at: new Date().toISOString(),
    source: "Lade..."
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Echtzeit API-Anbindung an die Bundesbank via Backend-Proxy
    const fetchRates = async () => {
      try {
        const res = await fetch('/api/bav-rates');
        if (res.ok) {
          const json = await res.json();
          setData(json);
        }
      } catch (err) {
        console.error("Fehler beim Abruf der Bundesbank API", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchRates();
  }, []);

  const getTrend = (current: number, prev: number) => {
    if (current > prev) {
      return (
        <span className="flex items-center text-green-600 text-sm font-medium whitespace-nowrap shrink-0">
          <ArrowUpRight className="w-4 h-4 mr-1" />
          +{(current - prev).toFixed(2).replace('.', ',')}%
        </span>
      );
    } else if (current < prev) {
      return (
        <span className="flex items-center text-red-600 text-sm font-medium whitespace-nowrap shrink-0">
          <ArrowDownRight className="w-4 h-4 mr-1" />
          {(current - prev).toFixed(2).replace('.', ',')}%
        </span>
      );
    }
    return (
      <span className="flex items-center text-gray-500 text-sm font-medium whitespace-nowrap shrink-0">
        <ArrowRightIcon className="w-4 h-4 mr-1" />
        ±0,00%
      </span>
    );
  };

  return (
    <section id="rechnungszins-widget" className="relative z-30 max-w-7xl mx-auto px-6 -mt-24 lg:-mt-32 mb-16">
      <div className="bg-white rounded-2xl shadow-xl border border-gbg-gray-light p-8 lg:p-10 relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gbg-violet-pale/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        {/* API Status Live-Ticker Banner */}
        <div className="flex items-center justify-between bg-white rounded-full px-4 py-2 mb-8 shadow-sm border border-gbg-gray-light max-w-fit mx-auto xl:mx-0 relative z-10">
          <div className="flex items-center gap-2">
            {isLoading ? (
              <RefreshCw className="w-4 h-4 text-gbg-magenta animate-spin" />
            ) : (
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
            )}
            <span className="text-xs font-bold uppercase tracking-wider text-gbg-navy">
              Live-Ticker
            </span>
          </div>
          <div className="w-px h-4 bg-gbg-gray-light mx-4" />
          <div className="text-xs text-gbg-gray flex items-center gap-2">
            <Radio className="w-3.5 h-3.5" />
            Quelle: {data.source}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
          
          {/* Headline Block */}
          <div className="xl:col-span-3 space-y-3">
            <div className="text-[11px] uppercase font-bold text-gbg-magenta tracking-wider">LIVE-DATEN</div>
            <h2 className="font-display font-bold text-3xl text-gbg-navy leading-tight">Aktuelle Rechengrößen</h2>
            <p className="text-gbg-gray text-sm leading-relaxed">
              Monatlich aktualisiert von GBG — die Zahlen die Ihre bAV-Entscheidungen bestimmen.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 bg-gbg-magenta text-white font-bold px-3 py-1.5 rounded-full text-[11px] uppercase tracking-wide shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-white opacity-80 animate-pulse" />
                Stand: {data.stichtag}
              </span>
            </div>
          </div>

          {/* 3 Data Cards */}
          <div className="xl:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10">
            
            {/* Card 1 */}
            <div className="bg-slate-50/80 backdrop-blur-sm rounded-xl p-5 border border-slate-200 group relative hover:bg-slate-100/80 transition-colors flex flex-col justify-between">
               <div>
                 <div className="text-xs font-semibold text-gbg-navy mb-1 uppercase tracking-wide">10-Jahres-Zins (HGB)</div>
                 <div className="flex flex-col items-start gap-1 mb-3">
                   <div className="font-display font-bold text-3xl xl:text-4xl text-gbg-navy whitespace-nowrap leading-none">{data.rechnungszins_10y.toFixed(2).replace('.', ',')} %</div>
                   <div className="mt-1">{getTrend(data.rechnungszins_10y, data.rechnungszins_10y_prev)}</div>
                 </div>
                 <div className="text-xs text-gbg-gray leading-snug mb-4">Für Pensionsrückstellungen</div>
               </div>
               
               <div className="bg-gbg-navy text-white p-2.5 rounded-lg flex justify-between items-center text-[10px] md:text-xs font-medium mt-auto shadow-sm">
                 <span className="text-white/80">GBG-Prognose 12/26:</span>
                 <span className="font-bold whitespace-nowrap shrink-0 text-gbg-magenta-light">~ 1,95 %</span>
               </div>
               
               {/* Tooltip */}
               <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 -translate-y-full w-48 bg-gbg-navy text-white text-xs p-3 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all pointer-events-none z-10 shadow-xl">
                 Dieser Zinssatz bestimmt die Höhe Ihrer Pensionsrückstellungen nach HGB §253. Je niedriger, desto höher die Rückstellung.
                 <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-gbg-navy rotate-45" />
               </div>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-50/80 backdrop-blur-sm rounded-xl p-5 border border-slate-200 group relative hover:bg-slate-100/80 transition-colors flex flex-col justify-between">
               <div>
                 <div className="text-xs font-semibold text-gbg-navy mb-1 uppercase tracking-wide">7-Jahres-Zins (HGB)</div>
                 <div className="flex flex-col items-start gap-1 mb-3">
                   <div className="font-display font-bold text-3xl xl:text-4xl text-gbg-navy whitespace-nowrap leading-none">{data.rechnungszins_7y.toFixed(2).replace('.', ',')} %</div>
                   <div className="mt-1">{getTrend(data.rechnungszins_7y, data.rechnungszins_7y_prev)}</div>
                 </div>
                 <div className="text-xs text-gbg-gray leading-snug mb-4">Für sonstige Verpflichtungen</div>
               </div>
               
               <div className="bg-gbg-navy text-white p-2.5 rounded-lg flex justify-between items-center text-[10px] md:text-xs font-medium mt-auto shadow-sm">
                 <span className="text-white/80">GBG-Prognose 12/26:</span>
                 <span className="font-bold whitespace-nowrap shrink-0 text-gbg-magenta-light">~ 1,80 %</span>
               </div>

               {/* Tooltip */}
               <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 -translate-y-full w-48 bg-gbg-navy text-white text-xs p-3 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all pointer-events-none z-10 shadow-xl">
                 Maßgeblich für kurzfristigere Rückstellungen. Rückt zunehmend an den 10-Jahres-Wert heran.
                 <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-gbg-navy rotate-45" />
               </div>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-50/80 backdrop-blur-sm rounded-xl p-5 border border-slate-200 group relative hover:bg-slate-100/80 transition-colors flex flex-col justify-between">
               <div>
                 <div className="flex justify-between items-start mb-1">
                   <div className="text-xs font-semibold text-gbg-navy uppercase tracking-wide">Steuerfreie bAV</div>
                   <div className="bg-gbg-magenta/10 text-gbg-magenta text-[10px] font-bold px-2 py-0.5 rounded-sm">2026</div>
                 </div>
                 <div className="flex flex-col items-start gap-1 mb-3">
                   <div className="font-display font-bold text-3xl xl:text-4xl text-gbg-navy leading-none">€ {data.bbg_dotierung_jahr.toLocaleString('de-DE')}</div>
                   <div className="mt-1"><span className="flex items-center text-green-600 text-[11px] font-bold uppercase tracking-widest"><ArrowUpRight className="w-3.5 h-3.5 mr-1" /> Angepasst</span></div>
                 </div>
                 <div className="text-xs text-gbg-gray leading-snug mb-4">8% der BBG West (§3 Nr. 63) <br/>pro Jahr</div>
               </div>
               
               <div className="bg-slate-200/60 border border-slate-200 p-2.5 rounded-lg flex justify-between items-center text-[10px] md:text-xs font-medium text-gbg-navy mt-auto">
                 <span className="truncate mr-2" title="Beitragsbemessungsgrenze">BBG West</span>
                 <span className="font-bold shrink-0">§3 Nr. 63</span>
               </div>
               
               {/* Tooltip */}
               <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 -translate-y-full w-48 bg-gbg-navy text-white text-xs p-3 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all pointer-events-none z-10 shadow-xl">
                 Bis zu diesem Betrag können Beiträge zur Direktversicherung steuer- und sozialversicherungsfrei eingezahlt werden.
                 <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-gbg-navy rotate-45" />
               </div>
            </div>

          </div>

          {/* CTA Block */}
          <div className="xl:col-span-3 bg-slate-50/80 backdrop-blur-sm rounded-xl p-6 border border-slate-200 relative z-10">
            <h3 className="font-bold text-gbg-navy text-sm mb-3">
              Wie wirkt sich der aktuelle Zins auf Ihre Pensionsrückstellungen aus?
            </h3>
            <a 
              href="/kontakt"
              className="inline-flex items-center gap-2 text-sm font-medium text-gbg-magenta hover:text-gbg-magenta-light transition-colors group"
            >
              <div className="w-6 h-6 rounded-full bg-gbg-magenta/10 flex items-center justify-center group-hover:bg-gbg-magenta/20 transition-colors">
                 <div className="w-2 h-2 rounded-full bg-gbg-magenta" />
              </div>
              Persönliche Einschätzung anfragen
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
