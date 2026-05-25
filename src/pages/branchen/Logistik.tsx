import BrancheTemplate, { BrancheData } from '../../components/branchen/BrancheTemplate';

const logistikData: BrancheData = {
  id: 'logistik-transport',
  name: 'Logistik & Transport',
  heroHeadline: 'Betriebliche Altersversorgung für Logistik- und Transportunternehmen',
  heroSubtext: 'Hohe Fluktuation, komplexe Tarifverträge und dezentrale Belegschaften machen bAV in der Logistik herausfordernd. Wir machen es einfach.',
  wasMachtBesonders: {
    title: 'Was Logistik besonders macht',
    bullets: [
      'Hohe Fluktuation bei Fahrern und Lagerpersonal erfordert schlanke Verwaltungsprozesse.',
      'Schichtarbeit und Außeneinsätze erschweren persönliche Beratungstermine vor Ort.',
      'Tarifverträge (z.B. im Speditionsgewerbe) setzen strikte Rahmenbedingungen für die Umsetzung.'
    ]
  },
  probleme: {
    title: 'Typische bAV-Probleme in der Logistik',
    description: 'Diese Herausforderungen hören wir immer wieder:',
    items: [
      {
        title: "Niemand ist greifbar",
        desc: "Die Mitarbeiter sind ständig unterwegs oder auf Schicht — niemand nimmt sich Zeit für komplexe bAV-Gespräche.",
        color: "border-l-gbg-navy"
      },
      {
        title: "Verwaltungs-Stau",
        desc: "Ständiges Kommen und Gehen in der Belegschaft macht die bAV-Verwaltung für HR extrem aufwändig und fehleranfällig.",
        color: "border-l-gbg-violet"
      },
      {
        title: "Veraltete Konzepte",
        desc: "Die Versorgungsordnung stammt aus anderen Zeiten und ist nicht mehr konform mit aktuellen Tarifvorgaben.",
        color: "border-l-gbg-magenta"
      }
    ]
  },
  loesung: {
    title: 'Die GBG-Lösung für Logistik',
    items: [
      'Digitale und asynchrone Mitarbeiterberatung (Video, App, E-Mail)',
      'Vollautomatisierte Portallösungen bei Eintritt und Austritt',
      'Aufbau einer Versorgungsordnung exakt nach Branchen-Tarifvorgaben',
      'Minimierung der Arbeitgeberhaftung durch saubere Dokumentation'
    ]
  },
  caseStudy: {
    title: 'Mittelständische Spedition (350 MA)',
    ausgangslage: 'HR war wöchentlich 10 Stunden mit der Abwicklung von bAV-Verträgen ausscheidender Fahrer beschäftigt. Die Durchdringungsquote bei neuen Fahrern lag unter 15%.',
    loesung: 'Implementierung des digitalen GBG-Portals & vollautomatischer Arbeitgeberzuschuss nach Tarif.',
    ergebnis: 'HR-Aufwand auf 1h/Woche reduziert. Durchdringungsquote stieg innerhalb von 6 Monaten auf 65%.'
  },
  testimonial: {
    quote: "GBG hat verstanden, dass unsere Leute hinter dem Steuer sitzen, nicht am Schreibtisch. Die digitale Abwicklung ist ein Gamechanger.",
    author: "Personalleiterin",
    role: "Spedition aus Norddeutschland"
  }
};

export default function LogistikTransport() {
  return <BrancheTemplate data={logistikData} />;
}
