type Props = { onNavigate: (view: string) => void };

type Segment = { label: string; value: number; color: string };

const ASSET_STATUS: Segment[] = [
  { label: 'Deployed', value: 82, color: '#1D4ED8' },
  { label: 'In storage', value: 14, color: '#0E7490' },
  { label: 'Retired', value: 20, color: '#94A3B8' },
  { label: 'Lost', value: 2, color: '#B91C1C' },
];

const LICENSE_STATUS: Segment[] = [
  { label: 'Active', value: 45, color: '#15803D' },
  { label: 'Expiring soon', value: 8, color: '#B45309' },
  { label: 'Non-compliant', value: 3, color: '#B91C1C' },
];

const QUEUE = [
  { id: 'warranty_expiring', count: 8, title: 'Assets for review', detail: 'Next 30 days. Scheduled physical audits and lifecycle reviews.', tone: 'text-[#1D4ED8] bg-[#EFF6FF]' },
  { id: 'license_expiry_calendar', count: 12, title: 'Licenses expiring', detail: 'Vendor quotes and renewal approvals pending.', tone: 'text-[#B45309] bg-[#FFFBEB]' },
  { id: 'license_compliance', count: 5, title: 'Compliance issues', detail: 'Unassigned departed-user seats and missing primary IPs.', tone: 'text-[#B91C1C] bg-[#FEF2F2]' },
] as const;

function StatusBar({ segments }: { segments: Segment[] }) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  return (
    <div className="space-y-4">
      <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#EEF2F7]">
        {segments.map((s) => (
          <div
            key={s.label}
            style={{ width: `${(s.value / total) * 100}%`, background: s.color }}
            title={`${s.label}: ${s.value}`}
          />
        ))}
      </div>
      <ul className="space-y-2.5">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2.5 text-[#334155]">
              <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
              {s.label}
            </span>
            <span className="tabular-nums">
              <span className="font-semibold text-[#0F172A]">{s.value}</span>
              <span className="ml-2 w-10 inline-block text-right text-xs text-[#64748B]">
                {Math.round((s.value / total) * 100)}%
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ItDashboard({ onNavigate }: Props) {
  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <div className="mx-auto max-w-6xl px-8 py-8 text-[#0F172A]">
      {/* One header: title, context, one action */}
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-sm text-[#64748B]">{today}</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Good morning, Syed</h1>
          <p className="mt-2 text-sm text-[#475569]">
            IT operations overview. Work through the action queue first.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('it_assets')}
          className="rounded-md bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 cursor-pointer"
        >
          View all assets
        </button>
      </header>

      {/* Key numbers, each shown once */}
      <div className="mt-8 grid grid-cols-4 divide-x divide-[#E5E7EB] rounded-xl border border-[#E5E7EB] bg-white">
        {[
          { label: 'Tracked assets', value: '118' },
          { label: 'Active licenses', value: '45' },
          { label: 'Audits overdue', value: '24' },
          { label: 'Compliance issues', value: '5' },
        ].map((k) => (
          <div key={k.label} className="px-6 py-5">
            <div className="text-sm text-[#475569]">{k.label}</div>
            <div className="mt-1 text-3xl font-semibold tabular-nums">{k.value}</div>
          </div>
        ))}
      </div>

      {/* Two status panels */}
      <div className="mt-6 grid grid-cols-2 gap-6">
        <section className="rounded-xl border border-[#E5E7EB] bg-white p-6">
          <div className="mb-5 flex items-baseline justify-between">
            <h2 className="text-lg font-semibold">Hardware assets</h2>
            <span className="text-sm text-[#64748B]">118 total</span>
          </div>
          <StatusBar segments={ASSET_STATUS} />
        </section>

        <section className="rounded-xl border border-[#E5E7EB] bg-white p-6">
          <div className="mb-5 flex items-baseline justify-between">
            <h2 className="text-lg font-semibold">Software licenses</h2>
            <span className="text-sm text-[#64748B]">56 total</span>
          </div>
          <StatusBar segments={LICENSE_STATUS} />
        </section>
      </div>

      {/* Action queue */}
      <section className="mt-8">
        <h2 className="mb-3 text-lg font-semibold">Action queue</h2>
        <ul className="divide-y divide-[#E5E7EB] overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
          {QUEUE.map((q) => (
            <li key={q.id}>
              <button
                type="button"
                onClick={() => onNavigate(q.id)}
                className="flex w-full items-center gap-5 px-6 py-4 text-left transition-colors duration-150 hover:bg-[#F6F7F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8]/40 cursor-pointer"
              >
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-base font-semibold tabular-nums ${q.tone}`}>
                  {q.count}
                </span>
                <span className="flex-1">
                  <span className="block text-base font-semibold">{q.title}</span>
                  <span className="mt-0.5 block text-sm text-[#475569]">{q.detail}</span>
                </span>
                <span className="text-[#94A3B8]" aria-hidden="true">›</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
