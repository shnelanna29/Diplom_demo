export default function StatsCard({ data }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
      <p className="text-xs text-slate-400">{data.label}</p>
      <p className="mt-2 text-2xl font-semibold text-white">{data.value}</p>
      <p className="mt-1 text-xs text-slate-500">{data.note}</p>
    </div>
  );
}
