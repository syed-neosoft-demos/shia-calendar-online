import { EventsSidebarProps } from "../utils/types";
import { getHijriDateKey } from "../utils/date";
import { useLanguage } from "../i18n/LanguageProvider";

export function EventsSidebar({ events, monthName, year, calendarDays }: EventsSidebarProps) {
  const { text, number, date: formatDate, event: translateEvent, eventDate } = useLanguage();
  const matchedEvents = events.filter((event) =>
    calendarDays.some((day) => event.event_date === getHijriDateKey(day.hijriDate)),
  );
  const colors = {
    celebration: "bg-green-400",
    martyrdom: "bg-red-400",
    commemoration: "bg-blue-400",
    historical: "bg-yellow-400",
    others: "bg-yellow-400",
  };
  return (
    <aside className="bg-gray-900 p-4 sm:p-6 border border-gray-800 rounded-lg min-w-0">
      <h2 className="mb-6 font-bold text-white text-2xl min-h-16">
        {text("eventsFor", { month: monthName, year: number(year) })}
      </h2>
      {matchedEvents.length === 0 ? (
        <p className="text-gray-400">{text("noMonthEvents")}</p>
      ) : (
        <div className="space-y-4">
          {matchedEvents.map((source) => {
            const event = translateEvent(source);
            const day = calendarDays.find((day) => getHijriDateKey(day.hijriDate) === event.event_date);
            return (
              <article key={event.id} className="bg-gray-800/50 p-4 border border-gray-700 hover:border-gray-600 rounded-lg transition-colors">
                <div className="flex items-start gap-3">
                  <div aria-hidden="true" className={`w-2 h-2 rounded-full ${colors[event.event_type]} mt-2 shrink-0`} />
                  <div className="flex-1 min-w-0 break-words">
                    <h3 className="mb-1 font-semibold text-white">{event.title}</h3>
                    <p className="mb-1 text-gray-400 text-sm">
                      {day?.date && <bdi>{formatDate(day.date, { day: "numeric", month: "long", year: "numeric" })}</bdi>}
                    </p>
                    <p className="mb-1 text-gray-400 text-sm"><bdi>{eventDate(event.event_date)}</bdi></p>
                    <p className="mt-2 text-gray-300 text-sm leading-relaxed">{event.description}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </aside>
  );
}
