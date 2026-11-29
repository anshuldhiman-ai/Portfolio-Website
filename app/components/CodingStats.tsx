'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Github, Code, Trophy, ExternalLink, Loader2, RefreshCw, Star } from 'lucide-react';
import GlowCard from './GlowCard';
import LeetCodeProgress from './LeetCodeProgress';
import { useTheme } from '../context/ThemeContext';

const PLATFORM_CONFIGS = {
  github: {
    name: 'GitHub',
    icon: Github,
    color: '#e4e4e7',
    bg: 'rgba(228, 228, 231, 0.1)',
    apiUrl: '/api/github',
    stats: [
      { key: 'public_repos', label: 'Repos', color: '#8b5cf6' },
      { key: 'followers', label: 'Followers', color: '#3b82f6' },
      { key: 'following', label: 'Following', color: '#10b981' },
    ]
  },
  leetcode: {
    name: 'LeetCode',
    icon: Code,
    color: '#f97316',
    bg: 'rgba(249, 115, 22, 0.1)',
    apiUrl: '/api/leetcode',
    stats: [
      { key: 'totalSolved', label: 'Solved', color: '#10b981' },
      { key: 'easySolved', label: 'Easy', color: '#22c55e' },
      { key: 'mediumSolved', label: 'Medium', color: '#f97316' },
    ]
  },
  hackerrank: {
    name: 'HackerRank',
    icon: Trophy,
    color: '#2eca71',
    bg: 'rgba(46, 202, 113, 0.1)',
    apiUrl: '/api/hackerrank',
    stats: [
      { key: 'badges', label: 'Badges', color: '#2eca71' },
      { key: 'stars', label: 'Stars', color: '#f59e0b' },
      { key: 'solved', label: 'Solved', color: '#8b5cf6' },
    ]
  }
};

interface PlatformState {
  data: any;
  loading: boolean;
  error: boolean;
}

const FALLBACK_STATS: Record<string, any> = {
  github: { public_repos: 54, followers: 5, following: 8 },
  leetcode: { totalSolved: 28, easySolved: 23, mediumSolved: 5 },
  hackerrank: { badges: 8, stars: 15, solved: 45 },
};

export default function CodingStats() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [stats, setStats] = useState<Record<string, PlatformState>>({
    github: { data: null, loading: true, error: false },
    leetcode: { data: null, loading: true, error: false },
    hackerrank: { data: null, loading: true, error: false },
  });

  const fetchPlatform = (platform: keyof typeof PLATFORM_CONFIGS, transform?: (data: any) => any) => {
    setStats(prev => ({ ...prev, [platform]: { ...prev[platform], loading: true, error: false } }));
    fetch(PLATFORM_CONFIGS[platform].apiUrl)
      .then(res => {
        if (!res.ok) throw new Error('Failed');
        return res.json();
      })
      .then(data => {
        if (data.error || Object.keys(data).length === 0) throw new Error('Invalid data');
        setStats(prev => ({
          ...prev,
          [platform]: { data: transform ? transform(data) : data, loading: false, error: false }
        }));
      })
      .catch(() => setStats(prev => ({
        ...prev,
        [platform]: { data: FALLBACK_STATS[platform], loading: false, error: false }
      })));
  };

  useEffect(() => {
    fetchPlatform('github');
    fetchPlatform('leetcode');
    fetchPlatform('hackerrank', (data) => ({
      ...data.totals,
      badgeList: data.badges,
      certificateList: data.certificates,
    }));
  }, []);

  const handleOpen = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="coding-stats" className="py-20 px-6 scroll-mt-20">
      <div className="max-w-5xl mx-auto" ref={sectionRef}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-4 text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            04 / PRACTICE &amp; CONTINUOUS GROWTH
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-normal leading-tight tracking-tight mb-4 text-center"
          style={{ color: 'var(--text-main)' }}
        >
          Consistency is the{' '}
          <span className="font-display italic text-cyan-400">foundation</span>.
        </motion.h2>
        <p className="text-center text-base sm:text-lg mb-12 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
          Continuous daily algorithms, verified competitive programming metrics, and open source commits.
        </p>

        {/* 05 — GITHUB SIGNAL (FROM OFFICIAL README) */}
        <div className="w-full max-w-4xl mx-auto mb-14">
          <div className="mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center">
              <img
                src="/assets/fonts/heading-05-github.svg"
                height="32"
                alt="05 — GITHUB SIGNAL"
                className="h-8 w-auto filter drop-shadow-md"
                style={{ filter: isLight ? 'invert(1) hue-rotate(180deg)' : 'none' }}
              />
            </div>
            <a
              href="https://github.com/anshuldhiman-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 font-mono text-xs text-blue-400 hover:bg-blue-500/20 hover:border-blue-500/50 transition-all"
            >
              <span>github.com/anshuldhiman-ai</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div
            className="rounded-3xl border p-6 sm:p-8 shadow-2xl backdrop-blur-2xl flex flex-col items-center justify-center gap-6"
            style={{
              backgroundColor: 'var(--bg-card-solid)',
              borderColor: 'var(--border-main)',
            }}
          >
            <div className="flex flex-wrap items-center justify-center gap-4 w-full">
              <img
                src="https://github-readme-stats.vercel.app/api?username=anshuldhiman-ai&show_icons=true&hide_border=true&bg_color=0B0F14&title_color=F8FAFC&icon_color=60A5FA&text_color=FFFFFF&ring_color=60A5FA&hide_title=false&include_all_commits=true&show_owner=true&rank_icon=github"
                alt="GitHub Stats"
                className="rounded-xl max-w-full h-auto"
                loading="lazy"
              />
              <img
                src="https://github-readme-stats.vercel.app/api/top-langs/?username=anshuldhiman-ai&layout=compact&hide_border=true&bg_color=0B0F14&title_color=F8FAFC&text_color=FFFFFF&langs_count=8&hide_progress=false"
                alt="Top Languages"
                className="rounded-xl max-w-full h-auto"
                loading="lazy"
              />
            </div>
            <img
              src="https://github-readme-streak-stats.herokuapp.com/?user=anshuldhiman-ai&hide_border=true&background=0B0F14&ring=60A5FA&fire=60A5FA&currStreakLabel=60A5FA&sideLabels=FFFFFF&dates=CCCCCC&theme=dark"
              alt="GitHub Streak Stats"
              className="rounded-xl max-w-full h-auto"
              loading="lazy"
            />
          </div>
        </div>

        {/* 06 LEETCODE & 07 3D CONTRIBUTION GRAPH */}
        <LeetCodeProgress />

        {/* Competitive Platform Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mt-10">
          <PlatformCard
            config={PLATFORM_CONFIGS.github}
            stats={stats.github}
            url="https://github.com/anshuldhiman-ai"
            isInView={isInView}
            delay={0}
            onOpen={handleOpen}
            onRetry={() => fetchPlatform('github')}
          />
          <PlatformCard
            config={PLATFORM_CONFIGS.hackerrank}
            stats={stats.hackerrank}
            url="https://www.hackerrank.com/profile/anshuldhiman_ai"
            isInView={isInView}
            delay={0.1}
            onOpen={handleOpen}
            onRetry={() => fetchPlatform('hackerrank')}
          />
        </div>
      </div>
    </section>
  );
}

interface PlatformCardProps {
  config: any;
  stats: PlatformState;
  url: string;
  isInView: boolean;
  delay: number;
  onOpen: (url: string) => void;
  onRetry: () => void;
}

function PlatformCard({ config, stats, url, isInView, delay, onOpen, onRetry }: PlatformCardProps) {
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4 }}
    >
      <GlowCard glow={config.color} className="p-6 transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{ backgroundColor: config.bg, color: config.color }}
            >
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-white">{config.name}</h3>
              <span className="font-mono text-[10px] text-white/50">Verified Profile</span>
            </div>
          </div>
          <button
            onClick={() => onOpen(url)}
            className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-colors"
            title={`Open ${config.name}`}
          >
            <ExternalLink className="h-4 w-4" />
          </button>
        </div>

        {stats.loading ? (
          <div className="flex h-20 items-center justify-center">
            <Loader2 className="h-5 w-5 animate-spin text-cyan-400" />
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {config.stats.map((s: any) => (
              <div key={s.key} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 text-center">
                <div className="font-mono text-base font-bold text-white">
                  {stats.data?.[s.key] ?? '—'}
                </div>
                <div className="font-mono text-[10px] uppercase text-white/50">{s.label}</div>
              </div>
            ))}
          </div>
        )}
      </GlowCard>
    </motion.div>
  );
}
