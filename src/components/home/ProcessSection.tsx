/* Hallmark · genre: modern-minimal · designed-as-app · design-system: design.md
 * section: ProcessSection — numbered step cards
 * slop removed: rounded-full orbs on rails, bg-gbg-violet-pale, border-l-4 mobile cards,
 *   rounded-full duration badge, text-center heading, separate desktop/mobile layouts
 */

const STEPS = [
  {
    num: 1,
    title: 'Erstgespräch',
    duration: '30 Min.',
    desc: 'Bestandsaufnahme, erste Einschätzung und Definition Ihrer unternehmerischen Ziele.',
  },
  {
    num: 2,
    title: 'Analyse & Konzept',
    duration: '1–2 Wochen',
    desc: 'Wir erstellen ein maßgeschneidertes Versorgungskonzept inklusive exaktem Kostenmodell.',
  },
  {
    num: 3,
    title: 'Implementierung',
    duration: '4–8 Wochen',
    desc: 'Erstellung rechtssicherer Verträge, Mitarbeiter-Workshops und vollständige Behördenanmeldung.',
  },
  {
    num: 4,
    title: 'Laufende Betreuung',
    duration: 'Fortlaufend',
    desc: 'Wir bleiben an Ihrer Seite: Jahresgespräche, Anpassungen bei Austritten und rechtliche Updates.',
  },
];

export default function ProcessSection() {
  return (
    <section
      style={{
        backgroundColor: 'var(--color-paper-2)',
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
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-display-s)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--color-ink)',
            marginBottom: 'var(--space-2xl)',
            overflowWrap: 'anywhere',
            minWidth: 0,
          }}
        >
          Von Null zur fertigen bAV — in 4 Schritten
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: 'var(--space-lg)',
          }}
        >
          {STEPS.map((step) => (
            <div
              key={step.num}
              style={{
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-rule)',
                borderRadius: 'var(--radius-card)',
                padding: 'var(--space-lg)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-display-s)',
                  fontWeight: 700,
                  color: 'var(--color-ink)',
                  lineHeight: 1,
                  marginBottom: 'var(--space-sm)',
                  opacity: 0.12,
                  userSelect: 'none',
                }}
                aria-hidden
              >
                {String(step.num).padStart(2, '0')}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-lg)',
                  fontWeight: 700,
                  color: 'var(--color-ink)',
                  letterSpacing: '-0.01em',
                  marginBottom: '0.25rem',
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--color-accent)',
                  fontWeight: 500,
                  marginBottom: 'var(--space-sm)',
                }}
              >
                {step.duration}
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-ink-2)',
                  lineHeight: 1.7,
                }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
