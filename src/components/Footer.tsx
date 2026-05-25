/* Hallmark · genre: modern-minimal · designed-as-app · design-system: design.md
 * footer: Ft5 Statement — one strong line · two-column contact + links · bottom bar
 */
import { Link } from 'react-router-dom';
import { Logo } from './OrbMotif';

const SERVICE_LINKS = [
  { name: 'bAV-Ersteinführung', path: '/leistungen' },
  { name: 'Versicherungsmathematik', path: '/leistungen' },
  { name: 'Bestandsoptimierung', path: '/leistungen' },
  { name: 'Laufende Betreuung', path: '/leistungen' },
  { name: 'bAV-Check', path: '/bav-check' },
  { name: 'Urteilsradar', path: '/urteilsradar' },
];

const COMPANY_LINKS = [
  { name: 'Über uns & Team', path: '/ueber-uns' },
  { name: 'Magazin & Blog', path: '/blog' },
  { name: 'Kontakt', path: '/kontakt' },
];

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: 'var(--color-ink)',
        color: 'var(--color-paper)',
        paddingTop: 'var(--space-3xl)',
        paddingBottom: 'var(--space-xl)',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 var(--space-lg)',
        }}
      >

        {/* Statement line */}
        <div
          style={{
            borderBottom: '1px solid oklch(98% 0.004 264 / 0.10)',
            paddingBottom: 'var(--space-2xl)',
            marginBottom: 'var(--space-2xl)',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-display-s)',
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              color: 'var(--color-paper)',
              maxWidth: '720px',
            }}
          >
            Seit 1989 ist betriebliche Altersversorgung unser einziges Thema.
          </p>
        </div>

        {/* Two-column body */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 'var(--space-2xl)',
            marginBottom: 'var(--space-2xl)',
          }}
        >
          {/* Contact */}
          <div>
            <Logo
              style={{
                color: 'var(--color-paper)',
                marginBottom: 'var(--space-lg)',
                display: 'block',
              }}
            />
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-md)',
              }}
            >
              <address
                style={{
                  fontStyle: 'normal',
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-sm)',
                  color: 'oklch(98% 0.004 264 / 0.55)',
                  lineHeight: 1.7,
                }}
              >
                <strong
                  style={{
                    display: 'block',
                    color: 'oklch(98% 0.004 264 / 0.80)',
                    fontWeight: 500,
                    marginBottom: '0.25rem',
                  }}
                >
                  Hamburg (Zentrale)
                </strong>
                Kaiser-Wilhelm-Str. 50<br />
                20355 Hamburg
              </address>
              <address
                style={{
                  fontStyle: 'normal',
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-sm)',
                  color: 'oklch(98% 0.004 264 / 0.55)',
                  lineHeight: 1.7,
                }}
              >
                <strong
                  style={{
                    display: 'block',
                    color: 'oklch(98% 0.004 264 / 0.80)',
                    fontWeight: 500,
                    marginBottom: '0.25rem',
                  }}
                >
                  Köln
                </strong>
                Termine nach Vereinbarung
              </address>
              <Link
                to="/kontakt"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.375rem',
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 500,
                  color: 'var(--color-accent)',
                  textDecoration: 'none',
                  transition: `opacity var(--dur-short) var(--ease-out)`,
                  marginTop: 'var(--space-xs)',
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.opacity = '0.75')
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.opacity = '1')
                }
              >
                Ersteinschätzung anfragen →
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'oklch(98% 0.004 264 / 0.35)',
                marginBottom: 'var(--space-md)',
              }}
            >
              Leistungen
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {SERVICE_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-sm)',
                      color: 'oklch(98% 0.004 264 / 0.55)',
                      textDecoration: 'none',
                      transition: `color var(--dur-short) var(--ease-out)`,
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.color =
                        'oklch(98% 0.004 264 / 0.90)')
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.color =
                        'oklch(98% 0.004 264 / 0.55)')
                    }
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'oklch(98% 0.004 264 / 0.35)',
                marginBottom: 'var(--space-md)',
              }}
            >
              Unternehmen
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {COMPANY_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-sm)',
                      color: 'oklch(98% 0.004 264 / 0.55)',
                      textDecoration: 'none',
                      transition: `color var(--dur-short) var(--ease-out)`,
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.color =
                        'oklch(98% 0.004 264 / 0.90)')
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.color =
                        'oklch(98% 0.004 264 / 0.55)')
                    }
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid oklch(98% 0.004 264 / 0.10)',
            paddingTop: 'var(--space-lg)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 'var(--space-sm)',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-xs)',
              color: 'oklch(98% 0.004 264 / 0.35)',
              margin: 0,
            }}
          >
            © {new Date().getFullYear()} GBG Consulting GmbH. Alle Rechte vorbehalten.
          </p>
          <nav
            aria-label="Rechtliche Links"
            style={{ display: 'flex', gap: 'var(--space-lg)' }}
          >
            {[
              { name: 'Impressum', path: '/impressum' },
              { name: 'Datenschutz', path: '/datenschutz' },
            ].map((link) => (
              <Link
                key={link.name}
                to={link.path}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-xs)',
                  color: 'oklch(98% 0.004 264 / 0.35)',
                  textDecoration: 'none',
                  transition: `color var(--dur-short) var(--ease-out)`,
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color =
                    'oklch(98% 0.004 264 / 0.75)')
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color =
                    'oklch(98% 0.004 264 / 0.35)')
                }
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
