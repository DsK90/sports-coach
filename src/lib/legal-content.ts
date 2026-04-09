/**
 * Anzeigetexte für /legal — Betreiber-Pflichtangaben per Umgebungsvariablen (Produktion).
 * Die App ersetzt keine individuelle Rechtsprüfung; Betreiber:in ist für Vollständigkeit verantwortlich.
 */
export function getLegalOperatorBlock(): {
  hasImprint: boolean;
  lines: string[];
} {
  const name = process.env.LEGAL_OPERATOR_NAME?.trim();
  const addr = process.env.LEGAL_OPERATOR_ADDRESS?.trim();
  const email = process.env.LEGAL_CONTACT_EMAIL?.trim();

  if (!name && !addr && !email) {
    return {
      hasImprint: false,
      lines: [],
    };
  }

  const lines: string[] = [];
  if (name) lines.push(name);
  if (addr) {
    for (const line of addr.split(/\r?\n/)) {
      const t = line.trim();
      if (t) lines.push(t);
    }
  }
  if (email) lines.push(`E-Mail: ${email}`);

  return { hasImprint: true, lines };
}
