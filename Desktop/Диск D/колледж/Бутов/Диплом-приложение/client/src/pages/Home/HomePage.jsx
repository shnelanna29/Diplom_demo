import PageSection from "../../components/common/PageSection.jsx";
import SectionTitle from "../../components/ui/SectionTitle.jsx";
import Card from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import SubscriptionCard from "../../components/ui/SubscriptionCard.jsx";
import { heroData, popularStyles, subscriptions } from "../../data/homeData.js";

export default function HomePage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-slate-950 via-slate-950 to-brand-900/30 py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <Badge tone="accent">Набор открыт</Badge>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              {heroData.title}
            </h1>
            <p className="mt-3 text-lg text-slate-300">{heroData.subtitle}</p>
            <p className="mt-4 text-sm text-slate-400">{heroData.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button>Записаться на пробное</Button>
              <Button variant="ghost">Смотреть расписание</Button>
            </div>
          </div>
          <Card className="bg-slate-900/70">
            <p className="text-xs text-slate-400">Ближайшее событие</p>
            <p className="mt-2 font-display text-2xl font-semibold">Open Class Week</p>
            <p className="mt-2 text-sm text-slate-300">
              Бесплатные занятия по всем направлениям с 25 по 31 марта.
            </p>
            <div className="mt-4 grid gap-3 text-xs text-slate-400">
              <div className="flex justify-between">
                <span>Локация</span>
                <span className="text-slate-200">Dance Room Studio</span>
              </div>
              <div className="flex justify-between">
                <span>Формат</span>
                <span className="text-slate-200">Групповые классы</span>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <PageSection>
        <div className="container-page">
          <SectionTitle
            title="Популярные стили"
            subtitle="Топ направлений по количеству записей за последний месяц."
          />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {popularStyles.map((style) => (
              <Card key={style.id}>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold">{style.title}</h3>
                  <Badge tone="accent">{style.level}</Badge>
                </div>
                <p className="mt-3 text-sm text-slate-300">{style.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </PageSection>

      <PageSection className="bg-slate-950/70">
        <div className="container-page">
          <SectionTitle
            title="Абонементы"
            subtitle="Выберите формат занятий и отслеживайте прогресс в личном кабинете."
          />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {subscriptions.map((item) => (
              <SubscriptionCard key={item.id} data={item} />
            ))}
          </div>
        </div>
      </PageSection>
    </div>
  );
}
