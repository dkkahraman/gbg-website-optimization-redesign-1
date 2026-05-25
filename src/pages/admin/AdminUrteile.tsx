import { useState, useEffect } from 'react';
import { db } from '../../lib/firebase';
import { collection, query, orderBy, getDocs, addDoc, doc, deleteDoc } from 'firebase/firestore';

type Urteil = {
  id?: string; gericht: string; aktenzeichen: string;
  datum: string; status: string; titel: string;
  was_entschieden: string; handlungsempfehlung: string;
};

export default function AdminUrteile() {
  const [urteile, setUrteile] = useState<Urteil[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  
  const [form, setForm] = useState<Urteil>({
    gericht: '', aktenzeichen: '', datum: '', status: 'Leitsatz',
    titel: '', was_entschieden: '', handlungsempfehlung: ''
  });

  useEffect(() => {
    fetchUrteile();
  }, []);

  const fetchUrteile = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'urteilsradar'), orderBy('datum', 'desc'));
      const snap = await getDocs(q);
      setUrteile(snap.docs.map(d => ({ id: d.id, ...d.data() } as Urteil)));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const saveUrteil = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdding(true);
    try {
      await addDoc(collection(db, 'urteilsradar'), form);
      // reset form
      setForm({ gericht: '', aktenzeichen: '', datum: '', status: 'Leitsatz',
                titel: '', was_entschieden: '', handlungsempfehlung: '' });
      fetchUrteile();
    } catch (e) {
      console.error(e);
    } finally {
      setAdding(false);
    }
  };

  const deleteUrteil = async (id: string) => {
    if(!confirm('Urteil wirklich löschen?')) return;
    try {
      await deleteDoc(doc(db, 'urteilsradar', id));
      fetchUrteile();
    } catch(e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 max-w-4xl">
        <h2 className="font-display font-bold text-2xl text-gbg-navy mb-6">Neues Urteil hinzufügen</h2>
        <form onSubmit={saveUrteil} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Gericht</label>
              <input required value={form.gericht} onChange={e => setForm({...form, gericht: e.target.value})} className="w-full p-2 border rounded" placeholder="z.B. BAG" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Aktenzeichen</label>
              <input required value={form.aktenzeichen} onChange={e => setForm({...form, aktenzeichen: e.target.value})} className="w-full p-2 border rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Datum (YYYY-MM-DD)</label>
              <input type="date" required value={form.datum} onChange={e => setForm({...form, datum: e.target.value})} className="w-full p-2 border rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select value={form.status} onChange={e => setForm({...form, status: e.target.value})} className="w-full p-2 border rounded">
                <option value="Leitsatz">Leitsatz</option>
                <option value="Grundsatz">Grundsatz</option>
                <option value="Hinweis">Hinweis</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Titel / Thema</label>
            <input required value={form.titel} onChange={e => setForm({...form, titel: e.target.value})} className="w-full p-2 border rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Was wurde entschieden?</label>
            <textarea required value={form.was_entschieden} onChange={e => setForm({...form, was_entschieden: e.target.value})} className="w-full p-2 border rounded" rows={3} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Handlungsempfehlung (GBG Insight)</label>
            <textarea required value={form.handlungsempfehlung} onChange={e => setForm({...form, handlungsempfehlung: e.target.value})} className="w-full p-2 border rounded" rows={3} />
          </div>
          <button type="submit" disabled={adding} className="bg-gbg-magenta text-white px-6 py-2 rounded font-bold">{adding ? 'Speichert...' : 'Speichern'}</button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 max-w-4xl">
        <h2 className="font-display font-bold text-2xl text-gbg-navy mb-6">Bisherige Urteile</h2>
        {loading ? <p>Lade Urteile...</p> : (
          <div className="space-y-4">
            {urteile.map(u => (
              <div key={u.id} className="border border-slate-200 p-4 rounded-lg flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gbg-navy">{u.titel}</h3>
                  <p className="text-sm text-gbg-gray">{u.gericht} — {u.aktenzeichen} ({u.datum})</p>
                </div>
                <button onClick={() => deleteUrteil(u.id!)} className="text-red-500 text-sm hover:underline">Löschen</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
