import BrancheTemplate, { BrancheData } from '../../components/branchen/BrancheTemplate';

const data: BrancheData = {
  id: 'dienstleistung-beratung',
  name: 'Dienstleistung & Beratung',
  heroHeadline: 'bAV für Dienstleistungs- und Beratungsunternehmen',
  heroSubtext: 'Wissensarbeiter erwarten mehr als ein Gehalt — eine durchdachte bAV ist für wissensintensive Unternehmen ein entscheidender Recruiting-Faktor.',
  wasMachtBesonders: {
    title: 'Was die Branche besonders macht',
    bullets: [
      'Hochqualifizierte Mitarbeiter vergleichen Benefits aktiv und wechseln bei besseren Angeboten.',
      'Projektbasis und variable Vergütungsmodelle erfordern flexible bAV-Konzepte.',
      'GGF-Versorgung für Gesellschafter-Geschäftsführer oft der größte Einzelfall.'
    ]
  },
  probleme: {
    title: 'Typische bAV-Probleme in der Beratungsbranche',
    description: 'Was wir häufig antreffen:',
    items: [
      { title: 'Recruiting-Nachteil', desc: 'Bewerber fragen aktiv nach bAV. Wer nichts anzubieten hat, verliert top Kandidaten an Wettbewerber mit besserem Benefit-Paket.', color: 'border-l-gbg-navy' },
      { title: 'GGF-Altlasten', desc: 'Veraltete Pensionszusagen an Gründergeschäftsführer blockieren Unternehmensverkäufe und belasten die Bilanz erheblich.', color: 'border-l-gbg-violet' },
      { title: 'Variable Gehälter', desc: 'Boni und Sonderzahlungen werden selten in die bAV eingebracht — verschenktes Steuerpotenzial.', color: 'border-l-gbg-magenta' }
    ]
  },
  loesung: {
    title: 'Die GBG-Lösung für Dienstleister',
    items: [
      'bAV als Recruiting-Argument gezielt kommunizieren',
      'Flexible Modelle für variable Vergütungsstrukturen',
      'GGF-Versorgung rechtssicher gestalten und sanieren',
      'Pensionszusagen M&A-tauglich machen'
    ]
  },
  caseStudy: {
    title: 'IT-Beratungshaus (45 MA)',
    ausgangslage: 'Drei Gründer-GGFs mit alten Pensionszusagen aus den 2000ern. Geplanter Unternehmensverkauf scheiterte am Due-Diligence-Ergebnis zur bAV-Bilanz.',
    loesung: 'GBG erstellte versicherungsmathematische Gutachten, entwickelte ein CTA-Auslagerungskonzept und begleitete die Verhandlung mit dem Käufer.',
    ergebnis: 'Unternehmensverkauf erfolgreich abgeschlossen. Bilanzbereinigung von ca. 2,1 Mio. € erzielt.'
  },
  testimonial: {
    quote: 'Ohne GBG hätte unser Exit nicht geklappt. Die Gutachten waren präzise, die Kommunikation mit dem Käufer professionell.',
    author: 'Gründer & Geschäftsführer',
    role: 'IT-Beratung aus Hamburg'
  }
};

export default function Dienstleistung() { return <BrancheTemplate data={data} />; }
