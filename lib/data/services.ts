import {
  existingServiceAdditions,
  serviceExpansionCategories,
} from "./service-expansion";

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: ServiceCategoryKey;
  categoryName: string;
  shortDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  clientProblem: {
    title: string;
    description: string;
    painPoints: string[];
  };
  ourSolution: {
    title: string;
    description: string;
    pillars: { title: string; detail: string }[];
  };
  deliverables: string[];
  suitableFor: string[];
  businessBenefits: { title: string; detail: string }[];
  process: { step: number; title: string; summary: string }[];
  faqs: { question: string; answer: string }[];
  relatedServiceSlugs: string[];
}

export type ServiceCategoryKey =
  | "digital-marketing"
  | "web-ecommerce"
  | "mobile-development"
  | "software-systems"
  | "ai-automation"
  | "it-infrastructure"
  | "cloud-servers-devops"
  | "cybersecurity"
  | "managed-it-hardware"
  | "cctv-voip"
  | "paid-advertising"
  | "seo-aeo-geo"
  | "creative-branding"
  | "content-creative"
  | "social-media"
  | "content-writing-publishing"
  | "graphic-video-branding"
  | "ecommerce-marketplaces"
  | "data-analytics-bi"
  | "consulting-training";

export interface ServiceCategory {
  id: ServiceCategoryKey;
  slug: string;
  title: string;
  shortSummary: string;
  description: string;
  badge: string;
  serviceCount: number;
  featuredSlug: string;
  services: {
    title: string;
    slug: string;
    description: string;
    subcategory?: string;
  }[];
}

const existingServiceCategories: ServiceCategory[] = [
  {
    id: "software-systems",
    slug: "software-business-management-systems",
    title: "Software & Management Systems",
    shortSummary: "Tailored ERP, CRM, inventory, POS, and custom software systems designed around your real operational workflows.",
    description: "Off-the-shelf software rarely fits intricate operating models. We engineer modular, reliable business platforms that unify data, automate manual bottlenecks, and give leadership clear visibility.",
    badge: "Core Enterprise",
    serviceCount: 11,
    featuredSlug: "custom-software-development",
    services: [
      { title: "Custom Software Development", slug: "custom-software-development", description: "Bespoke software tailored to your specific organizational operations and data models." },
      { title: "CRM Systems", slug: "crm-systems", description: "Lead tracking, pipeline automation, and customer lifecycle management." },
      { title: "ERP Solutions", slug: "erp-solutions", description: "Integrated enterprise resource planning for supply chain, finance, and operations." },
      { title: "School & College Management Systems", slug: "school-college-management-systems", description: "Student admissions, fee billing, grading, attendance, and parent portals." },
      { title: "HRM & Payroll Systems", slug: "hrm-payroll-systems", description: "Employee records, attendance, leave approvals, and tax-compliant payroll processing." },
      { title: "Inventory & Stock Management", slug: "inventory-stock-management", description: "Multi-warehouse tracking, low-stock alerts, barcoding, and supplier purchase orders." },
      { title: "POS & Billing Systems", slug: "pos-billing-systems", description: "Retail and restaurant checkout workflows, barcode scanning, thermal printing, and fiscal integration." },
      { title: "Gym & Membership Management", slug: "gym-membership-management", description: "Member check-ins, subscription recurring billing, trainer scheduling, and access control." },
      { title: "Agriculture / Business Management Systems", slug: "agriculture-business-management-systems", description: "Crop yield tracking, inventory, distributor distribution, and farm procurement." },
      { title: "Booking, Appointment & Workflow Systems", slug: "booking-workflow-systems", description: "Multi-staff calendar scheduling, automated SMS/email reminders, and customer bookings." },
      { title: "Dashboards, Reporting & Business Intelligence", slug: "dashboards-business-intelligence", description: "Consolidated executive dashboards, custom metrics, KPI scorecards, and exportable reports." },
    ],
  },
  {
    id: "ai-automation",
    slug: "ai-business-automation",
    title: "AI & Business Automation",
    shortSummary: "Practical AI workflows, conversational website assistants, and back-office process automation scoped to real business ROI.",
    description: "We scope AI assistants, document processors, and multi-app automations around approved data handling, existing systems, and defined workflows.",
    badge: "High Growth",
    serviceCount: 7,
    featuredSlug: "ai-workflow-automation",
    services: [
      { title: "AI Workflow Automation", slug: "ai-workflow-automation", description: "Multi-step automated workflows connecting internal systems with modern AI agents." },
      { title: "AI Chatbots & Website Assistants", slug: "ai-chatbots-website-assistants", description: "Configured around an approved knowledge base to help qualify inquiries and answer common questions." },
      { title: "Customer Support Automation", slug: "customer-support-automation", description: "Automated ticket categorization, intelligent draft replies, and escalation routing." },
      { title: "Lead Capture & Follow-up Automation", slug: "lead-capture-followup-automation", description: "CRM contact creation, follow-up sequencing, and lead qualification based on agreed rules." },
      { title: "Document & Data Processing Automation", slug: "document-data-processing-automation", description: "Automated invoice parsing, contract data extraction, and structured database syncing." },
      { title: "CRM & Third-Party App Integrations", slug: "crm-third-party-integrations", description: "Robust webhooks and API pipelines connecting Zoho, HubSpot, Google Workspace, and ERPs." },
      { title: "AI-Assisted Business Workflows", slug: "ai-assisted-business-workflows", description: "Scoped decision-support workflows tailored to internal compliance and operating teams." },
    ],
  },
  {
    id: "web-ecommerce",
    slug: "website-ecommerce-development",
    title: "Web & E-Commerce Development",
    shortSummary: "Corporate websites, custom web apps, and e-commerce platforms designed around business and user needs.",
    description: "Your digital storefront should present your value clearly and help visitors complete useful tasks across supported devices.",
    badge: "Core Engineering",
    serviceCount: 8,
    featuredSlug: "business-websites-ecommerce",
    services: [
      { title: "Business Websites", slug: "business-websites-ecommerce", description: "Clean, professional corporate presence built for credibility and lead capture." },
      { title: "Corporate Websites", slug: "corporate-websites", description: "Multi-division corporate platforms with stakeholder investor relations and governance pages." },
      { title: "High-Converting Landing Pages", slug: "landing-pages", description: "Dedicated campaign pages designed for PPC traffic, A/B testing, and direct lead generation." },
      { title: "E-Commerce Websites", slug: "ecommerce-websites", description: "Secure Shopify, WooCommerce, and headless commerce platforms with localized payment gateways." },
      { title: "Custom Web Applications", slug: "custom-web-applications", description: "Interactive client portals, SaaS interfaces, and complex authenticated web software." },
      { title: "Website Redesign & Maintenance", slug: "website-redesign-maintenance", description: "Modernizing outdated legacy websites with improved speed, mobile layouts, and security." },
      { title: "CMS Development & Integrations", slug: "cms-development-integrations", description: "Headless CMS setups (Sanity, Strapi, WordPress API) allowing seamless client editing." },
      { title: "Speed, Security & Performance Optimization", slug: "performance-optimization", description: "Core Web Vitals remediation, caching layers, asset compression, and security hardening." },
    ],
  },
  {
    id: "mobile-development",
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    shortSummary: "Native and cross-platform iOS & Android mobile applications engineered for fluid UX, offline resilience, and scale.",
    description: "From consumer products to field-agent workforce apps, we build responsive, battery-efficient mobile applications with rock-solid backends and smooth release cycles.",
    badge: "Engineering",
    serviceCount: 6,
    featuredSlug: "mobile-app-development",
    services: [
      { title: "Android App Development", slug: "android-app-development", description: "Native Kotlin / modern Android applications optimized for diverse hardware ecosystems." },
      { title: "iOS App Development", slug: "ios-app-development", description: "Swift & modern iOS applications conforming strictly to Apple HIG and App Store guidelines." },
      { title: "Cross-Platform App Development", slug: "mobile-app-development", description: "Flutter and React Native builds sharing unified business logic across iOS and Android." },
      { title: "App UI/UX & Interactive Prototyping", slug: "app-ui-ux-prototyping", description: "Wireframes, user journey mapping, clickable Figma prototypes, and design tokens." },
      { title: "API & Backend Integration", slug: "api-backend-integration", description: "Secure REST/GraphQL integrations, authentication, push notification engines, and payment SDKs." },
      { title: "App Maintenance & Publishing Support", slug: "app-maintenance-publishing", description: "App Store & Google Play Store submission, compliance review, and ongoing OS updates." },
    ],
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing-growth",
    title: "Digital Marketing & Growth",
    shortSummary: "Search engine optimization, Answer Engine Optimization (AEO), Google/Meta ads, and full-funnel lead generation.",
    description: "Data-led marketing campaigns without speculative promises. We focus on search intent, conversion rate optimization, transparent attribution, and qualified pipeline growth.",
    badge: "Growth & Visibility",
    serviceCount: 9,
    featuredSlug: "seo-growth-strategy",
    services: [
      { title: "Digital Marketing Strategy", slug: "digital-marketing-strategy", description: "Audience segmentation, competitor positioning, channel mapping, and tactical growth plans." },
      { title: "Search Engine Optimization (SEO)", slug: "seo-growth-strategy", description: "Technical SEO audits, on-page architecture, content optimization, and clean link earning." },
      { title: "Answer Engine Optimization (AEO)", slug: "answer-engine-optimization", description: "Structuring content for AI discovery, Perplexity, ChatGPT citations, and voice queries." },
      { title: "Google Ads / PPC Campaign Management", slug: "google-ads-ppc", description: "Search, Display, and Performance Max campaigns with strict negative keyword management." },
      { title: "Meta Ads (Facebook & Instagram)", slug: "meta-ads-campaigns", description: "Targeted creative campaigns, custom audience lookalikes, and retargeting funnels." },
      { title: "Social Media Management", slug: "social-media-management", description: "Consistent brand messaging, visual design, scheduling, and community engagement." },
      { title: "Lead Generation & Conversion Optimization", slug: "lead-generation-cro", description: "Conversion rate audits, form friction reduction, landing page testing, and pipeline tracking." },
      { title: "Marketing Analytics & Reporting", slug: "marketing-analytics-reporting", description: "GA4 setup, custom Looker Studio dashboards, goal attribution, and transparent monthly reviews." },
      { title: "Local SEO & Google Business Profile", slug: "local-seo", description: "Local citation cleanup, review acquisition workflows, and regional map pack ranking." },
    ],
  },
  {
    id: "it-infrastructure",
    slug: "it-infrastructure-networking",
    title: "IT Infrastructure & Networking",
    shortSummary: "Enterprise network setup, office IT infrastructure, firewall configuration, troubleshooting, and cybersecurity fundamentals.",
    description: "Reliable physical and cloud infrastructure keeps your company operating without costly downtime. We plan, implement, and maintain secure business networks and computing environments.",
    badge: "Infrastructure",
    serviceCount: 20,
    featuredSlug: "it-infrastructure-networking",
    services: [
      { title: "IT Consulting & Technical Support", slug: "it-infrastructure-networking", description: "Strategic technology planning, hardware procurement advisory, and on-call troubleshooting." },
      { title: "Network Planning & Setup", slug: "network-planning-setup", description: "Structured cabling, rack installation, subnets, and commercial network design." },
      { title: "LAN / Wi-Fi Configuration", slug: "lan-wifi-configuration", description: "Enterprise mesh Wi-Fi, VLAN segmenting, guest portal access, and seamless roaming." },
      { title: "Router, Switch & Firewall Configuration", slug: "router-switch-firewall", description: "MikroTik, Cisco, Fortinet, and pfSense setup with strict firewall rules and VPN access." },
      { title: "Office IT Setup", slug: "office-it-setup", description: "Workstation deployment, printer network integration, audio-visual conference room setup." },
      { title: "Hardware & Software Troubleshooting", slug: "hardware-software-troubleshooting", description: "Diagnosing OS corruption, server drive failures, software licensing, and memory upgrades." },
      { title: "System Installation & Maintenance", slug: "system-installation-maintenance", description: "Windows Server / Linux server installs, routine patching, and performance monitoring." },
      { title: "Network Monitoring & Documentation", slug: "network-monitoring-documentation", description: "Topology diagrams, IP assignment registries, uptime monitoring, and SLA tracking." },
      { title: "Cybersecurity & Backup Planning", slug: "cybersecurity-backup-planning", description: "Automated cloud backup routines, endpoint antivirus protection, and disaster recovery plans." },
      { title: "Network Design & Deployment", slug: "network-design-deployment", description: "Structured network planning, rack and cabling design, switch deployment, and documentation." },
      { title: "Cisco Networking", slug: "cisco-networking", description: "Cisco device configuration, switching, routing, policies, and operational administration." },
      { title: "MikroTik Configuration", slug: "mikrotik-configuration", description: "MikroTik router setup, interfaces, routing, firewall rules, VPN, and monitoring." },
      { title: "LAN/WAN Setup", slug: "lan-wan-setup", description: "Local and wide-area network addressing, routing, connectivity, and failover planning." },
      { title: "VLAN Configuration", slug: "vlan-configuration", description: "Network segmentation, tagged interfaces, inter-VLAN routing, and access boundaries." },
      { title: "VPN Configuration", slug: "vpn-configuration", description: "Site-to-site and remote-access VPN configuration with controlled authentication." },
      { title: "Dual-WAN Failover", slug: "dual-wan-failover", description: "Multi-provider Internet connectivity, failover policies, and connection health checks." },
      { title: "Load Balancing", slug: "load-balancing", description: "Traffic distribution, health checks, availability controls, and failover configuration." },
      { title: "Wireless Network Deployment", slug: "wireless-network-deployment", description: "Survey-led wireless design, controller or cloud management, coverage, and roaming." },
      { title: "Firewall Configuration", slug: "firewall-configuration", description: "Firewall objects, zones, rule bases, NAT, filtering, logging, and policy review." },
      { title: "Network Troubleshooting", slug: "network-troubleshooting", description: "Structured diagnosis of connectivity, routing, DNS, wireless, switching, and link issues." },
    ],
  },
  {
    id: "content-creative",
    slug: "content-creative-services",
    title: "Content & Creative Services",
    shortSummary: "High-clarity technical copywriting, SEO blog articles, website copy, product narratives, and brand content strategy.",
    description: "Technology needs articulate translation. We craft compelling, accurate copy that explains complex services in language that decision-makers understand and act on.",
    badge: "Brand & Copy",
    serviceCount: 7,
    featuredSlug: "content-creative-services",
    services: [
      { title: "Website Content Writing", slug: "content-creative-services", description: "Clear, authoritative copy for corporate websites, service pages, and value propositions." },
      { title: "SEO Blog & Article Writing", slug: "seo-blog-writing", description: "In-depth, researched articles targeting high-intent industry queries and thought leadership." },
      { title: "Technical Content Writing", slug: "technical-content-writing", description: "Developer documentation, API guides, white papers, and engineering case studies." },
      { title: "Product Descriptions & Catalogs", slug: "product-descriptions", description: "Compelling e-commerce copy highlighting specs, user benefits, and clear checkout incentives." },
      { title: "Website Copywriting & Positioning", slug: "website-copywriting", description: "High-impact headlines, hero sections, value messaging, and persuasive call-to-actions." },
      { title: "Social Media Content Creation", slug: "social-media-content", description: "Executive LinkedIn posts, carousel explainers, and engaging tech infographics." },
      { title: "Content Strategy & Editorial Optimization", slug: "content-strategy-optimization", description: "Keyword clustering, content calendar planning, and ongoing search optimization audits." },
    ],
  },
  {
    id: "cloud-servers-devops",
    slug: "cloud-servers-devops",
    title: "Cloud, Servers & DevOps",
    shortSummary: "Server administration, cloud infrastructure, migration planning, monitoring, backup, and CI/CD operations.",
    description: "Plan and operate reliable Windows and Linux environments with defined access controls, monitoring, recovery processes, and deployment automation.",
    badge: "Cloud & Operations",
    serviceCount: 14,
    featuredSlug: "cloud-infrastructure",
    services: [
      { title: "Windows Server Administration", slug: "windows-server-administration", description: "Windows server setup, patching, role configuration, monitoring, and operational administration." },
      { title: "Linux Server Administration", slug: "linux-server-administration", description: "Linux provisioning, package management, access control, services, and system maintenance." },
      { title: "Active Directory", slug: "active-directory", description: "Directory design, domain services, users, groups, policies, and authentication administration." },
      { title: "DNS & DHCP Management", slug: "dns-dhcp-management", description: "Internal and external DNS zones, address allocation, reservations, and service records." },
      { title: "VPS Management", slug: "vps-management", description: "Virtual server provisioning, hardening, updates, monitoring, and application hosting support." },
      { title: "Dedicated Server Management", slug: "dedicated-server-management", description: "Bare-metal server setup, storage, networking, patching, monitoring, and lifecycle operations." },
      { title: "Cloud Infrastructure", slug: "cloud-infrastructure", description: "Cloud architecture planning and infrastructure configuration aligned with availability and cost requirements." },
      { title: "AWS Services", slug: "aws-services", description: "AWS workload planning, service configuration, identity, networking, and operational support." },
      { title: "Microsoft Azure Services", slug: "microsoft-azure-services", description: "Azure resource, identity, networking, monitoring, and workload configuration." },
      { title: "Cloud Migration", slug: "cloud-migration", description: "Migration planning for applications, identities, storage, and infrastructure dependencies." },
      { title: "Server Monitoring", slug: "server-monitoring", description: "Health, availability, capacity, log, and alert monitoring for server environments." },
      { title: "Backup & Disaster Recovery", slug: "backup-disaster-recovery", description: "Backup schedules, retention, restore testing, and recovery runbooks." },
      { title: "CI/CD Setup", slug: "cicd-setup", description: "Build, test, security check, and deployment pipeline configuration." },
      { title: "DevOps Infrastructure", slug: "devops-infrastructure", description: "Infrastructure automation, environment provisioning, observability, and delivery workflows." },
    ],
  },
  {
    id: "cybersecurity",
    slug: "cybersecurity-data-protection",
    title: "Cybersecurity & Data Protection",
    shortSummary: "Security assessment, hardening, access control, endpoint protection, vulnerability management, and recovery planning.",
    description: "Review risk across systems and networks, then implement proportionate safeguards and documented operational procedures.",
    badge: "Security",
    serviceCount: 10,
    featuredSlug: "cybersecurity-assessment",
    services: [
      { title: "Cybersecurity Assessment", slug: "cybersecurity-assessment", description: "Risk review across systems, identities, networks, applications, and operational procedures." },
      { title: "Network Security", slug: "network-security", description: "Network segmentation, traffic controls, secure remote access, and security monitoring." },
      { title: "Firewall Security", slug: "firewall-security", description: "Firewall policy, rule reviews, secure administration, logging, and change control." },
      { title: "Endpoint Protection", slug: "endpoint-protection", description: "Endpoint security configuration, malware protection, policy control, and incident readiness." },
      { title: "Vulnerability Assessment", slug: "vulnerability-assessment", description: "Discovery and prioritization of exposed vulnerabilities using agreed scanning scopes." },
      { title: "Security Hardening", slug: "security-hardening", description: "System baseline hardening for operating systems, applications, cloud resources, and network devices." },
      { title: "Access Control", slug: "access-control", description: "Identity, role, least-privilege, MFA, and periodic access review planning." },
      { title: "Data Protection", slug: "data-protection", description: "Data classification, encryption, retention, handling, and privacy controls." },
      { title: "Backup Strategies", slug: "backup-strategies", description: "Backup scope, schedules, retention, isolation, and restore verification planning." },
      { title: "Disaster Recovery Planning", slug: "disaster-recovery-planning", description: "Recovery objectives, dependencies, roles, communication, and documented restoration exercises." },
    ],
  },
  {
    id: "managed-it-hardware",
    slug: "managed-it-hardware-support",
    title: "Managed IT Support & Hardware",
    shortSummary: "Managed IT, helpdesk, workstation support, hardware maintenance, deployment, and office technology operations.",
    description: "Support day-to-day IT operations for staff and office systems through defined service scope, documented procedures, and proactive maintenance.",
    badge: "Managed Support",
    serviceCount: 10,
    featuredSlug: "managed-it-services",
    services: [
      { title: "Managed IT Services", slug: "managed-it-services", description: "Ongoing operational support for endpoints, users, networks, systems, and maintenance activities." },
      { title: "Remote IT Support", slug: "remote-it-support", description: "Remote diagnosis, troubleshooting, configuration, and support for authorized systems." },
      { title: "IT Helpdesk", slug: "it-helpdesk", description: "Ticket intake, triage, escalation, status updates, and issue documentation." },
      { title: "Desktop & Laptop Troubleshooting", slug: "desktop-laptop-troubleshooting", description: "Diagnosis and repair support for workstation hardware, operating systems, and installed applications." },
      { title: "Hardware Upgrades", slug: "hardware-upgrades", description: "Assessment and installation of compatible memory, storage, peripherals, and workstation components." },
      { title: "Hardware & Software Maintenance", slug: "hardware-software-maintenance", description: "Routine maintenance, updates, health checks, inventory, and lifecycle planning." },
      { title: "Workstation Deployment", slug: "workstation-deployment", description: "Standardized workstation setup, operating system configuration, applications, and user onboarding." },
      { title: "Printer & Scanner Configuration", slug: "printer-scanner-configuration", description: "Device installation, drivers, network discovery, scanning, and print queue support." },
      { title: "IT Asset Management", slug: "it-asset-management", description: "Hardware and software inventory, ownership, lifecycle, warranty, and license tracking." },
      { title: "Preventive Maintenance", slug: "preventive-maintenance", description: "Scheduled checks, updates, cleaning, backup verification, and performance review." },
    ],
  },
  {
    id: "cctv-voip",
    slug: "cctv-voip-smart-office",
    title: "CCTV, VoIP & Smart Office",
    shortSummary: "CCTV, surveillance networking, access control, attendance systems, VoIP, IP PBX, and call routing.",
    description: "Plan and integrate office physical security, attendance, voice communications, and shared infrastructure with documented configuration and access boundaries.",
    badge: "Physical & Voice Systems",
    serviceCount: 13,
    featuredSlug: "cctv-installation",
    services: [
      { title: "CCTV Installation", slug: "cctv-installation", description: "Camera placement planning, installation, configuration, testing, and handover." },
      { title: "IP Camera Configuration", slug: "ip-camera-configuration", description: "IP addressing, imaging, recording, retention, users, and network configuration." },
      { title: "NVR/DVR Setup", slug: "nvr-dvr-setup", description: "Recorder setup, storage planning, camera discovery, playback, and alerts." },
      { title: "Surveillance Networking", slug: "surveillance-networking", description: "Dedicated switching, segmentation, bandwidth, remote access, and recording network design." },
      { title: "Access Control Systems", slug: "access-control-systems", description: "Door controller, credential, reader, scheduling, and audit configuration." },
      { title: "Biometric Attendance", slug: "biometric-attendance", description: "Biometric enrollment, attendance rules, time synchronization, and reporting." },
      { title: "Smart Office Infrastructure", slug: "smart-office-infrastructure", description: "Integrated cabling, networking, access, conferencing, and shared office systems." },
      { title: "VoIP Phone Systems", slug: "voip-phone-systems", description: "Voice infrastructure planning and IP phone deployment for office communications." },
      { title: "IP PBX Configuration", slug: "ip-pbx-configuration", description: "PBX extensions, trunks, permissions, voicemail, call queues, and system policies." },
      { title: "SIP Trunk Integration", slug: "sip-trunk-integration", description: "SIP carrier integration, routing, authentication, codecs, and failover planning." },
      { title: "IVR Configuration", slug: "ivr-configuration", description: "Voice menus, prompts, routing trees, schedules, and escalation options." },
      { title: "Call Routing", slug: "call-routing", description: "Inbound and internal routing rules, queues, ring groups, and availability schedules." },
      { title: "Contact Center Infrastructure", slug: "contact-center-infrastructure", description: "Agent, queue, reporting, recording, integration, and network planning for support teams." },
    ],
  },
  {
    id: "paid-advertising",
    slug: "paid-advertising",
    title: "Digital Marketing & Paid Advertising",
    shortSummary: "Paid search, display, video, shopping, social advertising, retargeting, automation, and campaign analytics.",
    description: "Plan and manage paid campaigns around explicit objectives, audience intent, tracking, creative testing, and transparent reporting.",
    badge: "Paid Growth",
    serviceCount: 18,
    featuredSlug: "google-ads-management",
    services: [
      { title: "Google Search Ads", slug: "google-search-ads", description: "Search campaign structure, keywords, ads, conversion tracking, and search-term review." },
      { title: "Google Display Ads", slug: "google-display-ads", description: "Audience and placement planning with display creative and campaign measurement." },
      { title: "YouTube Ads", slug: "youtube-ads", description: "YouTube audience targeting, video format planning, ad sequencing, and reporting." },
      { title: "Google Shopping Ads", slug: "google-shopping-ads", description: "Merchant feed setup, product campaigns, bidding review, and product-level reporting." },
      { title: "Google Ads Management", slug: "google-ads-management", description: "Ongoing campaign management across selected Google Ads formats and objectives." },
      { title: "Facebook Ads", slug: "facebook-ads", description: "Facebook campaign setup, audience strategy, creative testing, and budget monitoring." },
      { title: "Instagram Ads", slug: "instagram-ads", description: "Instagram ad placements, creative formats, campaign objectives, and audience measurement." },
      { title: "Meta Business Manager", slug: "meta-business-manager", description: "Business assets, permissions, accounts, pixels, catalogs, and campaign setup." },
      { title: "Meta Pixel Integration", slug: "meta-pixel-integration", description: "Pixel or Conversions API setup, event validation, consent considerations, and diagnostics." },
      { title: "Retargeting Campaigns", slug: "retargeting-campaigns", description: "Audience lists and remarketing sequences based on agreed website or customer actions." },
      { title: "Social Media Marketing", slug: "social-media-marketing", description: "Channel planning, publishing, paid support, reporting, and community workflows." },
      { title: "LinkedIn Marketing", slug: "linkedin-marketing", description: "LinkedIn audience, lead, and company-page marketing for professional and B2B objectives." },
      { title: "TikTok Marketing", slug: "tiktok-marketing", description: "TikTok content and paid campaign planning aligned with audience and brand requirements." },
      { title: "PPC Management", slug: "ppc-management", description: "Paid media planning, account structure, bids, ads, negative keywords, and reporting." },
      { title: "Email Marketing", slug: "email-marketing", description: "List segmentation, campaign creation, deliverability, consent, and performance review." },
      { title: "Marketing Automation", slug: "marketing-automation", description: "Lead capture, lifecycle journeys, triggers, CRM synchronization, and reporting." },
      { title: "B2B Lead Generation", slug: "b2b-lead-generation", description: "B2B audience targeting, lead capture, qualification workflows, and attribution review." },
      { title: "Campaign Analytics", slug: "campaign-analytics", description: "Campaign attribution, dashboard setup, source data review, and measurement documentation." },
    ],
  },
  {
    id: "seo-aeo-geo",
    slug: "seo-aeo-geo-organic-growth",
    title: "SEO, AEO, GEO & Organic Growth",
    shortSummary: "Technical and organic search, AI answer visibility, local discovery, content architecture, and conversion optimization.",
    description: "Improve website clarity and discoverability through crawlability, useful content, structured data, local signals, and measurable conversion paths.",
    badge: "Organic Discovery",
    serviceCount: 18,
    featuredSlug: "technical-seo",
    services: [
      { title: "Technical SEO", slug: "technical-seo", description: "Crawlability, indexation, status codes, canonicalization, performance, and site architecture review." },
      { title: "On-Page SEO", slug: "on-page-seo", description: "Search intent, page structure, headings, internal linking, metadata, and content refinement." },
      { title: "Off-Page SEO", slug: "off-page-seo", description: "Link and authority assessment, outreach planning, brand mentions, and backlink quality review." },
      { title: "Local SEO", slug: "local-seo-services", description: "Location targeting, business listings, local pages, reviews, and local search diagnostics." },
      { title: "E-Commerce SEO", slug: "ecommerce-seo", description: "Product, category, faceted navigation, feed, and merchant search optimization." },
      { title: "International SEO", slug: "international-seo", description: "Country targeting, language variants, hreflang, regional architecture, and content planning." },
      { title: "Keyword Research", slug: "keyword-research", description: "Search demand, intent, topic, competitor, and priority research for content planning." },
      { title: "SEO Audits", slug: "seo-audits", description: "Technical, content, links, local signals, and implementation findings with prioritization." },
      { title: "Website Indexing", slug: "website-indexing", description: "Index coverage, sitemap, robots, canonicals, internal links, and discovery troubleshooting." },
      { title: "Schema Markup", slug: "schema-markup", description: "Structured data planning and implementation for relevant entities and page types." },
      { title: "AEO — Answer Engine Optimization", slug: "aeo-answer-engine-optimization", description: "Clear, cited, structured content for direct answers and AI-assisted discovery experiences." },
      { title: "FAQ Optimization", slug: "faq-optimization", description: "Question research and concise FAQ content with relevant page structure and markup." },
      { title: "GEO — Generative Engine Optimization", slug: "geo-generative-engine-optimization", description: "Content and entity work intended to improve presence in generative search experiences." },
      { title: "AI Search Visibility Strategy", slug: "ai-search-visibility-strategy", description: "Discovery planning across traditional and AI-mediated search surfaces." },
      { title: "Entity Optimization", slug: "entity-optimization", description: "Entity names, relationships, same-as references, authorship, and knowledge signals." },
      { title: "Semantic Content Architecture", slug: "semantic-content-architecture", description: "Topical clusters, canonical pages, internal relationships, and structured information hierarchy." },
      { title: "Content Marketing", slug: "content-marketing", description: "Editorial planning, useful content production, distribution, and content performance review." },
      { title: "Conversion Rate Optimization", slug: "conversion-rate-optimization", description: "Journey analysis, usability findings, experiment planning, and conversion measurement." },
    ],
  },
  {
    id: "creative-branding",
    slug: "creative-branding-content",
    title: "Creative, Branding & Content",
    shortSummary: "Brand identity, graphic and UI/UX design, creatives, video, motion, and conversion-focused copywriting.",
    description: "Create consistent visual and written communication across websites, campaigns, social channels, and product experiences.",
    badge: "Creative",
    serviceCount: 12,
    featuredSlug: "brand-identity",
    services: [
      { title: "Brand Identity", slug: "brand-identity", description: "Brand positioning, visual direction, identity foundations, and usage guidance." },
      { title: "Logo Design", slug: "logo-design", description: "Logo concept exploration, refinement, export, and basic usage guidance." },
      { title: "Graphic Design", slug: "graphic-design", description: "Marketing graphics, brochures, presentations, packaging, and campaign assets." },
      { title: "UI/UX Design", slug: "ui-ux-design", description: "User flows, wireframes, interface design, prototypes, and usability refinements." },
      { title: "Social Media Creatives", slug: "social-media-creatives", description: "Channel-ready static and motion creative systems for recurring publishing." },
      { title: "Advertising Creatives", slug: "advertising-creatives", description: "Display and paid campaign concepts, formats, variations, and creative review." },
      { title: "Video Editing", slug: "video-editing", description: "Footage editing, sequencing, sound, subtitles, and channel-specific exports." },
      { title: "Motion Graphics", slug: "motion-graphics", description: "Animated titles, explainers, logos, transitions, and campaign graphics." },
      { title: "Copywriting", slug: "copywriting", description: "Clear marketing copy for campaigns, landing pages, proposals, and digital channels." },
      { title: "Website Content", slug: "website-content", description: "Page messaging, structure, calls to action, and consistent website editorial copy." },
      { title: "Blog Writing", slug: "blog-writing", description: "Researched, readable articles with a defined audience, topic, and editorial purpose." },
      { title: "Content Strategy", slug: "content-strategy", description: "Audience, topics, formats, editorial cadence, governance, and measurement planning." },
    ],
  },
];

const mergeExistingCategories = (): ServiceCategory[] => {
  const getSubcategory = (categoryId: ServiceCategoryKey, title: string): string => {
    const value = title.toLowerCase();
    if (categoryId === "paid-advertising" || categoryId === "digital-marketing") {
      if (value.includes("google") || value.includes("ppc")) return "Google & Search Advertising";
      if (value.includes("meta") || value.includes("facebook") || value.includes("instagram")) return "Meta Social Advertising";
      if (value.includes("linkedin") || value.includes("tiktok") || value.includes("pinterest") || value.includes("snapchat")) return "Other Advertising Platforms";
      if (value.includes("analytics") || value.includes("report")) return "Analytics & Reporting";
      return "Marketing Strategy";
    }
    if (categoryId === "seo-aeo-geo") {
      if (value.includes("aeo") || value.includes("answer")) return "Answer Engine Optimization";
      if (value.includes("geo") || value.includes("generative") || value.includes("ai search")) return "Generative Engine Optimization";
      if (value.includes("technical") || value.includes("index") || value.includes("crawl") || value.includes("schema")) return "Technical SEO";
      if (value.includes("local") || value.includes("google business")) return "Local SEO";
      return "Search Optimization";
    }
    if (categoryId === "social-media") {
      if (value.includes("facebook") || value.includes("instagram") || value.includes("linkedin") || value.includes("tiktok") || value.includes("youtube") || value.includes("pinterest") || value.includes("x marketing") || value.includes("threads") || value.includes("snapchat")) return "Platform Marketing";
      if (value.includes("advertising") || value.includes("lead")) return "Social Advertising";
      if (value.includes("analytics") || value.includes("report") || value.includes("competitor")) return "Measurement";
      if (value.includes("content") || value.includes("calendar") || value.includes("posting") || value.includes("schedule")) return "Content Operations";
      if (value.includes("community") || value.includes("comment") || value.includes("message") || value.includes("engagement")) return "Community Management";
      return "Management & Strategy";
    }
    if (categoryId === "content-writing-publishing") {
      if (value.includes("publish") || value.includes("wordpress") || value.includes("editorial") || value.includes("blog") || value.includes("article")) return "Blog & Publishing";
      if (value.includes("video") || value.includes("script")) return "Scripts";
      if (value.includes("seo") || value.includes("website") || value.includes("landing")) return "Web Copy";
      return "Business & Technical Writing";
    }
    if (categoryId === "graphic-video-branding") {
      if (value.includes("video") || value.includes("editing") || value.includes("reel") || value.includes("short") || value.includes("podcast") || value.includes("animation") || value.includes("motion") || value.includes("visual effects")) return "Video & Motion";
      if (value.includes("brand") || value.includes("identity") || value.includes("logo") || value.includes("creative") || value.includes("positioning")) return "Brand & Identity";
      if (value.includes("ui") || value.includes("ux") || value.includes("figma") || value.includes("design system") || value.includes("interface")) return "UI/UX Design";
      return "Graphic Design";
    }
    if (categoryId === "ecommerce-marketplaces") {
      if (value.includes("amazon") || value.includes("marketplace")) return "Marketplaces";
      if (value.includes("payment") || value.includes("inventory") || value.includes("order")) return "Commerce Operations";
      if (value.includes("analytics") || value.includes("conversion") || value.includes("advertising")) return "Growth & Measurement";
      return "Store Development";
    }
    if (categoryId === "data-analytics-bi") {
      if (value.includes("power bi") || value.includes("dashboard") || value.includes("visualization")) return "Dashboards";
      if (value.includes("database")) return "Database";
      if (value.includes("migration") || value.includes("integration") || value.includes("clean")) return "Data Engineering";
      return "Analytics & Reporting";
    }
    if (categoryId === "consulting-training") {
      if (value.includes("training") || value.includes("knowledge")) return "Training";
      if (value.includes("digital transformation") || value.includes("business process") || value.includes("strategy")) return "Transformation Strategy";
      return "Technology Consulting";
    }
    return "Core Services";
  };

  const merged = existingServiceCategories.map((category) => {
    const additions = existingServiceAdditions[category.id] ?? [];
    const seenSlugs = new Set(category.services.map((service) => service.slug));
    const uniqueAdditions = additions
      .filter((service) => {
        if (seenSlugs.has(service.slug)) return false;
        seenSlugs.add(service.slug);
        return true;
      })
      .map((service) => ({
        title: service.title,
        slug: service.slug,
        description: service.description,
        subcategory: getSubcategory(category.id, service.title),
      }));
    const services = [...category.services, ...uniqueAdditions].map((service) => ({
      ...service,
      subcategory: service.subcategory ?? getSubcategory(category.id, service.title),
    }));
    return {
      ...category,
      serviceCount: services.length,
      services,
    };
  });

  const seenSlugs = new Set(
    merged.flatMap((category) => category.services.map((service) => service.slug)),
  );
  const expanded = serviceExpansionCategories.map((category) => {
    const uniqueServices = category.services
      .filter((service) => {
        if (seenSlugs.has(service.slug)) return false;
        seenSlugs.add(service.slug);
        return true;
      })
      .map((service) => ({
        title: service.title,
        slug: service.slug,
        description: service.description,
        subcategory: getSubcategory(category.id, service.title),
      }));
    return {
      id: category.id,
      slug: category.slug,
      title: category.title,
      shortSummary: category.shortSummary,
      description: category.description,
      badge: category.badge,
      serviceCount: uniqueServices.length,
      featuredSlug: uniqueServices.some((service) => service.slug === category.featuredSlug)
        ? category.featuredSlug
        : (uniqueServices[0]?.slug ?? category.featuredSlug),
      services: uniqueServices,
    } satisfies ServiceCategory;
  });

  return [...merged, ...expanded];
};

export const serviceCategories: ServiceCategory[] = mergeExistingCategories();

export const detailedServices: ServiceItem[] = [
  {
    id: "custom-software",
    slug: "custom-software-development",
    title: "Custom Software Development",
    category: "software-systems",
    categoryName: "Software & Management Systems",
    shortDescription: "Bespoke software platforms engineered around your company's proprietary operating logic, data structures, and compliance rules.",
    heroHeadline: "Engineered Software Tailored to Your Real Business Operations",
    heroSubheadline: "Plan software around your organization's workflows, data, and integration requirements.",
    clientProblem: {
      title: "The Limits of Generic Off-the-Shelf Tools",
      description: "Growing companies frequently find themselves trapped between clunky legacy systems and rigid modern subscription software that forces team workflows into unnatural boxes.",
      painPoints: [
        "Data siloed across multiple disconnected tools, spreadsheets, and manual exports",
        "Costly recurring per-user SaaS licenses that escalate rapidly as teams grow",
        "Inability to customize critical business logic, approval chains, or custom reports",
        "Security, compliance, and data ownership concerns with multi-tenant generic platforms",
      ],
    },
    ourSolution: {
      title: "Modular, Secure, and Maintainable Software Engineering",
      description: "We design and build full-stack web and backend software around agreed data models and workflows, with maintainability and ownership terms defined for the project.",
      pillars: [
        {
          title: "Architecture Built for Durability",
          detail: "Use clear service boundaries, typed domain models, and data constraints appropriate to the agreed requirements.",
        },
        {
          title: "Complete Intellectual Property Ownership",
          detail: "Ownership, repository access, and handover terms are recorded in the written project agreement.",
        },
        {
          title: "Role-Based Security & Audit Logs",
          detail: "Define permission tiers, authentication, and activity logging according to the project's security and compliance requirements.",
        },
        {
          title: "API-First Interoperability",
          detail: "Assess API and webhook options for payment gateways, accounting software, legacy databases, and other selected systems.",
        },
      ],
    },
    deliverables: [
      "Technical architecture documentation & schema definitions",
      "Interactive Figma UX/UI wireframes and validated user flows",
      "Production-ready backend API with automated integration tests",
      "Modern, responsive web frontend with role-based access control",
      "Containerized deployment scripts (Docker / Kubernetes / Cloud)",
      "Source code repository handoff and admin user training manuals",
    ],
    suitableFor: [
      "Growing mid-market businesses outgrowing manual spreadsheets",
      "Enterprises replacing costly or unmaintained legacy systems",
      "Organizations with unique compliance, billing, or operational workflows",
      "Founders building proprietary B2B SaaS platforms",
    ],
    businessBenefits: [
      { title: "Workflow Support", detail: "Identify repetitive tasks and assess whether automation or integration fits the agreed workflow." },
      { title: "Shared Reporting", detail: "Bring selected data sources into a reporting view with refresh behavior based on the integrations." },
      { title: "Licensing Considerations", detail: "Compare custom development and ongoing maintenance costs with relevant third-party licensing options." },
      { title: "Capacity Planning", detail: "Document expected usage and evaluate architecture against agreed functional and performance requirements." },
    ],
    process: [
      { step: 1, title: "Discovery & Workflow Mapping", summary: "We interview your key stakeholders, map input/output requirements, and document every operational edge case." },
      { step: 2, title: "Architecture & Data Modeling", summary: "We design the relational database schema, security boundaries, and API contracts before touching code." },
      { step: 3, title: "UX/UI Prototyping", summary: "We create interactive screen mockups for every user role, validating workflows with your team." },
      { step: 4, title: "Iterative Sprint Development", summary: "Development and review cadence, including any staging access, are agreed during scoping." },
      { step: 5, title: "Quality Assurance & Migration", summary: "Testing, security checks, and historical data migration follow the agreed acceptance criteria and plan." },
      { step: 6, title: "Deployment & Team Handover", summary: "Deployment, staff onboarding, documentation, and any ongoing support are defined in the project agreement." },
    ],
    faqs: [
      {
        question: "How long does a typical custom software project take?",
        answer: "Delivery schedules depend on requirements, integrations, data migration, and review cycles. A realistic schedule is agreed after discovery and scope definition.",
      },
      {
        question: "Do we own the intellectual property and code?",
        answer: "Ownership, repository access, documentation, and handover terms are agreed in writing for each engagement, including any treatment of third-party or pre-existing materials.",
      },
      {
        question: "Can this system integrate with our existing accounting or POS software?",
        answer: "We can assess the available APIs, data formats, access requirements, and project scope before confirming integrations with accounting platforms, payment gateways, or existing databases.",
      },
      {
        question: "What happens if we need changes after launch?",
        answer: "Warranty coverage and duration, defect handling, maintenance, and any response targets must be stated in the written project or support agreement.",
      },
    ],
    relatedServiceSlugs: ["crm-systems", "erp-solutions", "ai-workflow-automation", "custom-web-applications"],
  },
  {
    id: "ai-workflow",
    slug: "ai-workflow-automation",
    title: "AI & Business Automation",
    category: "ai-automation",
    categoryName: "AI & Business Automation",
    shortDescription: "AI workflows, document extraction, and cross-application pipelines scoped to defined operational needs.",
    heroHeadline: "AI Workflows Scoped to Measurable Goals",
    heroSubheadline: "Assess automation opportunities against a defined baseline, workflow requirements, and appropriate human review.",
    clientProblem: {
      title: "Valuable Time Lost to Repetitive Manual Operations",
      description: "Some teams rely on manual steps to copy information across systems, triage inquiries, parse documents, and send routine follow-ups.",
      painPoints: [
        "Inbound leads requiring manual review and routing",
        "Staff extracting data from invoices and forms",
        "Customer support teams answering identical routine questions repeatedly",
        "Disjointed systems that require manual copying and pasting between apps",
      ],
    },
    ourSolution: {
      title: "Engineered Automation Scoped to Real Business ROI",
      description: "We assess workflow requirements and data handling, then scope automation that may combine language-model processing, business rules, and API triggers.",
      pillars: [
        {
          title: "Discovery-First Scoping",
          detail: "Assess recurring, rule-governed workflows and establish a baseline before evaluating potential time savings.",
        },
        {
          title: "Private & Secure Architecture",
          detail: "Review provider retention and model-training policies, data sensitivity, and approved configurations before selecting an AI service.",
        },
        {
          title: "Human-in-the-Loop Controls",
          detail: "Automated pipelines route low-confidence edge cases or sensitive decisions to human managers for quick approval.",
        },
        {
          title: "Full Auditability",
          detail: "Every automated execution logs input, reasoning, output, and execution timestamp for total accountability.",
        },
      ],
    },
    deliverables: [
      "Operational workflow audit and ROI feasibility evaluation",
      "AI assistants grounded in approved source material, with behavior and review requirements defined in scope",
      "Automated document processing pipelines (invoices, receipts, customer intake)",
      "Cross-platform webhook integrations (CRM, WhatsApp, Gmail, Slack, Sheets)",
      "Human-in-the-loop review dashboards for exception handling",
      "Monitoring alerts and fail-safe fallback logging",
    ],
    suitableFor: [
      "B2B service firms receiving high volumes of repetitive inquiries",
      "E-commerce teams planning customer support triage",
      "Logistics and accounting teams processing thousands of invoices monthly",
      "Agencies wanting automated client reporting and onboarding pipelines",
    ],
    businessBenefits: [
      { title: "Inquiry Routing", detail: "Route inquiries from supported channels according to configured qualification rules and review steps." },
      { title: "Reduced Administrative Overhead", detail: "Reallocate skilled team members toward high-value client work rather than data entry." },
      { title: "Validation & Review", detail: "Use field validation and human review to catch issues in extracted customer, billing, or order data." },
      { title: "Capacity Planning", detail: "Evaluate expected transaction or inquiry volume and operational review needs during scoping." },
    ],
    process: [
      { step: 1, title: "Workflow Audit & Feasibility", summary: "We analyze your recurring manual tasks, calculate potential time savings, and verify API feasibility." },
      { step: 2, title: "Data Preparation & Prompt Engineering", summary: "We structure your source documentation, define prompt guardrails, and establish security boundaries." },
      { step: 3, title: "Pipeline Integration & Test Harness", summary: "We connect systems via secure webhooks and test against historical sample datasets." },
      { step: 4, title: "Human Review Interface", summary: "We establish review thresholds so edge cases automatically notify your designated team lead." },
      { step: 5, title: "Staged Rollout & Telemetry", summary: "Rollout, monitoring, logging, and usage tracking are defined according to the integrations and project scope." },
      { step: 6, title: "Ongoing Tuning & Refinement", summary: "Post-launch evaluation and further changes can be scoped based on observed behavior and operational needs." },
    ],
    faqs: [
      {
        question: "Can every business workflow be automated with AI?",
        answer: "No. High-judgment creative strategy, highly sensitive negotiations, and subjective human empathy cannot and should not be fully automated. We only recommend automation where inputs, business rules, and outputs can be clearly scoped and monitored.",
      },
      {
        question: "Will our proprietary business data be shared with public AI models?",
        answer: "Provider retention and model-training policies vary by service and plan. Data handling requirements should be reviewed before selecting a provider, and sensitive information should not be sent without an approved configuration.",
      },
      {
        question: "What happens when the AI chatbot doesn't know an answer?",
        answer: "We configure strict confidence thresholds. If a query falls outside verified knowledge or has low certainty, the assistant politely defers and routes the lead or ticket directly to your human staff via email, WhatsApp, or CRM.",
      },
      {
        question: "How are automation tools connected to our existing CRM?",
        answer: "Integration options depend on the CRM's APIs, access model, and data requirements. Synchronization behavior and any manual review steps are defined during scoping.",
      },
    ],
    relatedServiceSlugs: ["custom-software-development", "crm-systems", "business-websites-ecommerce", "lead-capture-followup-automation"],
  },
  {
    id: "web-ecommerce-detail",
    slug: "business-websites-ecommerce",
    title: "Business Websites & E-Commerce",
    category: "web-ecommerce",
    categoryName: "Web & E-Commerce Development",
    shortDescription: "Corporate websites and e-commerce platforms planned around content, accessibility, search, and integration needs.",
    heroHeadline: "Websites Engineered to Convert Visitors Into Qualified Inquiries",
    heroSubheadline: "Shape your online presence around clear information, useful journeys, and the needs of your customers.",
    clientProblem: {
      title: "Websites That Look Decent but Fail to Generate Business",
      description: "Most company websites suffer from slow load times, bloated page builders, confusing user journeys, and generic messaging that leaves visitors indifferent.",
      painPoints: [
        "Poor mobile performance creating friction for visitors on slower networks",
        "Visitors leaving without taking action due to hidden or unclear value propositions",
        "Rigid CMS templates that break whenever marketing wants to publish new landing pages",
        "Poor technical SEO foundations that render the site invisible to search engines and AI assistants",
      ],
    },
    ourSolution: {
      title: "Clean Code, Lightning Performance, and Conversion Architecture",
      description: "We build responsive Next.js and headless websites with clear editorial structure, evidence-backed content, and straightforward inquiry paths.",
      pillars: [
        {
          title: "Core Web Vitals & Performance",
          detail: "Built on clean Next.js architecture with optimized image delivery, static generation, and near-zero layout shift.",
        },
        {
          title: "AEO & Technical SEO Native",
          detail: "Engineered with semantic HTML5, Schema.org microdata, and structured content ready for Google and AI answer engines.",
        },
        {
          title: "Intuitive Content Management",
          detail: "Tailored CMS editing environments that allow marketing teams to publish without writing code or breaking layout grids.",
        },
        {
          title: "Conversion-Focused UX",
          detail: "Strategic placement of consultation triggers, WhatsApp action links, and validated enquiry forms.",
        },
      ],
    },
    deliverables: [
      "Custom responsive visual designs (Figma desktop + tablet + mobile)",
      "Next.js App Router frontend with Tailwind CSS styling",
      "Accessible navigation mega-menus and mobile navigation drawers",
      "Lead generation contact forms with spam protection and webhook notifications",
      "Complete Technical SEO setup (sitemap.xml, robots.txt, metadata, OpenGraph)",
      "Analytics and event tracking setup (GA4 / conversion goals)",
    ],
    suitableFor: [
      "B2B service providers and consultancies upgrading their credibility",
      "Exporters and manufacturers serving international buyers",
      "High-growth startups launching a new product line or funding round",
      "Retailers expanding into omnichannel direct-to-consumer e-commerce",
    ],
    businessBenefits: [
      { title: "Clear Positioning", detail: "Present the organization's verified capabilities, useful evidence, and project approach in a clear format." },
      { title: "Clear Inquiry Paths", detail: "Use navigation and calls to action that make relevant next steps easy to find and evaluate." },
      { title: "Delivery Options", detail: "Choose hosting and content delivery approaches that fit the audience, application, and operational requirements." },
      { title: "Total Design Control", detail: "Freedom from restrictive theme templates with a bespoke design system aligned to your brand identity." },
    ],
    process: [
      { step: 1, title: "Positioning & Information Architecture", summary: "We audit your audience, clarify your value proposition, and map the sitemap and user conversion paths." },
      { step: 2, title: "Wireframes & Editorial Copy", summary: "We structure page hierarchy and collaborate on business copy that speaks directly to client pain points." },
      { step: 3, title: "High-Fidelity Visual Design", summary: "We create interactive Figma designs adhering to your brand guidelines, typography, and color palette." },
      { step: 4, title: "Frontend Engineering", summary: "We develop responsive interfaces with semantic markup, accessible interactions, and maintainable styling." },
      { step: 5, title: "Content Loading & Testing", summary: "Browser, accessibility, mobile, and Core Web Vitals checks are performed against agreed test conditions." },
      { step: 6, title: "Deployment & DNS Launch", summary: "Plan deployment, DNS configuration, SSL, search-console setup, and analytics handover for the agreed hosting environment." },
    ],
    faqs: [
      {
        question: "How long does it take to design and launch a new business website?",
        answer: "Delivery schedules depend on content readiness, design needs, integrations, and acceptance criteria. The timeline is estimated after scope and dependencies are reviewed.",
      },
      {
        question: "Can our internal marketing team update text and blog posts easily?",
        answer: "Yes. We configure clean headless CMS backends or markdown-driven systems with visual editing fields so your team can publish without technical assistance.",
      },
      {
        question: "Will the website be optimized for mobile and local networks?",
        answer: "Mobile layouts and performance should be tested against agreed devices, networks, and user needs. Results depend on content, implementation, hosting, and network conditions.",
      },
      {
        question: "Do you guarantee #1 ranking on Google?",
        answer: "No agency can guarantee a #1 search ranking. Technical work can improve crawlability, structured data, and measured page experience, but rankings depend on many factors outside a site's implementation.",
      },
    ],
    relatedServiceSlugs: ["seo-growth-strategy", "custom-software-development", "mobile-app-development", "content-creative-services"],
  },
  {
    id: "mobile-app-detail",
    slug: "mobile-app-development",
    title: "Mobile Application Development",
    category: "mobile-development",
    categoryName: "Mobile Application Development",
    shortDescription: "Native iOS and Android, and cross-platform Flutter or React Native applications scoped to product and device requirements.",
    heroHeadline: "Engaging Mobile Apps Engineered for Performance and Real Usability",
    heroSubheadline: "From field workforce utilities to customer-facing mobile platforms, we build intuitive apps that users love opening.",
    clientProblem: {
      title: "Why Most Mobile App Projects Fail to Gain Traction",
      description: "Buggy user interfaces, battery drain, poor offline handling, and frustrating App Store review rejections often derail mobile development initiatives.",
      painPoints: [
        "Unresponsive cross-platform apps that feel like wrapped websites rather than native tools",
        "Frequent crashes and slow data synchronization when internet connectivity drops",
        "Endless delays during Apple App Store and Google Play compliance review cycles",
        "Disjointed backend APIs that struggle under concurrent user traffic",
      ],
    },
    ourSolution: {
      title: "Fluid Design, Resilient Architecture, and End-to-End Delivery",
      description: "We engineer native and cross-platform mobile apps with optimized state management, offline-first local caching, and battle-tested API backends that scale gracefully.",
      pillars: [
        {
          title: "Native Performance & Touch Feel",
          detail: "Platform-appropriate rendering, native gestures, and interaction patterns for iOS and Android.",
        },
        {
          title: "Offline-First Synchronization",
          detail: "Local SQLite/Hive data storage allows users to continue working without an active internet connection, syncing seamlessly when reconnected.",
        },
        {
          title: "Strict Store Compliance",
          detail: "Full alignment with Apple App Store Review Guidelines and Google Play Developer Policies to ensure first-time approval.",
        },
        {
          title: "Observability & Crash Analytics",
          detail: "Crash reporting and user-journey telemetry can help teams investigate issues and prioritize fixes.",
        },
      ],
    },
    deliverables: [
      "Clickable interactive mobile prototype in Figma with complete design tokens",
      "Cross-platform or native source codebase with clean architectural separation",
      "Authenticated backend API with push notification service integration (FCM/APNS)",
      "Comprehensive test builds on TestFlight (iOS) and Google Play Internal Testing",
      "App Store & Google Play metadata, screenshots, and submission management",
      "Post-launch monitoring, OS compatibility patching, and release documentation",
    ],
    suitableFor: [
      "Startups building their core digital product or consumer MVP",
      "Retail brands seeking direct mobile loyalty and push notification channels",
      "Enterprises deploying specialized apps for field technicians, inspectors, or drivers",
      "Healthcare, fitness, or booking services wanting on-the-go customer access",
    ],
    businessBenefits: [
      { title: "Direct Customer Channel", detail: "Use push notifications for order updates, reminders, and other agreed customer messages." },
      { title: "Field Workforce Efficiency", detail: "Empower staff to capture signatures, photos, and inspection data directly on site." },
      { title: "Unified Codebase Economics", detail: "Cross-platform technology cuts initial engineering and ongoing maintenance costs in half." },
      { title: "Long-Term Compatibility", detail: "Structured architecture keeps pace with yearly iOS and Android major version updates." },
    ],
    process: [
      { step: 1, title: "Product Requirements & User Flows", summary: "We map out user personas, primary task funnels, and hardware requirements (camera, GPS, biometrics)." },
      { step: 2, title: "UX Wireframing & Clickable Prototyping", summary: "We test the complete navigation flow on physical devices before committing to code." },
      { step: 3, title: "Backend & API Specification", summary: "We define authenticated endpoints, token refresh routines, and database models." },
      { step: 4, title: "Mobile Engineering Sprints", summary: "Feature development in two-week cycles with regular TestFlight/Play Store test builds." },
      { step: 5, title: "Quality Assurance & Device Matrix", summary: "Testing across various screen sizes, OS versions, dark mode, and low-network conditions." },
      { step: 6, title: "Store Submission & Launch", summary: "Managing store listings, privacy declarations, compliance review, and live release monitoring." },
    ],
    faqs: [
      {
        question: "Should we build cross-platform (Flutter / React Native) or native (Swift / Kotlin)?",
        answer: "Cross-platform frameworks such as Flutter or React Native can reduce duplicated implementation work for some products. The right choice depends on device capabilities, performance needs, platform conventions, and the product team's constraints; native development may be appropriate for specialized hardware integrations.",
      },
      {
        question: "Do you handle the App Store and Google Play submission process?",
        answer: "Yes. We prepare all developer account configurations, privacy manifests, screenshots, app descriptions, and manage the complete review submission until production approval.",
      },
      {
        question: "Can the mobile app work when the user has no internet connection?",
        answer: "Yes. We architect offline-first data caching so users can view previously loaded content and perform local actions that automatically queue and synchronize once connection resumes.",
      },
      {
        question: "What are the ongoing costs after the app is published?",
        answer: "Ongoing costs typically include your Apple Developer ($99/year) and Google Play ($25 one-time) fees, backend cloud hosting/database costs, and optional monthly maintenance for annual iOS/Android OS compatibility updates.",
      },
    ],
    relatedServiceSlugs: ["custom-software-development", "business-websites-ecommerce", "ai-workflow-automation"],
  },
  {
    id: "seo-growth-detail",
    slug: "seo-growth-strategy",
    title: "SEO & Growth Strategy",
    category: "digital-marketing",
    categoryName: "Digital Marketing & Growth",
    shortDescription: "Technical SEO audits, search intent mapping, Answer Engine Optimization (AEO), and transparent lead attribution.",
    heroHeadline: "Data-Driven Search Visibility Engineered for Qualified Inquiries",
    heroSubheadline: "Build sustainable organic search authority that attracts decision-makers actively searching for your solutions.",
    clientProblem: {
      title: "Trapped in the Cycle of Expensive, Ineffective Ads",
      description: "Rising cost-per-click rates and generic keyword stuffing strategies often produce vanity traffic that never turns into genuine business pipeline.",
      painPoints: [
        "High ad spend on low-intent search terms that burn marketing budgets with minimal ROI",
        "Websites failing to rank for competitive commercial queries due to unresolved technical debt",
        "Disappearing visibility in modern AI-generated search summaries (ChatGPT, Perplexity, Gemini)",
        "Marketing reports full of vanity impressions rather than verified qualified leads",
      ],
    },
    ourSolution: {
      title: "Technical Rigor, High-Intent Content, and AI-Ready Structure",
      description: "We approach SEO as an engineering discipline. We fix crawling architecture, structure authoritative entity data, and build content clusters designed around high-intent business inquiries.",
      pillars: [
        {
          title: "Technical Infrastructure Health",
          detail: "Remediating indexation blockers, schema microdata errors, slow render trees, and canonical ambiguities.",
        },
        {
          title: "High-Intent Commercial Keyword Mapping",
          detail: "Focusing on problem-aware search queries that indicate genuine purchasing intent rather than broad informational noise.",
        },
        {
          title: "Answer Engine Optimization (AEO)",
          detail: "Formatting content with structured definitions, tables, and entity relationships cited by generative search engines.",
        },
        {
          title: "Transparent Lead Attribution",
          detail: "Clear conversion tracking connecting organic search landing pages directly to qualified form submissions and phone inquiries.",
        },
      ],
    },
    deliverables: [
      "Comprehensive technical SEO health audit and prioritized fix list",
      "Commercial competitor keyword landscape and search gap analysis",
      "On-page optimization roadmap (H1-H3 hierarchy, meta tags, schema markup)",
      "Editorial content briefs targeting high-value transactional search queries",
      "GA4 and Google Search Console goal conversion tracking configuration",
      "Monthly transparent performance review focusing on lead pipeline and ranking trajectory",
    ],
    suitableFor: [
      "B2B service companies wanting steady inbound inquiries without relying solely on ads",
      "SaaS and software companies seeking sustainable customer acquisition channels",
      "Professional service firms establishing regional or international market authority",
      "E-commerce stores wanting to capture high-intent category search volume",
    ],
    businessBenefits: [
      { title: "Compounding ROI", detail: "Unlike paid advertising that stops the moment you pause spend, high organic rankings continue delivering leads month after month." },
      { title: "Higher Trust & Conversion", detail: "Organic searchers perceive top organic results as more credible and authoritative than sponsored ads." },
      { title: "Lower Customer Acquisition Cost", detail: "Over time, organic inbound volume decreases your blended acquisition cost across all marketing channels." },
      { title: "Future-Proofed for AI Search", detail: "Structured entity schemas ensure your company is accurately understood and cited by AI answer engines." },
    ],
    process: [
      { step: 1, title: "Deep Technical & Crawl Audit", summary: "We inspect your website with enterprise crawlers to identify indexing, rendering, and schema deficiencies." },
      { step: 2, title: "Keyword & Competitor Intelligence", summary: "We map out high-intent commercial keywords and identify queries where competitors are vulnerable." },
      { step: 3, title: "On-Page & Architecture Remediation", summary: "We resolve internal linking, meta structures, URL canonicals, and entity schema markup." },
      { step: 4, title: "Content Gap Strategy & Briefs", summary: "We create in-depth content blueprints that answer customer questions better than competing search results." },
      { step: 5, title: "Authority Building & Citations", summary: "Ethical, white-hat digital PR and high-authority industry directory placements." },
      { step: 6, title: "Conversion Tracking & Optimization", summary: "Continuous analysis of search queries, bounce rates, and lead form conversions." },
    ],
    faqs: [
      {
        question: "How long before we see tangible organic search results?",
        answer: "SEO outcomes and timing depend on the site's current condition, competition, content, and search-engine changes. We can assess technical issues and define measurable work, but cannot guarantee rankings or traffic.",
      },
      {
        question: "What is Answer Engine Optimization (AEO)?",
        answer: "AEO is the practice of optimizing content so AI platforms (such as Perplexity, ChatGPT, and Google AI Overviews) can easily parse, cite, and recommend your business when users ask complex natural language questions.",
      },
      {
        question: "Do you guarantee #1 ranking on Google?",
        answer: "No. Search rankings depend on many factors outside a site's implementation. Technical and content work can address identifiable issues, but no ranking or traffic result is promised.",
      },
      {
        question: "How do you measure SEO success?",
        answer: "While we track keyword rankings and impressions, our primary measure of success is qualified organic conversions: form inquiries, consultation bookings, and phone/WhatsApp contacts from target customers.",
      },
    ],
    relatedServiceSlugs: ["business-websites-ecommerce", "content-creative-services", "digital-marketing-strategy"],
  },
  {
    id: "it-infra-detail",
    slug: "it-infrastructure-networking",
    title: "IT Infrastructure & Networking",
    category: "it-infrastructure",
    categoryName: "IT Infrastructure & Networking",
    shortDescription: "Enterprise network design, secure firewall configuration, commercial Wi-Fi, server maintenance, and IT consulting.",
    heroHeadline: "Dependable IT Infrastructure Engineered for Zero Business Downtime",
    heroSubheadline: "Protect your daily business operations with resilient networking, enterprise firewalls, and reliable technical support.",
    clientProblem: {
      title: "Costly Downtime and Fragile Office Technology",
      description: "Spotty Wi-Fi, unmanaged routers, absent data backup routines, and unorganized network wiring disrupt employee productivity and expose businesses to security risks.",
      painPoints: [
        "Frequent network drops interrupting high-stakes client video calls and database connections",
        "Consumer-grade Wi-Fi routers failing to meet office capacity and coverage needs",
        "Zero firewall protection or guest isolation, creating critical security vulnerabilities",
        "No documented disaster recovery or automated backup procedures in the event of hardware failure",
      ],
    },
    ourSolution: {
      title: "Structured, Secure, and Documented Network Engineering",
      description: "We design, deploy, and maintain commercial-grade networking setups and IT infrastructure tailored to physical offices, corporate facilities, and hybrid distributed teams.",
      pillars: [
        {
          title: "Commercial-Grade Hardware",
          detail: "Deploying enterprise MikroTik, Ubiquiti UniFi, Cisco, and Fortinet hardware engineered for heavy concurrent load.",
        },
        {
          title: "Network Segmentation & Security",
          detail: "Configuring isolated VLANs for corporate devices, guest Wi-Fi, VoIP phones, and surveillance systems.",
        },
        {
          title: "Automated Redundancy & Failover",
          detail: "Dual-WAN configurations can route traffic across providers according to agreed failover rules and network requirements.",
        },
        {
          title: "Complete Documentation",
          detail: "We provide detailed network topology diagrams, port mapping, and IP registries for effortless maintenance.",
        },
      ],
    },
    deliverables: [
      "Physical and wireless network site survey and capacity planning",
      "Structured CAT6/fiber cabling patch panel termination and rack organization",
      "Managed switch, VLAN segmentation, and enterprise Wi-Fi configuration",
      "Firewall security rules, site-to-site VPNs, and secure remote worker access",
      "Automated local and offsite encrypted backup routines (3-2-1 strategy)",
      "Comprehensive network topology documentation and incident response protocols",
    ],
    suitableFor: [
      "Corporate offices setting up or expanding physical workspaces",
      "Manufacturing facilities, logistics hubs, and warehouses requiring reliable coverage",
      "Financial, legal, and healthcare firms with strict data security requirements",
      "Schools, colleges, and shared working spaces managing high concurrent users",
    ],
    businessBenefits: [
      { title: "Network Resilience", detail: "Assess coverage, equipment, and connectivity needs to plan for common network interruptions." },
      { title: "Secure Company Data", detail: "Isolate sensitive internal servers and financial workstations from guest traffic and unauthorized devices." },
      { title: "Remote Team Connectivity", detail: "Provide secure encrypted VPN tunnels for management and remote staff without exposing open ports." },
      { title: "Disaster Preparedness", detail: "Define backup frequency, storage, and restoration objectives based on business continuity requirements." },
    ],
    process: [
      { step: 1, title: "Site Assessment & Bandwidth Audit", summary: "We evaluate your physical layout, device density, ISP lines, and coverage dead zones." },
      { step: 2, title: "Topology & Hardware Specification", summary: "We engineer a comprehensive network plan recommending proven commercial equipment." },
      { step: 3, title: "Cabling & Equipment Rack Installation", summary: "Clean, professional patch panel cabling, rack mounting, and uninterrupted power supply (UPS) integration." },
      { step: 4, title: "Configuration & VLAN Hardening", summary: "Router setup, firewall rule enforcement, bandwidth shaping, and guest portal isolation." },
      { step: 5, title: "Stress Testing & Wi-Fi Heatmapping", summary: "Signal validation, roaming handover checks, and throughput testing under peak concurrent load." },
      { step: 6, title: "Documentation & Support Handover", summary: "Complete network diagram handoff, staff orientation, and scheduled maintenance monitoring." },
    ],
    faqs: [
      {
        question: "Can you configure dual-internet failover for our office?",
        answer: "Multi-WAN failover can be scoped around available providers and network equipment. Failover timing and the effect on active sessions depend on the circuits, configuration, and applications, and should be tested against agreed requirements.",
      },
      {
        question: "Do you supply the physical hardware (routers, switches, access points)?",
        answer: "We provide transparent hardware specifications and procurement advisory. We can procure enterprise-grade equipment on your behalf or configure hardware purchased directly by your organization.",
      },
      {
        question: "Can our remote employees securely connect to the office server?",
        answer: "Yes. We set up encrypted WireGuard or IPsec VPN tunnels with multi-factor authentication, allowing authorized staff to securely access internal file servers or software from anywhere in the world.",
      },
      {
        question: "Do you offer emergency on-site and remote IT support?",
        answer: "Project-based implementation and ongoing support can be scoped separately. Any response targets, coverage windows, and escalation terms should be documented in the agreed service level.",
      },
    ],
    relatedServiceSlugs: ["custom-software-development", "ai-workflow-automation"],
  },
  {
    id: "content-creative-detail",
    slug: "content-creative-services",
    title: "Content & Creative Services",
    category: "content-creative",
    categoryName: "Content & Creative Services",
    shortDescription: "Authoritative technical copywriting, conversion-focused website copy, SEO articles, and brand positioning narratives.",
    heroHeadline: "Clear, High-Impact Technical Copy That Resonates With Decision-Makers",
    heroSubheadline: "Translate complex technology offerings into concise, persuasive narratives that accelerate sales conversations.",
    clientProblem: {
      title: "Technical Expertise Lost in Confusing Jargon",
      description: "Many technology companies struggle to articulate what they actually do in language that business executives and procurement managers understand.",
      painPoints: [
        "Website copy dense with buzzwords that confuses prospective buyers",
        "Blog posts written for search robots that fail to build genuine authority with human readers",
        "Generic marketing copy that could belong to any competitor in your industry",
        "Case studies lacking business context, measurable challenges, and verifiable outcomes",
      ],
    },
    ourSolution: {
      title: "Clarity, Strategic Messaging, and Technical Fluency",
      description: "Our writers possess real technology background. We interview your engineers and product managers, distill complex concepts, and write compelling copy designed to establish authority and drive action.",
      pillars: [
        {
          title: "Fluent Technical Understanding",
          detail: "We understand APIs, databases, cloud architecture, and business metrics—no embarrassing rookie errors in your technical copy.",
        },
        {
          title: "Executive Tone & Clarity",
          detail: "Concise, confident prose that respects the limited attention span of busy founders, directors, and technology buyers.",
        },
        {
          title: "SEO & Reader Harmony",
          detail: "Articles structured for organic search engine visibility while delivering genuine value and practical takeaways for human readers.",
        },
        {
          title: "Clear Call-to-Actions",
          detail: "Every page and article guides readers naturally toward the next logical step in your sales cycle.",
        },
      ],
    },
    deliverables: [
      "Brand messaging guide and corporate tone-of-voice handbook",
      "Full website copy across all service, about, and landing pages",
      "Researched, long-form technical SEO thought leadership articles",
      "Detailed project case studies highlighting real business challenges and solutions",
      "Executive LinkedIn post series and technical infographic copy",
      "Comprehensive product descriptions and downloadable service briefs",
    ],
    suitableFor: [
      "B2B tech companies and software agencies updating their positioning",
      "SaaS founders launching a new product into competitive international markets",
      "IT consultants needing authoritative case studies and white papers",
      "Companies launching major website redesigns requiring complete copy overhauls",
    ],
    businessBenefits: [
      { title: "Shorter Sales Cycles", detail: "Clear, authoritative copy answers prospect questions upfront before your first sales call." },
      { title: "Distinct Market Positioning", detail: "Differentiate your agency with clear points of distinction rather than clichés like 'we are the best'." },
      { title: "Higher Form Conversion", detail: "Benefit-driven headlines and clear friction-free microcopy motivate visitors to submit inquiries." },
      { title: "Thought Leadership Authority", detail: "Original, insightful technical articles position your leadership as genuine industry experts." },
    ],
    process: [
      { step: 1, title: "Audience & Competitor Copy Audit", summary: "We review your current messaging and analyze competitor positioning to identify white space." },
      { step: 2, title: "Stakeholder Interviews", summary: "Structured conversations with leadership and technical staff capture operational needs and constraints." },
      { step: 3, title: "Messaging Framework & Outline", summary: "We define core value propositions, tone guardrails, and structural page outlines for approval." },
      { step: 4, title: "Drafting & Collaborative Revisions", summary: "We draft complete copy with headline variations and collaborate via shared comment docs." },
      { step: 5, title: "SEO Optimization & Proofreading", summary: "Rigorous verification of reading flow, fact-checking, meta tags, and internal link anchors." },
      { step: 6, title: "Final Polish & Formatting", summary: "Handoff in clean markdown or CMS-ready layout with microcopy guidance for designers." },
    ],
    faqs: [
      {
        question: "How do your writers understand our complex technical software?",
        answer: "Content review methods—such as reviewing product documentation or speaking with stakeholders—are selected for the project scope and available access.",
      },
      {
        question: "Do you use AI tools to generate our website copy?",
        answer: "Any use of AI assistance, human review, and fact-checking is defined for the content engagement. Technical claims should be supported by sources and approved before publication.",
      },
      {
        question: "Can you write case studies if client names must remain confidential under NDA?",
        answer: "If a client engagement and its publication are approved, a case study can omit identifying details. Any challenges or outcomes included should be supported by evidence and reviewed for permission.",
      },
      {
        question: "How many revision rounds are included?",
        answer: "Revision rounds and approval steps are defined in the written project scope; no standard number is implied here.",
      },
    ],
    relatedServiceSlugs: ["business-websites-ecommerce", "seo-growth-strategy", "custom-software-development"],
  },
];

export const priorityServiceProfiles: ServiceItem[] = [
  {
    id: "google-search-ads",
    slug: "google-search-ads",
    title: "Google Search Ads",
    category: "paid-advertising",
    categoryName: "Digital Marketing & Paid Advertising",
    shortDescription: "Google Search campaign planning and account management based on search intent, conversion tracking, controlled budgets, and qualified lead or sales actions.",
    heroHeadline: "Plan Search Ads Around Intent and Measured Actions",
    heroSubheadline: "Create and review search campaigns with explicit targeting, ad copy, negative keywords, conversion events, and budget controls.",
    clientProblem: { title: "Search Campaign Waste", description: "Paid search becomes difficult to evaluate when account structure, intent, tracking, or landing experiences are not aligned.", painPoints: ["Broad or mismatched keywords attracting low-quality traffic", "Missing or duplicate conversion events", "Ad groups mixing unrelated search intent", "Budget shifting toward terms without evidence of qualified actions"] },
    ourSolution: { title: "Controlled Search Campaign Implementation", description: "We align search terms, ad groups, landing pages, tracking, and reporting before recommending or applying optimization changes.", pillars: [{ title: "Intent Structure", detail: "Separate keyword themes and align them with relevant ad copy and landing pages." }, { title: "Conversion Measurement", detail: "Validate agreed primary and secondary actions, source tracking, and reporting limitations." }, { title: "Budget Discipline", detail: "Use explicit bidding, budget, search-term, negative-keyword, and approval controls." }] },
    deliverables: ["Campaign account review", "Keyword and search-term plan", "Ad group and match-type structure", "Ad copy variants", "Negative keyword recommendations", "Conversion tracking review", "Campaign reporting"],
    suitableFor: ["Businesses targeting active product or service searches", "Teams with a defined conversion action", "Organizations needing transparent paid-search reporting"],
    businessBenefits: [{ title: "Intent Relevance", detail: "Campaign structure connects searches with relevant messages and destination pages." }, { title: "Waste Visibility", detail: "Search terms and negative keywords can be reviewed systematically." }, { title: "Traceable Decisions", detail: "Tracking and reporting boundaries are documented." }],
    process: [{ step: 1, title: "Discovery", summary: "Review goals, offers, keyword evidence, account access, and conversion definitions." }, { step: 2, title: "Structure", summary: "Plan themes, ad groups, keywords, negatives, ads, and landing pages." }, { step: 3, title: "Build", summary: "Configure approved campaign elements and tracking." }, { step: 4, title: "Validate", summary: "Test delivery, policies, tracking, and search-term relevance." }, { step: 5, title: "Review", summary: "Compare spend and qualified actions using agreed measurements." }, { step: 6, title: "Optimize", summary: "Document and apply approved search and bid changes." }],
    faqs: [{ question: "Can Google Search Ads guarantee leads or sales?", answer: "No. Search visibility and cost efficiency depend on offer, landing experience, competition, tracking, and budget. Campaign work should be evaluated with clearly agreed measures." }, { question: "What is needed before campaign work begins?", answer: "Approved account access, conversion definitions, landing pages, offer and budget details, geographic targeting requirements, and platform policies." }],
    relatedServiceSlugs: ["google-display-ads", "google-shopping-ads", "ppc-management", "conversion-rate-optimization"],
  },
  {
    id: "meta-ads-campaigns",
    slug: "meta-ads-campaigns",
    title: "Meta Ads Campaigns",
    category: "paid-advertising",
    categoryName: "Digital Marketing & Paid Advertising",
    shortDescription: "Meta campaign planning across Facebook and Instagram with explicit audiences, approved creative, tracking, budget controls, and platform-compliant reporting.",
    heroHeadline: "Structured Meta Ads Campaigns for Approved Objectives",
    heroSubheadline: "Plan Facebook and Instagram campaigns around a clear audience, offer, conversion event, creative testing process, and transparent reporting.",
    clientProblem: { title: "Meta Campaigns Without a Test Plan", description: "Audience and creative decisions become costly when campaign objectives, placements, budgets, pixels or conversion sources are disconnected.", painPoints: ["Overlapping audiences or unclear exclusions", "Creative variants launched without a test hypothesis", "Conversion events that do not match the business action", "Reporting that does not separate platform and attributed conversion data"] },
    ourSolution: { title: "Accountable Meta Campaign Management", description: "We align campaign objectives, assets, tracking, audiences, and optimization actions with the approved scope.", pillars: [{ title: "Objective & Funnel", detail: "Match awareness, consideration, lead, or purchase objectives to the actual customer journey." }, { title: "Creative Testing", detail: "Use controlled variations, review feedback, and document test conditions." }, { title: "Measurement", detail: "Validate Meta Pixel, Conversions API, consent, and agreed reporting boundaries." }] },
    deliverables: ["Meta Business Manager review", "Campaign and audience plan", "Creative format requirements", "Pixel or Conversions API review", "Campaign build or optimization", "Placement and budget review", "Campaign report"],
    suitableFor: ["Brands using Facebook or Instagram for lead or sales objectives", "Teams with approved conversion events and landing pages", "Organizations needing structured creative testing"],
    businessBenefits: [{ title: "Controlled Testing", detail: "Creative and audience decisions can be reviewed against explicit hypotheses." }, { title: "Measurement Clarity", detail: "Platform and site conversion signals are documented separately." }, { title: "Spend Visibility", detail: "Budget and delivery are tied to agreed campaign priorities." }],
    process: [{ step: 1, title: "Account Review", summary: "Review assets, permissions, existing campaigns, tracking, and objectives." }, { step: 2, title: "Campaign Plan", summary: "Define audiences, placements, budget, creative, and conversion events." }, { step: 3, title: "Build", summary: "Configure approved ad sets, assets, and tracking." }, { step: 4, title: "Validate", summary: "Review delivery, approvals, events, and landing experiences." }, { step: 5, title: "Optimize", summary: "Apply or recommend approved test changes." }, { step: 6, title: "Report", summary: "Document spend, delivery, conversions, and limitations." }],
    faqs: [{ question: "Does Meta Ads guarantee sales?", answer: "No. Outcomes depend on offer, creative, audience, landing experience, budget, competition, and tracking quality." }, { question: "What account setup is required?", answer: "An agreed Business Manager structure, account assets, permissions, conversion events, consent considerations, and approved creative." }],
    relatedServiceSlugs: ["facebook-ads", "instagram-ads", "meta-pixel-integration", "campaign-analytics"],
  },
  {
    id: "social-media-management",
    slug: "social-media-management",
    title: "Complete Social Media Account Management",
    category: "social-media",
    categoryName: "Social Media Management & Marketing",
    shortDescription: "Managed social account operations covering strategy, editorial planning, publishing, community response, approved creative, analytics, and monthly reporting.",
    heroHeadline: "Consistent Social Account Operations",
    heroSubheadline: "Build a repeatable publishing and community workflow around the channels, brand voice, approvals, and audience needs relevant to the organization.",
    clientProblem: { title: "Social Activity Without an Operating System", description: "Publishing becomes inconsistent when content ownership, approvals, response rules, and measurement are handled in separate channels.", painPoints: ["No stable editorial calendar or publishing owner", "Brand voice varies across posts and responses", "Community comments or messages are handled inconsistently", "Reports list activity without useful decisions"] },
    ourSolution: { title: "Structured Social Media Management", description: "We create a channel and approval plan, coordinate agreed content, support community operations, and report practical observations.", pillars: [{ title: "Editorial Operations", detail: "Plan content pillars, formats, captions, approvals, and publishing responsibilities." }, { title: "Community Workflow", detail: "Define response, escalation, moderation, and direct-message procedures." }, { title: "Measurement", detail: "Report agreed channel actions and distinguish reach or engagement from business attribution." }] },
    deliverables: ["Channel and brand review", "Monthly or agreed content calendar", "Publishing and approval workflow", "Community response guidelines", "Scheduled posts where included", "Performance report"],
    suitableFor: ["Brands needing recurring publishing operations", "Teams with an approved content and response process", "Organizations seeking channel-specific reporting"],
    businessBenefits: [{ title: "Consistency", detail: "A shared cadence and voice improve repeatable communication." }, { title: "Ownership", detail: "Content, approval, publishing, and community duties are visible." }, { title: "Learning", detail: "Posts and community observations can inform later planning." }],
    process: [{ step: 1, title: "Audit", summary: "Review channels, audience, brand voice, assets, approvals, and response needs." }, { step: 2, title: "Plan", summary: "Create channel priorities, content pillars, cadence, and responsibilities." }, { step: 3, title: "Produce", summary: "Prepare approved copy and creatives or coordinate existing assets." }, { step: 4, title: "Publish", summary: "Schedule or publish according to platform and approval requirements." }, { step: 5, title: "Engage", summary: "Apply agreed community and escalation procedures." }, { step: 6, title: "Review", summary: "Report agreed metrics and practical next actions." }],
    faqs: [{ question: "Can social management guarantee growth?", answer: "No. Growth and engagement depend on audience, offer, content quality, consistency, and platform conditions. Management should use defined goals and transparent reporting." }, { question: "Will you manage every platform?", answer: "Only selected channels are included in the agreed scope. Platform access, responsibilities, approvals, and reporting are confirmed during scoping." }],
    relatedServiceSlugs: ["social-media-content", "social-media-creatives", "social-media-analytics", "community-building"],
  },
  {
    id: "technical-seo",
    slug: "technical-seo",
    title: "Technical SEO",
    category: "seo-aeo-geo",
    categoryName: "SEO, AEO, GEO & Organic Growth",
    shortDescription: "Technical crawlability, indexation, rendering, canonicalization, performance, sitemap, and internal architecture review for websites.",
    heroHeadline: "Diagnose and Improve Technical Search Foundations",
    heroSubheadline: "Identify crawl, rendering, index, canonical, metadata, internal-link, sitemap, and performance issues with prioritized, evidence-based recommendations.",
    clientProblem: { title: "Search Engines Cannot Interpret the Website Reliably", description: "Technical issues can prevent crawlers or users from accessing, understanding, or trusting important pages.", painPoints: ["Indexing, canonical, or redirect conflicts", "Sitemap and internal-link discovery gaps", "Rendering or resource-loading failures", "Core templates adding conflicting metadata or crawl constraints"] },
    ourSolution: { title: "Evidence-Based Technical SEO Review", description: "We inspect agreed pages and data sources, reproduce issues, prioritize fixes, validate implementations, and document limitations.", pillars: [{ title: "Discovery Evidence", detail: "Use crawl, Search Console, logs, rendering, and response evidence rather than assumptions." }, { title: "Implementation Boundaries", detail: "Separate safe recommendations from changes requiring engineering or CMS access." }, { title: "Validation", detail: "Retest statuses, canonicals, metadata, rendering, sitemap entries, and internal discovery." }] },
    deliverables: ["Technical crawl and index review", "Status code and redirect review", "Canonical and metadata analysis", "Sitemap and robots review", "Render and internal-link findings", "Prioritized implementation plan", "Post-change validation"],
    suitableFor: ["Websites with index coverage or crawling concerns", "New launches and migrations", "Large, multi-template, or JavaScript-rendered sites"],
    businessBenefits: [{ title: "Clear Priorities", detail: "Technical findings are classified by impact and implementation effort." }, { title: "Safer Changes", detail: "Recommendations include testing and rollback considerations." }, { title: "Search-Readiness", detail: "Important pages have a clearer path to discovery and interpretation." }],
    process: [{ step: 1, title: "Baseline", summary: "Collect crawl, index, Search Console, analytics, and site evidence." }, { step: 2, title: "Diagnose", summary: "Review technical findings and reproduce priority issues." }, { step: 3, title: "Prioritize", summary: "Plan fixes against risk, impact, and implementation dependencies." }, { step: 4, title: "Implement", summary: "Apply or recommend changes with stakeholder review." }, { step: 5, title: "Validate", summary: "Retest response, render, metadata, sitemap, and discovery behavior." }, { step: 6, title: "Monitor", summary: "Review agreed search and crawl evidence after implementation." }],
    faqs: [{ question: "Can technical SEO guarantee rankings?", answer: "No. Technical SEO improves discoverability and interpretation, but rankings depend on many factors outside a technical audit." }, { question: "Do you make server or CMS changes?", answer: "Implementation scope is agreed separately. Recommendations can be delivered to an internal team or implemented when access and responsibilities are confirmed." }],
    relatedServiceSlugs: ["seo-audits", "website-indexing", "schema-markup", "core-web-vitals"],
  },
  {
    id: "answer-engine-optimization",
    slug: "answer-engine-optimization",
    title: "Answer Engine Optimization",
    category: "seo-aeo-geo",
    categoryName: "SEO, AEO, GEO & Organic Growth",
    shortDescription: "AEO service scoping for clear questions, direct answers, FAQ content, entities, structured data, and evidence-based source organization.",
    heroHeadline: "Structure Accurate Answers for Search and AI Experiences",
    heroSubheadline: "Improve how a website explains questions and services through direct definitions, credible structure, organization, and visible source support.",
    clientProblem: { title: "Useful Information Is Hard to Interpret", description: "Answer engines and voice systems need clear, self-contained explanations that reflect the same facts shown on the website.", painPoints: ["Important answers are buried in broad marketing copy", "FAQs duplicate other pages or omit direct context", "Entities and service relationships are unclear", "Visible facts and structured data are inconsistent"] },
    ourSolution: { title: "Answer-Centered Content Architecture", description: "We identify priority questions, map approved sources, structure concise answers, and validate the visible page and relevant schema.", pillars: [{ title: "Question Intent", detail: "Select genuine questions and map each to a clear, purpose-specific page." }, { title: "Direct Answers", detail: "Write concise answers before adding useful supporting context." }, { title: "Entity Consistency", detail: "Align organization, service, author, and page facts across visible and structured representations." }] },
    deliverables: ["Priority question and intent map", "Direct answer content", "FAQ or service-page structure", "Entity and organization review", "Relevant structured data", "Editorial implementation plan"],
    suitableFor: ["Organizations with complex or high-intent service questions", "Brands seeking clearer informational architecture", "Websites with FAQ, voice, or knowledge-panel considerations"],
    businessBenefits: [{ title: "Interpretability", detail: "Important answers are organized for people and automated systems." }, { title: "Editorial Control", detail: "Claims and entities follow documented source facts." }, { title: "Reusable Structure", detail: "Approved questions and answers can support multiple content surfaces." }],
    process: [{ step: 1, title: "Question Discovery", summary: "Review audience questions, search evidence, and existing answer coverage." }, { step: 2, title: "Source Review", summary: "Identify approved facts and the pages that establish them." }, { step: 3, title: "Content Structure", summary: "Create direct answers and supporting context." }, { step: 4, title: "Schema Review", summary: "Implement only structured data that reflects visible eligible content." }, { step: 5, title: "Validation", summary: "Check headings, internal links, facts, and markup." }, { step: 6, title: "Monitoring", summary: "Review search and content evidence without guaranteed citation claims." }],
    faqs: [{ question: "Does AEO guarantee AI citations or featured snippets?", answer: "No. AEO improves information clarity and structure, but engines decide their own answers and sources." }, { question: "Can FAQ schema be added to every page?", answer: "No. FAQ markup should be used only for visible, eligible FAQ content and relevant page types." }],
    relatedServiceSlugs: ["faq-optimization", "semantic-content-architecture", "entity-optimization", "technical-seo"],
  },
  {
    id: "geo-generative-engine-optimization",
    slug: "geo-generative-engine-optimization",
    title: "Generative Engine Optimization",
    category: "seo-aeo-geo",
    categoryName: "SEO, AEO, GEO & Organic Growth",
    shortDescription: "GEO planning for entity consistency, topical authority, structured content, brand evidence, and AI-mediated discovery analysis.",
    heroHeadline: "Build a Clear, Evidence-Based Entity Footprint",
    heroSubheadline: "Improve the consistency and organization of brand, service, author, and topic signals across the website and approved public sources.",
    clientProblem: { title: "Generative Systems Receive Conflicting or Thin Signals", description: "Brands can struggle when their service scope, organization details, authorship, and evidence are inconsistent across pages and channels.", painPoints: ["Duplicate descriptions blur service boundaries", "Organization and service entities lack consistent names", "Topical coverage has gaps or contradictory claims", "Brand mentions cannot be traced to supported facts"] },
    ourSolution: { title: "Generative-Search Readiness Review", description: "We map entities and topics, review source consistency, improve structured content, and document brand-mention and performance observations.", pillars: [{ title: "Entity Consistency", detail: "Align names, relationships, authorship, and organization facts." }, { title: "Topical Structure", detail: "Build clear category and service coverage around genuine subject needs." }, { title: "Evidence Traceability", detail: "Use cited or first-party sources and avoid unsupported placement claims." }] },
    deliverables: ["Entity and topic inventory", "Source and consistency review", "Content architecture recommendations", "Structured-data recommendations", "Brand mention monitoring plan", "AI-search observation report"],
    suitableFor: ["Established brands with multiple service areas", "Organizations publishing expertise-led content", "Teams seeking stronger traditional and AI-mediated discovery evidence"],
    businessBenefits: [{ title: "Information Consistency", detail: "Search systems and users encounter aligned organization and service facts." }, { title: "Topical Clarity", detail: "Important themes are organized without duplicated page intent." }, { title: "Measured Observation", detail: "Visibility work is reported with its limitations and evidence." }],
    process: [{ step: 1, title: "Entity Review", summary: "Map organization, people, services, locations, and relationships." }, { step: 2, title: "Source Audit", summary: "Compare approved first-party and public source consistency." }, { step: 3, title: "Content Plan", summary: "Prioritize genuine entity and topical gaps." }, { step: 4, title: "Implement", summary: "Improve content, internal links, structure, and markup." }, { step: 5, title: "Observe", summary: "Review search and brand-mention signals where feasible." }, { step: 6, title: "Refine", summary: "Update content based on verified evidence and changes." }],
    faqs: [{ question: "Can GEO guarantee AI search placement?", answer: "No. Generative systems control retrieval and answer selection. GEO work improves organization and evidence but cannot guarantee visibility." }, { question: "Does GEO replace traditional SEO?", answer: "No. GEO is complementary to crawlability, page quality, technical SEO, and useful content." }],
    relatedServiceSlugs: ["ai-search-visibility-strategy", "entity-optimization", "semantic-content-architecture", "technical-seo"],
  },
  {
    id: "website-content-writing",
    slug: "website-content-writing",
    title: "Website Content Writing",
    category: "content-writing-publishing",
    categoryName: "Content Writing, Blogging & Publishing",
    shortDescription: "Research-led website copy for homepage, service, solution, industry, and conversion sections using approved facts and clear business language.",
    heroHeadline: "Clear Website Copy Built Around Real Customer Needs",
    heroSubheadline: "Define audience intent, organize information, write accurate service copy, and establish calls to action without unsupported claims.",
    clientProblem: { title: "Websites Describe the Company Instead of the Customer Need", description: "Visitors need clear explanations of who a service helps, what it includes, and why it matters in practical terms.", painPoints: ["Generic value statements replace specific explanations", "Page sections duplicate the same claims", "Technical terms are unexplained", "Calls to action lack a clear next step"] },
    ourSolution: { title: "Audience-First Website Copywriting", description: "We interview stakeholders, review approved evidence, map user questions, and write a clear information hierarchy.", pillars: [{ title: "Information Architecture", detail: "Map audience, need, proof, service scope, and next action." }, { title: "Evidence-Led Copy", detail: "Use approved facts and distinguish capabilities from delivered outcomes." }, { title: "Consistent Voice", detail: "Apply a professional tone and terminology across related pages." }] },
    deliverables: ["Content discovery and page brief", "Page outline", "Audience-specific copy", "Service and CTA language", "Editorial review and revisions", "Publishing-ready text"],
    suitableFor: ["New and redesigned websites", "Service and solution pages", "Organizations standardizing technical or commercial language"],
    businessBenefits: [{ title: "Better Understanding", detail: "Visitors can identify relevant services and next steps quickly." }, { title: "Editorial Control", detail: "Claims, terminology, and page roles are consistent." }, { title: "Reusable Messaging", detail: "Approved phrases and explanations support campaigns and sales material." }],
    process: [{ step: 1, title: "Discovery", summary: "Review audience, offer, sources, competitors, and required claims." }, { step: 2, title: "Structure", summary: "Map page hierarchy and priority visitor questions." }, { step: 3, title: "Draft", summary: "Write clear, evidence-led copy for agreed sections." }, { step: 4, title: "Review", summary: "Resolve stakeholder, technical, brand, and factual feedback." }, { step: 5, title: "Finalize", summary: "Prepare publication-ready copy and metadata fields." }, { step: 6, title: "Support Publishing", summary: "Assist formatting or hand over approved copy." }],
    faqs: [{ question: "Can you guarantee that website copy improves sales?", answer: "No. Copy should improve clarity and relevance, but sales outcomes also depend on offer, traffic, product, and operational factors." }, { question: "Do you create unsupported performance claims?", answer: "No. Claims should be approved, evidenced, and qualified. The scope excludes fabricated metrics or guarantees." }],
    relatedServiceSlugs: ["service-page-copywriting", "landing-page-copywriting", "brand-storytelling", "seo-content-writing"],
  },
  {
    id: "blog-writing",
    slug: "blog-writing",
    title: "Blog Writing",
    category: "content-writing-publishing",
    categoryName: "Content Writing, Blogging & Publishing",
    shortDescription: "Researched, original blog articles with defined audiences, source review, clear structure, useful internal links, and editorial approval.",
    heroHeadline: "Useful Blog Articles with a Defined Purpose",
    heroSubheadline: "Create and review original articles around real audience questions, verified sources, a clear editorial brief, and practical publication requirements.",
    clientProblem: { title: "Blogging Without an Editorial Purpose", description: "Articles often underperform or create inconsistency when topics, sources, ownership, and update plans are unclear.", painPoints: ["Posts repeat broad definitions instead of answering questions", "Claims have no source or owner", "Internal links are added without a content strategy", "The editorial team lacks a repeatable quality process"] },
    ourSolution: { title: "Briefed, Reviewed Editorial Production", description: "We define topic intent and sources, draft the article, route relevant reviews, and prepare it for publication.", pillars: [{ title: "Topic Intent", detail: "Match each article to a real audience question and content role." }, { title: "Source Discipline", detail: "Document sources and avoid unsupported numerical or commercial claims." }, { title: "Publication Readiness", detail: "Prepare headings, internal links, metadata fields, and update ownership." }] },
    deliverables: ["Editorial brief", "Article outline", "Researched draft", "Source notes", "Internal-link recommendations", "Metadata and publication fields", "Final reviewed copy"],
    suitableFor: ["Brands with an existing editorial plan", "Technical or professional service organizations", "Teams needing external research and writing capacity"],
    businessBenefits: [{ title: "Relevant Content", detail: "Articles answer explicit audience questions with an appropriate depth." }, { title: "Editorial Consistency", detail: "Drafts follow a repeatable review and source process." }, { title: "Maintainability", detail: "Topics and update needs are documented." }],
    process: [{ step: 1, title: "Topic & Sources", summary: "Define intent, audience, sources, claims, and target length." }, { step: 2, title: "Outline", summary: "Create a useful structure and identify internal content relationships." }, { step: 3, title: "Draft", summary: "Write the article in an approved voice and terminology." }, { step: 4, title: "Review", summary: "Resolve facts, brand, technical, and editorial comments." }, { step: 5, title: "Publish Prep", summary: "Prepare headings, links, metadata, and formatting." }, { step: 6, title: "Update Plan", summary: "Document refresh or ownership needs where relevant." }],
    faqs: [{ question: "Do you publish automatically?", answer: "Only within the agreed CMS access and approval workflow. Publishing credentials and ownership remain controlled." }, { question: "Can you guarantee search rankings?", answer: "No. Article quality is not a guarantee of rankings or traffic." }],
    relatedServiceSlugs: ["article-writing", "blog-post-writing", "editorial-calendar-development", "seo-content-writing"],
  },
  {
    id: "professional-logo-design",
    slug: "professional-logo-design",
    title: "Professional Logo Design",
    category: "graphic-video-branding",
    categoryName: "Graphic Design, Video & Brand Creative",
    shortDescription: "Logo concept development, refinement, export, and usage guidance based on an approved brand brief and realistic format requirements.",
    heroHeadline: "Professional Logo Design with a Clear Brand Brief",
    heroSubheadline: "Explore distinct concepts, test practical applications, refine an approved direction, and deliver organized logo formats and usage guidance.",
    clientProblem: { title: "Logo Decisions Lack Context", description: "Logo work becomes subjective when audience, usage, brand meaning, and production formats are not agreed first.", painPoints: ["Too many directions without selection criteria", "Logos fail in small, monochrome, or reverse applications", "Source files and export formats are unclear", "Usage guidance is not documented"] },
    ourSolution: { title: "Brief-Led Logo Production", description: "We develop a short list of concept directions, apply clear review criteria, refine an approved direction, and prepare practical exports.", pillars: [{ title: "Brand Brief", detail: "Define audience, positioning, personality, usage, and exclusions." }, { title: "Practical Testing", detail: "Review readability and reproduction across realistic sizes and backgrounds." }, { title: "Organized Handover", detail: "Provide agreed formats and a basic usage guide with ownership terms." }] },
    deliverables: ["Brand and logo brief", "Concept directions", "Stakeholder review", "Refined final direction", "Agreed logo formats", "Basic usage guidance"],
    suitableFor: ["Startups and established businesses with an approved brand direction", "Rebrands needing a controlled visual refresh", "Organizations requiring consistent logo exports"],
    businessBenefits: [{ title: "Clear Decision Criteria", detail: "Concept selection follows the approved brief." }, { title: "Practical Reuse", detail: "The final mark is tested for realistic applications." }, { title: "Organized Assets", detail: "Final exports and usage guidance are easy to locate." }],
    process: [{ step: 1, title: "Brief", summary: "Review audience, positioning, exclusions, and real usage." }, { step: 2, title: "Concept", summary: "Develop a limited set of meaningful directions." }, { step: 3, title: "Select", summary: "Choose a direction using agreed criteria." }, { step: 4, title: "Refine", summary: "Improve spacing, scale, legibility, and applications." }, { step: 5, title: "Export", summary: "Prepare approved formats and variants." }, { step: 6, title: "Handover", summary: "Transfer assets and usage guidance." }],
    faqs: [{ question: "Are trademark or uniqueness checks included?", answer: "Trademark or exclusivity checks are not implied unless separately agreed with an appropriate professional review." }, { question: "How are revisions scoped?", answer: "Review and revision stages are defined in the written project scope." }],
    relatedServiceSlugs: ["brand-identity-design", "complete-brand-guidelines", "logo-animation", "brand-refresh"],
  },
  {
    id: "video-editing",
    slug: "video-editing",
    title: "Professional Video Editing",
    category: "graphic-video-branding",
    categoryName: "Graphic Design, Video & Brand Creative",
    shortDescription: "Professional footage editing, sequencing, audio cleanup, subtitles, color review, exports, and revisions for agreed channel requirements.",
    heroHeadline: "Professional Video Editing for a Clear Story",
    heroSubheadline: "Turn approved footage and a defined brief into a coherent video with appropriate pacing, sound, captions, corrections, and exports.",
    clientProblem: { title: "Raw Footage Does Not Yet Communicate the Story", description: "Editors need an approved objective, usable source material, messaging, and final formats to avoid repeated rework.", painPoints: ["Footage and source assets are unorganized", "The story and call to action are unclear", "Audio, subtitles, branding, or aspect ratios are inconsistent", "Revision scope and approval ownership are unclear"] },
    ourSolution: { title: "Brief-Led Post-Production", description: "We organize source material, agree the story and edit stages, apply feedback, and export for approved channels.", pillars: [{ title: "Story & Brief", detail: "Define audience, objective, runtime, music, captions, and brand requirements." }, { title: "Editing & Quality", detail: "Sequence footage, correct obvious issues, and clean sound within the agreed scope." }, { title: "Export & Handover", detail: "Deliver approved formats, captions, and source organization." }] },
    deliverables: ["Edit brief and storyboard or outline", "Initial edit", "Agreed feedback and revisions", "Audio and subtitle cleanup", "Approved color and caption treatment", "Channel-ready exports"],
    suitableFor: ["Corporate and promotional videos", "Podcast, interview, event, training, or educational footage", "Social and short-form repurposing"],
    businessBenefits: [{ title: "Clear Story", detail: "The edit follows an explicit audience and call-to-action purpose." }, { title: "Consistent Presentation", detail: "Brand, audio, captions, and pacing follow agreed standards." }, { title: "Reusable Output", detail: "Final formats can support a channel-specific distribution plan." }],
    process: [{ step: 1, title: "Brief", summary: "Review source files, objective, runtime, music, brand, and export formats." }, { step: 2, title: "Organize", summary: "Label and review footage, audio, graphics, and required copy." }, { step: 3, title: "Edit", summary: "Build the initial approved story and pacing." }, { step: 4, title: "Review", summary: "Apply feedback within the agreed review scope." }, { step: 5, title: "Finalize", summary: "Complete audio, captions, corrections, and exports." }, { step: 6, title: "Handover", summary: "Transfer final assets and source organization." }],
    faqs: [{ question: "Can you guarantee a particular social performance?", answer: "No. Editing can improve clarity and presentation, but reach and response depend on distribution and audience." }, { question: "Which source materials are required?", answer: "The project brief defines footage, logos, audio, subtitles, music rights, scripts, and export requirements." }],
    relatedServiceSlugs: ["reels-editing", "youtube-video-editing", "subtitle-caption-integration", "video-repurposing"],
  },
  {
    id: "ecommerce-store-development",
    slug: "e-commerce-store-development",
    title: "E-Commerce Store Development",
    category: "ecommerce-marketplaces",
    categoryName: "E-Commerce, Marketplaces & Online Business",
    shortDescription: "E-commerce store planning and implementation covering catalog structure, checkout, payments, integrations, responsive UX, testing, and operations handover.",
    heroHeadline: "Build an E-Commerce Store Around the Customer Journey",
    heroSubheadline: "Implement the catalog, product, checkout, payment, fulfillment, and measurement requirements approved for the platform and market.",
    clientProblem: { title: "Commerce Decisions Create Operational Friction", description: "A store can fail operationally when catalog, inventory, checkout, payment, shipping, and support workflows are designed separately.", painPoints: ["Product variants or catalog data are poorly structured", "Checkout and payment scope is unclear", "Inventory or order integrations are unreliable", "Operational ownership and test requirements are undocumented"] },
    ourSolution: { title: "Platform-Specific Commerce Implementation", description: "We map catalog and order workflows, configure agreed platform features, integrate selected systems, and test the release scope.", pillars: [{ title: "Catalog & UX", detail: "Structure products, variants, navigation, filters, and purchase journeys." }, { title: "Commerce Integrations", detail: "Review payment, shipping, inventory, tax, and notification requirements." }, { title: "Testing & Operations", detail: "Test approved transactions and document administration and handover." }] },
    deliverables: ["Commerce requirements review", "Catalog and checkout plan", "Store implementation", "Payment and shipping configuration", "Integration testing", "Launch checklist", "Operations handover"],
    suitableFor: ["Businesses launching or rebuilding an online store", "Teams migrating catalog or fulfillment workflows", "Multi-market or multi-channel operators"],
    businessBenefits: [{ title: "Clear Catalog", detail: "Products, variants, and purchase journeys have a documented structure." }, { title: "Controlled Checkout", detail: "Payment, shipping, and order behavior are tested against agreed cases." }, { title: "Operational Readiness", detail: "Administration and exceptions have documented owners." }],
    process: [{ step: 1, title: "Discovery", summary: "Review products, markets, platform, payments, inventory, shipping, and constraints." }, { step: 2, title: "Plan", summary: "Define catalog, UX, integrations, test cases, and launch scope." }, { step: 3, title: "Build", summary: "Configure platform and implement approved custom work." }, { step: 4, title: "Integrate", summary: "Test payment, inventory, shipping, and notification dependencies." }, { step: 5, title: "Validate", summary: "Run approved transaction and responsive acceptance tests." }, { step: 6, title: "Launch & Handover", summary: "Complete release steps and transfer operating documentation." }],
    faqs: [{ question: "Can you guarantee conversion growth?", answer: "No. Store outcomes depend on offer, traffic, product experience, fulfillment, and market factors." }, { question: "Which platforms are supported?", answer: "Platform support is confirmed from the agreed requirements and the availability of compatible integrations." }],
    relatedServiceSlugs: ["shopify-store-development", "woocommerce-store-development", "payment-integration", "e-commerce-analytics"],
  },
  {
    id: "ai-chatbot-development",
    slug: "ai-chatbot-development",
    title: "AI Chatbot Development",
    category: "ai-automation",
    categoryName: "AI & Business Automation",
    shortDescription: "AI-assisted chatbot implementation for approved knowledge, lead, support, or internal workflows with human escalation and measurable validation.",
    heroHeadline: "AI Chatbots with Scoped Knowledge and Human Control",
    heroSubheadline: "Design conversational flows around approved sources, system integrations, confidence limits, escalation, privacy, and test criteria.",
    clientProblem: { title: "A Chatbot Cannot Reliably Use Uncontrolled Knowledge", description: "Open-ended conversations can produce inconsistent answers when source access, user intent, fallback behavior, and human escalation are undefined.", painPoints: ["Answers are not tied to approved information", "Sensitive systems are exposed without clear authorization", "Fallback or escalation behavior is missing", "The team cannot measure incorrect or unsupported replies"] },
    ourSolution: { title: "Scoped and Human-Reviewed Chatbot Delivery", description: "We define use cases and source boundaries, implement approved retrieval or workflow logic, validate representative queries, and document fallback behavior.", pillars: [{ title: "Source Control", detail: "Restrict answers to approved knowledge and clearly identify unknowns." }, { title: "Workflow Boundaries", detail: "Limit actions and require review for consequential operations." }, { title: "Measurement", detail: "Test representative queries, failures, latency, and escalation performance." }] },
    deliverables: ["Use-case and risk review", "Approved knowledge scope", "Conversation and escalation design", "Chatbot implementation", "Integration and test evidence", "Monitoring and handover guidance"],
    suitableFor: ["Businesses with a stable knowledge base", "Support and lead qualification workflows", "Internal teams needing controlled assistants"],
    businessBenefits: [{ title: "Clear Information Scope", detail: "Answers are based on documented and approved sources." }, { title: "Human Escalation", detail: "Unknown or sensitive requests can be routed appropriately." }, { title: "Operational Evidence", detail: "Responses and failures can be reviewed against test cases." }],
    process: [{ step: 1, title: "Use Case", summary: "Define audiences, intents, sources, permissions, and prohibited topics." }, { step: 2, title: "Knowledge Design", summary: "Prepare approved content and retrieval or workflow boundaries." }, { step: 3, title: "Prototype", summary: "Test representative conversations and failure behavior." }, { step: 4, title: "Build", summary: "Implement the approved interface and integrations." }, { step: 5, title: "Validate", summary: "Measure response quality, privacy, escalation, and reliability." }, { step: 6, title: "Handover", summary: "Document operating ownership and knowledge updates." }],
    faqs: [{ question: "Can the chatbot guarantee accurate answers?", answer: "No. Accuracy depends on source quality and test coverage. Human review and fallbacks should be part of the design." }, { question: "Can it take actions in other systems?", answer: "Only approved integrations and authorization can be added. Consequential actions should include validation and human review." }],
    relatedServiceSlugs: ["ai-knowledge-bases", "retrieval-augmented-generation-rag", "customer-support-automation", "ai-lead-qualification"],
  },
  {
    id: "business-process-automation",
    slug: "business-process-automation",
    title: "Business Process Automation",
    category: "ai-automation",
    categoryName: "AI & Business Automation",
    shortDescription: "Structured process automation for repeated approvals, notifications, data movement, document handling, and operations with controlled exceptions.",
    heroHeadline: "Automate Repeatable Workflows with Clear Exceptions",
    heroSubheadline: "Map approved processes, system boundaries, validation rules, human approvals, monitoring, and failure handling before automating them.",
    clientProblem: { title: "Manual Workflows Cause Delays and Errors", description: "Process automation is ineffective when responsibilities, source data, approval paths, and failure behavior are not documented.", painPoints: ["Repeated copying or re-entry across systems", "Unclear approval and exception ownership", "Unvalidated data affecting downstream work", "Automation failures with no retry or audit trail"] },
    ourSolution: { title: "Controlled Workflow Automation", description: "We define the process, deterministic rules, integrations, approvals, audit evidence, and fallback behavior before implementation.", pillars: [{ title: "Process Mapping", detail: "Define inputs, decisions, actions, exceptions, and owners." }, { title: "System Integration", detail: "Connect supported APIs, files, databases, or SaaS products with explicit permissions." }, { title: "Validation & Monitoring", detail: "Test representative cases and record failures or exceptions." }] },
    deliverables: ["Process and exception map", "Automation scope", "Integrated workflow implementation", "Validation and test evidence", "Monitoring or audit plan", "Operational documentation"],
    suitableFor: ["Operations teams with repeatable workflows", "Organizations coordinating multiple systems", "Processes needing approvals and documented exceptions"],
    businessBenefits: [{ title: "Process Consistency", detail: "Agreed rules and approvals follow the same sequence." }, { title: "Visible Exceptions", detail: "Failures and manual review items have explicit owners." }, { title: "Auditability", detail: "Actions and source changes can be traced." }],
    process: [{ step: 1, title: "Map", summary: "Document inputs, decisions, approvals, systems, and exceptions." }, { step: 2, title: "Prioritize", summary: "Assess feasibility, risk, value, and implementation dependencies." }, { step: 3, title: "Prototype", summary: "Validate a controlled workflow and representative inputs." }, { step: 4, title: "Build", summary: "Implement integrations and exception handling." }, { step: 5, title: "Validate", summary: "Test outcomes, permissions, failures, and audit evidence." }, { step: 6, title: "Handover", summary: "Document ownership, monitoring, and maintenance." }],
    faqs: [{ question: "Can every process be automated?", answer: "No. Some decisions need human judgment or lack reliable data or system access. Feasibility is evaluated before implementation." }, { question: "How are failures handled?", answer: "Retry, escalation, audit, and manual review behavior is defined in the agreed workflow." }],
    relatedServiceSlugs: ["document-processing-automation", "crm-automation", "n8n-automation", "zapier-automation"],
  },
];

interface ExpandedServiceProfile {
  audience: string[];
  pains: string[];
  approach: string;
  pillars: { title: string; detail: string }[];
  deliverables: string[];
  benefits: { title: string; detail: string }[];
  process: { step: number; title: string; summary: string }[];
  faqs: { question: string; answer: string }[];
}

function getExpandedServiceProfile(
  cat: ServiceCategory,
  sub: { title: string; slug: string; description: string },
): ExpandedServiceProfile {
  const commonAudience = [
    "Small and mid-sized organizations planning a new service scope",
    "Internal teams needing reliable specialist implementation support",
    "Organizations with existing systems that require controlled integration",
  ];

  const profiles: Partial<Record<ServiceCategoryKey, ExpandedServiceProfile>> = {
    "digital-marketing": {
      audience: [...commonAudience, "Organizations planning measurable growth through search, social, content, or paid channels"],
      pains: ["Unclear channel roles and customer journeys", "Campaign reporting without consistent attribution", "Creative, audience, and offer decisions made without a test plan", "Lead quality or conversion targets that are not agreed"],
      approach: `${sub.title} is planned from audience, offer, channel, funnel, tracking, and reporting requirements. The scope distinguishes activity deliverables from any unverified outcome.`,
      pillars: [
        { title: "Audience & Offer", detail: "Clarify target segments, buying context, offer, creative message, and funnel stage." },
        { title: "Channel Plan", detail: "Select channels and campaign structures based on audience behavior, budget, and intended customer action." },
        { title: "Measurement", detail: "Define goals, source tracking, attribution limits, dashboard requirements, and reporting cadence." },
        { title: "Optimization", detail: "Review data and test creative, audiences, landing pages, or bidding within the agreed campaign scope." },
      ],
      deliverables: ["Discovery and campaign requirements", "Channel and audience plan", "Campaign or content implementation where included", "Conversion tracking specification", "Review and reporting dashboard", "Documented optimization actions"],
      benefits: [
        { title: "Clear Priorities", detail: "Channel work is tied to an approved objective and customer journey." },
        { title: "Transparent Measurement", detail: "Reporting and attribution boundaries are defined before campaign decisions." },
        { title: "Controlled Testing", detail: "Changes can be evaluated through agreed hypotheses and evidence." },
        { title: "Reusable Learning", detail: "Results and decisions are documented for future planning." },
      ],
      process: [
        { step: 1, title: "Discovery", summary: "Review audience, offer, channels, goals, existing accounts, and constraints." },
        { step: 2, title: "Strategy", summary: "Define funnel stages, channel roles, budget boundaries, and measurement." },
        { step: 3, title: "Campaign Setup", summary: "Prepare audiences, assets, tracking, copy, and approval workflows." },
        { step: 4, title: "Launch", summary: "Publish approved work and monitor technical readiness and early quality checks." },
        { step: 5, title: "Review", summary: "Compare agreed metrics and diagnose anomalies or tracking gaps." },
        { step: 6, title: "Optimization", summary: "Document and implement approved tests or campaign changes." },
      ],
      faqs: [],
    },
    "social-media": {
      audience: [...commonAudience, "Brands and teams requiring structured social publishing and community operations"],
      pains: ["Inconsistent posting and brand voice", "Disconnected content approval and scheduling", "Weak community response procedures", "Analytics that do not explain business actions"],
      approach: `${sub.title} combines platform-specific planning, approved brand guidance, a publishing workflow, community procedures, and reviewable performance reporting.`,
      pillars: [
        { title: "Channel & Audience", detail: "Map priority platforms, audience needs, content formats, and community expectations." },
        { title: "Editorial Planning", detail: "Maintain a reviewable calendar covering themes, formats, captions, owners, and publishing dates." },
        { title: "Publishing & Community", detail: "Follow approved scheduling, response, escalation, and moderation procedures." },
        { title: "Measurement", detail: "Track relevant reach, engagement, lead, or traffic actions and explain platform attribution limits." },
      ],
      deliverables: ["Social channel or account review", "Content and engagement plan", "Approved editorial calendar", "Configured publishing or approval workflow", "Community response guidelines", "Performance report"],
      benefits: [
        { title: "Consistency", detail: "Publishing and response activity follow a documented cadence and brand voice." },
        { title: "Clear Ownership", detail: "Drafting, approvals, scheduling, and escalation responsibilities are assigned." },
        { title: "Platform Fit", detail: "Content formats and calls to action are adapted to selected channels." },
        { title: "Learning", detail: "Campaign and content decisions can be informed by repeatable reporting." },
      ],
      process: [
        { step: 1, title: "Channel Review", summary: "Assess accounts, audience, brand guidance, resources, and platform requirements." },
        { step: 2, title: "Strategy", summary: "Define objectives, content pillars, voice, cadence, and approval responsibilities." },
        { step: 3, title: "Content Planning", summary: "Prepare the calendar, source needs, captions, creatives, and schedule." },
        { step: 4, title: "Review & Publishing", summary: "Complete approvals and publish through agreed channels." },
        { step: 5, title: "Community Operations", summary: "Apply response, moderation, escalation, and direct-message procedures." },
        { step: 6, title: "Reporting", summary: "Review agreed metrics and document practical improvements." },
      ],
      faqs: [],
    },
    "paid-advertising": {
      audience: [...commonAudience, "Organizations running or planning paid search, social, display, or video campaigns"],
      pains: ["Tracking gaps and inconsistent conversion signals", "Poor account structure or broad targeting", "Creative fatigue and untested ad variations", "Budget decisions without clear platform data"],
      approach: `${sub.title} begins with account access review, approved objectives, conversion definitions, audience or keyword requirements, creative specifications, and budget boundaries.`,
      pillars: [
        { title: "Account & Goal Structure", detail: "Organize campaigns around explicit objectives and a documented measurement model." },
        { title: "Audience & Intent", detail: "Define keywords, audiences, exclusions, placements, and platform constraints." },
        { title: "Creative & Tracking", detail: "Prepare approved ads and validate conversion events before scaling activity." },
        { title: "Budget Review", detail: "Monitor spend, quality signals, and agreed metrics without guaranteeing outcomes." },
      ],
      deliverables: ["Account and tracking audit", "Campaign structure", "Keyword or audience plan", "Ad copy and creative specifications", "Budget and bid recommendations", "Campaign reporting"],
      benefits: [
        { title: "Decision Traceability", detail: "Changes, spend, and performance observations are documented." },
        { title: "Cleaner Measurement", detail: "Conversion events and attribution are checked before relying on reported results." },
        { title: "Controlled Testing", detail: "Creative, audience, or keyword tests follow an agreed scope." },
        { title: "Spend Visibility", detail: "Budget and platform activity are reported against explicit goals." },
      ],
      process: [
        { step: 1, title: "Account Audit", summary: "Review access, structure, spend, tracking, policy issues, and historical evidence." },
        { step: 2, title: "Campaign Plan", summary: "Define goals, audiences or intent, budget boundaries, and conversion events." },
        { step: 3, title: "Build", summary: "Create campaigns, ads, assets, and tracking with approval checkpoints." },
        { step: 4, title: "Quality Review", summary: "Validate delivery, policies, search terms, placements, and conversion signals." },
        { step: 5, title: "Monitor", summary: "Review spend and performance against agreed measurement definitions." },
        { step: 6, title: "Optimize", summary: "Recommend or implement approved changes and document test results." },
      ],
      faqs: [],
    },
    "seo-aeo-geo": {
      audience: [...commonAudience, "Businesses seeking stronger organic information architecture and discoverability"],
      pains: ["Pages are poorly indexed or cannibalize each other", "Search intent does not match content structure", "Technical, content, and local signals are inconsistent", "Organic progress cannot be separated from other changes"],
      approach: `${sub.title} uses evidence from crawlability, content, search demand, entities, and existing analytics. It does not promise rankings, snippets, or AI citations.`,
      pillars: [
        { title: "Discovery & Baseline", detail: "Audit search, technical, content, local, or AI-search conditions relevant to the scope." },
        { title: "Intent & Architecture", detail: "Map queries and audiences to clear pages, headings, internal links, and supporting entities." },
        { title: "Implementation", detail: "Address agreed technical, content, structured data, or distribution requirements." },
        { title: "Measurement", detail: "Track crawl, index, search, engagement, lead, or brand signals using valid attribution boundaries." },
      ],
      deliverables: ["Discovery and baseline evidence", "Prioritized implementation plan", "Technical or content fixes where included", "Internal-link and structured-data recommendations", "Search-console or analytics setup", "Progress reporting"],
      benefits: [
        { title: "Clarity", detail: "Pages have clearer purpose, hierarchy, and relationships." },
        { title: "Technical Visibility", detail: "Crawl, index, and rendering issues can be diagnosed systematically." },
        { title: "Content Relevance", detail: "Content is structured around verified intent and useful questions." },
        { title: "Honest Reporting", detail: "Results and limitations are measured rather than guaranteed." },
      ],
      process: [
        { step: 1, title: "Baseline", summary: "Review the website, Search Console, analytics, and relevant search surfaces." },
        { step: 2, title: "Prioritize", summary: "Map findings to effort, risk, intent, and agreed business priorities." },
        { step: 3, title: "Implement", summary: "Address agreed technical, content, local, or entity requirements." },
        { step: 4, title: "Validate", summary: "Test rendering, metadata, structured data, indexing, and internal links." },
        { step: 5, title: "Monitor", summary: "Review search and engagement signals over an agreed period." },
        { step: 6, title: "Refine", summary: "Update priorities from evidence and remaining constraints." },
      ],
      faqs: [],
    },
    "content-writing-publishing": {
      audience: [...commonAudience, "Teams needing accurate, on-brand website, editorial, technical, or campaign content"],
      pains: ["Outdated or inconsistent copy", "Briefs and sources are not clearly governed", "Content is not structured for readers or search intent", "Publishing, metadata, and internal links are handled inconsistently"],
      approach: `${sub.title} begins with audience, purpose, sources, brand voice, review responsibility, content format, metadata, and publication requirements.`,
      pillars: [
        { title: "Brief & Sources", detail: "Define audience, intent, approved facts, citations, terminology, and prohibited claims." },
        { title: "Structure & Voice", detail: "Create a readable hierarchy and apply the approved tone without unsupported guarantees." },
        { title: "Review & Accuracy", detail: "Route stakeholder and technical review before publication." },
        { title: "Publishing & Distribution", detail: "Prepare formatting, metadata, links, images, and agreed channel delivery." },
      ],
      deliverables: ["Content brief", "Researched draft", "Editorial and stakeholder review", "Approved final copy", "Metadata or publishing fields", "Source and handover notes"],
      benefits: [
        { title: "Clarity", detail: "Readers receive direct explanations without avoidable jargon." },
        { title: "Consistency", detail: "Terminology and voice are reusable across channel assets." },
        { title: "Traceability", detail: "Claims and sources can be reviewed before publication." },
        { title: "Publication Readiness", detail: "Formatting, links, metadata, and ownership are agreed." },
      ],
      process: [
        { step: 1, title: "Brief", summary: "Confirm audience, topic, objective, sources, format, voice, and claims." },
        { step: 2, title: "Research", summary: "Gather relevant evidence and identify terminology or content gaps." },
        { step: 3, title: "Draft", summary: "Create and structure the content for the agreed channel." },
        { step: 4, title: "Review", summary: "Resolve technical, brand, legal, or stakeholder comments." },
        { step: 5, title: "Prepare", summary: "Format the final asset, metadata, links, images, and publication fields." },
        { step: 6, title: "Publish or Handover", summary: "Complete the agreed publication or transfer steps." },
      ],
      faqs: [],
    },
    "content-creative": {
      audience: [...commonAudience, "Brands and teams producing written, visual, or multimedia communication"],
      pains: ["Brand and channel assets are inconsistent", "Project briefs lack final formats or approval criteria", "Source media and ownership are unclear", "Production rework occurs late in delivery"],
      approach: `${sub.title} uses an agreed creative brief, brand references, audience, format, channel specifications, review stages, source handling, and final asset requirements.`,
      pillars: [
        { title: "Creative Brief", detail: "Confirm objective, audience, message, brand constraints, deliverable count, and formats." },
        { title: "Concept & Structure", detail: "Develop direction, copy, storyboard, wireframe, or visual hierarchy where relevant." },
        { title: "Production", detail: "Create assets using agreed tools and source material with controlled review stages." },
        { title: "Export & Handover", detail: "Deliver the approved formats, naming, source ownership, and usage guidance." },
      ],
      deliverables: ["Creative brief", "Concept or draft", "Stakeholder review", "Final approved assets", "Channel-ready exports", "Source and handover details"],
      benefits: [
        { title: "Brand Consistency", detail: "Assets follow documented visual or editorial standards." },
        { title: "Controlled Revisions", detail: "Review stages and approval scope are agreed before production." },
        { title: "Channel Readiness", detail: "Exports match relevant dimensions and format requirements." },
        { title: "Organized Handover", detail: "Names, sources, ownership, and final files are documented." },
      ],
      process: [
        { step: 1, title: "Brief", summary: "Review objective, brand, audience, formats, sources, and constraints." },
        { step: 2, title: "Concept", summary: "Prepare direction, draft structure, or storyboard for approval." },
        { step: 3, title: "Production", summary: "Create the approved assets in agreed stages." },
        { step: 4, title: "Review", summary: "Collect and resolve comments within the agreed review scope." },
        { step: 5, title: "Finalize", summary: "Correct details and prepare final exports." },
        { step: 6, title: "Handover", summary: "Transfer approved assets and source or licensing notes." },
      ],
      faqs: [],
    },
    "creative-branding": {
      audience: [...commonAudience, "Organizations establishing or refreshing brand identity across digital and print channels"],
      pains: ["Visual identity varies by team or channel", "Logo and asset usage is undocumented", "Creative production lacks a shared system", "Brand changes are made without stakeholder alignment"],
      approach: `${sub.title} is based on approved brand discovery, audience, positioning, visual or verbal requirements, review checkpoints, and final usage guidance.`,
      pillars: [
        { title: "Brand Foundation", detail: "Clarify positioning, audience, tone, and existing brand assets." },
        { title: "Creative Direction", detail: "Establish visual or messaging directions and selection criteria." },
        { title: "System Development", detail: "Create scalable components, templates, rules, or deliverable formats." },
        { title: "Governance", detail: "Document ownership, exports, accessibility, and usage guidance." },
      ],
      deliverables: ["Brand discovery summary", "Creative directions or concepts", "Approved identity assets", "Usage guidance", "Templates or design components", "Final organized package"],
      benefits: [
        { title: "Recognition", detail: "Related assets use a coherent visual or verbal system." },
        { title: "Efficiency", detail: "Teams reuse approved components instead of recreating assets." },
        { title: "Consistency", detail: "Stakeholders have clear standards and review criteria." },
        { title: "Adaptability", detail: "The system can be applied to future channels and formats." },
      ],
      process: [
        { step: 1, title: "Discovery", summary: "Review brand, audience, category, existing assets, and requirements." },
        { step: 2, title: "Direction", summary: "Present directions and agree the creative path." },
        { step: 3, title: "Development", summary: "Build identity components and supporting assets." },
        { step: 4, title: "Review", summary: "Resolve stakeholder feedback against agreed criteria." },
        { step: 5, title: "Finalize", summary: "Prepare approved exports and usage guidance." },
        { step: 6, title: "Handover", summary: "Provide organized source assets and applicable ownership terms." },
      ],
      faqs: [],
    },
    "graphic-video-branding": {
      audience: [...commonAudience, "Marketing, product, and corporate teams producing graphic design or video assets"],
      pains: ["Channel formats and brand systems are inconsistent", "Raw video or source assets are poorly organized", "Revision scope and approvals are unclear", "Final exports do not match publishing requirements"],
      approach: `${sub.title} follows an agreed brief covering message, audience, source material, brand standards, edit or design stages, output formats, and handover ownership.`,
      pillars: [
        { title: "Brief & Assets", detail: "Inventory message, footage, brand files, rights, formats, and approval owners." },
        { title: "Concept & Story", detail: "Agree storyboard, pacing, design hierarchy, and channel treatment." },
        { title: "Production & Review", detail: "Create work in reviewable stages with explicit revision boundaries." },
        { title: "Delivery", detail: "Export and document final formats, captions, audio, sources, and usage terms." },
      ],
      deliverables: ["Creative or production brief", "Concept or storyboard", "Reviewed production draft", "Final approved assets", "Channel-ready exports", "Source and handover notes"],
      benefits: [
        { title: "Consistent Communication", detail: "Visuals follow approved messaging and brand standards." },
        { title: "Efficient Revision", detail: "Review stages keep feedback organized and actionable." },
        { title: "Platform Fit", detail: "Final output matches relevant social, web, presentation, or broadcast requirements." },
        { title: "Reusable Assets", detail: "Organized exports and source details support future updates." },
      ],
      process: [
        { step: 1, title: "Brief", summary: "Confirm objective, source material, usage, formats, and review owners." },
        { step: 2, title: "Concept", summary: "Agree direction, storyboard, sequence, or visual system." },
        { step: 3, title: "Production", summary: "Create assets and review content in scoped stages." },
        { step: 4, title: "Revision", summary: "Apply agreed feedback and confirm final details." },
        { step: 5, title: "Export", summary: "Prepare final formats and quality checks." },
        { step: 6, title: "Handover", summary: "Transfer approved files and applicable source or licensing records." },
      ],
      faqs: [],
    },
    "ecommerce-marketplaces": {
      audience: [...commonAudience, "Merchants and operators managing stores, catalogs, orders, payments, or marketplace channels"],
      pains: ["Catalog, inventory, or order data is inconsistent", "Checkout or platform integrations have unclear ownership", "Marketplace and ad operations lack process documentation", "Analytics cannot connect store and campaign activity"],
      approach: `${sub.title} is scoped around platform access, catalog structure, inventory and order workflows, payment or marketplace requirements, conversion tracking, and operational ownership.`,
      pillars: [
        { title: "Platform & Catalog", detail: "Review store, products, variants, channels, and source-system data." },
        { title: "Commerce Workflow", detail: "Map checkout, inventory, fulfillment, returns, payments, and account operations." },
        { title: "Integration & Tracking", detail: "Assess APIs, feeds, analytics, and provider constraints before implementation." },
        { title: "Operational Handover", detail: "Document administration, exceptions, monitoring, and support responsibilities." },
      ],
      deliverables: ["Commerce requirements review", "Catalog or workflow plan", "Platform configuration where included", "Integration and feed setup", "Test and acceptance evidence", "Operations handover"],
      benefits: [
        { title: "Data Consistency", detail: "Catalog, order, inventory, and channel responsibilities are clearer." },
        { title: "Checkout Clarity", detail: "Payment and fulfillment flows are mapped and tested." },
        { title: "Operational Visibility", detail: "Feeds, exceptions, and reporting have defined owners." },
        { title: "Maintainability", detail: "Platform and integration decisions are documented." },
      ],
      process: [
        { step: 1, title: "Commerce Discovery", summary: "Review platform, catalog, channels, operations, integrations, and constraints." },
        { step: 2, title: "Requirements & Plan", summary: "Document workflows, source data, testing, and acceptance criteria." },
        { step: 3, title: "Configure", summary: "Implement the agreed store, catalog, payment, feed, or operations work." },
        { step: 4, title: "Validate", summary: "Test supported transactions, feeds, roles, and reporting." },
        { step: 5, title: "Launch", summary: "Complete the agreed release checklist and rollback or fallback steps." },
        { step: 6, title: "Handover", summary: "Transfer access, documentation, and operational responsibilities." },
      ],
      faqs: [],
    },
    "data-analytics-bi": {
      audience: [...commonAudience, "Teams requiring governed reporting, dashboards, data migration, or business intelligence"],
      pains: ["Metrics differ across reports or source systems", "Data quality and ownership are unclear", "Dashboards lack an agreed refresh or access model", "Analytics decisions cannot be reproduced"],
      approach: `${sub.title} starts with source inventory, metric definitions, data quality, access, refresh, validation, and reporting requirements.`,
      pillars: [
        { title: "Source & Metric Inventory", detail: "Identify systems, owners, field definitions, refresh needs, and known quality issues." },
        { title: "Data Model", detail: "Define relationships, transformations, calculations, and metric boundaries." },
        { title: "Visualization & Access", detail: "Design dashboards for agreed audiences and roles." },
        { title: "Validation & Operations", detail: "Reconcile totals, document refresh failures, and assign maintenance ownership." },
      ],
      deliverables: ["Data and metric inventory", "Data model or integration plan", "Configured dashboards or reports", "Validation evidence", "Access and refresh documentation", "Operational handover"],
      benefits: [
        { title: "Metric Clarity", detail: "Definitions and source boundaries are documented." },
        { title: "Decision Support", detail: "Users can inspect agreed KPIs and supporting detail." },
        { title: "Data Quality", detail: "Issues, reconciliation, and refresh behavior are visible." },
        { title: "Governed Access", detail: "Reporting permissions follow documented roles and ownership." },
      ],
      process: [
        { step: 1, title: "Inventory", summary: "Review sources, metrics, users, access, refresh, and quality." },
        { step: 2, title: "Model", summary: "Define transformations, calculations, and reconciliation rules." },
        { step: 3, title: "Build", summary: "Implement integrations, pipelines, dashboards, or reports." },
        { step: 4, title: "Validate", summary: "Reconcile agreed measures and test access or refresh behavior." },
        { step: 5, title: "Review", summary: "Confirm usability and stakeholder interpretation." },
        { step: 6, title: "Handover", summary: "Document maintenance, ownership, and known limitations." },
      ],
      faqs: [],
    },
    "consulting-training": {
      audience: [...commonAudience, "Leaders, technical teams, and employees requiring structured technology guidance"],
      pains: ["Technology recommendations lack a documented decision basis", "Teams need practical training tied to real workflows", "Knowledge depends on individuals rather than documentation", "Transformation initiatives lack prioritized ownership"],
      approach: `${sub.title} combines stakeholder discovery, evidence review, decision criteria, recommendations or training material, and practical knowledge transfer.`,
      pillars: [
        { title: "Discovery", detail: "Clarify objectives, stakeholders, systems, risks, and constraints." },
        { title: "Evidence & Options", detail: "Assess feasible approaches and trade-offs rather than assuming a single tool." },
        { title: "Recommendation", detail: "Prioritize actions against requirements and define ownership." },
        { title: "Transfer", detail: "Provide documentation, workshops, or follow-up practical guidance." },
      ],
      deliverables: ["Discovery notes", "Assessment or workshop plan", "Prioritized recommendations", "Required documentation", "Training or knowledge-transfer session", "Follow-on action register"],
      benefits: [
        { title: "Decision Clarity", detail: "Options and trade-offs are explicit." },
        { title: "Shared Understanding", detail: "Stakeholders receive consistent explanations and records." },
        { title: "Practical Adoption", detail: "Training connects to the organization's actual environment." },
        { title: "Continuity", detail: "Knowledge is retained in documented outputs." },
      ],
      process: [
        { step: 1, title: "Alignment", summary: "Confirm purpose, participants, scope, evidence, and exclusions." },
        { step: 2, title: "Assessment", summary: "Review systems, people, processes, risks, and priorities." },
        { step: 3, title: "Options", summary: "Develop and compare feasible approaches." },
        { step: 4, title: "Recommendation", summary: "Document priorities, dependencies, ownership, and assumptions." },
        { step: 5, title: "Transfer", summary: "Conduct training or walkthroughs for the agreed audience." },
        { step: 6, title: "Follow-up", summary: "Record open decisions and agreed next actions." },
      ],
      faqs: [],
    },
    "ai-automation": {
      audience: [...commonAudience, "Teams using structured, reviewable workflows and authorized system access"],
      pains: ["Manual repetitive tasks consume capacity", "AI output may be uncertain or unvalidated", "Systems and approvals are disconnected", "Sensitive data handling requirements are unclear"],
      approach: `${sub.title} is scoped around approved data, deterministic validation, human review, system access, failure behavior, privacy, and measurable process objectives.`,
      pillars: [
        { title: "Use-Case & Risk", detail: "Identify the task, decision boundaries, uncertainty, and required human review." },
        { title: "Data & Integration", detail: "Map authorized sources, formats, credentials, APIs, and retention requirements." },
        { title: "Workflow Controls", detail: "Use deterministic checks, retries, audit evidence, and escalation where needed." },
        { title: "Validation", detail: "Test representative inputs, failure modes, output quality, and operating costs." },
      ],
      deliverables: ["Automation feasibility review", "Workflow and risk design", "Authorized integrations", "Test and review evidence", "Monitoring and fallback guidance", "Operational documentation"],
      benefits: [
        { title: "Repeatability", detail: "Defined workflows reduce inconsistent manual handling." },
        { title: "Human Oversight", detail: "Uncertain or consequential outputs can be routed for review." },
        { title: "Controlled Access", detail: "Systems and data use are limited to the agreed scope." },
        { title: "Operational Evidence", detail: "Failures and decisions can be inspected after execution." },
      ],
      process: [
        { step: 1, title: "Assess", summary: "Review task value, inputs, uncertainty, systems, privacy, and review needs." },
        { step: 2, title: "Prototype", summary: "Validate representative cases and implementation constraints." },
        { step: 3, title: "Design", summary: "Define workflow, approvals, validation, credentials, and failure paths." },
        { step: 4, title: "Implement", summary: "Configure integrations and controls in reviewable stages." },
        { step: 5, title: "Validate", summary: "Test quality, security, reliability, and representative failure cases." },
        { step: 6, title: "Handover", summary: "Document ownership, limits, monitoring, and maintenance." },
      ],
      faqs: [],
    },
    "software-systems": {
      audience: [...commonAudience, "Organizations replacing fragmented spreadsheets or proprietary operational processes"],
      pains: ["Workflows span disconnected systems", "Permissions and approvals are unclear", "Data ownership and reporting lack governance", "Legacy behavior is difficult to maintain"],
      approach: `${sub.title} is planned around domain data, workflows, role boundaries, integrations, security requirements, acceptance criteria, and maintainable handover.`,
      pillars: [
        { title: "Domain & Data", detail: "Model entities, relationships, rules, ownership, and audit requirements." },
        { title: "Workflow & Roles", detail: "Map users, approvals, exceptions, and operational responsibilities." },
        { title: "Integration", detail: "Define APIs, imports, exports, provider constraints, and synchronization." },
        { title: "Delivery & Ownership", detail: "Document environment, tests, repository, support, and handover terms." },
      ],
      deliverables: ["Requirements and workflow review", "Architecture and data model", "Configured application or modules", "Role and integration testing", "Deployment and operational evidence", "Documentation and handover"],
      benefits: [
        { title: "Operational Alignment", detail: "Core workflows are represented explicitly in the system." },
        { title: "Data Visibility", detail: "Shared records and reporting reduce avoidable manual reconciliation." },
        { title: "Controlled Access", detail: "Roles and sensitive operations follow documented boundaries." },
        { title: "Maintainability", detail: "Architecture and ownership support future changes." },
      ],
      process: [
        { step: 1, title: "Discovery", summary: "Review users, workflows, data, integrations, constraints, and risks." },
        { step: 2, title: "Architecture", summary: "Define modules, data, roles, APIs, environments, and acceptance criteria." },
        { step: 3, title: "Iterative Build", summary: "Implement agreed increments and stakeholder checkpoints." },
        { step: 4, title: "Integration", summary: "Validate data movement, permissions, and external systems." },
        { step: 5, title: "Quality Review", summary: "Test requirements, security-relevant behavior, and recovery needs." },
        { step: 6, title: "Launch & Handover", summary: "Deploy where included and transfer documentation and ownership." },
      ],
      faqs: [],
    },
    "web-ecommerce": {
      audience: [...commonAudience, "Organizations requiring websites, storefronts, or custom web applications"],
      pains: ["Users cannot complete priority journeys clearly", "Content and CMS ownership is fragmented", "Mobile performance or accessibility needs are not addressed", "Commerce or third-party integrations are fragile"],
      approach: `${sub.title} covers agreed design, content, platform, responsive implementation, integrations, testing, deployment, and handover requirements.`,
      pillars: [
        { title: "Content & Journeys", detail: "Map priority pages, calls to action, user tasks, and information architecture." },
        { title: "Platform & Interface", detail: "Choose an implementation approach appropriate to content, commerce, and maintenance needs." },
        { title: "Integration & Performance", detail: "Assess APIs, payments, forms, caching, assets, and target browser behavior." },
        { title: "Testing & Handover", detail: "Validate agreed flows and document administration, deployment, and ownership." },
      ],
      deliverables: ["Requirements and architecture review", "Responsive implementation", "CMS or commerce configuration", "Integration setup", "Quality and launch checks", "Documentation and handover"],
      benefits: [
        { title: "Clear User Journeys", detail: "Priority tasks and calls to action are easier to complete." },
        { title: "Maintainable Platform", detail: "CMS, source, deployment, and ownership fit the operating team." },
        { title: "Responsive Quality", detail: "Core layouts and interactions are reviewed across agreed devices." },
        { title: "Integration Control", detail: "Providers and dependencies are documented and tested." },
      ],
      process: [
        { step: 1, title: "Discovery", summary: "Review audience, content, platforms, integrations, and constraints." },
        { step: 2, title: "Design & Architecture", summary: "Define structure, interfaces, data, and implementation approach." },
        { step: 3, title: "Build", summary: "Implement pages or application features in reviewable stages." },
        { step: 4, title: "Integrate", summary: "Configure selected systems and test approved flows." },
        { step: 5, title: "Validate", summary: "Check requirements, responsive behavior, accessibility basics, and release needs." },
        { step: 6, title: "Launch & Handover", summary: "Complete agreed deployment and transfer ownership." },
      ],
      faqs: [],
    },
    "mobile-development": {
      audience: [...commonAudience, "Product teams delivering mobile services for customers or field and internal users"],
      pains: ["Platform scope is unclear", "APIs and authentication have unresolved dependencies", "Devices and offline behavior are not validated", "Release ownership and store processes are undocumented"],
      approach: `${sub.title} follows target-platform, UX, API, authentication, device, release, privacy, and maintenance requirements agreed during discovery.`,
      pillars: [
        { title: "Product & Platform", detail: "Define target devices, operating systems, audiences, and feature priority." },
        { title: "Experience & Data", detail: "Map journeys, offline behavior, synchronization, and sensitive data." },
        { title: "Integration & Security", detail: "Review APIs, authentication, notifications, and provider constraints." },
        { title: "Release & Maintenance", detail: "Prepare store or enterprise release evidence and ownership." },
      ],
      deliverables: ["Mobile requirements review", "UX and architecture plan", "Implemented application features", "API and authentication integration", "Device and release testing", "Documentation and handover"],
      benefits: [
        { title: "Platform Fit", detail: "Implementation addresses agreed operating systems and devices." },
        { title: "Consistent Workflows", detail: "Mobile journeys are connected to backend processes and permissions." },
        { title: "Controlled Access", detail: "Accounts, APIs, notifications, and data use have explicit boundaries." },
        { title: "Release Readiness", detail: "Store or enterprise release steps are documented." },
      ],
      process: [
        { step: 1, title: "Discovery", summary: "Review users, platforms, features, APIs, constraints, and release needs." },
        { step: 2, title: "Prototype & Architecture", summary: "Validate priority journeys and technical decisions." },
        { step: 3, title: "Build", summary: "Implement approved features in stages." },
        { step: 4, title: "Integrate", summary: "Test backend, identity, notifications, and supported devices." },
        { step: 5, title: "Quality & Release", summary: "Check acceptance criteria and store or distribution requirements." },
        { step: 6, title: "Handover", summary: "Transfer code, credentials procedure, documentation, and support terms." },
      ],
      faqs: [],
    },
    "cloud-servers-devops": {
      audience: [...commonAudience, "Teams operating Windows, Linux, cloud, containers, databases, or deployment pipelines"],
      pains: ["Changes and access are not documented", "Monitoring and recovery assumptions are unclear", "Deployments depend on manual steps", "Infrastructure cost or ownership is not visible"],
      approach: `${sub.title} begins with asset inventory, access, availability, backup, monitoring, change control, and recovery requirements.`,
      pillars: [
        { title: "Inventory & Ownership", detail: "Map assets, owners, dependencies, access, and lifecycle." },
        { title: "Secure Configuration", detail: "Apply least-access and provider-specific safeguards appropriate to scope." },
        { title: "Deployment & Recovery", detail: "Automate or document repeatable changes, backups, and restoration." },
        { title: "Monitoring & Handover", detail: "Set agreed alerts, evidence, runbooks, and support boundaries." },
      ],
      deliverables: ["Infrastructure or server review", "Implementation and change plan", "Configured resources or pipelines", "Monitoring and backup evidence", "Runbooks and rollback notes", "Operational handover"],
      benefits: [
        { title: "Repeatability", detail: "Changes and deployments follow documented procedures." },
        { title: "Visibility", detail: "Assets, dependencies, alerts, and ownership are clearer." },
        { title: "Recoverability", detail: "Backup and restoration steps are designed and documented." },
        { title: "Controlled Access", detail: "Accounts and infrastructure permissions follow least-access principles." },
      ],
      process: [
        { step: 1, title: "Inventory", summary: "Review assets, access, dependencies, availability, and recovery requirements." },
        { step: 2, title: "Plan", summary: "Document configuration, change, rollback, security, and validation." },
        { step: 3, title: "Implement", summary: "Configure resources or deployment processes in controlled stages." },
        { step: 4, title: "Test", summary: "Validate access, monitoring, deployment, backup, or recovery behavior." },
        { step: 5, title: "Document", summary: "Record configuration, runbooks, ownership, and exceptions." },
        { step: 6, title: "Handover", summary: "Transfer credentials and operational responsibilities securely." },
      ],
      faqs: [],
    },
    "managed-it-hardware": {
      audience: [...commonAudience, "Organizations supporting mixed endpoints, offices, users, printers, or IT assets"],
      pains: ["Support requests lack consistent triage", "Hardware and software inventories are incomplete", "Routine maintenance is reactive", "User onboarding and access are disconnected"],
      approach: `${sub.title} is based on authorized support scope, asset inventory, issue procedures, access boundaries, maintenance, escalation, and handover requirements.`,
      pillars: [
        { title: "Scope & Intake", detail: "Define systems, locations, users, contacts, exclusions, and ticket procedure." },
        { title: "Assets & Baseline", detail: "Inventory hardware, software, warranty, ownership, and configuration." },
        { title: "Support & Maintenance", detail: "Apply documented diagnosis, change control, remote or on-site procedures." },
        { title: "Reporting & Continuity", detail: "Track issues, recurring causes, preventive work, and access handover." },
      ],
      deliverables: ["Support scope and intake process", "Asset or software inventory", "Documented diagnosis and resolution", "Preventive maintenance plan", "Issue and escalation records", "Operational handover"],
      benefits: [
        { title: "Consistent Support", detail: "Requests follow visible triage and escalation paths." },
        { title: "Asset Visibility", detail: "Hardware, software, warranty, and ownership data are clearer." },
        { title: "Preventive Action", detail: "Maintenance and recurring issues are planned." },
        { title: "Controlled Access", detail: "Remote or on-site work follows authorized boundaries." },
      ],
      process: [
        { step: 1, title: "Assess", summary: "Review assets, locations, users, support channels, and constraints." },
        { step: 2, title: "Define", summary: "Document scope, intake, priorities, escalation, and responsibilities." },
        { step: 3, title: "Baseline", summary: "Inventory systems and record current configuration or issues." },
        { step: 4, title: "Support", summary: "Resolve or escalate work through authorized procedures." },
        { step: 5, title: "Maintain", summary: "Schedule agreed preventive checks and lifecycle actions." },
        { step: 6, title: "Report", summary: "Document results, recurring causes, and follow-up ownership." },
      ],
      faqs: [],
    },
    "cctv-voip": {
      audience: [...commonAudience, "Organizations deploying authorized surveillance, access, or voice communication systems"],
      pains: ["Devices and network resources are poorly documented", "Retention, access, or privacy boundaries are unclear", "Calling or camera systems have fragmented routing", "Remote access and maintenance have weak controls"],
      approach: `${sub.title} is assessed across approved locations, network dependencies, access, retention or recording policy, device configuration, privacy, and support boundaries.`,
      pillars: [
        { title: "Site & Requirements", detail: "Document locations, coverage or call flows, users, retention, and constraints." },
        { title: "Network & Security", detail: "Plan addressing, segmentation, remote access, credentials, and logging." },
        { title: "Configuration & Testing", detail: "Install or configure agreed systems and validate operational flows." },
        { title: "Operations & Handover", detail: "Document administration, privacy responsibilities, maintenance, and escalation." },
      ],
      deliverables: ["Site and system requirements", "Network and implementation plan", "Configured devices or communication services", "Access and test evidence", "Administrative records", "Operational handover"],
      benefits: [
        { title: "Defined Coverage", detail: "Camera, access, or call requirements are documented." },
        { title: "Controlled Access", detail: "Users, credentials, and remote access follow agreed boundaries." },
        { title: "Operational Visibility", detail: "Devices and call flows have current configuration records." },
        { title: "Maintainability", detail: "Support responsibilities and escalation procedures are clear." },
      ],
      process: [
        { step: 1, title: "Site Assessment", summary: "Review locations, infrastructure, privacy, access, and system goals." },
        { step: 2, title: "Plan", summary: "Document topology, devices, retention or call flows, and change procedures." },
        { step: 3, title: "Implement", summary: "Configure agreed cameras, access, networking, or voice components." },
        { step: 4, title: "Validate", summary: "Test coverage, recording or call behavior, access, and failover." },
        { step: 5, title: "Document", summary: "Record credentials procedure, configuration, and privacy responsibilities." },
        { step: 6, title: "Handover", summary: "Transfer administration and support boundaries." },
      ],
      faqs: [],
    },
    "it-infrastructure": {
      audience: [...commonAudience, "Offices and campuses operating mixed network equipment"],
      pains: ["Connectivity outages and inconsistent wireless coverage", "Unclear network addressing, routing, or security boundaries", "Unsupported or undocumented equipment configuration", "Slow diagnosis caused by missing topology and monitoring"],
      approach: `Implementation for ${sub.title} starts with a documented assessment of network, access, and resilience requirements before equipment or policy changes.`,
      pillars: [
        { title: "Topology & Requirements", detail: "Map locations, links, devices, addressing, dependencies, and agreed availability requirements." },
        { title: "Secure Segmentation", detail: "Apply least-access network, identity, management, and firewall boundaries appropriate to the environment." },
        { title: "Validated Deployment", detail: "Stage configuration, test failover and critical paths, and document the final implementation." },
        { title: "Operational Handover", detail: "Provide configuration records, backup procedures, and escalation guidance where included in scope." },
      ],
      deliverables: ["Network or system assessment notes", "Implementation plan and change checklist", "Configured devices or network services", "Topology and addressing documentation", "Test evidence and acceptance checklist", "Handover and support recommendations"],
      benefits: [
        { title: "Visibility", detail: "Documented topology and configuration make troubleshooting and future changes more predictable." },
        { title: "Resilience", detail: "Failover and monitoring can reduce avoidable interruption for agreed critical services." },
        { title: "Segmentation", detail: "Appropriate network boundaries help limit unnecessary access and exposure." },
        { title: "Maintainability", detail: "Documented changes and ownership make support handover easier." },
      ],
      process: [
        { step: 1, title: "Discovery & Site Assessment", summary: "Review locations, existing equipment, requirements, constraints, and service dependencies." },
        { step: 2, title: "Design & Change Plan", summary: "Document addressing, topology, security boundaries, implementation steps, and rollback actions." },
        { step: 3, title: "Staged Configuration", summary: "Prepare and review changes in a controlled sequence to limit disruption." },
        { step: 4, title: "Connectivity Testing", summary: "Test critical traffic paths, access controls, failover behavior, and monitoring." },
        { step: 5, title: "Documentation & Acceptance", summary: "Record configuration, test results, caveats, and agreed acceptance criteria." },
        { step: 6, title: "Handover", summary: "Transfer credentials and documentation securely, with support boundaries agreed in writing." },
      ],
      faqs: [],
    },
    "cybersecurity": {
      audience: [...commonAudience, "Organizations reviewing risk across people, endpoints, networks, and cloud systems"],
      pains: ["Unknown or unprioritized vulnerabilities", "Excessive account or network access", "Inconsistent backup or recovery procedures", "Limited evidence for policy and incident response decisions"],
      approach: `Security work for ${sub.title} is scoped by asset boundaries, approved test methods, and risk priorities before controls are changed.`,
      pillars: [
        { title: "Scope & Authorization", detail: "Define assets, exclusions, permitted testing, and required approvals before assessment or changes." },
        { title: "Risk Prioritization", detail: "Assess findings by exposure, impact, likelihood, asset context, and available remediation." },
        { title: "Proportionate Controls", detail: "Implement or recommend safeguards that fit the environment and operational constraints." },
        { title: "Evidence & Recovery", detail: "Document decisions, validation evidence, exceptions, and recovery steps." },
      ],
      deliverables: ["Approved assessment scope", "Prioritized findings or control plan", "Implemented safeguards where in scope", "Validation evidence", "Remediation and exception documentation", "Operational handover notes"],
      benefits: [
        { title: "Risk Visibility", detail: "A defined scope makes exposure and remediation priorities easier to understand." },
        { title: "Reduced Attack Surface", detail: "Hardening and access controls can reduce unnecessary exposure." },
        { title: "Operational Clarity", detail: "Documented ownership and procedures support consistent security decisions." },
        { title: "Recoverability", detail: "Validated backups and recovery plans help teams prepare for disruption." },
      ],
      process: [
        { step: 1, title: "Authorization & Scope", summary: "Identify systems, exclusions, testing constraints, stakeholders, and evidence requirements." },
        { step: 2, title: "Assessment", summary: "Review the agreed controls, configurations, identities, exposures, or recovery processes." },
        { step: 3, title: "Prioritization", summary: "Classify findings according to context, impact, and feasible remediation." },
        { step: 4, title: "Remediation", summary: "Implement or recommend controls with operational review and rollback plans." },
        { step: 5, title: "Validation", summary: "Verify the control or remediation against the agreed test criteria." },
        { step: 6, title: "Handover", summary: "Document findings, exceptions, ownership, and follow-up actions." },
      ],
      faqs: [],
    },
  };

  return profiles[cat.id] ?? {
    audience: [
      ...commonAudience,
      `Organizations requiring ${sub.title.toLowerCase()} without compromising existing operations`,
    ],
    pains: [
      `Unclear scope or ownership for ${sub.title.toLowerCase()}`,
      `Existing processes, tools, or teams are not currently coordinated around ${sub.title.toLowerCase()}`,
      `Required documentation and acceptance criteria are incomplete or inconsistent`,
      `Integrations and operational dependencies have not been validated`,
    ],
    approach: `${sub.title} begins with a requirements and dependency review for ${cat.title.toLowerCase()}, followed by an agreed implementation plan, staged execution, validation, and documented handover.`,
    pillars: [
      { title: "Requirements & Scope", detail: `Document objectives, constraints, decision-makers, and acceptance criteria specifically for ${sub.title}.` },
      { title: "System & Workflow Fit", detail: `Align ${sub.title.toLowerCase()} with the organization's existing tools, people, content, infrastructure, and policies.` },
      { title: "Controlled Delivery", detail: "Implement in reviewable stages with change control, evidence of work, and stakeholder checkpoints." },
      { title: "Validation & Handover", detail: "Verify agreed outputs, document configuration or decisions, and transfer assets and responsibilities clearly." },
    ],
    deliverables: [`Discovery and scope documentation for ${sub.title}`, "Implementation or campaign plan as applicable", "Configured deliverables agreed in the proposal", "Testing and quality evidence", "Operational documentation and handover", "Maintenance or support terms when included"],
    benefits: [
      { title: "Defined Scope", detail: "Deliverables and acceptance criteria are documented before implementation." },
      { title: "Operational Fit", detail: "The solution is planned around the organization's existing tools and constraints." },
      { title: "Clear Ownership", detail: "Accounts, assets, source material, and handover obligations are identified." },
      { title: "Maintainability", detail: "Documentation and agreed support boundaries help teams manage future changes." },
    ],
    process: [
      { step: 1, title: "Discovery", summary: "Review objectives, stakeholders, existing systems, constraints, and success criteria." },
      { step: 2, title: "Scope & Plan", summary: "Document requirements, dependencies, responsibilities, and acceptance conditions." },
      { step: 3, title: "Preparation", summary: "Prepare access, source materials, environments, and implementation sequences." },
      { step: 4, title: "Implementation", summary: "Deliver the agreed work in stages with relevant stakeholder review." },
      { step: 5, title: "Validation", summary: "Test outputs against documented requirements and record any exceptions." },
      { step: 6, title: "Handover", summary: "Provide the agreed documentation, access, and maintenance guidance." },
    ],
    faqs: [],
  };
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  // First check detailed services
  const found = [...detailedServices, ...priorityServiceProfiles].find((s) => s.slug === slug);
  if (found) return found;

  // Otherwise, look for it in the serviceCategories sub-services and generate a robust fallback template
  for (const cat of serviceCategories) {
    const sub = cat.services.find((s) => s.slug === slug);
    if (sub) {
      const profile = getExpandedServiceProfile(cat, sub);
      const faqs = profile.faqs.length > 0 ? profile.faqs : [
        {
          question: `How is ${sub.title} scoped?`,
          answer: `For ${sub.title.toLowerCase()}, scope is established from the organization’s objectives, current systems, responsibilities, dependencies, approved assets or access, expected deliverables, and acceptance criteria. Commercial terms and exclusions are documented before implementation.`,
        },
        {
          question: `What information is needed to begin ${sub.title}?`,
          answer: `Typical inputs include ${sub.description.toLowerCase()} Existing workflows, asset or system access, brand or operational requirements, stakeholder decisions, integration constraints, target timelines, and measurable success criteria help reduce rework.`,
        },
        {
          question: `How does ${sub.title} fit with existing systems or teams?`,
          answer: `Fit is evaluated during discovery against existing tools, permissions, vendors, team responsibilities, security policies, and operational constraints. Integration or handover requirements are confirmed in the implementation plan rather than assumed.`,
        },
        {
          question: `How is the quality of ${sub.title} measured?`,
          answer: `Quality checks are defined before delivery and may include requirements review, configuration or content review, stakeholder acceptance, testing evidence, documentation completeness, and relevant platform or process validation.`,
        },
      ];
      return {
        id: sub.slug,
        slug: sub.slug,
        title: sub.title,
        category: cat.id,
        categoryName: cat.title,
        shortDescription: sub.description,
        heroHeadline: `${sub.title} for ${cat.title}`,
        heroSubheadline: `${sub.description} This engagement is tailored to approved requirements, existing systems, stakeholder responsibilities, and operational constraints.`,
        clientProblem: {
          title: `${sub.title} Requirements & Operational Fit`,
          description: `The practical scope of ${sub.title.toLowerCase()} depends on the organization's current ${cat.title.toLowerCase()}, systems, team responsibilities, and desired outcomes. Discovery identifies constraints and acceptance criteria before work starts.`,
          painPoints: profile.pains,
        },
        ourSolution: {
          title: `${sub.title}: A Structured Delivery Approach`,
          description: profile.approach,
          pillars: profile.pillars,
        },
        deliverables: profile.deliverables,
        suitableFor: profile.audience,
        businessBenefits: profile.benefits,
        process: profile.process,
        faqs,
        relatedServiceSlugs: cat.services.filter((s) => s.slug !== sub.slug).slice(0, 3).map((s) => s.slug),
      };
    }
  }

  return undefined;
}

export function getAllServiceSlugs(): string[] {
  const allSlugs = new Set<string>();
  detailedServices.forEach((s) => allSlugs.add(s.slug));
  priorityServiceProfiles.forEach((s) => allSlugs.add(s.slug));
  serviceCategories.forEach((cat) => {
    cat.services.forEach((s) => allSlugs.add(s.slug));
  });
  return Array.from(allSlugs);
}

export function getServiceProfileInventory() {
  const bespokeSlugs = new Set([
    ...detailedServices.map((service) => service.slug),
    ...priorityServiceProfiles.map((service) => service.slug),
  ]);
  const total = getAllServiceSlugs().length;
  return {
    total,
    bespoke: bespokeSlugs.size,
    templateGenerated: Math.max(0, total - bespokeSlugs.size),
  };
}

export function getRelatedServices(slugs: string[]): ServiceItem[] {
  return slugs
    .map((slug) => getServiceBySlug(slug))
    .filter((service): service is ServiceItem => service !== undefined);
}
