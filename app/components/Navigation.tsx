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

      if (isNavigatingRef.current) return;

      if (window.scrollY < 140) {
        setActiveSection('home');
        return;
      }

      const sections = ['contact', 'coding-stats', 'certificates', 'blog', 'tools', 'skills', 'projects', 'about'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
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
      <div className="h-[2px]" style={{ backgroundColor: 'var(--progress-track)' }}>
        <div
          className="h-full bg-gradient-to-r from-purple-400 via-cyan-300 to-emerald-300 shadow-lg shadow-purple-500/30"
          style={{ width: `${progress}%`, transition: 'width 150ms ease-out' }}
        />
      </div>

      <nav
        className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border backdrop-blur-3xl"
        style={{
          marginTop: compact ? '10px' : '16px',
          width: 'calc(100% - 24px)',
          maxWidth: '72rem',
          padding: '8px 14px',
          backgroundColor: compact ? 'var(--bg-nav-compact)' : 'var(--bg-nav)',
          borderColor: compact ? 'var(--border-nav-compact)' : 'var(--border-nav)',
          boxShadow: 'var(--shadow-nav)',
          transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        {/* Brand Monogram Button */}
        <button
          onClick={() => scrollTo('home')}
          className="group relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-purple-400/40 bg-gradient-to-br from-purple-600/30 via-cyan-500/20 to-emerald-500/30 text-sm font-semibold shadow-md hover:scale-105 hover:border-cyan-300 focus-visible:ring-2 focus-visible:ring-purple-300"
          style={{ color: 'var(--text-main)' }}
          aria-label="Scroll to top"
        >
          <span className="font-tech text-xs font-bold tracking-wider text-purple-200 group-hover:text-cyan-200">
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
                className="relative px-3.5 py-1.5 text-xs uppercase tracking-wider font-medium"
                style={{
                  color: isActive ? 'var(--nav-text-active)' : 'var(--nav-text)',
                  transition: 'color 200ms ease',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.color = 'var(--nav-text-hover)';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.color = 'var(--nav-text)';
                }}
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
              className="flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium backdrop-blur-xl"
              style={{
                borderColor: 'var(--btn-border)',
                backgroundColor: 'var(--btn-bg)',
                color: 'var(--btn-text)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--btn-border-hover)';
                e.currentTarget.style.backgroundColor = 'var(--btn-bg-hover)';
                e.currentTarget.style.color = 'var(--btn-text-hover)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--btn-border)';
                e.currentTarget.style.backgroundColor = 'var(--btn-bg)';
                e.currentTarget.style.color = 'var(--btn-text)';
              }}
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
            className="flex h-8 w-8 items-center justify-center rounded-full border hover:border-cyan-400/40 active:scale-90"
            style={{
              borderColor: 'var(--btn-border)',
              backgroundColor: 'var(--btn-bg)',
              color: 'var(--btn-text)',
            }}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-300 hover:rotate-45" />
            ) : (
              <Moon className="h-4 w-4 text-indigo-500 -rotate-12" />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
