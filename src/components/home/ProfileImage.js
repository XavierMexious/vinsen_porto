// Foto profil; kalau belum ada, tampil kotak inisial.
export default function ProfileImage({ src, name, initials }) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        className="aspect-square w-full rounded-2xl object-cover shadow-sm"
      />
    );
  }
  return (
    <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-slate-900 text-4xl font-bold text-white">
      {initials}
    </div>
  );
}
