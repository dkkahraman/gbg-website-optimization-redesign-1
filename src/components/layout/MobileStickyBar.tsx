import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, ArrowRight } from 'lucide-react';

export default function MobileStickyBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // Show after 30% scroll or a fixed amount
      if (scrollPosition > (documentHeight - windowHeight) * 0.3 || scrollPosition > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Also show after 3 seconds anyway
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
           initial={{ y: 100 }}
           animate={{ y: 0 }}
           exit={{ y: 100 }}
           className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-gbg-navy border-t-2 border-gbg-magenta h-16 px-4"
        >
          <div className="flex h-full items-center justify-between gap-2 max-w-md mx-auto">
            <a 
              href="tel:0403741850"
              className="flex flex-col items-center justify-center flex-1 py-1 text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              <Phone className="w-5 h-5 mb-0.5" />
              <span className="text-[10px] font-medium">Anrufen</span>
            </a>
            
            <a 
              href="/kontakt"
              className="flex flex-col items-center justify-center flex-1 py-1 text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              <Mail className="w-5 h-5 mb-0.5" />
              <span className="text-[10px] font-medium">Schreiben</span>
            </a>
            
            <a 
              href="/kontakt"
              className="flex items-center justify-center gap-1.5 flex-[1.5] h-[80%] bg-gbg-magenta text-white rounded-lg font-medium text-xs hover:bg-gbg-magenta-light transition-colors"
            >
              Einschätzung
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
