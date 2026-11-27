"use client";
import { useState, useSyncExternalStore } from "react";
import { useLanguage } from "./i18n/LanguageProvider";
import { ChevronLeft, ChevronRight, CalendarIcon } from "lucide-react";
import { CalendarDay } from "./components/Calendar";
import { EventsSidebar } from "./components/EventSidebar";
import { EventPopup } from "./components/EventPopup";
import Header from "./components/Header";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { getHijriDateKey } from "./utils/date";
import events from "./utils/events";
import {
  generateCalendarDays,
  getEventsForDate,
  isSelected,
  isToday,
} from "./utils/helper";
import Quats from "./components/Quats";

const subscribeToClient = () => () => {};

export default function Calendar() {
  const { text, date: formatDate, hijriMonth, dir, initialDate } = useLanguage();
  // Match server markup first, then use the visitor's local day after hydration.
  const isClient = useSyncExternalStore(subscribeToClient, () => true, () => false);
  const today = isClient ? new Date() : new Date(initialDate);
  const [viewDate, setCurrentDate] = useState<Date | null>(null);
  const currentDate = viewDate ?? today;
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1));
    setSelectedDate(null);
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1));
    setSelectedDate(null);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
  };

  const handleDayClick = (date: string, engDate: Date | null = new Date()) => {
    setSelectedDate(engDate);
    setSelectedEvent(date);
    const dayEvents = getEventsForDate(date);
    if (dayEvents.length > 0) {
      setIsPopupOpen(true);
    }
  };

  const calendarDays = generateCalendarDays(year, month);
  const hijriMonthLabels = calendarDays.reduce<string[]>((labels, day) => {
    const hijriDate = day.hijriDate;
    if (!hijriDate?.monthName) return labels;

    const label = hijriMonth(hijriDate);
    if (!labels.includes(label)) labels.push(label);

    return labels;
  }, []);

  return (
    <div className="bg-gray-950 p-3 sm:p-4 md:p-8 min-h-screen text-white">
      <div className="mx-auto max-w-7xl">
        <SpeedInsights />
        <Header />
        <div className="gap-8 grid grid-cols-1 lg:grid-cols-3">
          <div className="min-w-0 lg:col-span-2">
            <div className="bg-gray-900 p-3 sm:p-6 border border-gray-800 rounded-lg">
              <div className="mb-6">
                <div className="flex flex-wrap justify-between items-center gap-3 mb-2 min-h-24 sm:min-h-16">
                  <h2 className="font-bold text-2xl sm:text-3xl">
                    {formatDate(currentDate, { month: "long", year: "numeric" })}
                  </h2>
                  <div className="flex gap-2">
                    <button
                      onClick={goToToday}
                      className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 border border-gray-700 rounded-lg transition-colors"
                    >
                      <CalendarIcon size={18} />
                      <span className="text-sm">{text("today")}</span>
                    </button>
                    <button
                      onClick={goToPreviousMonth}
                      aria-label={text("previousMonth")}
                      className="bg-gray-800 hover:bg-gray-700 p-2 border border-gray-700 rounded-lg transition-colors"
                    >
                      {dir === "rtl" ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                    </button>
                    <button
                      onClick={goToNextMonth}
                      aria-label={text("nextMonth")}
                      className="bg-gray-800 hover:bg-gray-700 p-2 border border-gray-700 rounded-lg transition-colors"
                    >
                      {dir === "rtl" ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
                    </button>
                  </div>
                </div>
                <p className="text-gray-400 min-h-14 sm:min-h-7">{hijriMonthLabels.join(" - ")}</p>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 mb-4 min-h-16 sm:min-h-12">
                <div className="flex items-center gap-2">
                  <div className="bg-green-400 rounded-full w-3 h-3" />
                  <span className="text-gray-300 text-sm">{text("celebration")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-red-400 rounded-full w-3 h-3" />
                  <span className="text-gray-300 text-sm">{text("martyrdom")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-blue-400 rounded-full w-3 h-3" />
                  <span className="text-gray-300 text-sm">{text("commemoration")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-yellow-400 rounded-full w-3 h-3" />
                  <span className="text-gray-300 text-sm">{text("others")}</span>
                </div>
              </div>

              <div className="gap-1 sm:gap-2 grid grid-cols-7">
                {Array.from({ length: 7 }, (_, index) => formatDate(new Date(2024, 0, 7 + index), { weekday: "short" })).map((day) => (
                  <div
                    key={day}
                    title={day}
                    className="py-2 font-semibold text-gray-400 text-[10px] sm:text-sm text-center min-w-0 truncate"
                  >
                    {day}
                  </div>
                ))}

                {calendarDays.map((day, index) => (
                  <CalendarDay
                    key={index}
                    day={day.gregorian}
                    isCurrentMonth={day.gregorian !== null}
                    isToday={isToday(day.date, today)}
                    isSelected={isSelected(day.date, selectedDate)}
                    onClick={() =>
                      day.hijriDate?.day &&
                      handleDayClick(getHijriDateKey(day.hijriDate), day.date)
                    }
                    hijriDate={day.hijriDate}
                  />
                ))}
              </div>
            </div>
            <div className="hidden lg:block bg-gray-900 mt-5 p-6 border border-gray-800 rounded-lg">
              <Quats />
            </div>
          </div>
          <div className="min-w-0 lg:col-span-1">
            <EventsSidebar
              events={events}
              monthName={formatDate(currentDate, { month: "long" })}
              year={year}
              calendarDays={calendarDays}
            />
          </div>
        </div>
      </div>
      {selectedDate && (
        <EventPopup
          isOpen={isPopupOpen}
          onClose={() => setIsPopupOpen(false)}
          events={getEventsForDate(selectedEvent || "")}
          date={selectedDate}
        />
      )}

      <div className="pt-3 text-center">
        <a
          href="http://linkedin.com/in/syed-hasnain-mehadi"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs"
        >
          {text("developedBy")}{" "}
          <span className="font-semibold">{text("developer")}</span>
        </a>
      </div>
    </div>
  );
}
