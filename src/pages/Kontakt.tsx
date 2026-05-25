/* Hallmark · genre: modern-minimal · designed-as-app · design-system: design.md
 * page: Kontakt — contact details + form
 * slop removed: decorative blur orbs (rounded-full blur-[80px]), rounded-full icon containers
 *   (bg-gbg-violet-pale/50, bg-gbg-magenta/10), "bAV" span with absolute rounded-full underline,
 *   rounded-3xl shadow-xl form panel, corner rounded-bl-full orb,
 *   unused cn + motion imports, bg-gbg-* / text-gbg-* classes
 */
import { Mail, Phone, MapPin } from 'lucide-react';
import ErsteinstufungWizard from '../components/features/ErsteinstufungWizard';

const ICON_STYLE: React.CSSProperties = {
  width: '18px',
  height: '18px',
  flexShrink: 0,
  color: 'var(--color-ink-3)',
  marginTop: '0.15em',
};

const ITEM_LABEL: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontSize: 'var(--text-xs)',
  fontWeight: 600,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: 'var(--color-ink-3)',
  marginBottom: '0.25rem',
};

const ITEM_DETAIL: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontSize: 'var(--text-sm)',
  color: 'var(--color-ink)',
  lineHeight: 1.6,
};

const CONTACT_ROW: React.CSSProperties = {
  display: 'flex',
  gap: 'var(--space-md)',
  alignItems: 'flex-start',
  padding: 'var(--space-md) 0',
  borderBottom: '1px solid var(--color-rule)',
};

export default function Kontakt() {
  return (
    <div
      id="kontakt-formular"
      style={{ paddingTop: 'var(--space-4xl)', paddingBottom: 'var(--space-3xl)' }}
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
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
            gap: 'var(--space-2xl)',
            alignItems: 'start',
          }}
        >
          {/* Left column — sticky contact info */}
          <div style={{ position: 'sticky', top: 'var(--space-4xl)' }}>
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
              Lassen Sie uns über Ihre bAV sprechen.
            </h1>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-md)',
                color: 'var(--color-ink-2)',
                lineHeight: 1.7,
                marginBottom: 'var(--space-2xl)',
                maxWidth: '480px',
              }}
            >
              Zögern Sie nicht. Wir bieten Ihnen eine kostenlose, ehrliche Bestandsaufnahme ohne
              versteckte Kosten oder Verkaufsdruck.
            </p>

            {/* Contact details — rule-separated rows, bare icons, no containers */}
            <address style={{ fontStyle: 'normal' }}>
              <div style={CONTACT_ROW}>
                <MapPin style={ICON_STYLE} />
                <div>
                  <p style={ITEM_LABEL}>Hamburg (Zentrale)</p>
                  <p style={ITEM_DETAIL}>
                    Kaiser-Wilhelm-Str. 50
                    <br />
                    20355 Hamburg
                  </p>
                </div>
              </div>

              <div style={CONTACT_ROW}>
                <MapPin style={ICON_STYLE} />
                <div>
                  <p style={ITEM_LABEL}>Köln</p>
                  <p style={ITEM_DETAIL}>Termine nach flexibler Vereinbarung</p>
                </div>
              </div>

              <div style={CONTACT_ROW}>
                <Phone style={ICON_STYLE} />
                <div>
                  <p style={ITEM_LABEL}>Telefon</p>
                  <a
                    href="tel:+494037418500"
                    style={{ ...ITEM_DETAIL, textDecoration: 'none' }}
                  >
                    040 / 37 41 85 0
                  </a>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  gap: 'var(--space-md)',
                  alignItems: 'flex-start',
                  padding: 'var(--space-md) 0',
                }}
              >
                <Mail style={ICON_STYLE} />
                <div>
                  <p style={ITEM_LABEL}>E-Mail</p>
                  <a
                    href="mailto:info@gbg-consulting.de"
                    style={{ ...ITEM_DETAIL, textDecoration: 'none' }}
                  >
                    info@gbg-consulting.de
                  </a>
                </div>
              </div>
            </address>
          </div>

          {/* Right column — form panel, no shadow-xl, no corner orb */}
          <div
            style={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-rule)',
              borderRadius: 'var(--radius-card)',
              padding: 'var(--space-xl)',
            }}
          >
            <ErsteinstufungWizard />
          </div>
        </div>
      </div>
    </div>
  );
}
