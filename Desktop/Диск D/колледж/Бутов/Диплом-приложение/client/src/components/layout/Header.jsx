import { NavLink } from "react-router-dom";
import { useAppContext } from "../../hooks/useAppContext.js";

const links = [
  { to: "/", label: "Главная" },
  { to: "/styles", label: "Стили" },
  { to: "/schedule", label: "Расписание" },
  { to: "/student", label: "Личный кабинет" }
];

export default function Header() {
  const { role, setRole, roles } = useAppContext();

  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="container-page flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-brand-500/20 ring-1 ring-brand-400/40" />
          <div>
            <p className="font-display text-lg font-semibold">Dance Room</p>
            <p className="text-xs text-slate-400">Студия современных танцев</p>
          </div>
        </div>
        <nav className="flex flex-wrap items-center gap-3 text-sm">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 transition ${
                  isActive
                    ? "bg-brand-500 text-white shadow-glow"
                    : "text-slate-300 hover:bg-slate-900 hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3 text-xs text-slate-300">
          <span>Роль:</span>
          <select
            value={role}
            onChange={(event) => setRole(event.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-200"
          >
            {roles.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}
