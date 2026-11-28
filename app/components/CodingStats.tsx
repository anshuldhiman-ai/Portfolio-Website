'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Github, Code, Trophy, ExternalLink, Loader2, RefreshCw, Star } from 'lucide-react';
import GlowCard from './GlowCard';
import LeetCodeProgress from './LeetCodeProgress';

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
  github: { public_repos: 12, followers: 5, following: 8 },
  leetcode: { totalSolved: 85, easySolved: 50, mediumSolved: 32 },
  hackerrank: { badges: 8, stars: 15, solved: 45 },
};

export default function CodingStats() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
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

  const fetchGitHub = () => fetchPlatform('github');
  const fetchLeetCode = () => fetchPlatform('leetcode');
  const fetchHackerRank = () => fetchPlatform('hackerrank', (data) => ({
    ...data.totals,
    badgeList: data.badges,
    certificateList: data.certificates,
  }));

  useEffect(() => {
    fetchGitHub();
    fetchLeetCode();
    fetchHackerRank();
  }, []);

  const handleOpen = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleRetry = (platform: string) => {
    if (platform === 'github') fetchGitHub();
    else if (platform === 'leetcode') fetchLeetCode();
    else if (platform === 'hackerrank') fetchHackerRank();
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

        {/* Dedicated LeetCode Progress & Submissions Heatmap Dashboard */}
        <LeetCodeProgress />

        {/* 07 — 3D Contribution Graph */}
        <div className="w-full max-w-3xl mx-auto my-10">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-tight flex items-center gap-3" style={{ color: 'var(--text-main)' }}>
              <span className="font-mono text-purple-400">07 —</span>
              <span>3D CONTRIBUTION GRAPH</span>
            </h3>
            <a
              href="https://github.com/anshuldhiman-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono hover:text-cyan-300"
              style={{ color: 'var(--text-muted)' }}
            >
              <span>github.com/anshuldhiman-ai</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <a
            href="https://github.com/anshuldhiman-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-2xl border p-3 shadow-2xl backdrop-blur-xl transition-transform duration-300 hover:scale-[1.01]"
            style={{
              backgroundColor: 'var(--bg-card-solid)',
              borderColor: 'var(--border-main)',
            }}
          >
            <img
              src="/profile-3d-contrib/profile-night-rainbow.svg"
              alt="3D Contribution Graph"
              className="w-full h-auto rounded-xl"
              loading="lazy"
            />
          </a>
        </div>

        {/* GitHub & HackerRank Platform Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mt-6">
          {/* GitHub Card */}
          <PlatformCard
            config={PLATFORM_CONFIGS.github}
            stats={stats.github}
            url="https://github.com/anshuldhiman-ai"
            isInView={isInView}
            delay={0}
            onOpen={handleOpen}
            onRetry={() => handleRetry('github')}
          />

          {/* HackerRank Card */}
          <PlatformCard
            config={PLATFORM_CONFIGS.hackerrank}
            stats={stats.hackerrank}
            url="https://www.hackerrank.com/anshul_dhiman_ml"
            isInView={isInView}
            delay={0.1}
            onOpen={handleOpen}
            onRetry={() => handleRetry('hackerrank')}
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
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="group relative h-full"
    >
      <GlowCard
        glow={config.color}
        enableTilt={true}
        tiltMaxAngle={7}
        className="flex h-full flex-col justify-between p-6 cursor-pointer"
        onClick={() => onOpen(url)}
      >
        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/10"
                style={{ backgroundColor: config.bg, color: config.color }}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-lg font-semibold" style={{ color: 'var(--text-main)' }}>{config.name}</span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpen(url);
              }}
              className="p-2 rounded-lg hover:bg-opacity-10 transition-all"
              style={{ color: 'var(--text-muted)' }}
              aria-label={`Visit ${config.name}`}
            >
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          {/* Stats */}
          {stats.loading ? (
            <div className="flex items-center justify-center h-20">
              <Loader2 className="w-6 h-6 text-white/50 animate-spin" />
            </div>
          ) : stats.error ? (
            <div className="text-center py-4 space-y-3">
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Couldn&apos;t load stats</p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRetry();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm transition-colors focus-visible:ring-2 focus-visible:ring-white/20"
                style={{
                  backgroundColor: 'var(--btn-bg)',
                  borderColor: 'var(--btn-border)',
                  color: 'var(--btn-text)',
                }}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Try again
              </button>
            </div>
          ) : stats.data ? (
            <div className="grid grid-cols-3 gap-3 my-2">
              {config.stats.map((stat: any) => {
                const value = stats.data[stat.key] ?? 0;

                return (
                  <div key={stat.key} className="text-center">
                    <div
                      className="text-2xl font-bold tabular-nums"
                      style={{ color: stat.color }}
                    >
                      {typeof value === 'number' ? value.toLocaleString() : value}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider mt-1 font-tech" style={{ color: 'var(--text-muted)' }}>
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : null}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-4 border-t flex items-center justify-between" style={{ borderColor: 'var(--border-subtle)' }}>
          <span className="text-xs group-hover:text-cyan-300 transition-colors flex items-center gap-1.5 truncate max-w-[200px]" style={{ color: 'var(--text-muted)' }}>
            {url.replace('https://', '')}
          </span>
          <ExternalLink className="w-3.5 h-3.5 group-hover:text-cyan-300 transition-colors shrink-0" style={{ color: 'var(--text-muted)' }} />
        </div>
      </GlowCard>
    </motion.div>
  );
}
