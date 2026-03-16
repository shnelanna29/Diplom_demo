const menu = [
  "Сводка",
  "Расписание",
  "Заявки",
  "Преподаватели",
  "Уведомления",
  "Настройки"
];

export default function SidebarMenu() {
  return (
    <div className="p-6">
      <p className="font-display text-lg font-semibold">Dance Room</p>
      <p className="text-xs text-slate-400">Административный модуль</p>
      <div className="mt-6 flex flex-col gap-2 text-sm text-slate-300">
        {menu.map((item, index) => (
          <button
            key={item}
            className={`rounded-xl px-4 py-2 text-left transition ${
              index === 0
                ? "bg-brand-500/20 text-white"
                : "hover:bg-slate-900 hover:text-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
