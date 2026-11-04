const SERIF = { fontFamily: "'Newsreader', Georgia, serif" } as const;

type Department = {
  id: string;
  name: string;
  count: number;
  note: string;
  color: string;
  tintBg: string;
};

// Exact department names matching the sidebar and exact department colours requested.
const DEPARTMENTS: Department[] = [
  {
    id: 'it',
    name: 'IT Operations & Assets',
    count: 395,
    note: 'Hardware CMDB, licences, Entra ID directory',
    color: '#1D4ED8',
    tintBg: 'bg-[#EFF6FF]'
  },
  {
    id: 'finance',
    name: 'Finance & Commercials',
    count: 136,
    note: 'Invoices, payments, contracts, purchase orders',
    color: '#047857',
    tintBg: 'bg-[#ECFDF5]'
  },
  {
    id: 'hr',
    name: 'Human Resources',
    count: 49,
    note: 'Employee directory, leave approvals, payroll',
    color: '#7C3AED',
    tintBg: 'bg-[#F5F3FF]'
  },
  {
    id: 'security',
    name: 'Security & Threat Log',
    count: 48,
    note: 'Alerts, threat telemetry, vulnerability scans',
    color: '#B91C1C',
    tintBg: 'bg-[#FEF2F2]'
  },
  {
    id: 'helpdesk',
    name: 'Service Desk Queue',
    count: 47,
    note: 'Open tickets, SLA breaches, knowledge base',
    color: '#B45309',
    tintBg: 'bg-[#FFFBEB]'
  },
  {
    id: 'marketing',
    name: 'Marketing & SEO',
    count: 22,
    note: 'Campaigns, SEO audit health, ad spend',
    color: '#BE185D',
    tintBg: 'bg-[#FDF2F8]'
  }
];

type AttentionItem = {
  count: number;
  label: string;
  detail: string;
  action: string;
  view: string;
};

const ATTENTION: AttentionItem[] = [
  {
    count: 24,
    label: 'Physical Audits Due',
    detail: 'Field barcode verification required across facilities',
    action: 'Review audits',
    view: 'physical_audit_due'
  },
  {
    count: 4,
    label: 'Licences Over-Allocated',
    detail: '₹4.2L true-up financial exposure on cloud suites',
    action: 'Review licences',
    view: 'license_compliance'
  },
  {
    count: 8,
    label: 'Warranties Expiring',
    detail: 'OEM hardware coverage terminating within 30 days',
    action: 'Review warranties',
    view: 'warranty_expiring'
  },
  {
    count: 21,
    label: 'Security Alerts Open',
    detail: '1 critical conditional access anomaly detected',
    action: 'Review alerts',
    view: 'sec_alerts'
  }
];

type Props = {
  onOpenDepartment: (id: string) => void;
  onOpenView: (view: string) => void;
};

export function LandingPage({ onOpenDepartment, onOpenView }: Props) {
  const totalRecords = DEPARTMENTS.reduce((sum, d) => sum + d.count, 0);
  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="max-w-[1400px] mx-auto space-y-12 bg-white text-[#0F172A] pt-2">
      {/* Header Block: Strengthened focal point with hairline divider */}
      <header className="pb-8 border-b border-[#E5E7EB]">
        <p className="text-[15px] font-medium text-[#475569]">{today}</p>
        <div className="mt-3 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <h1
            className="text-5xl sm:text-[56px] lg:text-[60px] font-normal leading-[1.1] tracking-tight text-[#0F172A]"
            style={SERIF}
          >
            Four items need action
          </h1>
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onOpenDepartment('it')}
              className="h-9 px-4 rounded-[6px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40"
            >
              Open IT CMDB
            </button>
          </div>
        </div>
        <p className="text-base text-[#475569] font-normal">
          {totalRecords} records across six departments
        </p>
      </header>

      {/* Review Items: 4 Equal Columns Divided by Hairline Lines (All stay blue) */}
      <section aria-labelledby="needs-review-heading" className="space-y-3">
        <h2 id="needs-review-heading" className="text-lg font-semibold text-[#0F172A]">
          Needs Review
        </h2>

        <div className="rounded-[10px] border border-[#E5E7EB] bg-white divide-y lg:divide-y-0 lg:divide-x divide-[#E5E7EB] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {ATTENTION.map((item) => (
            <div key={item.view} className="p-6 flex flex-col justify-between gap-6">
              <div>
                <div className="text-[44px] leading-none text-[#0F172A] tabular-nums font-normal" style={SERIF}>
                  {item.count}
                </div>
                <div className="mt-3 font-semibold text-[15px] text-[#0F172A]">
                  {item.label}
                </div>
                <div className="mt-1 text-sm text-[#475569] leading-snug">
                  {item.detail}
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onOpenView(item.view)}
                  className="text-sm font-medium text-[#1D4ED8] hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 rounded-[6px]"
                >
                  {item.action}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Departments Section */}
      <section aria-labelledby="departments-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 id="departments-heading" className="text-lg font-semibold text-[#0F172A]">
            Departments
          </h2>

          {/* Distribution Bar: Thin (6px) with 6 Matching Department Colours */}
          <div className="w-full sm:w-80 space-y-1">
            <div className="flex items-center justify-between text-xs text-[#475569]">
              <span>Record Distribution</span>
              <span className="tabular-nums">{totalRecords} total</span>
            </div>
            <div className="h-[6px] w-full rounded-full bg-[#F1F5F9] overflow-hidden flex" aria-hidden="true">
              {DEPARTMENTS.map((d) => (
                <div
                  key={d.id}
                  title={`${d.name}: ${d.count}`}
                  style={{
                    width: `${(d.count / totalRecords) * 100}%`,
                    backgroundColor: d.color
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Clean 3-Column Grid of Department Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {DEPARTMENTS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => onOpenDepartment(d.id)}
              aria-label={`${d.name}, ${d.count} records`}
              className="rounded-[10px] border border-[#E5E7EB] bg-white hover:bg-[#F8FAFC] p-6 text-left flex flex-col justify-between gap-5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40"
            >
              <div>
                {/* 1. Small 8px filled dot before department name */}
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: d.color }}
                    aria-hidden="true"
                  />
                  <h3 className="text-[15px] font-semibold text-[#0F172A]">
                    {d.name}
                  </h3>
                </div>
                <p className="text-sm text-[#475569] mt-2 leading-snug">
                  {d.note}
                </p>
              </div>

              {/* 2. Record count in a comfortable tinted pill with full department colour text at 20px */}
              <div className="flex items-center">
                <span
                  className={`inline-flex items-center justify-center h-10 px-5 rounded-full text-[20px] font-normal tabular-nums ${d.tintBg}`}
                  style={{ color: d.color, ...SERIF }}
                >
                  {d.count}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
