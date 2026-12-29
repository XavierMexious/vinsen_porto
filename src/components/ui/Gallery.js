// Galeri screenshot. Mendukung daftar datar [{src, caption}]
// maupun berkelompok [{title, desc, items: [{src, caption}]}].
function GalleryFigure({ src, caption, placeholder }) {
  return (
    <figure className="overflow-hidden border border-rule bg-paper-2">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={caption} className="w-full object-cover" />
      ) : (
        <div className="flex h-40 items-center justify-center bg-paper-3 text-sm text-muted">
          {placeholder}
        </div>
      )}
      <figcaption className="px-3 py-2 text-xs leading-relaxed text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}

export function GalleryGrid({ items, placeholder }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((item, i) => (
        <GalleryFigure key={i} {...item} placeholder={placeholder} />
      ))}
    </div>
  );
}

function GalleryGroup({ group, placeholder }) {
  return (
    <div>
      <h3 className="font-semibold text-ink">{group.title}</h3>
      {group.desc && <p className="mt-1 text-sm text-ink-2">{group.desc}</p>}
      <div className="mt-3">
        <GalleryGrid items={group.items} placeholder={placeholder} />
      </div>
    </div>
  );
}

export default function Gallery({ gallery, placeholder }) {
  if (!gallery || gallery.length === 0) return null;
  if (!gallery[0].items) return <GalleryGrid items={gallery} placeholder={placeholder} />;
  return (
    <div className="space-y-8">
      {gallery.map((group, i) => (
        <GalleryGroup key={i} group={group} placeholder={placeholder} />
      ))}
    </div>
  );
}
