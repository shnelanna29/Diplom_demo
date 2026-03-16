import Badge from "./Badge.jsx";

export default function NotificationCard({ data }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-medium text-white">{data.title}</p>
          <p className="mt-1 text-xs text-slate-400">{data.description}</p>
        </div>
        <Badge tone={data.tone}>{data.type}</Badge>
      </div>
      <p className="mt-3 text-xs text-slate-500">{data.time}</p>
    </div>
  );
}
