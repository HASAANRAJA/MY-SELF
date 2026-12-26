import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Garage', href: '#garage' },
  { label: 'Game Vault', href: '#games' },
  { label: 'Workstation', href: '#workstation' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0a0a0c]/88 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-[#0a0a0c]/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-[0.06em] text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] rounded-sm"
        >
          {PROFILE.displayTitle}
        </a>

        {/* Zone 2: Concise single-line desktop nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#e10600] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu trigger below md) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#connect"
            className="hidden md:inline-flex items-center justify-center rounded-md bg-[#e10600] px-4 py-2 text-xs font-semibold tracking-wide text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#c50500] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0c]"
          >
            Connect
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-md border border-white/12 text-zinc-200 hover:text-white hover:border-white/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Collapsible mobile menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/[0.08] bg-[#0a0a0c]/95 backdrop-blur-md px-5 py-4"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center rounded-md px-3 text-sm font-medium text-zinc-300 hover:bg-white/[0.05] hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#connect"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex h-11 items-center justify-center rounded-md bg-[#e10600] px-4 text-sm font-semibold text-white hover:bg-[#c50500] transition-colors"
            >
              Connect on Instagram
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
