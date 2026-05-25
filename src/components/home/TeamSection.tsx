/* Hallmark · genre: modern-minimal · designed-as-app · design-system: design.md
 * section: TeamSection — people + credentials
 * slop removed: text-center max-w-2xl heading, rounded-2xl cards, rounded-full icon containers,
 *   hover:-translate-y-2, border-l-4 guarantee box, bg-gbg-* color classes
 */
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const TEAM = [
  {
    name: 'Dipl.-Hdl. Mario Cornils',
    title: 'Geschäftsführer',
    bio: 'Experte für komplexe Versorgungswerke und GGF-Versorgung. Begleitet Kunden seit über zwei Jahrzehnten mit strategischer Weitsicht.',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400',
  },
  {
    name: 'Dipl.-Kfm. Uwe Henke',
    title: 'Geschäftsführer',
    bio: 'Spezialisiert auf versicherungsmathematische Gutachten und die betriebswirtschaftliche Optimierung von Großbeständen.',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=400',
  },
];

const CREDENTIALS = [
  { value: '1 Arbeitstag', label: 'Feedback-Garantie' },
  { value: 'Fester Betreuer', label: 'Keine Call-Center' },
];

export default function TeamSection() {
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
        {/* Section intro — asymmetric 2-col */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'var(--space-2xl)',
            marginBottom: 'var(--space-2xl)',
            alignItems: 'start',
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-display-s)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'var(--color-ink)',
                marginBottom: 'var(--space-md)',
                overflowWrap: 'anywhere',
                minWidth: 0,
              }}
            >
              Unabhängige Expertise, feste Ansprechpartner
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-md)',
                color: 'var(--color-ink-2)',
                lineHeight: 1.7,
              }}
            >
              Wir beraten objektiv: Keine Provisionen auf unpassende Produkte, sondern Honorar- oder
              Courtagmodelle, die sich nach Ihrem Erfolg richten.
            </p>
          </div>

          <div
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}
          >
            {CREDENTIALS.map((c) => (
              <div
                key={c.value}
                style={{
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-rule)',
                  borderRadius: 'var(--radius-card)',
                  padding: 'var(--space-md)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: 'var(--text-lg)',
                    color: 'var(--color-ink)',
                    marginBottom: '0.125rem',
                  }}
                >
                  {c.value}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-ink-2)',
                  }}
                >
                  {c.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'var(--space-lg)',
            marginBottom: 'var(--space-xl)',
          }}
        >
          {TEAM.map((person, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-rule)',
                borderRadius: 'var(--radius-card)',
                overflow: 'hidden',
                transition: `box-shadow var(--dur-mid) var(--ease-out), border-color var(--dur-mid) var(--ease-out)`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow =
                  '0 8px 32px oklch(18% 0.1 264 / 0.10)';
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-accent)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-rule)';
              }}
            >
              <div
                style={{
                  aspectRatio: '4 / 3',
                  backgroundColor: 'var(--color-paper-3)',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={person.image}
                  alt={person.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top',
                  }}
                />
              </div>
              <div style={{ padding: 'var(--space-lg)' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: 'var(--text-2xl)',
                    color: 'var(--color-ink)',
                    marginBottom: '0.25rem',
                  }}
                >
                  {person.name}
                </h3>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-xs)',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--color-accent)',
                    marginBottom: 'var(--space-md)',
                  }}
                >
                  {person.title}
                </div>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-ink-2)',
                    lineHeight: 1.7,
                  }}
                >
                  {person.bio}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer link + guarantee */}
        <div>
          <Link
            to="/ueber-uns"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.375rem',
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-sm)',
              fontWeight: 500,
              color: 'var(--color-ink-2)',
              textDecoration: 'none',
              transition: `color var(--dur-short) var(--ease-out)`,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = 'var(--color-ink)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = 'var(--color-ink-2)';
            }}
          >
            Lernen Sie das gesamte Team kennen
            <ArrowRight style={{ width: '14px', height: '14px' }} />
          </Link>

          <div
            style={{
              marginTop: 'var(--space-xl)',
              borderTop: '1px solid var(--color-rule)',
              paddingTop: 'var(--space-xl)',
              maxWidth: '680px',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-md)',
                color: 'var(--color-ink-2)',
                lineHeight: 1.7,
                marginBottom: 'var(--space-xs)',
              }}
            >
              Bei GBG haben Sie immer einen festen Ansprechpartner — keine Weiterleitungen, keine
              Call-Center.
            </p>
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                color: 'var(--color-ink)',
                fontSize: 'var(--text-md)',
              }}
            >
              Rückmeldung garantiert innerhalb eines Arbeitstages.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
