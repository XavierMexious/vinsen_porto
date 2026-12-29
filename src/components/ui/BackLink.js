import Link from "next/link";

export default function BackLink({ href, label }) {
  return (
    <Link
      href={href}
      className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
    >
      {label}
    </Link>
  );
}
