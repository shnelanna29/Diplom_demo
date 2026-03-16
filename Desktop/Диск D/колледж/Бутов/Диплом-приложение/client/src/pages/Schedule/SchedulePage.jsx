import PageSection from "../../components/common/PageSection.jsx";
import SectionTitle from "../../components/ui/SectionTitle.jsx";
import ScheduleGrid from "../../components/ui/ScheduleGrid.jsx";
import { scheduleFilters, scheduleDays } from "../../data/scheduleData.js";

export default function SchedulePage() {
  return (
    <PageSection>
      <div className="container-page">
        <SectionTitle
          title="Расписание занятий"
          subtitle="Выберите направление и уровень, чтобы увидеть доступные занятия."
        />
        <div className="mt-6 flex flex-wrap gap-2">
          {scheduleFilters.map((filter, index) => (
            <button
              key={filter}
              className={`rounded-full px-4 py-2 text-xs transition ${
                index === 0
                  ? "bg-brand-500 text-white"
                  : "border border-slate-700 text-slate-300 hover:bg-slate-900"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="mt-8">
          <ScheduleGrid days={scheduleDays} />
        </div>
      </div>
    </PageSection>
  );
}
