import { Link } from 'react-router-dom';
import { Truck, ShoppingBag, Briefcase, HeartPulse, Building2 } from 'lucide-react';

const branchen = [
  { id: 'logistik-transport', name: 'Logistik & Transport', icon: Truck, path: '/branchen/logistik-transport' },
  { id: 'handel-einzelhandel', name: 'Handel & Einzelhandel', icon: ShoppingBag, path: '/branchen/handel-einzelhandel' },
  { id: 'dienstleistung-beratung', name: 'Dienstleistung & Beratung', icon: Briefcase, path: '/branchen/dienstleistung-beratung' },
  { id: 'gesundheitswesen', name: 'Gesundheitswesen', icon: HeartPulse, path: '/branchen/gesundheitswesen' },
  { id: 'oeffentlicher-sektor', name: 'Öffentlicher Sektor', icon: Building2, path: '/branchen/oeffentlicher-sektor' },
];

export default function BranchenKacheln({ currentId }: { currentId?: string }) {
  const otherBranchen = branchen.filter(b => b.id !== currentId);

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="font-display font-bold text-2xl text-gbg-navy mb-8 text-center">
          {currentId ? "Auch interessant für Sie:" : "Wir kennen Ihre Branche:"}
        </h3>
        
        <div className="flex flex-wrap justify-center gap-4">
          {otherBranchen.map((branche) => {
            const Icon = branche.icon;
            return (
              <Link
                key={branche.id}
                to={branche.path}
                className="flex items-center gap-3 bg-white px-6 py-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-gbg-navy/20 transition-all font-medium text-gbg-navy group"
              >
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-gbg-magenta/10 group-hover:text-gbg-magenta transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                {branche.name}
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  );
}
