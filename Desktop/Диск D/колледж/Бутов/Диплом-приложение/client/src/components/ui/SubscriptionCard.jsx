import Badge from "./Badge.jsx";
import Button from "./Button.jsx";

export default function SubscriptionCard({ data }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold">{data.title}</h3>
        <Badge tone={data.tone}>{data.tag}</Badge>
      </div>
      <p className="mt-2 text-sm text-slate-300">{data.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xl font-semibold text-white">{data.price}</span>
        <Button variant="secondary">Выбрать</Button>
      </div>
    </div>
  );
}
