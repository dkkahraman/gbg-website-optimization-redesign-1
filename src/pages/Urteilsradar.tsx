import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Filter, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type Gericht = 'BAG' | 'BFH' | 'BMF';
type Status = 'RELEVANT' | 'BEOBACHTEN' | 'KEIN_BEDARF';

interface Urteil {
  id: string;
  titel: string;
  aktenzeichen: string;
  gericht: Gericht;
  datum: string;
  status: Status;
  was_entschieden: string;
  handlungsempfehlung: string[];
}

const URTEILE: Urteil[] = [
  {
    id: 'u1',
    titel: 'Ablösung einer Unterstützungskassenversorgung',
    aktenzeichen: 'BAG 3 AZR 250/24',
    gericht: 'BAG',
    datum: 'März 2026',
    status: 'RELEVANT',
    was_entschieden: 'Das BAG hat Anforderungen bei der Ablösung von Unterstützungskassenversorgungen durch Direktversicherung präzisiert. Neue Anforderungen betreffen die Drei-Stufen-Theorie und Gewerkschaften als Arbeitgeber.',
    handlungsempfehlung: [
      'Prüfen Sie bestehende Unterstützungskassenverträge auf Ablösungsklauseln',
      'GBG empfiehlt Dokumentenprüfung vor der nächsten Jahreshauptversammlung'
    ]
  },
  {
    id: 'u2',
    titel: 'Pensionszusage an Gesellschafter-Geschäftsführer',
    aktenzeichen: 'BFH XI R 33/23',
    gericht: 'BFH',
    datum: 'Januar 2026',
    status: 'RELEVANT',
    was_entschieden: 'Der BFH verschärft die Anforderungen an die Erdienbarkeit von Pensionszusagen bei beherrschenden Gesellschafter-Geschäftsführern.',
    handlungsempfehlung: [
      'Stichtagsprüfung aller GGF-Zusagen',
      'Abgleich der Wartezeiten mit den neuen BFH-Kriterien'
    ]
  },
  {
    id: 'u3',
    titel: 'Steuerliche Förderung § 100 EStG',
    aktenzeichen: 'BMF-Schreiben IV C 5',
    gericht: 'BMF',
    datum: 'Dezember 2025',
    status: 'BEOBACHTEN',
    was_entschieden: 'Das BMF hat ein neues Schreiben zur steuerlichen Förderung nach § 100 EStG (bAV-Förderbetrag) veröffentlicht, insbesondere zu Dokumentationspflichten.',
    handlungsempfehlung: [
      'Sicherstellen der Lohnkonto-Dokumentation für das Förderjahr',
      'Neue Vorgaben bei der Gehaltsabrechnung beachten'
    ]
  },
  {
    id: 'u4',
    titel: 'Übertragung von Anwartschaften',
    aktenzeichen: 'BAG 3 AZR 120/23',
    gericht: 'BAG',
    datum: 'Oktober 2025',
    status: 'KEIN_BEDARF',
    was_entschieden: 'Entscheidung zu sehr spezifischen Detailfragen des Betriebsrentengesetzes bei Übertragung von Altanwartschaften in der Insolvenz.',
    handlungsempfehlung: [
      'Nur bei akuten Insolvenzfällen in Unternehmensgruppen relevant'
    ]
  }
];

export default function Urteilsradar() {
  const [filterStatus, setFilterStatus] = useState<Status | 'ALLE'>('ALLE');
  const [filterGericht, setFilterGericht] = useState<Gericht | 'ALLE'>('ALLE');

  const filteredUrteile = URTEILE.filter(u => {
    if (filterStatus !== 'ALLE' && u.status !== filterStatus) return false;
    if (filterGericht !== 'ALLE' && u.gericht !== filterGericht) return false;
    return true;
  });

  return (
    <div className="flex flex-col w-full overflow-hidden bg-slate-50 min-h-screen">
      
      {/* HEADER */}
      <section className="bg-gbg-navy pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block bg-white/10 px-4 py-2 rounded-full mb-6">
            <span className="text-white text-sm font-bold uppercase tracking-widest">
              RECHTSPRECHUNG BAV
            </span>
          </div>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-6">
            Urteilsradar bAV
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            GBG beobachtet Urteile von BAG, BFH und BMF — und übersetzt sie in klare Handlungsempfehlungen für Arbeitgeber.
          </p>
        </div>
      </section>

      {/* FILTER LEISTE */}
      <section className="border-b border-slate-200 bg-white sticky top-[80px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
            <Filter className="w-4 h-4 text-gbg-gray mr-2 shrink-0" />
            <button 
              onClick={() => setFilterStatus('ALLE')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filterStatus === 'ALLE' ? 'bg-gbg-navy text-white' : 'bg-slate-100 text-gbg-navy hover:bg-slate-200'}`}
            >
              Alle
            </button>
            <button 
              onClick={() => setFilterStatus('RELEVANT')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filterStatus === 'RELEVANT' ? 'bg-gbg-magenta text-white' : 'bg-slate-100 text-gbg-navy hover:bg-slate-200'}`}
            >
              Relevant
            </button>
            <button 
              onClick={() => setFilterStatus('BEOBACHTEN')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filterStatus === 'BEOBACHTEN' ? 'bg-gbg-violet text-white' : 'bg-slate-100 text-gbg-navy hover:bg-slate-200'}`}
            >
              Beobachten
            </button>
            <button 
              onClick={() => setFilterStatus('KEIN_BEDARF')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filterStatus === 'KEIN_BEDARF' ? 'bg-gbg-gray text-white' : 'bg-slate-100 text-gbg-navy hover:bg-slate-200'}`}
            >
              Kein Bedarf
            </button>
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
            <button 
              onClick={() => setFilterGericht('ALLE')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-colors border ${filterGericht === 'ALLE' ? 'border-gbg-navy text-gbg-navy bg-slate-50' : 'border-transparent text-gbg-gray hover:bg-slate-100'}`}
            >
              Alle Quellen
            </button>
            <button 
              onClick={() => setFilterGericht('BAG')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-colors border ${filterGericht === 'BAG' ? 'border-gbg-navy text-gbg-navy' : 'border-transparent text-gbg-gray hover:bg-slate-100'}`}
            >
              BAG
            </button>
            <button 
              onClick={() => setFilterGericht('BFH')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-colors border ${filterGericht === 'BFH' ? 'border-gbg-navy text-gbg-navy' : 'border-transparent text-gbg-gray hover:bg-slate-100'}`}
            >
              BFH
            </button>
            <button 
              onClick={() => setFilterGericht('BMF')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-colors border ${filterGericht === 'BMF' ? 'border-gbg-navy text-gbg-navy' : 'border-transparent text-gbg-gray hover:bg-slate-100'}`}
            >
              BMF
            </button>
          </div>
        </div>
      </section>

      {/* URTEILE GRID */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatePresence>
            <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredUrteile.map((urteil) => (
                <motion.div 
                  key={urteil.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 flex flex-col hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className={`px-3 py-1 text-xs font-bold uppercase rounded-sm ${
                      urteil.status === 'RELEVANT' ? 'bg-gbg-magenta text-white' :
                      urteil.status === 'BEOBACHTEN' ? 'bg-gbg-violet text-white' :
                      'bg-gbg-gray-light text-gbg-gray'
                    }`}>
                      {urteil.status.replace('_', ' ')}
                    </span>
                    <span className={`px-3 py-1 text-xs font-bold uppercase rounded-sm ${
                      urteil.gericht === 'BAG' ? 'bg-gbg-navy text-white' :
                      urteil.gericht === 'BFH' ? 'bg-gbg-violet-pale text-gbg-navy' :
                      'bg-slate-200 text-slate-700'
                    }`}>
                      {urteil.gericht}
                    </span>
                    <span className="px-3 py-1 text-xs font-bold uppercase text-gbg-gray border border-slate-200 rounded-sm">
                      {urteil.datum}
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-xl text-gbg-navy mb-1 leading-tight">
                    {urteil.titel}
                  </h2>
                  <div className="font-mono text-sm text-gbg-gray mb-6 pb-6 border-b border-slate-100">
                    Az: {urteil.aktenzeichen}
                  </div>

                  <div className="mb-6">
                    <h3 className="text-sm font-bold text-gbg-navy uppercase tracking-wider mb-2">Was wurde entschieden?</h3>
                    <p className="text-gbg-gray leading-relaxed text-sm">
                      {urteil.was_entschieden}
                    </p>
                  </div>

                  <div className="mb-8 flex-grow">
                    <h3 className="text-sm font-bold text-gbg-magenta uppercase tracking-wider mb-3">Was bedeutet das für Arbeitgeber?</h3>
                    <ul className="space-y-2">
                      {urteil.handlungsempfehlung.map((empf, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gbg-navy">
                          <ArrowRight className="w-4 h-4 text-gbg-magenta shrink-0 mt-0.5" />
                          <span>{empf}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-4 mt-auto pt-6 border-t border-slate-100">
                    <Link to="/kontakt" className="flex-1 bg-gbg-navy text-white text-center py-3 rounded-lg font-medium text-sm hover:bg-opacity-90 transition-colors">
                      Betrifft mich das?
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
          
          {filteredUrteile.length === 0 && (
            <div className="text-center py-20 text-gbg-gray">
              Keine Urteile für diese Filterkombination gefunden.
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
