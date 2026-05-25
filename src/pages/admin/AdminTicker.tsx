import { useState, useEffect } from 'react';
import { db } from '../../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

type TickerItem = {
  badge: string;
  badgeColor: string;
  title: string;
  description: string;
};

export default function AdminTicker() {
  const [items, setItems] = useState<TickerItem[]>([
    { badge: '', badgeColor: 'gbg-magenta', title: '', description: '' },
    { badge: '', badgeColor: 'gbg-magenta', title: '', description: '' },
    { badge: '', badgeColor: 'gbg-magenta', title: '', description: '' }
  ]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getDoc(doc(db, 'homepage_ticker', 'current')).then(snap => {
      if (snap.exists() && snap.data().items) {
        setItems(snap.data().items);
      }
    });
  }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'homepage_ticker', 'current'), { items });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const updateItem = (index: number, field: keyof TickerItem, value: string) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 max-w-4xl">
      <h2 className="font-display font-bold text-2xl text-gbg-navy mb-8">Monatsticker verwalten</h2>
      <form onSubmit={save} className="space-y-8">
        {items.map((item, i) => (
          <div key={i} className="p-6 border border-slate-200 rounded-lg bg-slate-50 space-y-4">
            <h3 className="font-bold text-gbg-navy">Ticker Karte {i + 1}</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gbg-navy mb-1.5">Badge Text</label>
                <input type="text" value={item.badge} onChange={e => updateItem(i, 'badge', e.target.value)} className="w-full px-3 py-2 border rounded-md" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gbg-navy mb-1.5">Badge Farbe (Tailwind Klasse)</label>
                <input type="text" value={item.badgeColor} onChange={e => updateItem(i, 'badgeColor', e.target.value)} className="w-full px-3 py-2 border rounded-md" placeholder="z.b. gbg-magenta" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gbg-navy mb-1.5">Titel</label>
              <input type="text" value={item.title} onChange={e => updateItem(i, 'title', e.target.value)} className="w-full px-3 py-2 border rounded-md" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gbg-navy mb-1.5">Beschreibung</label>
              <textarea value={item.description} onChange={e => updateItem(i, 'description', e.target.value)} className="w-full px-3 py-2 border rounded-md" rows={2} />
            </div>
          </div>
        ))}
        <button type="submit" disabled={saving} className="bg-gbg-magenta text-white px-8 py-3 rounded-xl font-bold hover:bg-opacity-90 transition">
          {saving ? 'Speichert...' : saved ? '✓ Gespeichert' : 'Alle Ticker speichern'}
        </button>
      </form>
    </div>
  );
}
