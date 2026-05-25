import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Mail, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gbg-navy py-20 px-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#gridPattern)" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10 w-full">
        <div className="text-gbg-magenta font-bold uppercase tracking-widest text-sm mb-4">404 Fehler</div>
        <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-12">
          Diese Seite haben wir<br />leider nicht gefunden.
        </h1>

        {/* Searching Animation */}
        <div className="flex justify-center items-center gap-6 mb-16 h-12">
          <motion.div 
            className="w-4 h-4 rounded-full bg-white/20"
          />
          <motion.div 
            className="w-5 h-5 rounded-full bg-gbg-magenta"
            animate={{ x: [-40, 40, -40] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="w-4 h-4 rounded-full bg-white/20"
          />
        </div>

        <p className="text-xl text-white/70 mb-12">
          Aber wir helfen Ihnen gerne weiter. Wohin möchten Sie?
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 text-left">
          <Link to="/" className="bg-white/5 hover:bg-white/10 border border-white/10 p-6 rounded-2xl transition-colors group">
            <div className="font-bold text-white mb-2 group-hover:text-gbg-magenta transition-colors">Zur Homepage</div>
            <p className="text-sm text-white/60">Zurück zum Start</p>
          </Link>
          <Link to="/leistungen" className="bg-white/5 hover:bg-white/10 border border-white/10 p-6 rounded-2xl transition-colors group">
            <div className="font-bold text-white mb-2 group-hover:text-gbg-magenta transition-colors">Leistungen</div>
            <p className="text-sm text-white/60">Unsere bAV-Konzepte</p>
          </Link>
          <Link to="/bav-check" className="bg-white/5 hover:bg-white/10 border border-white/10 p-6 rounded-2xl transition-colors group">
            <div className="font-bold text-white mb-2 group-hover:text-gbg-magenta transition-colors">bAV-Check</div>
            <p className="text-sm text-white/60">Kostenlose Einschätzung</p>
          </Link>
        </div>

        <Link to="/kontakt" className="inline-flex items-center gap-2 bg-gbg-magenta text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition-all shadow-lg hover:scale-105 mb-16">
          Direkt beraten lassen <ArrowRight className="w-5 h-5" />
        </Link>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-white/50 text-sm">
          <a href="tel:+4940374185000" className="hover:text-white transition-colors flex items-center gap-2"><Phone className="w-4 h-4" /> 040 / 37 41 85 0</a>
          <a href="mailto:info@gbg-consulting.de" className="hover:text-white transition-colors flex items-center gap-2"><Mail className="w-4 h-4" /> info@gbg-consulting.de</a>
        </div>
      </div>
    </div>
  );
}
