import { useState } from 'react';
import { Clock, CheckSquare, Square, AlertCircle } from 'lucide-react';

// US Federal Holidays for 2026–2027 so business-day arithmetic is explicit
const HOLIDAYS = new Set([
  '2026-01-01', '2026-01-19', '2026-02-16', '2026-05-25', '2026-06-19',
  '2026-07-03', '2026-09-07', '2026-10-12', '2026-11-11', '2026-11-26', '2026-12-25',
  '2027-01-01', '2027-01-18', '2027-02-15', '2027-05-31', '2027-06-18',
  '2027-07-05', '2027-09-06', '2027-10-11', '2027-11-11', '2027-11-25', '2027-12-24',
]);

function parseYMD(s: string) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function toYMD(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

function addCalendarDays(d: Date, n: number) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
}

function addBusinessDays(d: Date, n: number) {
  let cur = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  let added = 0;
  while (added < n) {
    cur = addCalendarDays(cur, 1);
    const day = cur.getDay();
    if (day !== 0 && day !== 6 && !HOLIDAYS.has(toYMD(cur))) {
      added++;
    }
  }
  return cur;
}

const FMT = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

const EXCEPTIONS = [
  {
    id: 'dofd',
    title: 'Date of first delinquency (DOFD)',
    citation: '15 U.S.C. § 1681c(c)(1)',
    detail:
      'Sets the seven-year reporting period for collection and charge-off items, running from 180 days after the delinquency that preceded the action. A shifted date can unlawfully re-age an account.',
  },
  {
    id: 'status',
    title: 'Status against balance',
    citation: 'Accuracy & consistency',
    detail:
      'A paid or zero-balance account that still carries a past-due amount, or a closed account reported as open, is internally inconsistent.',
  },
  {
    id: 'grid',
    title: 'Payment history against status',
    citation: 'Monthly grid reconciliation',
    detail:
      'The 24-month payment history grid should support and align with the reported current account status.',
  },
  {
    id: 'dup',
    title: 'Duplicate reporting',
    citation: 'Balance duplication check',
    detail:
      'An original creditor and a later debt buyer/holder both reporting an active balance for the exact same debt.',
  },
  {
    id: 'metro2',
    title: 'Metro 2 dispute compliance flags',
    citation: '15 U.S.C. § 1681s-2(b) / Metro 2',
    detail:
      'Whether an account under consumer dispute is properly flagged as disputed in the furnisher’s Metro 2 data transmission to the bureaus.',
  },
];

export default function CreditClockTool() {
  const [receipt, setReceipt] = useState('2026-12-21');
  const [extraInfo, setExtraInfo] = useState(false);
  const [checked, setChecked] = useState<Record<string, boolean>>({ dofd: true });

  const start = receipt ? parseYMD(receipt) : new Date(2026, 11, 21);
  const furnisherNotice = addBusinessDays(start, 5);
  const fcraDays = extraInfo ? 45 : 30;
  const fcraDeadline = addCalendarDays(start, fcraDays);
  const caDeadline = addBusinessDays(start, 30);

  const gapDays = Math.round(
    (caDeadline.getTime() - fcraDeadline.getTime()) / (1000 * 60 * 60 * 24)
  );

  const toggleCheck = (id: string) =>
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="space-y-6">
      {/* Dual-Clock Simulator */}
      <div className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#d4b06a]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#d4b06a]">
              FCRA vs. California CCRAA Dual-Clock Simulator
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#7b8798]">
            Weekdays + 2026–27 US federal holidays
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 mb-5">
          <div>
            <label
              htmlFor="cr-date"
              className="block font-mono text-[11px] uppercase tracking-wider text-[#7b8798] mb-1.5"
            >
              Dispute Received by Bureau
            </label>
            <input
              id="cr-date"
              type="date"
              value={receipt}
              onChange={(e) => setReceipt(e.target.value)}
              className="w-full rounded-lg border border-white/15 bg-[#07090d] px-3 py-2 text-sm text-white"
            />
          </div>

          <label className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#07090d] px-4 py-3 text-xs text-[#b8c1cf] cursor-pointer self-end min-h-[42px]">
            <input
              type="checkbox"
              checked={extraInfo}
              onChange={(e) => setExtraInfo(e.target.checked)}
              className="h-4 w-4 accent-[#d4b06a]"
            />
            <span>Consumer submitted additional information during period (+15 calendar days FCRA)</span>
          </label>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-white/[0.08] bg-[#07090d] p-4">
            <div className="font-mono text-[10.5px] uppercase text-[#7b8798]">
              Notify Furnisher (Both)
            </div>
            <div className="mt-1 font-mono text-base font-semibold text-emerald-300 tabular">
              {FMT.format(furnisherNotice)}
            </div>
            <div className="mt-1 text-xs text-[#7b8798]">5 business days from receipt</div>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#07090d] p-4">
            <div className="font-mono text-[10.5px] uppercase text-[#7b8798]">
              Federal FCRA ({fcraDays} Calendar Days)
            </div>
            <div className="mt-1 font-mono text-base font-semibold text-[#f4f6f9] tabular">
              {FMT.format(fcraDeadline)}
            </div>
            <div className="mt-1 text-xs text-[#7b8798]">15 U.S.C. § 1681i(a)(1)</div>
          </div>

          <div className="rounded-xl border border-[#d4b06a]/40 bg-[#d4b06a]/10 p-4">
            <div className="font-mono text-[10.5px] uppercase text-[#d4b06a]">
              California CCRAA (30 Business Days)
            </div>
            <div className="mt-1 font-mono text-base font-semibold text-[#d4b06a] tabular">
              {FMT.format(caDeadline)}
            </div>
            <div className="mt-1 text-xs text-[#b8c1cf]">Cal. Civ. Code § 1785.16</div>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-[#07090d] p-3.5 text-xs text-[#b8c1cf]">
          <AlertCircle className="h-4 w-4 shrink-0 text-[#d4b06a] mt-0.5" />
          <span>
            {gapDays > 0
              ? `California's 30-business-day clock (${FMT.format(caDeadline)}) runs ${gapDays} calendar days later than the ${fcraDays}-day Federal FCRA clock (${FMT.format(fcraDeadline)}). Both dates must be tracked separately because holiday schedules shift business-day deadlines.`
              : gapDays < 0
              ? `California's 30-business-day deadline (${FMT.format(caDeadline)}) expires ${Math.abs(gapDays)} calendar days BEFORE the ${fcraDays}-day Federal FCRA deadline (${FMT.format(fcraDeadline)}) — a file can still be timely federally while already past due in California.`
              : `Both Federal FCRA (${fcraDays} calendar days) and California CCRAA (30 business days) land on ${FMT.format(caDeadline)} for this receipt date.`}
          </span>
        </div>
      </div>

      {/* Interactive Tradeline Audit Checklist */}
      <div className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#d4b06a]">
            Interactive Tradeline Exception Checklist
          </span>
          <span className="font-mono text-[11px] text-[#7b8798]">
            {Object.values(checked).filter(Boolean).length} / {EXCEPTIONS.length} reviewed
          </span>
        </div>

        <div className="space-y-2.5">
          {EXCEPTIONS.map((item) => {
            const on = !!checked[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleCheck(item.id)}
                className={`w-full rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                  on
                    ? 'border-[#d4b06a]/45 bg-[#d4b06a]/[0.06]'
                    : 'border-white/[0.07] bg-[#07090d]/70 hover:border-white/20'
                }`}
              >
                <div className="flex items-start gap-3">
                  {on ? (
                    <CheckSquare className="h-4 w-4 shrink-0 text-[#d4b06a] mt-0.5" />
                  ) : (
                    <Square className="h-4 w-4 shrink-0 text-[#7b8798] mt-0.5" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#f4f6f9]">{item.title}</span>
                      <span className="font-mono text-[11px] text-[#7b8798]">
                        {item.citation}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#b8c1cf]">{item.detail}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
