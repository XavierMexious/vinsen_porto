import Link from "next/link";

export default function BackLink({ href, label }) {
  return (
    <Link href={href} className="text-sm font-medium text-indigo-600 hover:underline">
      {label}
    </Link>
  );
}
