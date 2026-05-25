import BrancheTemplate, { BrancheData } from '../../components/branchen/BrancheTemplate';

const data: BrancheData = {
  id: 'gesundheitswesen',
  name: 'Gesundheitswesen',
  heroHeadline: 'bAV für das Gesundheitswesen & Kliniken',
  heroSubtext: 'Spezifische Tarifstrukturen und hoher Fachkräftemangel erfordern passgenaue und rechtssichere Betriebsrenten.',
  wasMachtBesonders: {
    title: 'Was die Branche besonders macht',
    bullets: [
      'Strenge tarifliche Bindungen (z.B. TVöD, AVR).',
      'Hoher Anteil an Schichtarbeit und Teilzeitkräften.',
      'Extremer Wettbewerb um qualifiziertes Pflegepersonal und Ärzte.'
    ]
  },
  probleme: {
    title: 'Typische bAV-Probleme im Gesundheitswesen',
    description: 'Was wir häufig antreffen:',
    items: [
      { title: 'Tarifkonflikte', desc: 'Unklare Regelungen bei der Umsetzung tarifvertraglicher bAV-Vorgaben.', color: 'border-l-gbg-navy' },
      { title: 'Verwaltungslast', desc: 'Hohe Fluktuation und viele Teilzeitmodelle führen zu enormem administrativen Aufwand.', color: 'border-l-gbg-violet' },
      { title: 'Kommunikationsdefizite', desc: 'Mitarbeiter verstehen den Wert der Zusatzversorgung oft nicht, da die Aufklärung fehlt.', color: 'border-l-gbg-magenta' }
    ]
  },
  loesung: {
    title: 'Die GBG-Lösung für das Gesundheitswesen',
    items: [
      'Rechtssichere Umsetzung tariflicher Vorgaben (Zusatzversorgungskassen etc.)',
      'Digitale bAV-Verwaltung zur Entlastung der HR-Abteilung',
      'Zielgruppengerechte Mitarbeiterkommunikation'
    ]
  },
  caseStudy: {
    title: 'Privatklinik (300 MA)',
    ausgangslage: 'Geringe Beteiligung an der bAV durch unklare Kommunikation und hohen Aufwand.',
    loesung: 'Implementierung eines neuen, einheitlichen Versorgungswerks mit Arbeitgeberzuschuss und digitalen Info-Veranstaltungen.',
    ergebnis: 'Steigerung der Teilnahmequote von 15% auf 68% innerhalb eines Jahres.'
  },
  testimonial: {
    quote: 'Dank GBG verstehen unsere Mitarbeiter endlich, was sie von der bAV haben. Ein echter Gewinn fürs Recruiting.',
    author: 'HR-Leitung',
    role: 'Privatklinik Verbund'
  }
};

export default function Gesundheitswesen() { return <BrancheTemplate data={data} />; }
