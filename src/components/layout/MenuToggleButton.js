const ICON_PATHS = {
  open: "M5 5l10 10M15 5L5 15",
  closed: "M3 6h14M3 10h14M3 14h14",
};

export default function MenuToggleButton({ open, label, onClick }) {
  return (
    <button
      type="button"
      className="rounded-md border border-slate-300 p-1.5 text-slate-600 md:hidden"
      aria-label={label}
      aria-expanded={open}
      onClick={onClick}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d={open ? ICON_PATHS.open : ICON_PATHS.closed}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
