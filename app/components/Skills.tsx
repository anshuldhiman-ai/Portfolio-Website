'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BrainCircuit, Code2, GraduationCap, Languages, Server, Wrench, Sparkles, Terminal } from 'lucide-react';
import GlowCard from './GlowCard';
import BrandLogo from './BrandLogos';
import { usedInProjects, currentlyLearning } from '../data/skills';

const groupStyles: Record<string, { icon: typeof Code2; glow: string }> = {
  'Languages': { icon: Languages, glow: '#7c83e0' },
  'AI & Vision': { icon: BrainCircuit, glow: '#38bdf8' },
  'Backend & APIs': { icon: Server, glow: '#34d399' },
  'Tools & Hardware': { icon: Wrench, glow: '#f59e0b' },
};

export default function Skills() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="px-6 py-32 scroll-mt-20">
      <div className="mx-auto max-w-6xl" ref={sectionRef}>
        {/* MoncyDev / Editorial Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-4 text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            03 / HOW I BUILD &amp; ENGINEER
          </span>
        </motion.div>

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
            Engineering stack.{' '}
            <span className="font-display italic text-cyan-400">Production verified.</span>
          </h2>
          <p
            className="text-base sm:text-lg leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            Every runtime, library, and hardware acceleration layer below is actively deployed across my production repositories.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2">
          {usedInProjects.map((group, idx) => {
            const style = groupStyles[group.title] ?? { icon: Code2, glow: '#38bdf8' };
            const Icon = style.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 28 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.08 * idx }}
                whileHover={{ y: -6 }}
              >
                <GlowCard
                  glow={style.glow}
                  className="h-full p-7 transition-all duration-300 hover:border-white/[0.22] hover:shadow-2xl hover:shadow-black/40"
                >
                  <div className="relative z-10">
                    <div className="mb-5 flex items-start gap-4">
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
                        style={{
                          borderColor: `${style.glow}40`,
                          backgroundColor: `${style.glow}15`,
                          color: style.glow,
                        }}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-white">
                          {group.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-white/60">
                          {group.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2.5 pt-2">
                      {group.skills.map((skill, skillIdx) => (
                        <motion.div
                          key={skill}
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ duration: 0.3, delay: 0.08 * idx + skillIdx * 0.04 }}
                          whileHover={{ scale: 1.06, backgroundColor: `${style.glow}20` }}
                          className="flex items-center gap-2 rounded-xl border border-white/[0.09] bg-white/[0.03] px-3.5 py-2 text-sm text-white/85 backdrop-blur-xl transition-all cursor-default"
                        >
                          <BrandLogo id={skill} size={16} />
                          <span className="font-medium">{skill}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            );
          })}

          {/* Currently Studying (MoncyDev inspiration) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.08 * usedInProjects.length }}
            whileHover={{ y: -6 }}
            className="md:col-span-2"
          >
            <GlowCard
              glow="#a78bfa"
              className="h-full p-7 transition-all duration-300 hover:border-white/[0.22] hover:shadow-2xl hover:shadow-black/40"
            >
              <div className="relative z-10">
                <div className="mb-5 flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-500/10 text-purple-300">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-white">
                      Research &amp; Advanced Exploration
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">
                      Ongoing systems engineering, distributed training, and algorithmic benchmarking.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  {currentlyLearning.map((skill, skillIdx) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.1 + skillIdx * 0.05 }}
                      whileHover={{ scale: 1.04, backgroundColor: 'rgba(167, 139, 250, 0.22)' }}
                      className="flex items-center gap-2.5 rounded-xl border border-purple-400/20 bg-purple-500/[0.05] px-4 py-2 text-sm text-purple-200/90 backdrop-blur-xl transition-all cursor-default"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                      <span>{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </GlowCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
