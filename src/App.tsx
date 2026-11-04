import { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Settings,
  Download,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ChevronLeft,
  GripVertical,
  X,
  AlertTriangle
} from 'lucide-react';
import { expandedItTables } from './data/itData';
import { DynamicWorkspace } from './components/DynamicWorkspace';
import { StyledSelect, StatusPill, toneFor } from './components/StyledSelect';
import { LandingPage } from './components/LandingPage';
import { ItDashboard } from './components/ItDashboard';

export const DESIGN_TOKENS = {
  color: {
    ink: '#0F172A',         // Primary text
    muted: '#475569',       // Secondary text
    surface: '#FFFFFF',     // Main surface background
    sidebar: '#F6F7F9',     // Sidebar and table header background
    line: '#E5E7EB',        // 1px borders
    accent: '#1D4ED8',      // Actions, active nav, focus rings
    accentHover: '#1E40AF',
    status: {
      success: { text: '#15803D', bg: '#F0FDF4' },
      warning: { text: '#B45309', bg: '#FFFBEB' },
      danger:  { text: '#B91C1C', bg: '#FEF2F2' },
      neutral: { text: '#475569', bg: '#F1F5F9' }
    }
  },
  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
    scale: {
      meta: '12px',
      body: '14px',
      sectionTitle: '18px',
      pageTitle: '24px'
    },
    weights: {
      body: 400,
      label: 500,
      heading: 600
    }
  },
  spacing: [8, 12, 16, 24, 32],
  radius: {
    control: '6px',
    panel: '10px'
  }
} as const;

export type ActiveView =
  | 'launcher'
  | 'it_home'
  | 'it_form'
  | 'exceptions'
  // FINANCE
  | 'fin_invoices'
  | 'fin_payments'
  | 'fin_contracts'
  | 'fin_purchase_orders'
  | 'fin_reports'
  // HR
  | 'hr_employees'
  | 'hr_leave_approvals'
  | 'hr_onboarding'
  | 'hr_payroll'
  // IT ASSETS
  | 'it_assets'
  | 'asset_events'
  | 'warranty_expiring'
  | 'physical_audit_due'
  // IT SOFTWARE AND LICENSES
  | 'software_licenses'
  | 'license_compliance'
  | 'saas_renewal_watch'
  | 'license_expiry_calendar'
  | 'cost_analysis'
  // IT IDENTITY AND ACCESS
  | 'entra_users'
  | 'entra_groups'
  | 'directory_roles'
  | 'license_skus'
  | 'portal_access'
  // IT SECURITY & COMPLIANCE
  | 'compliance_reports'
  | 'security_audit'
  | 'incident_log'
  | 'policy_documents'
  // IT EXCEPTIONS
  | 'exceptions_departed_licenses'
  // SECURITY
  | 'sec_alerts'
  | 'sec_threat_log'
  | 'sec_vulnerabilities'
  | 'sec_access_reviews'
  // HELPDESK
  | 'help_open_tickets'
  | 'help_assigned_to_me'
  | 'help_sla_breaches'
  | 'help_kb_articles'
  // MARKETING & SEO
  | 'mkt_campaigns'
  | 'mkt_seo_audit'
  | 'mkt_social_channels'
  | 'mkt_ad_spend'
  // WIKI
  | 'wiki_articles'
  | 'wiki_sops'
  | 'wiki_system_manuals'
  | 'wiki_release_notes';

export type ColumnConfig = {
  key: string;
  label: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  isLink?: boolean;
  isStatus?: boolean;
};

export type TableRowData = {
  id: string;
  sub_id?: string;
  [key: string]: any;
};

export const SERIF = { fontFamily: "'Newsreader', Georgia, serif" } as const;

export type SummaryStripStatus = 'action' | 'upcoming' | 'on_track' | 'info';

export type SummaryCard = {
  title: string;
  value: string | number;
  subtitle: string;
  tone?: 'red' | 'amber' | 'blue' | 'emerald';
  status?: SummaryStripStatus;
};

export function resolveStripStatus(card: SummaryCard): SummaryStripStatus {
  if (card.status) return card.status;
  if (card.tone === 'red') return 'action';
  if (card.tone === 'amber') return 'upcoming';
  if (card.tone === 'emerald') return 'on_track';
  return 'info';
}

export function StripStatusPill({ status }: { status: SummaryStripStatus }) {
  if (status === 'action') {
    return (
      <span className="inline-flex items-center gap-1.5 h-6 px-2.5 rounded-[6px] bg-[#FEF2F2] text-[#B91C1C] text-[12px] font-medium leading-none shrink-0 select-none">
        <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Action needed</span>
      </span>
    );
  }
  if (status === 'upcoming') {
    return (
      <span className="inline-flex items-center gap-1.5 h-6 px-2.5 rounded-[6px] bg-[#FFFBEB] text-[#B45309] text-[12px] font-medium leading-none shrink-0 select-none">
        <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Upcoming</span>
      </span>
    );
  }
  if (status === 'on_track') {
    return (
      <span className="inline-flex items-center h-6 px-2.5 rounded-[6px] bg-[#F0FDF4] text-[#15803D] text-[12px] font-medium leading-none shrink-0 select-none">
        <span>On track</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center h-6 px-2.5 rounded-[6px] bg-[#F1F5F9] text-[#475569] text-[12px] font-medium leading-none shrink-0 select-none">
      <span>Info</span>
    </span>
  );
}

export function TableSummaryStrip({ card }: { card: SummaryCard }) {
  const status = resolveStripStatus(card);

  return (
    <div className="w-full h-[72px] px-6 rounded-[10px] border border-[#E5E7EB] bg-white grid grid-cols-[1fr_auto_1fr] items-center gap-4">
      {/* Left: Status Pill */}
      <div className="flex items-center justify-start min-w-0">
        <StripStatusPill status={status} />
      </div>

      {/* Centre: Number in serif face (about 36px) followed by label in medium weight */}
      <div className="flex items-baseline justify-center gap-2.5 text-center min-w-0">
        <span
          className="text-[36px] leading-none text-[#0F172A] tabular-nums font-normal"
          style={SERIF}
        >
          {card.value}
        </span>
        <span className="text-[14px] font-medium text-[#0F172A] whitespace-nowrap">
          {toSentenceCase(card.title)}
        </span>
      </div>

      {/* Right: Detail line in muted slate, 14px */}
      <div className="flex items-center justify-end text-right min-w-0">
        <span className="text-[14px] text-[#475569] truncate">
          {card.subtitle}
        </span>
      </div>
    </div>
  );
}

export type TableDefinition = {
  title: string;
  description: string;
  docType?: string;
  summaryCard?: SummaryCard;
  columns: ColumnConfig[];
  rows: TableRowData[];
};

export type NavItem = {
  id: Exclude<ActiveView, 'launcher' | 'it_form' | 'exceptions'> | 'exceptions_departed_licenses';
  label: string;
  badge: number;
};

export type NavSection = {
  id: string;
  sectionHeader?: string;
  items: NavItem[];
};

export type DepartmentModule = {
  id: string;
  label: string;
  color: string;
  badgeTotal: number;
  sections: NavSection[];
};

function toSentenceCase(str: string): string {
  if (!str) return '';
  return str
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/(^\w|\s\w)/g, (m) => m.toUpperCase());
}

export const departmentModules: DepartmentModule[] = [
  {
    id: 'finance',
    label: 'Finance',
    color: '#14b8a6',
    badgeTotal: 136,
    sections: [
      {
        id: 'fin_core',
        sectionHeader: 'COMMERCIAL & LEDGERS',
        items: [
          { id: 'fin_invoices', label: 'Purchase Invoices', badge: 84 },
          { id: 'fin_payments', label: 'Payments', badge: 21 },
          { id: 'fin_contracts', label: 'Contracts and licences', badge: 12 },
          { id: 'fin_purchase_orders', label: 'Purchase orders', badge: 15 },
          { id: 'fin_reports', label: 'Financial reports', badge: 4 }
        ]
      }
    ]
  },
  {
    id: 'hr',
    label: 'HR',
    color: '#8b5cf6',
    badgeTotal: 49,
    sections: [
      {
        id: 'hr_core',
        sectionHeader: 'EMPLOYEE RECORDS',
        items: [
          { id: 'hr_employees', label: 'Employees', badge: 34 },
          { id: 'hr_leave_approvals', label: 'Leave approvals', badge: 6 },
          { id: 'hr_onboarding', label: 'Onboarding', badge: 5 },
          { id: 'hr_payroll', label: 'Payroll summaries', badge: 4 }
        ]
      }
    ]
  },
  {
    id: 'it',
    label: 'IT',
    color: '#1e40af',
    badgeTotal: 395,
    sections: [
      {
        id: 'overview',
        sectionHeader: 'OVERVIEW',
        items: [
          { id: 'it_home', label: 'IT Home Dashboard', badge: 12 }
        ]
      },
      {
        id: 'assets',
        sectionHeader: 'ASSETS',
        items: [
          { id: 'it_assets', label: 'IT Assets', badge: 118 },
          { id: 'asset_events', label: 'Asset events', badge: 45 },
          { id: 'warranty_expiring', label: 'Warranty expiring', badge: 8 },
          { id: 'physical_audit_due', label: 'Physical audit due', badge: 12 }
        ]
      },
      {
        id: 'software',
        sectionHeader: 'SOFTWARE AND LICENSES',
        items: [
          { id: 'software_licenses', label: 'Software licenses', badge: 45 },
          { id: 'license_compliance', label: 'License compliance', badge: 3 },
          { id: 'saas_renewal_watch', label: 'SaaS renewal watch', badge: 5 },
          { id: 'license_expiry_calendar', label: 'License expiry calendar', badge: 12 },
          { id: 'cost_analysis', label: 'Cost analysis', badge: 1 }
        ]
      },
      {
        id: 'identity',
        sectionHeader: 'IDENTITY AND ACCESS',
        items: [
          { id: 'entra_users', label: 'Entra users', badge: 542 },
          { id: 'entra_groups', label: 'Entra groups', badge: 12 },
          { id: 'directory_roles', label: 'Directory roles', badge: 28 },
          { id: 'license_skus', label: 'License SKUs', badge: 89 },
          { id: 'portal_access', label: 'Portal access', badge: 7 }
        ]
      },
      {
        id: 'security',
        sectionHeader: 'SECURITY & COMPLIANCE',
        items: [
          { id: 'compliance_reports', label: 'Compliance reports', badge: 4 },
          { id: 'security_audit', label: 'Security audit', badge: 1 },
          { id: 'incident_log', label: 'Incident log', badge: 3 },
          { id: 'policy_documents', label: 'Policy documents', badge: 12 }
        ]
      },
      {
        id: 'exceptions',
        sectionHeader: 'EXCEPTIONS',
        items: [
          { id: 'exceptions_departed_licenses', label: 'Departed with licenses', badge: 2 }
        ]
      }
    ]
  },
  {
    id: 'security',
    label: 'Security',
    color: '#ef4444',
    badgeTotal: 48,
    sections: [
      {
        id: 'sec_core',
        sectionHeader: 'THREAT & VULNERABILITY',
        items: [
          { id: 'sec_alerts', label: 'Security Alerts', badge: 21 },
          { id: 'sec_threat_log', label: 'Threat Log', badge: 14 },
          { id: 'sec_vulnerabilities', label: 'Vulnerability Scan', badge: 8 },
          { id: 'sec_access_reviews', label: 'Access Reviews', badge: 5 }
        ]
      }
    ]
  },
  {
    id: 'helpdesk',
    label: 'Helpdesk',
    color: '#f59e0b',
    badgeTotal: 47,
    sections: [
      {
        id: 'help_core',
        sectionHeader: 'SERVICE DESK QUEUE',
        items: [
          { id: 'help_open_tickets', label: 'Open Tickets', badge: 14 },
          { id: 'help_assigned_to_me', label: 'Assigned to Me', badge: 6 },
          { id: 'help_sla_breaches', label: 'SLA Breaches', badge: 3 },
          { id: 'help_kb_articles', label: 'Knowledge Base', badge: 24 }
        ]
      }
    ]
  },
  {
    id: 'marketing',
    label: 'Marketing & SEO',
    color: '#06b6d4',
    badgeTotal: 22,
    sections: [
      {
        id: 'mkt_core',
        sectionHeader: 'CAMPAIGNS & CHANNELS',
        items: [
          { id: 'mkt_campaigns', label: 'Campaigns', badge: 9 },
          { id: 'mkt_seo_audit', label: 'SEO Audit', badge: 4 },
          { id: 'mkt_social_channels', label: 'Social Channels', badge: 6 },
          { id: 'mkt_ad_spend', label: 'Ad Spend', badge: 3 }
        ]
      }
    ]
  },
  {
    id: 'wiki',
    label: 'Wiki',
    color: '#64748b',
    badgeTotal: 36,
    sections: [
      {
        id: 'wiki_core',
        sectionHeader: 'KNOWLEDGE & SOPS',
        items: [
          { id: 'wiki_articles', label: 'Articles', badge: 5 },
          { id: 'wiki_sops', label: 'SOPs', badge: 12 },
          { id: 'wiki_system_manuals', label: 'System Manuals', badge: 8 },
          { id: 'wiki_release_notes', label: 'Release Notes', badge: 11 }
        ]
      }
    ]
  }
];

export const tableViews: Record<Exclude<ActiveView, 'it_home' | 'it_form' | 'launcher'>, TableDefinition> = {
  exceptions: {
    title: 'Departed with Licenses',
    docType: 'License Exception',
    description: 'Hardware and software exceptions tracking former employees offboarded in HR holding active software seats.',
    summaryCard: {
      title: 'Active Exceptions',
      value: 34,
      subtitle: '8 critical severity',
      tone: 'red',
      status: 'action'
    },
    columns: [
      { key: 'exception_id', label: 'Exception ID', isLink: true },
      { key: 'former_employee', label: 'Former Employee', isLink: true },
      { key: 'department', label: 'Department', className: 'hidden sm:table-cell' },
      { key: 'unreclaimed_license', label: 'Unreclaimed License' },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', exception_id: 'EXC-2024-041', sub_id: 'EXC-2024-041', former_employee: 'David Miller', department: 'Sales Operations', unreclaimed_license: 'Salesforce CRM Enterprise', status: 'Reclaim Pending' },
      { id: '2', exception_id: 'EXC-2024-042', sub_id: 'EXC-2024-042', former_employee: 'Sarah Jenkins', department: 'Product Engineering', unreclaimed_license: 'JetBrains All Products Pack', status: 'Review Needed' },
      { id: '3', exception_id: 'EXC-2024-043', sub_id: 'EXC-2024-043', former_employee: 'Robert Taylor', department: 'Finance & Audit', unreclaimed_license: 'SAP S/4HANA Enterprise License', status: 'Critical' },
      { id: '4', exception_id: 'EXC-2024-044', sub_id: 'EXC-2024-044', former_employee: 'Amanda White', department: 'Marketing', unreclaimed_license: 'Adobe Creative Cloud All Apps', status: 'Reclaim Pending' },
      { id: '5', exception_id: 'EXC-2024-045', sub_id: 'EXC-2024-045', former_employee: 'Kevin Zhang', department: 'Infrastructure', unreclaimed_license: 'VMware vSphere Enterprise Plus', status: 'Review Needed' },
      { id: '6', exception_id: 'EXC-2024-046', sub_id: 'EXC-2024-046', former_employee: 'Jessica Brown', department: 'Human Resources', unreclaimed_license: 'Workday HCM Enterprise', status: 'Reclaim Pending' },
      { id: '7', exception_id: 'EXC-2024-047', sub_id: 'EXC-2024-047', former_employee: 'Marcus Vance', department: 'Legal & Compliance', unreclaimed_license: 'Thomson Reuters Practical Law', status: 'Critical' },
      { id: '8', exception_id: 'EXC-2024-048', sub_id: 'EXC-2024-048', former_employee: 'Elena Rostova', department: 'Customer Support', unreclaimed_license: 'Zendesk Enterprise Suite', status: 'Review Needed' }
    ]
  },

  exceptions_departed_licenses: {
    title: 'Departed with Licenses',
    docType: 'License Exception',
    description: 'Hardware and software exceptions tracking former employees offboarded in HR holding active software seats.',
    summaryCard: {
      title: 'Active Exceptions',
      value: 34,
      subtitle: '8 critical severity',
      tone: 'red',
      status: 'action'
    },
    columns: [
      { key: 'exception_id', label: 'Exception ID', isLink: true },
      { key: 'former_employee', label: 'Former Employee', isLink: true },
      { key: 'department', label: 'Department', className: 'hidden sm:table-cell' },
      { key: 'unreclaimed_license', label: 'Unreclaimed License' },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', exception_id: 'EXC-2024-041', sub_id: 'EXC-2024-041', former_employee: 'David Miller', department: 'Sales Operations', unreclaimed_license: 'Salesforce CRM Enterprise', status: 'Reclaim Pending' },
      { id: '2', exception_id: 'EXC-2024-042', sub_id: 'EXC-2024-042', former_employee: 'Sarah Jenkins', department: 'Product Engineering', unreclaimed_license: 'JetBrains All Products Pack', status: 'Review Needed' },
      { id: '3', exception_id: 'EXC-2024-043', sub_id: 'EXC-2024-043', former_employee: 'Robert Taylor', department: 'Finance & Audit', unreclaimed_license: 'SAP S/4HANA Enterprise License', status: 'Critical' },
      { id: '4', exception_id: 'EXC-2024-044', sub_id: 'EXC-2024-044', former_employee: 'Amanda White', department: 'Marketing', unreclaimed_license: 'Adobe Creative Cloud All Apps', status: 'Reclaim Pending' },
      { id: '5', exception_id: 'EXC-2024-045', sub_id: 'EXC-2024-045', former_employee: 'Kevin Zhang', department: 'Infrastructure', unreclaimed_license: 'VMware vSphere Enterprise Plus', status: 'Review Needed' },
      { id: '6', exception_id: 'EXC-2024-046', sub_id: 'EXC-2024-046', former_employee: 'Jessica Brown', department: 'Human Resources', unreclaimed_license: 'Workday HCM Enterprise', status: 'Reclaim Pending' },
      { id: '7', exception_id: 'EXC-2024-047', sub_id: 'EXC-2024-047', former_employee: 'Marcus Vance', department: 'Legal & Compliance', unreclaimed_license: 'Thomson Reuters Practical Law', status: 'Critical' },
      { id: '8', exception_id: 'EXC-2024-048', sub_id: 'EXC-2024-048', former_employee: 'Elena Rostova', department: 'Customer Support', unreclaimed_license: 'Zendesk Enterprise Suite', status: 'Review Needed' }
    ]
  },

  // FINANCE
  fin_invoices: {
    title: 'Purchase Invoices',
    docType: 'Finance Invoice',
    description: 'Enterprise procurement billing and supplier payment processing.',
    columns: [
      { key: 'invoice_id', label: 'Invoice ID', isLink: true },
      { key: 'vendor_name', label: 'Vendor Name', isLink: true },
      { key: 'amount', label: 'Amount' },
      { key: 'due_date', label: 'Due Date', className: 'hidden sm:table-cell' },
      { key: 'department', label: 'Department', className: 'hidden md:table-cell' },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', invoice_id: 'INV-2026-089', sub_id: 'INV-2026-089', vendor_name: 'Dell Global Procurement', amount: '$14,200', due_date: '2026-11-15', department: 'IT Ops', status: 'Pending' },
      { id: '2', invoice_id: 'INV-2026-088', sub_id: 'INV-2026-088', vendor_name: 'Microsoft Ireland Ops', amount: '$42,500', due_date: '2026-11-01', department: 'Enterprise Soft', status: 'Approved' },
      { id: '3', invoice_id: 'INV-2026-087', sub_id: 'INV-2026-087', vendor_name: 'Atlassian Cloud Corp', amount: '$8,900', due_date: '2026-10-30', department: 'Engineering', status: 'Paid' },
      { id: '4', invoice_id: 'INV-2026-086', sub_id: 'INV-2026-086', vendor_name: 'Datadog Europe GmbH', amount: '$4,500', due_date: '2026-10-20', department: 'Infrastructure', status: 'Overdue' }
    ]
  },
  fin_payments: {
    title: 'Payments Ledger',
    docType: 'Payment Record',
    description: 'Bank disbursements and supplier clearing transactions.',
    columns: [
      { key: 'payment_id', label: 'Payment ID', isLink: true },
      { key: 'beneficiary', label: 'Beneficiary', isLink: true },
      { key: 'payment_method', label: 'Method', className: 'hidden sm:table-cell' },
      { key: 'processed_date', label: 'Processed Date', className: 'hidden md:table-cell' },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', payment_id: 'PAY-2026-041', sub_id: 'PAY-2026-041', beneficiary: 'Microsoft Enterprise', payment_method: 'Wire Transfer', processed_date: '2026-10-21', status: 'Completed' },
      { id: '2', payment_id: 'PAY-2026-040', sub_id: 'PAY-2026-040', beneficiary: 'AWS Cloud Services', payment_method: 'Direct Debit', processed_date: '2026-10-15', status: 'Completed' },
      { id: '3', payment_id: 'PAY-2026-039', sub_id: 'PAY-2026-039', beneficiary: 'Salesforce EMEA', payment_method: 'ACH Transfer', processed_date: '2026-10-10', status: 'In Progress' }
    ]
  },
  fin_contracts: {
    title: 'Contracts & Licenses',
    docType: 'Commercial Agreement',
    description: 'Vendor master agreements and commercial licensing terms.',
    columns: [
      { key: 'contract_id', label: 'Contract ID', isLink: true },
      { key: 'title', label: 'Agreement Title', isLink: true },
      { key: 'vendor', label: 'Vendor', className: 'hidden sm:table-cell' },
      { key: 'term_length', label: 'Terms', className: 'hidden md:table-cell' },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', contract_id: 'CTR-2026-01', sub_id: 'CTR-2026-01', title: 'Microsoft Enterprise Agreement (EA)', vendor: 'Microsoft', term_length: '36 Months', status: 'Active' },
      { id: '2', contract_id: 'CTR-2026-02', sub_id: 'CTR-2026-02', title: 'AWS Cloud Savings Plan', vendor: 'Amazon Web Services', term_length: '12 Months', status: 'Active' },
      { id: '3', contract_id: 'CTR-2026-03', sub_id: 'CTR-2026-03', title: 'ServiceNow ITSM Master Agreement', vendor: 'ServiceNow', term_length: '24 Months', status: 'Expiring' }
    ]
  },
  fin_purchase_orders: {
    title: 'Purchase Orders',
    docType: 'Purchase Order',
    description: 'Approved hardware and software requisition orders.',
    columns: [
      { key: 'po_id', label: 'PO Number', isLink: true },
      { key: 'description', label: 'Description', isLink: true },
      { key: 'amount', label: 'Amount' },
      { key: 'requestor', label: 'Requestor', className: 'hidden md:table-cell' },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', po_id: 'PO-2026-901', sub_id: 'PO-2026-901', description: '50x ThinkPad X1 Laptops for Engineering', amount: '$85,000', requestor: 'Ketan Patel', status: 'Approved' },
      { id: '2', po_id: 'PO-2026-902', sub_id: 'PO-2026-902', description: 'Dell PowerEdge Server Hardware Refresh', amount: '$42,000', requestor: 'Infra Lead', status: 'In Progress' }
    ]
  },
  fin_reports: {
    title: 'Financial Reports',
    docType: 'Financial Statement',
    description: 'Quarterly IT spend allocation and department cost center audits.',
    columns: [
      { key: 'report_id', label: 'Report ID', isLink: true },
      { key: 'report_title', label: 'Report Title', isLink: true },
      { key: 'period', label: 'Period', className: 'hidden sm:table-cell' },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', report_id: 'FIN-REP-Q3', sub_id: 'FIN-REP-Q3', report_title: 'Q3 IT Infrastructure Spend Audit', period: '2026 Q3', status: 'Verified' },
      { id: '2', report_id: 'FIN-REP-Q4', sub_id: 'FIN-REP-Q4', report_title: 'Q4 Software License Cost Breakdown', period: '2026 Q4', status: 'Pending' }
    ]
  },

  // HR
  hr_employees: {
    title: 'Employee Directory',
    docType: 'Employee Record',
    description: 'Master HR user database and department organization chart.',
    columns: [
      { key: 'emp_id', label: 'Employee ID', isLink: true },
      { key: 'full_name', label: 'Full Name', isLink: true },
      { key: 'department', label: 'Department', className: 'hidden sm:table-cell' },
      { key: 'job_title', label: 'Job Title', className: 'hidden md:table-cell' },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', emp_id: 'EMP-1001', sub_id: 'EMP-1001', full_name: 'Ananya Das', department: 'Engineering', job_title: 'Senior Product Manager', status: 'Active' },
      { id: '2', emp_id: 'EMP-1002', sub_id: 'EMP-1002', full_name: 'Imran Shaikh', department: 'IT Operations', job_title: 'Platform Engineer', status: 'Active' },
      { id: '3', emp_id: 'EMP-1003', sub_id: 'EMP-1003', full_name: 'Maya Chen', department: 'Product Design', job_title: 'UX Manager', status: 'Active' },
      { id: '4', emp_id: 'EMP-1004', sub_id: 'EMP-1004', full_name: 'Vikram Sethi', department: 'Operations', job_title: 'IT Analyst', status: 'Pending' },
      { id: '5', emp_id: 'EMP-1005', sub_id: 'EMP-1005', full_name: 'David Miller', department: 'Sales', job_title: 'Account Executive', status: 'Retired' }
    ]
  },
  hr_leave_approvals: {
    title: 'Leave Approvals',
    docType: 'Leave Request',
    description: 'Employee paid time off and medical absence workflow.',
    columns: [
      { key: 'request_id', label: 'Request ID', isLink: true },
      { key: 'employee', label: 'Employee', isLink: true },
      { key: 'leave_type', label: 'Type', className: 'hidden sm:table-cell' },
      { key: 'dates', label: 'Dates', className: 'hidden md:table-cell' },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', request_id: 'LVR-2026-01', sub_id: 'LVR-2026-01', employee: 'Maya Chen', leave_type: 'Annual Leave', dates: 'Nov 12 - Nov 16', status: 'Approved' },
      { id: '2', request_id: 'LVR-2026-02', sub_id: 'LVR-2026-02', employee: 'Imran Shaikh', leave_type: 'Medical Leave', dates: 'Nov 01 - Nov 03', status: 'Pending' }
    ]
  },
  hr_onboarding: {
    title: 'Onboarding Cases',
    docType: 'Onboarding Case',
    description: 'New hire IT provisioning and department orientation tasks.',
    columns: [
      { key: 'case_id', label: 'Case ID', isLink: true },
      { key: 'candidate_name', label: 'Candidate Name', isLink: true },
      { key: 'department', label: 'Department', className: 'hidden sm:table-cell' },
      { key: 'start_date', label: 'Start Date', className: 'hidden md:table-cell' },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', case_id: 'ONB-2026-11', sub_id: 'ONB-2026-11', candidate_name: 'Priya Sharma', department: 'Product Design', start_date: '2026-11-01', status: 'In Progress' },
      { id: '2', case_id: 'ONB-2026-12', sub_id: 'ONB-2026-12', candidate_name: 'Lucas Dupont', department: 'Engineering', start_date: '2026-11-15', status: 'Scheduled' }
    ]
  },
  hr_payroll: {
    title: 'Payroll Summaries',
    docType: 'Payroll Record',
    description: 'Monthly compensation logs and tax clearing receipts.',
    columns: [
      { key: 'pay_id', label: 'Payroll ID', isLink: true },
      { key: 'period', label: 'Pay Period', isLink: true },
      { key: 'disbursement', label: 'Disbursement', className: 'hidden sm:table-cell' },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', pay_id: 'PAY-2026-10', sub_id: 'PAY-2026-10', period: 'October 2026', disbursement: '$412,000', status: 'Completed' },
      { id: '2', pay_id: 'PAY-2026-11', sub_id: 'PAY-2026-11', period: 'November 2026', disbursement: 'Pending Run', status: 'Scheduled' }
    ]
  },

  // IT CMDB VIEWS
  it_assets: {
    title: 'IT Assets (CMDB)',
    docType: 'IT Asset',
    description: 'Hardware CMDB registry with dual-list Slashbucket column selection and horizontal forms.',
    columns: [
      { key: 'asset_name', label: 'Asset Name', isLink: true },
      { key: 'asset_type', label: 'Asset Type' },
      { key: 'assigned_to', label: 'Assigned To' },
      { key: 'assigned_to_source', label: 'Assigned To Source', className: 'hidden md:table-cell' },
      { key: 'compliance', label: 'Compliance', isStatus: true },
      { key: 'lifecycle_review', label: 'Lifecycle Review', className: 'hidden lg:table-cell' },
      { key: 'lifecycle_state', label: 'Lifecycle State', isStatus: true },
      { key: 'age', label: 'Age', className: 'hidden lg:table-cell' }
    ],
    rows: [
      { id: 'ITA-00601', asset_name: 'Lenovo ThinkPad X1 Carbon Gen 11 21HM004FUS', sub_id: 'ITA-00601', asset_type: 'Laptop', assigned_to: 'Syed Hashim', assigned_to_source: '• Manual', compliance: 'Compliant', lifecycle_review: 'Approved', lifecycle_state: 'In Stock', age: '1 w' },
      { id: 'ITA-00602', asset_name: 'Dell Latitude 5440 Core i7-1365U 32GB', sub_id: 'ITA-00602', asset_type: 'Laptop', assigned_to: 'Ananya Roy', assigned_to_source: '• Entra ID Sync', compliance: 'Compliant', lifecycle_review: 'Approved', lifecycle_state: 'In Repair', age: '4 d' },
      { id: 'ITA-00603', asset_name: 'Apple MacBook Pro 16" M3 Max 64GB 1TB', sub_id: 'ITA-00603', asset_type: 'Laptop', assigned_to: 'Vikram Sethi', assigned_to_source: '• Manual', compliance: 'Compliant', lifecycle_review: 'Approved', lifecycle_state: 'Pending Disposal', age: '6 d' },
      { id: 'ITA-00604', asset_name: 'Dell PowerEdge R750xs 2U Rack Server', sub_id: 'ITA-00604', asset_type: 'Server', assigned_to: 'Pooja Nair', assigned_to_source: '• Entra ID Sync', compliance: 'Compliant', lifecycle_review: 'Approved', lifecycle_state: 'Retired', age: '8 d' },
      { id: 'ITA-00605', asset_name: 'Dell wireless mouse 04WJ8P CN-04WJ8P-LO300', sub_id: 'ITA-00605', asset_type: 'Peripheral', assigned_to: 'Tajammul Farooq', assigned_to_source: '• Manual', compliance: 'Not Applicable', lifecycle_review: 'Approved', lifecycle_state: 'Deployed', age: '10 d' },
      { id: 'ITA-00606', asset_name: 'Apple iPhone 15 Pro Enterprise 256GB', sub_id: 'ITA-00606', asset_type: 'Mobile', assigned_to: 'Syed Hashim', assigned_to_source: '• Entra ID Sync', compliance: 'Compliant', lifecycle_review: 'Approved', lifecycle_state: 'In Stock', age: '12 d' },
      { id: 'ITA-00607', asset_name: 'Lenovo ThinkPad X1 Carbon Gen 11 #7', sub_id: 'ITA-00607', asset_type: 'Laptop', assigned_to: 'Imran Shaikh', assigned_to_source: '• Manual', compliance: 'Compliant', lifecycle_review: 'Approved', lifecycle_state: 'Deployed', age: '2 w' },
      { id: 'ITA-00608', asset_name: 'Dell Latitude 5440 Core i7-1365U 32GB #8', sub_id: 'ITA-00608', asset_type: 'Laptop', assigned_to: 'Maya Chen', assigned_to_source: '• Entra ID Sync', compliance: 'Compliant', lifecycle_review: 'Approved', lifecycle_state: 'Deployed', age: '3 w' },
      { id: 'ITA-00609', asset_name: 'Apple MacBook Pro 16" M3 Max 64GB 1TB #9', sub_id: 'ITA-00609', asset_type: 'Laptop', assigned_to: 'Kavita Menon', assigned_to_source: '• Manual', compliance: 'Compliant', lifecycle_review: 'Approved', lifecycle_state: 'Deployed', age: '1 m' },
      { id: 'ITA-00610', asset_name: 'Dell PowerEdge R750xs 2U Rack Server #10', sub_id: 'ITA-00610', asset_type: 'Server', assigned_to: 'Infra Support', assigned_to_source: '• CMDB Sync', compliance: 'Compliant', lifecycle_review: 'Approved', lifecycle_state: 'Deployed', age: '2 m' }
    ]
  },
  asset_events: {
    title: 'Asset Events',
    docType: 'Asset Event',
    description: 'Historical audit trail of asset transfers, maintenance checks, and custody changes.',
    columns: [
      { key: 'event_id', label: 'Event ID', isLink: true },
      { key: 'asset_id', label: 'Asset ID', className: 'hidden sm:table-cell' },
      { key: 'asset_name', label: 'Asset Name', isLink: true },
      { key: 'event_type', label: 'Event Type' },
      { key: 'initiated_by', label: 'Initiated By', className: 'hidden md:table-cell' },
      { key: 'timestamp', label: 'Timestamp', className: 'hidden lg:table-cell' },
      { key: 'event_details', label: 'Event Details', className: 'hidden xl:table-cell' },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', event_id: 'EVT-2024-0891', sub_id: 'EVT-2024-0891', asset_id: 'ITA-00605', asset_name: 'Lenovo ThinkPad X1 Carbon Gen 11', event_type: 'Transfer Custody', initiated_by: 'Syed Hashim', timestamp: '2024-10-21 09:15', event_details: 'Assigned to Ananya Roy (Design Dept)', status: 'Completed' },
      { id: '2', event_id: 'EVT-2024-0890', sub_id: 'EVT-2024-0890', asset_id: 'ITA-00606', asset_name: 'Dell Latitude 5440 Core i7', event_type: 'Audit Physical Scan', initiated_by: 'Ananya Roy', timestamp: '2024-10-20 14:30', event_details: 'Physical barcode scanned in Block B', status: 'Verified' },
      { id: '3', event_id: 'EVT-2024-0889', sub_id: 'EVT-2024-0889', asset_id: 'ITA-00607', asset_name: 'Apple MacBook Pro 16" M3', event_type: 'Repair Ticket Opened', initiated_by: 'Vikram Sethi', timestamp: '2024-10-19 11:20', event_details: 'Trackpad responsiveness diagnostic', status: 'In Repair' },
      { id: '4', event_id: 'EVT-2024-0888', sub_id: 'EVT-2024-0888', asset_id: 'ITA-00601', asset_name: 'Dell PowerEdge R750xs Server', event_type: 'Rack Installation', initiated_by: 'Tajammul Farooq', timestamp: '2024-10-18 16:45', event_details: 'Installed in Server Room Rack 4', status: 'Completed' },
      { id: '5', event_id: 'EVT-2024-0887', sub_id: 'EVT-2024-0887', asset_id: 'ITA-00608', asset_name: 'Cisco Meraki MX85 Security Appliance', event_type: 'Firmware Update', initiated_by: 'Network Ops', timestamp: '2024-10-17 22:00', event_details: 'Firmware updated to v17.9.4', status: 'Completed' }
    ]
  },
  warranty_expiring: {
    title: 'Warranty Expiring',
    docType: 'Warranty Report',
    description: 'Hardware equipment with manufacturer or OEM warranty ending within the next 90 days.',
    summaryCard: {
      title: 'Expiring in 30 days',
      value: 8,
      subtitle: 'Critical attention required for OEM renewals',
      tone: 'amber',
      status: 'upcoming'
    },
    columns: [
      { key: 'asset_id', label: 'Asset ID', isLink: true },
      { key: 'asset_name', label: 'Asset Name', isLink: true },
      { key: 'manufacturer', label: 'Manufacturer', className: 'hidden sm:table-cell' },
      { key: 'serial_no', label: 'Serial No', className: 'hidden md:table-cell' },
      { key: 'warranty_end', label: 'Warranty End', className: 'hidden lg:table-cell' },
      { key: 'days_left', label: 'Days Left' },
      { key: 'support_vendor', label: 'Support Vendor', className: 'hidden lg:table-cell' },
      { key: 'action_status', label: 'Action Status', isStatus: true }
    ],
    rows: [
      { id: '1', asset_id: 'ITA-00512', sub_id: 'ITA-00512', asset_name: 'Dell Latitude 7420 Core i7', manufacturer: 'Dell', serial_no: 'SN-DEL-992101', warranty_end: '2024-11-10', days_left: '14 days', support_vendor: 'Dell ProSupport', action_status: 'Renewal Pending' },
      { id: '2', asset_id: 'ITA-00518', sub_id: 'ITA-00518', asset_name: 'Lenovo ThinkPad T14 Gen 2', manufacturer: 'Lenovo', serial_no: 'SN-LEN-881240', warranty_end: '2024-11-16', days_left: '20 days', support_vendor: 'Lenovo Premier', action_status: 'Quote Received' }
    ]
  },
  physical_audit_due: {
    title: 'Physical Audit Due',
    docType: 'Audit Schedule',
    description: 'Hardware assets scheduled for physical barcode verification and inventory scan.',
    summaryCard: {
      title: 'Audits Overdue',
      value: 12,
      subtitle: 'Barcode verification and location check required',
      tone: 'blue',
      status: 'action'
    },
    columns: [
      { key: 'asset_id', label: 'Asset ID', isLink: true },
      { key: 'asset_name', label: 'Asset Name', isLink: true },
      { key: 'last_audit_date', label: 'Last Audit Date', className: 'hidden md:table-cell' },
      { key: 'audit_location', label: 'Audit Location', className: 'hidden sm:table-cell' },
      { key: 'auditor', label: 'Auditor', className: 'hidden lg:table-cell' },
      { key: 'status', label: 'Status', isStatus: true },
      { key: 'due_date', label: 'Due Date', className: 'hidden lg:table-cell' }
    ],
    rows: [
      { id: '1', asset_id: 'AUD-2026-11', sub_id: 'AUD-2026-11', asset_name: 'Cisco Catalyst Switch 9300', last_audit_date: '2025-10-15', audit_location: 'Building A - Rack 04', auditor: 'NetSec Team', status: 'Overdue', due_date: '2026-10-15' },
      { id: '2', asset_id: 'AUD-2026-12', sub_id: 'AUD-2026-12', asset_name: 'Poly Studio Video Bar', last_audit_date: '2025-11-01', audit_location: 'Conference Room 3B', auditor: 'AV Support', status: 'Due Today', due_date: '2026-10-27' }
    ]
  },
  software_licenses: {
    title: 'Software Licenses',
    docType: 'Software License',
    description: 'Software entitlement database, key allocations, and active subscription seats.',
    columns: [
      { key: 'license_id', label: 'License ID', isLink: true },
      { key: 'software_name', label: 'Software / License Name', isLink: true },
      { key: 'type', label: 'Type', className: 'hidden sm:table-cell' },
      { key: 'status', label: 'Status', isStatus: true },
      { key: 'expiry_date', label: 'Expiry / Renewal Date', className: 'hidden md:table-cell' },
      { key: 'portal_admin', label: 'Portal Admin', className: 'hidden lg:table-cell' }
    ],
    rows: [
      { id: '1', license_id: 'LIC-00452', sub_id: 'LIC-00452', software_name: 'Microsoft 365 E3', type: 'Per User Subscription', status: 'Active', expiry_date: '2027-03-14', portal_admin: 'Syed Hashim' },
      { id: '2', license_id: 'LIC-00451', sub_id: 'LIC-00451', software_name: 'Adobe Creative Cloud', type: 'Named User Suite', status: 'Expiring', expiry_date: '2026-11-29', portal_admin: 'Maya Chen' },
      { id: '3', license_id: 'LIC-00450', sub_id: 'LIC-00450', software_name: 'Zoom Pro Enterprise', type: 'Shared Host Tier', status: 'Active', expiry_date: '2027-01-16', portal_admin: 'Support Ops' },
      { id: '4', license_id: 'LIC-00449', sub_id: 'LIC-00449', software_name: 'ServiceNow ITSM Pro', type: 'Fulfillers Seat', status: 'Expired', expiry_date: '2026-10-15', portal_admin: 'IT Ops Lead' }
    ]
  },
  license_compliance: {
    title: 'License Compliance',
    docType: 'Compliance Record',
    description: 'Auditing entitled seat counts against actual deployed installations in the organization.',
    summaryCard: {
      title: 'Non-compliant suites',
      value: 3,
      subtitle: 'True-up allocation needed before quarterly audit',
      tone: 'amber',
      status: 'upcoming'
    },
    columns: [
      { key: 'license_id', label: 'License ID', isLink: true },
      { key: 'software_name', label: 'Software Name', isLink: true },
      { key: 'allocated_seats', label: 'Allocated Seats', className: 'hidden sm:table-cell' },
      { key: 'used_seats', label: 'Used Seats', className: 'hidden sm:table-cell' },
      { key: 'compliance_status', label: 'Compliance Status', isStatus: true },
      { key: 'action_required', label: 'Action Required', className: 'hidden md:table-cell' }
    ],
    rows: [
      { id: '1', license_id: 'CMP-LIC-01', sub_id: 'CMP-LIC-01', software_name: 'Microsoft 365 E5 Suite', allocated_seats: '500', used_seats: '542', compliance_status: 'Overallocated', action_required: 'True-Up Payment (+42)' },
      { id: '2', license_id: 'CMP-LIC-02', sub_id: 'CMP-LIC-02', software_name: 'Adobe Creative Cloud Enterprise', allocated_seats: '45', used_seats: '42', compliance_status: 'Compliant', action_required: 'None (Buffer +3)' }
    ]
  },
  saas_renewal_watch: {
    title: 'SaaS Renewal Watch',
    docType: 'SaaS Watchlist',
    description: 'Tracking upcoming SaaS contract renewals, pricing review terms, and cancellation deadlines.',
    columns: [
      { key: 'app_id', label: 'Record ID', isLink: true },
      { key: 'app_name', label: 'Application Name', isLink: true },
      { key: 'subscription_tier', label: 'Subscription Tier', className: 'hidden sm:table-cell' },
      { key: 'business_owner', label: 'Business Owner', className: 'hidden md:table-cell' },
      { key: 'status', label: 'Renewal Status', isStatus: true }
    ],
    rows: [
      { id: '1', app_id: 'SaaS-001', sub_id: 'SaaS-001', app_name: 'Salesforce Enterprise Cloud', subscription_tier: 'Unlimited Plan', business_owner: 'Sales Ops', status: 'In Negotiation' },
      { id: '2', app_id: 'SaaS-002', sub_id: 'SaaS-002', app_name: 'Slack Business+ Workspace', subscription_tier: 'Enterprise Grid', business_owner: 'Internal Comms', status: 'Approved' }
    ]
  },
  license_expiry_calendar: {
    title: 'License Expiry Calendar',
    docType: 'Expiry Calendar',
    description: 'Chronological timeline of software vendor maintenance and agreement end dates.',
    columns: [
      { key: 'vendor_id', label: 'Agreement ID', isLink: true },
      { key: 'vendor_product', label: 'Vendor Product', isLink: true },
      { key: 'expiry_date', label: 'Expiry Date', className: 'hidden sm:table-cell' },
      { key: 'status', label: 'Urgency', isStatus: true }
    ],
    rows: [
      { id: '1', vendor_id: 'EXP-2026-01', sub_id: 'EXP-2026-01', vendor_product: 'Atlassian Jira Cloud Enterprise', expiry_date: '2026-11-20', status: 'Immediate Action' },
      { id: '2', vendor_id: 'EXP-2026-02', sub_id: 'EXP-2026-02', vendor_product: 'GitHub Enterprise Server', expiry_date: '2026-12-15', status: 'Upcoming' }
    ]
  },
  cost_analysis: {
    title: 'Cost Analysis',
    docType: 'Cost Summary',
    description: 'Financial optimization breakdown of software licenses, recurring seats, and unallocated budget.',
    columns: [
      { key: 'cost_id', label: 'Analysis ID', isLink: true },
      { key: 'software_title', label: 'Software Title', isLink: true },
      { key: 'annual_spend', label: 'Annual Spend', className: 'hidden sm:table-cell' },
      { key: 'status', label: 'Optimization Status', isStatus: true }
    ],
    rows: [
      { id: '1', cost_id: 'CST-2026-01', sub_id: 'CST-2026-01', software_title: 'Microsoft 365 E5 Suite', annual_spend: '$142,000 / yr', status: 'Compliant' },
      { id: '2', cost_id: 'CST-2026-02', sub_id: 'CST-2026-02', software_title: 'Salesforce CRM Licenses', annual_spend: '$98,500 / yr', status: 'Action Required' }
    ]
  },
  entra_users: {
    title: 'Entra Users',
    docType: 'Directory User',
    description: 'Entra ID user directory entries, authentication methods, and assigned SKUs.',
    columns: [
      { key: 'account_upn', label: 'Account (UPN)', isLink: true },
      { key: 'display_name', label: 'Display Name', isLink: true },
      { key: 'department', label: 'Department', className: 'hidden sm:table-cell' },
      { key: 'job_title', label: 'Job Title', className: 'hidden md:table-cell' },
      { key: 'mfa_posture', label: 'MFA Posture', className: 'hidden lg:table-cell' },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', account_upn: 'ananya.das@company.com', sub_id: 'UPN-DAS', display_name: 'Ananya Das', department: 'Engineering', job_title: 'Senior Product Manager', mfa_posture: 'FIDO2 Hardware', status: 'Active' },
      { id: '2', account_upn: 'imran.shaikh@company.com', sub_id: 'UPN-SHAIKH', display_name: 'Imran Shaikh', department: 'IT Operations', job_title: 'Platform Engineer', mfa_posture: 'Authenticator App', status: 'Active' }
    ]
  },
  entra_groups: {
    title: 'Entra Groups',
    docType: 'Security Group',
    description: 'Security groups, distribution lists, and Microsoft 365 collaborative teams in Entra ID.',
    columns: [
      { key: 'group_id', label: 'Group ID', isLink: true },
      { key: 'group_name', label: 'Group Name', isLink: true },
      { key: 'group_type', label: 'Group Type', className: 'hidden sm:table-cell' },
      { key: 'status', label: 'Security Level', isStatus: true }
    ],
    rows: [
      { id: '1', group_id: 'GRP-ENT-01', sub_id: 'GRP-ENT-01', group_name: 'SecOps-Admins', group_type: 'Security Group', status: 'Critical' },
      { id: '2', group_id: 'GRP-ENT-02', sub_id: 'GRP-ENT-02', group_name: 'IT-Helpdesk-L2', group_type: 'Security Group', status: 'In Repair' }
    ]
  },
  directory_roles: {
    title: 'Directory Roles',
    docType: 'Directory Role',
    description: 'Administrative directory role assignments and privileged access governance.',
    columns: [
      { key: 'role_id', label: 'Role ID', isLink: true },
      { key: 'role_name', label: 'Role Name', isLink: true },
      { key: 'permission_level', label: 'Permission Level', className: 'hidden sm:table-cell' },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', role_id: 'ROL-DIR-01', sub_id: 'ROL-DIR-01', role_name: 'Global Administrator', permission_level: 'Critical (P1)', status: 'Quarterly Audit' },
      { id: '2', role_id: 'ROL-DIR-02', sub_id: 'ROL-DIR-02', role_name: 'User Administrator', permission_level: 'High (P2)', status: 'Compliant' }
    ]
  },
  license_skus: {
    title: 'License SKUs',
    docType: 'License SKU',
    description: 'Microsoft 365 and cloud vendor stock keeping units (SKUs) available in tenant.',
    columns: [
      { key: 'sku_id', label: 'SKU ID', isLink: true },
      { key: 'sku_name', label: 'SKU Identifier', isLink: true },
      { key: 'available_seats', label: 'Available Seats', className: 'hidden sm:table-cell' },
      { key: 'status', label: 'Stock Status', isStatus: true }
    ],
    rows: [
      { id: '1', sku_id: 'SKU-MS-01', sub_id: 'SKU-MS-01', sku_name: 'SPE_E3 (Microsoft 365 E3)', available_seats: '12 Available', status: 'In Stock' },
      { id: '2', sku_id: 'SKU-MS-02', sub_id: 'SKU-MS-02', sku_name: 'AAD_PREMIUM_P2 (Entra ID P2)', available_seats: '2 Available', status: 'Expiring' }
    ]
  },
  portal_access: {
    title: 'Portal Access',
    docType: 'Portal Record',
    description: 'Single sign-on entry points and cloud admin portal access permissions.',
    columns: [
      { key: 'portal_id', label: 'Portal ID', isLink: true },
      { key: 'portal_name', label: 'Portal Name', isLink: true },
      { key: 'auth_method', label: 'Auth Method', className: 'hidden sm:table-cell' },
      { key: 'status', label: 'Security Approval', isStatus: true }
    ],
    rows: [
      { id: '1', portal_id: 'PRT-01', sub_id: 'PRT-01', portal_name: 'Azure Management Portal', auth_method: 'SAML 2.0 + MFA', status: 'Approved' },
      { id: '2', portal_id: 'PRT-02', sub_id: 'PRT-02', portal_name: 'AWS Control Tower', auth_method: 'SSO Federation', status: 'Approved' }
    ]
  },
  compliance_reports: {
    title: 'Compliance Reports',
    docType: 'Compliance Report',
    description: 'Internal and external regulatory audit evidence reports.',
    columns: [
      { key: 'report_id', label: 'Report ID', isLink: true },
      { key: 'report_name', label: 'Report Name', isLink: true },
      { key: 'category', label: 'Category', className: 'hidden sm:table-cell' },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', report_id: 'CMP-2026-Q4', sub_id: 'CMP-2026-Q4', report_name: 'Quarterly Endpoint Compliance', category: 'ISO 27001 / Endpoint', status: 'Healthy' },
      { id: '2', report_id: 'CMP-2026-AR', sub_id: 'CMP-2026-AR', report_name: 'Access Review Audit', category: 'SOC 2 Type II / Identity', status: 'Flagged' }
    ]
  },
  security_audit: {
    title: 'Security Audit',
    docType: 'Security Finding',
    description: 'Vulnerability assessment and Intune security baseline alignment logs.',
    columns: [
      { key: 'audit_id', label: 'Audit ID', isLink: true },
      { key: 'target_system', label: 'Target System', isLink: true },
      { key: 'status', label: 'Audit Result', isStatus: true }
    ],
    rows: [
      { id: '1', audit_id: 'AUD-SEC-01', sub_id: 'AUD-SEC-01', target_system: 'Endpoint Intune Security Baseline', status: 'Verified' },
      { id: '2', audit_id: 'AUD-SEC-02', sub_id: 'AUD-SEC-02', target_system: 'Cloud Infrastructure IAM Audit', status: 'Verified' }
    ]
  },
  incident_log: {
    title: 'Incident Log',
    docType: 'Security Incident',
    description: 'Security operations center (SOC) triage, threat alerts, and incident tracking.',
    columns: [
      { key: 'incident_id', label: 'Incident ID', isLink: true },
      { key: 'incident_title', label: 'Incident Title', isLink: true },
      { key: 'impact_area', label: 'Impact Area', className: 'hidden sm:table-cell' },
      { key: 'status', label: 'Severity', isStatus: true }
    ],
    rows: [
      { id: '1', incident_id: 'INC-2026-401', sub_id: 'INC-2026-401', incident_title: 'Conditional Access Policy Bypass Attempt', impact_area: 'Identity Protection', status: 'Critical' },
      { id: '2', incident_id: 'INC-2026-402', sub_id: 'INC-2026-402', incident_title: 'Unflagged USB Storage Mass Read', impact_area: 'DLP Endpoint', status: 'In Repair' }
    ]
  },
  policy_documents: {
    title: 'Policy Documents',
    docType: 'Policy Document',
    description: 'Organizational IT security standards, compliance governance, and operating procedures.',
    columns: [
      { key: 'doc_id', label: 'Document ID', isLink: true },
      { key: 'document_title', label: 'Document Title', isLink: true },
      { key: 'domain', label: 'Domain', className: 'hidden sm:table-cell' },
      { key: 'status', label: 'Governance State', isStatus: true }
    ],
    rows: [
      { id: '1', doc_id: 'POL-2026-01', sub_id: 'POL-2026-01', document_title: 'Acceptable Use Policy v4.2', domain: 'IT Governance', status: 'Active' },
      { id: '2', doc_id: 'POL-2026-02', sub_id: 'POL-2026-02', document_title: 'Password & Passkey Standard', domain: 'Identity & Access', status: 'Active' }
    ]
  },

  // SECURITY
  sec_alerts: {
    title: 'Security Alerts',
    docType: 'SOC Alert',
    description: 'Real-time threat monitoring and conditional access anomalies.',
    columns: [
      { key: 'alert_id', label: 'Alert ID', isLink: true },
      { key: 'threat_name', label: 'Threat Description', isLink: true },
      { key: 'severity', label: 'Severity', isStatus: true }
    ],
    rows: [
      { id: '1', alert_id: 'ALT-2026-101', sub_id: 'ALT-2026-101', threat_name: 'Impossible Travel Login Detected', severity: 'Critical' },
      { id: '2', alert_id: 'ALT-2026-102', sub_id: 'ALT-2026-102', threat_name: 'Multiple Failed Root Login Attempts', severity: 'High Risk' }
    ]
  },
  sec_threat_log: {
    title: 'Threat Log',
    docType: 'Threat Telemetry',
    description: 'Perimeter firewall and Endpoint Protection (EDR) telemetry.',
    columns: [
      { key: 'log_id', label: 'Log ID', isLink: true },
      { key: 'source_ip', label: 'Source IP', isLink: true },
      { key: 'action_taken', label: 'Action Taken', isStatus: true }
    ],
    rows: [
      { id: '1', log_id: 'TRT-8012', sub_id: 'TRT-8012', source_ip: '198.51.100.42', action_taken: 'Active' },
      { id: '2', log_id: 'TRT-8013', sub_id: 'TRT-8013', source_ip: '203.0.113.19', action_taken: 'In Repair' }
    ]
  },
  sec_vulnerabilities: {
    title: 'Vulnerability Scan',
    docType: 'CVE Assessment',
    description: 'Automated patch assessment and zero-day exposure tracking.',
    columns: [
      { key: 'cve_id', label: 'CVE ID', isLink: true },
      { key: 'affected_system', label: 'Affected System', isLink: true },
      { key: 'status', label: 'Patch Status', isStatus: true }
    ],
    rows: [
      { id: '1', cve_id: 'CVE-2026-3011', sub_id: 'CVE-2026-3011', affected_system: 'Linux Core Gateway 01', status: 'Action Required' },
      { id: '2', cve_id: 'CVE-2026-1049', sub_id: 'CVE-2026-1049', affected_system: 'Windows Workstations Build 22H2', status: 'In Progress' }
    ]
  },
  sec_access_reviews: {
    title: 'Access Reviews',
    docType: 'Access Review Case',
    description: 'Quarterly privilege access audits and admin entitlement verification.',
    columns: [
      { key: 'review_id', label: 'Review ID', isLink: true },
      { key: 'scope', label: 'Review Scope', isLink: true },
      { key: 'status', label: 'Audit Status', isStatus: true }
    ],
    rows: [
      { id: '1', review_id: 'ACR-2026-Q4', sub_id: 'ACR-2026-Q4', scope: 'Global Admin Entra ID Scope', status: 'In Progress' },
      { id: '2', review_id: 'ACR-2026-Q3', sub_id: 'ACR-2026-Q3', scope: 'AWS Root Account Privileges', status: 'Verified' }
    ]
  },

  // HELPDESK
  help_open_tickets: {
    title: 'Open Tickets',
    docType: 'Helpdesk Ticket',
    description: 'Service desk incident queue and employee support tickets.',
    columns: [
      { key: 'ticket_id', label: 'Ticket ID', isLink: true },
      { key: 'subject', label: 'Subject', isLink: true },
      { key: 'requester', label: 'Requester', className: 'hidden sm:table-cell' },
      { key: 'priority', label: 'Priority', isStatus: true }
    ],
    rows: [
      { id: '1', ticket_id: 'INC-2026-091', sub_id: 'INC-2026-091', subject: 'Trackpad unresponsive after Windows Update', requester: 'Vikram Sethi', priority: 'High Risk' },
      { id: '2', ticket_id: 'INC-2026-092', sub_id: 'INC-2026-092', subject: 'M365 License activation error on new laptop', requester: 'Ananya Roy', priority: 'In Progress' },
      { id: '3', ticket_id: 'INC-2026-093', sub_id: 'INC-2026-093', subject: 'VPN certificate expired for remote floor', requester: 'Rahul Verma', priority: 'Critical' }
    ]
  },
  help_assigned_to_me: {
    title: 'Assigned to Me',
    docType: 'Assigned Ticket',
    description: 'Personal active incident queue for logged in agent.',
    columns: [
      { key: 'ticket_id', label: 'Ticket ID', isLink: true },
      { key: 'subject', label: 'Subject', isLink: true },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', ticket_id: 'INC-2026-088', sub_id: 'INC-2026-088', subject: 'MacBook M3 USB-C display port flickering', status: 'In Progress' },
      { id: '2', ticket_id: 'INC-2026-084', sub_id: 'INC-2026-084', subject: 'Provision Entra ID account for new designer', status: 'Active' }
    ]
  },
  help_sla_breaches: {
    title: 'SLA Breaches',
    docType: 'SLA Exception',
    description: 'Tickets exceeding target resolution timeframes.',
    columns: [
      { key: 'ticket_id', label: 'Ticket ID', isLink: true },
      { key: 'subject', label: 'Subject', isLink: true },
      { key: 'status', label: 'SLA State', isStatus: true }
    ],
    rows: [
      { id: '1', ticket_id: 'INC-2026-012', sub_id: 'INC-2026-012', subject: 'Datacenter PDU power supply alert', status: 'Overdue' }
    ]
  },
  help_kb_articles: {
    title: 'Knowledge Base',
    docType: 'KB Document',
    description: 'IT helpdesk self-service support documentation.',
    columns: [
      { key: 'article_id', label: 'Article ID', isLink: true },
      { key: 'title', label: 'Article Title', isLink: true },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', article_id: 'KB-1001', sub_id: 'KB-1001', title: 'How to enroll mobile devices in Intune MDM', status: 'Verified' },
      { id: '2', article_id: 'KB-1002', sub_id: 'KB-1002', title: 'Configuring FIDO2 Security Passkeys', status: 'Verified' }
    ]
  },

  // MARKETING & SEO
  mkt_campaigns: {
    title: 'Marketing Campaigns',
    docType: 'Marketing Campaign',
    description: 'Enterprise brand campaigns and digital launch tracking.',
    columns: [
      { key: 'camp_id', label: 'Campaign ID', isLink: true },
      { key: 'title', label: 'Campaign Name', isLink: true },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', camp_id: 'CMP-2026-01', sub_id: 'CMP-2026-01', title: 'Q4 Enterprise Cloud Product Launch', status: 'Active' },
      { id: '2', camp_id: 'CMP-2026-02', sub_id: 'CMP-2026-02', title: 'Global DevSecOps Webinar Series', status: 'In Progress' }
    ]
  },
  mkt_seo_audit: {
    title: 'SEO Audit',
    docType: 'SEO Report',
    description: 'Organic search performance and site health diagnostics.',
    columns: [
      { key: 'audit_id', label: 'Audit ID', isLink: true },
      { key: 'domain', label: 'Domain Scope', isLink: true },
      { key: 'status', label: 'Health Score', isStatus: true }
    ],
    rows: [
      { id: '1', audit_id: 'SEO-2026-Q4', sub_id: 'SEO-2026-Q4', domain: 'proficientnow.com', status: 'Verified' }
    ]
  },
  mkt_social_channels: {
    title: 'Social Channels',
    docType: 'Social Channel',
    description: 'Corporate LinkedIn and YouTube communication portals.',
    columns: [
      { key: 'channel_id', label: 'Channel ID', isLink: true },
      { key: 'platform', label: 'Platform', isLink: true },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', channel_id: 'SOC-01', sub_id: 'SOC-01', platform: 'LinkedIn Corporate Page', status: 'Active' }
    ]
  },
  mkt_ad_spend: {
    title: 'Ad Spend',
    docType: 'Ad Spend Record',
    description: 'Monthly paid search and social campaign allocation.',
    columns: [
      { key: 'spend_id', label: 'Record ID', isLink: true },
      { key: 'network', label: 'Ad Network', isLink: true },
      { key: 'status', label: 'Budget State', isStatus: true }
    ],
    rows: [
      { id: '1', spend_id: 'SPD-2026-10', sub_id: 'SPD-2026-10', network: 'Google Search Ads', status: 'Verified' }
    ]
  },

  // WIKI
  wiki_articles: {
    title: 'Wiki Articles',
    docType: 'Wiki Article',
    description: 'Internal documentation and engineering specifications.',
    columns: [
      { key: 'doc_id', label: 'Doc ID', isLink: true },
      { key: 'title', label: 'Article Title', isLink: true },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', doc_id: 'WKI-2026-01', sub_id: 'WKI-2026-01', title: 'Enterprise CMDB Architecture Overview', status: 'Verified' },
      { id: '2', doc_id: 'WKI-2026-02', sub_id: 'WKI-2026-02', title: 'Slashbucket Customizer Integration Guide', status: 'Verified' }
    ]
  },
  wiki_sops: {
    title: 'Standard Operating Procedures (SOPs)',
    docType: 'Standard Procedure',
    description: 'Formal operational guidelines and compliance runbooks.',
    columns: [
      { key: 'sop_id', label: 'SOP ID', isLink: true },
      { key: 'title', label: 'Procedure Title', isLink: true },
      { key: 'status', label: 'Approval Status', isStatus: true }
    ],
    rows: [
      { id: '1', sop_id: 'SOP-2026-10', sub_id: 'SOP-2026-10', title: 'Offboarding Employee Software Reclamation', status: 'Verified' }
    ]
  },
  wiki_system_manuals: {
    title: 'System Manuals',
    docType: 'System Manual',
    description: 'Infrastructure and network hardware installation guides.',
    columns: [
      { key: 'manual_id', label: 'Manual ID', isLink: true },
      { key: 'title', label: 'Manual Title', isLink: true },
      { key: 'status', label: 'Status', isStatus: true }
    ],
    rows: [
      { id: '1', manual_id: 'MNL-2026-04', sub_id: 'MNL-2026-04', title: 'Cisco Meraki MX85 Deployment Manual', status: 'Verified' }
    ]
  },
  wiki_release_notes: {
    title: 'Release Notes',
    docType: 'Release Log',
    description: 'Version history and platform changelogs.',
    columns: [
      { key: 'release_id', label: 'Release ID', isLink: true },
      { key: 'title', label: 'Release Title', isLink: true },
      { key: 'status', label: 'Deployment State', isStatus: true }
    ],
    rows: [
      { id: '1', release_id: 'REL-2026-v15.2', sub_id: 'REL-2026-v15.2', title: 'Next Experience Tabbed Form Layout Upgrade', status: 'Verified' }
    ]
  }
};

// Apply expanded dataset overrides for IT tables
Object.keys(expandedItTables).forEach((key) => {
  if (tableViews[key as keyof typeof tableViews]) {
    tableViews[key as keyof typeof tableViews] = {
      ...tableViews[key as keyof typeof tableViews],
      ...expandedItTables[key]
    } as TableDefinition;
  }
});

export function StatusBadge({ value }: { value: string | undefined }) {
  if (!value) {
    return <StatusPill label="—" tone="neutral" />;
  }
  return <StatusPill label={String(value)} tone={toneFor(String(value))} />;
}

function UniversalWorkspaceTable({
  definition,
  onRowClick
}: {
  definition: TableDefinition;
  onRowClick?: (row: TableRowData) => void;
}) {
  const { columns, rows, summaryCard } = definition;
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Show a MAXIMUM of 6 columns by default per design plan
  const visibleColumns = useMemo(() => columns.slice(0, 6), [columns]);

  const filteredRows = useMemo(() => {
    if (!searchQuery.trim()) return rows;
    const q = searchQuery.toLowerCase();
    return rows.filter((row) =>
      Object.values(row).some((val) => String(val).toLowerCase().includes(q))
    );
  }, [rows, searchQuery]);

  const allSelected = filteredRows.length > 0 && filteredRows.every((r) => selectedIds.has(r.id));

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredRows.map((r) => r.id)));
    }
  };

  const toggleSelectRow = (id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelectedIds(next);
  };

  return (
    <div className="space-y-4">
      {/* Optional Summary Metric Strip */}
      {summaryCard && <TableSummaryStrip card={summaryCard} />}

      {/* Table Container */}
      <div className="border border-[#E5E7EB] rounded-[10px] overflow-hidden bg-white">
        {/* Single-line Filter Bar */}
        <div className="px-4 py-3 border-b border-[#E5E7EB] bg-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-[#475569] absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Filter records..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-[36px] pl-9 pr-3 text-[14px] text-[#0F172A] placeholder-[#475569] bg-white border border-[#E5E7EB] rounded-[6px] w-72 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40"
              />
            </div>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-[14px] font-medium text-[#1D4ED8] hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40"
              >
                Clear
              </button>
            )}
          </div>
          <div className="text-[14px] text-[#475569]">
            Showing 1–{filteredRows.length} of {rows.length}
          </div>
        </div>

        {/* Overflow Table Container */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="h-[40px] bg-[#F6F7F9] border-b border-[#E5E7EB] text-[12px] font-semibold text-[#475569]">
                <th className="w-[36px] px-3 text-center text-[#475569] font-normal">#</th>
                <th className="w-[36px] px-3 text-center">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleSelectAll}
                    aria-label="Select all rows"
                    className="h-4 w-4 rounded-[6px] border-[#E5E7EB] text-[#1D4ED8] focus:ring-[#1D4ED8] cursor-pointer"
                  />
                </th>
                {visibleColumns.map((col) => (
                  <th key={col.key} className={`px-4 text-left whitespace-nowrap ${col.className ?? ''}`}>
                    {toSentenceCase(col.label)}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E5E7EB]">
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={visibleColumns.length + 2} className="px-4 py-8 text-center text-[14px] text-[#475569]">
                    No matching records found.
                  </td>
                </tr>
              ) : (
                filteredRows.map((row, index) => {
                  const isSelected = selectedIds.has(row.id);

                  return (
                    <tr
                      key={`${row.id}-${index}`}
                      className={`h-[48px] border-b border-[#E5E7EB] transition-colors ${
                        isSelected ? 'bg-[#F6F7F9]' : 'bg-white hover:bg-[#F6F7F9]'
                      }`}
                    >
                      <td className="w-[36px] px-3 text-center text-[12px] text-[#475569] font-normal">
                        {index + 1}
                      </td>

                      <td className="w-[36px] px-3 text-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelectRow(row.id)}
                          aria-label={`Select row ${row.id}`}
                          className="h-4 w-4 rounded-[6px] border-[#E5E7EB] text-[#1D4ED8] focus:ring-[#1D4ED8] cursor-pointer"
                        />
                      </td>

                      {visibleColumns.map((col, colIdx) => {
                        const cellValue = row[col.key] ?? '—';
                        const isFirstDataCol = colIdx === 0;

                        if (isFirstDataCol || col.isLink) {
                          return (
                            <td key={col.key} className={`px-4 text-[14px] text-[#0F172A] leading-[20px] truncate max-w-[280px] ${col.className ?? ''}`} title={String(cellValue)}>
                              <a
                                href="#"
                                onClick={(e) => {
                                  e.preventDefault();
                                  if (onRowClick) onRowClick(row);
                                }}
                                className="text-[#1D4ED8] font-medium hover:underline cursor-pointer transition-colors truncate block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40"
                              >
                                {cellValue}
                              </a>
                            </td>
                          );
                        }

                        if (col.isStatus || col.key.includes('status') || col.key.includes('severity') || col.key.includes('action') || col.key.includes('compliance')) {
                          return (
                            <td key={col.key} className={`px-4 text-[14px] whitespace-nowrap ${col.className ?? ''}`}>
                              <StatusBadge value={cellValue} />
                            </td>
                          );
                        }

                        return (
                          <td key={col.key} className={`px-4 text-[14px] text-[#0F172A] leading-[20px] whitespace-nowrap truncate max-w-[240px] ${col.className ?? ''}`} title={String(cellValue)}>
                            {cellValue}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="px-4 py-3 border-t border-[#E5E7EB] bg-white flex items-center justify-between text-[14px] text-[#475569]">
          <div>
            Showing 1–{filteredRows.length} of {rows.length}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled
              className="h-[36px] px-3 rounded-[6px] border border-[#E5E7EB] bg-[#F6F7F9] text-[#475569] text-[14px] font-medium cursor-not-allowed opacity-60"
            >
              Previous
            </button>
            <button
              type="button"
              disabled
              className="h-[36px] px-3 rounded-[6px] border border-[#E5E7EB] bg-[#F6F7F9] text-[#475569] text-[14px] font-medium cursor-not-allowed opacity-60"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Slash Bucket Modal with Drag & Drop Support
function SlashBucketModal({
  isOpen,
  onClose,
  allColumns,
  currentColumns,
  onSave
}: {
  isOpen: boolean;
  onClose: () => void;
  allColumns: ColumnConfig[];
  currentColumns: ColumnConfig[];
  onSave: (newCols: ColumnConfig[]) => void;
}) {
  const [selectedKeys, setSelected] = useState<ColumnConfig[]>(currentColumns);
  const [availableKeys, setAvailable] = useState<ColumnConfig[]>(
    allColumns.filter((col) => !currentColumns.some((c) => c.key === col.key))
  );

  const [activeAvailable, setActiveAvailable] = useState<string[]>([]);
  const [activeSelected, setActiveSelected] = useState<string[]>([]);

  if (!isOpen) return null;

  const handleAdd = () => {
    const toMove = availableKeys.filter((col) => activeAvailable.includes(col.key));
    setSelected([...selectedKeys, ...toMove]);
    setAvailable(availableKeys.filter((col) => !activeAvailable.includes(col.key)));
    setActiveAvailable([]);
  };

  const handleRemove = () => {
    const toMove = selectedKeys.filter((col) => activeSelected.includes(col.key));
    setAvailable([...availableKeys, ...toMove]);
    setSelected(selectedKeys.filter((col) => !activeSelected.includes(col.key)));
    setActiveSelected([]);
  };

  const handleMoveUp = () => {
    const idxs = selectedKeys
      .map((col, i) => (activeSelected.includes(col.key) ? i : -1))
      .filter((i) => i > 0);
    if (idxs.length === 0) return;
    const newCols = [...selectedKeys];
    idxs.forEach((i) => {
      const temp = newCols[i];
      newCols[i] = newCols[i - 1];
      newCols[i - 1] = temp;
    });
    setSelected(newCols);
  };

  const handleMoveDown = () => {
    const idxs = selectedKeys
      .map((col, i) => (activeSelected.includes(col.key) ? i : -1))
      .filter((i) => i >= 0 && i < selectedKeys.length - 1)
      .reverse();
    if (idxs.length === 0) return;
    const newCols = [...selectedKeys];
    idxs.forEach((i) => {
      const temp = newCols[i];
      newCols[i] = newCols[i + 1];
      newCols[i + 1] = temp;
    });
    setSelected(newCols);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4">
      <div className="w-full max-w-2xl rounded-[10px] bg-white shadow-lg border border-[#E5E7EB] overflow-hidden">
        {/* Modal Header */}
        <div className="bg-[#F6F7F9] px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
          <div>
            <h3 className="text-[18px] font-semibold text-[#0F172A]">Configure table columns</h3>
            <p className="text-[12px] text-[#475569] mt-0.5">Select and reorder visible columns</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 rounded-[6px] text-[#475569] hover:text-[#0F172A] hover:bg-[#E5E7EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
            {/* Available List */}
            <div className="md:col-span-2 flex flex-col h-64 border border-[#E5E7EB] rounded-[6px] overflow-hidden bg-white">
              <div className="bg-[#F6F7F9] px-3 py-2 border-b border-[#E5E7EB] text-[12px] font-semibold text-[#0F172A] text-center">
                Available ({availableKeys.length})
              </div>
              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {availableKeys.map((col) => {
                  const isSelected = activeAvailable.includes(col.key);
                  return (
                    <div
                      key={col.key}
                      onClick={() =>
                        setActiveAvailable((prev) =>
                          prev.includes(col.key) ? prev.filter((k) => k !== col.key) : [...prev, col.key]
                        )
                      }
                      className={`px-3 py-2 rounded-[6px] text-[14px] font-normal cursor-pointer transition-colors flex items-center justify-between ${
                        isSelected ? 'bg-[#EFF6FF] text-[#1D4ED8] font-medium' : 'bg-white text-[#0F172A] hover:bg-[#F6F7F9]'
                      }`}
                    >
                      <span>{toSentenceCase(col.label)}</span>
                      <GripVertical className="w-4 h-4 text-[#475569]" />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex md:flex-col items-center justify-center gap-2">
              <button
                type="button"
                onClick={handleAdd}
                aria-label="Add column to selected"
                className="p-2.5 rounded-[6px] border border-[#E5E7EB] bg-white hover:bg-[#F6F7F9] text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 cursor-pointer transition-colors"
                title="Add to Selected"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleRemove}
                aria-label="Remove column from selected"
                className="p-2.5 rounded-[6px] border border-[#E5E7EB] bg-white hover:bg-[#F6F7F9] text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 cursor-pointer transition-colors"
                title="Remove from Selected"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="h-px w-8 bg-[#E5E7EB] my-1 hidden md:block" />
              <button
                type="button"
                onClick={handleMoveUp}
                aria-label="Move column up"
                className="px-3 py-1.5 rounded-[6px] border border-[#E5E7EB] bg-white hover:bg-[#F6F7F9] text-[#0F172A] text-[12px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 cursor-pointer transition-colors flex items-center gap-1"
              >
                <ChevronUp className="w-3.5 h-3.5" /> Move up
              </button>
              <button
                type="button"
                onClick={handleMoveDown}
                aria-label="Move column down"
                className="px-3 py-1.5 rounded-[6px] border border-[#E5E7EB] bg-white hover:bg-[#F6F7F9] text-[#0F172A] text-[12px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 cursor-pointer transition-colors flex items-center gap-1"
              >
                <ChevronDown className="w-3.5 h-3.5" /> Move down
              </button>
            </div>

            {/* Selected List */}
            <div className="md:col-span-2 flex flex-col h-64 border border-[#E5E7EB] rounded-[6px] overflow-hidden bg-white">
              <div className="bg-[#F6F7F9] px-3 py-2 border-b border-[#E5E7EB] text-[12px] font-semibold text-[#0F172A] text-center">
                Selected ({selectedKeys.length})
              </div>
              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {selectedKeys.map((col) => {
                  const isSelected = activeSelected.includes(col.key);
                  return (
                    <div
                      key={col.key}
                      onClick={() =>
                        setActiveSelected((prev) =>
                          prev.includes(col.key) ? prev.filter((k) => k !== col.key) : [...prev, col.key]
                        )
                      }
                      className={`px-3 py-2 rounded-[6px] text-[14px] font-normal cursor-pointer transition-colors flex items-center justify-between ${
                        isSelected ? 'bg-[#EFF6FF] text-[#1D4ED8] font-medium' : 'bg-white text-[#0F172A] hover:bg-[#F6F7F9]'
                      }`}
                    >
                      <span>{toSentenceCase(col.label)}</span>
                      <GripVertical className="w-4 h-4 text-[#475569]" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#F6F7F9] px-6 py-4 border-t border-[#E5E7EB] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-[36px] px-4 rounded-[6px] border border-[#E5E7EB] bg-white hover:bg-[#F6F7F9] text-[#0F172A] text-[14px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 cursor-pointer transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onSave(selectedKeys);
              onClose();
            }}
            className="h-[36px] px-5 rounded-[6px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-[14px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 cursor-pointer transition-colors"
          >
            Save columns
          </button>
        </div>
      </div>
    </div>
  );
}

// Add New Record Modal for Interactive Workspace
function AddRecordModal({
  isOpen,
  onClose,
  onAdd
}: {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (newRow: TableRowData) => void;
}) {
  const [name, setName] = useState('');
  const [type, setType] = useState('Laptop');
  const [assignedTo, setAssignedTo] = useState('');
  const [status, setStatus] = useState('In Stock');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4">
      <div className="w-full max-w-md rounded-[10px] bg-white shadow-lg border border-[#E5E7EB] overflow-hidden">
        <div className="bg-[#F6F7F9] px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
          <h3 className="text-[18px] font-semibold text-[#0F172A]">Add record</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 rounded-[6px] text-[#475569] hover:text-[#0F172A] hover:bg-[#E5E7EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="text-[12px] font-medium text-[#475569] block">Record name *</label>
            <input
              type="text"
              placeholder="e.g., MacBook Pro M3 Max"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-[36px] px-3 text-[14px] text-[#0F172A] bg-white border border-[#E5E7EB] rounded-[6px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[12px] font-medium text-[#475569] block">Category</label>
            <StyledSelect
              value={type}
              onChange={setType}
              options={['Laptop', 'Server', 'Peripheral', 'Mobile']}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[12px] font-medium text-[#475569] block">Assigned to</label>
            <input
              type="text"
              placeholder="e.g., Syed Hashim"
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              className="w-full h-[36px] px-3 text-[14px] text-[#0F172A] bg-white border border-[#E5E7EB] rounded-[6px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[12px] font-medium text-[#475569] block">Lifecycle state</label>
            <StyledSelect
              value={status}
              onChange={setStatus}
              options={['In Stock', 'Deployed', 'In Repair', 'Retired']}
            />
          </div>
        </div>
        <div className="bg-[#F6F7F9] px-6 py-4 border-t border-[#E5E7EB] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-[36px] px-4 rounded-[6px] border border-[#E5E7EB] bg-white hover:bg-[#F6F7F9] text-[#0F172A] text-[14px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 cursor-pointer transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              if (!name.trim()) return;
              const newRow: TableRowData = {
                id: `ITA-${Math.floor(1000 + Math.random() * 9000)}`,
                sub_id: `ITA-${Math.floor(1000 + Math.random() * 9000)}`,
                asset_name: name,
                asset_type: type,
                assigned_to: assignedTo || 'Unassigned',
                compliance: 'Compliant',
                lifecycle_state: status,
                age: 'Just now'
              };
              onAdd(newRow);
              onClose();
            }}
            className="h-[36px] px-5 rounded-[6px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-[14px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 cursor-pointer transition-colors"
          >
            Create record
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('launcher');
  const [selectedAsset, setSelectedAsset] = useState<TableRowData>(tableViews.it_assets.rows[0]);
  const [previousAssetView, setPreviousAssetView] = useState<ActiveView>('it_assets');
  const [customColumnsMap, setCustomColumnsMap] = useState<Record<string, ColumnConfig[]>>({});
  const [isSlashBucketOpen, setIsSlashBucketOpen] = useState(false);
  const [isAddRecordOpen, setIsAddRecordOpen] = useState(false);
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);
  const [tableOverrides, setTableOverrides] = useState<Record<string, TableRowData[]>>({});
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    finance: false,
    hr: false,
    it: true,
    security: false,
    helpdesk: false,
    marketing: false,
    wiki: false
  });

  const toggleModuleExpand = (modId: string) => {
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const handleModuleHeaderClick = (mod: DepartmentModule) => {
    setExpandedModules({
      finance: mod.id === 'finance',
      hr: mod.id === 'hr',
      it: mod.id === 'it',
      security: mod.id === 'security',
      helpdesk: mod.id === 'helpdesk',
      marketing: mod.id === 'marketing',
      wiki: mod.id === 'wiki'
    });
    const firstItem = mod.sections[0]?.items[0];
    if (firstItem) {
      setActiveView(firstItem.id as ActiveView);
    }
  };

  const openDepartment = (deptId: string) => {
    const mod = departmentModules.find((m) => m.id === deptId);
    if (mod) handleModuleHeaderClick(mod);
  };

  const currentTable = useMemo(() => {
    const base = (activeView === 'launcher' || activeView === 'it_home' || activeView === 'it_form')
      ? tableViews.it_assets
      : (tableViews[activeView as keyof typeof tableViews] || tableViews.it_assets);
    
    const rows = tableOverrides[activeView] || base.rows;
    return { ...base, rows };
  }, [activeView, tableOverrides]);

  const breadcrumb = useMemo(() => {
    if (activeView === 'launcher') return 'Launcher';
    if (activeView === 'it_home') return 'Home / IT';
    if (activeView === 'it_form') return `Home / IT / ${selectedAsset.sub_id || 'ITA-00601'}`;

    const normalizedView = activeView === 'exceptions' ? 'exceptions_departed_licenses' : activeView;

    for (const mod of departmentModules) {
      for (const sec of mod.sections) {
        const found = sec.items.find((item) => item.id === normalizedView);
        if (found) {
          return `Home / ${mod.label} / ${found.label}`;
        }
      }
    }
    return 'Home / IT';
  }, [activeView, selectedAsset]);

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-[#0F172A] font-sans antialiased">
      <div className={`mx-auto flex min-h-screen ${activeView === 'launcher' ? 'max-w-full' : 'max-w-[1920px]'}`}>
        {/* Sidebar Navigation - Hidden on launcher landing page */}
        {activeView !== 'launcher' && (
          <aside className="w-[240px] border-r border-[#E5E7EB] bg-[#F6F7F9] p-3 flex flex-col shrink-0 select-none h-screen sticky top-0">
            {/* Single Brand Button */}
            <div className="mb-4 px-3 py-2 border-b border-[#E5E7EB]">
              <button
                type="button"
                onClick={() => setActiveView('launcher')}
                aria-label="ProficientNow home"
                className="text-left text-[16px] font-semibold text-[#0F172A] hover:text-[#1D4ED8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 cursor-pointer"
              >
                ProficientNow
              </button>
            </div>

            <nav className="space-y-3 flex-1 overflow-y-auto pr-1">
              {/* Department Modules Navigation */}
              {departmentModules.map((mod) => {
                const normalizedActive = activeView === 'exceptions' ? 'exceptions_departed_licenses' : activeView;
                const isModuleActive = mod.sections.some((sec) =>
                  sec.items.some((item) => item.id === normalizedActive)
                );
                const isExpanded = expandedModules[mod.id] ?? true;

                return (
                  <div key={mod.id} className="space-y-1">
                    {/* Module Header (Top-level) */}
                    <button
                      type="button"
                      onClick={() => handleModuleHeaderClick(mod)}
                      className={`w-full h-[36px] flex items-center justify-between rounded-[6px] px-3 text-left text-[14px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 ${
                        isModuleActive
                          ? 'bg-white text-[#1D4ED8] font-semibold border border-[#E5E7EB]'
                          : 'text-[#0F172A] hover:bg-white font-semibold'
                      }`}
                    >
                      <span>{mod.label}</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[12px] text-[#64748B] font-normal">
                          {mod.badgeTotal}
                        </span>
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleModuleExpand(mod.id);
                          }}
                          className="p-1 text-[#64748B]"
                        >
                          {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                        </span>
                      </div>
                    </button>

                    {/* Module Expanded Sections & Items */}
                    {isExpanded && (
                      <div className="space-y-1 pl-1">
                        {mod.sections.map((sec) => (
                          <div key={sec.id} className="space-y-0.5">
                            {sec.sectionHeader && (
                              <div className="px-3 pt-3 pb-1 text-[12px] font-medium text-[#64748B]">
                                {toSentenceCase(sec.sectionHeader)}
                              </div>
                            )}

                            {sec.items.map((item) => {
                              const isActive =
                                activeView === item.id ||
                                (item.id === 'exceptions_departed_licenses' && activeView === 'exceptions');

                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() => setActiveView(item.id as ActiveView)}
                                  className={`w-full h-[36px] flex items-center justify-between rounded-[6px] px-3 text-left text-[14px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 ${
                                    isActive
                                      ? 'border-l-2 border-[#1D4ED8] text-[#1D4ED8] bg-transparent font-medium'
                                      : 'text-[#0F172A] hover:bg-white font-normal'
                                  }`}
                                >
                                  <span className="truncate pr-2">{item.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </aside>
        )}

        {/* Main View Area */}
        <main className="flex-1 bg-white flex flex-col min-w-0">
          {/* Universal Top Bar (56px) - Hidden on launcher landing page & IT dashboard */}
          {!['launcher', 'it_home'].includes(activeView) && (
            <header className="h-[56px] bg-white border-b border-[#E5E7EB] px-6 select-none flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveView('launcher')}
                  aria-label="Go to home launcher"
                  className="text-left text-[16px] font-semibold text-[#0F172A] hover:text-[#1D4ED8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 cursor-pointer"
                >
                  ProficientNow
                </button>
                <span className="text-[#E5E7EB]">|</span>
                <span className="text-[12px] text-[#475569] font-medium">
                  {breadcrumb}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {activeView !== 'it_form' && (
                  <button
                    type="button"
                    onClick={() => setIsAddRecordOpen(true)}
                    className="h-[36px] px-4 rounded-[6px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-[14px] font-medium transition-colors cursor-pointer flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Record</span>
                  </button>
                )}
              </div>
            </header>
          )}

          {/* Universal Context Page Header */}
          {['launcher', 'it_home', 'it_form'].includes(activeView) ? null : (
            /* Table Pages Header: Rendered with Column Options & Export */
            <div className="border-b border-[#E5E7EB] bg-white px-6 py-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <h1 className="text-[24px] font-semibold text-[#0F172A] tracking-tight">
                    {currentTable.title}
                  </h1>
                  <p className="mt-1 text-[14px] text-[#475569] leading-snug">
                    {currentTable.description}
                  </p>
                  {currentTable.docType && (
                    <p className="mt-1 text-[12px] text-[#64748B]">
                      DocType: {currentTable.docType}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsSlashBucketOpen(true)}
                    className="h-[36px] px-3.5 sm:px-4 rounded-[6px] bg-white border border-[#E5E7EB] hover:bg-[#F6F7F9] text-[#0F172A] text-[14px] font-medium transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40"
                  >
                    <Settings className="w-4 h-4 text-[#475569] shrink-0" />
                    <span className="hidden xl:inline">Column Options</span>
                    <span className="xl:hidden inline">Columns</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const blob = new Blob([JSON.stringify(currentTable.rows, null, 2)], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `${activeView}_export.json`;
                      a.click();
                    }}
                    className="h-[36px] px-3.5 sm:px-4 rounded-[6px] bg-white border border-[#E5E7EB] hover:bg-[#F6F7F9] text-[#0F172A] text-[14px] font-medium transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40"
                  >
                    <Download className="w-4 h-4 text-[#475569] shrink-0" />
                    <span className="hidden xl:inline">Export CSV</span>
                    <span className="xl:hidden inline">Export</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          <section className="p-6 flex-1 bg-white">
            {activeView === 'launcher' ? (
              <LandingPage
                onOpenDepartment={openDepartment}
                onOpenView={(view) => setActiveView(view as ActiveView)}
              />
            ) : activeView === 'it_home' ? (
              <ItDashboard onNavigate={(view) => setActiveView(view as ActiveView)} />
            ) : activeView === 'it_form' ? (
              <DynamicWorkspace
                record={selectedAsset}
                activeView={previousAssetView}
                onBack={() => setActiveView(previousAssetView)}
                onSaveRecord={(updatedRow) => {
                  setTableOverrides((prev) => {
                    const currentRows = prev[previousAssetView] || (tableViews[previousAssetView as keyof typeof tableViews]?.rows || currentTable.rows);
                    const updated = currentRows.map((r) => (r.id === updatedRow.id || r.sub_id === updatedRow.sub_id ? updatedRow : r));
                    return { ...prev, [previousAssetView]: updated };
                  });
                }}
              />
            ) : (
              <div className="space-y-4">
                <UniversalWorkspaceTable
                  definition={{
                    ...currentTable,
                    columns: customColumnsMap[activeView] || currentTable.columns
                  }}
                  onRowClick={(row) => {
                    const isItDepartmentView = [
                      'it_assets',
                      'asset_events',
                      'warranty_expiring',
                      'physical_audit_due',
                      'software_licenses',
                      'license_compliance',
                      'saas_renewal_watch',
                      'license_expiry_calendar',
                      'cost_analysis',
                      'entra_users',
                      'entra_groups',
                      'directory_roles',
                      'license_skus',
                      'portal_access',
                      'compliance_reports',
                      'security_audit',
                      'incident_log',
                      'policy_documents',
                      'exceptions_departed_licenses',
                      'exceptions'
                    ].includes(activeView);

                    if (isItDepartmentView) {
                      setSelectedAsset(row);
                      setPreviousAssetView(activeView);
                      setActiveView('it_form');
                    } else {
                      setNoticeMessage('no data for other departments');
                    }
                  }}
                />
              </div>
            )}
          </section>
        </main>
      </div>

      <SlashBucketModal
        isOpen={isSlashBucketOpen}
        onClose={() => setIsSlashBucketOpen(false)}
        allColumns={[
          ...currentTable.columns,
          { key: 'serial_no', label: 'Serial Number' },
          { key: 'manufacturer', label: 'Manufacturer' },
          { key: 'location', label: 'Location' },
          { key: 'ip_address', label: 'IP Address' },
          { key: 'department', label: 'Department', className: 'hidden sm:table-cell' },
          { key: 'assigned_to_source', label: 'Assigned To Source', className: 'hidden md:table-cell' }
        ]}
        currentColumns={customColumnsMap[activeView] || currentTable.columns}
        onSave={(newCols) => {
          setCustomColumnsMap((prev) => ({ ...prev, [activeView]: newCols }));
        }}
      />

      <AddRecordModal
        isOpen={isAddRecordOpen}
        onClose={() => setIsAddRecordOpen(false)}
        onAdd={(newRow) => {
          setTableOverrides((prev) => {
            const currentRows = prev[activeView] || currentTable.rows;
            return { ...prev, [activeView]: [newRow, ...currentRows] };
          });
        }}
      />

      {noticeMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4">
          <div className="w-full max-w-sm rounded-[10px] bg-white shadow-lg border border-[#E5E7EB] p-6 space-y-4 text-center">
            <h3 className="text-[18px] font-semibold text-[#0F172A]">Notice</h3>
            <p className="text-[14px] text-[#475569]">{noticeMessage}</p>
            <button
              type="button"
              onClick={() => setNoticeMessage(null)}
              className="w-full h-[36px] rounded-[6px] bg-[#1D4ED8] text-white font-medium text-[14px] hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 cursor-pointer"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
