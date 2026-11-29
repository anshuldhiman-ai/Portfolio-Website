'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon } from 'lucide-react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import WhatIDo from './components/WhatIDo';
import Career from './components/Career';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Tools from './components/Tools';
import Blog from './components/Blog';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import CodingStats from './components/CodingStats';
import NeuralBackground from './components/NeuralBackground';
import CustomCursor from './components/CustomCursor';
import GrainOverlay from './components/GrainOverlay';
import { useSmoothScroll } from './hooks/useSmoothScroll';

const Terminal = dynamic(() => import('./components/Terminal'), { ssr: false });
const SceneCanvas = dynamic(() => import('./components/three/SceneCanvas'), { ssr: false });

const BOOT_SEQUENCE_KEY = 'portfolio_visited';

export default function Home() {
  const [showTerminal, setShowTerminal] = useState(false);
  const [isBooting, setIsBooting] = useState(true);
  const [bootText, setBootText] = useState('');
  const [hasVisited, setHasVisited] = useState(false);
  const [terminalOrigin, setTerminalOrigin] = useState({ x: 0, y: 0 });

  // Sync Lenis smooth scrolling with GSAP ScrollTrigger at 60fps
  useSmoothScroll(!isBooting || hasVisited);

  useEffect(() => {
    const visited = localStorage.getItem(BOOT_SEQUENCE_KEY);
    if (!visited) {
      setIsBooting(true);
    } else {
      setIsBooting(false);
      setHasVisited(true);
    }
  }, []);

  useEffect(() => {
    if (!isBooting || hasVisited) return;

    const runBootSequence = async () => {
      const sequence = [
        'mounting portfolio kernel',
        'hydrating project intelligence',
        'calibrating glass interface',
        'ready to explore'
      ];

      let currentText = '';
      for (const line of sequence) {
        currentText += `${line}\n`;
        setBootText(currentText);
        await new Promise(r => setTimeout(r, 260));
      }

      await new Promise(r => setTimeout(r, 400));
      setIsBooting(false);
      localStorage.setItem(BOOT_SEQUENCE_KEY, 'true');
    };

    runBootSequence();
  }, [isBooting, hasVisited]);

  const skipBoot = () => {
    setIsBooting(false);
    localStorage.setItem(BOOT_SEQUENCE_KEY, 'true');
  };

  const handleOpenTerminal = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTerminalOrigin({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    });
    setShowTerminal(true);
  };

  return (
    <div>
      <AnimatePresence>
        {isBooting && !hasVisited && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden p-6"
            style={{ backgroundColor: 'var(--boot-bg)' }}
          >
            <motion.div
              className="absolute left-[12%] top-[18%] h-72 w-72 rounded-full bg-cyan-400/10 blur-[90px]"
              animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.8, 0.45] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute bottom-[12%] right-[15%] h-80 w-80 rounded-full bg-fuchsia-400/10 blur-[100px]"
              animate={{ scale: [1.1, 0.92, 1.1], opacity: [0.6, 0.32, 0.6] }}
              transition={{ duration: 2.9, repeat: Infinity, ease: 'easeInOut' }}
            />
            <button
              onClick={skipBoot}
              className="absolute right-5 top-5 rounded-full border px-4 py-2 font-tech text-xs uppercase tracking-widest backdrop-blur-xl hover:border-opacity-30 focus-visible:ring-2 focus-visible:ring-white/30"
              style={{
                borderColor: 'var(--btn-border)',
                backgroundColor: 'var(--btn-bg)',
                color: 'var(--btn-text)',
              }}
            >
              Skip
            </button>
            <div className="glass-panel relative w-full max-w-3xl overflow-hidden p-7 sm:p-9">
              <div className="relative z-10 mb-7 flex items-center justify-between gap-4">
                <div>
                  <div className="font-tech text-xs uppercase tracking-[0.35em] text-cyan-200/75">Portfolio OS</div>
                  <div className="mt-2 font-display text-3xl sm:text-4xl" style={{ color: 'var(--text-main)' }}>Anshul&apos;s Portfolio</div>
                </div>
                <motion.div
                  className="h-12 w-12 rounded-full border border-cyan-200/30 bg-cyan-200/10"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                />
              </div>
              <div className="relative z-10 mb-5 h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--border-main)' }}>
                <motion.div
                  className="h-full bg-gradient-to-r from-fuchsia-300 via-cyan-200 to-emerald-200"
                  initial={{ width: '12%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.3, ease: 'easeOut' }}
                />
              </div>
              <div className="relative z-10 whitespace-pre-wrap font-mono text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }} aria-live="polite">
                {bootText}
                <span className="cursor-blink ml-1 inline-block h-4 w-2 bg-cyan-200/80 align-middle" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navigation />
      <CustomCursor />
      <GrainOverlay />

      <main
         className={isBooting && !hasVisited ? 'opacity-0' : 'opacity-100'}
         style={{ transition: 'opacity 700ms ease' }}
      >
        <NeuralBackground />
        <SceneCanvas />
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <div className="absolute inset-0" style={{ backgroundColor: 'var(--bg-main)' }} />
          <div className="absolute top-0 left-1/3 h-[520px] w-[520px] rounded-full blur-[130px]" style={{ backgroundColor: 'var(--glow-1)' }} />
          <div className="absolute bottom-1/4 right-1/4 h-[480px] w-[480px] rounded-full blur-[130px]" style={{ backgroundColor: 'var(--glow-2)' }} />
        </div>

        <Hero />

        <div className="section-divider" />
        <About />

        <div className="section-divider" />
        <WhatIDo />

        <div className="section-divider" />
        <Career />

        <div className="section-divider" />
        <Projects />

        <div className="section-divider" />
        <Skills />

        <div className="section-divider" />
        <Tools />

        <div className="section-divider" />
        <Blog />

        <div className="section-divider" />
        <Certificates />

        <div className="section-divider" />
        <CodingStats />

        <div className="section-divider" />
        <Contact />

        <footer className="py-16 px-6 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div>
              <div className="font-display text-3xl sm:text-4xl font-normal tracking-tight" style={{ color: 'var(--text-main)' }}>
                Anshul Dhiman
              </div>
              <p className="font-mono text-xs mt-1 uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                AI / ML Engineer &amp; Systems Developer · LPU Phagwara, Punjab
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="font-mono text-xs flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>IST (UTC +5:30) · Open for Summer 2026 Internships</span>
              </div>

              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="font-mono text-xs uppercase tracking-[0.16em] hover:text-cyan-400 transition-colors"
                style={{ color: 'var(--text-muted)' }}
              >
                Back to top ↑
              </button>
            </div>
          </div>
        </footer>
      </main>

      <AnimatePresence>
        {showTerminal ? (
          <Terminal
             originX={terminalOrigin.x}
             originY={terminalOrigin.y}
             onMinimize={() => setShowTerminal(false)}
          />
        ) : (
          <motion.button
            key="terminal-btn"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={handleOpenTerminal}
            className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border shadow-2xl backdrop-blur-xl"
            style={{
              borderColor: 'var(--btn-border)',
              backgroundColor: 'var(--bg-terminal-btn)',
              color: 'var(--btn-text)',
              boxShadow: 'var(--shadow-terminal)',
            }}
            aria-label="Open interactive terminal"
            title="Open terminal"
          >
            <TerminalIcon className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
