import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

type ConsentState = 'essential' | 'all' | null;

// Globale Hilfsfunktion — von anderen Komponenten nutzbar
export function hasAnalyticsConsent(): boolean {
  return localStorage.getItem('gbg_cookie_consent') === 'all';
}

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('gbg_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
    // GA4 + Clarity nur laden wenn "all" gesetzt
    if (consent === 'all') loadAnalytics();
  }, []);

  const acceptEssential = () => {
    localStorage.setItem('gbg_cookie_consent', 'essential');
    setIsVisible(false);
    // Analytics NICHT laden
  };

  const acceptAll = () => {
    localStorage.setItem('gbg_cookie_consent', 'all');
    setIsVisible(false);
    loadAnalytics();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 200, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 200, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6"
        >
          <div className="max-w-4xl mx-auto bg-gbg-navy text-white rounded-2xl
               shadow-2xl flex flex-col md:flex-row items-center
               justify-between gap-6 p-6 overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gbg-magenta" />
            <div className="flex-1">
              <h3 className="font-display font-bold text-lg mb-2">
                Wir verwenden Cookies
              </h3>
              <p className="text-white/70 text-sm">
                Essenzielle Cookies sind für den Betrieb notwendig.
                Analytische Cookies (Google Analytics, Microsoft Clarity)
                helfen uns, die Seite zu verbessern — nur mit Ihrer Zustimmung.
                Mehr in unserer{' '}
                <Link to="/datenschutz" className="underline hover:text-white">
                  Datenschutzerklärung
                </Link>.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                onClick={acceptEssential}
                className="border border-white/20 hover:bg-white/10 text-white
                     px-6 py-2.5 rounded-full font-medium text-sm transition-colors"
              >
                Nur Essenzielle
              </button>
              <button
                onClick={acceptAll}
                className="bg-gbg-magenta hover:bg-gbg-magenta-light text-white
                     px-6 py-2.5 rounded-full font-medium text-sm transition-colors"
              >
                Alle akzeptieren
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Analytics nur nach Consent laden
function loadAnalytics() {
  const gaId = import.meta.env.VITE_GA_ID;
  if (gaId && !document.getElementById('ga-script')) {
    const script = document.createElement('script');
    script.id = 'ga-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(script);
    script.onload = () => {
      (window as any).dataLayer = (window as any).dataLayer || [];
      function gtag(...args: any[]) { (window as any).dataLayer.push(args); }
      gtag('js', new Date());
      gtag('config', gaId, { anonymize_ip: true });
    };
  }
}

