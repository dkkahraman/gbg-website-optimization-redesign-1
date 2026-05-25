/* Hallmark · genre: modern-minimal · designed-as-app · design-system: design.md
 * page: Leistungen — service offerings
 * slop removed: rounded-full badge, text-center max-w-3xl heading, rounded-3xl cards,
 *   w-1.5 h-full absolute left-border bars, shadow-lg hover glow, bg-gbg-navy rounded-3xl CTA,
 *   decorative diagonal lines, rounded-full hover:scale-105 CTA, bg-gbg-* / text-gbg-* classes
 */
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import LeistungenSection from '../components/home/LeistungenSection';

const SCENARIOS = [
  {
    wenn: '"Wir haben ein historisch gewachsenes Chaos an verschiedenen Alt-Verträgen und Versicherern im Haus."',
    loesung: (
      <>
        Führen wir unsere <strong>Bestandsoptimierung</strong> durch. Wir analysieren juristisch,
        kündigen unrentable Verträge, bündeln die Verwaltung und erstellen eine einheitliche
        Versorgungsordnung.
      </>
    ),
    cta: 'Bestand aufräumen lassen',
  },
  {
    wenn: '"Unser Wirtschaftsprüfer fordert für den Jahresabschluss HGB-konforme versicherungsmathematische Gutachten."',
    loesung: (
      <>
        Setzen wir unsere <strong>Aktuare / Versicherungsmathematik</strong> ein. Sie erhalten
        frist- und maßgerechte Testate für Pensionsrückstellungen — ohne Umwege direkt für Ihren
        Steuerberater / WP.
      </>
    ),
    cta: 'Gutachten anfragen',
  },
  {
    wenn: '"Ich als Geschäftsführer möchte meine eigene Versorgung rechtssicher regeln oder eine alte Zusage sanieren lassen."',
    loesung: (
      <>
        Planen wir eine individuelle <strong>GGF-Versorgung</strong>. Wir klären die bilanzielle
        Auswirkung, lösen Unterfinanzierung und richten Portfolios zur Insolvenzsicherung (CTA) ein.
      </>
    ),
    cta: 'GGF-Strategie besprechen',
  },
  {
    wenn: '"Wir haben noch gar keine bAV. Ich möchte das als echter Benefit aufbauen — aber ohne Verwaltungsaufwand für HR."',
    loesung: (
      <>
        Begleiten wir die <strong>bAV-Ersteinführung</strong>. Von der Anbieterauswahl, der
        Definition der Zuschüsse bis hin zu Mitarbeiterpräsentationen und der digitalen Verwaltung
        übernehmen wir den Full-Service.
      </>
    ),
    cta: 'Ersteinführung planen',
  },
];

export default function Leistungen() {
  return (
    <div style={{ paddingTop: 'var(--space-4xl)', paddingBottom: 'var(--space-3xl)' }}>
      {/* Page header — asymmetric 2-col */}
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 var(--space-lg)',
          marginBottom: 'var(--space-2xl)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'var(--space-2xl)',
            alignItems: 'end',
          }}
        >
          <div>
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
              Unsere Expertise
            </p>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-display)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'var(--color-ink)',
                lineHeight: 1.15,
                overflowWrap: 'anywhere',
                minWidth: 0,
              }}
            >
              Welches bAV-Problem möchten Sie lösen?
            </h1>
          </div>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-md)',
              color: 'var(--color-ink-2)',
              lineHeight: 1.7,
            }}
          >
            Statt allgemeiner Leistungsversprechen: Finden Sie genau das Szenario, das aktuell
            auf Ihrem Schreibtisch liegt.
          </p>
        </div>
      </div>

      {/* Wenn / Dann decision cards */}
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 var(--space-lg)',
          marginBottom: 'var(--space-3xl)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
            gap: 'var(--space-md)',
          }}
        >
          {SCENARIOS.map((s, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-rule)',
                borderRadius: 'var(--radius-card)',
                padding: 'var(--space-lg)',
                display: 'flex',
                flexDirection: 'column',
                transition: `border-color var(--dur-short) var(--ease-out), box-shadow var(--dur-short) var(--ease-out)`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-accent)';
                (e.currentTarget as HTMLElement).style.boxShadow =
                  '0 4px 24px oklch(18% 0.1 264 / 0.07)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-rule)';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
            >
              <div style={{ marginBottom: 'var(--space-md)' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-xs)',
                    fontWeight: 600,
                    letterSpacing: '0.10em',
                    textTransform: 'uppercase',
                    color: 'var(--color-ink-3)',
                    display: 'block',
                    marginBottom: '0.5rem',
                  }}
                >
                  Wenn
                </span>
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-lg)',
                    fontWeight: 400,
                    color: 'var(--color-ink)',
                    lineHeight: 1.45,
                    fontStyle: 'italic',
                  }}
                >
                  {s.wenn}
                </p>
              </div>

              <div style={{ marginBottom: 'var(--space-lg)', flexGrow: 1 }}>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-xs)',
                    fontWeight: 600,
                    letterSpacing: '0.10em',
                    textTransform: 'uppercase',
                    color: 'var(--color-accent)',
                    display: 'block',
                    marginBottom: '0.5rem',
                  }}
                >
                  Dann (Lösung)
                </span>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-ink-2)',
                    lineHeight: 1.7,
                  }}
                >
                  {s.loesung}
                </p>
              </div>

              <Link
                to="/kontakt"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.375rem',
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 500,
                  color: 'var(--color-ink-2)',
                  textDecoration: 'none',
                  marginTop: 'auto',
                  transition: `color var(--dur-short) var(--ease-out)`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = 'var(--color-ink)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = 'var(--color-ink-2)';
                }}
              >
                {s.cta}
                <ArrowRight style={{ width: '14px', height: '14px' }} />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Service detail tabs — shared component */}
      <LeistungenSection />

      {/* Closing CTA — left-aligned on dark */}
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 var(--space-lg)',
          paddingTop: 'var(--space-3xl)',
        }}
      >
        <div
          style={{
            backgroundColor: 'var(--color-ink)',
            borderRadius: 'var(--radius-card)',
            padding: 'var(--space-2xl) var(--space-2xl)',
          }}
        >
          <div style={{ maxWidth: '640px' }}>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-display-s)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'var(--color-paper)',
                lineHeight: 1.2,
                marginBottom: 'var(--space-md)',
                overflowWrap: 'anywhere',
                minWidth: 0,
              }}
            >
              Wir analysieren Ihre spezifische Situation
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-md)',
                color: 'oklch(98% 0.004 264 / 0.65)',
                lineHeight: 1.7,
                marginBottom: 'var(--space-xl)',
              }}
            >
              Kein Standard-Prospekt, sondern eine konkrete Handlungsempfehlung. Nutzen Sie unser
              30-minütiges, kostenloses Erstgespräch.
            </p>
            <Link
              to="/kontakt"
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
                textDecoration: 'none',
                transition: `background-color var(--dur-short) var(--ease-out)`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = 'oklch(58% 0.200 5)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-accent)';
              }}
            >
              Jetzt Erstgespräch vereinbaren
              <ArrowRight style={{ width: '18px', height: '18px' }} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
