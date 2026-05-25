import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

// Placeholder bis echte CMS-Artikel aus Firestore kommen
export default function BlogArtikel() {
  const { slug } = useParams();

  return (
    <div className="pt-32 pb-24 max-w-3xl mx-auto px-6">
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 text-gbg-gray
             hover:text-gbg-navy mb-8 font-medium transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Zurück zum Blog
      </Link>

      <div className="bg-gbg-violet-pale/30 rounded-2xl p-12 text-center">
        <h1 className="font-display font-bold text-3xl text-gbg-navy mb-4">
          Dieser Artikel wird gerade vorbereitet.
        </h1>
        <p className="text-gbg-gray text-lg mb-8">
          Unser Redaktionsteam arbeitet an diesem Inhalt.
          Abonnieren Sie unseren Newsletter um informiert zu werden.
        </p>
        <Link
          to="/kontakt"
          className="inline-flex items-center gap-2 bg-gbg-magenta text-white
               px-6 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all"
        >
          Zur Beratung anfragen
        </Link>
      </div>
    </div>
  );
}
