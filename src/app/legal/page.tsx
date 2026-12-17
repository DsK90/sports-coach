import type { Metadata } from "next";
import Link from "next/link";
import { getLegalOperatorBlock } from "@/lib/legal-content";

export const metadata: Metadata = {
  title: "Rechtliches & Hinweise",
  description:
    "Gesundheitshinweise, Datenschutz, Impressum und Mediennachweise von Sports Coach.",
  alternates: { canonical: "/legal" },
  robots: { index: true, follow: true },
};

export default function LegalPage() {
  const imprint = getLegalOperatorBlock();
  const aiOn = process.env.AI_ENABLED === "true";

  return (
    <div className="min-h-screen px-4 py-10 max-w-xl mx-auto w-full space-y-10 text-sm text-neutral-300 leading-relaxed">
      <div>
        <h1 className="text-xl font-semibold text-white mb-2">Rechtliche Hinweise</h1>
        <p className="text-neutral-500 text-xs">
          Stand: allgemeine Rahmeninformationen. Sie ersetzen keine individuelle Rechts- oder
          Medizinberatung.
        </p>
      </div>

      <section id="gesundheit" className="space-y-2 scroll-mt-8">
        <h2 className="text-base font-medium text-emerald-400">Gesundheit &amp; Training</h2>
        <p>
          <strong className="text-neutral-200">Keine medizinische Beratung:</strong> Diese App
          dient der Organisation und Dokumentation von Training. Sie stellt{" "}
          <strong>keine Diagnose, keine Therapie und keinen Ersatz für ärztliche oder
          physiotherapeutische Beratung</strong> dar.
        </p>
        <p>
          Trainiere nur im Rahmen deiner persönlichen Belastbarkeit. Bei Schmerzen, Unwohlsein,
          Vorerkrankungen oder nach Operationen wende dich <strong>vor</strong> intensiver
          Belastung an medizinisches Fachpersonal.
        </p>
        <p>
          Die Nutzung erfolgt auf <strong>eigenes Risiko</strong>. Es wird keine Garantie für
          Trainingsergebnisse, Gesundheit oder Fitnessziele übernommen.
        </p>
      </section>

      <section id="nutzung" className="space-y-2 scroll-mt-8">
        <h2 className="text-base font-medium text-emerald-400">Nutzung der App</h2>
        <p>
          Du verpflichtest dich, die App <strong>gesetzeskonform</strong> zu nutzen — insbesondere
          keine rechtswidrigen Inhalte einzustellen, keine Sicherheitsmechanismen zu umgehen und
          fremde Rechte (z.&nbsp;B. Urheber-, Marken-, Persönlichkeitsrechte) zu respektieren.
        </p>
        <p>
          <strong>Keine Rechtsberatung:</strong> Texte und Funktionen in der App sind keine
          Rechtsberatung. Für verbindliche Fragen wende dich an qualifizierte Rechtsanwält:innen.
        </p>
      </section>

      {aiOn ? (
        <section id="ki" className="space-y-2 scroll-mt-8">
          <h2 className="text-base font-medium text-emerald-400">KI-gestützte Funktionen</h2>
          <p>
            Wenn KI-Funktionen aktiv sind, können automatisch erzeugte Texte oder Vorschläge
            unvollständig oder fehlerhaft sein. <strong>Prüfe Inhalte</strong> vor der Umsetzung im
            Training; die App übernimmt keine Haftung für KI-Ausgaben.
          </p>
        </section>
      ) : null}

      <section id="medien" className="space-y-2 scroll-mt-8">
        <h2 className="text-base font-medium text-emerald-400">Medien &amp; Urheberrecht</h2>
        <p>
          Katalog-Bilder und -Medien werden nur angezeigt, wenn sie in der Datenbank mit einer
          klaren Lizenz- und Attribution-Logik hinterlegt sind (siehe technische Dokumentation im
          Projekt). Unklare oder nicht freigegebene Fremdmedien werden <strong>nicht</strong>{" "}
          dargestellt.
        </p>
        <p>
          Bildnachweise und Quellen findest du unter{" "}
          <Link href="/credits" className="text-emerald-400 underline">
            Credits
          </Link>{" "}
          (nach Anmeldung).
        </p>
      </section>

      <section id="datenschutz" className="space-y-2 scroll-mt-8">
        <h2 className="text-base font-medium text-emerald-400">Datenschutz (Kurzüberblick)</h2>
        <p>
          Es werden insbesondere Daten zur Kontoverwaltung (z.&nbsp;B. E-Mail, Name), Trainings-
          und Nutzungsdaten sowie ggf. technische Protokolle verarbeitet, soweit für den Betrieb
          der App erforderlich. E-Mail-Versand erfolgt über den konfigurierten Anbieter (z.&nbsp;B.
          Brevo), sofern eingestellt.
        </p>
        <p>
          Rechtsgrundlagen können insbesondere Vertragserfüllung (Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;b
          DSGVO) und berechtigtes Interesse (Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;f DSGVO) sein, je nach
          Verarbeitung. Du hast nach Maßgabe der DSGVO Rechte auf Auskunft, Berichtigung, Löschung,
          Einschränkung, Widerspruch und Datenübertragbarkeit sowie Beschwerde bei einer
          Aufsichtsbehörde.
        </p>
        <p>
          Zur Reichweitenmessung nutzen wir die selbst gehostete Analysesoftware Umami auf einem Server in der EU. Umami setzt keine Cookies und speichert keine personenbezogenen Daten; IP-Adressen werden nicht gespeichert. Rechtsgrundlage ist unser berechtigtes Interesse an einer datensparsamen Statistik (Art. 6 Abs. 1 lit. f DSGVO).
        </p>
        <p className="text-neutral-500 text-xs">
          Verantwortliche Stelle siehe Impressum. Für eine vollständige Datenschutzerklärung ist
          der Betreiber verantwortlich — diese Kurzfassung ersetzt sie nicht.
        </p>
      </section>

      <section id="impressum" className="space-y-2 scroll-mt-8">
        <h2 className="text-base font-medium text-emerald-400">Impressum / Anbieter</h2>
        {imprint.hasImprint ? (
          <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 px-3 py-2 text-neutral-200 whitespace-pre-line">
            {imprint.lines.join("\n")}
          </div>
        ) : (
          <p className="rounded-lg border border-amber-900/60 bg-amber-950/30 px-3 py-2 text-amber-200/90 text-xs">
            Für dieses System sind noch keine vollständigen Anbieterkennzeichnungen in den
            Umgebungsvariablen hinterlegt (<code className="text-amber-100">LEGAL_OPERATOR_*</code>
            ). Der <strong>Betreiber</strong> der Installation muss Impressum und ggf.
            vollständige Datenschutzerklärung nach geltendem Recht ergänzen und ausweisen —
            insbesondere bei öffentlicher oder geschäftsmäßiger Nutzung.
          </p>
        )}
      </section>

      <p className="text-center text-xs text-neutral-500 pt-4">
        <Link href="/" className="underline hover:text-neutral-300">
          ← Start
        </Link>
        {" · "}
        <Link href="/login" className="underline hover:text-neutral-300">
          Anmelden
        </Link>
      </p>
    </div>
  );
}
