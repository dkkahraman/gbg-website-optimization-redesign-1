/* Hallmark · genre: modern-minimal · designed-as-app · design-system: design.md
 * section: Leistungen — interactive tab panel
 * slop removed: rounded-full indicator dots, layoutId ring animation, bg-gbg-* color classes
 */
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const TABS = [
  {
    id: 'ersteinfuehrung',
    title: 'bAV-Ersteinführung',
    desc: 'Wir begleiten Sie von der ersten Idee bis zur erfolgreichen Einführung in Ihrer Belegschaft.',
    items: ['Konzept & Systemauswahl', 'Vertragsgestaltung', 'Mitarbeiter-Onboarding', 'Behördenanmeldung'],
  },
  {
    id: 'mathematik',
    title: 'Versicherungsmathematik',
    desc: 'Präzise Gutachten und Bewertungen für Ihre Bilanzsicherheit nach allen gängigen Standards.',
    items: ['Stichtagsbewertungen', 'Pensionsrückstellungen (HGB/IFRS)', 'Liquiditätsprognosen', 'GGF-Versorgungen'],
  },
  {
    id: 'bestandsoptimierung',
    title: 'Bestandsoptimierung',
    desc: 'Machen Sie alte Verträge fit für die Zukunft und senken Sie verborgene Kosten.',
    items: ['Analyse bestehender Verträge', 'Modernisierung', 'Rechtsprüfung', 'Kostenreduktion'],
  },
  {
    id: 'betreuung',
    title: 'Laufende Betreuung',
    desc: 'Ein System ist nur so gut wie seine Pflege. Wir halten Ihnen dauerhaft den Rücken frei.',
    items: ['Jahresgespräche', 'Meldewesen', 'Gesetzgebungs-Updates', 'persönliche Ansprechpartner'],
  },
];

export default function LeistungenSection() {
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  const activeContent = TABS.find((t) => t.id === activeTab)!;

  return (
    <section
      style={{
        backgroundColor: 'var(--color-surface)',
        paddingTop: 'var(--space-3xl)',
        paddingBottom: 'var(--space-3xl)',
      }}
      id="leistungen"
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
          Was wir für Sie tun
        </h2>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--space-2xl)',
            alignItems: 'flex-start',
          }}
        >
          {/* Tab navigation */}
          <div
            style={{
              flex: '0 0 240px',
              minWidth: '200px',
              display: 'flex',
              flexDirection: 'column',
              gap: '2px',
            }}
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    textAlign: 'left',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    border: 'none',
                    borderLeft: isActive
                      ? '2px solid var(--color-accent)'
                      : '2px solid transparent',
                    backgroundColor: isActive ? 'var(--color-paper-2)' : 'transparent',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-sm)',
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? 'var(--color-ink)' : 'var(--color-ink-2)',
                    transition: `background-color var(--dur-short) var(--ease-out), color var(--dur-short) var(--ease-out)`,
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLElement).style.backgroundColor =
                        'var(--color-paper-2)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  {tab.title}
                </button>
              );
            })}
          </div>

          {/* Tab content panel */}
          <div
            style={{
              flex: '1 1 320px',
              minWidth: 0,
              backgroundColor: 'var(--color-paper-2)',
              border: '1px solid var(--color-rule)',
              borderRadius: 'var(--radius-card)',
              padding: 'var(--space-2xl)',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-2xl)',
                    fontWeight: 700,
                    color: 'var(--color-ink)',
                    letterSpacing: '-0.01em',
                    marginBottom: 'var(--space-sm)',
                  }}
                >
                  {activeContent.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-md)',
                    color: 'var(--color-ink-2)',
                    lineHeight: 1.7,
                    marginBottom: 'var(--space-lg)',
                  }}
                >
                  {activeContent.desc}
                </p>

                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-sm)',
                    marginBottom: 'var(--space-xl)',
                  }}
                >
                  {activeContent.items.map((item, idx) => (
                    <li
                      key={idx}
                      style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
                    >
                      <span
                        style={{
                          width: '20px',
                          height: '1px',
                          backgroundColor: 'var(--color-accent)',
                          flexShrink: 0,
                          display: 'inline-block',
                        }}
                      />
                      <span
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: 'var(--text-sm)',
                          fontWeight: 500,
                          color: 'var(--color-ink)',
                        }}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/leistungen"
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
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.opacity = '0.75';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.opacity = '1';
                  }}
                >
                  Mehr zu {activeContent.title}
                  <ArrowRight style={{ width: '14px', height: '14px' }} />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
