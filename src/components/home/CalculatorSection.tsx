/* Hallmark · genre: modern-minimal · designed-as-app · design-system: design.md
 * section: CalculatorSection — bAV savings workbench
 * slop removed: rounded-3xl panel, rounded-full toggle buttons, rounded-2xl result cards,
 *   rounded-full insight dot-in-circle, shadow-lg shadow-gbg-magenta/20 CTA,
 *   decorative diagonal line background, bg-gbg-* color classes
 */
import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Info } from 'lucide-react';

const AG_ZUSCHLAG_OPTIONS = [15, 20, 25, 0];

export default function CalculatorSection() {
  const [bruttogehalt, setBruttogehalt] = useState(4500);
  const [mitarbeiter, setMitarbeiter] = useState(50);
  const [agZuschuss, setAgZuschuss] = useState(20);
  const [insight, setInsight] = useState('');
  const [isInsightLoading, setIsInsightLoading] = useState(false);

  const monthlyConversion = useMemo(() => {
    let conversion = bruttogehalt * 0.04;
    if (conversion > 322) conversion = 322;
    return conversion;
  }, [bruttogehalt]);

  const calculations = useMemo(() => {
    const agBeitrag = monthlyConversion * (agZuschuss / 100);
    const steuerErsparnisMAJaehrlich = monthlyConversion * 0.3 * 12;
    const svErsparnisAGJaehrlich = monthlyConversion * 0.2 * 12;
    const gesamtSVGespart = svErsparnisAGJaehrlich * mitarbeiter;
    const gesamtBeitragMonatlich = monthlyConversion + agBeitrag;
    const jahresSparbeitrag = gesamtBeitragMonatlich * 12;
    const jahre = 30;
    const rendite = 0.04;
    const projiziertesKapitalMit67 =
      jahresSparbeitrag * ((Math.pow(1 + rendite, jahre) - 1) / rendite);
    return {
      steuerErsparnisMA: steuerErsparnisMAJaehrlich,
      svErsparnisAG: svErsparnisAGJaehrlich,
      gesamtErsparnisAG: gesamtSVGespart,
      kapitalMit67: projiziertesKapitalMit67,
    };
  }, [monthlyConversion, mitarbeiter, agZuschuss]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInsightLoading(true);
      setInsight(
        'Diese Zahlen basieren auf pauschalen Annahmen. Für eine belastbare, individuelle Berechnung nach Ihren Unternehmensdaten fordern Sie gerne unsere kostenlose Analyse an.'
      );
      setIsInsightLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [bruttogehalt, mitarbeiter, calculations]);

  const formatEuro = (val: number) =>
    new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <section
      style={{
        backgroundColor: 'var(--color-ink)',
        color: 'var(--color-paper)',
        paddingTop: 'var(--space-3xl)',
        paddingBottom: 'var(--space-3xl)',
      }}
      id="bav-rechner"
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 var(--space-lg)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'var(--space-2xl)',
          alignItems: 'flex-start',
        }}
      >
        {/* Context column */}
        <div
          style={{
            flex: '1 1 300px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-display-s)',
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              color: 'var(--color-paper)',
              marginBottom: 'var(--space-lg)',
              overflowWrap: 'anywhere',
              minWidth: 0,
            }}
          >
            Rechnen Sie mit uns.{' '}
            <span style={{ color: 'oklch(88% 0.060 5)' }}>
              Wie viel kann Ihr Unternehmen sparen?
            </span>
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-md)',
              color: 'oklch(98% 0.004 264 / 0.65)',
              lineHeight: 1.7,
              marginBottom: 'var(--space-lg)',
            }}
          >
            Die betriebliche Altersversorgung (§3 Nr. 63 EStG) bietet signifikante staatliche
            Förderungen. Erleben Sie, wie sich eine bAV für Ihre Mitarbeiter und Ihre
            Lohnnebenkosten auszahlt.
          </p>
          <div
            style={{
              backgroundColor: 'oklch(98% 0.004 264 / 0.05)',
              border: '1px solid oklch(98% 0.004 264 / 0.10)',
              borderRadius: 'var(--radius-md)',
              padding: 'var(--space-md)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: 'var(--space-sm)',
            }}
          >
            <Info
              style={{
                width: '16px',
                height: '16px',
                color: 'var(--color-accent)',
                flexShrink: 0,
                marginTop: '0.15em',
              }}
            />
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-xs)',
                color: 'oklch(98% 0.004 264 / 0.50)',
                lineHeight: 1.6,
              }}
            >
              Diese Berechnung ist eine modellhafte Hochrechnung (Annahme: 4% Entgeltumwandlung,
              30 Jahre Laufzeit, 4% Rendite pa) und ersetzt keine steuerliche Beratung oder ein
              exaktes mathematisches Gutachten.
            </p>
          </div>
        </div>

        {/* Calculator panel */}
        <div
          style={{
            flex: '2 1 380px',
            minWidth: 0,
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-rule)',
            borderRadius: 'var(--radius-card)',
            padding: 'var(--space-lg)',
            boxShadow: '0 4px 32px oklch(18% 0.1 264 / 0.20)',
          }}
        >
          {/* Inputs */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-lg)',
              marginBottom: 'var(--space-lg)',
            }}
          >
            {/* Slider: Bruttogehalt */}
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  marginBottom: 'var(--space-sm)',
                }}
              >
                <label
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    color: 'var(--color-ink)',
                    fontSize: 'var(--text-base)',
                  }}
                >
                  Durchschn. Bruttogehalt
                </label>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-2xl)',
                    fontWeight: 700,
                    color: 'var(--color-accent)',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {formatEuro(bruttogehalt)}
                </span>
              </div>
              <div
                style={{
                  backgroundColor: 'var(--color-ink)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.5rem',
                }}
              >
                <input
                  type="range"
                  min={2000}
                  max={10000}
                  step={100}
                  value={bruttogehalt}
                  onChange={(e) => setBruttogehalt(Number(e.target.value))}
                  className="gbg-slider"
                />
              </div>
            </div>

            {/* Slider: Mitarbeiterzahl */}
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  marginBottom: 'var(--space-sm)',
                }}
              >
                <label
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    color: 'var(--color-ink)',
                    fontSize: 'var(--text-base)',
                  }}
                >
                  Mitarbeiteranzahl
                </label>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-2xl)',
                    fontWeight: 700,
                    color: 'var(--color-accent)',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {mitarbeiter}
                </span>
              </div>
              <div
                style={{
                  backgroundColor: 'var(--color-ink)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.5rem',
                }}
              >
                <input
                  type="range"
                  min={1}
                  max={500}
                  value={mitarbeiter}
                  onChange={(e) => setMitarbeiter(Number(e.target.value))}
                  className="gbg-slider"
                />
              </div>
            </div>

            {/* Toggle: AG-Zuschuss */}
            <div>
              <label
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  color: 'var(--color-ink)',
                  fontSize: 'var(--text-base)',
                  display: 'block',
                  marginBottom: 'var(--space-sm)',
                }}
              >
                AG-Zuschuss (Förderung)
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)' }}>
                {AG_ZUSCHLAG_OPTIONS.map((val) => {
                  const isActive = agZuschuss === val;
                  return (
                    <button
                      key={val}
                      onClick={() => setAgZuschuss(val)}
                      style={{
                        padding: '0.375rem 1rem',
                        borderRadius: 'var(--radius-pill)',
                        fontFamily: 'var(--font-body)',
                        fontSize: 'var(--text-sm)',
                        fontWeight: 500,
                        cursor: 'pointer',
                        backgroundColor: isActive ? 'var(--color-accent)' : 'transparent',
                        color: isActive ? 'var(--color-accent-ink)' : 'var(--color-ink-2)',
                        border: isActive
                          ? '1px solid var(--color-accent)'
                          : '1px solid var(--color-rule)',
                        transition: `background-color var(--dur-short) var(--ease-out), color var(--dur-short) var(--ease-out), border-color var(--dur-short) var(--ease-out)`,
                      }}
                    >
                      {val === 0 ? 'Individuell (0%)' : `${val}%`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div
            style={{
              height: '1px',
              backgroundColor: 'var(--color-rule)',
              marginBottom: 'var(--space-lg)',
            }}
          />

          {/* Result cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))',
              gap: 'var(--space-sm)',
              marginBottom: 'var(--space-lg)',
            }}
          >
            {[
              {
                key: `ma-steuer-${calculations.steuerErsparnisMA}`,
                label: 'Ø Steuerersparnis MA / Jahr',
                value: formatEuro(calculations.steuerErsparnisMA),
                accent: false,
              },
              {
                key: `ag-sv-${calculations.svErsparnisAG}`,
                label: 'Ø SV-Ersparnis AG pro Kopf / Jahr',
                value: formatEuro(calculations.svErsparnisAG),
                accent: false,
              },
              {
                key: `gesamt-${calculations.gesamtErsparnisAG}`,
                label: 'Gesamt-Ersparnis AG / Jahr',
                value: formatEuro(calculations.gesamtErsparnisAG),
                accent: true,
              },
              {
                key: `kapital-${calculations.kapitalMit67}`,
                label: 'Kapital pro MA mit 67 Jahren',
                value: formatEuro(calculations.kapitalMit67),
                accent: true,
              },
            ].map((card) => (
              <motion.div
                key={card.key}
                initial={{ scale: 0.97, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{
                  padding: 'var(--space-md)',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: card.accent ? 'var(--color-paper-2)' : 'var(--color-paper-2)',
                  border: '1px solid var(--color-rule)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--color-ink-2)',
                    marginBottom: '0.25rem',
                    lineHeight: 1.4,
                  }}
                >
                  {card.label}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: card.accent ? 'var(--text-3xl)' : 'var(--text-2xl)',
                    fontWeight: 700,
                    color: card.accent ? 'var(--color-accent)' : 'var(--color-ink)',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {card.value}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Insight text */}
          <AnimatePresence mode="wait">
            <motion.div
              key={insight || 'loading'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                marginBottom: 'var(--space-lg)',
                padding: 'var(--space-md)',
                backgroundColor: 'var(--color-paper-2)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-rule)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 'var(--space-sm)',
              }}
            >
              <Info
                style={{
                  width: '16px',
                  height: '16px',
                  color: 'var(--color-accent)',
                  flexShrink: 0,
                  marginTop: '0.15em',
                }}
              />
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 500,
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-ink)',
                  lineHeight: 1.6,
                }}
              >
                {isInsightLoading && !insight ? 'Analysiere Potenzial…' : insight}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* CTA */}
          <div style={{ textAlign: 'center' }}>
            <button
              onClick={async () => {
                try {
                  await fetch('/api/bav-calculator', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      grossSalary: bruttogehalt,
                      employees: mitarbeiter,
                      contribution: agZuschuss,
                      results: calculations,
                      convertedToLead: false,
                    }),
                  });
                  document
                    .getElementById('kontakt-formular')
                    ?.scrollIntoView({ behavior: 'smooth' });
                } catch (e) {
                  console.error('Failed to save stat', e);
                }
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                fontWeight: 500,
                color: 'var(--color-accent-ink)',
                backgroundColor: 'var(--color-accent)',
                padding: '0.75rem 1.5rem',
                borderRadius: 'var(--radius-pill)',
                border: 'none',
                cursor: 'pointer',
                marginBottom: 'var(--space-xs)',
                transition: `background-color var(--dur-short) var(--ease-out)`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = 'oklch(58% 0.200 5)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-accent)';
              }}
            >
              Ihre individuelle bAV-Analyse anfragen
              <ArrowRight style={{ width: '16px', height: '16px' }} />
            </button>
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-xs)',
                color: 'var(--color-ink-3)',
              }}
            >
              Kostenlos &amp; unverbindlich — Antwort in 24h
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
