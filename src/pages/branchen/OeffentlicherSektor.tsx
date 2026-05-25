import BrancheTemplate, { BrancheData } from '../../components/branchen/BrancheTemplate';

const data: BrancheData = {
  id: 'oeffentlicher-sektor',
  name: 'Öffentlicher Sektor',
  heroHeadline: 'Vorsorge für den Öffentlichen Sektor',
  heroSubtext: 'Ergänzende Versorgungskonzepte neben der VBL / ZVK für kommunale Arbeitgeber und öffentliche Einrichtungen.',
  wasMachtBesonders: {
    title: 'Was die Branche besonders macht',
    bullets: [
      'Stark reglementiertes Umfeld mit Pflichtversorgungen (VBL/ZVK).',
      'Besondere Haushaltvorgaben und Budgetrestriktionen.',
      'Spezielle Tarifverträge (TVöD, TV-L) mit eigenen bAV-Regelungen.'
    ]
  },
  probleme: {
    title: 'Typische bAV-Probleme im öffentlichen Sektor',
    description: 'Was wir häufig antreffen:',
    items: [
      { title: 'Fehlende Flexibilität', desc: 'Starrheit von VBL/ZVK lässt wenig Spielraum für individuelle Mitarbeiter-Incentivierung.', color: 'border-l-gbg-navy' },
      { title: 'Besitzstandswahrung', desc: 'Schwierigkeiten bei Neuordnungen von Altverträgen und übergeleiteten Versorgungsanwärtern.', color: 'border-l-gbg-violet' },
      { title: 'Bürokratie', desc: 'Ausschreibungsregularien behindern schnelle Optimierungen der Benefits.', color: 'border-l-gbg-magenta' }
    ]
  },
  loesung: {
    title: 'Die GBG-Lösung für öffentliche Arbeitgeber',
    items: [
      'Ergänzende Eigenbeteiligungs-Modelle rechtssicher implementieren',
      'Gutachten zur Bewertung von Rückstellungen und Verpflichtungen',
      'Begleitung von Ausschreibungsverfahren für bAV-Dienstleister'
    ]
  },
  caseStudy: {
    title: 'Kommunalunternehmen (150 MA)',
    ausgangslage: 'Wunsch nach zusätzlicher arbeitgeberfinanzierter Versorgung, kollidierte mit tariflichen Vorschriften.',
    loesung: 'Prüfung und Konzeption eines rechtssicheren, ergänzenden Direktversicherungs-Modells neben der ZVK.',
    ergebnis: 'Erfolgreiche Einführung eines attraktiven Zusatz-Benefits bei voller Tarifkonformität.'
  },
  testimonial: {
    quote: 'GBG hat uns sicher durch den tariflichen Dschungel navigiert. Sehr pragmatische und belastbare Beratung.',
    author: 'Kaufmännische Leitung',
    role: 'Stadtwerke'
  }
};

export default function OeffentlicherSektor() { return <BrancheTemplate data={data} />; }
