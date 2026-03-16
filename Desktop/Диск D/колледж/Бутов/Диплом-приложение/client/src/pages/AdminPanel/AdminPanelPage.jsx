import SectionTitle from "../../components/ui/SectionTitle.jsx";
import StatsCard from "../../components/ui/StatsCard.jsx";
import Card from "../../components/ui/Card.jsx";
import NotificationCard from "../../components/ui/NotificationCard.jsx";
import { adminStats, adminSchedule, adminNotifications } from "../../data/adminData.js";

export default function AdminPanelPage() {
  return (
    <div className="space-y-8">
      <section>
        <SectionTitle title="Статистика студии" subtitle="Ключевые показатели на текущую неделю." />
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {adminStats.map((item) => (
            <StatsCard key={item.id} data={item} />
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <SectionTitle title="Расписание сегодня" subtitle="Классы, требующие внимания." />
          <div className="mt-4 space-y-3">
            {adminSchedule.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-4"
              >
                <div>
                  <p className="font-medium text-white">{item.title}</p>
                  <p className="text-xs text-slate-400">{item.time}</p>
                  <p className="text-xs text-slate-500">{item.room}</p>
                </div>
                <span className="text-xs text-slate-300">{item.status}</span>
              </div>
            ))}
          </div>
        </Card>
        <div>
          <SectionTitle
            title="Системные уведомления"
            subtitle="Заявки, обновления и события."
          />
          <div className="mt-4 space-y-4">
            {adminNotifications.map((item) => (
              <NotificationCard key={item.id} data={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
