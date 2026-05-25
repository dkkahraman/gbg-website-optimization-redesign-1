import { useState, useEffect } from 'react';

export default function AdminLiveDaten() {
  const [form, setForm] = useState({
    rechnungszins_10y: '', rechnungszins_10y_prev: '',
    rechnungszins_7y: '', rechnungszins_7y_prev: '',
    bbg_dotierung_jahr: '', stichtag: '',
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [lastUpdate, setLastUpdate] = useState('');

  useEffect(() => {
    fetch('/api/bav-rates')
      .then(r => r.json())
      .then(data => {
        setForm({
          rechnungszins_10y: String(data.rechnungszins_10y || ''),
          rechnungszins_10y_prev: String(data.rechnungszins_10y_prev || ''),
          rechnungszins_7y: String(data.rechnungszins_7y || ''),
          rechnungszins_7y_prev: String(data.rechnungszins_7y_prev || ''),
          bbg_dotierung_jahr: String(data.bbg_dotierung_jahr || ''),
          stichtag: data.stichtag || '',
        });
        if (data.updated_at) {
          setLastUpdate(new Date(data.updated_at).toLocaleString('de-DE'));
        }
      });
  }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await fetch('/api/admin/bav-rates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rechnungszins_10y: parseFloat(form.rechnungszins_10y),
          rechnungszins_10y_prev: parseFloat(form.rechnungszins_10y_prev),
          rechnungszins_7y: parseFloat(form.rechnungszins_7y),
          rechnungszins_7y_prev: parseFloat(form.rechnungszins_7y_prev),
          bbg_dotierung_jahr: parseInt(form.bbg_dotierung_jahr),
          stichtag: form.stichtag,
        }),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  const fields = [
    { key: 'rechnungszins_10y', label: '10-Jahres-Zins (HGB §253)', unit: '%' },
    { key: 'rechnungszins_10y_prev', label: 'Vormonat 10-Jahres-Zins', unit: '%' },
    { key: 'rechnungszins_7y', label: '7-Jahres-Zins (HGB)', unit: '%' },
    { key: 'rechnungszins_7y_prev', label: 'Vormonat 7-Jahres-Zins', unit: '%' },
    { key: 'bbg_dotierung_jahr', label: 'BBG steuerfreie Dotierung', unit: '€/Jahr' },
    { key: 'stichtag', label: 'Stand (z.B. "Mai 2026")', unit: '' },
  ];

  return (
    <div className="max-w-2xl">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <h2 className="font-display font-bold text-2xl text-gbg-navy mb-2">
          Live-Daten aktualisieren
        </h2>
        {lastUpdate && (
          <p className="text-sm text-gbg-gray mb-8">
            Zuletzt gespeichert: {lastUpdate}
          </p>
        )}
        <form onSubmit={save} className="space-y-5">
          {fields.map(f => (
            <div key={f.key}>
              <label className="block text-sm font-medium text-gbg-navy mb-1.5">
                {f.label} {f.unit && (
                  <span className="text-gbg-gray font-normal">({f.unit})</span>
                )}
              </label>
              <input
                type="text"
                value={(form as any)[f.key]}
                onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200
                     rounded-lg focus:outline-none focus:border-gbg-magenta
                     focus:ring-1 focus:ring-gbg-magenta transition"
              />
            </div>
          ))}
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-gbg-magenta text-white font-bold py-3
                 rounded-xl hover:bg-opacity-90 disabled:opacity-60 transition mt-4"
          >
            {saving ? 'Speichert...' : saved ? '✓ Gespeichert!' : 'Speichern'}
          </button>
        </form>
      </div>
    </div>
  );
}
