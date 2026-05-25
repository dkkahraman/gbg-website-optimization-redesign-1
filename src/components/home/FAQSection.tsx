/* Hallmark · genre: modern-minimal · designed-as-app · design-system: design.md
 * section: FAQSection — accordion
 * slop removed: rounded-2xl accordion items, rounded-full color-dot indicator,
 *   border-gbg-magenta/30 active border, text-center max-w-3xl heading, bg-gbg-* classes
 */
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CALLOUT: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontSize: 'var(--text-sm)',
  fontStyle: 'italic',
  color: 'var(--color-ink-2)',
  borderLeft: '2px solid var(--color-accent)',
  paddingLeft: '0.75rem',
  lineHeight: 1.7,
};

const BODY_TEXT: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontSize: 'var(--text-sm)',
  color: 'var(--color-ink-2)',
  lineHeight: 1.7,
};

const BODY_BOLD: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontSize: 'var(--text-sm)',
  fontWeight: 700,
  color: 'var(--color-ink)',
  lineHeight: 1.7,
};

const FAQS = [
  {
    q: 'Muss ich als Arbeitgeber eine bAV anbieten?',
    a: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <p style={BODY_BOLD}>Ja, Sie müssen mindestens einen Weg zur Entgeltumwandlung ermöglichen.</p>
        <p style={BODY_TEXT}>
          Arbeitnehmer haben seit 2002 einen gesetzlichen Anspruch darauf (§1a BetrAVG). Sie sind
          nicht verpflichtet, die komplette bAV zu finanzieren, müssen aber den gesetzlichen
          Pflichtzuschuss von 15% bei Entgeltumwandlung leisten, sofern Sie
          Sozialversicherungsbeiträge einsparen.
        </p>
        <p style={CALLOUT}>
          Wenn Sie unsicher sind, ob Ihre aktuelle Regelung den gesetzlichen Anforderungen
          entspricht, klären wir das in einem 30-minütigen Erstgespräch.
        </p>
      </div>
    ),
  },
  {
    q: 'Was kostet die Einführung einer bAV?',
    a: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <p style={BODY_BOLD}>
          Die Kosten finanzieren sich in den meisten Fällen durch SV-Ersparnisse von selbst.
        </p>
        <p style={BODY_TEXT}>
          Es gibt keine Pauschalpreise, da die Lösung von der Mitarbeiterzahl und der Komplexität
          abhängt. Die Optimierung von Altverträgen und die Reduzierung von Lohnnebenkosten
          übersteigen meist unsere Beratungsgebühren nach kurzer Zeit.
        </p>
        <p style={CALLOUT}>
          Eine konkrete Kosten-Nutzen-Schätzung für Ihr Unternehmen berechnen wir gerne kostenlos
          für Sie.
        </p>
      </div>
    ),
  },
  {
    q: 'Welche steuerlichen Vorteile hat die bAV für Arbeitnehmer?',
    a: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <p style={BODY_BOLD}>
          Ihre Mitarbeiter sparen massiv Steuern und Sozialabgaben in der Ansparphase.
        </p>
        <p style={BODY_TEXT}>
          Bis zu 8 % der Beitragsbemessungsgrenze (BBG) sind steuerfrei einzahlbar, davon bis zu
          4 % sozialversicherungsfrei (Werte 2026). Das senkt das Bruttoeinkommen direkt, sodass
          vom eingesetzten Gehalt viel mehr im Topf landet als bei privatem Sparen aus dem Netto.
        </p>
        <p style={CALLOUT}>
          Wir stellen Ihnen Infomaterial zur Verfügung, das diese Vorteile für Ihre Mitarbeiter
          verständlich aufbereitet.
        </p>
      </div>
    ),
  },
  {
    q: 'Was passiert, wenn ein Mitarbeiter das Unternehmen verlässt?',
    a: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <p style={BODY_BOLD}>
          Das hängt vom Durchführungsweg ab, ist aber arbeitsrechtlich klar geregelt.
        </p>
        <p style={BODY_TEXT}>
          In der Regel kann der Mitarbeiter seinen Vertrag (z.B. Direktversicherung) privat
          fortführen, ruhend stellen oder der neue Arbeitgeber übernimmt den Vertrag (Portabilität).
          Für Sie als Arbeitgeber wird der Prozess mit einer sauberen Versorgungsordnung deutlich
          vereinfacht.
        </p>
        <p style={CALLOUT}>
          Falls Sie Probleme mit dem Übertrag von Altverträgen neuer Mitarbeiter haben, können wir
          diese Prozesse für Sie standardisieren.
        </p>
      </div>
    ),
  },
  {
    q: 'Wie unterscheidet sich GBG von einem klassischen Makler?',
    a: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <p style={BODY_BOLD}>
          Wir verkaufen keine Produkte, sondern lösen juristische und bilanzielle Probleme.
        </p>
        <p style={BODY_TEXT}>
          Als spezialisiertes Beratungshaus (seit 1989) liegt unser Fokus auf der
          haftungssicheren Konzeption, der Sanierung von Altlasten und der Erstellung
          versicherungsmathematischer Gutachten. Wir agieren als verlängerte Werkbank für Ihre
          Personal- oder Finanzabteilung.
        </p>
        <p style={CALLOUT}>
          Erleben Sie den Unterschied in unserer Beratungstiefe bei einer kostenlosen
          Ersteinschätzung.
        </p>
      </div>
    ),
  },
  {
    q: 'Wie lange dauert die Einführung oder Sanierung?',
    a: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <p style={BODY_BOLD}>Rechnen Sie im Durchschnitt mit 4 bis 8 Wochen bis zum Abschluss.</p>
        <p style={BODY_TEXT}>
          Der genaue Zeitrahmen hängt von der Dringlichkeit und der Datenqualität Ihrer bestehenden
          Verträge ab. Wir übernehmen dabei den gesamten administrativen Teil, filtern veraltete
          Tarife heraus und erstellen rechtssichere Versorgungsordnungen.
        </p>
        <p style={CALLOUT}>
          Wenn Sie einen konkreten Stichtag vor Augen haben, stimmen wir unseren Projektplan genau
          darauf ab.
        </p>
      </div>
    ),
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      style={{
        backgroundColor: 'var(--color-surface)',
        paddingTop: 'var(--space-3xl)',
        paddingBottom: 'var(--space-3xl)',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 var(--space-lg)',
        }}
      >
        {/* Section heading — left-aligned, asymmetric */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 'var(--space-2xl)',
            marginBottom: 'var(--space-2xl)',
            alignItems: 'end',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-display-s)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: 'var(--color-ink)',
              overflowWrap: 'anywhere',
              minWidth: 0,
            }}
          >
            Häufige Fragen
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-md)',
              color: 'var(--color-ink-2)',
              lineHeight: 1.7,
            }}
          >
            Klartext statt Fachjargon. Die wichtigsten Antworten rund um die bAV.
          </p>
        </div>

        {/* Accordion grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
            gap: 'var(--space-sm)',
          }}
        >
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                style={{
                  border: `1px solid ${isOpen ? 'var(--color-accent)' : 'var(--color-rule)'}`,
                  borderRadius: 'var(--radius-card)',
                  overflow: 'hidden',
                  backgroundColor: isOpen ? 'var(--color-paper-2)' : 'var(--color-surface)',
                  transition: `border-color var(--dur-short) var(--ease-out), background-color var(--dur-short) var(--ease-out)`,
                }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: 'var(--space-lg)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 'var(--space-md)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                  aria-expanded={isOpen}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: 'var(--text-md)',
                      color: 'var(--color-ink)',
                      lineHeight: 1.35,
                    }}
                  >
                    {faq.q}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-lg)',
                      fontWeight: 400,
                      color: isOpen ? 'var(--color-accent)' : 'var(--color-ink-3)',
                      flexShrink: 0,
                      lineHeight: 1,
                      marginTop: '0.15em',
                      transition: `color var(--dur-short) var(--ease-out)`,
                    }}
                    aria-hidden
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div
                        style={{
                          padding: '0 var(--space-lg) var(--space-lg)',
                        }}
                      >
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
