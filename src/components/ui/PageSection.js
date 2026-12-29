import Container from "@/components/ui/Container";
import { cx } from "@/utils/cx";

const TONES = {
  light: { section: "bg-paper", intro: "text-ink-2" },
  muted: { section: "bg-paper-2", intro: "text-ink-2" },
  dark: { section: "bg-paper-3", intro: "text-ink-2" },
};

// Kerangka section beranda: judul, intro opsional, lalu isi.
export default function PageSection({ id, tone = "light", title, intro, children }) {
  const style = TONES[tone];
  return (
    <section id={id} className={cx("border-t-2 border-rule", style.section)}>
      <Container className="py-20">
        <h2 className="flex items-start gap-3 break-words font-display text-base leading-relaxed text-ink [overflow-wrap:anywhere] sm:text-xl sm:leading-relaxed">
          <span aria-hidden="true" className="mt-1 inline-block h-4 w-4 shrink-0 bg-accent sm:mt-1.5" />
          <span className="min-w-0">{title}</span>
        </h2>
        {intro && <p className={cx("mt-4 max-w-prose", style.intro)}>{intro}</p>}
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}
