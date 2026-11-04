import { useEffect, useRef, useState } from 'react';

export type Tone = 'success' | 'info' | 'warning' | 'danger' | 'neutral';

export type SelectOption = {
  value: string;
  label?: string;
  tone?: Tone;
};

type Props = {
  value: string;
  options: (string | SelectOption)[];
  onChange: (value: string) => void;
  label?: string;
  disabled?: boolean;
};

// Maps any status word to a color tone. Keeps colors consistent across the app.
export function toneFor(value: string): Tone {
  const v = value.toLowerCase();
  if (/active|compliant|verified|completed|approved|passed|healthy|paid|deployed-ok/.test(v)) return 'success';
  if (/in stock|deployed|in progress|scheduled|upcoming|available|allocated|enterprise/.test(v)) return 'info';
  if (/in repair|pending|expiring|review|quote|due today|negotiation|renewal|draft|flagged/.test(v)) return 'warning';
  if (/retired|overdue|expired|critical|action|high|overalloc|non-compliant|reclaim|breach|orphan|disabled|prohibited/.test(v)) return 'danger';
  return 'neutral';
}

const TONE_STYLES: Record<Tone, { chip: string; dot: string }> = {
  success: { chip: 'bg-[#F0FDF4] text-[#15803D] ring-[#BBF7D0]', dot: 'bg-[#15803D]' },
  info: { chip: 'bg-[#EFF6FF] text-[#1D4ED8] ring-[#BFDBFE]', dot: 'bg-[#1D4ED8]' },
  warning: { chip: 'bg-[#FFFBEB] text-[#B45309] ring-[#FDE68A]', dot: 'bg-[#B45309]' },
  danger: { chip: 'bg-[#FEF2F2] text-[#B91C1C] ring-[#FECACA]', dot: 'bg-[#B91C1C]' },
  neutral: { chip: 'bg-[#F1F5F9] text-[#475569] ring-[#E2E8F0]', dot: 'bg-[#475569]' },
};

export function StatusPill({ label, tone }: { label: string; tone: Tone }) {
  const s = TONE_STYLES[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${s.chip}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {label}
    </span>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#64748B"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function Check() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#1D4ED8"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function StyledSelect({ value, options, onChange, label, disabled }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const opts: SelectOption[] = options.map((o) =>
    typeof o === 'string' ? { value: o, label: o } : o
  );
  const current = opts.find((o) => o.value === value) ?? { value, label: value };
  const currentTone = current.tone ?? toneFor(current.value);

  // Close when clicking outside or pressing Escape
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        disabled={disabled}
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-[#E5E7EB] bg-white px-2.5 text-left transition-colors duration-150 hover:bg-[#F6F7F9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/30 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <StatusPill label={current.label ?? current.value} tone={currentTone} />
        <Chevron open={open} />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute z-30 mt-1 w-full min-w-[12rem] overflow-hidden rounded-[10px] border border-[#E5E7EB] bg-white p-1 shadow-lg"
        >
          {opts.map((o) => {
            const tone = o.tone ?? toneFor(o.value);
            const selected = o.value === value;
            return (
              <li key={o.value} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(o.value);
                    setOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left transition-colors duration-150 hover:bg-[#F6F7F9] ${
                    selected ? 'bg-[#F6F7F9]' : ''
                  }`}
                >
                  <StatusPill label={o.label ?? o.value} tone={tone} />
                  {selected && <Check />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
