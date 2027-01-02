import type { Metadata } from 'next';
import LegalPageShell from '@/app/components/LegalPageShell';
import { giscusDiscussionUrl, legalContact } from '@/lib/legal';

export const metadata: Metadata = {
  title: 'Datenschutz | Johannes Rabauer',
  description: 'Datenschutzerklärung für rabauer.dev.',
};

export default function DatenschutzPage() {
  return (
    <LegalPageShell
      title="Datenschutzerklärung"
      intro="Diese Datenschutzerklärung ist auf die aktuell technische Umsetzung von rabauer.dev zugeschnitten und bewusst auf die tatsächlich verwendeten Dienste beschränkt."
    >
      <h2>1. Verantwortlicher</h2>
      <p>
        Verantwortlich für die Verarbeitung personenbezogener Daten auf dieser Website ist:
      </p>
      <p>
        {legalContact.fullName}
        <br />
        {legalContact.streetAddress}
        <br />
        {legalContact.postalCodeCity}
        <br />
        {legalContact.country}
        <br />
        E-Mail:{' '}
        <a href={`mailto:${legalContact.email}`}>{legalContact.email}</a>
      </p>

      <h2>2. Hosting</h2>
      <p>
        Diese Website wird als statische Website über GitHub Pages bereitgestellt.
        Beim Aufruf der Website werden technisch erforderliche Verbindungsdaten verarbeitet,
        insbesondere IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Datei,
        Referrer-URL, Browsertyp und Betriebssystem.
      </p>
      <p>
        Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.
        Mein berechtigtes Interesse besteht in der sicheren und stabilen Bereitstellung
        dieser Website.
      </p>

      <h2>3. Kontaktaufnahme</h2>
      <p>
        Wenn Sie mich per E-Mail kontaktieren, verarbeite ich Ihre Angaben zur Bearbeitung
        der Anfrage und für eventuelle Anschlussfragen. Die Verarbeitung erfolgt je nach
        Anlass auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO oder Art. 6 Abs. 1 lit. f DSGVO.
      </p>

      <h2>4. Externe Links</h2>
      <p>
        Diese Website enthält Links zu externen Websites und Plattformen. Für Inhalte und
        Datenverarbeitung auf diesen externen Websites sind ausschließlich deren Betreiber
        verantwortlich.
      </p>

      <h2>5. Externe Bilder von GitHub und YouTube</h2>
      <p>
        Auf dieser Website werden einzelne Bilder direkt von externen Servern geladen.
        Dazu gehören insbesondere Profil- und Avatarbilder von GitHub beziehungsweise
        GitHub-CDNs, zum Beispiel über <strong>avatars.githubusercontent.com</strong>, sowie
        Video-Vorschaubilder von YouTube, zum Beispiel über <strong>img.youtube.com</strong>.
      </p>
      <p>
        Beim Laden dieser Bilder wird Ihre IP-Adresse an den jeweiligen Anbieter übermittelt.
        Außerdem können technische Verbindungsdaten verarbeitet werden. Die Verarbeitung erfolgt
        auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse besteht in
        einer ansprechenden und funktionalen Darstellung der Inhalte.
      </p>
      <p>
        Dabei kann eine Übermittlung personenbezogener Daten in Drittländer, insbesondere in
        die USA, nicht ausgeschlossen werden.
      </p>

      <h2>6. YouTube-Inhalte</h2>
      <p>
        Auf der Startseite werden YouTube-Playlists nicht eingebettet. Stattdessen werden dort
        Vorschaubilder angezeigt, die auf die jeweiligen Inhalte bei YouTube verlinken.
      </p>
      <p>
        In Blogbeiträgen werden einzelne YouTube-Videos ebenfalls nicht automatisch geladen. Eine
        Verbindung zu YouTube beziehungsweise Google wird erst hergestellt, wenn Sie das jeweilige
        Video aktiv freigeben und laden.
      </p>
      <p>
        Erst nach dieser Freigabe wird der eingebettete Inhalt von YouTube beziehungsweise Google
        geladen. Dabei können personenbezogene Daten, insbesondere Ihre IP-Adresse und technische
        Nutzungsdaten, an YouTube oder Google übermittelt werden. Außerdem können Cookies oder
        ähnliche Technologien eingesetzt werden.
      </p>
      <p>
        Die Verarbeitung des eingebetteten Players erfolgt erst nach Ihrer Einwilligung auf
        Grundlage von Art. 6 Abs. 1 lit. a DSGVO. Die Vorschaubilder selbst werden bereits beim
        Aufruf der Seite geladen; die damit verbundene Datenverarbeitung ist im Abschnitt zu
        externen Bildern beschrieben.
      </p>

      <h2>7. Kommentarfunktion mit Giscus</h2>
      <p>
        Die Kommentarfunktion wird auf dieser Website nicht automatisch geladen. Eine Verbindung
        zu Giscus beziehungsweise GitHub wird erst hergestellt, wenn Sie die Kommentarfunktion
        aktiv freigeben, indem Sie die Einwilligungsoption auswählen und anschließend die
        Kommentare laden.
      </p>
      <p>
        Nach der Freigabe können personenbezogene Daten, insbesondere Ihre IP-Adresse und
        technische Nutzungsdaten, an GitHub übermittelt werden. Wenn Sie selbst kommentieren,
        werden außerdem die von Ihnen eingegebenen Inhalte sowie gegebenenfalls Ihr GitHub-
        Benutzername und weitere mit Ihrem GitHub-Konto verbundene Informationen verarbeitet und
        öffentlich angezeigt.
      </p>
      <p>
        Die Verarbeitung erfolgt erst nach Ihrer Einwilligung auf Grundlage von Art. 6 Abs. 1
        lit. a DSGVO. Die Kommentare basieren technisch auf GitHub Discussions und werden unter
        <a href={giscusDiscussionUrl} target="_blank" rel="noopener noreferrer"> GitHub Discussions </a>
        verwaltet.
      </p>
      <p>
        Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen. Bereits
        erfolgte Datenverarbeitungen bleiben von einem Widerruf unberührt.
      </p>

      <h2>8. Cookies und Reichweitenmessung</h2>
      <p>
        Diese Website verwendet selbst keine Cookies zu Analyse-, Tracking- oder Marketingzwecken.
      </p>
      <p>
        Um zu sehen, wie oft die einzelnen Seiten besucht werden, nutze ich den Zähldienst{' '}
        <strong>GoatCounter</strong> (goatcounter.com). Betreiber ist Martin Tournoij, Irland; die
        Daten liegen nach seinen Angaben auf Servern der Hetzner Online GmbH in Finnland und
        Deutschland. Beim Aufruf einer Seite lädt Ihr Browser
        dafür ein unsichtbares, 1×1 Pixel großes Bild von rabauer.goatcounter.com. Dabei werden
        Ihre IP-Adresse, Kennung (User-Agent) und Sprache Ihres Browsers, der Zeitpunkt und die Adresse der
        aufgerufenen Seite übermittelt. Auf Ihrem Gerät wird dafür nichts gespeichert und nichts
        ausgelesen.
      </p>
      <p>
        Nach Angaben des Anbieters werden IP-Adresse und User-Agent nur bis zu 8 Stunden im
        Arbeitsspeicher gehalten, um mehrfache Aufrufe als einen Besuch zu zählen, und nicht
        dauerhaft gespeichert. Gespeichert werden nur zusammengefasste Zahlen, zum Beispiel Aufrufe
        pro Seite, Browser, Betriebssystem, Sprache und Land. Rückschlüsse auf einzelne Personen kann ich daraus nicht ziehen.
        Mehr dazu steht in der{' '}
        <a href="https://www.goatcounter.com/help/privacy" target="_blank" rel="noopener noreferrer">
          Datenschutzerklärung von GoatCounter
        </a>
        .
      </p>
      <p>
        Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes
        Interesse besteht darin, zu erfahren, welche Inhalte gelesen werden. Sie können dieser
        Verarbeitung aus Gründen, die sich aus Ihrer besonderen Situation ergeben, widersprechen;
        eine E-Mail an mich genügt. Sie können das Zählen auch selbst verhindern, indem Sie
        goatcounter.com in Ihrem Browser blockieren.
      </p>
      <p>
        Wenn Sie eingebettete YouTube-Videos in Blogbeiträgen oder die Kommentarfunktion mit
        Giscus aktiv freigeben, können die jeweiligen Drittanbieter eigene Cookies oder ähnliche
        Technologien einsetzen. Darauf habe ich keinen Einfluss.
      </p>

      <h2>9. Nutzung der YouTube API-Dienste</h2>
      <p>
        Für meinen eigenen YouTube-Kanal nutze ich ein selbst betriebenes Veröffentlichungswerkzeug
        („Social Publisher“, auf Basis der Open-Source-Software Postiz), das die{' '}
        <strong>YouTube API-Dienste</strong> (YouTube API Services) verwendet. Damit lade ich
        eigene Videos (YouTube Shorts) mit Titel, Beschreibung und Tags zeitgesteuert auf meinen
        Kanal hoch und rufe Statistiken zu meinen eigenen Videos ab. Das Werkzeug wird
        ausschließlich von mir für meinen eigenen Kanal genutzt; es ist nicht öffentlich zugänglich
        und verarbeitet keine Daten anderer YouTube-Nutzerinnen und -Nutzer.
      </p>
      <p>
        Mit der Nutzung der YouTube API-Dienste gelten die{' '}
        <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">
          Nutzungsbedingungen von YouTube
        </a>{' '}
        sowie die{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
          Datenschutzerklärung von Google
        </a>
        .
      </p>
      <p>
        Gespeichert werden dabei nur die für die Veröffentlichung nötigen Daten: das
        Zugriffstoken für meinen Kanal (OAuth 2.0), Kanalname und Kanal-ID, die geplanten Beiträge
        sowie Status und Statistiken meiner eigenen Videos. Diese Daten liegen ausschließlich auf
        einem privaten Server unter meiner Kontrolle, werden nicht an Dritte weitergegeben und
        nicht für Werbung verwendet.
      </p>
      <p>
        Der Zugriff des Werkzeugs auf ein Google-Konto kann jederzeit über die{' '}
        <a
          href="https://security.google.com/settings/security/permissions"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sicherheitseinstellungen des Google-Kontos
        </a>{' '}
        widerrufen werden; das gespeicherte Zugriffstoken ist danach unwirksam. Nach einem
        Widerruf oder dem Trennen des Kanals lösche ich das Zugriffstoken und die über die
        YouTube API-Dienste abgerufenen Daten innerhalb von 7 Tagen. Abgerufene Statistiken werden
        nicht länger als 30 Tage gespeichert, ohne aktualisiert zu werden.
      </p>

      <h2>10. Nutzung der TikTok-Schnittstellen</h2>
      <p>
        Dasselbe Werkzeug („Social Publisher“, auf Basis von Postiz) veröffentlicht meine eigenen
        Kurzvideos auch auf meinem eigenen TikTok-Konto. Dafür nutzt es die{' '}
        <strong>TikTok Login Kit</strong> und die <strong>TikTok Content Posting API</strong>:
        Ich verbinde mein Konto einmalig per OAuth 2.0, danach lädt das Werkzeug meine Videos
        mit Beschreibung zeitgesteuert hoch und ruft Profilangaben (Anzeigename, Profilbild)
        sowie Statistiken zu meinen eigenen Videos und meinem Konto ab. Das Werkzeug wird
        ausschließlich von mir für mein eigenes Konto genutzt; es ist nicht öffentlich zugänglich
        und verarbeitet keine Daten anderer TikTok-Nutzerinnen und -Nutzer.
      </p>
      <p>
        Dabei gelten die{' '}
        <a href="https://www.tiktok.com/legal/terms-of-service" target="_blank" rel="noopener noreferrer">
          Nutzungsbedingungen von TikTok
        </a>{' '}
        sowie die{' '}
        <a href="https://www.tiktok.com/legal/privacy-policy-eea" target="_blank" rel="noopener noreferrer">
          Datenschutzrichtlinie von TikTok
        </a>
        .
      </p>
      <p>
        Gespeichert werden nur das Zugriffstoken für mein Konto, Anzeigename und Konto-ID, die
        geplanten Beiträge sowie Status und Statistiken meiner eigenen Videos, ausschließlich auf
        einem privaten Server unter meiner Kontrolle. Die Daten werden nicht an Dritte
        weitergegeben und nicht für Werbung verwendet. Der Zugriff kann jederzeit in der
        TikTok-App unter Einstellungen und Datenschutz, Sicherheit, Apps und Dienste widerrufen
        werden; danach lösche ich das Zugriffstoken und die abgerufenen Daten innerhalb von 7 Tagen.
      </p>

      <h2>11. Browserspiele</h2>
      <p>
        Von dieser Website aus sind eigene Browserspiele verlinkt. Sie liegen unter{' '}
        <strong>johannesrabauer.github.io</strong> und werden ebenfalls über GitHub Pages
        bereitgestellt; dafür gilt Abschnitt 2 entsprechend. Die Spiele verwenden keine Cookies,
        keine Werbung und keine Webanalyse. Spielstände und Einstellungen werden nur im lokalen
        Speicher Ihres Browsers (Local Storage oder IndexedDB) abgelegt und nicht an mich übermittelt. Sie können
        sie jederzeit über Ihren Browser löschen.
      </p>
      <p>
        Das Spiel <strong>Lampmates</strong> bietet zusätzlich ein freiwilliges Online-Spiel zu
        zweit. Erst wenn Sie es starten, wird eine Verbindung zum Vermittlungsdienst PeerJS
        (0.peerjs.com) und zu einem STUN-Server von Google (stun.l.google.com) aufgebaut. Dabei
        wird Ihre IP-Adresse an diese Anbieter übermittelt. Anschließend sind beide Geräte direkt
        miteinander verbunden, sodass auch Ihre Mitspielerin oder Ihr Mitspieler Ihre IP-Adresse
        technisch sehen kann. Die Verarbeitung ist für das von Ihnen gewünschte Online-Spiel
        erforderlich (Art. 6 Abs. 1 lit. b DSGVO). Eine Übermittlung in die USA kann nicht
        ausgeschlossen werden. Ohne das Online-Spiel findet keine dieser Verbindungen statt.
      </p>
      <p>
        Auch <strong>Neon City</strong>, <strong>Glimmerdeep</strong>,{' '}
        <strong>Scooter Shooter</strong> und <strong>Sauerstern</strong> bieten ein freiwilliges
        Online-Spiel, Glimmerdeep und Sauerstern außerdem eine freiwillige Sicherung des
        Spielstands in Ihrem Google Drive. Verbindungen zu
        anderen Anbietern entstehen auch hier erst, wenn Sie diese Funktionen nutzen. Welche
        Anbieter beteiligt sind und welche Daten sie erhalten, steht in den Datenschutzhinweisen
        der Spiele:{' '}
        <a href="https://johannesrabauer.github.io/neon-city/privacy.html" target="_blank" rel="noopener noreferrer">Neon City</a>,{' '}
        <a href="https://johannesrabauer.github.io/glimmerdeep/privacy.html" target="_blank" rel="noopener noreferrer">Glimmerdeep</a>,{' '}
        <a href="https://johannesrabauer.github.io/k-multiplayer-3d-game/privacy.html" target="_blank" rel="noopener noreferrer">
          Scooter Shooter
        </a>
        ,{' '}
        <a href="https://johannesrabauer.github.io/k-space-work/privacy.html" target="_blank" rel="noopener noreferrer">Sauerstern</a>.
      </p>

      <h2>12. Ihre Rechte</h2>
      <p>
        Sie haben im Rahmen der gesetzlichen Vorgaben das Recht auf Auskunft über die Sie
        betreffenden personenbezogenen Daten sowie auf Berichtigung, Löschung, Einschränkung der
        Verarbeitung, Widerspruch gegen die Verarbeitung und auf Datenübertragbarkeit.
      </p>
      <p>
        Wenn eine Verarbeitung auf Ihrer Einwilligung beruht, können Sie diese Einwilligung
        jederzeit mit Wirkung für die Zukunft widerrufen.
      </p>
      <p>
        Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.
      </p>

      <h2>13. Stand</h2>
      <p>Stand: {legalContact.updatedAt}</p>
    </LegalPageShell>
  );
}
