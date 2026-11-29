'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Briefcase, Calendar, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import GlowCard from './GlowCard';

interface CareerItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  badge: string;
  badgeColor: string;
  description: string;
  highlights: string[];
}

const careerItems: CareerItem[] = [
  {
    period: '2025 – PRESENT',
    role: 'B.Tech in Computer Science & Engineering (AI & ML)',
    organization: 'Lovely Professional University',
    location: 'Phagwara, Punjab',
    badge: 'Undergraduate Degree',
    badgeColor: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
    description:
      'Pursuing specialized coursework in Machine Learning, Deep Learning, Data Structures & Algorithms, Computer Networks, and Operating Systems. Actively designing hardware-aware computer vision and multi-agent RAG pipelines.',
    highlights: [
      '2nd Year Student (3rd Semester) specializing in Artificial Intelligence',
      'Architecting local-first, privacy-conscious machine intelligence models',
      'Maintaining active daily competitive programming on LeetCode & HackerRank',
    ],
  },
  {
    period: '2025',
    role: 'State-Level AI Hackathon Winner',
    organization: 'State Innovation & Technology Council',
    location: 'Punjab, India',
    badge: '1st Place Award',
    badgeColor: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    description:
      'Won 1st place in a competitive state-wide AI hackathon. Developed an innovative local-first intelligent application with sub-second offline inference, evaluated against speed, fault tolerance, and practical utility.',
    highlights: [
      'Spearheaded end-to-end model pipeline and FastAPI backend services',
      'Engineered offline-resilient architecture with zero recurring cloud expenses',
      'Recognized by panel of technical judges for architecture and real-world viability',
    ],
  },
  {
    period: '2024 – 2026',
    role: 'Production Open Source & Systems Architect',
    organization: 'Independent Engineering & Research',
    location: 'Self-Directed',
    badge: 'Open Source',
    badgeColor: 'border-purple-400/30 bg-purple-400/10 text-purple-300',
    description:
      'Shipped 4 production-grade systems: Currency Counter (YOLOv8 + ONNX Runtime, 98.4% mAP@0.5), NeuralRAG (two-stage retrieval with automated Ragas benchmarking), Batua (privacy-first financial OS), and FormatFlow (Docker microservice).',
    highlights: [
      'Authored 54+ repositories and verified open-source computer vision pipelines',
      'Benchmarked neural rerankers and measured faithfulness scores rigorously',
      'Built multi-platform integrations across Linux, Docker, and edge runtime devices',
    ],
  },
  {
    period: '2023 – 2025',
    role: 'Senior Secondary Education (Class XII)',
    organization: 'Montessori Cambridge School',
    location: 'Pathankot, Punjab',
    badge: 'Non-Medical (CS)',
    badgeColor: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
    description:
      'Completed secondary education with focused coursework in Physics, Chemistry, Mathematics, and Computer Science. Built foundational programming scripts in C++ and Python.',
    highlights: [
      'Strong foundational focus in computational problem-solving and mathematics',
      'Developed initial algorithmic thinking through object-oriented programming',
    ],
  },
];

export default function Career() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="career" className="px-6 py-32 scroll-mt-20">
      <div className="mx-auto max-w-6xl" ref={sectionRef}>
        {/* MoncyDev / Editorial Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="mb-4 text-center sm:text-left"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            01.8 / CAREER &amp; EXPERIENCE
          </span>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] items-start mb-16">
          {/* Big Editorial Title (Moncy Style) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="text-4xl sm:text-6xl font-normal leading-tight tracking-tight text-white mb-6">
              My career{' '}
              <span className="font-display italic text-cyan-400">&amp;</span>
              <br />
              <span className="font-display italic text-purple-400">experience.</span>
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-white/65 max-w-sm mb-6">
              A continuous path from academic foundations to building benchmarked, production-grade artificial intelligence systems.
            </p>

            <div className="flex flex-col gap-3 font-mono text-xs text-white/50">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Open for Summer 2026 AI / ML Internships</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                <span>Punjab / Remote · Available Worldwide</span>
              </div>
            </div>
          </motion.div>

          {/* Timeline Stream */}
          <div className="relative pl-6 sm:pl-8 border-l border-white/[0.12] space-y-8">
            {careerItems.map((item, idx) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.12 * idx }}
                className="relative group"
              >
                {/* Moncy Glowing Timeline Dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-4 w-4 rounded-full border-2 border-cyan-400 bg-black transition-all group-hover:scale-125 group-hover:bg-cyan-400" />

                <GlowCard
                  glow="#38bdf8"
                  className="p-6 sm:p-7 transition-all duration-300 hover:border-white/[0.22] hover:shadow-2xl"
                >
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <span className="font-mono text-xs font-bold text-cyan-400 tracking-wider">
                        {item.period}
                      </span>
                      <span className={`rounded-full border px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-white group-hover:text-cyan-200 transition-colors">
                      {item.role}
                    </h3>
                    <div className="font-mono text-xs text-white/50 mt-1 mb-4 flex items-center gap-2">
                      <span className="text-white/80 font-medium">{item.organization}</span>
                      <span>·</span>
                      <span>{item.location}</span>
                    </div>

                    <p className="text-sm leading-relaxed text-white/70 mb-4">
                      {item.description}
                    </p>

                    <div className="space-y-1.5 pt-3 border-t border-white/[0.06]">
                      {item.highlights.map((h, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2 text-xs text-white/75">
                          <span className="text-cyan-400 shrink-0 mt-0.5">▹</span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
