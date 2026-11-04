import React, { useState, useEffect } from 'react';
import { StatusPill, toneFor, StyledSelect } from './StyledSelect';
import { ArrowLeft } from 'lucide-react';

export type TableRowData = {
  id: string;
  sub_id?: string;
  [key: string]: any;
};

export type WorkspaceTab = {
  id: string;
  label: string;
  fields: string[];
};

export type WorkspaceDefinition = {
  docType: string;
  icon: string;
  titleKey: string;
  codeKey: string;
  tabs: WorkspaceTab[];
};

export const WORKSPACE_DEFINITIONS: Record<string, WorkspaceDefinition> = {
  // 1. IT Assets (CMDB)
  it_assets: {
    docType: 'IT Asset Workspace',
    icon: 'HardDrive',
    titleKey: 'asset_name',
    codeKey: 'sub_id',
    tabs: [
      { id: 'identity', label: 'Identity & Overview', fields: ['asset_name', 'sub_id', 'asset_type', 'serial_no', 'lifecycle_state', 'compliance'] },
      { id: 'specs', label: 'Specifications', fields: ['manufacturer', 'model', 'cpu', 'ram', 'storage', 'os_version'] },
      { id: 'commercial', label: 'Commercial & Financials', fields: ['purchase_date', 'purchase_cost', 'vendor_supplier', 'po_number', 'warranty_end', 'depreciation_method'] },
      { id: 'custody', label: 'Assignment & Custody', fields: ['assigned_to', 'custody_status', 'department', 'location_facility', 'workstation_desk'] },
      { id: 'audit', label: 'Audit & Discovery', fields: ['hostname', 'ip_address', 'mac_address', 'last_network_checkin', 'intune_device_id', 'rfid_tag'] },
      { id: 'relationships', label: 'Relationships & Graph', fields: ['parent_asset', 'linked_service_incident', 'assigned_user_upn', 'licensed_software'] }
    ]
  },

  // 2. Asset Events
  asset_events: {
    docType: 'Asset Event',
    icon: 'Activity',
    titleKey: 'asset_name',
    codeKey: 'event_id',
    tabs: [
      { id: 'details', label: 'Event Summary', fields: ['sub_id', 'event_type', 'asset_id', 'asset_name', 'status', 'timestamp'] },
      { id: 'initiator', label: 'Initiator & Audit', fields: ['initiated_by', 'audit_method', 'approval_code', 'source_ip'] },
      { id: 'payload', label: 'Change Payload', fields: ['event_details', 'previous_state', 'new_state', 'sys_updated_by'] }
    ]
  },

  // 3. Warranty Expiring
  warranty_expiring: {
    docType: 'Warranty Report',
    icon: 'Clock',
    titleKey: 'asset_name',
    codeKey: 'asset_id',
    tabs: [
      { id: 'summary', label: 'Warranty Summary', fields: ['sub_id', 'asset_name', 'manufacturer', 'serial_no', 'action_status'] },
      { id: 'contract', label: 'OEM Contract Terms', fields: ['support_vendor', 'warranty_end', 'days_left', 'support_tier', 'contract_id'] },
      { id: 'quote', label: 'Renewal Requisition', fields: ['renewal_cost', 'quote_status', 'assigned_purchaser', 'vendor_contact'] }
    ]
  },

  // 4. Physical Audit Due
  physical_audit_due: {
    docType: 'Audit Schedule',
    icon: 'CheckCircle2',
    titleKey: 'asset_name',
    codeKey: 'asset_id',
    tabs: [
      { id: 'target', label: 'Audit Target', fields: ['sub_id', 'asset_name', 'status', 'due_date', 'audit_location'] },
      { id: 'history', label: 'Last Verification', fields: ['last_audit_date', 'custodian', 'scanner_device', 'rfid_code'] },
      { id: 'findings', label: 'Discrepancy Log', fields: ['variance_type', 'audit_notes', 'auditor_name', 'resolution_state'] }
    ]
  },

  // 5. Software Licenses (EC Software Titles)
  software_licenses: {
    docType: 'EC Software Title',
    icon: 'Package',
    titleKey: 'title_name',
    codeKey: 'ecsw_id',
    tabs: [
      { id: 'profile', label: 'Software Profile', fields: ['sub_id', 'title_name', 'manufacturer', 'version', 'policy_status'] },
      { id: 'entitlements', label: 'Installs & Capacity', fields: ['installations', 'allocated_seats', 'license_type', 'ecsw_id'] },
      { id: 'discovery', label: 'Detection & Intune', fields: ['first_detected', 'load_reason', 'intune_device_count', 'cmdb_software_sync'] },
      { id: 'compliance', label: 'Compliance & Usage', fields: ['usage_prohibited', 'ec_type', 'policy', 'last_edited_by'] }
    ]
  },

  // 6. License Compliance
  license_compliance: {
    docType: 'Compliance Audit',
    icon: 'ShieldCheck',
    titleKey: 'software_name',
    codeKey: 'license_id',
    tabs: [
      { id: 'audit_summary', label: 'Compliance Overview', fields: ['sub_id', 'software_name', 'compliance_status', 'action_required'] },
      { id: 'reconciliation', label: 'Seat Reconciliation', fields: ['allocated_seats', 'used_seats', 'variance_delta', 'true_up_cost'] },
      { id: 'governance', label: 'Audit Controls', fields: ['compliance_officer', 'last_audit_run', 'risk_score', 'policy_rule'] }
    ]
  },

  // 7. SaaS Renewal Watch
  saas_renewal_watch: {
    docType: 'SaaS License Watchlist',
    icon: 'CreditCard',
    titleKey: 'software_name',
    codeKey: 'license_code',
    tabs: [
      { id: 'contract', label: 'Subscription Info', fields: ['sub_id', 'software_name', 'vendor_name', 'category', 'renewal_data'] },
      { id: 'financials', label: 'Spend & Commercials', fields: ['annual_cost', 'billing_cycle', 'cost_center', 'po_reference'] },
      { id: 'renewal', label: 'Renewal Terms', fields: ['auto_renew', 'notice_period_days', 'renewal_owner', 'contract_expiry'] }
    ]
  },

  // 8. License Expiry Calendar
  license_expiry_calendar: {
    docType: 'Renewal Calendar',
    icon: 'Calendar',
    titleKey: 'software_name',
    codeKey: 'sub_id',
    tabs: [
      { id: 'schedule', label: 'Expiration Schedule', fields: ['sub_id', 'software_name', 'expiry_date', 'days_left', 'status'] },
      { id: 'vendor', label: 'Vendor & Owner', fields: ['vendor_name', 'contract_owner', 'procurement_contact', 'notice_date'] }
    ]
  },

  // 9. Cost Analysis
  cost_analysis: {
    docType: 'Financial Analysis',
    icon: 'DollarSign',
    titleKey: 'department_name',
    codeKey: 'sub_id',
    tabs: [
      { id: 'breakdown', label: 'Cost Allocation', fields: ['sub_id', 'department_name', 'monthly_spend', 'annual_budget', 'variance'] },
      { id: 'optimization', label: 'Optimization Targets', fields: ['unassigned_waste', 'idle_licenses', 'savings_potential', 'action_plan'] }
    ]
  },

  // 10. Entra Users
  entra_users: {
    docType: 'Directory User',
    icon: 'User',
    titleKey: 'display_name',
    codeKey: 'account_upn',
    tabs: [
      { id: 'profile', label: 'User Profile', fields: ['sub_id', 'display_name', 'account_upn', 'department', 'job_title', 'account_status'] },
      { id: 'security', label: 'Security & MFA', fields: ['mfa_posture', 'object_id', 'user_principal_name', 'last_signin', 'risk_state'] },
      { id: 'assignments', label: 'Roles & Licenses', fields: ['assigned_licenses', 'directory_roles', 'group_memberships', 'manager'] }
    ]
  },

  // 11. Entra Groups
  entra_groups: {
    docType: 'Security Group',
    icon: 'Users',
    titleKey: 'group_name',
    codeKey: 'group_id',
    tabs: [
      { id: 'group_info', label: 'Group Properties', fields: ['sub_id', 'group_name', 'group_type', 'security_level', 'member_count'] },
      { id: 'membership', label: 'Membership & Scope', fields: ['membership_type', 'object_id', 'created_date', 'synced_from_ad'] },
      { id: 'access', label: 'Associated Policies', fields: ['conditional_access_policies', 'assigned_apps', 'owner_upn'] }
    ]
  },

  // 12. Directory Roles
  directory_roles: {
    docType: 'Directory Role',
    icon: 'Shield',
    titleKey: 'role_name',
    codeKey: 'sub_id',
    tabs: [
      { id: 'role_info', label: 'Role Definition', fields: ['sub_id', 'role_name', 'role_type', 'assigned_users', 'status'] },
      { id: 'permissions', label: 'Permission Scopes', fields: ['allowed_actions', 'pim_enabled', 'max_elevation_hours'] }
    ]
  },

  // 13. License SKUs
  license_skus: {
    docType: 'Entra License SKU',
    icon: 'Layers',
    titleKey: 'sku_name',
    codeKey: 'sub_id',
    tabs: [
      { id: 'sku_info', label: 'SKU Profile', fields: ['sub_id', 'sku_name', 'total_purchased', 'assigned_count', 'status'] },
      { id: 'utilization', label: 'Utilization & Cost', fields: ['available_count', 'utilization_pct', 'unit_cost', 'sku_id'] }
    ]
  },

  // 14. Portal Access
  portal_access: {
    docType: 'Enterprise Application',
    icon: 'Box',
    titleKey: 'app_name',
    codeKey: 'app_id',
    tabs: [
      { id: 'app_info', label: 'Application Identity', fields: ['sub_id', 'app_name', 'publisher', 'sso_type', 'status'] },
      { id: 'sso', label: 'Single Sign-On Config', fields: ['entity_id', 'reply_url', 'scim_provisioning', 'app_id'] },
      { id: 'security', label: 'Permissions & Audits', fields: ['delegated_permissions', 'admin_consent', 'user_count'] }
    ]
  },

  // 15. Compliance Reports
  compliance_reports: {
    docType: 'Compliance Report',
    icon: 'FileText',
    titleKey: 'report_name',
    codeKey: 'sub_id',
    tabs: [
      { id: 'report_info', label: 'Report Overview', fields: ['sub_id', 'report_name', 'category', 'risk_score', 'status'] },
      { id: 'audit_details', label: 'Audit Findings', fields: ['auditor', 'framework', 'last_evaluation', 'next_review'] }
    ]
  },

  // 16. Security Audit
  security_audit: {
    docType: 'Security Audit',
    icon: 'ShieldAlert',
    titleKey: 'finding_name',
    codeKey: 'sub_id',
    tabs: [
      { id: 'finding', label: 'Finding Summary', fields: ['sub_id', 'finding_name', 'severity', 'affected_asset', 'status'] },
      { id: 'remediation', label: 'Remediation Plan', fields: ['remediation_owner', 'due_date', 'sla_status', 'cve_id'] }
    ]
  },

  // 17. Incident Log
  incident_log: {
    docType: 'Incident Record',
    icon: 'AlertCircle',
    titleKey: 'incident_title',
    codeKey: 'sub_id',
    tabs: [
      { id: 'incident', label: 'Incident Details', fields: ['sub_id', 'incident_title', 'severity', 'assigned_to', 'status'] },
      { id: 'timeline', label: 'Timeline & Root Cause', fields: ['created_time', 'resolved_time', 'root_cause', 'affected_ci'] }
    ]
  },

  // 18. Policy Documents
  policy_documents: {
    docType: 'Policy Document',
    icon: 'FileText',
    titleKey: 'policy_title',
    codeKey: 'sub_id',
    tabs: [
      { id: 'document', label: 'Document Meta', fields: ['sub_id', 'policy_title', 'version', 'owner', 'status'] },
      { id: 'review', label: 'Governance & Scope', fields: ['effective_date', 'review_frequency', 'compliance_framework'] }
    ]
  },

  // 19. Exceptions Departed Licenses
  exceptions_departed_licenses: {
    docType: 'Departed User Exception',
    icon: 'AlertTriangle',
    titleKey: 'departed_user',
    codeKey: 'sub_id',
    tabs: [
      { id: 'exception', label: 'Exception Case', fields: ['sub_id', 'departed_user', 'unassigned_license', 'days_since_offboard', 'status'] },
      { id: 'action', label: 'Remediation Action', fields: ['assigned_hr_manager', 'license_reclamation_status', 'cost_impact'] }
    ]
  },

  // 20. Purchase Invoices
  fin_invoices: {
    docType: 'Finance Invoice',
    icon: 'CreditCard',
    titleKey: 'vendor_name',
    codeKey: 'invoice_id',
    tabs: [
      { id: 'invoice_details', label: 'Invoice Summary', fields: ['sub_id', 'vendor_name', 'amount', 'due_date', 'status'] },
      { id: 'approval', label: 'Procurement & Cost Center', fields: ['department', 'invoice_date', 'po_number', 'payment_terms'] },
      { id: 'line_items', label: 'Line Item Ledger', fields: ['tax_amount', 'gl_account_code', 'currency_code', 'approver_name'] }
    ]
  },

  // 21. Payments Ledger
  fin_payments: {
    docType: 'Payment Record',
    icon: 'DollarSign',
    titleKey: 'beneficiary',
    codeKey: 'payment_id',
    tabs: [
      { id: 'payment_details', label: 'Payment Summary', fields: ['sub_id', 'beneficiary', 'amount', 'payment_method', 'status'] },
      { id: 'banking', label: 'Banking & Audit', fields: ['processed_date', 'bank_reference', 'source_account', 'swift_bic_code'] }
    ]
  },

  // 22. Contracts
  fin_contracts: {
    docType: 'Commercial Agreement',
    icon: 'FileText',
    titleKey: 'title',
    codeKey: 'contract_id',
    tabs: [
      { id: 'contract_details', label: 'Agreement Profile', fields: ['sub_id', 'title', 'vendor', 'term_length', 'status'] },
      { id: 'financial_terms', label: 'Commercial Value & Term', fields: ['annual_value', 'start_date', 'end_date', 'auto_renewal_clause'] }
    ]
  },

  // 23. Purchase Orders
  fin_purchase_orders: {
    docType: 'Purchase Order',
    icon: 'Package',
    titleKey: 'description',
    codeKey: 'po_id',
    tabs: [
      { id: 'po_details', label: 'Requisition Details', fields: ['sub_id', 'description', 'vendor_name', 'amount', 'status'] },
      { id: 'approval_flow', label: 'Approval & Allocation', fields: ['requestor', 'department', 'budget_code', 'approval_date'] }
    ]
  },

  // 24. Financial Reports
  fin_reports: {
    docType: 'Financial Statement',
    icon: 'FileText',
    titleKey: 'report_title',
    codeKey: 'report_id',
    tabs: [
      { id: 'report_meta', label: 'Statement Overview', fields: ['sub_id', 'report_title', 'period', 'total_spend', 'status'] },
      { id: 'signoff', label: 'Audit & Controller Signoff', fields: ['prepared_by', 'audit_date', 'compliance_framework'] }
    ]
  },

  // 25. Marketing Ad Spend
  mkt_ad_spend: {
    docType: 'Ad Spend Record',
    icon: 'DollarSign',
    titleKey: 'network',
    codeKey: 'spend_id',
    tabs: [
      { id: 'spend_meta', label: 'Ad Campaign Budget', fields: ['sub_id', 'network', 'monthly_budget', 'actual_spend', 'status'] },
      { id: 'performance', label: 'Lead & Candidate Performance', fields: ['leads_generated', 'cost_per_lead', 'roi_multiplier'] }
    ]
  },

  // 26. HR Payroll
  hr_payroll: {
    docType: 'Payroll Record',
    icon: 'CreditCard',
    titleKey: 'period',
    codeKey: 'pay_id',
    tabs: [
      { id: 'payroll_summary', label: 'Disbursement Summary', fields: ['sub_id', 'period', 'disbursement', 'net_paid', 'status'] },
      { id: 'tax_headcount', label: 'Statutory & Headcount', fields: ['tax_deductions', 'headcount', 'disbursement_bank'] }
    ]
  }
};

// Sentence-case field label formatting helper
function formatFieldLabel(key: string): string {
  const customMap: Record<string, string> = {
    sub_id: 'Record ID / code',
    asset_name: 'Asset name',
    software_name: 'Software / platform name',
    display_name: 'Display name',
    account_upn: 'Account (UPN)',
    group_name: 'Group name',
    group_id: 'Group ID',
    app_name: 'Enterprise app name',
    app_id: 'App code',
    license_code: 'License code',
    title_name: 'Software title',
    ecsw_id: 'EC software ID',
    annual_cost: 'Annual cost (USD)',
    vendor_name: 'Vendor / supplier',
    mfa_posture: 'MFA enrollment posture',
    policy_status: 'Policy compliance state',
    lifecycle_state: 'Lifecycle state',
    compliance: 'Compliance status',
    compliance_status: 'Compliance status',
    action_required: 'Recommended action',
    installations: 'Installed seats',
    allocated_seats: 'Allocated seats',
    used_seats: 'Active deployments',
    security_level: 'Security posture',
    due_date: 'Due date',
    last_audit_date: 'Last audit date'
  };

  if (customMap[key]) return customMap[key];
  return key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

// Default value fallback helper based on record and field name
function getFieldValue(record: TableRowData, fieldKey: string): string {
  if (record[fieldKey] !== undefined && record[fieldKey] !== null) {
    return String(record[fieldKey]);
  }
  if (fieldKey === 'sub_id') return record.sub_id || record.id || 'REC-1001';
  if (fieldKey === 'asset_name') return record.asset_name || record.software_name || record.display_name || 'Enterprise Record';
  if (fieldKey === 'manufacturer') return record.manufacturer || record.vendor_name || 'Anthropic / Microsoft';
  if (fieldKey === 'model') return record.model || 'ThinkPad X1 / Latitude';
  if (fieldKey === 'cpu') return 'Intel Core i7-13700H @ 2.40GHz';
  if (fieldKey === 'ram') return '32 GB LPDDR5';
  if (fieldKey === 'storage') return '1 TB NVMe SSD';
  if (fieldKey === 'os_version') return 'Windows 11 Pro Enterprise (23H2)';
  if (fieldKey === 'assigned_to') return record.assigned_to || record.custodian || 'Syed Hashim';
  if (fieldKey === 'department') return record.department || 'IT Operations';
  if (fieldKey === 'location_facility') return record.audit_location || record.location || 'Bangalore Fl 3';
  if (fieldKey === 'workstation_desk') return 'Workstation WS-304';
  if (fieldKey === 'purchase_date') return '2023-11-15';
  if (fieldKey === 'purchase_cost') return record.annual_cost || '$1,250.00';
  if (fieldKey === 'vendor_supplier') return record.vendor_name || record.publisher || 'Direct Enterprise Vendor';
  if (fieldKey === 'po_number') return 'PO-2023-88910';
  if (fieldKey === 'warranty_end') return record.warranty_end || '2026-11-15';
  if (fieldKey === 'depreciation_method') return 'Straight Line (3 Years)';
  if (fieldKey === 'hostname') return `HOST-${record.sub_id || '001'}.internal.net`;
  if (fieldKey === 'ip_address') return '10.142.12.101';
  if (fieldKey === 'mac_address') return '00:1A:2B:3C:4D:5E';
  if (fieldKey === 'last_network_checkin') return 'Just now (10 mins ago)';
  if (fieldKey === 'intune_device_id') return 'INTUNE-DEV-99812';
  if (fieldKey === 'rfid_tag') return 'RFID-BLR-88192';
  if (fieldKey === 'parent_asset') return 'None (Standalone CI)';
  if (fieldKey === 'linked_service_incident') return 'INC-2026-401';
  if (fieldKey === 'assigned_user_upn') return record.account_upn || 'syed.hashim@proficientnow.com';
  if (fieldKey === 'licensed_software') return 'Microsoft 365 E5 Suite';
  if (fieldKey === 'status') return record.status || record.renewal_data || record.policy_status || 'Active';
  if (fieldKey === 'compliance' || fieldKey === 'compliance_status') return record.compliance || record.compliance_status || 'Compliant';
  if (fieldKey === 'mfa_posture') return record.mfa_posture || 'Enrolled (Authenticator)';
  if (fieldKey === 'first_detected') return '14-10-2026';
  if (fieldKey === 'load_reason') return 'cmdb software sync';
  if (fieldKey === 'policy') return 'Unclassified';
  if (fieldKey === 'ec_type') return 'Unclassified';
  if (fieldKey === 'last_edited_by') return 'Administrator (1 week ago)';
  return '—';
}

interface DynamicWorkspaceProps {
  record: TableRowData;
  activeView: string;
  onBack: () => void;
  onSaveRecord: (updatedRecord: TableRowData) => void;
}

export function DynamicWorkspace({
  record,
  activeView,
  onBack,
  onSaveRecord
}: DynamicWorkspaceProps) {
  const def = WORKSPACE_DEFINITIONS[activeView] || WORKSPACE_DEFINITIONS['it_assets'];
  const [activeTabId, setActiveTabId] = useState<string>(def.tabs[0]?.id || 'identity');
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [rightPanelTab, setRightPanelTab] = useState<'activity' | 'comments' | 'related'>('activity');
  const [comments, setComments] = useState<{ id: string; author: string; text: string; time: string }[]>([
    { id: '1', author: 'Syed Hashim', text: 'Verified primary network interface and updated IP mapping.', time: '2 hours ago' },
    { id: '2', author: 'Ananya Roy', text: 'Physical inventory audit completed. Asset tagged.', time: '3 days ago' }
  ]);
  const [newCommentText, setNewCommentText] = useState('');
  const [saveToast, setSaveToast] = useState(false);

  useEffect(() => {
    const initialForm: Record<string, string> = {};
    def.tabs.forEach((tab) => {
      tab.fields.forEach((fKey) => {
        initialForm[fKey] = getFieldValue(record, fKey);
      });
    });
    setFormData(initialForm);
    setActiveTabId(def.tabs[0]?.id || 'identity');
  }, [record, activeView]);

  const recordTitle = formData[def.titleKey] || record[def.titleKey] || record.asset_name || record.software_name || record.display_name || 'Enterprise Record';
  const recordCode = formData[def.codeKey] || record[def.codeKey] || record.sub_id || record.id || 'REC-1001';
  const currentStatus = formData['status'] || formData['lifecycle_state'] || formData['compliance'] || record.status || record.lifecycle_state || record.compliance || 'Active';

  const handleInputChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const updated = { ...record, ...formData };
    onSaveRecord(updated);
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
  };

  const handlePostComment = () => {
    if (!newCommentText.trim()) return;
    setComments((prev) => [
      ...prev,
      { id: String(Date.now()), author: 'Syed Hashim', text: newCommentText, time: 'Just now' }
    ]);
    setNewCommentText('');
  };

  const activeTab = def.tabs.find((t) => t.id === activeTabId) || def.tabs[0];

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      {/* Toast Banner */}
      {saveToast && (
        <div className="fixed top-16 right-8 z-50 rounded-[6px] bg-[#0F172A] text-white px-4 py-3 border border-[#E5E7EB] text-[14px] font-medium shadow-lg">
          Changes saved.
        </div>
      )}

      {/* Record Header Card */}
      <div className="rounded-[10px] border border-[#E5E7EB] bg-white p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="h-[36px] px-3 rounded-[6px] border border-[#E5E7EB] bg-white text-[#0F172A] hover:bg-[#F6F7F9] transition-colors cursor-pointer flex items-center gap-1.5 text-[14px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40"
          >
            <ArrowLeft className="w-4 h-4 text-[#475569]" />
            <span>Back</span>
          </button>
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-[24px] font-semibold text-[#0F172A] tracking-tight">
                {recordTitle}
              </h1>
              <StatusPill label={currentStatus} tone={toneFor(currentStatus)} />
            </div>
            <p className="text-[12px] text-[#475569] font-normal mt-0.5">
              ID: {recordCode} · DocType: {def.docType}
            </p>
          </div>
        </div>

        {/* Action Header Buttons */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          <button
            type="button"
            onClick={handleSave}
            className="h-[36px] px-4 rounded-[6px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-[14px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40"
          >
            Save changes
          </button>
          <button
            type="button"
            onClick={onBack}
            className="h-[36px] px-4 rounded-[6px] bg-white border border-[#E5E7EB] hover:bg-[#F6F7F9] text-[#0F172A] text-[14px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40"
          >
            Cancel
          </button>
        </div>
      </div>

      {/* Dynamic Text Underline Tabs */}
      <div className="flex items-center gap-6 border-b border-[#E5E7EB] overflow-x-auto">
        {def.tabs.map((tab) => {
          const isActive = tab.id === activeTabId;
          const shortLabel = tab.label.split('&')[0].trim();
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTabId(tab.id)}
              className={`pb-3 text-[14px] font-medium transition-colors cursor-pointer shrink-0 border-b-2 -mb-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 ${
                isActive
                  ? 'border-[#1D4ED8] text-[#1D4ED8] font-semibold'
                  : 'border-transparent text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {shortLabel}
            </button>
          );
        })}
      </div>

      {/* Main Workspace Layout (Form + Right 320px Panel) */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Form Fields Section */}
        <div className="flex-1 space-y-6">
          <div className="rounded-[10px] border border-[#E5E7EB] bg-white p-6 space-y-6">
            <h2 className="text-[18px] font-semibold text-[#0F172A]">
              {activeTab.label}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeTab.fields.map((fieldKey) => {
                const label = formatFieldLabel(fieldKey);
                const value = formData[fieldKey] || '';
                const isStatusField = ['status', 'compliance', 'compliance_status', 'mfa_posture', 'policy_status', 'renewal_data', 'lifecycle_state', 'security_level'].includes(fieldKey);

                return (
                  <div key={fieldKey} className="space-y-1.5">
                    <label className="text-[12px] font-medium text-[#475569] block">
                      {label}
                    </label>

                    {isStatusField ? (
                      <StyledSelect
                        value={value}
                        onChange={(val) => handleInputChange(fieldKey, val)}
                        options={[
                          'Active',
                          'Compliant',
                          'In Stock',
                          'Deployed',
                          'Approved',
                          'Usage Prohibited',
                          'Renewal Pending',
                          'Overdue',
                          'In Repair',
                          'Retired'
                        ]}
                      />
                    ) : (
                      <input
                        type="text"
                        value={value}
                        onChange={(e) => handleInputChange(fieldKey, e.target.value)}
                        className="w-full h-[36px] px-3 text-[14px] text-[#0F172A] bg-white border border-[#E5E7EB] rounded-[6px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Panel (320px) */}
        <div className="w-full lg:w-[320px] shrink-0 space-y-6">
          <div className="rounded-[10px] border border-[#E5E7EB] bg-white p-5 space-y-5">
            {/* Panel Tab Bar */}
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3 text-[14px]">
              <button
                type="button"
                onClick={() => setRightPanelTab('activity')}
                className={`pb-3 -mb-3.5 border-b-2 font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 ${
                  rightPanelTab === 'activity' ? 'border-[#1D4ED8] text-[#1D4ED8] font-semibold' : 'border-transparent text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Activity
              </button>
              <button
                type="button"
                onClick={() => setRightPanelTab('comments')}
                className={`pb-3 -mb-3.5 border-b-2 font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 ${
                  rightPanelTab === 'comments' ? 'border-[#1D4ED8] text-[#1D4ED8] font-semibold' : 'border-transparent text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Comments ({comments.length})
              </button>
              <button
                type="button"
                onClick={() => setRightPanelTab('related')}
                className={`pb-3 -mb-3.5 border-b-2 font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 ${
                  rightPanelTab === 'related' ? 'border-[#1D4ED8] text-[#1D4ED8] font-semibold' : 'border-transparent text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Related
              </button>
            </div>

            {/* Panel Content: Activity */}
            {rightPanelTab === 'activity' && (
              <div className="space-y-4 text-[14px] text-[#0F172A]">
                <div className="py-1 space-y-1">
                  <p className="font-medium">
                    Syed Hashim updated Primary IP to 10.142.12.101
                  </p>
                  <span className="text-[12px] text-[#475569] block">2 hours ago</span>
                </div>
                <div className="py-1 space-y-1 border-t border-[#E5E7EB] pt-3">
                  <p className="font-medium">
                    Physical Audit verified by Ananya Roy
                  </p>
                  <span className="text-[12px] text-[#475569] block">3 days ago</span>
                </div>
                <div className="py-1 space-y-1 border-t border-[#E5E7EB] pt-3">
                  <p className="font-medium">
                    Entra ID Sync matched UPN for Syed Hashim
                  </p>
                  <span className="text-[12px] text-[#475569] block">3 weeks ago</span>
                </div>
              </div>
            )}

            {/* Panel Content: Comments */}
            {rightPanelTab === 'comments' && (
              <div className="space-y-4 text-[14px]">
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {comments.map((c) => (
                    <div key={c.id} className="p-3 rounded-[6px] bg-[#F6F7F9] border border-[#E5E7EB] space-y-1">
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="font-medium text-[#0F172A]">{c.author}</span>
                        <span className="text-[12px] text-[#475569]">{c.time}</span>
                      </div>
                      <p className="text-[#0F172A] text-[14px] leading-normal">{c.text}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#E5E7EB] space-y-2">
                  <textarea
                    rows={2}
                    placeholder="Add a comment..."
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    className="w-full p-2.5 text-[14px] border border-[#E5E7EB] rounded-[6px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 bg-white"
                  />
                  <button
                    type="button"
                    onClick={handlePostComment}
                    className="w-full h-[36px] rounded-[6px] bg-[#1D4ED8] text-white font-medium text-[14px] hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 cursor-pointer transition-colors"
                  >
                    Post Comment
                  </button>
                </div>
              </div>
            )}

            {/* Panel Content: Related */}
            {rightPanelTab === 'related' && (
              <div className="space-y-3 text-[14px]">
                <div className="p-3 rounded-[6px] bg-[#F6F7F9] border border-[#E5E7EB] space-y-1">
                  <p className="font-medium text-[#1D4ED8]">Linked Incident</p>
                  <p className="text-[#0F172A] font-mono text-[12px]">INC-2026-401</p>
                  <p className="text-[12px] text-[#475569]">Security Diagnostic Check</p>
                </div>
                <div className="p-3 rounded-[6px] bg-[#F6F7F9] border border-[#E5E7EB] space-y-1">
                  <p className="font-medium text-[#0F172A]">Entra ID Integration</p>
                  <p className="text-[#0F172A]">Automatic Sync Enabled</p>
                  <p className="text-[12px] text-[#475569]">Matched UPN for Syed Hashim</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
