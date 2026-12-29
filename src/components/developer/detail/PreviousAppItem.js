"use client";

import { useState } from "react";
import { GalleryGrid } from "@/components/ui/Gallery";

export default function PreviousAppItem({ app, ui }) {
  const [open, setOpen] = useState(false);
  const hasGallery = app.gallery && app.gallery.length > 0;

  return (
    <li className="border border-rule p-4">
      <p className="font-mono text-sm font-medium text-ink">{app.name}</p>
      <p className="mt-1 text-sm text-ink-2">{app.desc}</p>

      {hasGallery && (
        <>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="mt-3 inline-flex items-center gap-1.5 whitespace-nowrap border border-accent bg-paper-3 px-3 py-1.5 text-xs font-semibold text-accent transition-colors hover:bg-paper-2"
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
