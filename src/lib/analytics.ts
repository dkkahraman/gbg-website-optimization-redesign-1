declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

export const GA_TRACKING_ID = import.meta.env.VITE_GA_ID || '';

export const trackEvent = (
  action: string,
  category: string,
  label?: string,
  value?: number
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

export const events = {
  // Wizard
  wizardStart:        () => trackEvent('wizard_start', 'conversion'),
  wizardStep:         (n: number) => trackEvent(`wizard_step_${n}`, 'conversion'),
  wizardComplete:     () => trackEvent('wizard_complete', 'conversion'),

  // Scanner
  scannerStart:       () => trackEvent('scanner_start', 'engagement'),
  scannerComplete:    (s: string) => trackEvent('scanner_complete', 'conversion', s),

  // Rechnungszins
  zinsWidgetView:     () => trackEvent('zins_widget_view', 'engagement'),
  zinsCTAClick:       () => trackEvent('zins_cta_click', 'conversion'),

  // Chat
  chatOpen:           () => trackEvent('chat_open', 'engagement'),
  chatMessage:        () => trackEvent('chat_message', 'engagement'),

  // Kontakt
  contactFormStart:   () => trackEvent('contact_start', 'conversion'),
  contactFormSubmit:  () => trackEvent('contact_submit', 'conversion'),

  // Navigation
  navCTAClick:        () => trackEvent('nav_cta_click', 'conversion'),
  heroPrimaryClick:   () => trackEvent('hero_primary_cta', 'conversion'),
  heroSecondaryClick: () => trackEvent('hero_secondary_cta', 'engagement'),

  // Inhalte
  blogArticleRead:    (t: string) => trackEvent('blog_read', 'content', t),
  urteilRead:         (a: string) => trackEvent('urteil_read', 'content', a),
  brancheView:        (b: string) => trackEvent('branche_view', 'content', b),
};
