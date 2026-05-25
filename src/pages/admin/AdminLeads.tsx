import { useState, useEffect } from 'react';
import { collection, query, orderBy, limit, getDocs, doc, updateDoc } from 'firebase/firestore';
import { Download } from 'lucide-react';
import { db } from '../../lib/firebase'; // ensure this path goes to your firebase setup!

type Lead = {
  id: string; name: string; company: string; email: string;
  phone: string; role: string; challenge: string;
  companySize: string; source: string; status: string;
  createdAt: any;
};

const STATUS_OPTIONS = ['new', 'contacted', 'qualified', 'closed'];
const STATUS_LABELS: Record<string, string> = {
  new: 'Neu', contacted: 'Kontaktiert',
  qualified: 'Qualifiziert', closed: 'Abgeschlossen'
};
const STATUS_COLORS: Record<string, string> = {
  new: 'bg-green-100 text-green-700',
  contacted: 'bg-blue-100 text-blue-700',
  qualified: 'bg-purple-100 text-purple-700',
  closed: 'bg-slate-100 text-slate-600'
};

export default function AdminLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const q = query(
        collection(db, 'leads'),
        orderBy('createdAt', 'desc'),
        limit(100)
      );
      const snap = await getDocs(q);
      setLeads(snap.docs.map(d => ({
        id: d.id, ...d.data()
      } as Lead)));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    await updateDoc(doc(db, 'leads', id), { status });
    setLeads(prev => prev.map(l =>
      l.id === id ? { ...l, status } : l
    ));
  };

  const exportCSV = () => {
    const rows = [
      ['Datum', 'Name', 'Unternehmen', 'E-Mail', 'Telefon',
       'Rolle', 'Herausforderung', 'Mitarbeiter', 'Quelle', 'Status'],
      ...filtered.map(l => [
        new Date(l.createdAt?.toDate?.() || l.createdAt).toLocaleDateString('de-DE'),
        l.name, l.company, l.email, l.phone, l.role,
        l.challenge, l.companySize, l.source, STATUS_LABELS[l.status] || l.status
      ])
    ];
    const csv = rows.map(r => r.map(c =>
      `"${String(c || '').replace(/"/g, '""')}"`
    ).join(',')).join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `gbg-leads-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const filtered = filterStatus === 'all'
    ? leads
    : leads.filter(l => l.status === filterStatus);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors
              ${filterStatus === 'all'
                ? 'bg-gbg-navy text-white'
                : 'bg-slate-100 text-gbg-navy hover:bg-slate-200'}`}
          >
            Alle ({leads.length})
          </button>
          {STATUS_OPTIONS.map(s => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors
                ${filterStatus === s
                  ? 'bg-gbg-navy text-white'
                  : 'bg-slate-100 text-gbg-navy hover:bg-slate-200'}`}
            >
              {STATUS_LABELS[s]} ({leads.filter(l => l.status === s).length})
            </button>
          ))}
        </div>
        <button
          onClick={exportCSV}
          className="flex items-center gap-2 bg-white border border-slate-200
               px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition"
        >
          <Download className="w-4 h-4" /> CSV Export
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gbg-gray">Lädt...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  {['Datum','Name','Unternehmen','E-Mail',
                    'Quelle','Status',''].map(h => (
                    <th key={h} className="px-4 py-3 text-left font-medium
                         text-gbg-gray text-xs uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(lead => (
                  <tr key={lead.id}
                      className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-3 text-gbg-gray whitespace-nowrap">
                      {new Date(lead.createdAt?.toDate?.() || lead.createdAt || Date.now()).toLocaleDateString('de-DE')}
                    </td>
                    <td className="px-4 py-3 font-medium text-gbg-navy">
                      {lead.name}
                    </td>
                    <td className="px-4 py-3 text-gbg-gray">{lead.company}</td>
                    <td className="px-4 py-3 text-gbg-gray">
                      <a href={`mailto:${lead.email}`}
                         className="hover:text-gbg-magenta transition-colors">
                        {lead.email}
                      </a>
                    </td>
                    <td className="px-4 py-3">
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5
                           rounded text-xs font-medium">
                        {lead.source}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={lead.status || 'new'}
                        onChange={e => updateStatus(lead.id, e.target.value)}
                        className={`text-xs font-bold px-2 py-1 rounded-full
                             border-0 cursor-pointer appearance-none
                             ${STATUS_COLORS[lead.status] || STATUS_COLORS['new']}`}
                      >
                        {STATUS_OPTIONS.map(s => (
                          <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setSelectedLead(lead)}
                        className="text-gbg-magenta text-xs font-medium
                             hover:underline"
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedLead && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center
             justify-center p-4" onClick={() => setSelectedLead(null)}>
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
               onClick={e => e.stopPropagation()}>
            <h3 className="font-display font-bold text-xl text-gbg-navy mb-6">
              {selectedLead.name}
            </h3>
            <dl className="space-y-3 text-sm">
              {[
                ['Unternehmen', selectedLead.company || '—'],
                ['E-Mail', selectedLead.email],
                ['Telefon', selectedLead.phone || '—'],
                ['Rolle', selectedLead.role || '—'],
                ['Herausforderung', selectedLead.challenge || '—'],
                ['Mitarbeiter', selectedLead.companySize || '—'],
                ['Quelle', selectedLead.source],
              ].map(([k, v]) => (
                <div key={k as string} className="flex gap-4">
                  <dt className="font-medium text-gbg-gray w-32 shrink-0">{k}</dt>
                  <dd className="text-gbg-navy">{v}</dd>
                </div>
              ))}
            </dl>
            <button
              onClick={() => setSelectedLead(null)}
              className="mt-8 w-full bg-gbg-navy text-white py-3 rounded-xl
                   font-medium hover:bg-opacity-90 transition"
            >
              Schließen
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
