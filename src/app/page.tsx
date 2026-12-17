import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LegalFooterLinks } from "@/components/LegalFooterLinks";
import { FAQ_ITEMS, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "Sports Coach — Training, klar und ohne Umweg",
    description: SITE_DESCRIPTION,
  },
};

const STEPS = [
  {
    n: "1",
    title: "Kurz einrichten",
    text: "Ziele, Equipment und Schonzonen. Danach weiß die App, womit du trainierst.",
  },
  {
    n: "2",
    title: "Training starten",
    text: "Heute liegt ein Plan bereit. Du loggst Satz, Wiederholungen und Gewicht — groß genug fürs Gym.",
  },
  {
    n: "3",
    title: "Fortschritt sehen",
    text: "Wochenvolumen, persönliche Rekorde und die Historie bleiben an einem Ort.",
  },
] as const;

const FEATURES = [
  {
    title: "Ein Plan für heute",
    text: "Kein Stapel aus Menüs. Du siehst das nächste Training und einen klaren Start.",
  },
  {
    title: "Loggen mit dem Daumen",
    text: "Sätze, Wiederholungen und Gewicht mit großen Flächen. Die Übung bleibt im Blick, die Anleitung klappt auf, wenn du sie brauchst.",
  },
  {
    title: "Dein Equipment",
    text: "Hanteln, Bänder oder Studio-Geräte. Der Tagesplan nutzt, was du hinterlegt hast.",
  },
  {
    title: "Schonzonen",
    text: "Schulter, Knie, Rücken: markierte Zonen fließen in die Planung ein, statt jede Übung gleich zu behandeln.",
  },
  {
    title: "Ruhiger Workout-Modus",
    text: "Während des Trainings bleibt die Navigation weg. Fortschritt, Satz und Pause sind das, was zählt.",
  },
  {
    title: "Nachvollziehbar",
    text: "Volumen pro Woche, Rekorde und ein Export deiner Trainings — ohne öffentliches Profil.",
  },
] as const;

function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: SITE_NAME,
        applicationCategory: "HealthApplication",
        operatingSystem: "Web",
        url: SITE_URL,
        inLanguage: "de",
        description: SITE_DESCRIPTION,
        featureList: FEATURES.map((feature) => feature.title),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd()).replace(/</g, "\\u003c"),
        }}
      />

      <header className="sticky top-0 z-20 border-b border-neutral-800/80 bg-neutral-950/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4">
          <Link href="/" className="inline-flex items-center gap-2 font-semibold text-emerald-400">
            <Image
              src="/favicon-32x32.png"
              alt=""
              width={18}
              height={18}
              className="rounded-[3px]"
            />
            Sports Coach
          </Link>
          <nav className="flex items-center gap-2 text-sm" aria-label="Öffentlich">
            <Link href="/login" className="px-3 py-2 text-neutral-300 hover:text-white">
              Anmelden
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-emerald-500 px-4 py-2 font-semibold text-neutral-950 hover:bg-emerald-400"
            >
              Loslegen
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-4 pb-16 pt-14 sm:pt-20">
          <p className="text-sm font-medium text-emerald-400">Persönlicher Trainingsbegleiter</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Sports Coach. Dein Training, klar und ohne Umweg.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-400">
            Ein Tagesplan, ein Startknopf, Satz für Satz. Sports Coach hält das Training
            übersichtlich — auf dem Handy, zwischen den Sätzen, ohne Menüleiste im Weg.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-2xl bg-emerald-500 px-6 py-4 text-center text-base font-semibold text-neutral-950 hover:bg-emerald-400"
            >
              Konto anlegen
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-2xl border border-neutral-700 px-6 py-4 text-center text-base font-medium text-neutral-100 hover:border-neutral-500"
            >
              Ich habe schon ein Konto
            </Link>
          </div>
        </section>

        <section className="border-y border-neutral-800/80 bg-neutral-900/30" aria-labelledby="steps-heading">
          <div className="mx-auto grid max-w-5xl gap-8 px-4 py-14 sm:grid-cols-3">
            <div className="sm:col-span-3">
              <h2 id="steps-heading" className="text-2xl font-semibold tracking-tight">
                So läuft es
              </h2>
            </div>
            {STEPS.map((step) => (
              <article key={step.n} className="space-y-2">
                <p className="text-sm font-semibold text-emerald-400">{step.n}</p>
                <h3 className="text-lg font-medium">{step.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-400">{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-16" aria-labelledby="features-heading">
          <h2 id="features-heading" className="text-2xl font-semibold tracking-tight">
            Weniger Oberfläche, dasselbe Training
          </h2>
          <p className="mt-3 max-w-2xl text-neutral-400">
            Gebaut für den Moment im Gym: eine Aufgabe auf dem Bildschirm, große Ziele zum
            Antippen, der Rest wartet unter Profil.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <li key={feature.title} className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-5">
                <h3 className="font-medium">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{feature.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-neutral-800/80" aria-labelledby="trust-heading">
          <div className="mx-auto grid max-w-5xl gap-6 px-4 py-14 sm:grid-cols-3">
            <div className="sm:col-span-3">
              <h2 id="trust-heading" className="text-2xl font-semibold tracking-tight">
                Deine Daten bleiben bei dir
              </h2>
            </div>
            <article className="space-y-2">
              <h3 className="font-medium">Nur dein Konto</h3>
              <p className="text-sm leading-relaxed text-neutral-400">
                Trainings, Notizen und Fotos von Geräten sind nicht öffentlich. Es gibt kein Profil,
                das andere sehen.
              </p>
            </article>
            <article className="space-y-2">
              <h3 className="font-medium">Gehostet in der EU</h3>
              <p className="text-sm leading-relaxed text-neutral-400">
                Die App läuft auf eigener Infrastruktur in der EU. Trainingsdaten werden nicht für
                Werbung verwendet.
              </p>
            </article>
            <article className="space-y-2">
              <h3 className="font-medium">Ehrlich zum Training</h3>
              <p className="text-sm leading-relaxed text-neutral-400">
                Keine Diagnose und kein Ersatz für ärztlichen Rat. Hinweise stehen unter{" "}
                <Link href="/legal" className="text-emerald-400 underline">
                  Rechtliches
                </Link>
                .
              </p>
            </article>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-16" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-2xl font-semibold tracking-tight">
            Fragen
          </h2>
          <div className="mt-6 divide-y divide-neutral-800 border-y border-neutral-800">
            {FAQ_ITEMS.map((item) => (
              <details key={item.question} className="group py-4">
                <summary className="cursor-pointer list-none text-base font-medium marker:content-none [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {item.question}
                    <span className="text-neutral-500 group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-neutral-400">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="border-t border-neutral-800/80">
          <div className="mx-auto max-w-5xl px-4 py-16 text-center">
            <h2 className="text-2xl font-semibold tracking-tight">Heute ist ein guter Start</h2>
            <p className="mx-auto mt-3 max-w-md text-neutral-400">
              Konto anlegen, Equipment wählen, erstes Training öffnen. Der Rest bleibt ruhig.
            </p>
            <Link
              href="/register"
              className="mt-8 inline-flex items-center justify-center rounded-2xl bg-emerald-500 px-6 py-4 text-base font-semibold text-neutral-950 hover:bg-emerald-400"
            >
              Konto anlegen
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-800/80 px-4 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-3">
          <p className="text-sm text-neutral-500">Sports Coach</p>
          <LegalFooterLinks />
        </div>
      </footer>
    </div>
  );
}
