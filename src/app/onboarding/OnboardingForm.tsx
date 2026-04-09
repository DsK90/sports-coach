"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { saveOnboardingAction } from "@/actions/onboarding";
import { uploadEquipmentPhotoAction } from "@/actions/equipment-photo";

const EQUIPMENT = [
  { v: "NONE", l: "Kein Equipment" },
  { v: "DUMBBELL", l: "Kurzhanteln" },
  { v: "BARBELL", l: "Langhantel" },
  { v: "RESISTANCE_BAND", l: "Widerstandsbänder" },
  { v: "KETTLEBELL", l: "Kettlebell" },
  { v: "PULLUP_BAR", l: "Klimmzugstange" },
  { v: "MACHINES", l: "Geräte" },
  { v: "BENCH", l: "Trainingsbank" },
  { v: "MAT", l: "Matte" },
  { v: "CABLE", l: "Kabelzug" },
  { v: "OTHER", l: "Sonstiges" },
] as const;

const PAINS = [
  { v: "NECK", l: "Nacken" },
  { v: "SHOULDER", l: "Schulter" },
  { v: "UPPER_BACK", l: "oberer Rücken" },
  { v: "LOWER_BACK", l: "unterer Rücken" },
  { v: "KNEE", l: "Knie" },
  { v: "WRIST", l: "Handgelenk" },
  { v: "HIP", l: "Hüfte" },
  { v: "ELBOW", l: "Ellbogen" },
  { v: "CHEST", l: "Brust" },
  { v: "ANKLE", l: "Sprunggelenk" },
] as const;

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 py-3 font-medium mt-4"
    >
      {pending ? "…" : label}
    </button>
  );
}

export function OnboardingForm() {
  const [state, formAction] = useActionState(saveOnboardingAction, {});

  return (
    <div className="space-y-10">
      {state.error && (
        <p className="text-sm text-red-400 border border-red-900 bg-red-950/40 rounded-lg px-3 py-2">
          {state.error}
        </p>
      )}
      <form action={formAction} className="space-y-6">
        <section className="space-y-3">
          <h2 className="text-sm font-medium text-neutral-300">Basis</h2>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-xs text-neutral-500">
              Alter
              <input
                name="age"
                type="number"
                required
                className="mt-1 w-full rounded-lg bg-neutral-900 border border-neutral-700 px-2 py-2"
              />
            </label>
            <label className="text-xs text-neutral-500">
              Größe (cm)
              <input
                name="heightCm"
                type="number"
                required
                className="mt-1 w-full rounded-lg bg-neutral-900 border border-neutral-700 px-2 py-2"
              />
            </label>
            <label className="text-xs text-neutral-500 col-span-2">
              Gewicht (kg)
              <input
                name="weightKg"
                type="number"
                step="0.1"
                required
                className="mt-1 w-full rounded-lg bg-neutral-900 border border-neutral-700 px-2 py-2"
              />
            </label>
          </div>
          <label className="text-xs text-neutral-500 block">
            Geschlecht (optional)
            <select
              name="gender"
              className="mt-1 w-full rounded-lg bg-neutral-900 border border-neutral-700 px-2 py-2"
            >
              <option value="">—</option>
              <option value="MALE">männlich</option>
              <option value="FEMALE">weiblich</option>
              <option value="DIVERSE">divers</option>
              <option value="PREFER_NOT_SAY">keine Angabe</option>
            </select>
          </label>
        </section>

        <section className="space-y-3">
          <h2 className="text-sm font-medium text-neutral-300">Training</h2>
          <label className="text-xs text-neutral-500 block">
            Level
            <select
              name="trainingLevel"
              required
              className="mt-1 w-full rounded-lg bg-neutral-900 border border-neutral-700 px-2 py-2"
            >
              <option value="BEGINNER">Anfänger</option>
              <option value="LIGHT_INTERMEDIATE">leicht fortgeschritten</option>
              <option value="INTERMEDIATE">fortgeschritten</option>
              <option value="ADVANCED">sehr fortgeschritten</option>
            </select>
          </label>
          <label className="text-xs text-neutral-500 block">
            Hauptziel
            <select
              name="primaryGoal"
              required
              className="mt-1 w-full rounded-lg bg-neutral-900 border border-neutral-700 px-2 py-2"
            >
              <option value="MUSCLE_GAIN">Muskelaufbau</option>
              <option value="FAT_LOSS">Fettabbau</option>
              <option value="GENERAL_FITNESS">allgemeine Fitness</option>
              <option value="MOBILITY">Beweglichkeit</option>
              <option value="BACK_NECK_HEALTH">Rücken/Nacken</option>
              <option value="ENDURANCE">Ausdauer</option>
              <option value="MIXED">gemischt</option>
            </select>
          </label>
          <label className="text-xs text-neutral-500 block">
            Ort
            <select
              name="trainingLocation"
              required
              className="mt-1 w-full rounded-lg bg-neutral-900 border border-neutral-700 px-2 py-2"
            >
              <option value="HOME">Zuhause</option>
              <option value="GYM">Gym</option>
              <option value="BOTH">beides</option>
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-xs text-neutral-500">
              Minuten / Einheit
              <input
                name="availableMinutes"
                type="number"
                required
                defaultValue={45}
                className="mt-1 w-full rounded-lg bg-neutral-900 border border-neutral-700 px-2 py-2"
              />
            </label>
            <label className="text-xs text-neutral-500">
              Einheiten / Woche
              <input
                name="sessionsPerWeek"
                type="number"
                required
                defaultValue={3}
                min={1}
                max={7}
                className="mt-1 w-full rounded-lg bg-neutral-900 border border-neutral-700 px-2 py-2"
              />
            </label>
          </div>
          <label className="text-xs text-neutral-500 block">
            Split / Art
            <select
              name="workoutSplitPreference"
              required
              className="mt-1 w-full rounded-lg bg-neutral-900 border border-neutral-700 px-2 py-2"
            >
              <option value="FULL_BODY">Ganzkörper</option>
              <option value="UPPER_LOWER">Oberkörper/Unterkörper</option>
              <option value="PUSH_PULL_LEGS">Push/Pull/Legs</option>
              <option value="MOBILITY">Mobility</option>
              <option value="CARDIO_STRENGTH">Cardio + Kraft</option>
            </select>
          </label>
          <label className="text-xs text-neutral-500 block">
            Intensität
            <select
              name="intensityPreference"
              required
              className="mt-1 w-full rounded-lg bg-neutral-900 border border-neutral-700 px-2 py-2"
            >
              <option value="LOW">eher locker</option>
              <option value="MODERATE">moderat</option>
              <option value="HIGH">hoch</option>
            </select>
          </label>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-medium text-neutral-300">Schmerz-/Problemzonen</h2>
          <p className="text-xs text-neutral-500">Mehrfachwahl — beeinflusst die Planung.</p>
          <div className="flex flex-wrap gap-2">
            {PAINS.map((p) => (
              <label
                key={p.v}
                className="flex items-center gap-2 text-sm border border-neutral-700 rounded-full px-3 py-1 cursor-pointer hover:bg-neutral-900"
              >
                <input type="checkbox" name="painZones" value={p.v} className="rounded" />
                {p.l}
              </label>
            ))}
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-medium text-neutral-300">Equipment (manuell)</h2>
          <div className="flex flex-wrap gap-2">
            {EQUIPMENT.map((e) => (
              <label
                key={e.v}
                className="flex items-center gap-2 text-sm border border-neutral-700 rounded-full px-3 py-1 cursor-pointer hover:bg-neutral-900"
              >
                <input type="checkbox" name="equipmentTags" value={e.v} className="rounded" />
                {e.l}
              </label>
            ))}
          </div>
          <label className="text-xs text-neutral-500 block">
            Freitext (z. B. „TRX“, „Box“)
            <input
              name="equipmentFreeText"
              className="mt-1 w-full rounded-lg bg-neutral-900 border border-neutral-700 px-2 py-2"
            />
          </label>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-medium text-neutral-300">Weitere Notizen</h2>
          <textarea
            name="focusAreas"
            placeholder="Fokusbereiche"
            rows={2}
            className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-2 py-2 text-sm"
          />
          <textarea
            name="problemAreas"
            placeholder="problematische Bereiche"
            rows={2}
            className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-2 py-2 text-sm"
          />
          <textarea
            name="injuries"
            placeholder="Verletzungen / Einschränkungen"
            rows={2}
            className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-2 py-2 text-sm"
          />
          <textarea
            name="sleepEnergyStressNote"
            placeholder="optional: Schlaf / Energie / Stress"
            rows={2}
            className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-2 py-2 text-sm"
          />
        </section>

        <Submit label="Speichern & weiter" />
      </form>

      <section className="border-t border-neutral-800 pt-8 space-y-3">
        <h2 className="text-sm font-medium text-neutral-300">Equipment-Foto (optional)</h2>
        <p className="text-xs text-neutral-500">
          Lade ein Foto deines Bereichs hoch — wenn AI aktiv ist, schlagen wir Geräte vor (du
          bestätigst sie im Profil).
        </p>
        <PhotoUploadForm />
      </section>
    </div>
  );
}

function PhotoUploadForm() {
  const [state, action] = useActionState(uploadEquipmentPhotoAction, {});
  return (
    <form action={action} className="flex flex-col gap-2">
      <input
        type="file"
        name="file"
        accept="image/jpeg,image/png,image/webp"
        className="text-sm"
      />
      {state.error && <p className="text-xs text-red-400">{state.error}</p>}
      {state.ok && <p className="text-xs text-emerald-400">Hochgeladen. Vorschläge im Profil prüfen.</p>}
      <button
        type="submit"
        className="rounded-lg border border-neutral-600 px-4 py-2 text-sm self-start"
      >
        Foto analysieren
      </button>
    </form>
  );
}
