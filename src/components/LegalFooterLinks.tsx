import Link from "next/link";

/** Öffentliche Links zu Pflicht- und Sicherheitshinweisen (Login, Registrierung, Haupt-App). */
export function LegalFooterLinks({ className = "" }: { className?: string }) {
  return (
    <p
      className={`text-xs text-neutral-500 text-center ${className}`.trim()}
    >
      <Link href="/legal" className="underline hover:text-neutral-300">
        Rechtliches, Datenschutz &amp; Gesundheitshinweise
      </Link>
    </p>
  );
}
