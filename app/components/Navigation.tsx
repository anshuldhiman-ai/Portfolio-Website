'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Sun, Moon } from 'lucide-react';
import { socials } from '../data/socials';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'blog', label: 'Notes' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

const profileLinks = [
  { label: 'Resume', href: '/Anshul_Dhiman_Resume.pdf', icon: Download, download: true },
  { label: 'GitHub', href: socials.github, icon: Github },
  { label: 'LinkedIn', href: socials.linkedin, icon: Linkedin },
];

export default function Navigation() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [progress, setProgress] = useState(0);
  const [compact, setCompact] = useState(false);
  const isNavigatingRef = useRef(false);
  const navTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
      setCompact(window.scrollY > 20);

      // If user recently clicked a nav item, don't let in-flight scroll overwrite the active tab
      if (isNavigatingRef.current) return;

      if (window.scrollY < 140) {
        setActiveSection('home');
        return;
      }

      // Check sections from bottom to top
      const sections = ['contact', 'coding-stats', 'certificates', 'blog', 'tools', 'skills', 'projects', 'about'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        // Section is in active reading view
        if (rect.top <= 190 && rect.bottom >= 120) {
          setActiveSection(section === 'tools' ? 'skills' : section);
          return;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
    };
  }, []);

  const scrollTo = (id: string) => {
    // Instant UI feedback for immediate responsiveness
    setActiveSection(id === 'tools' ? 'skills' : id);
    isNavigatingRef.current = true;

    if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
    navTimeoutRef.current = setTimeout(() => {
      isNavigatingRef.current = false;
    }, 800);

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(id);
    if (!el) return;

    const navHeight = 76;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = el.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = Math.max(0, elementPosition - navHeight);

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Scroll progress bar */}
      <div className="h-[2px] bg-white/[0.04]">
        <div
          className="h-full bg-gradient-to-r from-purple-400 via-cyan-300 to-emerald-300 shadow-lg shadow-purple-500/30 transition-all duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border px-3.5 py-2 backdrop-blur-3xl transition-all duration-300 ${
          compact
            ? 'mt-2.5 w-[calc(100%-24px)] border-white/15 bg-[#0e0e14]/90 shadow-2xl shadow-black/40 sm:w-[calc(100%-40px)]'
            : 'mt-4 w-[calc(100%-24px)] border-white/10 bg-[#0e0e14]/60 shadow-lg shadow-black/20 sm:w-[calc(100%-40px)]'
        }`}
      >
        {/* Brand Monogram Button */}
        <button
          onClick={() => scrollTo('home')}
          className="group relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-purple-400/40 bg-gradient-to-br from-purple-600/30 via-cyan-500/20 to-emerald-500/30 text-sm font-semibold text-white shadow-md transition-all hover:scale-105 hover:border-cyan-300 focus-visible:ring-2 focus-visible:ring-purple-300"
          aria-label="Scroll to top"
        >
          <span className="font-tech text-xs font-bold tracking-wider text-purple-200 group-hover:text-cyan-200 transition-colors">
            AD
          </span>
        </button>

        {/* Center Nav Links */}
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative px-3.5 py-1.5 text-xs uppercase tracking-wider font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-white/60 hover:text-white/90'
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full border border-cyan-400/30 bg-cyan-400/10 shadow-[0_0_15px_rgba(34,211,238,0.15)]"
                    transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Profile, Resume & Theme Toggle Links */}
        <div className="flex items-center gap-1 sm:gap-2">
          {profileLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.download ? undefined : '_blank'}
              rel={link.download ? undefined : 'noopener noreferrer'}
              download={link.download}
              className="flex h-8 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 text-xs font-medium text-white/70 hover:border-white/25 hover:bg-white/[0.08] hover:text-white backdrop-blur-xl transition-all"
              aria-label={link.label}
              title={link.label}
            >
              <link.icon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{link.label}</span>
            </a>
          ))}

          {/* Theme Mode Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/75 hover:border-cyan-400/40 hover:text-cyan-300 transition-all active:scale-90"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-300 transition-transform hover:rotate-45" />
            ) : (
              <Moon className="h-4 w-4 text-cyan-400 transition-transform -rotate-12" />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
