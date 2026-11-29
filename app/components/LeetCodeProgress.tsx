'use client';

import { useTheme } from '../context/ThemeContext';
import { ExternalLink } from 'lucide-react';

export default function LeetCodeProgress() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const statsTheme = isLight ? 'light' : 'dark';

  return (
    <div className="w-full max-w-4xl mx-auto my-10">
      {/* 06 — LEETCODE PROGRESS SVG HEADING */}
      <div className="mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center">
          {/* Real SVG heading from public/assets/fonts/heading-06-leetcode.svg */}
          <img
            src="/assets/fonts/heading-06-leetcode.svg"
            height="32"
            alt="06 — LEETCODE PROGRESS"
            className="h-8 w-auto filter drop-shadow-md"
            style={{ filter: isLight ? 'invert(1) hue-rotate(180deg)' : 'none' }}
          />
        </div>
        <a
          href="https://leetcode.com/u/anshul_ai/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 font-mono text-xs text-orange-400 hover:bg-orange-500/20 hover:border-orange-500/50 transition-all"
        >
          <span>leetcode.com/u/anshul_ai</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* REAL LEETCODE STATS & HEATMAP FROM GITHUB README */}
      <div
        className="rounded-3xl border p-6 sm:p-10 shadow-2xl backdrop-blur-2xl transition-all"
        style={{
          backgroundColor: 'var(--bg-card-solid)',
          borderColor: 'var(--border-main)',
        }}
      >
        <div className="flex flex-col items-center justify-center gap-8">
          {/* LeetCode Live Stats Card */}
          <a
            href="https://leetcode.com/u/anshul_ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden rounded-2xl border border-white/[0.08] hover:border-orange-500/40 hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 transform hover:-translate-y-1"
          >
            <img
              src={`https://leetcode-stats-six.vercel.app/anshul_ai?theme=${statsTheme}`}
              width="340"
              alt="LeetCode Stats"
              className="w-full max-w-[340px] h-auto rounded-2xl"
              loading="lazy"
            />
          </a>

          {/* LeetCode Submission Heatmap */}
          <a
            href="https://leetcode.com/u/anshul_ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden rounded-2xl border border-white/[0.08] hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 transform hover:-translate-y-1 w-full max-w-[500px]"
          >
            <img
              src={`https://leetcode-stats-six.vercel.app/anshul_ai/graph?theme=${statsTheme}&width=500`}
              width="500"
              alt="LeetCode Submission Heatmap"
              className="w-full h-auto rounded-2xl"
              loading="lazy"
            />
          </a>
        </div>
      </div>

      <div className="my-14 border-t border-white/[0.08]" />

      {/* 07 — 3D CONTRIBUTION GRAPH SVG HEADING */}
      <div className="mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center">
          {/* Real SVG heading from public/assets/fonts/heading-07-3d.svg */}
          <img
            src="/assets/fonts/heading-07-3d.svg"
            height="32"
            alt="07 — 3D CONTRIBUTION GRAPH"
            className="h-8 w-auto filter drop-shadow-md"
            style={{ filter: isLight ? 'invert(1) hue-rotate(180deg)' : 'none' }}
          />
        </div>
        <a
          href="https://github.com/anshuldhiman-ai"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 font-mono text-xs text-purple-300 hover:bg-purple-500/20 hover:border-purple-500/50 transition-all"
        >
          <span>github.com/anshuldhiman-ai</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* REAL 3D CONTRIBUTION GRAPH (profile-night-rainbow.svg) */}
      <div
        className="rounded-3xl border p-6 sm:p-10 shadow-2xl backdrop-blur-2xl transition-all"
        style={{
          backgroundColor: 'var(--bg-card-solid)',
          borderColor: 'var(--border-main)',
        }}
      >
        <a
          href="https://github.com/anshuldhiman-ai"
          target="_blank"
          rel="noopener noreferrer"
          className="group block overflow-hidden rounded-2xl border border-white/[0.08] hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300"
        >
          <img
            src="/profile-3d-contrib/profile-night-rainbow.svg"
            width="100%"
            alt="3D Contribution Graph"
            className="w-full h-auto rounded-xl transform transition-transform duration-500 group-hover:scale-[1.01]"
            loading="lazy"
          />
        </a>
      </div>
    </div>
  );
}
