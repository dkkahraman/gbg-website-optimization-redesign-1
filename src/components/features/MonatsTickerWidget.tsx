import { motion } from 'framer-motion';
import { ArrowRight, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MonatsTickerWidget() {
  const updates = [
    {
      badge: "RECHNUNGSZINS",
      badgeColor: "bg-gbg-violet",
      title: "10-Jahres-Zins steigt leicht auf 1,82 %",
      description: "Für Unternehmen mit Direktzusagen sinkt die erforderliche Rückstellung minimal. Handlungsbedarf prüfen bei laufenden IFRS-Bewertungen."
    },
    {
      badge: "RECHT",
      badgeColor: "bg-gbg-navy",
      title: "BAG-Urteil zur Ablösung von Unterstützungskassen",
      description: "Neue Anforderungen bei Ablösung durch Direktversicherung. GBG empfiehlt Prüfung bestehender Versorgungsordnungen."
    },
    {
      badge: "GESETZ",
      badgeColor: "bg-gbg-magenta",
      title: "BBG 2026: Steuerfreie Dotierungsgrenze bei € 7.728",
      description: "Höchstbetrag für 2026 bestätigt. Optimierungspotenzial für Unternehmen mit bAV unter diesem Grenzwert prüfen."
    }
  ];

  return (
    <section className="bg-white py-16 relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Options */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="text-[11px] uppercase font-bold text-gbg-gray tracking-wider mb-2">MAI 2026</div>
            <h2 className="font-display font-bold text-3xl text-gbg-navy mb-2">Was jetzt für Ihre bAV relevant ist</h2>
            <p className="text-gbg-gray max-w-2xl text-base">
              GBG beobachtet Rechtsprechung, Zinsentwicklung und Gesetzgebung — und übersetzt sie für Sie.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <Link to="/urteilsradar" className="text-gbg-navy border border-gbg-navy/20 hover:border-gbg-navy px-4 py-2 rounded-full font-medium text-sm hover:bg-gbg-navy/5 transition-colors inline-flex items-center gap-2">
              <Scale className="w-4 h-4" /> Urteilsradar
            </Link>
            <Link to="/blog" className="text-gbg-magenta font-medium text-sm hover:underline inline-flex items-center gap-1 shrink-0">
              Alle Updates <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {updates.map((update, idx) => (
            <div key={idx} className="bg-gbg-gray-light/30 rounded-xl p-6 hover:bg-gbg-gray-light/50 transition-colors border border-transparent hover:border-gbg-gray-light flex flex-col h-full">
              <div className="flex items-center gap-2 mb-4">
                 <div className={`w-3 h-3 rounded-full ${update.badgeColor}`} />
                 <span className="text-[10px] font-bold tracking-wider text-gbg-navy uppercase">{update.badge}</span>
              </div>
              <h3 className="font-bold text-gbg-navy text-lg leading-tight mb-3">
                {update.title}
              </h3>
              <p className="text-sm text-gbg-gray leading-relaxed flex-1 mb-5">
                {update.description}
              </p>
              <Link to="/kontakt" className="text-gbg-navy font-medium text-sm inline-flex items-center gap-1 hover:text-gbg-magenta transition-colors mt-auto">
                Einordnung anfragen <ArrowRight className="w-4 h-4 ml-0.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
