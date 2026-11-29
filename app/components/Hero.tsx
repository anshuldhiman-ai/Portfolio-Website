'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Mail, ArrowUpRight, Sparkles, Terminal as TerminalIcon, Cpu, ShieldCheck } from 'lucide-react';
import MagneticButton from './MagneticButton';

const MoncyCharacter3D = dynamic(() => import('./three/MoncyCharacter3D'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[420px] w-full items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-cyan-400/30 border-t-cyan-400" />
    </div>
  ),
});

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const metrics = [
    { value: '45+ FPS', label: 'Real-Time Vision Throughput', sub: 'ONNX Runtime + DirectML/CUDA' },
    { value: '98.4%', label: 'YOLOv8 Detection Accuracy', sub: 'mAP@0.5 on 7 Indian Denominations' },
    { value: '91.5%', label: 'RAG Faithfulness Score', sub: 'Automated Ragas Evaluation Suite' },
    { value: '54', label: 'LeetCode Submissions', sub: '17 Active Days · Streak 2' },
  ];

  const tickerKeywords = [
    'COMPUTER VISION (YOLOV8, ONNX RUNTIME)',
    'EVALUATED RAG (QDRANT, RAGAS)',
    'LOCAL-FIRST AI (LLAMA 3.2, OLLAMA)',
    'EDGE AI & TEMPORAL IOU TRACKING',
    'HIGH-CONCURRENCY FASTAPI & DOCKER',
    'LOVELY PROFESSIONAL UNIVERSITY',
    'MACHINE LEARNING & SYSTEMS ARCHITECTURE',
  ];

  return (
    <section id="home" className="relative flex flex-col justify-between overflow-hidden px-6 pt-28 pb-12 sm:pt-36 sm:pb-16 min-h-[92vh]">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,rgba(34,211,238,0.08),transparent_50%),radial-gradient(circle_at_70%_75%,rgba(139,92,246,0.07),transparent_50%)]" />
      </div>

      <div className="mx-auto w-full max-w-6xl">
        {/* TOP STATUS LINE */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b pb-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--text-secondary)' }}>
              ENGINEER · RESEARCHER · SYSTEMS BUILDER
            </span>
          </div>
          <div className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            BASED IN INDIA · B.TECH CSE (AI &amp; ML) @ LPU
          </div>
        </motion.div>

        {/* HERO MAIN GRID: MONCYDEV 3D LANDING */}
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* LEFT: MONCYDEV EDITORIAL TYPOGRAPHY */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-cyan-400"
            >
              HELLO! I&apos;M
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-4 text-5xl sm:text-7xl md:text-8xl font-black leading-[0.92] tracking-tight uppercase"
              style={{ color: 'var(--text-main)' }}
            >
              ANSHUL
              <br />
              <span className="font-display italic text-cyan-400 font-normal lowercase tracking-normal">dhiman.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mb-6 flex flex-col gap-1 border-l-2 border-cyan-400/40 pl-4"
            >
              <div className="font-mono text-sm sm:text-base font-semibold text-white">
                AI &amp; Machine Learning Engineer
              </div>
              <div className="font-mono text-xs sm:text-sm text-cyan-300/80">
                Computer Vision &amp; Resilient Systems Developer
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-8 max-w-xl text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Undergraduate at Lovely Professional University specializing in AI &amp; ML. I architect hardware-accelerated computer vision models, evaluated multi-agent RAG pipelines, and local-first software.
            </motion.p>

            {/* ACTION CTAs (MAGNETIC BUTTONS) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-3.5 mb-8"
            >
              <MagneticButton>
                <button
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all hover:scale-[1.02] active:scale-95 shadow-md"
                  style={{
                    backgroundColor: 'var(--text-main)',
                    color: 'var(--bg-main)',
                  }}
                >
                  <span>Explore the work</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </MagneticButton>

              <MagneticButton>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center gap-2 rounded-full border px-7 py-3.5 text-sm font-medium backdrop-blur-xl transition-all"
                  style={{
                    borderColor: 'var(--btn-border)',
                    backgroundColor: 'var(--btn-bg)',
                    color: 'var(--btn-text)',
                  }}
                >
                  <span>Start a conversation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </MagneticButton>

              {/* Social icons */}
              <div className="flex items-center gap-2 pl-2">
                {[
                  { icon: Github, href: 'https://github.com/anshuldhiman-ai', label: 'GitHub' },
                  { icon: Linkedin, href: 'https://linkedin.com/in/anshul-dhiman-ai', label: 'LinkedIn' },
                  { icon: Mail, href: 'mailto:anshul.dhiman.ml@gmail.com', label: 'Email' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={s.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="flex h-10 w-10 items-center justify-center rounded-full border hover:border-cyan-400/40 hover:text-cyan-400 transition-all"
                    style={{
                      borderColor: 'var(--btn-border)',
                      backgroundColor: 'var(--btn-bg)',
                      color: 'var(--btn-text)',
                    }}
                    aria-label={s.label}
                  >
                    <s.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT: MONCYDEV 3D CHARACTER MODEL (INTERACTIVE R3F) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={mounted ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-[380px] sm:h-[450px] w-full"
          >
            <MoncyCharacter3D />
          </motion.div>
        </div>

        {/* PROOF STRIP (IMPACT METRICS BAR) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-12 rounded-2xl border p-5 sm:p-6 backdrop-blur-xl"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-card)',
          }}
        >
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
            {metrics.map((m, idx) => (
              <div key={m.label} className={idx > 0 ? 'pt-4 sm:pt-0 sm:pl-6' : ''}>
                <div className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-cyan-400">
                  {m.value}
                </div>
                <div className="mt-1 font-sans text-xs font-semibold text-white/90">
                  {m.label}
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-white/45">
                  {m.sub}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* MONCY / SHERYIANS RUNNING MARQUEE TICKER */}
        <div className="mt-8 overflow-hidden rounded-full border border-white/[0.06] bg-black/40 py-2.5 backdrop-blur-md">
          <div className="flex animate-marquee whitespace-nowrap font-mono text-xs uppercase tracking-[0.25em] text-white/60">
            {tickerKeywords.concat(tickerKeywords).map((keyword, i) => (
              <span key={i} className="mx-6 flex items-center gap-4">
                <span>{keyword}</span>
                <span className="text-cyan-400">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
