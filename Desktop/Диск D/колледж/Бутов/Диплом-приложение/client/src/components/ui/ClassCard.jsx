import Badge from "./Badge.jsx";

export default function ClassCard({ data }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-medium text-white">{data.title}</p>
          <p className="text-xs text-slate-400">{data.coach}</p>
        </div>
        <Badge tone="accent">{data.level}</Badge>
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-slate-300">
        <span>{data.time}</span>
        <span>{data.room}</span>
      </div>
    </div>
  );
}
