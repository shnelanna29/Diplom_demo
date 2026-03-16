export default function Button({ children, variant = "primary", className = "", ...props }) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-brand-400/60";
  const styles = {
    primary: "bg-brand-500 text-white hover:bg-brand-400 shadow-glow",
    secondary: "bg-slate-900 text-slate-100 hover:bg-slate-800",
    ghost: "border border-slate-700 text-slate-200 hover:bg-slate-900"
  };

  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
