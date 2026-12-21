import { useEffect, useState } from 'react';
import {
  Search,
  Calendar,
  FileDown,
  Copy,
  Check,
  ArrowUpRight,
  Menu,
  X,
  Command,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';

interface Props {
  activeSection?: 'home' | 'holley' | 'amex' | 'credit-reporting' | 'pro-se';
  subNav?: Array<{ label: string; href: string }>;
}

export default function CommandNav({ activeSection = 'home', subNav = [] }: Props) {
  const [open, setOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setOpen(false);
        setMobileMenu(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const navLinks =
    subNav.length > 0
      ? subNav
      : [
          { label: 'Featured Work', href: '#work' },
          { label: 'Capabilities', href: '#capabilities' },
          { label: 'Experience', href: '#experience' },
          { label: 'Contact', href: '#contact' },
        ];

  const q = query.trim().toLowerCase();
  const filteredProjects = PROJECTS.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.proves.toLowerCase().includes(q) ||
      p.meta.some((m) => m.toLowerCase().includes(q))
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#07090d]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-7">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="index.html"
              className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.12em] uppercase text-[#f4f6f9] hover:text-[#d4b06a] transition-colors whitespace-nowrap"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded border border-[#d4b06a]/40 bg-[#d4b06a]/10 font-mono text-[11px] font-semibold text-[#d4b06a] tracking-normal">
                JN
              </span>
              <span>Joel Navar</span>
            </a>
            {activeSection !== 'home' && (
              <span className="hidden md:inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-[#7b8798]">
                {activeSection === 'holley' && 'Credit Memo'}
                {activeSection === 'amex' && 'Securitization'}
                {activeSection === 'credit-reporting' && 'Compliance Brief'}
                {activeSection === 'pro-se' && 'Case Study'}
              </span>
            )}
          </div>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13.5px] font-medium text-[#b8c1cf] hover:text-white transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-9 items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-3 text-xs font-medium text-[#b8c1cf] hover:border-[#d4b06a]/40 hover:text-white transition-colors cursor-pointer"
              aria-label="Open quick jump menu"
            >
              <Search className="h-3.5 w-3.5 text-[#7b8798]" />
              <span className="hidden sm:inline">Quick jump</span>
              <kbd className="hidden md:inline-flex items-center gap-0.5 rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-[#7b8798]">
                <Command className="h-2.5 w-2.5" />K
              </kbd>
            </button>

            <a
              href={PROFILE.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-md bg-[#d4b06a] px-3.5 text-xs font-semibold text-[#141008] hover:bg-[#e4c37d] transition-colors whitespace-nowrap"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Book 15-min call</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-[#b8c1cf] hover:text-white cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenu}
            >
              {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="border-t border-white/[0.07] bg-[#0c1017] px-5 py-4 lg:hidden">
            <div className="flex flex-col gap-3">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenu(false)}
                  className="py-1.5 text-sm font-medium text-[#b8c1cf] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 flex flex-wrap gap-2 pt-3 border-t border-white/[0.07]">
                <a
                  href={PROFILE.resumePdf}
                  download
                  className="inline-flex h-10 items-center gap-1.5 rounded-md border border-white/15 px-3 text-xs font-medium text-[#f4f6f9]"
                >
                  <FileDown className="h-3.5 w-3.5 text-[#d4b06a]" />
                  Resume PDF
                </a>
                <a
                  href={PROFILE.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-md bg-[#d4b06a] px-3.5 text-xs font-semibold text-[#141008]"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Book 15-min call
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 p-4 pt-20 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="w-full max-w-xl overflow-hidden rounded-xl border border-white/15 bg-[#0d1118] shadow-2xl">
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
              <Search className="h-4 w-4 text-[#7b8798]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search briefs, statutes, or actions (Reg E, Holley, FCRA, Resume)..."
                className="w-full bg-transparent text-sm text-white placeholder-[#7b8798] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-[#7b8798] hover:text-white cursor-pointer"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-2">
              <div className="px-2 py-1.5 font-mono text-[10.5px] uppercase tracking-widest text-[#7b8798]">
                Quick Recruiter Actions
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 px-1 pb-3">
                <a
                  href={PROFILE.resumePdf}
                  download
                  className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-xs font-medium text-[#f4f6f9] hover:border-[#d4b06a]/40 hover:bg-white/[0.05]"
                >
                  <FileDown className="h-3.5 w-3.5 text-[#d4b06a]" />
                  <span>Resume (PDF)</span>
                </a>
                <a
                  href={PROFILE.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-xs font-medium text-[#f4f6f9] hover:border-[#d4b06a]/40 hover:bg-white/[0.05]"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#d4b06a]" />
                  <span>Book 15-min call</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-left text-xs font-medium text-[#f4f6f9] hover:border-[#d4b06a]/40 hover:bg-white/[0.05] cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#d4b06a]" />
                  )}
                  <span>{copied ? 'Email copied!' : 'Copy email'}</span>
                </button>
              </div>

              <div className="px-2 py-1.5 font-mono text-[10.5px] uppercase tracking-widest text-[#7b8798]">
                Featured Artifacts ({filteredProjects.length})
              </div>
              <div className="space-y-1">
                {filteredProjects.map((p) => (
                  <a
                    key={p.id}
                    href={p.href}
                    target={p.external ? '_blank' : undefined}
                    rel={p.external ? 'noopener noreferrer' : undefined}
                    onClick={() => setOpen(false)}
                    className="flex items-start justify-between gap-3 rounded-lg px-3 py-2.5 hover:bg-white/[0.05] transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-[#d4b06a]">{p.num}</span>
                        <span className="text-sm font-medium text-[#f4f6f9] truncate">
                          {p.shortTitle}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#7b8798] line-clamp-1">{p.proves}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7b8798] mt-0.5" />
                  </a>
                ))}
                {filteredProjects.length === 0 && (
                  <p className="px-3 py-4 text-xs text-[#7b8798]">
                    No matching artifacts for "{query}".
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
