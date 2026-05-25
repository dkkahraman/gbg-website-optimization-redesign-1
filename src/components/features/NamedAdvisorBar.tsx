import { Phone, ArrowRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NamedAdvisorBar() {
  return (
    <section className="bg-white border-l-[4px] border-l-gbg-magenta py-12 border-y border-y-gbg-gray-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Photo */}
          <div className="relative shrink-0">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-[3px] border-gbg-navy shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400" 
                alt="Mario Cornils" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            {/* Online Indicator */}
            <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
          </div>

          {/* Text Content */}
          <div className="flex-1 text-center md:text-left">
            <div className="text-xs font-bold text-gbg-violet uppercase tracking-wider mb-2">Ihr direkter Ansprechpartner bei GBG</div>
            <h3 className="font-display font-bold text-2xl text-gbg-navy mb-1">Mario Cornils</h3>
            <p className="text-sm text-gbg-gray mb-4">Dipl.-Hdl., Geschäftsführer · GBG Hamburg</p>
            <blockquote className="font-display italic text-lg lg:text-xl text-gbg-navy border-l-2 border-gbg-gray-light pl-4 py-1 mb-6 max-w-2xl mx-auto md:mx-0">
              "Seit über 35 Jahren berate ich mittelständische Unternehmen — persönlich, unabhängig und ohne Umwege."
            </blockquote>
          </div>

          {/* CTA & Contact */}
          <div className="flex flex-col items-center md:items-end gap-3 shrink-0">
            <a href="tel:+4940374185000" className="flex items-center gap-2 font-medium text-gbg-navy hover:text-gbg-magenta transition-colors">
              <Phone className="w-4 h-4" />
              <span>040 / 37 41 85 0</span>
            </a>
            <a href="mailto:info@gbg-consulting.de" className="flex items-center gap-2 font-medium text-gbg-gray hover:text-gbg-magenta transition-colors">
              <Mail className="w-4 h-4" />
              <span>info@gbg-consulting.de</span>
            </a>
            <Link 
              to="/kontakt" 
              className="mt-2 inline-flex items-center justify-center gap-2 bg-gbg-magenta text-white px-6 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all shadow-md group"
            >
              Jetzt direkt ansprechen
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
