import { TableDefinition } from '../App';

export const expandedItTables: Record<string, Partial<TableDefinition>> = {
  // 1. SAAS RENEWAL WATCH (25 active licenses from production prompt)
  saas_renewal_watch: {
    title: 'SaaS Renewal Watch',
    docType: 'SaaS License Watchlist',
    description: 'Master subscription registry tracking 25 active software licenses, contract values, and vendor commitments.',
    summaryCard: {
      title: 'TOTAL SAAS SPEND',
      value: '$2,192,893.38',
      subtitle: '25 Active Software Contracts Across IT, HR & Ops',
      tone: 'emerald',
      status: 'on_track'
    },
    columns: [
      { key: 'license_code', label: 'LICENSE ID', isLink: true },
      { key: 'software_name', label: 'SOFTWARE / PLATFORM NAME', isLink: true },
      { key: 'vendor_name', label: 'VENDOR / SUPPLIER' },
      { key: 'annual_cost', label: 'ANNUAL COST (USD)', align: 'right' },
      { key: 'category', label: 'CATEGORY', className: 'hidden sm:table-cell' },
      { key: 'renewal_data', label: 'RENEWAL STATUS', isStatus: true }
    ],
    rows: [
      { id: '1', license_code: 'ITL-0002', sub_id: 'ITL-0002', software_name: 'Keka HR Platform', vendor_name: 'Keka Technologies Private', annual_cost: '$70,949.42', category: 'HR Tech & Payroll', renewal_data: 'Active' },
      { id: '2', license_code: 'ITL-0003', sub_id: 'ITL-0003', software_name: 'TimeChamp (Snovasy)', vendor_name: 'SNOVASY SOFTWARE', annual_cost: '$179,186.05', category: 'Workforce Productivity', renewal_data: 'Active' },
      { id: '3', license_code: 'ITL-0004', sub_id: 'ITL-0004', software_name: 'OVHcloud Hosting', vendor_name: 'OVHTECH R&D (INDIA)', annual_cost: '$335,760.44', category: 'Cloud Infrastructure', renewal_data: 'Active' },
      { id: '4', license_code: 'ITL-0005', sub_id: 'ITL-0005', software_name: 'Unified Voice (telecom/dialer)', vendor_name: 'UNIFIED VOICE COMMUNICATIONS', annual_cost: '$783,049.62', category: 'Telecom & Dialer', renewal_data: 'Active' },
      { id: '5', license_code: 'ITL-0006', sub_id: 'ITL-0006', software_name: 'SRVH Alliance VOIP', vendor_name: 'SRVH Alliance Global VOIP', annual_cost: '$87,100.70', category: 'Telecom & SIP', renewal_data: 'Active' },
      { id: '6', license_code: 'ITL-0007', sub_id: 'ITL-0007', software_name: 'Bharat VOIP', vendor_name: 'Bharat Voip Communications', annual_cost: '$318,067.87', category: 'Telecom & Call Center', renewal_data: 'Active' },
      { id: '7', license_code: 'ITL-0009', sub_id: 'ITL-0009', software_name: 'Instaveritas BGV', vendor_name: 'Instaveritas India Private', annual_cost: '$18,664.23', category: 'Background Verification', renewal_data: 'Active' },
      { id: '8', license_code: 'ITL-0010', sub_id: 'ITL-0010', software_name: 'Anthropic API / Claude', vendor_name: 'Anthropic, PBC', annual_cost: '$1,525.22', category: 'Generative AI & LLM', renewal_data: 'Active' },
      { id: '9', license_code: 'ITL-0011', sub_id: 'ITL-0011', software_name: 'Airtable Enterprise', vendor_name: 'Airtable Inc', annual_cost: '$12,955.85', category: 'No-Code Workspace', renewal_data: 'Active' },
      { id: '10', license_code: 'ITL-0012', sub_id: 'ITL-0012', software_name: 'Contabo VPS Hosting', vendor_name: 'Contabo GmbH', annual_cost: '$3,125.23', category: 'Cloud VPS Hosting', renewal_data: 'Active' },
      { id: '11', license_code: 'ITL-0013', sub_id: 'ITL-0013', software_name: 'Sophos Endpoint Central', vendor_name: 'Sophos Technologies', annual_cost: '$0.00', category: 'Endpoint Security', renewal_data: 'Active' },
      { id: '12', license_code: 'ITL-0014', sub_id: 'ITL-0014', software_name: 'Mimecast Email Security', vendor_name: 'Mimecast Services', annual_cost: '$0.00', category: 'Email Gateway', renewal_data: 'Active' },
      { id: '13', license_code: 'ITL-0015', sub_id: 'ITL-0015', software_name: 'GitHub Enterprise', vendor_name: 'GitHub / Microsoft', annual_cost: '$10,100.94', category: 'Developer CI/CD', renewal_data: 'Active' },
      { id: '14', license_code: 'ITL-0016', sub_id: 'ITL-0016', software_name: 'Microsoft 365 / Azure', vendor_name: 'Microsoft Corporation', annual_cost: '$12,005.45', category: 'Cloud Identity & Office', renewal_data: 'Active' },
      { id: '15', license_code: 'ITL-0017', sub_id: 'ITL-0017', software_name: 'Apollo.io Enterprise', vendor_name: 'Apollo GraphQL / Inc', annual_cost: '$30,522.52', category: 'Sales Engagement', renewal_data: 'Active' },
      { id: '16', license_code: 'ITL-0018', sub_id: 'ITL-0018', software_name: 'ZoomInfo SalesOS', vendor_name: 'ZoomInfo Technologies', annual_cost: '$28,379.44', category: 'B2B Intelligence', renewal_data: 'Active' },
      { id: '17', license_code: 'ITL-0019', sub_id: 'ITL-0019', software_name: 'Smartlead AI Outreach', vendor_name: 'SmartLeads AI', annual_cost: '$1,497.86', category: 'Email Automation', renewal_data: 'Active' },
      { id: '18', license_code: 'ITL-0020', sub_id: 'ITL-0020', software_name: 'Adobe Creative Cloud', vendor_name: 'Adobe Inc', annual_cost: '$911.99', category: 'Design & Media', renewal_data: 'Active' },
      { id: '19', license_code: 'ITL-0021', sub_id: 'ITL-0021', software_name: 'Figma Enterprise', vendor_name: 'Figma Inc', annual_cost: '$602.56', category: 'UI/UX Design', renewal_data: 'Active' },
      { id: '20', license_code: 'ITL-0022', sub_id: 'ITL-0022', software_name: 'Vercel Enterprise Pro', vendor_name: 'Vercel Inc', annual_cost: '$634.81', category: 'Web Infrastructure', renewal_data: 'Active' },
      { id: '21', license_code: 'ITL-0023', sub_id: 'ITL-0023', software_name: 'Zoom Video Communications', vendor_name: 'Zoom Video Communications', annual_cost: '$191.02', category: 'Video Meetings', renewal_data: 'Active' },
      { id: '22', license_code: 'ITL-0024', sub_id: 'ITL-0024', software_name: 'LinkedIn (Recruiter/Sales Nav)', vendor_name: 'LinkedIn Corporation', annual_cost: '$106,524.61', category: 'Talent & Sourcing', renewal_data: 'Active' },
      { id: '23', license_code: 'ITL-0025', sub_id: 'ITL-0025', software_name: 'Indeed Smart Sourcing', vendor_name: 'Indeed Inc', annual_cost: '$208,772.73', category: 'Talent Acquisition', renewal_data: 'Active' },
      { id: '24', license_code: 'ITL-0026', sub_id: 'ITL-0026', software_name: 'Resume-Library Portal', vendor_name: 'Resume-Library US', annual_cost: '$10,464.71', category: 'Talent Sourcing', renewal_data: 'Active' },
      { id: '25', license_code: 'ITL-0027', sub_id: 'ITL-0027', software_name: 'Monster Sourcing Suite', vendor_name: 'Monster Worldwide', annual_cost: '$25,920.78', category: 'Talent Acquisition', renewal_data: 'Active' }
    ]
  },

  // 2. EC SOFTWARE TITLE / SOFTWARE LICENSES
  software_licenses: {
    title: 'Software Licenses (EC Software Titles)',
    docType: 'EC Software Title',
    description: 'Enterprise catalog of managed software titles, installations, manufacturer compliance policies, and deployment rules.',
    columns: [
      { key: 'ecsw_id', label: 'EC SOFTWARE ID', isLink: true },
      { key: 'title_name', label: 'SOFTWARE TITLE', isLink: true },
      { key: 'manufacturer', label: 'MANUFACTURER' },
      { key: 'version', label: 'VERSION', className: 'hidden sm:table-cell' },
      { key: 'installations', label: 'INSTALLED SEATS', align: 'right' },
      { key: 'policy_status', label: 'POLICY STATE', isStatus: true }
    ],
    rows: [
      { id: '1', ecsw_id: 'ECSW-6594', sub_id: 'ECSW-6594', title_name: 'Claude (Software)', manufacturer: 'Anthropic, PBC', version: '2.373371.0', installations: '0', policy_status: 'Usage Prohibited' },
      { id: '2', ecsw_id: 'ECSW-6595', sub_id: 'ECSW-6595', title_name: 'Microsoft 365 Apps for Enterprise', manufacturer: 'Microsoft Corporation', version: '16.0.17328', installations: '542', policy_status: 'Approved' },
      { id: '3', ecsw_id: 'ECSW-6596', sub_id: 'ECSW-6596', title_name: 'Keka HR Desktop Companion', manufacturer: 'Keka Technologies', version: '4.12.0', installations: '320', policy_status: 'Approved' },
      { id: '4', ecsw_id: 'ECSW-6597', sub_id: 'ECSW-6597', title_name: 'TimeChamp Tracker Agent', manufacturer: 'SNOVASY SOFTWARE', version: '3.8.1', installations: '410', policy_status: 'Approved' },
      { id: '5', ecsw_id: 'ECSW-6598', sub_id: 'ECSW-6598', title_name: 'Sophos Endpoint Protection', manufacturer: 'Sophos Ltd', version: '10.8.9', installations: '518', policy_status: 'Approved' },
      { id: '6', ecsw_id: 'ECSW-6599', sub_id: 'ECSW-6599', title_name: 'Mimecast Email Security Plugin', manufacturer: 'Mimecast Services', version: '7.2.1', installations: '540', policy_status: 'Approved' },
      { id: '7', ecsw_id: 'ECSW-6600', sub_id: 'ECSW-6600', title_name: 'JetBrains All Products Pack', manufacturer: 'JetBrains s.r.o.', version: '2024.2.1', installations: '85', policy_status: 'Approved' },
      { id: '8', ecsw_id: 'ECSW-6601', sub_id: 'ECSW-6601', title_name: 'Adobe Creative Cloud 2024', manufacturer: 'Adobe Inc.', version: '6.1.0', installations: '42', policy_status: 'Approved' },
      { id: '9', ecsw_id: 'ECSW-6602', sub_id: 'ECSW-6602', title_name: 'Docker Desktop Enterprise', manufacturer: 'Docker Inc', version: '4.30.0', installations: '110', policy_status: 'Approved' },
      { id: '10', ecsw_id: 'ECSW-6603', sub_id: 'ECSW-6603', title_name: 'Postman Enterprise API Client', manufacturer: 'Postman Inc', version: '11.2.0', installations: '145', policy_status: 'Approved' },
      { id: '11', ecsw_id: 'ECSW-6604', sub_id: 'ECSW-6604', title_name: 'Airtable Desktop Workspace', manufacturer: 'Airtable Inc', version: '2.1.4', installations: '65', policy_status: 'Approved' },
      { id: '12', ecsw_id: 'ECSW-6605', sub_id: 'ECSW-6605', title_name: 'Zoom Workplace Client', manufacturer: 'Zoom Video Comms', version: '6.0.2', installations: '480', policy_status: 'Approved' }
    ]
  },

  // 3. ENTRA GROUPS (58 security & distribution groups)
  entra_groups: {
    title: 'Entra Groups',
    docType: 'Security Group',
    description: 'Microsoft Entra ID security groups, distribution lists, and conditional access scope containers (58 total).',
    summaryCard: {
      title: 'ENTRA GROUPS',
      value: 58,
      subtitle: '32 Security, 18 Dynamic, 8 Mail-Enabled',
      tone: 'blue',
      status: 'info'
    },
    columns: [
      { key: 'group_id', label: 'GROUP CODE', isLink: true },
      { key: 'group_name', label: 'ENTRA GROUP NAME', isLink: true },
      { key: 'group_type', label: 'TYPE', className: 'hidden sm:table-cell' },
      { key: 'member_count', label: 'MEMBERS', align: 'right', className: 'hidden md:table-cell' },
      { key: 'security_level', label: 'SECURITY POSTURE', isStatus: true }
    ],
    rows: [
      { id: '1', group_id: 'EDRP-0794', sub_id: 'EDRP-0794', group_name: 'DnsUpdateProxy', group_type: 'Security Group', member_count: '14', security_level: 'Critical' },
      { id: '2', group_id: 'EGRP-1002', sub_id: 'EGRP-1002', group_name: 'POL-ATS-SSO', group_type: 'Conditional Access Policy', member_count: '240', security_level: 'Active' },
      { id: '3', group_id: 'EGRP-1003', sub_id: 'EGRP-1003', group_name: 'BDM Group', group_type: 'Security Group', member_count: '18', security_level: 'Active' },
      { id: '4', group_id: 'EGRP-1004', sub_id: 'EGRP-1004', group_name: 'POL-Claude-SSO', group_type: 'Conditional Access Policy', member_count: '8', security_level: 'High Risk' },
      { id: '5', group_id: 'EGRP-1005', sub_id: 'EGRP-1005', group_name: "Adam's Team", group_type: 'Microsoft 365 Team', member_count: '12', security_level: 'Active' },
      { id: '6', group_id: 'EGRP-1006', sub_id: 'EGRP-1006', group_name: 'AS-Finance', group_type: 'Security Group', member_count: '34', security_level: 'Active' },
      { id: '7', group_id: 'EGRP-1007', sub_id: 'EGRP-1007', group_name: 'POL-Engineering', group_type: 'Conditional Access Policy', member_count: '185', security_level: 'Active' },
      { id: '8', group_id: 'EGRP-1008', sub_id: 'EGRP-1008', group_name: 'IT Platform Reliability', group_type: 'Security Group', member_count: '22', security_level: 'Critical' },
      { id: '9', group_id: 'EGRP-1009', sub_id: 'EGRP-1009', group_name: 'DHCP Users', group_type: 'Security Group', member_count: '42', security_level: 'Active' },
      { id: '10', group_id: 'EGRP-1010', sub_id: 'EGRP-1010', group_name: 'AS-Engineering', group_type: 'Security Group', member_count: '190', security_level: 'Active' },
      { id: '11', group_id: 'EGRP-1011', sub_id: 'EGRP-1011', group_name: 'AS-HR', group_type: 'Security Group', member_count: '28', security_level: 'Active' },
      { id: '12', group_id: 'EGRP-1012', sub_id: 'EGRP-1012', group_name: 'POL-HR', group_type: 'Conditional Access Policy', member_count: '28', security_level: 'Active' },
      { id: '13', group_id: 'EGRP-1013', sub_id: 'EGRP-1013', group_name: 'AS-Research', group_type: 'Security Group', member_count: '15', security_level: 'Active' },
      { id: '14', group_id: 'EGRP-1014', sub_id: 'EGRP-1014', group_name: 'CA-International-Travel', group_type: 'Conditional Access Scope', member_count: '6', security_level: 'High Risk' },
      { id: '15', group_id: 'EGRP-1015', sub_id: 'EGRP-1015', group_name: 'AAD DC Administrators', group_type: 'Privileged Role Group', member_count: '3', security_level: 'Critical' },
      { id: '16', group_id: 'EGRP-1016', sub_id: 'EGRP-1016', group_name: 'POL-Digital', group_type: 'Conditional Access Policy', member_count: '45', security_level: 'Active' },
      { id: '17', group_id: 'EGRP-1017', sub_id: 'EGRP-1017', group_name: 'POL-Finance', group_type: 'Conditional Access Policy', member_count: '34', security_level: 'Active' },
      { id: '18', group_id: 'EGRP-1018', sub_id: 'EGRP-1018', group_name: 'Access-Denied Assistance Users', group_type: 'Security Group', member_count: '120', security_level: 'Active' },
      { id: '19', group_id: 'EGRP-1019', sub_id: 'EGRP-1019', group_name: 'M365-Research', group_type: 'Microsoft 365 Group', member_count: '15', security_level: 'Active' },
      { id: '20', group_id: 'EGRP-1020', sub_id: 'EGRP-1020', group_name: 'DEV-Windows-10', group_type: 'Intune Device Group', member_count: '310', security_level: 'Active' },
      { id: '21', group_id: 'EGRP-1021', sub_id: 'EGRP-1021', group_name: 'SG-DevOps-Pipeline', group_type: 'Security Group', member_count: '48', security_level: 'Active' },
      { id: '22', group_id: 'EGRP-1022', sub_id: 'EGRP-1022', group_name: 'SG-Executive-Board', group_type: 'Security Group', member_count: '7', security_level: 'Critical' },
      { id: '23', group_id: 'EGRP-1023', sub_id: 'EGRP-1023', group_name: 'SG-Bangalore-SiteAdmins', group_type: 'Security Group', member_count: '11', security_level: 'Active' },
      { id: '24', group_id: 'EGRP-1024', sub_id: 'EGRP-1024', group_name: 'SG-Delhi-SiteAdmins', group_type: 'Security Group', member_count: '8', security_level: 'Active' },
      { id: '25', group_id: 'EGRP-1025', sub_id: 'EGRP-1025', group_name: 'SG-Mumbai-SiteAdmins', group_type: 'Security Group', member_count: '6', security_level: 'Active' }
    ]
  },

  // 4. PORTAL ACCESS / ENTRA APPLICATIONS (77 registered enterprise applications)
  portal_access: {
    title: 'Portal Access & Enterprise Apps',
    docType: 'Enterprise Application',
    description: 'Microsoft Entra ID single sign-on app gallery and API integrations (77 registered enterprise apps).',
    summaryCard: {
      title: 'REGISTERED APPS',
      value: 77,
      subtitle: 'SAML 2.0 / OAuth 2.0 Enterprise Integrations',
      tone: 'emerald',
      status: 'on_track'
    },
    columns: [
      { key: 'app_id', label: 'APP CODE', isLink: true },
      { key: 'app_name', label: 'ENTERPRISE APPLICATION NAME', isLink: true },
      { key: 'sso_type', label: 'AUTH / PROTOCOL', className: 'hidden sm:table-cell' },
      { key: 'publisher', label: 'PUBLISHER', className: 'hidden md:table-cell' },
      { key: 'status', label: 'SSO STATUS', isStatus: true }
    ],
    rows: [
      { id: '1', app_id: 'EAP-0064', sub_id: 'EAP-0064', app_name: 'Oorwin ATS Recruitment Platform', sso_type: 'SAML 2.0 SSO', publisher: 'Oorwin Inc', status: 'Approved' },
      { id: '2', app_id: 'EAP-0077', sub_id: 'EAP-0077', app_name: 'GitHub Team Sync Connector', sso_type: 'OAuth 2.0 + SCIM', publisher: 'GitHub Inc', status: 'Approved' },
      { id: '3', app_id: 'EAP-0078', sub_id: 'EAP-0078', app_name: 'Code42 Email Data Connector', sso_type: 'API Permission', publisher: 'Code42 Software', status: 'Approved' },
      { id: '4', app_id: 'EAP-0079', sub_id: 'EAP-0079', app_name: 'Filestack Cloud Storage', sso_type: 'OAuth 2.0', publisher: 'Filestack Tech', status: 'Approved' },
      { id: '5', app_id: 'EAP-0080', sub_id: 'EAP-0080', app_name: 'eM Client Pro Suite', sso_type: 'Exchange Web API', publisher: 'eM Client s.r.o.', status: 'Approved' },
      { id: '6', app_id: 'EAP-0081', sub_id: 'EAP-0081', app_name: 'Plum Wellness Portal', sso_type: 'OIDC SSO', publisher: 'Plum Insurance', status: 'Approved' },
      { id: '7', app_id: 'EAP-0082', sub_id: 'EAP-0082', app_name: 'OneDrive Client for Linux', sso_type: 'OAuth 2.0 Device Code', publisher: 'Microsoft Community', status: 'Approved' },
      { id: '8', app_id: 'EAP-0083', sub_id: 'EAP-0083', app_name: 'Thunderbird Mail Sync', sso_type: 'IMAP OAuth2', publisher: 'Mozilla Foundation', status: 'Approved' },
      { id: '9', app_id: 'EAP-0084', sub_id: 'EAP-0084', app_name: 'Zapier Outlook Connector', sso_type: 'OAuth 2.0 Grant', publisher: 'Zapier Inc', status: 'Approved' },
      { id: '10', app_id: 'EAP-0085', sub_id: 'EAP-0085', app_name: 'Microsoft Graph CLI Tool', sso_type: 'Delegated Scope', publisher: 'Microsoft Corp', status: 'Approved' },
      { id: '11', app_id: 'EAP-0086', sub_id: 'EAP-0086', app_name: 'Keka HR SSO Portal', sso_type: 'SAML 2.0 Federation', publisher: 'Keka Tech', status: 'Approved' },
      { id: '12', app_id: 'EAP-0087', sub_id: 'EAP-0087', app_name: 'Zoho Books Integration', sso_type: 'OAuth 2.0 API', publisher: 'Zoho Corp', status: 'Approved' },
      { id: '13', app_id: 'EAP-0088', sub_id: 'EAP-0088', app_name: 'Snavio Business Modeler', sso_type: 'SAML 2.0', publisher: 'SAP Signavio', status: 'Approved' },
      { id: '14', app_id: 'EAP-0089', sub_id: 'EAP-0089', app_name: 'NAA Mimecast Secure Relay', sso_type: 'API Service Principal', publisher: 'Mimecast', status: 'Approved' },
      { id: '15', app_id: 'EAP-0090', sub_id: 'EAP-0090', app_name: 'Workable Recruiting Suite', sso_type: 'OIDC SSO', publisher: 'Workable Software', status: 'Approved' },
      { id: '16', app_id: 'EAP-0091', sub_id: 'EAP-0091', app_name: 'M365 MCP Client for Claude AI', sso_type: 'Custom API Agent', publisher: 'Anthropic / ProficientNow', status: 'In Review' },
      { id: '17', app_id: 'EAP-0092', sub_id: 'EAP-0092', app_name: 'ContactOut Chrome Extension', sso_type: 'Browser OAuth', publisher: 'ContactOut Inc', status: 'Approved' },
      { id: '18', app_id: 'EAP-0093', sub_id: 'EAP-0093', app_name: 'LinkedIn Sales Navigator SSO', sso_type: 'SAML 2.0', publisher: 'LinkedIn Corp', status: 'Approved' }
    ]
  },

  // 5. ASSET EVENTS
  asset_events: {
    title: 'Asset Events (CMDB Audit Log)',
    docType: 'Asset Event',
    description: 'Real-time lifecycle activity log tracking transfers, deployments, repairs, physical audits, and disposals.',
    columns: [
      { key: 'event_id', label: 'EVENT ID', isLink: true },
      { key: 'asset_id', label: 'ASSET ID', className: 'hidden sm:table-cell' },
      { key: 'asset_name', label: 'ASSET NAME', isLink: true },
      { key: 'event_type', label: 'EVENT TYPE' },
      { key: 'initiated_by', label: 'INITIATED BY', className: 'hidden md:table-cell' },
      { key: 'timestamp', label: 'TIMESTAMP', className: 'hidden lg:table-cell' },
      { key: 'event_details', label: 'EVENT DETAILS', className: 'hidden xl:table-cell' },
      { key: 'status', label: 'STATUS', isStatus: true }
    ],
    rows: [
      { id: '1', event_id: 'EVT-2024-0891', sub_id: 'EVT-2024-0891', asset_id: 'ITA-00601', asset_name: 'Lenovo ThinkPad X1 Carbon Gen 11', event_type: 'Transfer Custody', initiated_by: 'Syed Hashim', timestamp: '2024-10-26 09:15', event_details: 'Assigned to Ananya Roy (Design Lead)', status: 'Completed' },
      { id: '2', event_id: 'EVT-2024-0890', sub_id: 'EVT-2024-0890', asset_id: 'ITA-00602', asset_name: 'Dell Latitude 5440 Core i7', event_type: 'Audit Physical Scan', initiated_by: 'Ananya Roy', timestamp: '2024-10-25 14:30', event_details: 'Physical RFID barcode scanned in Bangalore Fl 3', status: 'Verified' },
      { id: '3', event_id: 'EVT-2024-0889', sub_id: 'EVT-2024-0889', asset_id: 'ITA-00603', asset_name: 'Apple MacBook Pro 16" M3 Max', event_type: 'Repair Ticket Opened', initiated_by: 'Vikram Sethi', timestamp: '2024-10-24 11:20', event_details: 'Trackpad responsiveness diagnostic sent to Apple BKC', status: 'In Repair' },
      { id: '4', event_id: 'EVT-2024-0888', sub_id: 'EVT-2024-0888', asset_id: 'ITA-00604', asset_name: 'Dell PowerEdge R750xs Server', event_type: 'Rack Deployment', initiated_by: 'Tajammul Farooq', timestamp: '2024-10-23 16:45', event_details: 'Mounted in Server Room Rack B04', status: 'Completed' },
      { id: '5', event_id: 'EVT-2024-0887', sub_id: 'EVT-2024-0887', asset_id: 'ITA-00608', asset_name: 'Cisco Meraki MX85 Firewall', event_type: 'Firmware Upgrade', initiated_by: 'Network Ops', timestamp: '2024-10-22 22:00', event_details: 'Firmware updated to v17.9.4 Security Release', status: 'Completed' },
      { id: '6', event_id: 'EVT-2024-0886', sub_id: 'EVT-2024-0886', asset_id: 'ITA-00606', asset_name: 'Apple iPhone 15 Pro Enterprise', event_type: 'E-SIM Provisioning', initiated_by: 'Syed Hashim', timestamp: '2024-10-21 10:05', event_details: 'E-SIM profile attached via Airtel Enterprise', status: 'Completed' },
      { id: '7', event_id: 'EVT-2024-0885', sub_id: 'EVT-2024-0885', asset_id: 'ITA-00612', asset_name: 'HP EliteBook 840 G10', event_type: 'Offboarding Wipe', initiated_by: 'IT Security', timestamp: '2024-10-20 18:00', event_details: 'Remote BitLocker wipe executed via Intune', status: 'Completed' },
      { id: '8', event_id: 'EVT-2024-0884', sub_id: 'EVT-2024-0884', asset_id: 'ITA-00615', asset_name: 'Dell UltraSharp 32" 4K Monitor', event_type: 'Stock Reassignment', initiated_by: 'Pooja Nair', timestamp: '2024-10-19 13:40', event_details: 'Moved from Storage Closet B to Workstation 402', status: 'Completed' }
    ]
  },

  // 6. WARRANTY EXPIRING
  warranty_expiring: {
    title: 'Warranty Expiring',
    docType: 'Warranty Report',
    description: 'Hardware assets ending OEM manufacturer warranty within 90 days requiring renewal quotes or replacement.',
    summaryCard: {
      title: 'EXPIRING IN 30 DAYS',
      value: 12,
      subtitle: 'Dell, Lenovo, and Cisco OEM Support Commitments',
      tone: 'amber',
      status: 'upcoming'
    },
    columns: [
      { key: 'asset_id', label: 'ASSET ID', isLink: true },
      { key: 'asset_name', label: 'ASSET NAME', isLink: true },
      { key: 'manufacturer', label: 'MANUFACTURER', className: 'hidden sm:table-cell' },
      { key: 'serial_no', label: 'SERIAL NO', className: 'hidden md:table-cell' },
      { key: 'warranty_end', label: 'WARRANTY END' },
      { key: 'days_left', label: 'DAYS REMAINING' },
      { key: 'support_vendor', label: 'OEM VENDOR', className: 'hidden lg:table-cell' },
      { key: 'action_status', label: 'STATUS', isStatus: true }
    ],
    rows: [
      { id: '1', asset_id: 'ITA-00512', sub_id: 'ITA-00512', asset_name: 'Dell Latitude 7420 Core i7', manufacturer: 'Dell', serial_no: 'SN-DEL-992101', warranty_end: '2024-11-10', days_left: '14 days', support_vendor: 'Dell ProSupport Plus', action_status: 'Renewal Pending' },
      { id: '2', asset_id: 'ITA-00518', sub_id: 'ITA-00518', asset_name: 'Lenovo ThinkPad T14 Gen 2', manufacturer: 'Lenovo', serial_no: 'SN-LEN-881240', warranty_end: '2024-11-16', days_left: '20 days', support_vendor: 'Lenovo Premier Support', action_status: 'Quote Received' },
      { id: '3', asset_id: 'ITA-00522', sub_id: 'ITA-00522', asset_name: 'Cisco Catalyst 9300 Switch', manufacturer: 'Cisco', serial_no: 'FOC2419L0AB', warranty_end: '2024-11-28', days_left: '32 days', support_vendor: 'Cisco Smart Net Total Care', action_status: 'Renewal Pending' },
      { id: '4', asset_id: 'ITA-00529', sub_id: 'ITA-00529', asset_name: 'Apple MacBook Pro 14" M2 Pro', manufacturer: 'Apple', serial_no: 'C02GX011MD6M', warranty_end: '2024-12-05', days_left: '39 days', support_vendor: 'AppleCare for Enterprise', action_status: 'Approved' },
      { id: '5', asset_id: 'ITA-00534', sub_id: 'ITA-00534', asset_name: 'HP PowerEdge Server R640', manufacturer: 'HP Enterprise', serial_no: 'SGH910041B', warranty_end: '2024-12-15', days_left: '49 days', support_vendor: 'HPE Pointnext Tech Care', action_status: 'Quote Received' },
      { id: '6', asset_id: 'ITA-00540', sub_id: 'ITA-00540', asset_name: 'Poly Studio X50 Video Bar', manufacturer: 'Polycom', serial_no: '8220194411', warranty_end: '2024-12-22', days_left: '56 days', support_vendor: 'Poly Partner Premier', action_status: 'Renewal Pending' }
    ]
  },

  // 7. PHYSICAL AUDIT DUE
  physical_audit_due: {
    title: 'Physical Audit Due',
    docType: 'Audit Schedule',
    description: 'Hardware assets due for physical barcode/RFID tag verification across Bangalore, Delhi, and Mumbai facilities.',
    summaryCard: {
      title: 'AUDITS OVERDUE',
      value: 12,
      subtitle: 'Bangalore Fl 3 (8), Delhi CyberCity (4)',
      tone: 'red',
      status: 'action'
    },
    columns: [
      { key: 'asset_id', label: 'ASSET ID', isLink: true },
      { key: 'asset_name', label: 'ASSET NAME', isLink: true },
      { key: 'last_audit_date', label: 'LAST AUDIT', className: 'hidden md:table-cell' },
      { key: 'audit_location', label: 'FACILITY LOCATION', className: 'hidden sm:table-cell' },
      { key: 'custodian', label: 'CUSTODIAN / OWNER', className: 'hidden lg:table-cell' },
      { key: 'status', label: 'AUDIT STATE', isStatus: true },
      { key: 'due_date', label: 'DUE DATE', className: 'hidden lg:table-cell' }
    ],
    rows: [
      { id: '1', asset_id: 'AUD-2026-11', sub_id: 'AUD-2026-11', asset_name: 'Cisco Catalyst Switch 9300', last_audit_date: '2025-10-15', audit_location: 'Bangalore - Rack B04', custodian: 'NetSec Team', status: 'Overdue', due_date: '2026-10-15' },
      { id: '2', asset_id: 'AUD-2026-12', sub_id: 'AUD-2026-12', asset_name: 'Poly Studio Video Bar 4K', last_audit_date: '2025-11-01', audit_location: 'Bangalore - Boardroom 3A', custodian: 'AV Facilities', status: 'Due Today', due_date: '2026-10-27' },
      { id: '3', asset_id: 'AUD-2026-13', sub_id: 'AUD-2026-13', asset_name: 'Dell PowerEdge R750xs Server', last_audit_date: '2025-09-20', audit_location: 'Delhi CyberCity - Server Rm', custodian: 'Infra Support', status: 'Overdue', due_date: '2026-09-20' },
      { id: '4', asset_id: 'AUD-2026-14', sub_id: 'AUD-2026-14', asset_name: 'Apple Studio Display 27"', last_audit_date: '2025-10-01', audit_location: 'Mumbai BKC - Fl 4 Desk 12', custodian: 'Design Lead', status: 'Scheduled', due_date: '2026-11-05' },
      { id: '5', asset_id: 'AUD-2026-15', sub_id: 'AUD-2026-15', asset_name: 'Lenovo ThinkPad X1 Gen 11', last_audit_date: '2025-10-10', audit_location: 'Bangalore - Executive Wing', custodian: 'VP Operations', status: 'Verified', due_date: '2026-11-10' }
    ]
  },

  // 8. LICENSE COMPLIANCE
  license_compliance: {
    title: 'License Compliance Audit',
    docType: 'Compliance Audit',
    description: 'Entitlement reconciliation auditing purchased software seat quotas against active tenant deployments.',
    summaryCard: {
      title: 'NON-COMPLIANT SUITES',
      value: 3,
      subtitle: 'Microsoft 365 E5 (+42 seats), JetBrains (+8 seats)',
      tone: 'amber',
      status: 'upcoming'
    },
    columns: [
      { key: 'license_id', label: 'AUDIT ID', isLink: true },
      { key: 'software_name', label: 'SOFTWARE SUITE', isLink: true },
      { key: 'allocated_seats', label: 'PURCHASED SEATS', align: 'right', className: 'hidden sm:table-cell' },
      { key: 'used_seats', label: 'ACTIVE DEPLOYMENTS', align: 'right', className: 'hidden sm:table-cell' },
      { key: 'compliance_status', label: 'COMPLIANCE POSTURE', isStatus: true },
      { key: 'action_required', label: 'RECOMMENDED ACTION', className: 'hidden md:table-cell' }
    ],
    rows: [
      { id: '1', license_id: 'CMP-LIC-01', sub_id: 'CMP-LIC-01', software_name: 'Microsoft 365 E5 Suite', allocated_seats: '500', used_seats: '542', compliance_status: 'Overallocated', action_required: 'True-Up Payment Required (+42)' },
      { id: '2', license_id: 'CMP-LIC-02', sub_id: 'CMP-LIC-02', software_name: 'Adobe Creative Cloud Enterprise', allocated_seats: '45', used_seats: '42', compliance_status: 'Compliant', action_required: 'Maintain Buffer (+3)' },
      { id: '3', license_id: 'CMP-LIC-03', sub_id: 'CMP-LIC-03', software_name: 'JetBrains All Products Pack', allocated_seats: '80', used_seats: '88', compliance_status: 'Overallocated', action_required: 'Purchase 8 Additional Licenses' },
      { id: '4', license_id: 'CMP-LIC-04', sub_id: 'CMP-LIC-04', software_name: 'Zoom Business Enterprise', allocated_seats: '500', used_seats: '480', compliance_status: 'Compliant', action_required: 'Reclaim 20 Idle Seats' },
      { id: '5', license_id: 'CMP-LIC-05', sub_id: 'CMP-LIC-05', software_name: 'Salesforce Unlimited CRM', allocated_seats: '150', used_seats: '138', compliance_status: 'Compliant', action_required: 'Downsize on Next Renewal' },
      { id: '6', license_id: 'CMP-LIC-06', sub_id: 'CMP-LIC-06', software_name: 'Claude AI Enterprise Workspace', allocated_seats: '25', used_seats: '0', compliance_status: 'Not Applicable', action_required: 'Policy Blocked' }
    ]
  },

  // 9. ENTRA USERS
  entra_users: {
    title: 'Entra Users Directory',
    docType: 'Directory User',
    description: 'Microsoft Entra ID cloud user directory with authentication MFA posture and identity status.',
    summaryCard: {
      title: 'ACTIVE TENANT USERS',
      value: 542,
      subtitle: '98.5% MFA Enrolled (FIDO2 / Authenticator)',
      tone: 'emerald',
      status: 'on_track'
    },
    columns: [
      { key: 'account_upn', label: 'ACCOUNT (UPN)', isLink: true },
      { key: 'display_name', label: 'DISPLAY NAME', isLink: true },
      { key: 'department', label: 'DEPARTMENT', className: 'hidden sm:table-cell' },
      { key: 'job_title', label: 'JOB TITLE', className: 'hidden md:table-cell' },
      { key: 'mfa_posture', label: 'MFA POSTURE', className: 'hidden lg:table-cell' },
      { key: 'status', label: 'ACCOUNT STATUS', isStatus: true }
    ],
    rows: [
      { id: '1', account_upn: 'syed.hashim@proficientnow.com', sub_id: 'UPN-HASHIM', display_name: 'Syed Hashim', department: 'IT Infrastructure', job_title: 'Lead Systems Engineer', mfa_posture: 'FIDO2 Hardware Key', status: 'Active' },
      { id: '2', account_upn: 'ananya.roy@proficientnow.com', sub_id: 'UPN-ROY', display_name: 'Ananya Roy', department: 'Product Design', job_title: 'Lead UX Architect', mfa_posture: 'Microsoft Authenticator', status: 'Active' },
      { id: '3', account_upn: 'imran.shaikh@proficientnow.com', sub_id: 'UPN-SHAIKH', display_name: 'Imran Shaikh', department: 'DevOps & SRE', job_title: 'Senior DevOps Specialist', mfa_posture: 'FIDO2 Hardware Key', status: 'Active' },
      { id: '4', account_upn: 'maya.chen@proficientnow.com', sub_id: 'UPN-CHEN', display_name: 'Maya Chen', department: 'HR & People Ops', job_title: 'HR Business Partner', mfa_posture: 'Windows Hello', status: 'Active' },
      { id: '5', account_upn: 'vikram.sethi@proficientnow.com', sub_id: 'UPN-SETHI', display_name: 'Vikram Sethi', department: 'IT Operations', job_title: 'IT Helpdesk Analyst', mfa_posture: 'Microsoft Authenticator', status: 'Active' },
      { id: '6', account_upn: 'pooja.nair@proficientnow.com', sub_id: 'UPN-NAIR', display_name: 'Pooja Nair', department: 'Finance & Audit', job_title: 'Senior Financial Controller', mfa_posture: 'FIDO2 Hardware Key', status: 'Active' },
      { id: '7', account_upn: 'tajammul.farooq@proficientnow.com', sub_id: 'UPN-FAROOQ', display_name: 'Tajammul Farooq', department: 'Security Ops', job_title: 'SOC Lead Analyst', mfa_posture: 'FIDO2 Hardware Key', status: 'Active' },
      { id: '8', account_upn: 'kavita.menon@proficientnow.com', sub_id: 'UPN-MENON', display_name: 'Kavita Menon', department: 'Talent Acquisition', job_title: 'Lead Recruiter', mfa_posture: 'Microsoft Authenticator', status: 'Active' },
      { id: '9', account_upn: 'david.miller@proficientnow.com', sub_id: 'UPN-MILLER', display_name: 'David Miller', department: 'Sales Operations', job_title: 'Former AE', mfa_posture: 'Disabled', status: 'Retired' },
      { id: '10', account_upn: 'sarah.jenkins@proficientnow.com', sub_id: 'UPN-JENKINS', display_name: 'Sarah Jenkins', department: 'Engineering', job_title: 'Former Staff Engineer', mfa_posture: 'Disabled', status: 'Retired' }
    ]
  },

  // 10. DIRECTORY ROLES
  directory_roles: {
    title: 'Directory Roles & Privileged Access',
    docType: 'Directory Role',
    description: 'Microsoft Entra ID privileged directory administrative roles and Privileged Identity Management (PIM) assignments.',
    columns: [
      { key: 'role_id', label: 'ROLE ID', isLink: true },
      { key: 'role_name', label: 'ADMINISTRATIVE ROLE NAME', isLink: true },
      { key: 'assigned_users', label: 'ASSIGNED USERS', align: 'right', className: 'hidden sm:table-cell' },
      { key: 'permission_level', label: 'PRIVILEGE TIER', className: 'hidden md:table-cell' },
      { key: 'status', label: 'AUDIT POSTURE', isStatus: true }
    ],
    rows: [
      { id: '1', role_id: 'ROL-DIR-01', sub_id: 'ROL-DIR-01', role_name: 'Global Administrator', assigned_users: '3', permission_level: 'Critical (Tier 0)', status: 'Quarterly Audit' },
      { id: '2', role_id: 'ROL-DIR-02', sub_id: 'ROL-DIR-02', role_name: 'User Administrator', assigned_users: '5', permission_level: 'High (Tier 1)', status: 'Compliant' },
      { id: '3', role_id: 'ROL-DIR-03', sub_id: 'ROL-DIR-03', role_name: 'Privileged Role Administrator', assigned_users: '2', permission_level: 'Critical (Tier 0)', status: 'Verified' },
      { id: '4', role_id: 'ROL-DIR-04', sub_id: 'ROL-DIR-04', role_name: 'Security Administrator', assigned_users: '4', permission_level: 'High (Tier 1)', status: 'Compliant' },
      { id: '5', role_id: 'ROL-DIR-05', sub_id: 'ROL-DIR-05', role_name: 'Exchange Administrator', assigned_users: '3', permission_level: 'Medium (Tier 2)', status: 'Compliant' },
      { id: '6', role_id: 'ROL-DIR-06', sub_id: 'ROL-DIR-06', role_name: 'Teams Administrator', assigned_users: '4', permission_level: 'Medium (Tier 2)', status: 'Compliant' },
      { id: '7', role_id: 'ROL-DIR-07', sub_id: 'ROL-DIR-07', role_name: 'Compliance Administrator', assigned_users: '2', permission_level: 'High (Tier 1)', status: 'Compliant' },
      { id: '8', role_id: 'ROL-DIR-08', sub_id: 'ROL-DIR-08', role_name: 'Password Administrator', assigned_users: '6', permission_level: 'Medium (Tier 2)', status: 'Compliant' }
    ]
  },

  // 11. COMPLIANCE REPORTS
  compliance_reports: {
    title: 'Compliance Reports & Regulatory Frameworks',
    docType: 'Compliance Report',
    description: 'Corporate security audits, ISO 27001 evidence packages, SOC 2 Type II attestations, and CERT-In compliance filings.',
    columns: [
      { key: 'report_id', label: 'REPORT CODE', isLink: true },
      { key: 'report_name', label: 'AUDIT REPORT TITLE', isLink: true },
      { key: 'framework', label: 'FRAMEWORK / REGULATION', className: 'hidden sm:table-cell' },
      { key: 'audit_period', label: 'AUDIT PERIOD', className: 'hidden md:table-cell' },
      { key: 'status', label: 'COMPLIANCE POSTURE', isStatus: true }
    ],
    rows: [
      { id: '1', report_id: 'CMP-2026-Q4', sub_id: 'CMP-2026-Q4', report_name: 'ISO 27001:2022 Annual Surveillance Audit', framework: 'ISO/IEC 27001', audit_period: '2026 Q3-Q4', status: 'Healthy' },
      { id: '2', report_id: 'CMP-2026-SOC', sub_id: 'CMP-2026-SOC', report_name: 'SOC 2 Type II Security & Trust Report', framework: 'AICPA SOC 2', audit_period: '2025-2026 Annual', status: 'Verified' },
      { id: '3', report_id: 'CMP-2026-GDPR', sub_id: 'CMP-2026-GDPR', report_name: 'GDPR / DPDP Act Data Privacy Impact Audit', framework: 'EU GDPR & India DPDP', audit_period: '2026 Q3', status: 'Healthy' },
      { id: '4', report_id: 'CMP-2026-CERT', sub_id: 'CMP-2026-CERT', report_name: 'CERT-In Cyber Security Direction Compliance', framework: 'CERT-In India', audit_period: '2026 H2', status: 'Healthy' },
      { id: '5', report_id: 'CMP-2026-PCI', sub_id: 'CMP-2026-PCI', report_name: 'PCI-DSS v4.0 Merchant Readiness Check', framework: 'PCI-DSS v4.0', audit_period: '2026 Q4', status: 'Review Needed' }
    ]
  },

  // 12. SECURITY AUDIT
  security_audit: {
    title: 'Security Audit & Vulnerability Scanning',
    docType: 'Security Finding',
    description: 'Continuous security posture assessments, Microsoft Defender for Cloud score, and Intune configuration baseline checks.',
    columns: [
      { key: 'audit_id', label: 'AUDIT CODE', isLink: true },
      { key: 'target_system', label: 'TARGET SYSTEM / BASELINE', isLink: true },
      { key: 'finding_count', label: 'OPEN FINDINGS', align: 'right', className: 'hidden sm:table-cell' },
      { key: 'risk_level', label: 'SEVERITY TIER', className: 'hidden md:table-cell' },
      { key: 'status', label: 'VERIFICATION STATE', isStatus: true }
    ],
    rows: [
      { id: '1', audit_id: 'AUD-SEC-01', sub_id: 'AUD-SEC-01', target_system: 'Endpoint Intune Security Baseline v2.4', finding_count: '2', risk_level: 'Low Risk', status: 'Verified' },
      { id: '2', audit_id: 'AUD-SEC-02', sub_id: 'AUD-SEC-02', target_system: 'Azure Infrastructure Identity & IAM Audit', finding_count: '0', risk_level: 'None', status: 'Verified' },
      { id: '3', audit_id: 'AUD-SEC-03', sub_id: 'AUD-SEC-03', target_system: 'Office 365 Exchange Online Anti-Phishing Rules', finding_count: '1', risk_level: 'Medium Risk', status: 'In Repair' },
      { id: '4', audit_id: 'AUD-SEC-04', sub_id: 'AUD-SEC-04', target_system: 'Cisco Meraki Perimeter Firewall Policy', finding_count: '0', risk_level: 'None', status: 'Verified' },
      { id: '5', audit_id: 'AUD-SEC-05', sub_id: 'AUD-SEC-05', target_system: 'TLS 1.2 Deprecation & Cipher Alignment', finding_count: '3', risk_level: 'Medium Risk', status: 'In Repair' }
    ]
  },

  // 13. INCIDENT LOG
  incident_log: {
    title: 'Incident Log & SOC Operational Triage',
    docType: 'Security Incident',
    description: 'Security Operations Center (SOC) alert triage tracking conditional access anomalies, DLP triggers, and phishing events.',
    summaryCard: {
      title: 'OPEN INCIDENTS',
      value: 3,
      subtitle: '1 Critical Conditional Access, 2 Medium DLP',
      tone: 'red',
      status: 'action'
    },
    columns: [
      { key: 'incident_id', label: 'INCIDENT ID', isLink: true },
      { key: 'incident_title', label: 'INCIDENT SUMMARY', isLink: true },
      { key: 'impact_area', label: 'IMPACT AREA', className: 'hidden sm:table-cell' },
      { key: 'assigned_tech', label: 'SOC LEAD', className: 'hidden md:table-cell' },
      { key: 'status', label: 'SEVERITY / STATE', isStatus: true }
    ],
    rows: [
      { id: '1', incident_id: 'INC-2026-401', sub_id: 'INC-2026-401', incident_title: 'Conditional Access Policy Bypass Attempt from Unauthorized IP', impact_area: 'Identity Protection', assigned_tech: 'Tajammul Farooq', status: 'Critical' },
      { id: '2', incident_id: 'INC-2026-402', sub_id: 'INC-2026-402', incident_title: 'Unflagged Mass USB File Exfiltration Alert', impact_area: 'DLP Endpoint', assigned_tech: 'Tajammul Farooq', status: 'In Repair' },
      { id: '3', incident_id: 'INC-2026-403', sub_id: 'INC-2026-403', incident_title: 'Suspicious OAuth App Delegation Request (Claude MCP)', impact_area: 'Entra App Consent', assigned_tech: 'Syed Hashim', status: 'In Repair' },
      { id: '4', incident_id: 'INC-2026-398', sub_id: 'INC-2026-398', incident_title: 'Simulated Phishing Campaign Failure - Finance Group', impact_area: 'User Awareness', assigned_tech: 'Maya Chen', status: 'Completed' },
      { id: '5', incident_id: 'INC-2026-395', sub_id: 'INC-2026-395', incident_title: 'Rogue Wi-Fi Access Point Detected near Bangalore Floor 3', impact_area: 'Network Security', assigned_tech: 'NetSec Team', status: 'Completed' }
    ]
  },

  // 14. POLICY DOCUMENTS
  policy_documents: {
    title: 'Policy Documents & Security Governance',
    docType: 'Policy Document',
    description: 'Master repository of enterprise IT standards, acceptable use policies, and information security runbooks.',
    columns: [
      { key: 'doc_id', label: 'POLICY CODE', isLink: true },
      { key: 'document_title', label: 'POLICY TITLE & VERSION', isLink: true },
      { key: 'domain', label: 'GOVERNANCE DOMAIN', className: 'hidden sm:table-cell' },
      { key: 'last_reviewed', label: 'LAST REVIEWED', className: 'hidden md:table-cell' },
      { key: 'status', label: 'GOVERNANCE STATE', isStatus: true }
    ],
    rows: [
      { id: '1', doc_id: 'POL-2026-01', sub_id: 'POL-2026-01', document_title: 'Acceptable Use Policy v4.2', domain: 'IT Governance', last_reviewed: '2026-09-15', status: 'Active' },
      { id: '2', doc_id: 'POL-2026-02', sub_id: 'POL-2026-02', document_title: 'Passkey & Multi-Factor Standard v3.0', domain: 'Identity & Access', last_reviewed: '2026-10-01', status: 'Active' },
      { id: '3', doc_id: 'POL-2026-03', sub_id: 'POL-2026-03', document_title: 'Clean Desk & Screen Lock Policy v2.1', domain: 'Physical Security', last_reviewed: '2026-08-20', status: 'Active' },
      { id: '4', doc_id: 'POL-2026-04', sub_id: 'POL-2026-04', document_title: 'Bring Your Own Device (BYOD) Guidelines v3.4', domain: 'Endpoint Security', last_reviewed: '2026-07-11', status: 'Active' },
      { id: '5', doc_id: 'POL-2026-05', sub_id: 'POL-2026-05', document_title: 'Generative AI & LLM Usage Standard v1.0', domain: 'Data Protection', last_reviewed: '2026-10-10', status: 'Active' },
      { id: '6', doc_id: 'POL-2026-06', sub_id: 'POL-2026-06', document_title: 'Offboarding Hardware Reclamation SOP v2.8', domain: 'Asset Lifecycle', last_reviewed: '2026-09-30', status: 'Active' }
    ]
  },

  // 15. EXCEPTIONS - DEPARTED WITH LICENSES
  exceptions_departed_licenses: {
    title: 'Departed Employees Holding Licenses',
    docType: 'License Exception',
    description: 'Audit report tracking offboarded personnel holding active high-value software seats requiring immediate reclamation.',
    summaryCard: {
      title: 'UNRECLAIMED LEAKS',
      value: 12,
      subtitle: '$48,200 Annual Unnecessary SaaS Exposure',
      tone: 'red',
      status: 'action'
    },
    columns: [
      { key: 'exception_id', label: 'EXCEPTION ID', isLink: true },
      { key: 'former_employee', label: 'FORMER EMPLOYEE', isLink: true },
      { key: 'department', label: 'DEPARTMENT', className: 'hidden sm:table-cell' },
      { key: 'unreclaimed_license', label: 'UNRECLAIMED LICENSE / SEAT' },
      { key: 'monthly_waste', label: 'MONTHLY SPEND', className: 'hidden md:table-cell' },
      { key: 'status', label: 'RECLAIM STATUS', isStatus: true }
    ],
    rows: [
      { id: '1', exception_id: 'EXC-2024-041', sub_id: 'EXC-2024-041', former_employee: 'David Miller', department: 'Sales Operations', unreclaimed_license: 'Salesforce CRM Unlimited + LinkedIn Nav', monthly_waste: '$850 / mo', status: 'Reclaim Pending' },
      { id: '2', exception_id: 'EXC-2024-042', sub_id: 'EXC-2024-042', former_employee: 'Sarah Jenkins', department: 'Product Engineering', unreclaimed_license: 'JetBrains All Products + GitHub Enterprise', monthly_waste: '$320 / mo', status: 'Review Needed' },
      { id: '3', exception_id: 'EXC-2024-043', sub_id: 'EXC-2024-043', former_employee: 'Robert Taylor', department: 'Finance & Audit', unreclaimed_license: 'SAP S/4HANA Enterprise User', monthly_waste: '$1,200 / mo', status: 'Critical' },
      { id: '4', exception_id: 'EXC-2024-044', sub_id: 'EXC-2024-044', former_employee: 'Amanda White', department: 'Marketing', unreclaimed_license: 'Adobe Creative Cloud All Apps', monthly_waste: '$85 / mo', status: 'Reclaim Pending' },
      { id: '5', exception_id: 'EXC-2024-045', sub_id: 'EXC-2024-045', former_employee: 'Kevin Zhang', department: 'Infrastructure', unreclaimed_license: 'VMware vSphere Enterprise Plus', monthly_waste: '$450 / mo', status: 'Review Needed' },
      { id: '6', exception_id: 'EXC-2024-046', sub_id: 'EXC-2024-046', former_employee: 'Jessica Brown', department: 'Human Resources', unreclaimed_license: 'Keka HR Admin Seat', monthly_waste: '$110 / mo', status: 'Reclaim Pending' }
    ]
  },

  // 16. COST ANALYSIS
  cost_analysis: {
    title: 'Cost Analysis & Spend Optimization',
    docType: 'Cost Summary',
    description: 'Financial optimization breakdown of software licenses, recurring seats, department chargebacks, and unallocated waste.',
    summaryCard: {
      title: 'TOTAL IT SOFTWARE SPEND',
      value: '$2,217,955.27 / yr',
      subtitle: '14 Primary Subscriptions • $166,900 Total Savings Identified',
      tone: 'emerald',
      status: 'on_track'
    },
    columns: [
      { key: 'cost_id', label: 'ANALYSIS ID', isLink: true },
      { key: 'software_title', label: 'SOFTWARE / PLATFORM NAME', isLink: true },
      { key: 'category', label: 'CATEGORY', className: 'hidden sm:table-cell' },
      { key: 'annual_spend', label: 'ANNUAL SPEND (USD)', align: 'right' },
      { key: 'monthly_burn', label: 'MONTHLY BURN', className: 'hidden md:table-cell', align: 'right' },
      { key: 'active_users', label: 'UTILIZATION', className: 'hidden lg:table-cell' },
      { key: 'department_chargeback', label: 'COST CENTER', className: 'hidden xl:table-cell' },
      { key: 'status', label: 'OPTIMIZATION STATE', isStatus: true }
    ],
    rows: [
      { id: '1', cost_id: 'CST-2026-001', sub_id: 'CST-2026-001', software_title: 'Unified Voice Telecom Dialer', category: 'Telecom & Dialer', annual_spend: '$783,049.62', monthly_burn: '$65,254.14', active_users: '820 seats (98%)', department_chargeback: 'Customer Support', status: 'Compliant' },
      { id: '2', cost_id: 'CST-2026-002', sub_id: 'CST-2026-002', software_title: 'OVHcloud Hosting Infrastructure', category: 'Cloud Infrastructure', annual_spend: '$335,760.44', monthly_burn: '$27,980.03', active_users: '42 VPS instances', department_chargeback: 'Infrastructure', status: 'Action Required' },
      { id: '3', cost_id: 'CST-2026-003', sub_id: 'CST-2026-003', software_title: 'Bharat VOIP Communications', category: 'Telecom & Call Center', annual_spend: '$318,067.87', monthly_burn: '$26,505.65', active_users: '450 seats (94%)', department_chargeback: 'Sales & Support', status: 'Compliant' },
      { id: '4', cost_id: 'CST-2026-004', sub_id: 'CST-2026-004', software_title: 'Indeed Smart Sourcing Suite', category: 'Talent Acquisition', annual_spend: '$208,772.73', monthly_burn: '$17,397.73', active_users: '25 seats (88%)', department_chargeback: 'Human Resources', status: 'Action Required' },
      { id: '5', cost_id: 'CST-2026-005', sub_id: 'CST-2026-005', software_title: 'TimeChamp Productivity Suite', category: 'Workforce Analytics', annual_spend: '$179,186.05', monthly_burn: '$14,932.17', active_users: '520 seats (96%)', department_chargeback: 'Operations', status: 'Compliant' },
      { id: '6', cost_id: 'CST-2026-006', sub_id: 'CST-2026-006', software_title: 'LinkedIn Recruiter & Sales Nav', category: 'Talent & Sourcing', annual_spend: '$106,524.61', monthly_burn: '$8,877.05', active_users: '48 seats (78%)', department_chargeback: 'Sales & HR', status: 'Action Required' },
      { id: '7', cost_id: 'CST-2026-007', sub_id: 'CST-2026-007', software_title: 'SRVH Alliance Global VOIP', category: 'Telecom & SIP', annual_spend: '$87,100.70', monthly_burn: '$7,258.39', active_users: '180 seats (91%)', department_chargeback: 'Helpdesk Ops', status: 'Compliant' },
      { id: '8', cost_id: 'CST-2026-008', sub_id: 'CST-2026-008', software_title: 'Keka HR & Payroll Platform', category: 'HR Tech & Payroll', annual_spend: '$70,949.42', monthly_burn: '$5,912.45', active_users: '542 users (100%)', department_chargeback: 'HR & Finance', status: 'Compliant' },
      { id: '9', cost_id: 'CST-2026-009', sub_id: 'CST-2026-009', software_title: 'Apollo.io Enterprise Sales', category: 'Sales Engagement', annual_spend: '$30,522.52', monthly_burn: '$2,543.54', active_users: '35 seats (82%)', department_chargeback: 'Business Dev', status: 'Action Required' },
      { id: '10', cost_id: 'CST-2026-010', sub_id: 'CST-2026-010', software_title: 'ZoomInfo SalesOS Intelligence', category: 'B2B Intelligence', annual_spend: '$28,379.44', monthly_burn: '$2,364.95', active_users: '20 seats (85%)', department_chargeback: 'Sales Ops', status: 'Compliant' },
      { id: '11', cost_id: 'CST-2026-011', sub_id: 'CST-2026-011', software_title: 'Monster Sourcing Suite', category: 'Talent Sourcing', annual_spend: '$25,920.78', monthly_burn: '$2,160.06', active_users: '15 seats (60%)', department_chargeback: 'Talent Acq', status: 'Action Required' },
      { id: '12', cost_id: 'CST-2026-012', sub_id: 'CST-2026-012', software_title: 'Instaveritas BGV Verification', category: 'Background Verification', annual_spend: '$18,664.23', monthly_burn: '$1,555.35', active_users: 'On-Demand Metered', department_chargeback: 'Human Resources', status: 'Compliant' },
      { id: '13', cost_id: 'CST-2026-013', sub_id: 'CST-2026-013', software_title: 'Airtable Enterprise Workspace', category: 'No-Code Workspace', annual_spend: '$12,955.85', monthly_burn: '$1,079.65', active_users: '65 seats (92%)', department_chargeback: 'Product Ops', status: 'Compliant' },
      { id: '14', cost_id: 'CST-2026-014', sub_id: 'CST-2026-014', software_title: 'GitHub Enterprise Cloud', category: 'Developer CI/CD', annual_spend: '$10,100.94', monthly_burn: '$841.74', active_users: '110 seats (95%)', department_chargeback: 'Engineering', status: 'Compliant' }
    ]
  },

  // 17. LICENSE SKUS
  license_skus: {
    title: 'License SKUs & Stock Management',
    docType: 'License SKU',
    description: 'Microsoft 365, Azure, and third-party SaaS stock keeping units (SKUs) available in tenant.',
    summaryCard: {
      title: 'TOTAL TENANT SKUS',
      value: '89 SKUs Managed',
      subtitle: '2,882 Total License Seats • 96.1% Overall Utilization',
      tone: 'blue',
      status: 'info'
    },
    columns: [
      { key: 'sku_id', label: 'SKU CODE', isLink: true },
      { key: 'sku_name', label: 'SKU IDENTIFIER / SUITE', isLink: true },
      { key: 'publisher', label: 'PUBLISHER', className: 'hidden sm:table-cell' },
      { key: 'unit_price', label: 'UNIT COST', align: 'right', className: 'hidden md:table-cell' },
      { key: 'total_purchased', label: 'PURCHASED', align: 'right', className: 'hidden lg:table-cell' },
      { key: 'available_seats', label: 'AVAILABLE SEATS', align: 'right' },
      { key: 'status', label: 'STOCK STATUS', isStatus: true }
    ],
    rows: [
      { id: '1', sku_id: 'SKU-MS-001', sub_id: 'SKU-MS-001', sku_name: 'SPE_E5 (Microsoft 365 E5 Enterprise)', publisher: 'Microsoft', unit_price: '$57.00 / mo', total_purchased: '500', available_seats: '0 (-42 over)', status: 'Overallocated' },
      { id: '2', sku_id: 'SKU-MS-002', sub_id: 'SKU-MS-002', sku_name: 'AAD_PREMIUM_P2 (Entra ID P2)', publisher: 'Microsoft', unit_price: '$9.00 / mo', total_purchased: '550', available_seats: '8 Available', status: 'In Stock' },
      { id: '3', sku_id: 'SKU-MS-003', sub_id: 'SKU-MS-003', sku_name: 'VISIO_PLAN2 (Visio Plan 2)', publisher: 'Microsoft', unit_price: '$15.00 / mo', total_purchased: '40', available_seats: '4 Available', status: 'In Stock' },
      { id: '4', sku_id: 'SKU-MS-004', sub_id: 'SKU-MS-004', sku_name: 'POWER_BI_PRO (Power BI Pro)', publisher: 'Microsoft', unit_price: '$10.00 / mo', total_purchased: '120', available_seats: '2 Available', status: 'In Stock' },
      { id: '5', sku_id: 'SKU-ADB-001', sub_id: 'SKU-ADB-001', sku_name: 'ADOBE_CC_ALL_APPS (Creative Cloud)', publisher: 'Adobe Inc', unit_price: '$85.00 / mo', total_purchased: '45', available_seats: '3 Available', status: 'In Stock' },
      { id: '6', sku_id: 'SKU-JB-001', sub_id: 'SKU-JB-001', sku_name: 'JETBRAINS_ALL_PRODUCTS_PACK', publisher: 'JetBrains s.r.o.', unit_price: '$40.00 / mo', total_purchased: '80', available_seats: '0 (-8 over)', status: 'Overallocated' },
      { id: '7', sku_id: 'SKU-GH-001', sub_id: 'SKU-GH-001', sku_name: 'GITHUB_ENTERPRISE_CLOUD', publisher: 'GitHub Inc', unit_price: '$21.00 / mo', total_purchased: '120', available_seats: '10 Available', status: 'In Stock' },
      { id: '8', sku_id: 'SKU-ZM-001', sub_id: 'SKU-ZM-001', sku_name: 'ZOOM_MEETING_PRO', publisher: 'Zoom Video', unit_price: '$15.00 / mo', total_purchased: '500', available_seats: '20 Available', status: 'In Stock' },
      { id: '9', sku_id: 'SKU-SF-001', sub_id: 'SKU-SF-001', sku_name: 'SALESFORCE_UNLIMITED_CRM', publisher: 'Salesforce', unit_price: '$300.00 / mo', total_purchased: '150', available_seats: '12 Available', status: 'In Stock' },
      { id: '10', sku_id: 'SKU-AT-001', sub_id: 'SKU-AT-001', sku_name: 'JIRA_SOFTWARE_ENTERPRISE', publisher: 'Atlassian', unit_price: '$16.50 / mo', total_purchased: '200', available_seats: '8 Available', status: 'In Stock' },
      { id: '11', sku_id: 'SKU-SLK-001', sub_id: 'SKU-SLK-001', sku_name: 'SLACK_BUSINESS_PLUS', publisher: 'Slack Inc', unit_price: '$15.00 / mo', total_purchased: '550', available_seats: '8 Available', status: 'In Stock' },
      { id: '12', sku_id: 'SKU-ANT-001', sub_id: 'SKU-ANT-001', sku_name: 'CLAUDE_AI_ENTERPRISE_WORKSPACE', publisher: 'Anthropic', unit_price: '$30.00 / mo', total_purchased: '25', available_seats: '25 Available', status: 'In Stock' }
    ]
  },

  // 18. LICENSE EXPIRY CALENDAR
  license_expiry_calendar: {
    title: 'License Expiry Calendar',
    docType: 'Renewal Calendar',
    description: 'Chronological timeline of software vendor maintenance agreements, cancellation deadlines, and annual renewal milestones.',
    summaryCard: {
      title: 'CONTRACT EXPIRY HORIZON',
      value: '12 Major Renewals',
      subtitle: '$2,223,963 Contract Value Across 12 Months',
      tone: 'amber',
      status: 'upcoming'
    },
    columns: [
      { key: 'vendor_id', label: 'AGREEMENT CODE', isLink: true },
      { key: 'vendor_product', label: 'VENDOR & PRODUCT', isLink: true },
      { key: 'expiry_date', label: 'EXPIRY DATE' },
      { key: 'notice_deadline', label: 'NOTICE DEADLINE', className: 'hidden sm:table-cell' },
      { key: 'annual_commitment', label: 'ANNUAL VALUE (USD)', align: 'right', className: 'hidden md:table-cell' },
      { key: 'renewal_owner', label: 'RENEWAL OWNER', className: 'hidden lg:table-cell' },
      { key: 'status', label: 'URGENCY STATE', isStatus: true }
    ],
    rows: [
      { id: '1', vendor_id: 'EXP-2026-01', sub_id: 'EXP-2026-01', vendor_product: 'Atlassian Jira & Confluence Cloud', expiry_date: '2026-11-20', notice_deadline: '2026-10-20 (Overdue)', annual_commitment: '$48,500.00', renewal_owner: 'Syed Hashim', status: 'Immediate Action' },
      { id: '2', vendor_id: 'EXP-2026-02', sub_id: 'EXP-2026-02', vendor_product: 'Adobe Creative Cloud Enterprise', expiry_date: '2026-11-29', notice_deadline: '2026-10-29', annual_commitment: '$12,240.00', renewal_owner: 'Ananya Roy', status: 'Immediate Action' },
      { id: '3', vendor_id: 'EXP-2026-03', sub_id: 'EXP-2026-03', vendor_product: 'GitHub Enterprise Cloud', expiry_date: '2026-12-15', notice_deadline: '2026-11-15', annual_commitment: '$10,100.94', renewal_owner: 'Imran Shaikh', status: 'Upcoming' },
      { id: '4', vendor_id: 'EXP-2026-04', sub_id: 'EXP-2026-04', vendor_product: 'Salesforce CRM Unlimited Tier', expiry_date: '2026-12-31', notice_deadline: '2026-11-30', annual_commitment: '$98,500.00', renewal_owner: 'Pooja Nair', status: 'Upcoming' },
      { id: '5', vendor_id: 'EXP-2027-01', sub_id: 'EXP-2027-01', vendor_product: 'Zoom Workplace Enterprise', expiry_date: '2027-01-16', notice_deadline: '2026-12-16', annual_commitment: '$28,379.44', renewal_owner: 'Vikram Sethi', status: 'Scheduled' },
      { id: '6', vendor_id: 'EXP-2027-02', sub_id: 'EXP-2027-02', vendor_product: 'Microsoft Enterprise Agreement (EA)', expiry_date: '2027-03-31', notice_deadline: '2027-01-31', annual_commitment: '$342,000.00', renewal_owner: 'Syed Hashim', status: 'Scheduled' },
      { id: '7', vendor_id: 'EXP-2027-03', sub_id: 'EXP-2027-03', vendor_product: 'Keka HR Platform Subscription', expiry_date: '2027-04-15', notice_deadline: '2027-03-15', annual_commitment: '$70,949.42', renewal_owner: 'Maya Chen', status: 'Scheduled' },
      { id: '8', vendor_id: 'EXP-2027-04', sub_id: 'EXP-2027-04', vendor_product: 'TimeChamp Workforce Tracker', expiry_date: '2027-05-10', notice_deadline: '2027-04-10', annual_commitment: '$179,186.05', renewal_owner: 'Tajammul Farooq', status: 'Scheduled' },
      { id: '9', vendor_id: 'EXP-2027-05', sub_id: 'EXP-2027-05', vendor_product: 'OVHcloud Hosting Infrastructure', expiry_date: '2027-06-30', notice_deadline: '2027-05-31', annual_commitment: '$335,760.44', renewal_owner: 'Imran Shaikh', status: 'Scheduled' },
      { id: '10', vendor_id: 'EXP-2027-06', sub_id: 'EXP-2027-06', vendor_product: 'Unified Voice Telecom Dialer', expiry_date: '2027-07-20', notice_deadline: '2027-06-20', annual_commitment: '$783,049.62', renewal_owner: 'Helpdesk Ops', status: 'Scheduled' },
      { id: '11', vendor_id: 'EXP-2027-07', sub_id: 'EXP-2027-07', vendor_product: 'LinkedIn Recruiter & Sales Nav', expiry_date: '2027-08-31', notice_deadline: '2027-07-31', annual_commitment: '$106,524.61', renewal_owner: 'Kavita Menon', status: 'Scheduled' },
      { id: '12', vendor_id: 'EXP-2027-08', sub_id: 'EXP-2027-08', vendor_product: 'Indeed Smart Sourcing Suite', expiry_date: '2027-09-15', notice_deadline: '2027-08-15', annual_commitment: '$208,772.73', renewal_owner: 'Kavita Menon', status: 'Scheduled' }
    ]
  },

  // 19. PURCHASE INVOICES (Finance)
  fin_invoices: {
    title: 'Purchase Invoices & Supplier Billing',
    docType: 'Finance Invoice',
    description: 'Enterprise procurement billing, vendor invoice matching, approval workflows, and payment disbursements.',
    summaryCard: {
      title: 'PENDING PURCHASE INVOICES',
      value: '$229,918.81',
      subtitle: '15 Active Vendor Invoices • 4 Pending, 3 Approved, 6 Paid, 2 Overdue',
      tone: 'amber',
      status: 'upcoming'
    },
    columns: [
      { key: 'invoice_id', label: 'INVOICE ID', isLink: true },
      { key: 'vendor_name', label: 'VENDOR / SUPPLIER', isLink: true },
      { key: 'amount', label: 'INVOICE AMOUNT', align: 'right' },
      { key: 'due_date', label: 'DUE DATE', className: 'hidden sm:table-cell' },
      { key: 'department', label: 'COST CENTER', className: 'hidden md:table-cell' },
      { key: 'invoice_date', label: 'INVOICE DATE', className: 'hidden lg:table-cell' },
      { key: 'status', label: 'BILLING STATUS', isStatus: true }
    ],
    rows: [
      { id: '1', invoice_id: 'INV-2026-089', sub_id: 'INV-2026-089', vendor_name: 'Unified Voice Communications', amount: '$65,254.14', due_date: '2026-11-15', department: 'Customer Support', invoice_date: '2026-10-15', status: 'Pending' },
      { id: '2', invoice_id: 'INV-2026-088', sub_id: 'INV-2026-088', vendor_name: 'OVHTECH R&D India (OVHcloud)', amount: '$27,980.03', due_date: '2026-11-01', department: 'Infrastructure', invoice_date: '2026-10-01', status: 'Approved' },
      { id: '3', invoice_id: 'INV-2026-087', sub_id: 'INV-2026-087', vendor_name: 'Microsoft Ireland Operations', amount: '$28,500.00', due_date: '2026-10-30', department: 'IT & Security', invoice_date: '2026-10-01', status: 'Paid' },
      { id: '4', invoice_id: 'INV-2026-086', sub_id: 'INV-2026-086', vendor_name: 'Bharat Voip Communications', amount: '$26,505.65', due_date: '2026-10-28', department: 'Sales Operations', invoice_date: '2026-09-28', status: 'Paid' },
      { id: '5', invoice_id: 'INV-2026-085', sub_id: 'INV-2026-085', vendor_name: 'Indeed Inc Sourcing', amount: '$17,397.73', due_date: '2026-11-10', department: 'Talent Acquisition', invoice_date: '2026-10-10', status: 'Pending' },
      { id: '6', invoice_id: 'INV-2026-084', sub_id: 'INV-2026-084', vendor_name: 'SNOVASY Software (TimeChamp)', amount: '$14,932.17', due_date: '2026-10-25', department: 'Operations', invoice_date: '2026-09-25', status: 'Paid' },
      { id: '7', invoice_id: 'INV-2026-083', sub_id: 'INV-2026-083', vendor_name: 'Dell Global Procurement', amount: '$14,200.00', due_date: '2026-11-05', department: 'IT Operations', invoice_date: '2026-10-05', status: 'Pending' },
      { id: '8', invoice_id: 'INV-2026-082', sub_id: 'INV-2026-082', vendor_name: 'LinkedIn Corporation', amount: '$8,877.05', due_date: '2026-10-20', department: 'HR & Sales', invoice_date: '2026-09-20', status: 'Overdue' },
      { id: '9', invoice_id: 'INV-2026-081', sub_id: 'INV-2026-081', vendor_name: 'SRVH Alliance Global VOIP', amount: '$7,258.39', due_date: '2026-11-02', department: 'Call Center Ops', invoice_date: '2026-10-02', status: 'Approved' },
      { id: '10', invoice_id: 'INV-2026-080', sub_id: 'INV-2026-080', vendor_name: 'Keka Technologies Private', amount: '$5,912.45', due_date: '2026-10-15', department: 'Human Resources', invoice_date: '2026-09-15', status: 'Paid' },
      { id: '11', invoice_id: 'INV-2026-079', sub_id: 'INV-2026-079', vendor_name: 'Datadog Europe GmbH', amount: '$4,500.00', due_date: '2026-10-20', department: 'SRE & Cloud', invoice_date: '2026-09-20', status: 'Overdue' },
      { id: '12', invoice_id: 'INV-2026-078', sub_id: 'INV-2026-078', vendor_name: 'Apollo GraphQL / Enterprise', amount: '$2,543.54', due_date: '2026-11-12', department: 'Business Dev', invoice_date: '2026-10-12', status: 'Approved' },
      { id: '13', invoice_id: 'INV-2026-077', sub_id: 'INV-2026-077', vendor_name: 'ZoomInfo Technologies', amount: '$2,364.95', due_date: '2026-10-31', department: 'Sales Intelligence', invoice_date: '2026-10-01', status: 'Paid' },
      { id: '14', invoice_id: 'INV-2026-076', sub_id: 'INV-2026-076', vendor_name: 'Monster Worldwide', amount: '$2,160.06', due_date: '2026-11-08', department: 'Talent Sourcing', invoice_date: '2026-10-08', status: 'Pending' },
      { id: '15', invoice_id: 'INV-2026-075', sub_id: 'INV-2026-075', vendor_name: 'Instaveritas India Private', amount: '$1,555.35', due_date: '2026-10-18', department: 'HR Compliance', invoice_date: '2026-09-18', status: 'Paid' }
    ]
  },

  // 20. PAYMENTS LEDGER (Finance)
  fin_payments: {
    title: 'Payments Ledger & Bank Disbursements',
    docType: 'Payment Record',
    description: 'Bank disbursements, wire clearing transactions, ACH transfers, and corporate card settlements.',
    summaryCard: {
      title: 'DISBURSEMENT LEDGER',
      value: '$121,000.14 MTD',
      subtitle: '9 Completed Transactions • 3 Pending Clearing',
      tone: 'emerald',
      status: 'on_track'
    },
    columns: [
      { key: 'payment_id', label: 'PAYMENT CODE', isLink: true },
      { key: 'beneficiary', label: 'BENEFICIARY / SUPPLIER', isLink: true },
      { key: 'payment_method', label: 'METHOD', className: 'hidden sm:table-cell' },
      { key: 'processed_date', label: 'PROCESSED DATE', className: 'hidden md:table-cell' },
      { key: 'amount', label: 'AMOUNT (USD)', align: 'right' },
      { key: 'bank_reference', label: 'BANK TRANSACTION REF', className: 'hidden lg:table-cell' },
      { key: 'status', label: 'PAYMENT STATE', isStatus: true }
    ],
    rows: [
      { id: '1', payment_id: 'PAY-2026-041', sub_id: 'PAY-2026-041', beneficiary: 'Microsoft Enterprise Operations', payment_method: 'Wire Transfer', processed_date: '2026-10-21', amount: '$28,500.00', bank_reference: 'HDFC-TXN-998201', status: 'Completed' },
      { id: '2', payment_id: 'PAY-2026-040', sub_id: 'PAY-2026-040', beneficiary: 'SNOVASY Software', payment_method: 'Direct Debit', processed_date: '2026-10-15', amount: '$14,932.17', bank_reference: 'ICICI-TXN-881204', status: 'Completed' },
      { id: '3', payment_id: 'PAY-2026-039', sub_id: 'PAY-2026-039', beneficiary: 'Bharat Voip Communications', payment_method: 'ACH Transfer', processed_date: '2026-10-10', amount: '$26,505.65', bank_reference: 'CITI-ACH-443102', status: 'Completed' },
      { id: '4', payment_id: 'PAY-2026-038', sub_id: 'PAY-2026-038', beneficiary: 'Keka Technologies Private', payment_method: 'Wire Transfer', processed_date: '2026-10-05', amount: '$5,912.45', bank_reference: 'HDFC-TXN-994110', status: 'Completed' },
      { id: '5', payment_id: 'PAY-2026-037', sub_id: 'PAY-2026-037', beneficiary: 'ZoomInfo Technologies', payment_method: 'Corporate Card', processed_date: '2026-10-01', amount: '$2,364.95', bank_reference: 'AMEX-CORP-0012', status: 'Completed' },
      { id: '6', payment_id: 'PAY-2026-036', sub_id: 'PAY-2026-036', beneficiary: 'Instaveritas India', payment_method: 'Wire Transfer', processed_date: '2026-09-28', amount: '$1,555.35', bank_reference: 'ICICI-TXN-773190', status: 'Completed' },
      { id: '7', payment_id: 'PAY-2026-035', sub_id: 'PAY-2026-035', beneficiary: 'Anthropic, PBC (Claude API)', payment_method: 'Corporate Card', processed_date: '2026-09-25', amount: '$1,525.22', bank_reference: 'AMEX-CORP-0012', status: 'Completed' },
      { id: '8', payment_id: 'PAY-2026-034', sub_id: 'PAY-2026-034', beneficiary: 'Airtable Inc Enterprise', payment_method: 'Wire Transfer', processed_date: '2026-09-20', amount: '$1,079.65', bank_reference: 'CITI-ACH-331002', status: 'Completed' },
      { id: '9', payment_id: 'PAY-2026-033', sub_id: 'PAY-2026-033', beneficiary: 'GitHub Enterprise', payment_method: 'Direct Debit', processed_date: '2026-09-15', amount: '$841.74', bank_reference: 'HDFC-TXN-881023', status: 'Completed' },
      { id: '10', payment_id: 'PAY-2026-032', sub_id: 'PAY-2026-032', beneficiary: 'OVHTECH R&D India', payment_method: 'SWIFT Wire', processed_date: '2026-10-25', amount: '$27,980.03', bank_reference: 'HSBC-SWIFT-1002', status: 'In Progress' },
      { id: '11', payment_id: 'PAY-2026-031', sub_id: 'PAY-2026-031', beneficiary: 'SRVH Alliance Global VOIP', payment_method: 'ACH Transfer', processed_date: '2026-10-26', amount: '$7,258.39', bank_reference: 'CITI-ACH-882104', status: 'In Progress' },
      { id: '12', payment_id: 'PAY-2026-030', sub_id: 'PAY-2026-030', beneficiary: 'Apollo GraphQL / Enterprise', payment_method: 'SWIFT Wire', processed_date: '2026-10-27', amount: '$2,543.54', bank_reference: 'HSBC-SWIFT-1008', status: 'In Progress' }
    ]
  },

  // 21. CONTRACTS & AGREEMENTS (Finance)
  fin_contracts: {
    title: 'Commercial Contracts & Master Agreements',
    docType: 'Commercial Agreement',
    description: 'Vendor master service agreements (MSAs), Enterprise Licensing Agreements (ELAs), and support SLAs.',
    summaryCard: {
      title: 'COMMERCIAL CONTRACTS PORTFOLIO',
      value: '$2,272,234.18',
      subtitle: '12 Master Agreements Active • 1 Expiring this month',
      tone: 'blue',
      status: 'info'
    },
    columns: [
      { key: 'contract_id', label: 'CONTRACT CODE', isLink: true },
      { key: 'title', label: 'AGREEMENT TITLE', isLink: true },
      { key: 'vendor', label: 'VENDOR NAME', className: 'hidden sm:table-cell' },
      { key: 'term_length', label: 'TERMS', className: 'hidden md:table-cell' },
      { key: 'annual_value', label: 'ANNUAL VALUE (USD)', align: 'right' },
      { key: 'end_date', label: 'EXPIRY DATE', className: 'hidden lg:table-cell' },
      { key: 'status', label: 'STATUS', isStatus: true }
    ],
    rows: [
      { id: '1', contract_id: 'CTR-2026-01', sub_id: 'CTR-2026-01', title: 'Unified Voice Telecom Master Agreement', vendor: 'Unified Voice Communications', term_length: '36 Months', annual_value: '$783,049.62', end_date: '2027-07-20', status: 'Active' },
      { id: '2', contract_id: 'CTR-2026-02', sub_id: 'CTR-2026-02', title: 'OVHcloud Data Center & VPS Hosting MSA', vendor: 'OVHTECH R&D India', term_length: '24 Months', annual_value: '$335,760.44', end_date: '2027-06-30', status: 'Active' },
      { id: '3', contract_id: 'CTR-2026-03', sub_id: 'CTR-2026-03', title: 'Bharat VOIP Infrastructure Master Contract', vendor: 'Bharat Voip', term_length: '36 Months', annual_value: '$318,067.87', end_date: '2027-05-15', status: 'Active' },
      { id: '4', contract_id: 'CTR-2026-04', sub_id: 'CTR-2026-04', title: 'Indeed Smart Sourcing Enterprise License', vendor: 'Indeed Inc', term_length: '12 Months', annual_value: '$208,772.73', end_date: '2027-09-15', status: 'Active' },
      { id: '5', contract_id: 'CTR-2026-05', sub_id: 'CTR-2026-05', title: 'TimeChamp Productivity Monitoring MSA', vendor: 'SNOVASY Software', term_length: '24 Months', annual_value: '$179,186.05', end_date: '2027-05-10', status: 'Active' },
      { id: '6', contract_id: 'CTR-2026-06', sub_id: 'CTR-2026-06', title: 'LinkedIn Recruiter & Sales Nav Enterprise', vendor: 'LinkedIn Corp', term_length: '12 Months', annual_value: '$106,524.61', end_date: '2027-08-31', status: 'Active' },
      { id: '7', contract_id: 'CTR-2026-07', sub_id: 'CTR-2026-07', title: 'SRVH Alliance Global VOIP Service Agreement', vendor: 'SRVH Alliance', term_length: '24 Months', annual_value: '$87,100.70', end_date: '2027-04-01', status: 'Active' },
      { id: '8', contract_id: 'CTR-2026-08', sub_id: 'CTR-2026-08', title: 'Keka HR & Payroll SaaS Subscription', vendor: 'Keka Technologies', term_length: '12 Months', annual_value: '$70,949.42', end_date: '2027-04-15', status: 'Active' },
      { id: '9', contract_id: 'CTR-2026-09', sub_id: 'CTR-2026-09', title: 'Apollo.io Sales Engagement SLA', vendor: 'Apollo Inc', term_length: '12 Months', annual_value: '$30,522.52', end_date: '2027-03-01', status: 'Active' },
      { id: '10', contract_id: 'CTR-2026-10', sub_id: 'CTR-2026-10', title: 'ZoomInfo SalesOS Intelligence Agreement', vendor: 'ZoomInfo Tech', term_length: '12 Months', annual_value: '$28,379.44', end_date: '2027-01-16', status: 'Active' },
      { id: '11', contract_id: 'CTR-2026-11', sub_id: 'CTR-2026-11', title: 'Monster Talent Sourcing Agreement', vendor: 'Monster Worldwide', term_length: '12 Months', annual_value: '$25,920.78', end_date: '2027-02-01', status: 'Active' },
      { id: '12', contract_id: 'CTR-2026-12', sub_id: 'CTR-2026-12', title: 'ServiceNow ITSM Pro Enterprise MSA', vendor: 'ServiceNow Inc', term_length: '24 Months', annual_value: '$98,000.00', end_date: '2026-10-15', status: 'Expiring' }
    ]
  },

  // 22. PURCHASE ORDERS (Finance)
  fin_purchase_orders: {
    title: 'Purchase Orders & Requisitions',
    docType: 'Purchase Order',
    description: 'Approved hardware and software requisition orders, cap-ex investments, and supplier line items.',
    summaryCard: {
      title: 'OPEN PURCHASE REQUISITIONS',
      value: '$251,827.06',
      subtitle: '12 Active Requisition Orders • 9 Approved, 2 In Progress, 2 Pending',
      tone: 'emerald',
      status: 'on_track'
    },
    columns: [
      { key: 'po_id', label: 'PO NUMBER', isLink: true },
      { key: 'description', label: 'REQUISITION DESCRIPTION', isLink: true },
      { key: 'vendor_name', label: 'VENDOR / SUPPLIER', className: 'hidden sm:table-cell' },
      { key: 'amount', label: 'ORDER TOTAL', align: 'right' },
      { key: 'requestor', label: 'REQUESTOR', className: 'hidden md:table-cell' },
      { key: 'department', label: 'COST CENTER', className: 'hidden lg:table-cell' },
      { key: 'status', label: 'APPROVAL STATUS', isStatus: true }
    ],
    rows: [
      { id: '1', po_id: 'PO-2026-901', sub_id: 'PO-2026-901', description: '50x ThinkPad X1 Carbon Laptops for Engineering', vendor_name: 'Lenovo Global', amount: '$85,000.00', requestor: 'Ketan Patel', department: 'Engineering', status: 'Approved' },
      { id: '2', po_id: 'PO-2026-902', sub_id: 'PO-2026-902', description: 'Dell PowerEdge R750xs Server Refresh', vendor_name: 'Dell Procurement', amount: '$42,000.00', requestor: 'Syed Hashim', department: 'Infrastructure', status: 'In Progress' },
      { id: '3', po_id: 'PO-2026-903', sub_id: 'PO-2026-903', description: 'Cisco Catalyst 9300 Switches (Floor 3 Expansion)', vendor_name: 'Cisco Systems', amount: '$31,500.00', requestor: 'Imran Shaikh', department: 'Network Ops', status: 'Approved' },
      { id: '4', po_id: 'PO-2026-904', sub_id: 'PO-2026-904', description: 'Microsoft 365 E5 True-Up Seats (+42 Seats)', vendor_name: 'Microsoft Ireland', amount: '$28,728.00', requestor: 'Syed Hashim', department: 'IT & IAM', status: 'Approved' },
      { id: '5', po_id: 'PO-2026-905', sub_id: 'PO-2026-905', description: 'Poly Studio X50 Video Bars for Conference Rooms', vendor_name: 'Polycom India', amount: '$18,400.00', requestor: 'Ananya Roy', department: 'Facilities', status: 'In Progress' },
      { id: '6', po_id: 'PO-2026-906', sub_id: 'PO-2026-906', description: 'JetBrains All Products Pack Additional 8 Licenses', vendor_name: 'JetBrains s.r.o.', amount: '$3,840.00', requestor: 'Imran Shaikh', department: 'Engineering', status: 'Approved' },
      { id: '7', po_id: 'PO-2026-907', sub_id: 'PO-2026-907', description: 'Apple MacBook Pro 16" M3 Max Replacement Units', vendor_name: 'Apple India', amount: '$14,500.00', requestor: 'Maya Chen', department: 'Design', status: 'Approved' },
      { id: '8', po_id: 'PO-2026-908', sub_id: 'PO-2026-908', description: 'Sophos Endpoint Central Renewals & Managed EDR', vendor_name: 'Sophos Ltd', amount: '$12,000.00', requestor: 'Tajammul Farooq', department: 'Security Ops', status: 'Pending' },
      { id: '9', po_id: 'PO-2026-909', sub_id: 'PO-2026-909', description: 'Contabo VPS Server Infrastructure Expansion', vendor_name: 'Contabo GmbH', amount: '$3,125.23', requestor: 'Syed Hashim', department: 'Cloud Ops', status: 'Approved' },
      { id: '10', po_id: 'PO-2026-910', sub_id: 'PO-2026-910', description: 'Mimecast Secure Email Gateway Relay License', vendor_name: 'Mimecast', amount: '$8,500.00', requestor: 'Tajammul Farooq', department: 'Security Ops', status: 'Approved' },
      { id: '11', po_id: 'PO-2026-911', sub_id: 'PO-2026-911', description: 'Smartlead AI Outreach Annual Workspace Pass', vendor_name: 'SmartLeads AI', amount: '$1,497.86', requestor: 'Business Dev', department: 'Sales', status: 'Approved' },
      { id: '12', po_id: 'PO-2026-912', sub_id: 'PO-2026-912', description: 'Adobe Creative Cloud 2024 True-Up Seat Pass', vendor_name: 'Adobe Inc', amount: '$2,735.97', requestor: 'Ananya Roy', department: 'Marketing', status: 'Pending' }
    ]
  },

  // 23. FINANCIAL REPORTS (Finance)
  fin_reports: {
    title: 'Financial Statements & IT Spend Audits',
    docType: 'Financial Statement',
    description: 'Quarterly IT spend allocations, cloud FinOps analysis, hardware depreciation schedules, and chargeback matrices.',
    summaryCard: {
      title: 'FINANCIAL AUDIT REPORTS',
      value: '8 Audited Reports',
      subtitle: '$8.9M Total Spend Audited Across Q3/Q4 2026',
      tone: 'blue',
      status: 'info'
    },
    columns: [
      { key: 'report_id', label: 'REPORT CODE', isLink: true },
      { key: 'report_title', label: 'STATEMENT / REPORT TITLE', isLink: true },
      { key: 'period', label: 'AUDIT PERIOD', className: 'hidden sm:table-cell' },
      { key: 'total_spend', label: 'AUDITED SPEND', align: 'right', className: 'hidden md:table-cell' },
      { key: 'prepared_by', label: 'PREPARED BY', className: 'hidden lg:table-cell' },
      { key: 'status', label: 'AUDIT STATUS', isStatus: true }
    ],
    rows: [
      { id: '1', report_id: 'FIN-REP-Q3', sub_id: 'FIN-REP-Q3', report_title: 'Q3 IT Infrastructure & Telecom Spend Audit', period: '2026 Q3', total_spend: '$1,850,420.00', prepared_by: 'Pooja Nair', status: 'Verified' },
      { id: '2', report_id: 'FIN-REP-Q4', sub_id: 'FIN-REP-Q4', report_title: 'Q4 Software License Cost & SaaS True-Up Breakdown', period: '2026 Q4', total_spend: '$2,217,955.27', prepared_by: 'Pooja Nair', status: 'Pending' },
      { id: '3', report_id: 'FIN-REP-FINOPS', sub_id: 'FIN-REP-FINOPS', report_title: 'Cloud FinOps AWS & OVHcloud Consumption Analysis', period: '2026 H2', total_spend: '$412,800.00', prepared_by: 'Syed Hashim', status: 'Verified' },
      { id: '4', report_id: 'FIN-REP-AMORT', sub_id: 'FIN-REP-AMORT', report_title: 'IT Hardware Asset Amortization & Depreciation Schedule', period: '2026 Annual', total_spend: '$685,200.00', prepared_by: 'Pooja Nair', status: 'Verified' },
      { id: '5', report_id: 'FIN-REP-CHG', sub_id: 'FIN-REP-CHG', report_title: 'Department IT Cost Allocation & Chargeback Matrix', period: '2026 Q3', total_spend: '$2,100,000.00', prepared_by: 'Pooja Nair', status: 'Verified' },
      { id: '6', report_id: 'FIN-REP-SAAS', sub_id: 'FIN-REP-SAAS', report_title: 'Shadow IT & Unsanctioned SaaS License Audit', period: '2026 Q3', total_spend: '$48,200.00', prepared_by: 'Tajammul Farooq', status: 'Verified' },
      { id: '7', report_id: 'FIN-REP-TELCO', sub_id: 'FIN-REP-TELCO', report_title: 'Telecom & Dialing Infrastructure Spend Statement', period: '2026 Annual', total_spend: '$1,188,218.19', prepared_by: 'Helpdesk Ops', status: 'Verified' },
      { id: '8', report_id: 'FIN-REP-TALENT', sub_id: 'FIN-REP-TALENT', report_title: 'HR Tech & Sourcing Platform ROI & Cost-Per-Hire', period: '2026 YTD', total_spend: '$421,682.83', prepared_by: 'Maya Chen', status: 'Pending' }
    ]
  },

  // 24. MARKETING AD SPEND (Marketing)
  mkt_ad_spend: {
    title: 'Ad Spend & Recruitment Sourcing Budgets',
    docType: 'Ad Spend Record',
    description: 'Monthly paid search, sponsored recruitment channels, and digital campaign allocation budgets.',
    summaryCard: {
      title: 'TOTAL MONTHLY AD & SOURCING SPEND',
      value: '$98,409.13',
      subtitle: '10 Active Networks • 3,440 Qualified Inquiries & Applicants',
      tone: 'emerald',
      status: 'on_track'
    },
    columns: [
      { key: 'spend_id', label: 'RECORD ID', isLink: true },
      { key: 'network', label: 'PLATFORM / AD NETWORK', isLink: true },
      { key: 'monthly_budget', label: 'MONTHLY BUDGET', align: 'right', className: 'hidden sm:table-cell' },
      { key: 'actual_spend', label: 'ACTUAL MTD SPEND', align: 'right' },
      { key: 'leads_generated', label: 'LEADS / APPLICANTS', className: 'hidden md:table-cell' },
      { key: 'cost_per_lead', label: 'CPL / CPA', align: 'right', className: 'hidden lg:table-cell' },
      { key: 'status', label: 'BUDGET STATE', isStatus: true }
    ],
    rows: [
      { id: '1', spend_id: 'SPD-2026-10', sub_id: 'SPD-2026-10', network: 'Google Search Ads (Enterprise Cloud)', monthly_budget: '$25,000.00', actual_spend: '$22,450.00', leads_generated: '410 Leads', cost_per_lead: '$54.75', status: 'Verified' },
      { id: '2', spend_id: 'SPD-2026-11', sub_id: 'SPD-2026-11', network: 'LinkedIn Sales Navigator Sponsored Content', monthly_budget: '$18,000.00', actual_spend: '$17,200.00', leads_generated: '185 MQLs', cost_per_lead: '$92.97', status: 'Verified' },
      { id: '3', spend_id: 'SPD-2026-12', sub_id: 'SPD-2026-12', network: 'Indeed Smart Sourcing Sponsored Jobs', monthly_budget: '$17,397.73', actual_spend: '$17,397.73', leads_generated: '1,240 Applicants', cost_per_lead: '$14.03', status: 'Verified' },
      { id: '4', spend_id: 'SPD-2026-13', sub_id: 'SPD-2026-13', network: 'Resume-Library Premium Sourcing Ads', monthly_budget: '$1,500.00', actual_spend: '$1,240.00', leads_generated: '210 Resumes', cost_per_lead: '$5.90', status: 'Active' },
      { id: '5', spend_id: 'SPD-2026-14', sub_id: 'SPD-2026-14', network: 'Monster Sourcing Campaign Ads', monthly_budget: '$2,160.00', actual_spend: '$2,160.00', leads_generated: '320 Resumes', cost_per_lead: '$6.75', status: 'Verified' },
      { id: '6', spend_id: 'SPD-2026-15', sub_id: 'SPD-2026-15', network: 'Meta B2B Lead Gen Ads', monthly_budget: '$8,500.00', actual_spend: '$8,120.00', leads_generated: '290 Leads', cost_per_lead: '$28.00', status: 'Active' },
      { id: '7', spend_id: 'SPD-2026-16', sub_id: 'SPD-2026-16', network: 'Apollo Outreach Automated Cadence', monthly_budget: '$2,543.54', actual_spend: '$2,543.54', leads_generated: '580 Connects', cost_per_lead: '$4.38', status: 'Verified' },
      { id: '8', spend_id: 'SPD-2026-17', sub_id: 'SPD-2026-17', network: 'Smartlead Cold Email Domain Infrastructure', monthly_budget: '$1,497.86', actual_spend: '$1,497.86', leads_generated: '1,400 Inquiries', cost_per_lead: '$1.07', status: 'Verified' },
      { id: '9', spend_id: 'SPD-2026-18', sub_id: 'SPD-2026-18', network: 'YouTube Tech Thought Leadership Ads', monthly_budget: '$12,000.00', actual_spend: '$10,800.00', leads_generated: '85,000 Views', cost_per_lead: '$0.12 / View', status: 'Active' },
      { id: '10', spend_id: 'SPD-2026-19', sub_id: 'SPD-2026-19', network: 'TechTarget Intent Data Sponsorships', monthly_budget: '$15,000.00', actual_spend: '$15,000.00', leads_generated: '95 Accounts', cost_per_lead: '$157.89', status: 'Verified' }
    ]
  },

  // 25. HR PAYROLL (HR)
  hr_payroll: {
    title: 'Payroll Summaries & Disbursements',
    docType: 'Payroll Record',
    description: 'Monthly employee compensation disbursements, tax clearing certificates, and statutory deductions.',
    summaryCard: {
      title: 'PAYROLL DISBURSEMENTS',
      value: '$580,000.00 / mo',
      subtitle: '542 Active Employees • October Cleared, November Scheduled',
      tone: 'emerald',
      status: 'on_track'
    },
    columns: [
      { key: 'pay_id', label: 'PAYROLL ID', isLink: true },
      { key: 'period', label: 'PAY PERIOD', isLink: true },
      { key: 'disbursement', label: 'GROSS DISBURSEMENT', align: 'right' },
      { key: 'net_paid', label: 'NET PAID', align: 'right', className: 'hidden sm:table-cell' },
      { key: 'tax_deductions', label: 'TAX & STATUTORY', className: 'hidden md:table-cell' },
      { key: 'headcount', label: 'HEADCOUNT', className: 'hidden lg:table-cell' },
      { key: 'status', label: 'PAYROLL STATE', isStatus: true }
    ],
    rows: [
      { id: '1', pay_id: 'PAY-2026-10', sub_id: 'PAY-2026-10', period: 'October 2026', disbursement: '$580,000.00', net_paid: '$440,800.00', tax_deductions: '$139,200.00', headcount: '542 Staff', status: 'Completed' },
      { id: '2', pay_id: 'PAY-2026-09', sub_id: 'PAY-2026-09', period: 'September 2026', disbursement: '$574,500.00', net_paid: '$436,620.00', tax_deductions: '$137,880.00', headcount: '538 Staff', status: 'Completed' },
      { id: '3', pay_id: 'PAY-2026-08', sub_id: 'PAY-2026-08', period: 'August 2026', disbursement: '$568,000.00', net_paid: '$431,680.00', tax_deductions: '$136,320.00', headcount: '530 Staff', status: 'Completed' },
      { id: '4', pay_id: 'PAY-2026-07', sub_id: 'PAY-2026-07', period: 'July 2026', disbursement: '$562,000.00', net_paid: '$427,120.00', tax_deductions: '$134,880.00', headcount: '525 Staff', status: 'Completed' },
      { id: '5', pay_id: 'PAY-2026-06', sub_id: 'PAY-2026-06', period: 'June 2026', disbursement: '$555,000.00', net_paid: '$421,800.00', tax_deductions: '$133,200.00', headcount: '520 Staff', status: 'Completed' },
      { id: '6', pay_id: 'PAY-2026-05', sub_id: 'PAY-2026-05', period: 'May 2026', disbursement: '$550,000.00', net_paid: '$418,000.00', tax_deductions: '$132,000.00', headcount: '515 Staff', status: 'Completed' },
      { id: '7', pay_id: 'PAY-2026-11', sub_id: 'PAY-2026-11', period: 'November 2026 Projected', disbursement: '$585,000.00', net_paid: '$444,600.00', tax_deductions: '$140,400.00', headcount: '545 Staff', status: 'Scheduled' },
      { id: '8', pay_id: 'PAY-2026-Q3-BONUS', sub_id: 'PAY-2026-Q3-BONUS', period: 'Q3 Sales Incentive Bonus', disbursement: '$125,000.00', net_paid: '$93,750.00', tax_deductions: '$31,250.00', headcount: '85 Staff', status: 'In Progress' }
    ]
  }
};

