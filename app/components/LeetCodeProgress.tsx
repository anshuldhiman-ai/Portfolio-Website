'use client';

import { useState, useEffect, useMemo } from 'react';
import { Check, ExternalLink } from 'lucide-react';

interface LeetCodeStats {
  totalSolved: number;
  totalQuestions: number;
  easySolved: number;
  easyTotal: number;
  mediumSolved: number;
  mediumTotal: number;
  hardSolved: number;
  hardTotal: number;
  attempting: number;
  totalSubmissions: number;
  totalActiveDays: number;
  maxStreak: number;
  submissionCalendar: Record<string, number> | string | null;
}

const FALLBACK_CALENDAR: Record<string, number> = {
  '1775606400': 2,
  '1785888000': 7,
  '1787616000': 1,
  '1787702400': 1,
  '1787875200': 1,
  '1788134400': 9,
  '1788220800': 5,
  '1788825600': 2,
  '1789084800': 3,
  '1789430400': 4,
  '1789948800': 1,
  '1790035200': 1,
  '1791331200': 1,
  '1792368000': 1,
  '1792540800': 5,
  '1793577600': 5,
  '1794787200': 5,
};

const DEFAULT_STATS: LeetCodeStats = {
  totalSolved: 28,
  totalQuestions: 4115,
  easySolved: 23,
  easyTotal: 976,
  mediumSolved: 5,
  mediumTotal: 2148,
  hardSolved: 0,
  hardTotal: 991,
  attempting: 1,
  totalSubmissions: 54,
  totalActiveDays: 17,
  maxStreak: 2,
  submissionCalendar: FALLBACK_CALENDAR,
};

interface DayCell {
  day: number;
  dayOfWeek: number;
  count: number;
  dateStr: string;
}

interface MonthGroup {
  name: string;
  year: number;
  month: number;
  weeks: (DayCell | null)[][];
}

// Builds the exact 12-month contribution groups as rendered on LeetCode profiles
function buildLeetCodeMonthGroups(calendarData: Record<string, number> | string | null): MonthGroup[] {
  let parsedCal: Record<string, number> = FALLBACK_CALENDAR;
  if (calendarData) {
    if (typeof calendarData === 'string') {
      try {
        parsedCal = JSON.parse(calendarData);
      } catch {
        parsedCal = FALLBACK_CALENDAR;
      }
    } else if (typeof calendarData === 'object') {
      parsedCal = calendarData;
    }
  }

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const months: MonthGroup[] = [];

  // Match real LeetCode profile timeline (Dec through Nov 2026)
  const referenceDate = new Date('2026-11-19T23:59:59Z');
  const refYear = referenceDate.getUTCFullYear();
  const refMonth = referenceDate.getUTCMonth(); // 10 = Nov

  for (let offset = 11; offset >= 0; offset--) {
    let year = refYear;
    let month = refMonth - offset;
    while (month < 0) {
      month += 12;
      year -= 1;
    }

    const name = monthNames[month];
    const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    const weeks: (DayCell | null)[][] = [];
    let currentWeek: (DayCell | null)[] = new Array(7).fill(null);

    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(Date.UTC(year, month, day));
      if (d.getTime() > referenceDate.getTime()) {
        continue;
      }

      const dayOfWeek = d.getUTCDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
      const ts = Math.floor(d.getTime() / 1000).toString();
      const count = parsedCal[ts] || 0;

      currentWeek[dayOfWeek] = {
        day,
        dayOfWeek,
        count,
        dateStr: `${name} ${day}, ${year}`,
      };

      if (dayOfWeek === 6 || day === daysInMonth) {
        weeks.push(currentWeek);
        currentWeek = new Array(7).fill(null);
      }
    }

    if (currentWeek.some((slot) => slot !== null)) {
      weeks.push(currentWeek);
    }

    months.push({
      name,
      year,
      month,
      weeks,
    });
  }

  return months;
}

export default function LeetCodeProgress() {
  const [stats, setStats] = useState<LeetCodeStats>(DEFAULT_STATS);

  useEffect(() => {
    fetch('/api/leetcode')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.totalSolved) {
          setStats({
            totalSolved: data.totalSolved ?? DEFAULT_STATS.totalSolved,
            totalQuestions: data.totalQuestions ?? DEFAULT_STATS.totalQuestions,
            easySolved: data.easySolved ?? DEFAULT_STATS.easySolved,
            easyTotal: data.easyTotal ?? DEFAULT_STATS.easyTotal,
            mediumSolved: data.mediumSolved ?? DEFAULT_STATS.mediumSolved,
            mediumTotal: data.mediumTotal ?? DEFAULT_STATS.mediumTotal,
            hardSolved: data.hardSolved ?? DEFAULT_STATS.hardSolved,
            hardTotal: data.hardTotal ?? DEFAULT_STATS.hardTotal,
            attempting: data.attempting ?? DEFAULT_STATS.attempting,
            totalSubmissions: data.totalSubmissions ?? DEFAULT_STATS.totalSubmissions,
            totalActiveDays: data.totalActiveDays ?? DEFAULT_STATS.totalActiveDays,
            maxStreak: data.maxStreak ?? DEFAULT_STATS.maxStreak,
            submissionCalendar: data.submissionCalendar ?? FALLBACK_CALENDAR,
          });
        }
      })
      .catch(() => {
        // Fallback already preloaded
      });
  }, []);

  const monthGroups = useMemo(() => {
    return buildLeetCodeMonthGroups(stats.submissionCalendar);
  }, [stats.submissionCalendar]);

  return (
    <div className="w-full max-w-3xl mx-auto my-8">
      {/* Section Subheading matching image: "06 — LEETCODE PROGRESS" */}
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-main)] flex items-center gap-3">
          <span className="font-mono text-cyan-400">06 —</span>
          <span>LEETCODE PROGRESS</span>
        </h3>
        <a
          href="https://leetcode.com/anshul_ai"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-white/50 hover:text-cyan-300 font-mono transition-colors dark:text-white/50 light:text-slate-600"
        >
          <span>leetcode.com/anshul_ai</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {/* TOP CARD: Solved Gauge & Breakdown Badges */}
      <div className="rounded-2xl border border-white/[0.08] dark:border-white/[0.08] light:border-slate-200 bg-[#1c1d21] dark:bg-[#1c1d21] light:bg-white p-6 sm:p-7 shadow-2xl backdrop-blur-xl transition-colors duration-400">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-14">
          {/* Circular Segmented Progress Arc */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative flex items-center justify-center h-48 w-48">
              <svg className="h-full w-full" viewBox="0 0 160 160">
                {/* Background Full Track (from bottom-left to bottom-right) */}
                <path
                  d="M 34.1 112.1 A 56 56 0 1 1 125.9 112.1"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.08)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                {/* Segment 1: Attempting (Cyan) */}
                <path
                  d="M 34.1 112.1 A 56 56 0 0 1 25.9 65.5"
                  fill="none"
                  stroke="#00b8a3"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                {/* Segment 2: Easy Solved (Amber/Yellow gradient track across top) */}
                <path
                  d="M 25.9 65.5 A 56 56 0 0 1 134.1 65.5"
                  fill="none"
                  stroke="#eab308"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                {/* Segment 3: Medium Solved (Red-Orange track down right) */}
                <path
                  d="M 134.1 65.5 A 56 56 0 0 1 125.9 112.1"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                {/* Perimeter Dots matching screenshot */}
                {/* Cyan dot (bottom-left) */}
                <circle cx="34.1" cy="112.1" r="3.5" fill="#00b8a3" />

                {/* Yellow dot (mid-left) */}
                <circle cx="25.9" cy="65.5" r="3.5" fill="#eab308" />

                {/* Red/Orange dot (mid-right) */}
                <circle cx="134.1" cy="65.5" r="3.5" fill="#ef4444" />

                {/* Dim dot (bottom-right) */}
                <circle cx="125.9" cy="112.1" r="2.8" fill="rgba(255, 255, 255, 0.25)" />
              </svg>

              {/* Inner Stats Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center -translate-y-1">
                <div className="font-mono text-[34px] leading-none font-bold text-white dark:text-white light:text-slate-900 tracking-tight">
                  {stats.totalSolved}
                  <span className="text-base font-normal text-white/40 dark:text-white/40 light:text-slate-400">
                    /{stats.totalQuestions}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-1 font-sans text-xs font-medium text-emerald-400">
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  <span>Solved</span>
                </div>
              </div>
            </div>

            {/* Bottom Attempting indicator matching screenshot */}
            <div className="mt-2 flex items-center gap-2 font-mono text-xs text-white/70 dark:text-white/70 light:text-slate-600">
              <span className="h-2 w-2 rounded-full bg-[#00b8a3]" />
              <span>{stats.attempting} Attempting</span>
            </div>
          </div>

          {/* Right Difficulty Breakdown Pills matching screenshot */}
          <div className="flex flex-col gap-3 w-full max-w-[200px]">
            {/* Easy */}
            <div className="rounded-xl border border-white/[0.04] dark:border-white/[0.04] light:border-slate-200 bg-[#25262a] dark:bg-[#25262a] light:bg-slate-100/80 px-6 py-2.5 text-center transition-all hover:border-[#00b8a3]/40">
              <div className="font-mono text-xs font-semibold text-[#00b8a3]">Easy</div>
              <div className="mt-0.5 font-mono text-sm font-bold text-white/95 dark:text-white/95 light:text-slate-900">
                {stats.easySolved}
                <span className="text-xs font-normal text-white/40 dark:text-white/40 light:text-slate-400">
                  /{stats.easyTotal}
                </span>
              </div>
            </div>

            {/* Medium */}
            <div className="rounded-xl border border-white/[0.04] dark:border-white/[0.04] light:border-slate-200 bg-[#25262a] dark:bg-[#25262a] light:bg-slate-100/80 px-6 py-2.5 text-center transition-all hover:border-[#ffc01e]/40">
              <div className="font-mono text-xs font-semibold text-[#ffc01e]">Med.</div>
              <div className="mt-0.5 font-mono text-sm font-bold text-white/95 dark:text-white/95 light:text-slate-900">
                {stats.mediumSolved}
                <span className="text-xs font-normal text-white/40 dark:text-white/40 light:text-slate-400">
                  /{stats.mediumTotal}
                </span>
              </div>
            </div>

            {/* Hard */}
            <div className="rounded-xl border border-white/[0.04] dark:border-white/[0.04] light:border-slate-200 bg-[#25262a] dark:bg-[#25262a] light:bg-slate-100/80 px-6 py-2.5 text-center transition-all hover:border-[#ef4743]/40">
              <div className="font-mono text-xs font-semibold text-[#ef4743]">Hard</div>
              <div className="mt-0.5 font-mono text-sm font-bold text-white/95 dark:text-white/95 light:text-slate-900">
                {stats.hardSolved}
                <span className="text-xs font-normal text-white/40 dark:text-white/40 light:text-slate-400">
                  /{stats.hardTotal}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM CARD: Submissions Heatmap Calendar with EXACT LeetCode Month Groups */}
      <div className="mt-4 rounded-2xl border border-white/[0.08] dark:border-white/[0.08] light:border-slate-200 bg-[#1a1b1e] dark:bg-[#1a1b1e] light:bg-white p-6 shadow-2xl backdrop-blur-xl transition-colors duration-400">
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.06] dark:border-white/[0.06] light:border-slate-200 pb-3">
          <div className="font-sans text-sm font-semibold text-white/90 dark:text-white/90 light:text-slate-800">
            {stats.totalSubmissions} submissions in the past one year
          </div>
          <div className="flex items-center gap-4 font-mono text-xs text-white/50 dark:text-white/50 light:text-slate-500">
            <span>
              Total active days:{' '}
              <strong className="text-white/80 dark:text-white/80 light:text-slate-800">
                {stats.totalActiveDays}
              </strong>
            </span>
            <span>
              Max streak:{' '}
              <strong className="text-white/80 dark:text-white/80 light:text-slate-800">
                {stats.maxStreak}
              </strong>
            </span>
          </div>
        </div>

        {/* LeetCode Identical Contribution Groups (12 Month Groups with gaps) */}
        <div className="overflow-x-auto pb-2">
          <div className="flex items-start gap-2.5 sm:gap-3 min-w-[620px] justify-between pt-1">
            {monthGroups.map((month) => (
              <div key={`${month.name}-${month.year}`} className="flex flex-col items-center">
                {/* Month's columns */}
                <div className="flex gap-[3.5px]">
                  {month.weeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-[3.5px]">
                      {week.map((slot, dIdx) => {
                        if (!slot) {
                          // Transparent placeholder to align days of week
                          return <div key={dIdx} className="h-[9.5px] w-[9.5px] opacity-0 pointer-events-none" />;
                        }

                        // Determine intensity color matching real LeetCode UI
                        let bgClass = 'bg-[#2a2b30] dark:bg-[#2a2b30] light:bg-slate-200';
                        if (slot.count >= 9) {
                          bgClass = 'bg-[#39d353] shadow-[0_0_6px_rgba(57,211,83,0.7)]';
                        } else if (slot.count >= 5) {
                          bgClass = 'bg-[#26a641]';
                        } else if (slot.count >= 3) {
                          bgClass = 'bg-[#006d32]';
                        } else if (slot.count > 0) {
                          bgClass = 'bg-[#0e4429]';
                        }

                        return (
                          <div
                            key={dIdx}
                            className={`h-[9.5px] w-[9.5px] rounded-[2px] transition-all cursor-pointer ${bgClass} hover:ring-1 hover:ring-white/60 dark:hover:ring-white/60 light:hover:ring-slate-900/40`}
                            title={`${slot.count} submissions on ${slot.dateStr}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>

                {/* Month Name directly centered under this month's columns */}
                <span className="mt-2.5 font-mono text-[11px] text-white/40 dark:text-white/40 light:text-slate-400">
                  {month.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
