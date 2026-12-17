"use client";

import { useCallback, useState, useTransition } from "react";
import { saveWorkspaceScratchpad } from "@/actions/workspace";
import { ProfileBackLink } from "@/components/profile-back-link";

type Props = {
  initialContent: string;
};

export function WorkspacePanel({ initialContent }: Props) {
  const [content, setContent] = useState(initialContent);
  const [err, setErr] = useState<string | null>(null);
  const [pendingSave, startSave] = useTransition();

  const save = useCallback(() => {
    setErr(null);
    startSave(async () => {
      try {
        await saveWorkspaceScratchpad(content);
      } catch {
        setErr("Speichern fehlgeschlagen.");
      }
    });
  }, [content]);

  return (
    <div className="space-y-6">
      <ProfileBackLink />
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">Arbeitsraum</h1>
        <p className="text-sm text-neutral-500 mt-1 max-w-prose">
          Notizen und Ideen zu Training, App oder Projekt. Text wird in deiner Datenbank gespeichert.
        </p>
      </header>

      <div className="rounded-2xl border border-neutral-700 bg-neutral-900/40 shadow-xl shadow-black/40 overflow-hidden">
        <div className="border-b border-neutral-800 px-4 py-2 flex items-center justify-between gap-2 bg-neutral-900/80">
          <span className="text-xs font-medium text-neutral-400 uppercase tracking-wide">
            Editor
          </span>
          <button
            type="button"
            onClick={save}
            disabled={pendingSave}
            className="text-sm rounded-lg bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 px-4 py-1.5"
          >
            {pendingSave ? "…" : "Speichern"}
          </button>
        </div>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Hier schreiben … Anschließend „Speichern“."
          className="w-full min-h-[220px] md:min-h-[320px] bg-neutral-950 text-neutral-100 text-sm leading-relaxed p-4 resize-y focus:outline-none focus:ring-1 focus:ring-emerald-700/50 font-mono"
          spellCheck={false}
        />
      </div>
      {err && (
        <p className="text-sm text-red-400 border border-red-900/50 rounded-lg px-3 py-2">{err}</p>
      )}
    </div>
  );
}
