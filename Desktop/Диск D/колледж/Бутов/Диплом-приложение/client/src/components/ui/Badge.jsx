export default function Badge({ children, tone = "default" }) {
  const styles = {
    default: "bg-slate-800 text-slate-200",
    accent: "bg-brand-500/20 text-brand-100 border border-brand-400/40",
    success: "bg-emerald-500/20 text-emerald-100 border border-emerald-400/40",
    warning: "bg-amber-500/20 text-amber-100 border border-amber-400/40"
  };

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs ${styles[tone]}`}>
      {children}
    </span>
  );
}
