"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  DAY_NAMES,
  getCalendarDays,
  MONTH_NAMES,
  TIME_SLOTS,
} from "@/lib/order";
import { cn } from "@/lib/utils";

export default function AppointmentBooking() {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const days = getCalendarDays(year, month);

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
    setSelectedDay(null);
    setSelectedTime(null);
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
    setSelectedDay(null);
    setSelectedTime(null);
  };

  const handleConfirm = () => {
    if (selectedDay && selectedTime) {
      setConfirmed(true);
    }
  };

  if (confirmed && selectedDay && selectedTime) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-2xl p-8 text-center"
      >
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-accent" aria-hidden="true">
            <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
          </svg>
        </div>
        <h3 className="font-display text-xl font-semibold">Consultation Booked!</h3>
        <p className="mt-2 text-muted">
          {MONTH_NAMES[month]} {selectedDay}, {year} at {selectedTime}
        </p>
        <p className="mt-4 text-sm text-muted">
          A confirmation email will be sent shortly. (Mock booking — no email sent.)
        </p>
        <button
          type="button"
          onClick={() => {
            setConfirmed(false);
            setSelectedDay(null);
            setSelectedTime(null);
          }}
          className="mt-6 text-sm font-medium text-accent hover:text-accent-glow"
        >
          Book another slot
        </button>
      </motion.div>
    );
  }

  return (
    <div className="glass rounded-2xl p-6 sm:p-8">
      <h3 className="font-display text-lg font-semibold">Schedule a Consultation</h3>
      <p className="mt-1 text-sm text-muted">
        Pick a date and time for a free 30-minute discovery call.
      </p>

      {/* Month navigation */}
      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          onClick={prevMonth}
          aria-label="Previous month"
          className="flex h-9 w-9 items-center justify-center rounded-lg glass transition-colors hover:bg-accent/10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
        <span className="font-display font-semibold">
          {MONTH_NAMES[month]} {year}
        </span>
        <button
          type="button"
          onClick={nextMonth}
          aria-label="Next month"
          className="flex h-9 w-9 items-center justify-center rounded-lg glass transition-colors hover:bg-accent/10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>

      {/* Calendar grid */}
      <div className="mt-4 grid grid-cols-7 gap-1">
        {DAY_NAMES.map((day) => (
          <div
            key={day}
            className="py-2 text-center text-xs font-semibold uppercase text-muted"
          >
            {day}
          </div>
        ))}
        {days.map((day, i) => (
          <button
            key={i}
            type="button"
            disabled={!day.available || day.date === 0}
            onClick={() => {
              if (day.available && day.date > 0) {
                setSelectedDay(day.date);
                setSelectedTime(null);
              }
            }}
            className={cn(
              "aspect-square rounded-lg text-sm transition-all",
              day.date === 0 && "invisible",
              !day.available && day.date > 0 && "cursor-not-allowed text-muted/40",
              day.available && day.date > 0 && "hover:bg-accent/15",
              day.isToday && "ring-1 ring-accent/50",
              selectedDay === day.date && "bg-accent text-white hover:bg-accent",
            )}
          >
            {day.date > 0 ? day.date : ""}
          </button>
        ))}
      </div>

      {/* Time slots */}
      {selectedDay && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-6"
        >
          <p className="mb-3 text-sm font-medium">
            Available times for {MONTH_NAMES[month]} {selectedDay}
          </p>
          <div className="flex flex-wrap gap-2">
            {TIME_SLOTS.map((time) => (
              <button
                key={time}
                type="button"
                onClick={() => setSelectedTime(time)}
                className={cn(
                  "rounded-lg px-4 py-2 text-sm transition-all",
                  selectedTime === time
                    ? "bg-accent text-white"
                    : "glass hover:border-accent/30",
                )}
              >
                {time}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      <button
        type="button"
        disabled={!selectedDay || !selectedTime}
        onClick={handleConfirm}
        className={cn(
          "mt-6 w-full rounded-xl py-3 text-sm font-semibold transition-all",
          selectedDay && selectedTime
            ? "bg-accent text-white hover:bg-accent-glow"
            : "cursor-not-allowed bg-glass-bg text-muted",
        )}
      >
        Confirm Booking
      </button>
    </div>
  );
}
