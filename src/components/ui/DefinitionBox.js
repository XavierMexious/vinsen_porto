import { cx } from "@/utils/cx";

// Kotak label + nilai (dipakai di fakta "Tentang Saya" dan arsitektur proyek).
export default function DefinitionBox({ label, value, compact = false }) {
  return (
    <div className={cx("border border-rule bg-paper-2", compact ? "p-3" : "p-4")}>
      <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</dt>
      <dd className={cx("text-sm font-medium text-ink", compact ? "mt-0.5" : "mt-1")}>{value}</dd>
    </div>
  );
}
