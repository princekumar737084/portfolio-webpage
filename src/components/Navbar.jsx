import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import ThemeToggle from './ui/ThemeToggle';

export default function Navbar({ isDark, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2.5 border-b backdrop-blur-xl' : 'py-4 bg-transparent'
      }`}
      style={{
        background: scrolled ? 'var(--bg-nav)' : 'transparent',
        borderColor: scrolled ? 'var(--border-subtle)' : 'transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center border font-display font-bold text-sm transition-transform group-hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, rgba(6,182,212,0.18), rgba(37,99,235,0.22))',
              borderColor: 'var(--border-accent)',
              color: 'var(--accent-cyan)',
            }}
          >
            {PERSONAL_INFO.initials}
          </div>
          <div className="leading-none">
            <div className="font-display font-bold text-sm sm:text-[15px]" style={{ color: 'var(--text-primary)' }}>
              {PERSONAL_INFO.name}
            </div>
            <div className="font-mono text-[10px] tracking-wider uppercase mt-0.5" style={{ color: 'var(--accent-cyan)' }}>
              Automation Eng.
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 rounded-2xl p-1 border" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="relative px-3.5 py-1.5 rounded-xl text-[13px] font-medium transition-colors"
                style={{
                  color: isActive ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-xl -z-10 border"
                    style={{
                      background: 'var(--accent-cyan-soft)',
                      borderColor: 'var(--border-accent)',
                    }}
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          <a
            href={PERSONAL_INFO.cvFile}
            download={PERSONAL_INFO.cvDownloadName}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white transition-all hover:opacity-95 hover:scale-[1.02] shadow-md"
            style={{
              background: 'linear-gradient(120deg, #0891b2 0%, #2563eb 100%)',
            }}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border cursor-pointer"
            style={{
              background: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-b backdrop-blur-xl"
            style={{
              background: 'var(--bg-surface-strong)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
                    style={{
                      color: isActive ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                      background: isActive ? 'var(--accent-cyan-soft)' : 'transparent',
                    }}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href={PERSONAL_INFO.cvFile}
                download={PERSONAL_INFO.cvDownloadName}
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white"
                style={{
                  background: 'linear-gradient(120deg, #0891b2 0%, #2563eb 100%)',
                }}
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
