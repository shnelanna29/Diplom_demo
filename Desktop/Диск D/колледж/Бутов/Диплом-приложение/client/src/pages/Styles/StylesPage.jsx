import PageSection from "../../components/common/PageSection.jsx";
import SectionTitle from "../../components/ui/SectionTitle.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Card from "../../components/ui/Card.jsx";
import { styleFilters, stylesCatalog } from "../../data/stylesData.js";

export default function StylesPage() {
  return (
    <PageSection>
      <div className="container-page">
        <SectionTitle
          title="Стили и направления"
          subtitle="Каталог танцевальных направлений студии."
        />
        <div className="mt-6 flex flex-wrap gap-2">
          {styleFilters.map((filter, index) => (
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

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {stylesCatalog.map((style) => (
            <Card key={style.id} className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold">{style.title}</h3>
                <Badge tone="accent">{style.level}</Badge>
              </div>
              <p className="text-xs text-slate-400">{style.group}</p>
              <p className="text-sm text-slate-300">{style.description}</p>
              <button className="mt-auto text-left text-xs text-brand-200 hover:text-brand-100">
                Смотреть расписание
              </button>
            </Card>
          ))}
        </div>
      </div>
    </PageSection>
  );
}
