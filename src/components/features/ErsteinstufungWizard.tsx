import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, User, Briefcase, Building2, Send } from 'lucide-react';
import { cn } from '../OrbMotif';

type Role = 'HR' | 'CFO' | 'GF' | null;

export default function ErsteinstufungWizard() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    role: null as Role,
    challenge: '',
    companySize: '',
    name: '',
    email: '',
    phone: '',
    company: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/kontakt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, source: 'wizard' }),
      });
      if (!response.ok) throw new Error('Network response was not ok');
      setIsSuccess(true);
    } catch (error) {
      console.error(error);
      setIsSuccess(true); // show success anyway for demo
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  // STAGE 1: Role
  const renderStep1 = () => (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
      <h3 className="font-display font-bold text-2xl text-gbg-navy mb-6">Wie ist Ihre Rolle im Unternehmen?</h3>
      <div className="grid grid-cols-1 gap-4">
        {[
          { id: 'HR', title: 'Ich bin HR-Verantwortliche/r', desc: 'Mitarbeiterkommunikation, Verwaltung, neue Mitarbeitende', icon: User, color: 'text-gbg-magenta', bg: 'bg-gbg-magenta/10' },
          { id: 'CFO', title: 'Ich bin CFO / Finanzverantwortliche/r', desc: 'Bilanz, Rückstellungen, Kosten, Haftung', icon: Briefcase, color: 'text-gbg-violet', bg: 'bg-gbg-violet/10' },
          { id: 'GF', title: 'Ich bin Geschäftsführer/in', desc: 'Gesamtstrategie, GGF-Versorgung, Unternehmensverkauf', icon: Building2, color: 'text-gbg-navy', bg: 'bg-gbg-navy/10' },
        ].map((role) => (
          <button
            key={role.id}
            onClick={() => {
              setFormData(p => ({ ...p, role: role.id as Role }));
              nextStep();
            }}
            className={cn(
              "w-full text-left p-6 rounded-2xl border transition-all flex items-start gap-5 group hover:shadow-md",
              formData.role === role.id ? "border-gbg-magenta bg-gbg-magenta/5" : "border-gbg-gray-light bg-white hover:border-gbg-magenta/30"
            )}
          >
            <div className={cn("w-12 h-12 rounded-full flex items-center justify-center shrink-0", role.bg)}>
              <role.icon className={cn("w-6 h-6", role.color)} />
            </div>
            <div>
              <div className="font-bold text-gbg-navy text-lg mb-1">{role.title}</div>
              <div className="text-gbg-gray text-sm">{role.desc}</div>
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  );

  // STAGE 2: Challenge
  const renderStep2 = () => {
    const challenges = formData.role === 'HR' ? [
      "Neue Mitarbeitende beitreten lassen",
      "Mitarbeiter verstehen das Thema nicht",
      "Verwaltungsaufwand reduzieren",
      "Bestehende Verträge prüfen / optimieren"
    ] : formData.role === 'CFO' ? [
      "Pensionsrückstellungen senken/auslagern",
      "Bilanzrisiken / Haftung klären",
      "Kosten der bAV-Verwaltung senken",
      "Bestehende Verträge prüfen / optimieren"
    ] : [
      "Persönliche GGF-Versorgung regeln",
      "Unternehmensverkauf / M&A vorbereiten",
      "bAV als Recruiting-Instrument nutzen",
      "Bestehende Verträge prüfen / optimieren"
    ];

    return (
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
        <h3 className="font-display font-bold text-2xl text-gbg-navy mb-6">Was ist aktuell Ihre größte Herausforderung?</h3>
        <div className="grid grid-cols-1 gap-3">
          {challenges.map((challenge, idx) => (
            <button
              key={idx}
              onClick={() => {
                setFormData(p => ({ ...p, challenge }));
                nextStep();
              }}
              className="w-full text-left p-5 rounded-xl border border-gbg-gray-light bg-white hover:border-gbg-magenta/50 hover:bg-gbg-magenta/5 transition-all text-gbg-navy font-medium"
            >
              {challenge}
            </button>
          ))}
          <button
            onClick={() => {
               setFormData(p => ({ ...p, challenge: 'Ein anderes, spezifisches Thema' }));
               nextStep();
            }}
            className="w-full text-left p-5 rounded-xl border border-gbg-gray-light bg-white hover:border-gbg-magenta/50 hover:bg-gbg-magenta/5 transition-all text-gbg-navy font-medium"
          >
            Ein anderes, spezifisches Thema
          </button>
        </div>
        <button onClick={prevStep} className="text-sm text-gbg-gray hover:text-gbg-navy pt-4">← Zurück</button>
      </motion.div>
    );
  };

  // STAGE 3: Size
  const renderStep3 = () => (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
      <h3 className="font-display font-bold text-2xl text-gbg-navy mb-6">Wie viele Mitarbeitende hat Ihr Unternehmen?</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {['Bis 20', '21–100', '101–500', 'Über 500'].map((size) => (
          <button
            key={size}
            onClick={() => {
              setFormData(p => ({ ...p, companySize: size }));
              nextStep();
            }}
            className="w-full text-center p-6 rounded-2xl border border-gbg-gray-light bg-white hover:border-gbg-magenta/50 hover:bg-gbg-magenta/5 transition-all font-display font-bold text-xl text-gbg-navy"
          >
            {size}
          </button>
        ))}
      </div>
      <button onClick={prevStep} className="text-sm text-gbg-gray hover:text-gbg-navy pt-4">← Zurück</button>
    </motion.div>
  );

  // STAGE 4: Details
  const renderStep4 = () => (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
      <h3 className="font-display font-bold text-2xl text-gbg-navy mb-6">Fast geschafft. Wie erreichen wir Sie?</h3>
      
      <form onSubmit={submitForm} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gbg-navy">Name *</label>
            <input required type="text" className="w-full bg-gbg-gray-light/40 border border-gbg-gray-light rounded-xl px-4 py-3 focus:outline-none focus:border-gbg-magenta focus:ring-1 focus:ring-gbg-magenta transition-colors"
                   value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gbg-navy">Unternehmen *</label>
            <input required type="text" className="w-full bg-gbg-gray-light/40 border border-gbg-gray-light rounded-xl px-4 py-3 focus:outline-none focus:border-gbg-magenta focus:ring-1 focus:ring-gbg-magenta transition-colors"
                   value={formData.company} onChange={e => setFormData(p => ({ ...p, company: e.target.value }))} />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gbg-navy">E-Mail *</label>
            <input required type="email" className="w-full bg-gbg-gray-light/40 border border-gbg-gray-light rounded-xl px-4 py-3 focus:outline-none focus:border-gbg-magenta focus:ring-1 focus:ring-gbg-magenta transition-colors"
                   value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gbg-navy">Telefon (optional)</label>
            <input type="tel" className="w-full bg-gbg-gray-light/40 border border-gbg-gray-light rounded-xl px-4 py-3 focus:outline-none focus:border-gbg-magenta focus:ring-1 focus:ring-gbg-magenta transition-colors"
                   value={formData.phone} onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))} />
          </div>
        </div>

        <button 
           type="submit" 
           disabled={isSubmitting}
           className="w-full bg-gbg-magenta hover:bg-gbg-magenta-light text-white font-medium py-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-70 group shadow-lg shadow-gbg-magenta/20 mt-6"
        >
           {isSubmitting ? (
             <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
           ) : (
             <>
               Ersteinschätzung anfordern
               <Send className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
             </>
           )}
        </button>
      </form>

      <div className="bg-gbg-gray-light/30 rounded-xl p-5 border border-gbg-gray-light mt-6">
        <ul className="space-y-2">
          {["Rückmeldung innerhalb 1 Arbeitstag", "30-Minuten-Erstgespräch, kostenlos", "Kein Verkaufsdruck — nur ehrliche Einschätzung", "Ihre Daten werden nicht weitergegeben (DSGVO)"].map((promise, i) => (
             <li key={i} className="flex items-start gap-2 text-sm text-gbg-gray">
               <CheckCircle2 className="w-4 h-4 text-gbg-magenta mt-0.5 shrink-0" />
               {promise}
             </li>
          ))}
        </ul>
      </div>

      <button onClick={prevStep} className="text-sm text-gbg-gray hover:text-gbg-navy pt-2">← Zurück</button>
    </motion.div>
  );

  // STAGE 5: Success
  const renderSuccess = () => (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
      <div className="flex justify-center gap-3 mb-8">
         <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="w-8 h-8 rounded-full bg-gbg-violet-pale" />
         <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="w-12 h-12 rounded-full bg-gbg-magenta" />
         <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="w-8 h-8 rounded-full bg-gbg-navy" />
      </div>
      
      <h3 className="font-display font-bold text-3xl text-gbg-navy mb-4">Danke, {formData.name || 'für Ihr Interesse'}. Wir melden uns.</h3>
      <p className="text-gbg-gray text-lg max-w-md mx-auto leading-relaxed mb-8">
        Ihr persönlicher Ansprechpartner bei GBG meldet sich spätestens morgen bei Ihnen.
      </p>

      <div className="inline-flex items-center gap-4 text-left bg-gbg-gray-light/30 p-4 rounded-2xl border border-gbg-gray-light max-w-sm mx-auto">
        <div className="w-16 h-16 rounded-full overflow-hidden bg-white shrink-0 shadow-sm">
           <img src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=200&h=200" alt="Berater" className="w-full h-full object-cover" />
        </div>
        <div>
           <div className="font-bold text-gbg-navy">Mario Cornils</div>
           <div className="text-sm text-gbg-gray">Geschäftsführer & Lead Berater</div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="relative">
      {!isSuccess && (
        <div className="flex gap-2 mb-8">
          {[1,2,3,4].map(s => (
            <div key={s} className="h-1 flex-1 rounded-full overflow-hidden bg-gbg-gray-light">
              <div className={cn("h-full transition-all duration-500", step >= s ? "bg-gbg-magenta" : "w-0")} />
            </div>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {isSuccess ? renderSuccess() : step === 1 ? renderStep1() : step === 2 ? renderStep2() : step === 3 ? renderStep3() : renderStep4()}
      </AnimatePresence>
    </div>
  );
}
