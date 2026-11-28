'use client';

import { useEffect, useState, useRef, MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Mail, ArrowUpRight, Sparkles, Terminal as TerminalIcon, Cpu, ShieldCheck } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [coreTilt, setCoreTilt] = useState({ x: 0, y: 0 });
  const coreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!coreRef.current || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = coreRef.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setCoreTilt({
      x: (-y / (rect.height / 2)) * 14,
      y: (x / (rect.width / 2)) * 14,
    });
  };

  const handleMouseLeave = () => {
    setCoreTilt({ x: 0, y: 0 });
  };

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
        {/* TOP STATUS LINE (SHERYIANS EDITORIAL STYLE) */}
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
            BASED IN INDIA · B.TECH CSE (AI & ML) @ LPU
          </div>
        </motion.div>

        {/* HERO MAIN GRID */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* LEFT: EDITORIAL TYPOGRAPHY & CTAs */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6 text-4xl sm:text-6xl md:text-7xl font-normal leading-[1.05] tracking-tight"
              style={{ color: 'var(--text-main)' }}
            >
              Building <span className="font-display italic text-cyan-400">real-time vision</span> & evaluated{' '}
              <span className="font-display italic text-purple-400">machine intelligence</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-8 max-w-xl text-base sm:text-lg leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              I&apos;m <strong>Anshul Dhiman</strong>, a 2nd-year B.Tech CSE (AI &amp; ML) student at Lovely Professional University. I architect hardware-accelerated computer vision models, evaluated multi-agent RAG pipelines, and local-first software.
            </motion.p>

            {/* ACTION CTAs (MAGNETIC BUTTONS) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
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

          {/* RIGHT: INTERACTIVE 3D GYROSCOPIC HUD CORE (60 FPS OPTIMIZED) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={mounted ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex justify-center lg:justify-end"
          >
            <div
              ref={coreRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative select-none"
              style={{ perspective: '1000px' }}
            >
              {/* Outer Glow Halo */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-emerald-500/20 blur-2xl pointer-events-none" />

              {/* 3D Tilted Cyber Disk */}
              <div
                className="relative flex h-72 w-72 sm:h-80 sm:w-80 flex-col items-center justify-center overflow-hidden rounded-full border shadow-2xl backdrop-blur-2xl transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${coreTilt.x}deg) rotateY(${coreTilt.y}deg)`,
                  transformStyle: 'preserve-3d',
                  backgroundColor: 'var(--bg-card-solid)',
                  borderColor: 'var(--border-main)',
                }}
              >
                {/* Rotating Dashed Orbit */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-4 rounded-full border border-dashed border-cyan-400/30 pointer-events-none"
                />

                {/* Rotating Dotted Ring */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-8 rounded-full border border-dotted border-purple-400/30 pointer-events-none"
                />

                {/* Center Content */}
                <div className="relative z-10 flex flex-col items-center text-center p-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-400 mb-2">
                    ANSHUL.AI / 2026
                  </span>
                  <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-2" style={{ color: 'var(--text-main)' }}>
                    Vision Core
                  </div>
                  <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                    YOLOv8 · ONNX · RAG
                  </span>
                  <div className="mt-4 flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Inference Active</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* PROOF STRIP (IMPACT METRICS BAR) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 border-y py-6"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {metrics.map((m) => (
            <div key={m.label} className="flex flex-col">
              <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: 'var(--text-main)' }}>
                {m.value}
              </span>
              <span className="font-sans text-xs sm:text-sm font-semibold mt-1" style={{ color: 'var(--text-secondary)' }}>
                {m.label}
              </span>
              <span className="font-mono text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {m.sub}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* RUNNING TICKER / MARQUEE (SHERYIANS SIGNATURE) */}
      <div className="mt-12 overflow-hidden border-y py-3.5 select-none" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="animate-marquee flex gap-8 whitespace-nowrap">
          {[...tickerKeywords, ...tickerKeywords].map((word, i) => (
            <div key={i} className="flex items-center gap-8 font-mono text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--text-muted)' }}>
              <span>{word}</span>
              <span className="h-1 w-1 rounded-full bg-cyan-400/60" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
