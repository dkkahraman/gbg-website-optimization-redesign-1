export default function Datenschutz() {
  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-6">
      <h1 className="font-display font-bold text-4xl text-gbg-navy mb-8">Datenschutzerklärung</h1>
      
      <div className="prose prose-lg text-gbg-gray max-w-none space-y-6 flex flex-col gap-4">
        <p>Wir freuen uns über Ihr Interesse an unserer Website. Der Schutz Ihrer Privatsphäre ist für uns sehr wichtig. Nachstehend informieren wir Sie ausführlich über den Umgang mit Ihren Daten.</p>

        <section>
          <h2 className="font-display font-bold text-2xl text-gbg-navy mb-4 text-gbg-navy mt-4">1. Verantwortlicher</h2>
          <p>
            Verantwortlicher für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:<br />
            <strong>GBG – Consulting für betriebliche Altersversorgung GmbH</strong><br />
            Kaiser-Wilhelm-Str. 50<br />
            20355 Hamburg<br />
            E-Mail: info@gbg-consulting.de
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-2xl text-gbg-navy mb-4 text-gbg-navy mt-4">2. Erhebung und Speicherung personenbezogener Daten</h2>
          <p>
            <strong>a) Beim Besuch der Website:</strong><br />
            Beim Aufrufen unserer Website werden durch den auf Ihrem Endgerät zum Einsatz kommenden Browser automatisch Informationen an den Server unserer Website gesendet. Diese Informationen werden temporär in einem sog. Logfile gespeichert. 
          </p>
          <p>
            <strong>b) Bei Nutzung unseres Kontaktformulars oder bAV-Rechners:</strong><br />
            Bei Fragen jeglicher Art bieten wir Ihnen die Möglichkeit, mit uns über ein auf der Website bereitgestelltes Formular Kontakt aufzunehmen. Dabei ist die Angabe einer gültigen E-Mail-Adresse, Ihres Namens sowie Ihres Anliegens erforderlich, damit wir wissen, von wem die Anfrage stammt und um diese beantworten zu können. Die Datenverarbeitung zum Zwecke der Kontaktaufnahme mit uns erfolgt nach Art. 6 Abs. 1 S. 1 lit. a DSGVO auf Grundlage Ihrer freiwillig erteilten Einwilligung.
          </p>
          <p>
            Die Formulardaten sowie Interaktionen mit unserem bAV-Rechner können zur qualifizierten Beratung und Lead-Generierung an unser datenschutzkonformes System (Google Firebase) übermittelt und dort gespeichert werden.
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-2xl text-gbg-navy mb-4 text-gbg-navy mt-4">3. Weitergabe von Daten</h2>
          <p>
            Eine Übermittlung Ihrer persönlichen Daten an Dritte zu anderen als den im Folgenden aufgeführten Zwecken findet nicht statt. Wir geben Ihre persönlichen Daten nur an Dritte weiter, wenn:
          </p>
          <ul className="list-disc pl-5">
            <li>Sie Ihre nach Art. 6 Abs. 1 S. 1 lit. a DSGVO ausdrückliche Einwilligung dazu erteilt haben,</li>
            <li>die Weitergabe nach Art. 6 Abs. 1 S. 1 lit. f DSGVO zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen erforderlich ist und kein Grund zur Annahme besteht, dass Sie ein überwiegendes schutzwürdiges Interesse an der Nichtweitergabe Ihrer Daten haben,</li>
            <li>für den Fall, dass für die Weitergabe nach Art. 6 Abs. 1 S. 1 lit. c DSGVO eine gesetzliche Verpflichtung besteht, sowie</li>
            <li>dies gesetzlich zulässig und nach Art. 6 Abs. 1 S. 1 lit. b DSGVO für die Abwicklung von Vertragsverhältnissen mit Ihnen erforderlich ist.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display font-bold text-2xl text-gbg-navy mb-4 text-gbg-navy mt-4">4. Betroffenenrechte</h2>
          <p>Sie haben das Recht:</p>
          <ul className="list-disc pl-5">
            <li>gemäß Art. 15 DSGVO Auskunft über Ihre von uns verarbeiteten personenbezogenen Daten zu verlangen;</li>
            <li>gemäß Art. 16 DSGVO unverzüglich die Berichtigung unrichtiger oder Vervollständigung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen;</li>
            <li>gemäß Art. 17 DSGVO die Löschung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen;</li>
            <li>gemäß Art. 18 DSGVO die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen;</li>
            <li>gemäß Art. 20 DSGVO Ihre personenbezogenen Daten, die Sie uns bereitgestellt haben, in einem strukturierten, gängigen und maschinenlesebaren Format zu erhalten;</li>
            <li>gemäß Art. 7 Abs. 3 DSGVO Ihre einmal erteilte Einwilligung jederzeit gegenüber uns zu widerrufen sowie</li>
            <li>gemäß Art. 77 DSGVO sich bei einer Aufsichtsbehörde zu beschweren.</li>
          </ul>
        </section>
        <section>
          <h2 className="font-display font-bold text-2xl text-gbg-navy mb-4 mt-4">5. KI-gestützter Berater-Chat</h2>
          <p>
            Auf unserer Website betreiben wir einen KI-gestützten Chat-Assistenten, der auf der Gemini API von Google LLC (1600 Amphitheatre Parkway, Mountain View, CA 94043, USA) basiert.
          </p>
          <p><strong>Was verarbeitet wird:</strong><br/>
            Ihre Eingaben im Chat (Fragen und Nachrichten) werden an die Gemini API übermittelt und dort zur Generierung von Antworten verarbeitet.
          </p>
          <p><strong>Was NICHT verarbeitet wird:</strong><br/>
            Wir übermitteln keine personenbezogenen Daten (Name, E-Mail, Telefon) an die Gemini API. Der Chat dient ausschließlich allgemeinen Informationszwecken.
          </p>
          <p><strong>Rechtsgrundlage:</strong><br/>
            Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Bereitstellung eines informativen Kundenservices).
          </p>
          <p><strong>Hinweis:</strong><br/>
            Der Chat-Assistent ersetzt keine individuelle Rechtsberatung und gibt keine rechtsverbindlichen Auskünfte. Für konkrete Beratung wenden Sie sich bitte direkt an GBG Consulting.
          </p>
          <p>Weitere Informationen finden Sie unter: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-gbg-magenta hover:underline">policies.google.com/privacy</a></p>
        </section>

      </div>
    </div>
  );
}
