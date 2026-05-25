import { CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ScrollReveal from '../ScrollReveal';
import BranchenKacheln from './BranchenKacheln';

export interface BrancheData {
  id: string;
  name: string;
  heroHeadline: string;
  heroSubtext: string;
  wasMachtBesonders: {
    title: string;
    bullets: string[];
  };
  probleme: {
    title: string;
    description: string;
    items: {
      title: string;
      desc: string;
      color: string;
    }[];
  };
  loesung: {
    title: string;
    items: string[];
  };
  caseStudy: {
    title: string;
    ausgangslage: string;
    loesung: string;
    ergebnis: string;
  };
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}

export default function BrancheTemplate({ data }: { data: BrancheData }) {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative bg-gbg-navy pt-32 pb-24 flex items-center">
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.06]">
          <div className="absolute top-[20%] left-0 w-full h-[1px] bg-white transform -rotate-[5deg]" />
          <div className="absolute top-[40%] left-0 w-full h-[1px] bg-white transform -rotate-[5deg]" />
          <div className="absolute top-[60%] left-0 w-full h-[1px] bg-white transform -rotate-[5deg]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <div className="inline-block bg-white/10 px-4 py-2 rounded-full mb-6">
              <span className="text-white text-sm font-bold uppercase tracking-widest">
                bAV FÜR {data.name.toUpperCase()}
              </span>
            </div>
            
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">
              {data.heroHeadline}
            </h1>
            
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
              {data.heroSubtext}
            </p>
            
            <Link 
              to="/kontakt" 
              className="inline-flex items-center gap-2 bg-gbg-magenta text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-opacity-90 transition-all group shadow-lg"
            >
              Branchenspezifische Beratung anfragen
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* WAS MACHT BESONDERS */}
      <ScrollReveal>
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-gbg-navy mb-12 text-center">
              {data.wasMachtBesonders.title}
            </h2>
            <div className="grid gap-6">
              {data.wasMachtBesonders.bullets.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-4 p-6 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="w-8 h-8 rounded-full bg-gbg-navy/10 flex items-center justify-center shrink-0 mt-1">
                     <div className="w-3 h-3 rounded-full bg-gbg-navy" />
                  </div>
                  <p className="text-gbg-gray text-lg leading-relaxed">{bullet}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* TYPISCHE PROBLEME */}
      <ScrollReveal>
        <section className="bg-slate-50 py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-display text-3xl md:text-4xl text-gbg-navy font-bold mb-4">
                {data.probleme.title}
              </h2>
              <p className="text-gbg-gray text-lg">
                {data.probleme.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {data.probleme.items.map((prob, idx) => (
                <div key={idx} className={`bg-white p-8 rounded-xl shadow-sm border border-slate-200 border-l-[3px] ${prob.color} hover:shadow-md transition-shadow`}>
                   <h3 className="font-display font-bold text-xl text-gbg-navy mb-3">{prob.title}</h3>
                   <p className="text-gbg-gray leading-relaxed">
                     "{prob.desc}"
                   </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* LÖSUNG & CASE STUDY */}
      <ScrollReveal>
        <section className="py-24 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
              
              {/* LÖSUNG */}
              <div>
                <h2 className="font-display font-bold text-3xl md:text-4xl text-gbg-navy mb-8">
                  {data.loesung.title}
                </h2>
                <div className="space-y-4">
                  {data.loesung.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle2 className="w-6 h-6 text-gbg-magenta shrink-0" />
                      <span className="text-gbg-gray text-lg">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CASE STUDY */}
              <div className="bg-gbg-navy text-white p-8 lg:p-10 rounded-2xl relative overflow-hidden shadow-xl">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-gbg-violet/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                 <h3 className="font-bold text-gbg-violet-pale text-sm uppercase tracking-wider mb-6">
                   Anonymisierter Case
                 </h3>
                 <h4 className="font-display font-bold text-2xl mb-8">
                   {data.caseStudy.title}
                 </h4>
                 
                 <div className="space-y-6 relative z-10">
                   <div>
                     <div className="text-sm font-bold text-white/50 uppercase mb-1">Ausgangslage</div>
                     <p className="text-white/90 leading-relaxed">{data.caseStudy.ausgangslage}</p>
                   </div>
                   <div>
                     <div className="text-sm font-bold text-white/50 uppercase mb-1">Unsere Lösung</div>
                     <p className="text-white/90 leading-relaxed">{data.caseStudy.loesung}</p>
                   </div>
                   <div className="bg-white/10 p-4 rounded-lg mt-4">
                     <div className="font-bold text-gbg-magenta-pale mb-1">Ergebnis:</div>
                     <p className="text-white font-medium">{data.caseStudy.ergebnis}</p>
                   </div>
                 </div>
              </div>

            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* TESTIMONIAL */}
      <ScrollReveal>
        <section className="py-24 bg-gbg-violet-pale/30">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="font-display font-bold text-3xl text-gbg-navy mb-12">Das sagen {data.name}-Unternehmen</h2>
            <blockquote className="text-2xl md:text-3xl text-gbg-navy font-display italic leading-tight mb-8">
              "{data.testimonial.quote}"
            </blockquote>
            <div>
              <div className="font-bold text-gbg-navy text-lg">{data.testimonial.author}</div>
              <div className="text-gbg-gray">{data.testimonial.role}</div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* CTA BANNER */}
      <ScrollReveal direction="none">
        <section className="py-20 bg-gbg-navy">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-8 leading-tight">
              Sprechen Sie mit einem GBG-Berater,<br/> der {data.name} kennt.
            </h2>
            <Link 
              to="/kontakt" 
              className="inline-flex items-center gap-2 bg-gbg-magenta text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-opacity-90 transition-all shadow-lg hover:scale-105"
            >
              Jetzt kostenfreies Erstgespräch vereinbaren
            </Link>
          </div>
        </section>
      </ScrollReveal>

      {/* INTERNE VERLINKUNG */}
      <ScrollReveal>
        <BranchenKacheln currentId={data.id} />
      </ScrollReveal>
    </div>
  );
}
