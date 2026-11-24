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

  const referenceDate = new Date('2026-11-19T23:59:59Z');
  const refYear = referenceDate.getUTCFullYear();
  const refMonth = referenceDate.getUTCMonth();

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
      if (d.getTime() > referenceDate.getTime()) continue;

      const dayOfWeek = d.getUTCDay();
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

    months.push({ name, year, month, weeks });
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
      .catch(() => {});
  }, []);

  const monthGroups = useMemo(() => {
    return buildLeetCodeMonthGroups(stats.submissionCalendar);
  }, [stats.submissionCalendar]);

  return (
    <div className="w-full max-w-3xl mx-auto my-8">
      {/* Section Subheading */}
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-tight flex items-center gap-3" style={{ color: 'var(--text-main)' }}>
          <span className="font-mono text-cyan-400">06 —</span>
          <span>LEETCODE PROGRESS</span>
        </h3>
        <a
          href="https://leetcode.com/anshul_ai"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-mono hover:text-cyan-300"
          style={{ color: 'var(--text-muted)' }}
        >
          <span>leetcode.com/anshul_ai</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {/* TOP CARD: Solved Gauge & Breakdown Badges */}
      <div
        className="rounded-2xl border p-6 sm:p-7 shadow-2xl backdrop-blur-xl"
        style={{
          backgroundColor: 'var(--bg-card-solid)',
          borderColor: 'var(--border-main)',
        }}
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-14">
          {/* Circular Segmented Progress Arc */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative flex items-center justify-center h-48 w-48">
              <svg className="h-full w-full" viewBox="0 0 160 160">
                <path
                  d="M 34.1 112.1 A 56 56 0 1 1 125.9 112.1"
                  fill="none"
                  stroke="var(--gauge-track)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M 34.1 112.1 A 56 56 0 0 1 25.9 65.5"
                  fill="none"
                  stroke="#00b8a3"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M 25.9 65.5 A 56 56 0 0 1 134.1 65.5"
                  fill="none"
                  stroke="#eab308"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M 134.1 65.5 A 56 56 0 0 1 125.9 112.1"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle cx="34.1" cy="112.1" r="3.5" fill="#00b8a3" />
                <circle cx="25.9" cy="65.5" r="3.5" fill="#eab308" />
                <circle cx="134.1" cy="65.5" r="3.5" fill="#ef4444" />
                <circle cx="125.9" cy="112.1" r="2.8" fill="var(--gauge-dim-dot)" />
              </svg>

              {/* Inner Stats Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center -translate-y-1">
                <div className="font-mono text-[34px] leading-none font-bold tracking-tight" style={{ color: 'var(--text-main)' }}>
                  {stats.totalSolved}
                  <span className="text-base font-normal" style={{ color: 'var(--text-muted)' }}>
                    /{stats.totalQuestions}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-1 font-sans text-xs font-medium text-emerald-400">
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  <span>Solved</span>
                </div>
              </div>
            </div>

            <div className="mt-2 flex items-center gap-2 font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
              <span className="h-2 w-2 rounded-full bg-[#00b8a3]" />
              <span>{stats.attempting} Attempting</span>
            </div>
          </div>

          {/* Right Difficulty Breakdown Pills */}
          <div className="flex flex-col gap-3 w-full max-w-[200px]">
            {[
              { label: 'Easy', color: '#00b8a3', solved: stats.easySolved, total: stats.easyTotal },
              { label: 'Med.', color: '#ffc01e', solved: stats.mediumSolved, total: stats.mediumTotal },
              { label: 'Hard', color: '#ef4743', solved: stats.hardSolved, total: stats.hardTotal },
            ].map((diff) => (
              <div
                key={diff.label}
                className="rounded-xl border px-6 py-2.5 text-center hover:border-opacity-40"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-card-inner)',
                }}
              >
                <div className="font-mono text-xs font-semibold" style={{ color: diff.color }}>{diff.label}</div>
                <div className="mt-0.5 font-mono text-sm font-bold" style={{ color: 'var(--text-main)' }}>
                  {diff.solved}
                  <span className="text-xs font-normal" style={{ color: 'var(--text-muted)' }}>
                    /{diff.total}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM CARD: Submissions Heatmap Calendar */}
      <div
        className="mt-4 rounded-2xl border p-6 shadow-2xl backdrop-blur-xl"
        style={{
          backgroundColor: 'var(--bg-card-solid)',
          borderColor: 'var(--border-main)',
        }}
      >
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="font-sans text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
            {stats.totalSubmissions} submissions in the past one year
          </div>
          <div className="flex items-center gap-4 font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            <span>
              Total active days:{' '}
              <strong style={{ color: 'var(--text-secondary)' }}>
                {stats.totalActiveDays}
              </strong>
            </span>
            <span>
              Max streak:{' '}
              <strong style={{ color: 'var(--text-secondary)' }}>
                {stats.maxStreak}
              </strong>
            </span>
          </div>
        </div>

        {/* Contribution Groups */}
        <div className="overflow-x-auto pb-2">
          <div className="flex items-start gap-2.5 sm:gap-3 min-w-[620px] justify-between pt-1">
            {monthGroups.map((month) => (
              <div key={`${month.name}-${month.year}`} className="flex flex-col items-center">
                <div className="flex gap-[3.5px]">
                  {month.weeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-[3.5px]">
                      {week.map((slot, dIdx) => {
                        if (!slot) {
                          return <div key={dIdx} className="h-[9.5px] w-[9.5px] opacity-0 pointer-events-none" />;
                        }

                        let bgColor = 'var(--bg-heatmap-empty)';
                        if (slot.count >= 9) bgColor = '#39d353';
                        else if (slot.count >= 5) bgColor = '#26a641';
                        else if (slot.count >= 3) bgColor = '#006d32';
                        else if (slot.count > 0) bgColor = '#0e4429';

                        return (
                          <div
                            key={dIdx}
                            className="h-[9.5px] w-[9.5px] rounded-[2px] cursor-pointer hover:ring-1 hover:ring-cyan-400/40"
                            style={{ backgroundColor: bgColor }}
                            title={`${slot.count} submissions on ${slot.dateStr}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>

                <span className="mt-2.5 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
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
