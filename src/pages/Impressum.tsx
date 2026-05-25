export default function Impressum() {
  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-6">
      <h1 className="font-display font-bold text-4xl text-gbg-navy mb-8">Impressum</h1>
      
      <div className="prose prose-lg text-gbg-gray max-w-none space-y-6">
        <section>
          <h2 className="font-display font-bold text-2xl text-gbg-navy mb-4">Angaben gemäß § 5 TMG</h2>
          <p>
            <strong>GBG – Consulting für betriebliche Altersversorgung GmbH</strong><br />
            Kaiser-Wilhelm-Str. 50<br />
            20355 Hamburg
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-2xl text-gbg-navy mb-4">Vertreten durch die Geschäftsführer</h2>
          <p>
            Dipl.-Hdl. Mario Cornils<br />
            Dipl.-Kfm. Uwe Henke
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-2xl text-gbg-navy mb-4">Kontakt</h2>
          <p>
            Telefon: 040 / 37 41 85 0<br />
            E-Mail: info@gbg-consulting.de
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-2xl text-gbg-navy mb-4">Registereintrag</h2>
          <p>
            Eintragung im Handelsregister.<br />
            Registergericht: Amtsgericht Hamburg<br />
            {/* TODO: HRB-Nummer bei Amtsgericht Hamburg eintragen */}
            Registernummer: [HRB-Nummer bei Amtsgericht Hamburg eintragen]
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-2xl text-gbg-navy mb-4">
            Umsatzsteuer-ID
          </h2>
          <p>
            {/* TODO: USt-ID hier eintragen */}
            Umsatzsteuer-Identifikationsnummer gemäß § 27 a UStG:
            DE [USt-ID hier eintragen]
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-2xl text-gbg-navy mb-4">Zulassung und Aufsichtsbehörde</h2>
          <p>
            Zugelassen als Versicherungsmakler gemäß § 34d Abs. 1 GewO.<br />
            Registrierungsnummer: D-HUKP-37KIA-85<br />
            Zuständige Aufsichtsbehörde: Handelskammer Hamburg<br />
            Die GBG Consulting GmbH ist ein Tochterunternehmen der Gothaer Lebensversicherung AG.
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-2xl text-gbg-navy mb-4">Schlichtungsstellen</h2>
          <p>
            Für außergerichtliche Streitbeilegungen können folgende Schlichtungsstellen angerufen werden:<br />
            Versicherungsombudsmann e.V.<br />
            Postfach 08 06 32, 10006 Berlin<br />
            <a href="https://www.versicherungsombudsmann.de" target="_blank" rel="noopener noreferrer" className="text-gbg-magenta hover:underline">www.versicherungsombudsmann.de</a>
          </p>
          <p className="mt-4">
            EU-Streitschlichtung:<br />
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:<br />
            <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-gbg-magenta hover:underline">https://ec.europa.eu/consumers/odr/</a><br />
            Unsere E-Mail-Adresse: info@gbg-consulting.de
          </p>
        </section>
      </div>
    </div>
  );
}
