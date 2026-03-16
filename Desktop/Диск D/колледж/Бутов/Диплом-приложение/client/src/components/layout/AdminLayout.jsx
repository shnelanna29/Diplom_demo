import { Outlet } from "react-router-dom";
import SidebarMenu from "../ui/SidebarMenu.jsx";

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="flex">
        <aside className="hidden min-h-screen w-64 border-r border-slate-800 bg-slate-950/90 lg:block">
          <SidebarMenu />
        </aside>
        <div className="flex-1">
          <div className="border-b border-slate-800 bg-slate-950/80 px-6 py-5 backdrop-blur">
            <p className="font-display text-lg font-semibold">Админ-панель</p>
            <p className="text-sm text-slate-400">Сводка и управление студией</p>
          </div>
          <main className="px-4 py-6 sm:px-6 lg:px-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
