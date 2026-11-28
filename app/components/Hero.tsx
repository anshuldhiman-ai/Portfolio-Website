'use client';

import { useEffect, useState, useRef, MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Mail, Sparkles, Terminal as TerminalIcon, Cpu, Activity, ShieldCheck } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [coreTilt, setCoreTilt] = useState({ x: 0, y: 0 });
  const [activeTelemetry, setActiveTelemetry] = useState(0);
  const coreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setActiveTelemetry((prev) => (prev + 1) % 3);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!coreRef.current || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = coreRef.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setCoreTilt({
      x: (-y / (rect.height / 2)) * 12,
      y: (x / (rect.width / 2)) * 12,
    });
  };

  const handleMouseLeave = () => {
    setCoreTilt({ x: 0, y: 0 });
  };

  const telemetryStats = [
    { label: 'CV Inference', value: '45+ FPS (ONNX)' },
    { label: 'Detection Accuracy', value: '98.4% mAP@0.5' },
    { label: 'RAG Pipeline', value: 'Dense + BGE Rerank' },
  ];

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-28">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:100px_100px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.14),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(34,211,238,0.12),transparent_50%),radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.08),transparent_50%)]" />

        {/* Animated ambient orbs */}
        <motion.div
          animate={{ scale: [1, 1.25, 1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 h-[420px] w-[420px] rounded-full bg-purple-500/15 blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1.2, 0.95, 1.2], opacity: [0.2, 0.38, 0.2] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-1/4 right-1/4 h-[450px] w-[450px] rounded-full bg-cyan-500/15 blur-3xl pointer-events-none"
        />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        {/* LEFT SIDE: TEXT CONTENT & ACTIONS */}
        <div className="z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mb-6 flex flex-wrap gap-3 items-center"
          >
            <span className="font-tech inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-purple-200 backdrop-blur-md shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              AI / ML Engineering Student
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Open for Summer 2026 Internships
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mb-5 text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
          >
            Hey, I'm{' '}
            <span className="block bg-gradient-to-r from-purple-300 via-cyan-200 to-emerald-200 bg-clip-text text-transparent">
              Anshul Dhiman
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="mb-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl"
          >
            2nd-year B.Tech CSE (AI & ML) student at LPU. Architecting hardware-accelerated computer vision models, evaluated multi-agent RAG pipelines, and local-first AI software.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.32 }}
            className="mb-10 space-y-3 text-sm text-white/70 sm:text-base"
          >
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#67e8f9]" />
              <span className="text-white/85">Real-time Vision (YOLOv8, OpenCV, ONNX Runtime) & Vector Search</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-300 shadow-[0_0_8px_#c084fc]" />
              <span>Target Role: Machine Learning Engineer & Systems Developer</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={mounted ? { opacity: 1 } : {}}
            transition={{ duration: 0.45, delay: 0.42 }}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <MagneticButton>
              <motion.button
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="rounded-full bg-gradient-to-r from-white via-white/95 to-white/90 px-7 py-3 text-sm font-semibold text-black hover:shadow-xl hover:shadow-white/20 focus-visible:ring-2 focus-visible:ring-white/30 transition-all"
              >
                Explore Projects
              </motion.button>
            </MagneticButton>
            <MagneticButton>
              <motion.a
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.96 }}
                href="/Anshul_Dhiman_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3 text-sm font-medium text-white/80 hover:border-white/30 hover:bg-white/[0.08] hover:text-white backdrop-blur-xl focus-visible:ring-2 focus-visible:ring-white/20 transition-all"
              >
                <Download className="h-4 w-4" />
                Resume (PDF)
              </motion.a>
            </MagneticButton>
            <div className="flex items-center gap-2">
              {[
                { icon: Github, href: 'https://github.com/anshuldhiman-ai', label: 'GitHub' },
                { icon: Linkedin, href: 'https://linkedin.com/in/anshul-dhiman-ai', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:anshul.dhiman.ml@gmail.com', label: 'Email' },
              ].map((link) => (
                <motion.a
                  key={link.label}
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  href={link.href}
                  target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 hover:border-white/25 hover:bg-white/[0.08] hover:text-white backdrop-blur-xl focus-visible:ring-2 focus-visible:ring-white/20 transition-all"
                  aria-label={link.label}
                  title={link.label}
                >
                  <link.icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* RIGHT SIDE: INTERACTIVE 3D GYROSCOPIC AI HUD CORE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={mounted ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.35 }}
          className="flex justify-center lg:justify-end"
        >
          <div
            ref={coreRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative group cursor-crosshair select-none"
            style={{ perspective: '1200px' }}
          >
            {/* Ambient Reactive Glow Halo */}
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.55, 0.85, 0.55],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -inset-6 rounded-full bg-gradient-to-r from-purple-500/40 via-cyan-400/40 to-emerald-400/40 blur-3xl transition-all duration-500 group-hover:blur-4xl group-hover:opacity-95"
            />

            {/* 3D Tilted Cyber Core Frame */}
            <div
              className="relative flex h-72 w-72 flex-col items-center justify-center overflow-hidden rounded-full border-2 border-white/20 bg-gradient-to-b from-[#151522] via-[#0d0d16] to-[#08080c] shadow-[0_24px_80px_-20px_rgba(0,0,0,0.95)] backdrop-blur-2xl transition-transform duration-200 ease-out sm:h-80 sm:w-80 md:h-[340px] md:w-[340px]"
              style={{
                transform: `rotateX(${coreTilt.x}deg) rotateY(${coreTilt.y}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Outer Dashed Orbit Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-3 rounded-full border border-dashed border-cyan-400/30 pointer-events-none"
              />

              {/* Inner Counter-Rotating Dotted Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-8 rounded-full border border-dotted border-purple-400/25 pointer-events-none"
              />

              {/* Coordinate Grid Texture */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:28px_28px] opacity-40 pointer-events-none" />

              {/* Radar Sweep Accent */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,transparent_310deg,rgba(34,211,238,0.12)_360deg)] pointer-events-none"
              />

              {/* Center Holographic Core Content */}
              <div
                className="relative z-10 flex flex-col items-center justify-center text-center p-6"
                style={{ transform: 'translateZ(35px)' }}
              >
                <div className="relative mb-2">
                  <span className="font-tech text-6xl sm:text-7xl font-extrabold tracking-widest bg-gradient-to-r from-purple-300 via-cyan-200 to-emerald-200 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(34,211,238,0.4)]">
                    AD
                  </span>
                </div>
                <div className="font-tech text-xs uppercase tracking-[0.3em] text-white/90 font-medium">
                  Anshul Dhiman
                </div>
                <div className="mt-1 font-mono text-[11px] tracking-widest uppercase text-cyan-300/85 font-semibold">
                  AI / ML Systems
                </div>

                {/* Dynamic Telemetry Chip inside Core */}
                <motion.div
                  key={activeTelemetry}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="mt-4 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/60 px-3 py-1 font-mono text-[10px] text-white/75 backdrop-blur-md"
                >
                  <Activity className="h-3 w-3 text-emerald-400 animate-pulse" />
                  <span>{telemetryStats[activeTelemetry].value}</span>
                </motion.div>
              </div>

              {/* Hover dynamic specular highlight */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.08] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>

            {/* Top Status Pill: Vision & RAG */}
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-3 left-2 flex items-center gap-2 rounded-full border border-cyan-400/30 bg-black/85 px-4 py-1.5 text-[11px] font-medium text-cyan-300 backdrop-blur-md shadow-xl"
            >
              <Cpu className="h-3.5 w-3.5 text-cyan-300" />
              <span>YOLOv8 + RAG Engine</span>
            </motion.div>

            {/* Bottom Status Pill: ML Engineer Goal */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-2 right-2 flex items-center gap-2 rounded-full border border-emerald-400/30 bg-black/90 px-4 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur-md shadow-2xl"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>Verified Pipelines</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : {}}
        transition={{ delay: 0.9 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-tech text-[11px] uppercase tracking-widest text-white/40">Scroll to explore</span>
          <ArrowDown className="h-4 w-4 text-white/35" />
        </motion.div>
      </motion.div>
    </section>
  );
}
