'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, Flame, Calendar, ExternalLink } from 'lucide-react';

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
}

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
};

// Generate realistic 52-week activity map matching user profile
const generateActivityHeatmap = () => {
  const weeks = 48;
  const daysPerWeek = 7;
  const grid: number[][] = [];

  for (let w = 0; w < weeks; w++) {
    const week: number[] = [];
    for (let d = 0; d < daysPerWeek; d++) {
      let level = 0;
      // April activity (weeks 15-18)
      if (w === 16 && d === 4) level = 2;
      // August cluster (weeks 32-35)
      if (w === 33 && (d === 1 || d === 3 || d === 4)) level = d === 1 ? 3 : 2;
      if (w === 34 && (d === 0 || d === 2 || d === 5)) level = 2;
      // September peak (weeks 36-39)
      if (w === 36 && (d === 1 || d === 2 || d === 6)) level = 3;
      if (w === 37 && (d === 2 || d === 3)) level = 2;
      if (w === 38 && (d === 4 || d === 5)) level = 2;
      // October activity (weeks 40-43)
      if (w === 41 && (d === 1 || d === 4)) level = 2;
      if (w === 42 && d === 3) level = 3;
      // November recent activity (weeks 44-47)
      if (w === 45 && d === 1) level = 2;
      if (w === 46 && (d === 1 || d === 2)) level = 3;

      week.push(level);
    }
    grid.push(week);
  }
  return grid;
};

export default function LeetCodeProgress() {
  const [stats, setStats] = useState<LeetCodeStats>(DEFAULT_STATS);
  const [heatmap] = useState<number[][]>(generateActivityHeatmap);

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
          });
        }
      })
      .catch(() => {
        // Fallback already preloaded
      });
  }, []);

  const months = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];

  // SVG Gauge calculations (260 degree arc)
  const radius = 64;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const arcLength = circumference * (260 / 360);
  const strokeDashoffsetTotal = circumference - arcLength;

  const total = stats.totalQuestions || 4115;
  const easyRatio = (stats.easySolved / total) * (260 / 360);
  const medRatio = (stats.mediumSolved / total) * (260 / 360);

  const easyStroke = circumference * easyRatio;
  const medStroke = circumference * medRatio;

  return (
    <div className="w-full max-w-3xl mx-auto my-8">
      {/* Section Subheading matching image: "06 — LEETCODE PROGRESS" */}
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-3">
          <span className="font-mono text-cyan-400">06 —</span>
          <span>LEETCODE PROGRESS</span>
        </h3>
        <a
          href="https://leetcode.com/anshul_ai"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-white/50 hover:text-cyan-300 font-mono transition-colors"
        >
          <span>leetcode.com/anshul_ai</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {/* TOP CARD: Solved Gauge & Breakdown Badges */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#1a1b1e] p-6 sm:p-7 shadow-2xl backdrop-blur-xl">
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
          {/* Circular Segmented Progress Arc */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative flex items-center justify-center h-48 w-48">
              <svg className="h-full w-full -rotate-[130deg]" viewBox="0 0 160 160">
                {/* Background Track */}
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.08)"
                  strokeWidth={strokeWidth}
                  strokeDasharray={`${arcLength} ${circumference}`}
                  strokeLinecap="round"
                />

                {/* Easy Solved Track */}
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth={strokeWidth}
                  strokeDasharray={`${Math.max(easyStroke, 4)} ${circumference}`}
                  strokeLinecap="round"
                />

                {/* Medium Solved Track */}
                {medStroke > 0 && (
                  <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${medStroke} ${circumference}`}
                    strokeDashoffset={-easyStroke}
                    strokeLinecap="round"
                  />
                )}
              </svg>

              {/* Inner Stats Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <div className="font-mono text-3xl font-extrabold text-white tracking-tight">
                  {stats.totalSolved}
                  <span className="text-base font-normal text-white/40">/{stats.totalQuestions}</span>
                </div>
                <div className="mt-1 flex items-center gap-1 font-mono text-xs font-semibold text-emerald-400">
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  <span>Solved</span>
                </div>
              </div>
            </div>

            {/* Bottom Attempting indicator */}
            <div className="mt-2 flex items-center gap-2 font-mono text-xs text-white/55">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              <span>{stats.attempting} Attempting</span>
            </div>
          </div>

          {/* Right Difficulty Breakdown Pills */}
          <div className="space-y-3">
            {/* Easy */}
            <div className="rounded-xl border border-white/[0.06] bg-[#232428] px-4 py-3 text-center transition-all hover:border-emerald-500/30">
              <div className="font-mono text-xs font-medium text-emerald-400">Easy</div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-white/90">
                {stats.easySolved} <span className="text-white/40">/ {stats.easyTotal}</span>
              </div>
            </div>

            {/* Medium */}
            <div className="rounded-xl border border-white/[0.06] bg-[#232428] px-4 py-3 text-center transition-all hover:border-amber-500/30">
              <div className="font-mono text-xs font-medium text-amber-400">Med.</div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-white/90">
                {stats.mediumSolved} <span className="text-white/40">/ {stats.mediumTotal}</span>
              </div>
            </div>

            {/* Hard */}
            <div className="rounded-xl border border-white/[0.06] bg-[#232428] px-4 py-3 text-center transition-all hover:border-rose-500/30">
              <div className="font-mono text-xs font-medium text-rose-400">Hard</div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-white/90">
                {stats.hardSolved} <span className="text-white/40">/ {stats.hardTotal}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM CARD: Submissions Heatmap Calendar */}
      <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#1a1b1e] p-6 shadow-2xl backdrop-blur-xl">
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
          <div className="font-sans text-sm font-semibold text-white/90">
            {stats.totalSubmissions} submissions in the past one year
          </div>
          <div className="flex items-center gap-4 font-mono text-xs text-white/50">
            <span>
              Total active days: <strong className="text-white/80">{stats.totalActiveDays}</strong>
            </span>
            <span>
              Max streak: <strong className="text-white/80">{stats.maxStreak}</strong>
            </span>
          </div>
        </div>

        {/* Heatmap Grid */}
        <div className="overflow-x-auto pb-2">
          <div className="flex gap-[3.5px] min-w-[560px]">
            {heatmap.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[3.5px]">
                {week.map((level, dIdx) => {
                  let bg = 'bg-[#26272b]';
                  if (level === 1) bg = 'bg-[#0e4429]';
                  if (level === 2) bg = 'bg-[#006d32]';
                  if (level === 3) bg = 'bg-[#26a641]';
                  if (level === 4) bg = 'bg-[#39d353]';

                  return (
                    <div
                      key={dIdx}
                      className={`h-[9.5px] w-[9.5px] rounded-[2px] transition-colors ${bg} hover:ring-1 hover:ring-white/40`}
                      title={`Level ${level}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>

          {/* Month labels under calendar */}
          <div className="mt-3 flex justify-between font-mono text-[11px] text-white/40 px-1 min-w-[560px]">
            {months.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
