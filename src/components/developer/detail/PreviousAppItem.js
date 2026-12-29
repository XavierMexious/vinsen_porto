"use client";

import { useState } from "react";
import { GalleryGrid } from "@/components/ui/Gallery";

export default function PreviousAppItem({ app, ui }) {
  const [open, setOpen] = useState(false);
  const hasGallery = app.gallery && app.gallery.length > 0;

  return (
    <li className="rounded-lg border border-slate-200 p-4">
      <p className="font-mono text-sm font-medium text-slate-900">{app.name}</p>
      <p className="mt-1 text-sm text-slate-600">{app.desc}</p>

      {hasGallery && (
        <>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 transition hover:bg-indigo-100"
          >
            {open ? ui.previousHidePhotos : ui.previousShowPhotos}
          </button>

          {open && (
            <div className="mt-4">
              <GalleryGrid items={app.gallery} placeholder={ui.photoSoon} />
            </div>
          )}
        </>
      )}
    </li>
  );
}
