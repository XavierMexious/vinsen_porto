import PreviousAppItem from "@/components/developer/detail/PreviousAppItem";

export default function PreviousApps({ previous, ui }) {
  return (
    <>
      <p className="text-ink-2">{previous.body}</p>
      <ul className="mt-4 space-y-3">
        {previous.apps.map((app) => (
          <PreviousAppItem key={app.name} app={app} ui={ui} />
        ))}
      </ul>
    </>
  );
}
