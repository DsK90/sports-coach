"use client";

import { useCallback, useState, useTransition } from "react";
import { saveWorkspaceScratchpad, workspaceAssistAction } from "@/actions/workspace";

type Props = {
  initialContent: string;
  aiConfigured: boolean;
};

export function WorkspacePanel({ initialContent, aiConfigured }: Props) {
  const [content, setContent] = useState(initialContent);
  const [question, setQuestion] = useState("");
  const [includeNotes, setIncludeNotes] = useState(true);
  const [reply, setReply] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [pendingSave, startSave] = useTransition();
  const [pendingAi, startAi] = useTransition();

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

  const ask = useCallback(() => {
    setErr(null);
    setReply(null);
    startAi(async () => {
      const res = await workspaceAssistAction({
        message: question,
        includeNotes,
      });
      if (res.error) {
        setErr(res.error);
        return;
      }
      setReply(res.reply ?? "");
      setQuestion("");
    });
  }, [question, includeNotes]);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Arbeitsraum</h1>
        <p className="text-sm text-neutral-500 mt-1 max-w-prose">
          Notizen und Ideen zu Training, App oder Projekt. Text wird in deiner Datenbank gespeichert.
          Optional: KI-Assistent (wenn in der Umgebung aktiviert).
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

      <div className="rounded-2xl border border-neutral-700 bg-neutral-900/40 shadow-xl shadow-black/40 overflow-hidden">
        <div className="border-b border-neutral-800 px-4 py-2 bg-neutral-900/80">
          <span className="text-xs font-medium text-neutral-400 uppercase tracking-wide">
            KI-Assistent
          </span>
          {!aiConfigured && (
            <p className="text-xs text-amber-200/90 mt-1">
              KI ist nicht konfiguriert (setze <code className="text-neutral-400">AI_ENABLED=true</code> und{" "}
              <code className="text-neutral-400">OPENAI_API_KEY</code> auf dem Server).
            </p>
          )}
        </div>
        <div className="p-4 space-y-3">
          <label className="flex items-center gap-2 text-sm text-neutral-400 cursor-pointer">
            <input
              type="checkbox"
              checked={includeNotes}
              onChange={(e) => setIncludeNotes(e.target.checked)}
              className="rounded border-neutral-600"
            />
            Notizen aus dem Editor als Kontext mitsenden
          </label>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Frage an die KI …"
            rows={3}
            className="w-full rounded-lg bg-neutral-950 border border-neutral-700 px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={ask}
            disabled={pendingAi || !question.trim()}
            className="rounded-lg bg-neutral-700 hover:bg-neutral-600 disabled:opacity-50 px-4 py-2 text-sm"
          >
            {pendingAi ? "…" : "Antwort holen"}
          </button>
          {err && (
            <p className="text-sm text-red-400 border border-red-900/50 rounded-lg px-3 py-2">{err}</p>
          )}
          {reply !== null && reply !== "" && (
            <div className="rounded-lg border border-neutral-700 bg-neutral-950/80 p-3 text-sm text-neutral-200 whitespace-pre-wrap">
              {reply}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
