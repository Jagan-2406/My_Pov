import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Footer() {
  const { profile } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-v2 py-12 border-t border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center sm:items-start gap-1">
          <span className="font-mono text-xs text-[var(--text)] font-semibold tracking-wider">
            {profile.name} — PORTFOLIO
          </span>
          <span className="font-mono text-[11px] text-[var(--text-secondary)]">
            DESIGNED & ENGINEERED WITH PRECISION • 2026
          </span>
        </div>

        <div className="flex items-center gap-6">
          <span className="font-mono text-[11px] text-[var(--accent)] tracking-wider">
            SYSTEM STATUS: OPERATIONAL
          </span>

          <button
            onClick={scrollToTop}
            className="p-2 rounded-md border border-[var(--border)] hover:border-[var(--text)] hover:text-[var(--text)] transition-colors flex items-center gap-1 font-mono text-[11px]"
            aria-label="Back to top"
          >
            <span>TOP</span>
            <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
