/* Hallmark · genre: modern-minimal · designed-as-app · design-system: design.md
 * section: TestimonialSection — proof cards
 * slop removed: OrbRating (5 magenta rounded-full dots), border-l-[4px] cards,
 *   rounded-3xl, shadow-lg glow, text-center heading
 */

const TESTIMONIALS = [
  {
    problem:
      'Die bAV-Beteiligungsquote der Mitarbeiter lag bei mageren 15%. Das System war zu kompliziert und wirkte nicht als Mitarbeiter-Benefit.',
    solution:
      'GBG hat ein 3-stufiges Erlebniskonzept eingeführt. Die Beteiligungsquote ist auf stabile 68% gestiegen, während unser HR-Aufwand um ca. 5h/Woche gesunken ist.',
    author: 'Michael T.',
    title: 'CFO',
    company: 'Logistikunternehmen (180 MA)',
  },
  {
    problem:
      'Wir hatten 14 verschiedene Alt-Tarife von unterschiedlichen Versicherungen. Ein massives arbeitsrechtliches Haftungsrisiko für uns.',
    solution:
      'Die GBG-Experten haben unseren gesamten Bestand juristisch geprüft, unrentable Verträge stillgelegt und alles in eine rechtssichere Versorgungsordnung überführt.',
    author: 'Sarah W.',
    title: 'HR-Leiterin',
    company: 'Handelsunternehmen (65 MA)',
  },
  {
    problem:
      'Veraltete Pensionszusagen an den Geschäftsführer blockierten die Vorbereitung für einen geplanten Unternehmensverkauf.',
    solution:
      'GBG lieferte nicht nur die mathematischen Gutachten, sondern ein klares Auslagerungs-Konzept, das unsere Bilanz bereinigt und den M&A-Prozess ermöglicht hat.',
    author: 'Dr. Thomas H.',
    title: 'Geschäftsführer',
    company: 'Beratungshaus (12 MA)',
  },
];

export default function TestimonialSection() {
  return (
    <section
      style={{
        backgroundColor: 'var(--color-surface)',
        borderTop: '1px solid var(--color-rule)',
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
          Aus der Praxis: Echte Probleme, echte Lösungen
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 'var(--space-lg)',
          }}
        >
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: 'var(--color-paper-2)',
                border: '1px solid var(--color-rule)',
                borderRadius: 'var(--radius-card)',
                padding: 'var(--space-lg)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Stars — text characters, not dot circles */}
              <div
                style={{
                  color: 'var(--color-accent)',
                  fontSize: '0.875rem',
                  letterSpacing: '0.15em',
                  marginBottom: 'var(--space-md)',
                  userSelect: 'none',
                }}
                aria-label="5 von 5 Sternen"
              >
                ★★★★★
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-md)',
                  marginBottom: 'var(--space-lg)',
                  flexGrow: 1,
                }}
              >
                <div>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'var(--color-ink-3)',
                      marginBottom: '0.375rem',
                    }}
                  >
                    Das Problem
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-sm)',
                      color: 'var(--color-ink-2)',
                      fontStyle: 'italic',
                      lineHeight: 1.7,
                    }}
                  >
                    "{t.problem}"
                  </p>
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'var(--color-ink-3)',
                      marginBottom: '0.375rem',
                    }}
                  >
                    Das GBG-Resultat
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-sm)',
                      fontWeight: 500,
                      color: 'var(--color-ink)',
                      lineHeight: 1.7,
                    }}
                  >
                    {t.solution}
                  </p>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-md)',
                  paddingTop: 'var(--space-md)',
                  borderTop: '1px solid var(--color-rule)',
                  marginTop: 'auto',
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-ink)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-paper)',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: 'var(--text-lg)',
                    flexShrink: 0,
                  }}
                  aria-hidden
                >
                  {t.author.charAt(0)}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontWeight: 600,
                      color: 'var(--color-ink)',
                      fontSize: 'var(--text-sm)',
                    }}
                  >
                    {t.author}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-xs)',
                      color: 'var(--color-ink-3)',
                    }}
                  >
                    {t.title} · {t.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
