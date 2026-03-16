import PageSection from "../../components/common/PageSection.jsx";
import SectionTitle from "../../components/ui/SectionTitle.jsx";
import Card from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import NotificationCard from "../../components/ui/NotificationCard.jsx";
import { studentProfile, upcomingClasses, studentNotifications } from "../../data/studentData.js";

export default function StudentDashboardPage() {
  return (
    <PageSection>
      <div className="container-page space-y-10">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="flex flex-col gap-4">
            <div>
              <p className="text-xs text-slate-400">Профиль ученика</p>
              <p className="mt-1 font-display text-2xl font-semibold">{studentProfile.name}</p>
            </div>
            <div className="grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
              <div>
                <p className="text-xs text-slate-400">Уровень</p>
                <p>{studentProfile.level}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Абонемент</p>
                <p>{studentProfile.subscription}</p>
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <p className="text-xs text-slate-400">Прогресс</p>
              <p className="mt-2 text-lg font-semibold text-white">{studentProfile.progress}</p>
            </div>
          </Card>

          <Card>
            <SectionTitle
              title="Моя запись"
              subtitle="Актуальные занятия по вашему абонементу."
            />
            <div className="mt-4 space-y-3">
              {upcomingClasses.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-4"
                >
                  <div>
                    <p className="font-medium text-white">{item.title}</p>
                    <p className="text-xs text-slate-400">{item.date}</p>
                    <p className="text-xs text-slate-500">{item.coach}</p>
                  </div>
                  <Badge tone={item.status === "Подтверждено" ? "success" : "warning"}>
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div>
          <SectionTitle
            title="Уведомления"
            subtitle="Внутренние уведомления по расписанию и записи."
          />
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {studentNotifications.map((item) => (
              <NotificationCard key={item.id} data={item} />
            ))}
          </div>
        </div>
      </div>
    </PageSection>
  );
}
