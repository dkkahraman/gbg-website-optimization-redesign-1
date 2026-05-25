/* Hallmark · genre: modern-minimal · designed-as-app · design-system: design.md
 * component: RisikoScanner — 5-question bAV risk quiz with lead capture
 * slop removed: rounded-full bullet dots, staggered x-slide motion, rounded-full + hover:scale-105
 *   + shadow-lg start button, text-center headings, animate-pulse rounded-full status orb,
 *   rounded-3xl shadow-lg result card, rounded-2xl shadow-xl submitted card,
 *   rounded-xl bg-slate-50 summary rows, rounded-full h-2 progress bar + tracking orb,
 *   rounded-full fake-radio answer indicators, x-slide question transition,
 *   bg-gbg-* / text-gbg-* / bg-slate-* classes
 */
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

type Score = 0 | 1 | 2;

interface Question {
  id: string;
  title: string;
  options: { label: string; score: Score; intern: string }[];
}

const QUESTIONS: Question[] = [
  {
    id: 'versorgungsordnung',
    title: 'Haben Sie eine schriftliche Versorgungsordnung?',
    options: [
      { label: 'Ja, aktuell und schriftlich dokumentiert', score: 2, intern: 'A' },
      { label: 'Ja, aber älter als 3 Jahre / nicht aktualisiert', score: 1, intern: 'B' },
      { label: 'Nein, nur mündliche Zusagen', score: 0, intern: 'C' },
      { label: 'Ich bin nicht sicher', score: 0, intern: 'D' },
    ],
  },
  {
    id: 'rechtspruefung',
    title: 'Wann wurde Ihre bAV zuletzt auf Rechtssicherheit geprüft?',
    options: [
      { label: 'In den letzten 12 Monaten', score: 2, intern: 'A' },
      { label: 'Vor 1 bis 3 Jahren', score: 1, intern: 'B' },
      { label: 'Vor mehr als 3 Jahren', score: 0, intern: 'C' },
      { label: 'Noch nie geprüft', score: 0, intern: 'D' },
    ],
  },
  {
    id: 'steuerrahmen',
    title:
      'Nutzen Sie den vollen steuerfreien Dotierungsrahmen nach §3 Nr. 63 EStG (aktuell € 7.728/Jahr)?',
    options: [
      { label: 'Ja, wir schöpfen den Rahmen aus', score: 2, intern: 'A' },
      { label: 'Teilweise', score: 1, intern: 'B' },
      { label: 'Nein / weiß ich nicht', score: 0, intern: 'C' },
    ],
  },
  {
    id: 'beteiligung',
    title: 'Wie hoch ist die Beteiligung Ihrer Mitarbeitenden an der bAV schätzungsweise?',
    options: [
      { label: 'Über 60 %', score: 2, intern: 'A' },
      { label: '30 bis 60 %', score: 1, intern: 'B' },
      { label: 'Unter 30 %', score: 0, intern: 'C' },
      { label: 'Nicht bekannt', score: 0, intern: 'D' },
    ],
  },
  {
    id: 'ggf',
    title:
      'Haben Sie Gesellschafter-Geschäftsführer mit Pensionszusagen in Ihrem Unternehmen?',
    options: [
      { label: 'Nein', score: 2, intern: 'A' },
      { label: 'Ja, aktuell und steuerlich geprüft', score: 2, intern: 'B' },
      { label: 'Ja, aber zuletzt vor über 2 Jahren geprüft', score: 0, intern: 'C' },
      { label: 'Bin nicht sicher', score: 0, intern: 'D' },
    ],
  },
];

const CHECKS = [
  'Rechtssicherheit Ihrer Versorgungsordnung',
  'Steueroptimierung und Beitragsgrenzen',
  'Mitarbeiterbeteiligung und Kommunikation',
];

const SUMMARY_ROWS = [
  { label: 'Versorgungsordnung', key: 'versorgungsordnung' },
  { label: 'Steueroptimierung', key: 'steuerrahmen' },
  { label: 'Mitarbeiterbeteiligung', key: 'beteiligung' },
];

const DISCLAIMERS = [
  'Rückmeldung innerhalb 1 Arbeitstag',
  'Kostenlos und unverbindlich',
  'Kein Verkaufsgespräch — nur ehrliche Einschätzung',
];

function getStatus(score: number) {
  if (score < 6)
    return {
      label: 'ROT',
      color: 'oklch(52% 0.220 15)',
      headline: 'Ihre bAV braucht dringend Aufmerksamkeit',
      subtext:
        'Mehrere kritische Punkte deuten auf Haftungsrisiken und verpasstes Steuerpotenzial hin. GBG empfiehlt ein sofortiges Gespräch.',
      cta: 'Sofort Termin vereinbaren',
    };
  if (score < 10)
    return {
      label: 'GELB',
      color: 'oklch(65% 0.160 75)',
      headline: 'Ihre bAV hat Optimierungspotenzial',
      subtext:
        'Einzelne Bereiche zeigen Handlungsbedarf. GBG empfiehlt eine gezielte Analyse — bevor daraus ein echtes Problem wird.',
      cta: 'Analyse anfragen',
    };
  return {
    label: 'GRÜN',
    color: 'oklch(58% 0.190 142)',
    headline: 'Ihre bAV ist gut aufgestellt',
    subtext:
      'Ihr System wirkt solide. Trotzdem lohnt sich eine unabhängige Jahresprüfung — die Gesetzgebung ändert sich regelmäßig.',
    cta: 'Jahresprüfung anfragen',
  };
}

const INPUT_BASE: React.CSSProperties = {
  width: '100%',
  fontFamily: 'var(--font-body)',
  fontSize: 'var(--text-sm)',
  color: 'var(--color-ink)',
  backgroundColor: 'var(--color-paper-2)',
  border: '1px solid var(--color-rule)',
  borderRadius: 'var(--radius-input)',
  padding: '0.75rem 1rem',
  boxSizing: 'border-box',
  transition: `border-color var(--dur-short) var(--ease-out)`,
};

export default function RisikoScanner() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, { score: Score; intern: string }>>({});
  const [leadData, setLeadData] = useState({ name: '', company: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleStart = () => setStep(1);

  const handleAnswer = (questionId: string, option: { score: Score; intern: string }) => {
    const newAnswers = { ...answers, [questionId]: option };
    setAnswers(newAnswers);
    setStep(step < QUESTIONS.length ? step + 1 : QUESTIONS.length + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else if (step === 1) setStep(0);
  };

  const currentQuestion = QUESTIONS[step - 1];
  const totalScore = Object.values(answers).reduce((sum, a) => sum + a.score, 0);
  const status = getStatus(totalScore);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Lead:', { ...leadData, score: totalScore, status: status.label, answers });
    setSubmitted(true);
  };

  // ─── START ───────────────────────────────────────────────────────────────────
  if (step === 0) {
    return (
      <div
        style={{
          backgroundColor: 'var(--color-ink)',
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          paddingTop: 'var(--space-4xl)',
          paddingBottom: 'var(--space-3xl)',
        }}
      >
        <div
          style={{
            maxWidth: '1280px',
            width: '100%',
            margin: '0 auto',
            padding: '0 var(--space-lg)',
          }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            style={{ maxWidth: '640px' }}
          >
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                letterSpacing: '0.10em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
                marginBottom: 'var(--space-sm)',
              }}
            >
              bAV-Risikocheck
            </p>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-display)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'var(--color-paper)',
                lineHeight: 1.15,
                marginBottom: 'var(--space-md)',
                overflowWrap: 'anywhere',
                minWidth: 0,
              }}
            >
              Wie sicher ist Ihre betriebliche Altersversorgung?
            </h1>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-md)',
                color: 'oklch(98% 0.004 264 / 0.65)',
                lineHeight: 1.7,
                marginBottom: 'var(--space-xl)',
              }}
            >
              5 Fragen. 3 Minuten. Klares Ergebnis. GBG analysiert Ihre Antworten und zeigt Ihnen,
              wo Handlungsbedarf besteht — kostenlos.
            </p>

            {/* Scope list — accent dash, no rounded-full dots */}
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-xs)',
                marginBottom: 'var(--space-xl)',
              }}
            >
              {CHECKS.map((item, i) => (
                <li
                  key={i}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-sm)' }}
                >
                  <span
                    style={{
                      color: 'var(--color-accent)',
                      fontWeight: 700,
                      fontSize: 'var(--text-md)',
                      lineHeight: 1.5,
                      flexShrink: 0,
                      userSelect: 'none',
                    }}
                    aria-hidden
                  >
                    —
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-sm)',
                      color: 'oklch(98% 0.004 264 / 0.80)',
                      lineHeight: 1.6,
                    }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <button
              onClick={handleStart}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-md)',
                fontWeight: 500,
                color: 'var(--color-accent-ink)',
                backgroundColor: 'var(--color-accent)',
                padding: '0.875rem 2rem',
                borderRadius: 'var(--radius-pill)',
                border: 'none',
                cursor: 'pointer',
                transition: `background-color var(--dur-short) var(--ease-out)`,
                marginBottom: 'var(--space-md)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = 'oklch(58% 0.200 5)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-accent)';
              }}
            >
              Check starten
              <ArrowRight style={{ width: '18px', height: '18px' }} />
            </button>

            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-xs)',
                color: 'oklch(98% 0.004 264 / 0.40)',
              }}
            >
              Kein Login, keine Pflichtfelder für den Check — sofortiges Ergebnis
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  // ─── RESULT ───────────────────────────────────────────────────────────────────
  if (step > QUESTIONS.length) {
    if (submitted) {
      return (
        <div
          style={{
            backgroundColor: 'var(--color-paper-2)',
            minHeight: '70vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--space-3xl) var(--space-lg)',
          }}
        >
          <div
            style={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-rule)',
              borderRadius: 'var(--radius-card)',
              padding: 'var(--space-2xl)',
              maxWidth: '440px',
              width: '100%',
              textAlign: 'center',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-xl)',
                color: 'oklch(58% 0.190 142)',
                fontWeight: 700,
                marginBottom: 'var(--space-md)',
              }}
            >
              ✓
            </p>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'var(--text-display-s)',
                color: 'var(--color-ink)',
                marginBottom: 'var(--space-sm)',
                overflowWrap: 'anywhere',
                minWidth: 0,
              }}
            >
              Vielen Dank!
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                color: 'var(--color-ink-2)',
                lineHeight: 1.7,
                marginBottom: 'var(--space-xl)',
              }}
            >
              Wir haben Ihre Daten erhalten. Ein Berater wird sich in Kürze bei Ihnen melden.
            </p>
            <Link
              to="/"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                fontWeight: 500,
                color: 'var(--color-ink-2)',
                textDecoration: 'none',
              }}
            >
              Zurück zur Startseite
            </Link>
          </div>
        </div>
      );
    }

    return (
      <div
        style={{
          backgroundColor: 'var(--color-paper-2)',
          minHeight: '100vh',
          paddingTop: 'var(--space-3xl)',
          paddingBottom: 'var(--space-3xl)',
          paddingLeft: 'var(--space-lg)',
          paddingRight: 'var(--space-lg)',
        }}
      >
        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          <div
            style={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-rule)',
              borderRadius: 'var(--radius-card)',
              padding: 'var(--space-xl)',
            }}
          >
            {/* Status indicator — colored label + 2px rule, no pulsing orb */}
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-xs)',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: status.color,
                marginBottom: 'var(--space-xs)',
              }}
            >
              Status: {status.label}
            </p>
            <div
              style={{
                width: '2.5rem',
                height: '2px',
                backgroundColor: status.color,
                marginBottom: 'var(--space-lg)',
              }}
            />
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-display-s)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'var(--color-ink)',
                lineHeight: 1.2,
                marginBottom: 'var(--space-sm)',
                overflowWrap: 'anywhere',
                minWidth: 0,
              }}
            >
              {status.headline}
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-md)',
                color: 'var(--color-ink-2)',
                lineHeight: 1.7,
                marginBottom: 'var(--space-xl)',
              }}
            >
              {status.subtext}
            </p>

            {/* Score summary — rule-separated rows, no rounded-xl bg-slate-50 */}
            <div
              style={{
                borderTop: '1px solid var(--color-rule)',
                marginBottom: 'var(--space-xl)',
              }}
            >
              {SUMMARY_ROWS.map((row) => (
                <div
                  key={row.key}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: 'var(--space-sm) 0',
                    borderBottom: '1px solid var(--color-rule)',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-sm)',
                      fontWeight: 500,
                      color: 'var(--color-ink)',
                    }}
                  >
                    {row.label}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-sm)',
                      fontWeight: 600,
                      color:
                        (answers[row.key]?.score ?? 0) > 0
                          ? 'oklch(58% 0.190 142)'
                          : 'oklch(52% 0.220 15)',
                    }}
                  >
                    {(answers[row.key]?.score ?? 0) > 0 ? '✔ Geprüft' : '⚠ Handlungsbedarf'}
                  </span>
                </div>
              ))}
            </div>

            {/* Lead capture */}
            <div
              style={{
                borderTop: '1px solid var(--color-rule)',
                paddingTop: 'var(--space-xl)',
              }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 'var(--text-lg)',
                  color: 'var(--color-ink)',
                  lineHeight: 1.3,
                  marginBottom: 'var(--space-lg)',
                  overflowWrap: 'anywhere',
                  minWidth: 0,
                }}
              >
                Ergebnis per E-Mail erhalten + persönliche Einschätzung von GBG
              </h3>

              <form
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}
              >
                <input
                  type="text"
                  placeholder="Name"
                  value={leadData.name}
                  onChange={(e) => setLeadData({ ...leadData, name: e.target.value })}
                  style={INPUT_BASE}
                  onFocus={(e) => {
                    (e.currentTarget as HTMLInputElement).style.borderColor = 'var(--color-focus)';
                  }}
                  onBlur={(e) => {
                    (e.currentTarget as HTMLInputElement).style.borderColor = 'var(--color-rule)';
                  }}
                />
                <input
                  type="text"
                  placeholder="Unternehmen"
                  value={leadData.company}
                  onChange={(e) => setLeadData({ ...leadData, company: e.target.value })}
                  style={INPUT_BASE}
                  onFocus={(e) => {
                    (e.currentTarget as HTMLInputElement).style.borderColor = 'var(--color-focus)';
                  }}
                  onBlur={(e) => {
                    (e.currentTarget as HTMLInputElement).style.borderColor = 'var(--color-rule)';
                  }}
                />
                <input
                  type="email"
                  required
                  placeholder="E-Mail (Pflichtfeld)"
                  value={leadData.email}
                  onChange={(e) => setLeadData({ ...leadData, email: e.target.value })}
                  style={INPUT_BASE}
                  onFocus={(e) => {
                    (e.currentTarget as HTMLInputElement).style.borderColor = 'var(--color-focus)';
                  }}
                  onBlur={(e) => {
                    (e.currentTarget as HTMLInputElement).style.borderColor = 'var(--color-rule)';
                  }}
                />
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-md)',
                    fontWeight: 500,
                    color: 'var(--color-accent-ink)',
                    backgroundColor: 'var(--color-accent)',
                    border: 'none',
                    borderRadius: 'var(--radius-pill)',
                    padding: '0.875rem',
                    cursor: 'pointer',
                    marginTop: 'var(--space-xs)',
                    transition: `background-color var(--dur-short) var(--ease-out)`,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = 'oklch(58% 0.200 5)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-accent)';
                  }}
                >
                  {status.cta}
                </button>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem',
                    marginTop: 'var(--space-xs)',
                  }}
                >
                  {DISCLAIMERS.map((line, i) => (
                    <p
                      key={i}
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 'var(--text-xs)',
                        color: 'var(--color-ink-3)',
                      }}
                    >
                      ✓ {line}
                    </p>
                  ))}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─── QUESTIONS ────────────────────────────────────────────────────────────────
  return (
    <div
      style={{
        backgroundColor: 'var(--color-paper-2)',
        minHeight: '100vh',
        paddingTop: 'var(--space-4xl)',
        paddingBottom: 'var(--space-3xl)',
        paddingLeft: 'var(--space-lg)',
        paddingRight: 'var(--space-lg)',
      }}
    >
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        {/* Progress header */}
        <div style={{ marginBottom: 'var(--space-2xl)' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 'var(--space-sm)',
            }}
          >
            <button
              onClick={handleBack}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.375rem',
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                fontWeight: 500,
                color: 'var(--color-ink-2)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                transition: `color var(--dur-short) var(--ease-out)`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = 'var(--color-ink)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = 'var(--color-ink-2)';
              }}
            >
              <ArrowLeft style={{ width: '14px', height: '14px' }} />
              Zurück
            </button>
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                fontWeight: 500,
                color: 'var(--color-ink-3)',
              }}
            >
              Frage {step} von {QUESTIONS.length}
            </span>
          </div>

          {/* Progress bar — flat 2px rule, no rounded-full, no tracking orb */}
          <div style={{ height: '2px', width: '100%', backgroundColor: 'var(--color-rule)' }}>
            <motion.div
              style={{ height: '100%', backgroundColor: 'var(--color-ink)' }}
              initial={{ width: `${((step - 1) / QUESTIONS.length) * 100}%` }}
              animate={{ width: `${(step / QUESTIONS.length) * 100}%` }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        {/* Question + answers — fade only, no x-slide */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-display-s)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'var(--color-ink)',
                lineHeight: 1.25,
                marginBottom: 'var(--space-xl)',
                overflowWrap: 'anywhere',
                minWidth: 0,
              }}
            >
              {currentQuestion.title}
            </h2>

            {/* Answer buttons — no fake radio circles */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() =>
                    handleAnswer(currentQuestion.id, {
                      score: option.score,
                      intern: option.intern,
                    })
                  }
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: 'var(--space-md) var(--space-lg)',
                    backgroundColor: 'var(--color-surface)',
                    border: '1px solid var(--color-rule)',
                    borderRadius: 'var(--radius-card)',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-md)',
                    fontWeight: 500,
                    color: 'var(--color-ink)',
                    transition: `border-color var(--dur-short) var(--ease-out), background-color var(--dur-short) var(--ease-out)`,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-accent)';
                    (e.currentTarget as HTMLElement).style.backgroundColor =
                      'var(--color-paper-2)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-rule)';
                    (e.currentTarget as HTMLElement).style.backgroundColor =
                      'var(--color-surface)';
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
