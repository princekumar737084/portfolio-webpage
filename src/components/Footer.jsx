import { Linkedin, Mail, Phone } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t py-12"
      style={{
        background: 'var(--bg-elevated)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-8 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center border font-display font-bold text-sm"
                style={{
                  background: 'var(--accent-cyan-soft)',
                  borderColor: 'var(--border-accent)',
                  color: 'var(--accent-cyan)',
                }}
              >
                {PERSONAL_INFO.initials}
              </div>
              <div>
                <div className="font-display font-bold text-base" style={{ color: 'var(--text-primary)' }}>
                  {PERSONAL_INFO.name}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-widest" style={{ color: 'var(--accent-cyan)' }}>
                  {PERSONAL_INFO.headline}
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed max-w-sm" style={{ color: 'var(--text-muted)' }}>
              Industrial Automation Engineer focused on PLC programming, HMI/SCADA engineering, industrial robotics, and production line reliability.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <div className="font-mono text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--accent-cyan)' }}>
              Navigation
            </div>
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="text-sm transition-colors hover:text-cyan-400"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social / Direct */}
          <div className="md:col-span-3">
            <div className="font-mono text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--accent-cyan)' }}>
              Connect
            </div>
            <div className="flex items-center gap-2.5">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email Prince Kumar"
                className="w-10 h-10 rounded-xl border flex items-center justify-center transition-colors hover:border-cyan-400"
                style={{
                  background: 'var(--bg-base)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--accent-cyan)',
                }}
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.phoneHref}
                aria-label="Call Prince Kumar"
                className="w-10 h-10 rounded-xl border flex items-center justify-center transition-colors hover:border-cyan-400"
                style={{
                  background: 'var(--bg-base)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--accent-cyan)',
                }}
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Prince Kumar LinkedIn"
                className="w-10 h-10 rounded-xl border flex items-center justify-center transition-colors hover:border-cyan-400"
                style={{
                  background: 'var(--bg-base)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--accent-cyan)',
                }}
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
          <span>© {year} {PERSONAL_INFO.name}. All rights reserved.</span>
          <span>Industrial Automation · PLC · HMI/SCADA · Robotics</span>
        </div>
      </div>
    </footer>
  );
}
