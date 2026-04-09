"use client";

import { useMemo, useRef, useState } from "react";
import { supportsDirectoryUpload } from "@/lib/music/music-utils";

type Props = {
  onImportFiles: (files: File[]) => void;
};

export function MusicPicker({ onImportFiles }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const folderRef = useRef<HTMLInputElement | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const hasFolderPicker = useMemo(() => supportsDirectoryUpload(), []);

  function addFromFileList(fileList: FileList | null) {
    if (!fileList?.length) return;
    onImportFiles(Array.from(fileList));
  }

  return (
    <div className="space-y-2">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          addFromFileList(e.dataTransfer.files);
        }}
        className={`rounded-xl border px-3 py-3 text-sm ${
          dragOver ? "border-emerald-500 bg-emerald-950/20" : "border-neutral-800 bg-neutral-900/40"
        }`}
      >
        <p className="text-neutral-200 font-medium">Lokale Musik</p>
        <p className="text-neutral-500 text-xs mt-1">
          Dateien bleiben lokal im Browser. Kein Upload auf den Server.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="rounded-lg bg-neutral-800 hover:bg-neutral-700 px-3 py-2 text-xs"
          >
            Musik auswählen
          </button>
          {hasFolderPicker ? (
            <button
              type="button"
              onClick={() => folderRef.current?.click()}
              className="rounded-lg border border-neutral-700 hover:border-neutral-500 px-3 py-2 text-xs"
            >
              Ordner auswählen
            </button>
          ) : null}
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="audio/*"
        multiple
        className="hidden"
        onChange={(e) => addFromFileList(e.target.files)}
      />

      {hasFolderPicker ? (
        <input
          ref={folderRef}
          type="file"
          accept="audio/*"
          multiple
          className="hidden"
          onChange={(e) => addFromFileList(e.target.files)}
          {...({ webkitdirectory: "" } as Record<string, string>)}
        />
      ) : null}
    </div>
  );
}
