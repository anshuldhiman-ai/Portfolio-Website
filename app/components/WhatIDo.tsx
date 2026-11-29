'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import BrandLogo from './BrandLogos';
import { Brain, Cpu, Database, Eye, GitBranch, Layers, Sparkles, Terminal } from 'lucide-react';

interface Domain {
  number: string;
  title: string;
  category: string;
  description: string;
  metrics: string;
  tags: string[];
  icon: typeof Eye;
  color: string;
}

const domains: Domain[] = [
  {
    number: '01',
    title: 'Computer Vision & Real-Time Edge AI',
    category: 'DEEP LEARNING · PERCEPTION',
    description:
      'Architecting hardware-accelerated computer vision pipelines for real-time inference. Specialized in YOLOv8 custom architecture training, ONNX Runtime GPU/CPU execution providers, and temporal IoU tracking that eliminates frame flicker on edge devices.',
    metrics: '45+ FPS · 98.4% mAP@0.5 · 1.45K Annotated Dataset',
    tags: ['YOLOv8', 'OpenCV', 'PyTorch', 'ONNX Runtime', 'CUDA', 'Python'],
    icon: Eye,
    color: '#38bdf8',
  },
  {
    number: '02',
    title: 'Evaluated RAG & Agent Architectures',
    category: 'LLM SYSTEMS · INFORMATION RETRIEVAL',
    description:
      'Engineering high-precision Retrieval-Augmented Generation systems. Utilizing two-stage retrieval with dense vector indexing in Qdrant, cross-encoder neural rerankers (BGE), and automated mathematical evaluation using Ragas to measure factual faithfulness.',
    metrics: '91.5% Faithfulness · 93.2% Context Recall · <320ms Latency',
    tags: ['Qdrant', 'Llama 3.2', 'Ollama', 'Ragas', 'Claude Code', 'FastAPI'],
    icon: Brain,
    color: '#a78bfa',
  },
  {
    number: '03',
    title: 'Distributed Backends & Resilient Systems',
    category: 'SYSTEM DESIGN · LOCAL-FIRST',
    description:
      'Building fault-tolerant, high-concurrency microservices and local-first software. Implementing dual-database failover engines (MongoDB to SQLite in <15ms), async worker pools, and hardware-conscious containerized infrastructure.',
    metrics: '<85ms Response · Dual DB Failover · 0 Cloud Dependency',
    tags: ['FastAPI', 'Docker', 'SQLite', 'MongoDB', 'C++', 'Git'],
    icon: Database,
    color: '#34d399',
  },
];

export default function WhatIDo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="what-i-do" className="px-6 py-32 scroll-mt-20">
      <div className="mx-auto max-w-6xl" ref={sectionRef}>
        {/* MoncyDev / Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="mb-4 text-center sm:text-left"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            01.5 / CORE DISCIPLINES &amp; SPECIALIZATION
          </span>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] items-start mb-16">
          {/* Big Editorial Title (Moncy Style) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="text-5xl sm:text-7xl font-normal leading-none tracking-tight text-white mb-6">
              W<span className="font-display italic text-cyan-400">HAT</span>
              <br />
              I<span className="font-display italic text-purple-400"> DO.</span>
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-white/65 max-w-sm">
              Translating advanced machine learning theory into benchmarked, production-ready systems that run deterministically in real-world environments.
            </p>
          </motion.div>

          {/* Interactive Discipline Cards with MoncyDev Dashed Borders & Corner Ticks */}
          <div className="space-y-6">
            {domains.map((domain, idx) => {
              const Icon = domain.icon;
              return (
                <motion.div
                  key={domain.number}
                  initial={{ opacity: 0, y: 25 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.15 + idx * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.10] bg-white/[0.02] p-7 sm:p-8 backdrop-blur-xl transition-all duration-300 hover:border-white/[0.25] hover:bg-white/[0.04] shadow-xl"
                >
                  {/* Dashed SVG Border Overlay (Moncy signature aesthetic) */}
                  <div className="pointer-events-none absolute inset-0">
                    <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
                      <line
                        x1="0"
                        y1="0"
                        x2="100%"
                        y2="0"
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="1.5"
                        strokeDasharray="6 6"
                      />
                      <line
                        x1="0"
                        y1="100%"
                        x2="100%"
                        y2="100%"
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="1.5"
                        strokeDasharray="6 6"
                      />
                    </svg>
                  </div>

                  {/* Corner Accent Box */}
                  <div
                    className="absolute top-0 right-0 h-8 w-8 border-t-2 border-r-2 opacity-50 transition-opacity group-hover:opacity-100"
                    style={{ borderColor: domain.color }}
                  />

                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-2xl font-bold" style={{ color: domain.color }}>
                          {domain.number}
                        </span>
                        <div>
                          <h3 className="font-display text-2xl font-semibold text-white group-hover:text-cyan-300 transition-colors">
                            {domain.title}
                          </h3>
                          <div className="font-mono text-[11px] tracking-wider text-white/40">
                            {domain.category}
                          </div>
                        </div>
                      </div>

                      <div
                        className="rounded-full border px-3 py-1 font-mono text-xs font-semibold"
                        style={{
                          borderColor: `${domain.color}40`,
                          backgroundColor: `${domain.color}10`,
                          color: domain.color,
                        }}
                      >
                        {domain.metrics}
                      </div>
                    </div>

                    <p className="text-sm sm:text-base leading-relaxed text-white/70 mb-6">
                      {domain.description}
                    </p>

                    {/* Skillset & Tools with Real Logos */}
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-white/45 mb-2.5">
                        Verified Technologies
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {domain.tags.map((tag) => (
                          <div
                            key={tag}
                            className="flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs text-white/80 backdrop-blur-md"
                          >
                            <BrandLogo id={tag} size={14} />
                            <span>{tag}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
