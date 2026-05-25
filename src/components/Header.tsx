/* Hallmark · genre: modern-minimal · designed-as-app · design-system: design.md
 * nav: slim fixed bar · wordmark left · text links right · rectangular CTA
 */
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Logo, cn } from './OrbMotif';

const NAV_LINKS = [
  {
    name: 'Leistungen',
    path: '/leistungen',
    dropdown: [
      { name: 'Übersicht', path: '/leistungen' },
      { name: 'Logistik & Transport', path: '/branchen/logistik-transport' },
      { name: 'Handel & Einzelhandel', path: '/branchen/handel-einzelhandel' },
      { name: 'Gesundheitswesen', path: '/branchen/gesundheitswesen' },
      { name: 'Dienstleistung', path: '/branchen/dienstleistung' },
      { name: 'Öffentlicher Sektor', path: '/branchen/oeffentlicher-sektor' },
    ],
  },
  { name: 'bAV-Check', path: '/bav-check' },
  { name: 'Über uns', path: '/ueber-uns' },
  { name: 'Blog', path: '/blog' },
  { name: 'Kontakt', path: '/kontakt' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: `background-color var(--dur-mid) var(--ease-out),
                       border-color var(--dur-mid) var(--ease-out),
                       padding var(--dur-mid) var(--ease-out)`,
          backgroundColor: isScrolled ? 'var(--color-surface)' : 'transparent',
          borderBottom: isScrolled ? '1px solid var(--color-rule)' : '1px solid transparent',
          padding: isScrolled ? '0' : '0',
        }}
      >
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: isScrolled ? '60px' : '72px',
            transition: `height var(--dur-mid) var(--ease-out)`,
          }}
        >
          {/* Wordmark */}
          <Link
            to="/"
            style={{ position: 'relative', zIndex: 60, flexShrink: 0 }}
            aria-label="GBG Consulting — Startseite"
          >
            <Logo
              style={{
                color: isScrolled ? 'var(--color-ink)' : 'var(--color-surface)',
                transition: `color var(--dur-mid) var(--ease-out)`,
              }}
            />
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex"
            style={{ alignItems: 'center', gap: '2rem' }}
            aria-label="Hauptnavigation"
          >
            {NAV_LINKS.map((link) => (
              <div
                key={link.name}
                style={{ position: 'relative' }}
                onMouseEnter={() => link.dropdown && setOpenDropdown(link.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={link.path}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-sm)',
                    fontWeight: 500,
                    color: isScrolled
                      ? 'var(--color-ink-2)'
                      : 'oklch(100% 0 0 / 0.85)',
                    textDecoration: 'none',
                    padding: '0.5rem 0',
                    transition: `color var(--dur-short) var(--ease-out)`,
                    borderBottom: '1px solid transparent',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = isScrolled
                      ? 'var(--color-ink)'
                      : 'oklch(100% 0 0)';
                    (e.currentTarget as HTMLElement).style.borderBottomColor =
                      'var(--color-accent)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = isScrolled
                      ? 'var(--color-ink-2)'
                      : 'oklch(100% 0 0 / 0.85)';
                    (e.currentTarget as HTMLElement).style.borderBottomColor = 'transparent';
                  }}
                >
                  {link.name}
                  {link.dropdown && (
                    <ChevronDown
                      style={{
                        width: '14px',
                        height: '14px',
                        opacity: 0.6,
                        transition: `transform var(--dur-short) var(--ease-out)`,
                        transform: openDropdown === link.name ? 'rotate(180deg)' : 'rotate(0deg)',
                      }}
                    />
                  )}
                </Link>

                {/* Dropdown */}
                {link.dropdown && (
                  <AnimatePresence>
                    {openDropdown === link.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                          position: 'absolute',
                          top: 'calc(100% + 8px)',
                          left: '-1rem',
                          background: 'var(--color-surface)',
                          border: '1px solid var(--color-rule)',
                          borderRadius: 'var(--radius-md)',
                          padding: '0.5rem',
                          minWidth: '220px',
                          boxShadow: '0 4px 24px oklch(18% 0.1 264 / 0.08)',
                          zIndex: 60,
                        }}
                      >
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.name}
                            to={item.path}
                            onClick={() => setOpenDropdown(null)}
                            style={{
                              display: 'block',
                              padding: '0.5rem 0.75rem',
                              fontFamily: 'var(--font-body)',
                              fontSize: 'var(--text-sm)',
                              color: 'var(--color-ink-2)',
                              textDecoration: 'none',
                              borderRadius: 'var(--radius-sm)',
                              transition: `color var(--dur-short) var(--ease-out),
                                           background-color var(--dur-short) var(--ease-out)`,
                            }}
                            onMouseEnter={(e) => {
                              (e.currentTarget as HTMLElement).style.color = 'var(--color-ink)';
                              (e.currentTarget as HTMLElement).style.backgroundColor =
                                'var(--color-paper-2)';
                            }}
                            onMouseLeave={(e) => {
                              (e.currentTarget as HTMLElement).style.color = 'var(--color-ink-2)';
                              (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                            }}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block" style={{ flexShrink: 0 }}>
            <Link
              to="/kontakt"
              style={{
                display: 'inline-block',
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                fontWeight: 500,
                color: 'var(--color-accent-ink)',
                backgroundColor: 'var(--color-accent)',
                padding: '0.625rem 1.25rem',
                borderRadius: 'var(--radius-pill)',
                textDecoration: 'none',
                transition: `background-color var(--dur-short) var(--ease-out),
                             transform var(--dur-short) var(--ease-out),
                             box-shadow var(--dur-short) var(--ease-out)`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor =
                  'oklch(58% 0.200 5)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
                (e.currentTarget as HTMLElement).style.boxShadow =
                  '0 4px 12px oklch(52% 0.220 2 / 0.25)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-accent)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
            >
              Beratung anfragen
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={isMobileMenuOpen}
            style={{
              position: 'relative',
              zIndex: 60,
              padding: '0.5rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: isScrolled || isMobileMenuOpen
                ? 'var(--color-ink)'
                : 'var(--color-surface)',
            }}
          >
            {isMobileMenuOpen ? (
              <X style={{ width: '24px', height: '24px' }} />
            ) : (
              <Menu style={{ width: '24px', height: '24px' }} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'var(--color-ink)',
              zIndex: 40,
              display: 'flex',
              flexDirection: 'column',
              padding: '6rem 1.5rem 3rem',
            }}
          >
            <nav
              style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}
              aria-label="Mobile Navigation"
            >
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: i * 0.06,
                    duration: 0.28,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-display)',
                      fontSize: 'var(--text-2xl)',
                      fontWeight: 700,
                      color: 'oklch(98% 0.004 264 / 0.85)',
                      textDecoration: 'none',
                      padding: '0.75rem 0',
                      borderBottom: '1px solid oklch(98% 0.004 264 / 0.08)',
                      transition: `color var(--dur-short) var(--ease-out)`,
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color = 'var(--color-accent)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color = 'oklch(98% 0.004 264 / 0.85)';
                    }}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div style={{ marginTop: 'var(--space-2xl)' }}>
              <Link
                to="/kontakt"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-md)',
                  fontWeight: 500,
                  color: 'var(--color-accent-ink)',
                  backgroundColor: 'var(--color-accent)',
                  padding: '1rem 1.5rem',
                  borderRadius: 'var(--radius-pill)',
                  textDecoration: 'none',
                  textAlign: 'center',
                }}
              >
                Beratung anfragen
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
