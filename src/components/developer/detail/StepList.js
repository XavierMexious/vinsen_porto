export default function StepList({ steps }) {
  return (
    <ol className="space-y-4">
      {steps.map((step, i) => (
        <li key={i} className="flex gap-4">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
            {i + 1}
          </span>
          <div>
            <p className="font-medium text-slate-900">{step.title}</p>
            <p className="text-sm text-slate-600">{step.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
