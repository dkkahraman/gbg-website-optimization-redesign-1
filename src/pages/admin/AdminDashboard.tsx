import { useEffect, useState } from 'react';
import { db } from '../../lib/firebase';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { Users, FileCheck, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const [leads, setLeads] = useState<any[]>([]);

  useEffect(() => {
    async function fetchLeads() {
      // Mocked if no firestore configured properly for now
      try {
        const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'), limit(5));
        const snap = await getDocs(q);
        setLeads(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch (e) {
        console.log("Firebase query error, showing mock data", e);
        setLeads([
          { id: '1', createdAt: new Date(), name: 'Max Mustermann', company: 'Muster GmbH', source: 'bAV-Check', status: 'Neu' },
          { id: '2', createdAt: new Date(), name: 'Julia Meier', company: 'Logistik ABC', source: 'Kontaktformular', status: 'Kontaktiert' }
        ]);
      }
    }
    fetchLeads();
  }, []);

  return (
    <div className="space-y-8">
      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 border-l-4 border-l-green-500">
          <div className="text-sm font-bold text-gbg-gray uppercase tracking-wider mb-2 flex items-center gap-2">
            <Users className="w-4 h-4" /> Neue Leads Heute
          </div>
          <div className="text-4xl font-display font-bold text-gbg-navy">2</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="text-sm font-bold text-gbg-gray uppercase tracking-wider mb-2">Leads diese Woche</div>
          <div className="text-4xl font-display font-bold text-gbg-navy">14</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="text-sm font-bold text-gbg-gray uppercase tracking-wider mb-2 flex items-center gap-2">
            <FileCheck className="w-4 h-4" /> Scanner-Abschlüsse
          </div>
          <div className="text-4xl font-display font-bold text-gbg-navy">5</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="text-sm font-bold text-gbg-gray uppercase tracking-wider mb-2 flex items-center gap-2">
            <Mail className="w-4 h-4" /> Newsletter-Abos
          </div>
          <div className="text-4xl font-display font-bold text-gbg-navy">8</div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Table */}
        <div className="xl:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-bold text-xl text-gbg-navy">Letzte 5 Leads</h2>
            <Link to="/admin/leads" className="text-gbg-magenta text-sm font-medium flex items-center gap-1 hover:underline">
              Alle ansehen <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-gbg-gray font-medium border-y border-slate-200">
                <tr>
                  <th className="px-4 py-3">Datum</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Unternehmen</th>
                  <th className="px-4 py-3">Quelle</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {leads.map(lead => (
                  <tr key={lead.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-3">{new Date(lead.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3 font-medium text-gbg-navy">{lead.name}</td>
                    <td className="px-4 py-3">{lead.company}</td>
                    <td className="px-4 py-3">{lead.source}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        lead.status === 'Neu' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {lead.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Todo Widget */}
        <div className="bg-gbg-navy text-white rounded-xl shadow-sm p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gbg-violet/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
          <h2 className="font-display font-bold text-xl mb-6 relative z-10">Zu erledigen</h2>
          <ul className="space-y-4 relative z-10">
            <li className="flex items-start gap-3">
              <input type="checkbox" className="mt-1 w-4 h-4 accent-gbg-magenta" />
              <span>Rechnungszins aktualisieren (letztes Update vor 32 Tagen)</span>
            </li>
            <li className="flex items-start gap-3">
              <input type="checkbox" className="mt-1 w-4 h-4 accent-gbg-magenta" />
              <span>Monatsticker aktualisieren (letztes Update vor 29 Tagen)</span>
            </li>
            <li className="flex items-start gap-3">
              <input type="checkbox" className="mt-1 w-4 h-4 accent-gbg-magenta" />
              <span>2 unbearbeitete Leads kontaktieren</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
