/* Hallmark · genre: modern-minimal · designed-as-app · design-system: design.md
 * page: UeberUns — company story + team
 * slop removed: text-center max-w-3xl heading, bg-gbg-violet-pale/30 section,
 *   CheckCircle2 gbg-magenta icon list, rounded-2xl shadow-xl image,
 *   absolute floating stat card with shadow-lg rounded-xl, bg-gbg-* / text-gbg-* classes
 */
import TeamSection from '../components/home/TeamSection';

const VALUES = [
  '100% Unabhängigkeit bei der Produktauswahl',
  'Rechtssichere Prozesse & Haftungsausschluss für Arbeitgeber',
  'Fokus auf messbare Mehrwerte und Einsparungen',
  'Gelebte hanseatische Kaufmannstugenden',
];

export default function UeberUns() {
  return (
    <div style={{ paddingTop: 'var(--space-4xl)', paddingBottom: 'var(--space-3xl)' }}>
      {/* Page header — left-aligned, constrained width */}
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 var(--space-lg)',
          marginBottom: 'var(--space-2xl)',
        }}
      >
        <div style={{ maxWidth: '720px' }}>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-display)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: 'var(--color-ink)',
              lineHeight: 1.15,
              marginBottom: 'var(--space-md)',
              overflowWrap: 'anywhere',
              minWidth: 0,
            }}
          >
            Kompetenz aus Prinzip, Menschlichkeit aus Überzeugung.
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-md)',
              color: 'var(--color-ink-2)',
              lineHeight: 1.7,
            }}
          >
            Als unabhängiger Versicherungsmakler vereint die GBG Consulting seit 1989 die
            Stabilität eines großen Konzerns mit der Agilität einer hochspezialisierten Boutique.
          </p>
        </div>
      </div>

      {/* Company story — 2-col grid: text + image */}
      <div
        style={{
          backgroundColor: 'var(--color-paper-2)',
          paddingTop: 'var(--space-3xl)',
          paddingBottom: 'var(--space-3xl)',
          marginBottom: 'var(--space-3xl)',
        }}
      >
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 var(--space-lg)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
            gap: 'var(--space-2xl)',
            alignItems: 'center',
          }}
        >
          {/* Text column */}
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-display-s)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'var(--color-ink)',
                lineHeight: 1.2,
                marginBottom: 'var(--space-md)',
                overflowWrap: 'anywhere',
                minWidth: 0,
              }}
            >
              Seit über 35 Jahren an der Seite des Mittelstands
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                color: 'var(--color-ink-2)',
                lineHeight: 1.7,
                marginBottom: 'var(--space-md)',
              }}
            >
              Die betriebliche Altersversorgung ist ein Labyrinth aus Steuerrecht, Arbeitsrecht
              und Sozialversicherungsrecht. Als unabhängiger Versicherungsmakler (gem. § 34d
              Abs. 1 GewO) und beratendes Institut haben wir es uns zur Aufgabe gemacht,
              Unternehmen sicher durch dieses Labyrinth zu führen.
            </p>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                color: 'var(--color-ink-2)',
                lineHeight: 1.7,
                marginBottom: 'var(--space-xl)',
              }}
            >
              Von unseren Standorten in Hamburg und Köln aus betreuen wir über 2.000 Unternehmen
              bundesweit. Unser Spezialgebiet: Komplexe Bestandssanierungen,
              Geschäftsführer-Versorgungen (GGF) und präzise versicherungsmathematische Gutachten.
            </p>

            {/* Values — accent dash list, no CheckCircle2 icons */}
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-sm)',
              }}
            >
              {VALUES.map((item, i) => (
                <li
                  key={i}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-sm)' }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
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
                      fontWeight: 500,
                      color: 'var(--color-ink)',
                      lineHeight: 1.6,
                    }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Image column — stats inline above, no floating card */}
          <div>
            <div
              style={{
                display: 'flex',
                gap: 'var(--space-xl)',
                marginBottom: 'var(--space-lg)',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-display-s)',
                    fontWeight: 700,
                    color: 'var(--color-ink)',
                    lineHeight: 1,
                  }}
                >
                  1989
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--color-ink-3)',
                    marginTop: '0.25rem',
                  }}
                >
                  Gründungsjahr
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-display-s)',
                    fontWeight: 700,
                    color: 'var(--color-ink)',
                    lineHeight: 1,
                  }}
                >
                  2.000+
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--color-ink-3)',
                    marginTop: '0.25rem',
                  }}
                >
                  Betreute Unternehmen
                </div>
              </div>
            </div>

            <div
              style={{
                aspectRatio: '4 / 3',
                borderRadius: 'var(--radius-card)',
                overflow: 'hidden',
                backgroundColor: 'var(--color-paper-3)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200&h=800"
                alt="Büro GBG Consulting"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Team — shared component (was imported but not rendered in original) */}
      <TeamSection />
    </div>
  );
}
