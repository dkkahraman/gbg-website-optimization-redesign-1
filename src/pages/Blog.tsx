import { Link } from 'react-router-dom';

const generateSlug = (title: string) =>
  title.toLowerCase()
    .replace(/[äöüÄÖÜß]/g, c => ({'ä':'ae','ö':'oe','ü':'ue',
      'Ä':'ae','Ö':'oe','Ü':'ue','ß':'ss'}[c] || c))
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export default function Blog() {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="font-display font-bold text-4xl md:text-5xl text-gbg-navy mb-6">
          Blickpunkt bAV
        </h1>
        <p className="text-gbg-gray text-lg leading-relaxed">
          Aktuelle Urteile, Gesetzesänderungen und tiefe Einblicke aus der Praxis. Hier teilen wir unser Wissen mit Ihnen.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            title: "Das neue Betriebsrentenstärkungsgesetz (BRSG II) – Was Arbeitgeber jetzt wissen müssen",
            category: "Gesetzgebung",
            date: "15. Mai 2026",
            excerpt: "Die neuen Regelungen zur bAV sind in Kraft getreten. Welche Pflichten kommen auf Sie zu und welche neuen Fördermöglichkeiten gibt es?"
          },
          {
            title: "Pensionszusagen sanieren: So retten Sie Ihre Bilanz",
            category: "GGF-Versorgung",
            date: "02. April 2026",
            excerpt: "Veraltete Pensionszusagen an Gesellschafter-Geschäftsführer sind oft eine tickende Zeitbombe für die Unternehmensnachfolge. Ein Leitfaden zur Auslagerung."
          },
          {
            title: "Arbeitgeberhaftung in der bAV vermeiden",
            category: "Recht & Haftung",
            date: "28. Februar 2026",
            excerpt: "Immer wieder werden Arbeitgeber vom Arbeitsgericht zu Zahlungen verurteilt, weil sie Aufklärungspflichten verletzt haben. So schützen Sie sich."
          }
        ].map((post, idx) => (
          <div key={idx} className="bg-white border border-gbg-gray-light rounded-2xl overflow-hidden hover:shadow-lg transition-all group flex flex-col">
            <div className="h-48 bg-gbg-violet-pale/50 flex items-center justify-center relative overflow-hidden">
               <div className="absolute inset-0 bg-gbg-navy/5 mix-blend-multiply group-hover:opacity-0 transition-opacity" />
               <div className="w-16 h-16 rounded-full bg-white/40 flex items-center justify-center backdrop-blur-sm">
                 <div className="w-4 h-4 rounded-full bg-gbg-magenta" />
               </div>
            </div>
            <div className="p-8 flex flex-col flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-bold text-gbg-magenta uppercase tracking-wider">{post.category}</span>
                <span className="text-xs text-gbg-gray">{post.date}</span>
              </div>
              <h3 className="font-display font-bold text-xl text-gbg-navy mb-4 group-hover:text-gbg-magenta transition-colors">
                {post.title}
              </h3>
              <p className="text-gbg-gray text-sm leading-relaxed mb-6 flex-1">
                {post.excerpt}
              </p>
              <Link to={`/blog/${generateSlug(post.title)}`} className="font-medium text-gbg-navy group-hover:text-gbg-magenta transition-colors inline-flex items-center gap-1">
                Artikel lesen <span>→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
