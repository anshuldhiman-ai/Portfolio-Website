'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { projects, Project } from '../data/projects';
import { Github, ExternalLink, X, Cpu, Gauge, Lightbulb, Wrench, ArrowUpRight, Activity, CheckCircle2, UserCheck } from 'lucide-react';
import GlowCard from './GlowCard';
import BrandLogo from './BrandLogos';

const projectColors = [
  { gradient: 'from-violet-400 to-cyan-300', accent: '#a78bfa', glow: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.08)' },
  { gradient: 'from-blue-400 to-emerald-300', accent: '#38bdf8', glow: '#06b6d4', bg: 'rgba(6, 182, 212, 0.08)' },
  { gradient: 'from-emerald-400 to-cyan-300', accent: '#34d399', glow: '#10b981', bg: 'rgba(16, 185, 129, 0.08)' },
  { gradient: 'from-orange-300 to-rose-300', accent: '#fb923c', glow: '#f97316', bg: 'rgba(249, 115, 22, 0.08)' },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<{ project: Project; colorIndex: number } | null>(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="px-6 py-32 scroll-mt-20">
      <div className="mx-auto max-w-6xl" ref={sectionRef}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-4 text-center sm:text-left"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            02 / THE WORK. REAL-WORLD IMPACT.
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <h2 className="mb-4 text-4xl sm:text-6xl font-normal leading-tight tracking-tight" style={{ color: 'var(--text-main)' }}>
              Ideas are a start.{' '}
              <span className="font-display italic text-cyan-400">This is the work.</span>
            </h2>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Production-oriented machine learning, computer vision, and evaluated RAG systems with verified benchmarks, architectural flows, and open source code.
            </p>
          </div>
          <div
            className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs backdrop-blur-xl"
            style={{
              borderColor: 'var(--border-main)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-secondary)',
            }}
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{projects.length} Verified Implementations</span>
          </div>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              colorIndex={index}
              index={index}
              isInView={isInView}
              onClick={() => setSelectedProject({ project, colorIndex: index })}
            />
          ))}
        </div>
      </div>

      {/* Recruiter Deep-Dive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/[0.12] bg-[#121216] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#121216]/95 px-6 py-5 backdrop-blur-md">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full border border-purple-400/30 bg-purple-500/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-purple-200 font-tech">
                      <UserCheck className="h-3 w-3 text-cyan-300" />
                      {selectedProject.project.role}
                    </span>
                    <span className="text-xs text-white/40">• {selectedProject.project.date}</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-white">{selectedProject.project.name}</h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl p-2 text-white/45 hover:bg-white/10 hover:text-white transition-colors"
                  aria-label="Close project details"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-7 p-6 sm:p-8">
                {/* Executive Impact Callout */}
                <div className="rounded-2xl border border-cyan-400/25 bg-cyan-500/[0.04] p-4.5">
                  <div className="font-tech text-xs uppercase tracking-wider text-cyan-300 font-semibold mb-1">
                    Recruiter Summary & Proven Impact
                  </div>
                  <p className="text-sm font-medium leading-relaxed text-white/90">
                    {selectedProject.project.impactSummary}
                  </p>
                </div>

                {/* Architecture Visual */}
                <ProjectArchitecturePreview projectId={selectedProject.project.id} colorIndex={selectedProject.colorIndex} />

                <p className="text-base leading-relaxed text-white/75">{selectedProject.project.description}</p>

                {/* Performance Metrics */}
                <div>
                  <div className="mb-3 font-tech text-xs uppercase tracking-wider text-white/50">Verified Performance Benchmarks</div>
                  <div className="grid gap-3 grid-cols-2 sm:grid-cols-4">
                    {selectedProject.project.metrics.map((m) => (
                      <div key={m.label} className="rounded-2xl border border-white/[0.08] bg-black/40 p-4 text-center">
                        <div
                          className="font-mono text-xl sm:text-2xl font-bold tracking-tight"
                          style={{ color: projectColors[selectedProject.colorIndex % 4].accent }}
                        >
                          {m.value}
                        </div>
                        <div className="mt-1 text-[10px] uppercase tracking-wider text-white/50">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Challenge & Solution Architecture */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4.5">
                    <div className="mb-2 flex items-center gap-2 font-tech text-xs uppercase tracking-widest text-amber-300">
                      <Wrench className="h-4 w-4" />
                      The Engineering Problem
                    </div>
                    <p className="text-sm leading-relaxed text-white/70">{selectedProject.project.challenge}</p>
                  </div>

                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4.5">
                    <div className="mb-2 flex items-center gap-2 font-tech text-xs uppercase tracking-widest text-emerald-300">
                      <Cpu className="h-4 w-4" />
                      Architectural Solution
                    </div>
                    <p className="text-sm leading-relaxed text-white/70">{selectedProject.project.solution}</p>
                  </div>
                </div>

                {/* What I Built & Key Deliverables */}
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
                  <div className="mb-3 flex items-center gap-2 font-tech text-xs uppercase tracking-widest text-cyan-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Key Deliverables & Implementation Highlights
                  </div>
                  <ul className="space-y-2 text-sm text-white/75">
                    {selectedProject.project.proof.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div>
                  <div className="mb-3 font-tech text-[11px] uppercase tracking-wider text-white/50">Technical Stack & Frameworks</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.project.tech.map((t) => (
                      <span key={t} className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-white/75">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Direct Action Links */}
                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  {selectedProject.project.github && (
                    <a
                      href={selectedProject.project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-semibold text-black hover:bg-white/90 transition-all shadow-md"
                    >
                      <Github className="h-4 w-4" />
                      Review Source Code
                    </a>
                  )}
                  {selectedProject.project.demo && (
                    <a
                      href={selectedProject.project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] py-3 text-sm font-medium text-white/85 hover:border-white/30 hover:bg-white/[0.1] hover:text-white transition-all"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo / Model Space
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({
  project,
  colorIndex,
  index,
  isInView,
  onClick,
}: {
  project: Project;
  colorIndex: number;
  index: number;
  isInView: boolean;
  onClick: () => void;
}) {
  const colors = projectColors[colorIndex % 4];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.08 * index }}
      className="h-full"
    >
      <GlowCard
        glow={colors.glow}
        enableTilt={true}
        tiltMaxAngle={6}
        onClick={onClick}
        className="group flex h-full cursor-pointer flex-col justify-between p-6 sm:p-7 border border-white/[0.09] hover:border-white/[0.22] transition-all"
      >
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div>
            {/* Header: Moncy-Style Index, Role & Date */}
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xl font-bold" style={{ color: colors.accent }}>
                  0{index + 1}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/25 bg-purple-500/10 px-3 py-1 font-tech text-[10px] font-semibold uppercase tracking-wider text-purple-200">
                  <UserCheck className="h-3 w-3 text-cyan-300" />
                  {project.role}
                </span>
              </div>
              <span className="font-mono text-xs text-white/45">{project.date}</span>
            </div>

            {/* Title & Subtitle */}
            <h3 className="font-display text-2xl font-semibold text-white group-hover:text-cyan-200 transition-colors">
              {project.name}
            </h3>
            <p className="mt-1 font-mono text-xs text-cyan-300/80">{project.subtitle}</p>

            {/* Recruiter Impact One-Liner */}
            <div className="mt-4 rounded-xl border border-white/[0.08] bg-black/40 p-3.5 backdrop-blur-md">
              <div className="font-tech text-[10px] uppercase tracking-wider text-white/45 mb-1">Impact Highlights</div>
              <p className="text-xs font-medium leading-relaxed text-white/85">{project.impactSummary}</p>
            </div>

            {/* Quantitative Metrics Row */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {project.metrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 text-center">
                  <div className="font-mono text-sm font-bold" style={{ color: colors.accent }}>
                    {m.value}
                  </div>
                  <div className="mt-0.5 truncate text-[10px] uppercase tracking-wider text-white/45">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer: Tech Stack with Real Logos & Actions */}
          <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-white/70"
                >
                  <BrandLogo id={t} size={11} />
                  <span>{t}</span>
                </span>
              ))}
              {project.tech.length > 3 && (
                <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-white/40">
                  +{project.tech.length - 3}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/[0.08] transition-colors"
                  aria-label="GitHub Repository"
                  title="Source Code"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/[0.08] transition-colors"
                  aria-label="Live Demo"
                  title="Live Demo"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              <span className="flex items-center gap-1 font-medium text-xs text-cyan-300 group-hover:translate-x-1 transition-transform">
                Details <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>
      </GlowCard>
    </motion.div>
  );
}

const projectArchitectures: Record<string, string[]> = {
  'currency-counter': ['Webcam Stream', 'OpenCV Preproc', 'YOLOv8 ONNX', 'IoU Temporal Tracker', 'Verified Cash Count'],
  'neural-rag': ['Natural Query', 'Qdrant Dense Vector', 'BGE Neural Reranker', 'Llama 3.2 Synthesis', 'Ragas Benchmark'],
  'batua': ['Natural Input', 'NLP Parser', 'Ollama Local LLM', 'MongoDB Primary', '15ms SQLite Failover'],
  'format-flow': ['Document Stream', 'PyMuPDF Engine', 'FastAPI Microservice', '4-Stage Fallback', 'ZIP Export'],
};

function ProjectArchitecturePreview({ projectId, colorIndex }: { projectId: string; colorIndex: number }) {
  const steps = projectArchitectures[projectId] ?? ['Input', 'Model', 'Pipeline', 'Output'];
  const colors = projectColors[colorIndex % 4];

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-black/50 p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="font-tech text-[10px] uppercase tracking-widest text-white/50">Execution Architecture Flow</span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
          Active Pipeline
        </span>
      </div>
      <div className="flex items-center justify-between gap-1.5 overflow-x-auto py-1">
        {steps.map((step, i) => (
          <div key={step} className="flex flex-1 items-center gap-1.5 min-w-0">
            <div
              className="flex h-12 flex-1 items-center justify-center text-center rounded-xl border bg-black/60 px-2 py-1 font-mono text-[10px] font-medium leading-tight text-white/85 transition-all"
              style={{
                borderColor: i === steps.length - 1 ? `${colors.accent}90` : 'rgba(255,255,255,0.08)',
                boxShadow: i === steps.length - 1 ? `0 0 16px ${colors.accent}25` : undefined,
              }}
            >
              {step}
            </div>
            {i < steps.length - 1 && (
              <div className="h-0.5 w-2 shrink-0 rounded-full" style={{ backgroundColor: `${colors.accent}60` }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
