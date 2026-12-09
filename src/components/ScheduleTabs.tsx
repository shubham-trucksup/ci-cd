"use client";

import { useState } from "react";
import { days, schedule, type Day } from "@/lib/data";
import Icon from "./Icon";

export default function ScheduleTabs() {
  const [day, setDay] = useState<Day>("Mon");
  const sessions = schedule[day];

  return (
    <div>
      <div className="grid grid-cols-7 gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
        {days.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDay(d)}
            className={`rounded-lg py-2.5 text-sm font-semibold transition ${
              day === d ? "bg-white text-brand-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-5 py-3 font-semibold">Time</th>
              <th className="px-5 py-3 font-semibold">Class</th>
              <th className="hidden px-5 py-3 font-semibold sm:table-cell">Coach</th>
              <th className="hidden px-5 py-3 font-semibold md:table-cell">Room</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sessions.map((s) => (
              <tr key={`${day}-${s.time}`} className="hover:bg-slate-50">
                <td className="px-5 py-4 font-medium text-slate-900">
                  <span className="flex items-center gap-2">
                    <Icon name="clock" className="h-4 w-4 text-brand-600" /> {s.time}
                  </span>
                </td>
                <td className="px-5 py-4 font-semibold text-slate-900">{s.className}</td>
                <td className="hidden px-5 py-4 text-slate-600 sm:table-cell">{s.coach}</td>
                <td className="hidden px-5 py-4 text-slate-600 md:table-cell">{s.room}</td>
                <td className="px-5 py-4 text-right">
                  <button
                    type="button"
                    className="rounded-md border border-brand-200 px-3 py-1.5 text-xs font-semibold text-brand-700 transition hover:bg-brand-50"
                  >
                    Book
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
