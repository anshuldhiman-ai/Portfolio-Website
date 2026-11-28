'use client';

import { useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Terminal, Sparkles, Cpu, Layers, ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';
import GlowCard from './GlowCard';
import BrandLogo from './BrandLogos';
import { tools, toolCategories, Tool } from '../data/tools';

// Client-only dynamic import of the 3D WebGL stage
const AITool3DStage = dynamic(() => import('./three/AITool3DStage'), {
  ssr: false,
  loading: () => (
    <div className="relative flex h-full min-h-[300px] w-full items-center justify-center rounded-2xl border border-white/10 bg-black/40">
      <div className="flex flex-col items-center gap-3 font-mono text-xs uppercase tracking-widest text-white/50">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-orange-400/40 border-t-orange-400" />
        <span>Initializing 3D Core...</span>
      </div>
    </div>
  ),
});

export default function Tools() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [selectedCategory, setSelectedCategory] = useState<typeof toolCategories[number]>('All Tools');
  const [activeToolId, setActiveToolId] = useState<string>('claude-code');

  const filteredTools = selectedCategory === 'All Tools'
    ? tools
    : tools.filter((t) => t.category === selectedCategory);

  const activeTool = tools.find((t) => t.id === activeToolId) || tools[0];

  return (
    <section id="tools" className="px-6 py-32 scroll-mt-20">
      <div className="mx-auto max-w-6xl" ref={sectionRef}>
        {/* Editorial Chapter Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="mb-4 text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            03.5 / AI ARSENAL &amp; AUTONOMOUS WORKBENCH
          </span>
        </motion.div>

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <h2
            className="mb-4 text-4xl sm:text-6xl font-normal leading-tight tracking-tight"
            style={{ color: 'var(--text-main)' }}
          >
            Autonomous tooling.{' '}
            <span className="font-display italic text-orange-400">
              Interactive 3D intelligence.
            </span>
          </h2>
          <p
            className="text-base sm:text-lg leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            Moving beyond passive autocompletion to terminal-first agentic loops, autonomous diffs, and local tensor inference.
          </p>
        </motion.div>

        {/* 3D FEATURED SHOWCASE STAGE */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mb-14 overflow-hidden rounded-3xl border border-white/[0.12] bg-gradient-to-b from-white/[0.05] via-black/40 to-black/60 backdrop-blur-2xl shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* 3D WebGL Canvas */}
            <div className="lg:col-span-6 relative h-[380px] sm:h-[430px] w-full flex items-center justify-center p-4">
              <AITool3DStage toolId={activeTool.id} brandColor={activeTool.brandColor} />

              {/* 3D viewport badges */}
              <div className="pointer-events-none absolute top-5 left-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/60 px-3 py-1 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: activeTool.brandColor }} />
                <span className="font-mono text-[11px] uppercase tracking-wider text-white/80">
                  Real 3D Artifact: {activeTool.name}
                </span>
              </div>

              <div className="pointer-events-none absolute bottom-4 right-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                Interactive PBR WebGL Core · 60 FPS
              </div>
            </div>

            {/* Active Tool Detailed Dossier */}
            <div className="lg:col-span-6 p-7 sm:p-9 border-t lg:border-t-0 lg:border-l border-white/[0.08]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2">
                    <BrandLogo id={activeTool.id} size={28} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                      {activeTool.name}
                    </h3>
                    <div className="font-mono text-xs" style={{ color: activeTool.brandColor }}>
                      {activeTool.tagline}
                    </div>
                  </div>
                </div>

                {activeTool.cliCommand && (
                  <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/60 px-3 py-1.5 font-mono text-xs text-white/80">
                    <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                    <span>$ {activeTool.cliCommand}</span>
                  </div>
                )}
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-white/70 mb-6">
                {activeTool.description}
              </p>

              {/* Key Technical Specs */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {activeTool.stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 text-center"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white/40">
                      {s.label}
                    </div>
                    <div className="mt-1 font-mono text-xs sm:text-sm font-semibold text-white">
                      {s.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Verified Capabilities */}
              <div className="space-y-2">
                <div className="font-mono text-[11px] uppercase tracking-wider text-white/50 mb-2">
                  Engineering Capabilities
                </div>
                {activeTool.features.slice(0, 3).map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-white/75">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5 text-emerald-400" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2.5">
          {toolCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 font-mono text-xs transition-all duration-300 ${
                selectedCategory === cat
                  ? 'border border-cyan-400/40 bg-cyan-400/15 text-cyan-300 shadow-lg shadow-cyan-500/10'
                  : 'border border-white/10 bg-white/[0.03] text-white/60 hover:border-white/20 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tool Cards Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool, idx) => {
            const isCurrent = tool.id === activeToolId;
            return (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 22 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.06 * idx }}
                onClick={() => setActiveToolId(tool.id)}
                whileHover={{ y: -6 }}
                className="cursor-pointer"
              >
                <GlowCard
                  glow={tool.brandColor}
                  className={`h-full p-6 transition-all duration-300 ${
                    isCurrent
                      ? 'border-white/30 shadow-2xl'
                      : 'hover:border-white/20'
                  }`}
                >
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div>
                      {/* Card Header with Real SVG Logo */}
                      <div className="mb-4 flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2">
                            <BrandLogo id={tool.id} size={26} />
                          </div>
                          <div>
                            <h4 className="font-display text-xl font-semibold text-white group-hover:text-cyan-300 transition-colors">
                              {tool.name}
                            </h4>
                            <span className="font-mono text-[11px] text-white/45">
                              {tool.badge}
                            </span>
                          </div>
                        </div>

                        <span
                          className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                          style={{
                            borderColor: `${tool.brandColor}50`,
                            backgroundColor: `${tool.brandColor}15`,
                            color: tool.brandColor,
                          }}
                        >
                          {tool.proficiency}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-xs sm:text-sm leading-relaxed text-white/65 mb-5">
                        {tool.description}
                      </p>
                    </div>

                    {/* Card Footer: Command & 3D Inspect Trigger */}
                    <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                      {tool.cliCommand ? (
                        <div className="font-mono text-[11px] text-cyan-300/80">
                          $ {tool.cliCommand}
                        </div>
                      ) : (
                        <div className="font-mono text-[11px] text-white/40">
                          Production Ready
                        </div>
                      )}

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveToolId(tool.id);
                        }}
                        className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md transition-all ${
                          isCurrent
                            ? 'bg-white/20 text-white font-medium'
                            : 'text-white/50 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {isCurrent ? 'Viewing 3D' : 'View in 3D ↗'}
                      </button>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
