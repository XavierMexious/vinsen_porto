export default function StepList({ steps }) {
  return (
    <ol className="space-y-4">
      {steps.map((step, i) => (
        <li key={i} className="flex gap-4">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-accent text-sm font-bold text-accent-ink">
            {i + 1}
          </span>
          <div>
            <p className="font-medium text-ink">{step.title}</p>
            <p className="text-sm text-ink-2">{step.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
