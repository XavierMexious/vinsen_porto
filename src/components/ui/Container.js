import { cx } from "@/utils/cx";

const WIDTHS = { page: "max-w-5xl", detail: "max-w-3xl" };

export default function Container({ width = "page", className, children }) {
  return (
    <div className={cx("mx-auto px-4", WIDTHS[width], className)}>{children}</div>
  );
}
