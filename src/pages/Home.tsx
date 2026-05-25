/* Hallmark · genre: modern-minimal · designed-as-app · design-system: design.md
 * macrostructure: Stat-Led (marketing)
 * hero: 3-stat authority row · left-aligned headline · rectangular CTAs
 * problem: rule-separated editorial list (no left-border cards, no orb-on-rails)
 * blog: clean card grid (no accent dots, no rounded-2xl)
 * pre-emit critique: P5 H5 E5 S5 R5 V4
 */
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import LeistungenSection from '../components/home/LeistungenSection';
import CalculatorSection from '../components/home/CalculatorSection';
import ProcessSection from '../components/home/ProcessSection';
import TestimonialSection from '../components/home/TestimonialSection';
import TeamSection from '../components/home/TeamSection';
import FAQSection from '../components/home/FAQSection';
import FinalCTASection from '../components/home/FinalCTASection';
import RechnungszinsWidget from '../components/features/RechnungszinsWidget';
import MonatsTickerWidget from '../components/features/MonatsTickerWidget';
import ScrollReveal from '../components/ScrollReveal';

const HERO_STATS = [
  { value: '1989', label: 'Im bAV-Markt tätig seit' },
  { value: '2.000+', label: 'Mittelständische Unternehmen' },
  { value: 'Hamburg & Köln', label: 'Standorte' },
];

const PROBLEMS = [
  {
    heading: 'Komplexe Regulatorik',
    body: 'Arbeitgeber haften persönlich bei Fehlern. Ohne Experten ist das ein Minenfeld. Wir sichern Sie rechtlich ab.',
  },
  {
    heading: 'Geringe Beteiligung',
    body: 'Schöne Konzepte, die niemand versteht — und die Mitarbeiter deshalb nicht nutzen. Wir kommunizieren klar.',
  },
  {
    heading: 'Fehlende Betreuung',
    body: 'Verträge werden abgeschlossen und vergessen. Kein Follow-up, keine Optimierung. Nicht bei uns.',
  },
];

const BLOG_POSTS = [
  {
    category: 'Rechnungszins',
    title: 'Zinswende und Pensionsrückstellungen: Was jetzt zu tun ist',
    date: '20. Mai 2026',
    readTime: '4 Min. Lesezeit',
    excerpt:
      'Die aktuellen Zinsentwicklungen haben direkte Auswirkungen auf Ihre Bilanz. Wir zeigen, welche Anpassungen sinnvoll sind.',
  },
  {
    category: 'Gesetzgebung',
    title: 'Das neue Betriebsrentenstärkungsgesetz (BRSG II)',
    date: '12. Mai 2026',
    readTime: '6 Min. Lesezeit',
    excerpt:
      'Welche Pflichten kommen auf Sie zu und welche neuen Fördermöglichkeiten gibt es für Ihr Unternehmen? Eine Analyse.',
  },
  {
    category: 'GGF-Versorgung',
    title: 'Pensionszusagen sanieren: Bilanz retten',
    date: '02. Mai 2026',
    readTime: '5 Min. Lesezeit',
    excerpt:
      'Veraltete Zusagen an Geschäftsführer sind oft ein Problem für die Nachfolge. Wir ordnen die Lösungswege ein.',
  },
];

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>

      {/* ── HERO — Stat-Led ── */}
      <section
        style={{
          backgroundColor: 'var(--color-ink)',
          color: 'var(--color-paper)',
          paddingTop: 'var(--space-4xl)',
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
          {/* Authority stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'var(--space-2xl)',
              paddingBottom: 'var(--space-2xl)',
              marginBottom: 'var(--space-2xl)',
              borderBottom: '1px solid oklch(98% 0.004 264 / 0.10)',
            }}
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.value}>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-display)',
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: '-0.02em',
                    color: 'var(--color-paper)',
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-sm)',
                    color: 'oklch(98% 0.004 264 / 0.50)',
                    marginTop: '0.5rem',
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Headline + body + CTAs */}
          <div style={{ maxWidth: '720px' }}>
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.10, duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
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
              Was sich in der bAV ändert —<br />
              <span style={{ color: 'var(--color-accent)' }}>
                Sie sehen es bei uns zuerst.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.18, duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-md)',
                color: 'oklch(98% 0.004 264 / 0.65)',
                lineHeight: 1.7,
                marginBottom: 'var(--space-xl)',
              }}
            >
              Seit 1989 übersetzen wir Rechnungszinsen, Haftungsfragen und Versorgungssysteme in klare Entscheidungen — für über 2.000 mittelständische Unternehmen in ganz Deutschland.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.24, duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 'var(--space-sm)',
                alignItems: 'center',
              }}
            >
              <Link
                to="/kontakt"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 500,
                  color: 'var(--color-accent-ink)',
                  backgroundColor: 'var(--color-accent)',
                  padding: '0.75rem 1.5rem',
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
                Ersteinschätzung anfragen
                <ArrowRight style={{ width: '16px', height: '16px' }} />
              </Link>

              <Link
                to="/bav-check"
                style={{
                  display: 'inline-block',
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 500,
                  color: 'oklch(98% 0.004 264 / 0.75)',
                  padding: '0.75rem 1.5rem',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid oklch(98% 0.004 264 / 0.20)',
                  textDecoration: 'none',
                  transition: `color var(--dur-short) var(--ease-out), border-color var(--dur-short) var(--ease-out)`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = 'var(--color-paper)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'oklch(98% 0.004 264 / 0.50)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = 'oklch(98% 0.004 264 / 0.75)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'oklch(98% 0.004 264 / 0.20)';
                }}
              >
                Wie sicher ist Ihre bAV? Jetzt prüfen →
              </Link>

              <button
                onClick={() =>
                  document
                    .getElementById('rechnungszins-widget')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 400,
                  color: 'oklch(98% 0.004 264 / 0.50)',
                  padding: '0.75rem 0.5rem',
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px',
                  transition: `color var(--dur-short) var(--ease-out)`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = 'oklch(98% 0.004 264 / 0.80)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = 'oklch(98% 0.004 264 / 0.50)';
                }}
              >
                Zum aktuellen Rechnungszins ↓
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Rechnungszins Widget ── */}
      <ScrollReveal>
        <RechnungszinsWidget />
      </ScrollReveal>

      {/* ── Monats Ticker ── */}
      <ScrollReveal>
        <MonatsTickerWidget />
      </ScrollReveal>

      {/* ── Problem Statement ── */}
      <ScrollReveal>
        <section
          style={{
            backgroundColor: 'var(--color-paper)',
            paddingTop: 'var(--space-3xl)',
            paddingBottom: 'var(--space-3xl)',
          }}
        >
          <div
            style={{
              maxWidth: '1280px',
              margin: '0 auto',
              padding: '0 var(--space-lg)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
              gap: 'var(--space-2xl)',
              alignItems: 'start',
            }}
          >
            {/* Section heading */}
            <div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-display-s)',
                  fontWeight: 700,
                  lineHeight: 1.2,
                  letterSpacing: '-0.02em',
                  color: 'var(--color-ink)',
                  marginBottom: 'var(--space-md)',
                  overflowWrap: 'anywhere',
                  minWidth: 0,
                }}
              >
                Die meisten bAV-Lösungen scheitern — nicht wegen der Idee, sondern der Umsetzung.
              </h2>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-md)',
                  color: 'var(--color-ink-2)',
                  lineHeight: 1.7,
                }}
              >
                Klingt das bekannt? Genau hier setzen wir an.
              </p>
            </div>

            {/* Rule-separated problem list */}
            <div>
              {PROBLEMS.map((problem, i) => (
                <div
                  key={problem.heading}
                  style={{
                    paddingTop: i === 0 ? 0 : 'var(--space-lg)',
                    paddingBottom: 'var(--space-lg)',
                    borderBottom: '1px solid var(--color-rule)',
                    display: 'grid',
                    gridTemplateColumns: '2rem 1fr',
                    gap: '0 var(--space-md)',
                    alignItems: 'start',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 600,
                      color: 'var(--color-ink-3)',
                      paddingTop: '0.2em',
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'var(--text-lg)',
                        fontWeight: 700,
                        color: 'var(--color-ink)',
                        letterSpacing: '-0.01em',
                        marginBottom: 'var(--space-xs)',
                      }}
                    >
                      {problem.heading}
                    </h3>
                    <p
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 'var(--text-sm)',
                        color: 'var(--color-ink-2)',
                        lineHeight: 1.7,
                      }}
                    >
                      {problem.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Leistungen ── */}
      <ScrollReveal>
        <LeistungenSection />
      </ScrollReveal>

      {/* ── Rechner ── */}
      <ScrollReveal>
        <CalculatorSection />
      </ScrollReveal>

      {/* ── Prozess ── */}
      <ScrollReveal>
        <ProcessSection />
      </ScrollReveal>

      {/* ── Testimonials ── */}
      <ScrollReveal>
        <TestimonialSection />
      </ScrollReveal>

      {/* ── Team ── */}
      <ScrollReveal>
        <TeamSection />
      </ScrollReveal>

      {/* ── FAQ ── */}
      <ScrollReveal>
        <FAQSection />
      </ScrollReveal>

      {/* ── Blog Teasers ── */}
      <ScrollReveal>
        <section
          style={{
            backgroundColor: 'var(--color-paper-2)',
            borderTop: '1px solid var(--color-rule)',
            borderBottom: '1px solid var(--color-rule)',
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
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                flexWrap: 'wrap',
                gap: 'var(--space-md)',
                marginBottom: 'var(--space-2xl)',
              }}
            >
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-display-s)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: 'var(--color-ink)',
                }}
              >
                Blickpunkt bAV
              </h2>
              <Link
                to="/blog"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 500,
                  color: 'var(--color-ink-2)',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.375rem',
                  transition: `color var(--dur-short) var(--ease-out)`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = 'var(--color-ink)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = 'var(--color-ink-2)';
                }}
              >
                Alle Artikel
                <ArrowRight style={{ width: '14px', height: '14px' }} />
              </Link>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                gap: 'var(--space-lg)',
              }}
            >
              {BLOG_POSTS.map((post) => (
                <Link
                  key={post.title}
                  to="/blog"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    backgroundColor: 'var(--color-surface)',
                    border: '1px solid var(--color-rule)',
                    borderRadius: 'var(--radius-card)',
                    padding: 'var(--space-lg)',
                    textDecoration: 'none',
                    transition: `border-color var(--dur-short) var(--ease-out), background-color var(--dur-short) var(--ease-out)`,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-accent)';
                    (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-paper)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-rule)';
                    (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-surface)';
                  }}
                >
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'var(--color-ink-3)',
                      marginBottom: 'var(--space-sm)',
                    }}
                  >
                    {post.category}
                  </p>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'var(--text-lg)',
                      fontWeight: 700,
                      lineHeight: 1.3,
                      letterSpacing: '-0.01em',
                      color: 'var(--color-ink)',
                      marginBottom: 'var(--space-xs)',
                    }}
                  >
                    {post.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-xs)',
                      color: 'var(--color-ink-3)',
                      marginBottom: 'var(--space-sm)',
                    }}
                  >
                    {post.date} · {post.readTime}
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-sm)',
                      color: 'var(--color-ink-2)',
                      lineHeight: 1.7,
                      marginBottom: 'var(--space-md)',
                      flexGrow: 1,
                    }}
                  >
                    {post.excerpt}
                  </p>
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-sm)',
                      fontWeight: 500,
                      color: 'var(--color-accent)',
                      marginTop: 'auto',
                    }}
                  >
                    Weiterlesen →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Final CTA ── */}
      <ScrollReveal direction="none">
        <FinalCTASection />
      </ScrollReveal>

    </div>
  );
}
