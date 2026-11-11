import { useState, useEffect } from 'react';
import { MessageSquareCode, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenJade: () => void;
}

export function Navbar({ onOpenJade }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: '01 / WORK', href: '#work' },
    { label: '02 / EXPERIENCE', href: '#experience' },
    { label: '03 / TOOLKIT', href: '#skills' },
    { label: '04 / HONORS', href: '#honors' },
    { label: '05 / ABOUT', href: '#about' },
    { label: '06 / CONTACT', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--bg)]/90 backdrop-blur-md border-b border-[var(--border)] py-3 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        {/* Brand / Title */}
        <a
          href="#"
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] group-hover:scale-125 transition-transform" />
          <div className="flex flex-col">
            <span className="font-mono text-xs tracking-widest text-[var(--text)] font-semibold">
              JAGAN V N
            </span>
            <span className="font-mono text-[10px] text-[var(--text-secondary)] tracking-wider">
              AI & DATA SCIENCE
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors tracking-wider"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Chat with Jade Assistant Button */}
          <button
            onClick={onOpenJade}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-[var(--accent)]/50 bg-[var(--accent)]/10 text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--color-dark-bg)] text-xs font-mono font-medium transition-all"
          >
            <MessageSquareCode size={14} />
            <span className="hidden sm:inline">ASK JADE</span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
            className="lg:hidden p-2 rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] focus:outline-none"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[var(--surface)] border-b border-[var(--border)] px-6 py-6 transition-all">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
export default Navbar;
