import { useState } from 'react';
import { motion } from 'framer-motion';
import { LoadingOrbs } from '../../components/ui/LoadingOrbs';

export default function AdminBlog() {
  const [topic, setTopic] = useState('');
  const [draft, setDraft] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [title, setTitle] = useState('');

  const generateDraft = async () => {
    if (!topic) return;
    setIsLoading(true);
    try {
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: `Erstelle einen SEO-optimierten Blogartikel über dieses Thema: ${topic}. Struktur: H1, Einleitung, mehrere H2. Zielgruppe: HR, CFOs.`, 
          history: [] 
        })
      });

      if (res.body) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let fullText = '';
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          const chunkValue = decoder.decode(value);
          const lines = chunkValue.split('\n');
          for (const line of lines) {
            if (line.startsWith('data: ') && line !== 'data: [DONE]') {
              try {
                const data = JSON.parse(line.substring(6));
                if (data.text) {
                  fullText += data.text;
                  setDraft(fullText);
                }
              } catch(e) {}
            }
          }
        }
      }
    } catch(err) {
      console.error(err);
      alert('Fehler bei der Generierung.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-140px)] gap-6">
      <div className="w-1/3 bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
        <h2 className="font-display font-bold text-xl text-gbg-navy mb-6">Artikel-Liste</h2>
        <div className="flex-1 overflow-y-auto space-y-3">
          <div className="p-4 border border-gbg-magenta rounded-lg bg-gbg-magenta/5 cursor-pointer">
            <div className="text-xs font-bold text-gbg-magenta uppercase mb-1">Entwurf</div>
            <div className="font-bold text-gbg-navy">{title || 'Neuer Artikel'}</div>
          </div>
          {/* Mock Articles */}
          <div className="p-4 border border-slate-200 rounded-lg bg-slate-50 opacity-60">
            <div className="text-xs font-bold text-green-600 uppercase mb-1">Publiziert</div>
            <div className="font-medium text-gbg-navy">Die neue bAV-Reform 2026</div>
          </div>
        </div>
      </div>
      
      <div className="w-2/3 bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col overflow-y-auto">
        <h2 className="font-display font-bold text-xl text-gbg-navy mb-4">Blog-Assistent (Gemini)</h2>
        <div className="mb-6 space-y-4">
          <div>
            <label className="block text-sm font-bold text-gbg-navy mb-2">Meta-Title</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded text-sm focus:outline-none focus:border-gbg-magenta" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gbg-navy mb-2">Worüber soll der Artikel sein?</label>
            <textarea 
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded focus:outline-none focus:border-gbg-magenta text-sm"
              rows={3} 
              value={topic}
              onChange={e => setTopic(e.target.value)}
              placeholder="z.B. Auswirkungen des neuen BFH-Urteils auf GGF-Zusagen..."
            />
            <button 
              onClick={generateDraft}
              disabled={isLoading || !topic}
              className="mt-3 bg-gbg-magenta text-white px-6 py-2 rounded font-bold text-sm hover:opacity-90 disabled:opacity-50 transition"
            >
              Generieren →
            </button>
          </div>
        </div>

        {isLoading && <div className="py-12"><LoadingOrbs size="lg" label="Gemini schreibt den Artikel..." /></div>}

        {!isLoading && draft && (
          <div className="flex-1 flex flex-col">
            <label className="block text-sm font-bold text-gbg-navy mb-2">Entwurf (Rich-Text Editor Ansicht)</label>
            <textarea 
              className="flex-1 w-full p-4 border border-slate-200 rounded bg-slate-50 font-mono text-sm leading-relaxed"
              value={draft}
              onChange={e => setDraft(e.target.value)}
            />
            <div className="mt-4 flex gap-4">
              <button className="flex-1 bg-slate-200 text-gbg-navy py-3 rounded font-bold hover:bg-slate-300 transition">Als Entwurf speichern</button>
              <button className="flex-1 bg-green-500 text-white py-3 rounded font-bold hover:bg-green-600 transition">Publizieren</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
