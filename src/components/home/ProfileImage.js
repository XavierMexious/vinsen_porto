// Foto profil; kalau belum ada, tampil kotak inisial.
export default function ProfileImage({ src, name, initials }) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        className="aspect-square w-full border border-rule object-cover"
      />
    );
  }
  return (
    <div className="flex aspect-square w-full items-center justify-center border border-rule bg-paper-3 font-display text-3xl text-ink">
      {initials}
    </div>
  );
}
