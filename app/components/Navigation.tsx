'use client';

import { useState, useEffect, useRef } from 'react';
import { Download, Github, Linkedin, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { socials } from '../data/socials';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { id: 'home', label: 'Overview' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Expertise' },
  { id: 'coding-stats', label: 'Practice' },
  { id: 'certificates', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export default function Navigation() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [compact, setCompact] = useState(false);
  const isNavigatingRef = useRef(false);
  const navTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setCompact(window.scrollY > 25);

      if (isNavigatingRef.current) return;

      if (window.scrollY < 120) {
        setActiveSection('home');
        return;
      }

      const sections = ['contact', 'coding-stats', 'certificates', 'blog', 'tools', 'skills', 'projects', 'career', 'what-i-do', 'about'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 200 && rect.bottom >= 120) {
          setActiveSection(section === 'tools' ? 'skills' : (section === 'what-i-do' || section === 'career') ? 'about' : section);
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
    setActiveSection(id);
    isNavigatingRef.current = true;

    if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
    navTimeoutRef.current = setTimeout(() => {
      isNavigatingRef.current = false;
    }, 700);

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(id);
    if (!el) return;

    const navHeight = 85;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = el.getBoundingClientRect().top;
    const offsetPosition = Math.max(0, elementRect - bodyRect - navHeight);

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border backdrop-blur-2xl px-5 py-3"
        style={{
          marginTop: compact ? '12px' : '20px',
          width: 'calc(100% - 32px)',
          backgroundColor: compact ? 'var(--bg-nav-compact)' : 'var(--bg-nav)',
          borderColor: compact ? 'var(--border-nav-compact)' : 'var(--border-nav)',
          boxShadow: 'var(--shadow-nav)',
          transition: 'all 280ms cubic-bezier(0.2, 0, 0, 1)',
        }}
      >
        {/* Brand Wordmark (Sheryians / Sarthak Style) */}
        <button
          onClick={() => scrollTo('home')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
          aria-label="Anshul Dhiman - Return to top"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-xs font-bold tracking-wider text-cyan-300">
            AD
          </div>
          <div className="hidden sm:block">
            <span className="block font-sans text-xs font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--text-main)' }}>
              Anshul Dhiman
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              AI / ML Engineer
            </span>
          </div>
        </button>

        {/* Center Nav Links with Rolling Hover Effect */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="rolling-link relative text-xs font-medium uppercase tracking-[0.12em]"
                style={{
                  color: isActive ? 'var(--nav-text-active)' : 'var(--nav-text)',
                }}
              >
                <div className="rolling-text-1 flex items-center gap-1">
                  <span>{item.label}</span>
                  {isActive && <span className="h-1 w-1 rounded-full bg-cyan-400" />}
                </div>
                <div className="rolling-text-2 flex items-center gap-1 text-cyan-400">
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Action CTAs */}
        <div className="flex items-center gap-2">
          {/* Resume Link */}
          <a
            href="/Anshul_Dhiman_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur-xl"
            style={{
              borderColor: 'var(--btn-border)',
              backgroundColor: 'var(--btn-bg)',
              color: 'var(--btn-text)',
            }}
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          {/* Let's Talk CTA */}
          <button
            onClick={() => scrollTo('contact')}
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold shadow-sm transition-all hover:scale-[1.02] active:scale-95"
            style={{
              backgroundColor: 'var(--text-main)',
              color: 'var(--bg-main)',
            }}
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          {/* Dark / Light Toggle */}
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
              <Moon className="h-4 w-4 text-cyan-600 -rotate-12" />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
