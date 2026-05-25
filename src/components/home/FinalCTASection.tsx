/* Hallmark · genre: modern-minimal · designed-as-app · design-system: design.md
 * section: FinalCTASection — closing conversion block
 * slop removed: rounded-full CTA, shadow-lg shadow-gbg-magenta/20, decorative diagonal lines,
 *   rounded-full separator dot, group-hover:translate-x-1 on ArrowRight
 */
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FinalCTASection() {
  return (
    <section
      style={{
        backgroundColor: 'var(--color-ink)',
        color: 'var(--color-paper)',
        paddingTop: 'var(--space-3xl)',
        paddingBottom: 'var(--space-3xl)',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          maxWidth: '720px',
          margin: '0 auto',
          padding: '0 var(--space-lg)',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-display)',
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            color: 'var(--color-paper)',
            marginBottom: 'var(--space-lg)',
            overflowWrap: 'anywhere',
            minWidth: 0,
          }}
        >
          Bereit, Ihre bAV zukunftssicher zu machen?
        </h2>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-md)',
            color: 'oklch(98% 0.004 264 / 0.65)',
            lineHeight: 1.7,
            marginBottom: 'var(--space-2xl)',
          }}
        >
          Vereinbaren Sie Ihr kostenloses Erstgespräch — wir analysieren Ihre Situation
          unverbindlich und melden uns innerhalb von 24 Stunden.
        </p>

        <div style={{ marginBottom: 'var(--space-xl)' }}>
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
            Jetzt Termin vereinbaren
            <ArrowRight style={{ width: '18px', height: '18px' }} />
          </Link>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--space-lg)',
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-sm)',
            color: 'oklch(98% 0.004 264 / 0.50)',
            marginBottom: 'var(--space-xl)',
          }}
        >
          <span>📞 040 / 37 41 85 0</span>
          <span aria-hidden>·</span>
          <span>✉ info@gbg-consulting.de</span>
        </div>

        <div
          style={{
            borderTop: '1px solid oklch(98% 0.004 264 / 0.10)',
            paddingTop: 'var(--space-lg)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 'var(--space-md)',
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-sm)',
            color: 'oklch(98% 0.004 264 / 0.35)',
          }}
        >
          <span>Kein Risiko</span>
          <span aria-hidden>·</span>
          <span>Kein Verkaufsdruck</span>
          <span aria-hidden>·</span>
          <span>100% kostenlos</span>
        </div>
      </div>
    </section>
  );
}
