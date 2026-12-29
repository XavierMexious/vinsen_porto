import Container from "@/components/ui/Container";
import { cx } from "@/utils/cx";

const TONES = {
  light: { section: "bg-white", title: "text-slate-900", intro: "text-slate-600" },
  muted: { section: "bg-slate-50", title: "text-slate-900", intro: "text-slate-600" },
  dark: { section: "bg-slate-900 text-white", title: "", intro: "text-slate-300" },
};

// Kerangka section beranda: judul, intro opsional, lalu isi.
export default function PageSection({ id, tone = "light", title, intro, children }) {
  const style = TONES[tone];
  return (
    <section id={id} className={style.section}>
      <Container className="py-20">
        <h2 className={cx("text-3xl font-bold tracking-tight", style.title)}>{title}</h2>
        {intro && <p className={cx("mt-3 max-w-2xl", style.intro)}>{intro}</p>}
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}
