import BrancheTemplate, { BrancheData } from '../../components/branchen/BrancheTemplate';

const handelData: BrancheData = {
  id: 'handel-einzelhandel',
  name: 'Handel & Einzelhandel',
  heroHeadline: 'Betriebliche Altersversorgung für den Handel',
  heroSubtext: 'Steigern Sie Ihre Arbeitgeberattraktivität im Kampf um Fachkräfte auf der Fläche — mit einer bAV, die von Ihren Mitarbeitern verstanden und geschätzt wird.',
  wasMachtBesonders: {
    title: 'Was den Handel besonders macht',
    bullets: [
      'Starker Wettbewerb um Verkaufspersonal und Filial-Leiter.',
      'Hoher Anteil an Teilzeitkräften und Minijobbern erfordert passgenaue Modelle.',
      'Dezentrale Filialstrukturen machen eine einheitliche Kommunikation zur Herausforderung.'
    ]
  },
  probleme: {
    title: 'Typische bAV-Probleme im Handel',
    description: 'Hier hakt es oft am meisten:',
    items: [
      {
        title: "Kommunikationslücken",
        desc: "Informationen dringen selten bis in die einzelnen Filialen durch. Mitarbeiter wissen oft gar nicht, welche Benefits es gibt.",
        color: "border-l-gbg-navy"
      },
      {
        title: "Teilzeit-Fallen",
        desc: "Viele Mitarbeiter in Teilzeit denken, eine bAV lohnt sich für sie nicht — und verzichten auf wertvolle Zuschüsse.",
        color: "border-l-gbg-violet"
      },
      {
        title: "Bürokratie-Wahnsinn",
        desc: "Hunderte Verträge mit kleinen Beiträgen verursachen bei der Gehaltsabrechnung massiven manuellen Aufwand.",
        color: "border-l-gbg-magenta"
      }
    ]
  },
  loesung: {
    title: 'Die GBG-Lösung für den Handel',
    items: [
      'Gezielte, verständliche Kommunikationskampagnen für die Fläche',
      'Besondere Modelle für Teilzeitkräfte und Geringverdiener (z.B. § 100 EStG)',
      'Konsolidierung bestehender Altverträge',
      'Digitale Schnittstellen direkt zur Gehaltsabrechnung (DATEV etc.)'
    ]
  },
  caseStudy: {
    title: 'Regionale Einzelhandelskette (420 MA)',
    ausgangslage: 'Extremer Fachkräftemangel auf der Fläche. Die bestehende bAV wurde von weniger als 20% des Personals genutzt, primär von der Zentrale.',
    loesung: 'Neuaufbau der Versorgungsordnung mit Fokus auf Arbeitgeberzuschuss & Schulung der Filialleiter als Multiplikatoren.',
    ergebnis: 'Deutliche Steigerung der Arbeitgeberattraktivität: 80% der Neuzugänge entscheiden sich nun aktiv für die bAV.'
  },
  testimonial: {
    quote: "Endlich eine bAV-Lösung, die nicht nach Aktenschrank riecht, sondern von unseren Teams in den Märkten sofort verstanden wird.",
    author: "Geschäftsführer",
    role: "Handelsunternehmen aus NRW"
  }
};

export default function Handel() {
  return <BrancheTemplate data={handelData} />;
}
