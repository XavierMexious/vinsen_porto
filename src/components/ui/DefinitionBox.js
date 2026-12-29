import { cx } from "@/utils/cx";

// Kotak label + nilai (dipakai di fakta "Tentang Saya" dan arsitektur proyek).
export default function DefinitionBox({ label, value, compact = false }) {
  return (
    <div
      className={cx(
        "rounded-lg border border-slate-200 bg-slate-50",
        compact ? "p-3" : "p-4"
      )}
    >
      <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className={cx("text-sm font-medium text-slate-900", compact ? "mt-0.5" : "mt-1")}>
        {value}
      </dd>
    </div>
  );
}
