import { useState } from 'react';
import { FileDown, Calendar, Copy, Check, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface Props {
  compact?: boolean;
}

export default function HeroActions({ compact = false }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={PROFILE.resumePdf}
        download
        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#d4b06a] px-4 py-2.5 text-sm font-semibold text-[#141008] hover:bg-[#e4c37d] transition-colors"
      >
        <FileDown className="h-4 w-4" />
        <span>Resume (PDF)</span>
      </a>

      <a
        href={PROFILE.calendly}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-[#f4f6f9] hover:border-[#d4b06a]/50 hover:bg-white/[0.07] transition-colors"
      >
        <Calendar className="h-4 w-4 text-[#d4b06a]" />
        <span>Book a 15-min call</span>
      </a>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-sm font-medium text-[#b8c1cf] hover:border-white/25 hover:text-white transition-colors cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-emerald-400" />
            <span className="text-emerald-300">Copied {PROFILE.email}</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 text-[#7b8798]" />
            <span>{compact ? 'Copy email' : PROFILE.email}</span>
          </>
        )}
      </button>

      {!compact && (
        <div className="flex items-center gap-2">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-sm font-medium text-[#b8c1cf] hover:border-white/25 hover:text-white transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#7b8798]" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-sm font-medium text-[#b8c1cf] hover:border-white/25 hover:text-white transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#7b8798]" />
          </a>
        </div>
      )}
    </div>
  );
}
