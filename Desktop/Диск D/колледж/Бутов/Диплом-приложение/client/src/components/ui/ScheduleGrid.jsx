import ClassCard from "./ClassCard.jsx";

export default function ScheduleGrid({ days }) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {days.map((day) => (
        <div key={day.date} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
          <div className="mb-4">
            <p className="text-sm text-slate-400">{day.label}</p>
            <p className="font-display text-lg font-semibold">{day.date}</p>
          </div>
          <div className="flex flex-col gap-3">
            {day.classes.map((item) => (
              <ClassCard key={item.id} data={item} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
