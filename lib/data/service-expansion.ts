export interface ExpansionService {
  title: string;
  slug: string;
  description: string;
  subcategory?: string;
}

export interface ExpansionCategory {
  id:
    | "social-media"
    | "content-writing-publishing"
    | "graphic-video-branding"
    | "ecommerce-marketplaces"
    | "data-analytics-bi"
    | "consulting-training";
  slug: string;
  title: string;
  shortSummary: string;
  description: string;
  badge: string;
  featuredSlug: string;
  services: ExpansionService[];
}

const slugify = (title: string) =>
  title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\bseo\b/g, "seo")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const serviceName = (title: string, description: string): ExpansionService => ({
  title,
  slug: slugify(title),
  description,
  subcategory: title,
});

const list = (
  names: string[],
  description: (name: string) => string,
): ExpansionService[] =>
  names.map((title) => serviceName(title, description(title)));

export const serviceExpansionCategories: ExpansionCategory[] = [
  {
    id: "social-media",
    slug: "social-media-management-marketing",
    title: "Social Media Management & Marketing",
    shortSummary: "Account management, content planning, community growth, platform campaigns, and transparent performance reporting.",
    description: "Build consistent social media operations across strategy, publishing, community engagement, creative production, advertising, and reporting.",
    badge: "Social Growth",
    featuredSlug: "complete-social-media-account-management",
    services: list([
      "Complete Social Media Account Management","Social Media Strategy","Social Media Account Setup","Profile Optimization",
      "Social Media Content Planning","Monthly Content Calendars","Content Scheduling","Daily/Weekly Posting Management",
      "Community Management","Comment Management","Direct Message Management","Audience Engagement","Brand Voice Development",
      "Social Media Growth Strategy","Social Media Analytics","Monthly Performance Reports","Competitor Monitoring",
      "Social Media Reputation Management","Facebook Marketing","Instagram Marketing","LinkedIn Marketing","TikTok Marketing",
      "YouTube Marketing","Pinterest Marketing","X Marketing","Threads Marketing","Snapchat Marketing",
      "Social Media Page Management","Business Page Optimization","Influencer Marketing","Creator Collaboration",
      "UGC Campaign Management","Social Media Lead Generation","Social Media Advertising","Community Building",
      "Social Media Campaign Strategy"
    ], (name) => `${name} planned around platform requirements, approved brand guidance, and measurable communication objectives.`),
  },
  {
    id: "content-writing-publishing",
    slug: "content-writing-blogging-publishing",
    title: "Content Writing, Blogging & Publishing",
    shortSummary: "Authoritative website, SEO, editorial, technical, campaign, and publishing content.",
    description: "Create clear, well-researched content and an editorial operation that supports useful customer journeys and an accurate brand narrative.",
    badge: "Editorial",
    featuredSlug: "website-content-writing",
    services: list([
      "Website Content Writing","SEO Content Writing","Blog Writing","Article Writing","Long-Form Article Writing",
      "Technical Content Writing","Business Content Writing","Corporate Content Writing","Product Descriptions",
      "E-Commerce Product Content","Service Page Copywriting","Landing Page Copywriting","Sales Copywriting",
      "Advertising Copywriting","Email Copywriting","Newsletter Writing","Social Media Captions","LinkedIn Content Writing",
      "YouTube Scripts","Video Scripts","Case Study Writing","Whitepaper Writing","E-Book Writing","Press Release Writing",
      "Technical Documentation","User Guides","Website FAQs","Brand Storytelling","Thought Leadership Content",
      "Blog Strategy Development","Blog Post Writing","Article Research","Topic Research","Keyword-Based Article Planning",
      "Editorial Calendar Development","WordPress Blog Publishing","Website Article Publishing","Content Formatting",
      "Image Selection & Optimization","Internal Link Integration","Metadata Optimization","Blog Updating & Refreshing",
      "Content Repurposing","Content Distribution","Content Performance Monitoring"
    ], (name) => `Professional ${name.toLowerCase()} with reviewable sources, audience fit, editorial standards, and approved publication requirements.`),
  },
  {
    id: "graphic-video-branding",
    slug: "graphic-design-video-branding",
    title: "Graphic Design, Video & Brand Creative",
    shortSummary: "Identity systems, marketing design, UI/UX, video editing, motion graphics, animation, and multimedia production.",
    description: "Produce consistent visual communication and polished multimedia assets across brand, web, campaign, social, and presentation channels.",
    badge: "Creative Production",
    featuredSlug: "professional-logo-design",
    services: list([
      "Professional Logo Design","Brand Identity Design","Complete Brand Guidelines","Corporate Branding","Business Stationery Design",
      "Business Card Design","Letterhead Design","Brochure Design","Flyer Design","Poster Design","Banner Design",
      "Social Media Post Design","Instagram Carousel Design","Facebook Creative Design","LinkedIn Graphics","YouTube Thumbnail Design",
      "YouTube Channel Art","Advertisement Creative Design","Google Ads Banner Design","Meta Ads Creative Design","Infographic Design",
      "Presentation Design","Pitch Deck Design","Packaging Design","Label Design","Product Mockups","Marketing Materials","UI Design",
      "UX Design","Website Visual Design","App Interface Design","Dashboard Design","Figma Design","Design Systems","Creative Asset Production",
      "Professional Video Editing","Corporate Video Editing","Promotional Video Editing","Social Media Video Editing","YouTube Video Editing",
      "Podcast Video Editing","Interview Editing","Educational Video Editing","Training Video Editing","Explainer Video Editing",
      "Product Video Editing","Advertisement Video Editing","Real Estate Video Editing","Event Video Editing","Short-Form Video Editing",
      "Reels Editing","YouTube Shorts Editing","TikTok Video Editing","Facebook Reels Editing","Instagram Reels Editing",
      "Long-Form Video Editing","Video Repurposing","Video Color Correction","Color Grading","Audio Cleanup","Noise Reduction",
      "Subtitle & Caption Integration","Multi-Camera Editing","Motion Graphics","2D Animation","Animated Explainer Videos",
      "Logo Animation","Intro & Outro Animation","Kinetic Typography","Animated Social Media Ads","Animated Presentations",
      "Product Animation","Promotional Animation","Visual Effects","Green Screen Editing","Video Transitions","Animated Infographics",
      "Storyboarding","Video Script Development","Promotional Video Production","Brand Videos","Corporate Presentations",
      "Product Demonstration Videos","Marketing Video Assets","Audio Editing","Voiceover Integration","Brand Strategy",
      "Brand Positioning","Brand Messaging","Brand Naming","Visual Identity Systems","Creative Direction","Advertising Concepts",
      "Campaign Creative Strategy","Corporate Communication Design","Marketing Collateral","Brand Consistency Audits","Rebranding",
      "Brand Refresh","Creative Consultation"
    ], (name) => `${name} produced to agreed brief, brand standards, channel specifications, and approved review and handover requirements.`),
  },
  {
    id: "ecommerce-marketplaces",
    slug: "ecommerce-marketplaces-online-business",
    title: "E-Commerce, Marketplaces & Online Business",
    shortSummary: "Store, marketplace, catalog, inventory, advertising, payment, operations, and conversion services.",
    description: "Support the practical building, operation, and growth of online stores and marketplace channels with clearly documented scope and platform access.",
    badge: "Commerce",
    featuredSlug: "e-commerce-store-development",
    services: list([
      "E-Commerce Store Development","Shopify Store Development","WooCommerce Store Development","Amazon Seller Support",
      "Amazon Product Listing Optimization","Amazon SEO","Product Research","Marketplace Store Management","Product Catalog Management",
      "E-Commerce Operations Support","Inventory Integration","Order Management Integration","Payment Integration",
      "Shopping Feed Management","E-Commerce Advertising","E-Commerce Conversion Optimization","E-Commerce Analytics",
      "Marketplace Growth Strategy","Marketplace Development","Multi-Vendor Platforms","Subscription Platforms","Membership Websites",
      "Booking & Reservation Websites","Payment Gateway Integration","Shopping Cart Development"
    ], (name) => `${name} implemented with agreed platform access, catalog requirements, tracking, testing, and operational handover.`),
  },
  {
    id: "data-analytics-bi",
    slug: "data-analytics-business-intelligence",
    title: "Data, Analytics & Business Intelligence",
    shortSummary: "Data models, dashboards, reporting, migration, visualization, KPI operations, and conversion analytics.",
    description: "Turn available business data into governed, understandable analysis and reporting systems that support agreed decisions and review workflows.",
    badge: "Analytics",
    featuredSlug: "business-intelligence-solutions",
    services: list([
      "Business Intelligence Solutions","Data Analytics","Business Reporting","Interactive Dashboards","Power BI Dashboards",
      "Data Visualization","Database Design","Database Optimization","Data Migration","Data Cleaning","Data Integration",
      "Sales Analytics","Marketing Analytics","Customer Analytics","KPI Dashboard Development","Performance Reporting",
      "GA4 Analytics","Google Tag Manager","Conversion Tracking","Reporting Automation","Database Administration",
      "Database Backup & Recovery","Reporting & Analytics Dashboards","Data Extraction & Processing","AI Reporting & Analytics"
    ], (name) => `${name} designed around authoritative sources, agreed metrics, access controls, validation checks, and documented ownership.`),
  },
  {
    id: "consulting-training",
    slug: "consulting-training-digital-transformation",
    title: "Consulting, Training & Digital Transformation",
    shortSummary: "Technology strategy, architecture, process optimization, assessments, training, and knowledge transfer.",
    description: "Clarify technology decisions and operational priorities, then translate agreed recommendations into plans, training, documentation, and implementation guidance.",
    badge: "Transformation",
    featuredSlug: "digital-transformation-consulting",
    services: list([
      "IT Consulting","Digital Transformation Consulting","Business Technology Consulting","Software Architecture Consulting",
      "IT Infrastructure Consulting","Network Consulting","Cybersecurity Consulting","Cloud Consulting","Digital Marketing Consulting",
      "SEO Consulting","Business Process Optimization","Technology Assessment","IT Strategy Development","Technical Training",
      "Corporate IT Training","Software Training","Digital Marketing Training","Employee Technology Training",
      "Documentation & Knowledge Transfer","Website Maintenance","Website Speed Optimization","Website Security",
      "Website Migration","Website Hosting & Deployment","App Maintenance","App Performance Optimization","App Store Deployment"
    ], (name) => `${name} delivered through structured discovery, agreed recommendations, implementation guidance, and practical knowledge transfer.`),
  },
];

export const existingServiceAdditions: Record<string, ExpansionService[]> = {
  "software-systems": list([
    "Enterprise Software Development","Business Management Systems","ERP Development","CRM Development","HRM Systems",
    "Payroll Management Systems","Inventory Management Systems","Warehouse Management Systems","Hospital Management Systems",
    "Clinic Management Systems","Medical Billing Software","Restaurant Management Systems","Hotel Management Systems",
    "Real Estate Management Systems","Property Management Systems","Fleet Management Systems","Transport Management Systems",
    "Appointment Booking Systems","Online Admission Systems","Document Management Systems","Workflow Management Systems",
    "SaaS Product Development","API Development & Integration","Legacy Software Modernization"
  ], (name) => `${name} tailored to approved workflows, data structures, integrations, permissions, reporting, and operational ownership.`),
  "web-ecommerce": list([
    "Agency Website Development","Portfolio Website Development","React.js Development","Next.js Development","Node.js Development",
    "MERN Stack Development","WordPress Development","Shopify Development","WooCommerce Development","Custom E-Commerce Development",
    "Multi-Vendor Platforms","Website Migration","Website Hosting & Deployment","Full-Stack Web Development"
  ], (name) => `${name} delivered with responsive implementation, approved integrations, performance review, security considerations, and documented handover.`),
  "mobile-development": list([
    "Cross-Platform App Development","React Native Development","Flutter Development","Business Mobile Applications",
    "E-Commerce Mobile Applications","Delivery Applications","Booking Applications","On-Demand Service Applications",
    "Customer Portal Applications","Admin Applications","Mobile API Integration"
  ], (name) => `${name} planned around target platforms, usability, authentication, APIs, release requirements, and ongoing maintenance.`),
  "ai-automation": list([
    "AI-Powered Application Development","AI Chatbot Development","AI Voice Agents","AI Receptionists","AI Lead Qualification",
    "AI Workflow Automation","Business Process Automation","CRM Automation","Email Automation","Marketing Automation",
    "Document Processing Automation","AI Knowledge Bases","Retrieval-Augmented Generation (RAG)","AI API Integration",
    "OpenAI API Integration","Custom AI Assistants","Internal Business AI Tools","No-Code & Low-Code Automation",
    "n8n Automation","Make.com Automation","Zapier Automation"
  ], (name) => `${name} scoped around authorized data, system access, human review, reliability, privacy, and measurable process goals.`),
  "it-infrastructure": list([
    "Complete Office IT Infrastructure","WAN Setup","Enterprise Wi-Fi Solutions","Switch Configuration","MikroTik Configuration",
    "Site-to-Site VPN","Remote Access VPN","Network Security","Network Failover","Network Expansion","Office Network Relocation",
    "Network Documentation","IT Infrastructure Audits","Structured Cabling","Fiber Optic Networking","Wireless Network Setup",
    "Router Configuration","Switch Configuration","IT Equipment Procurement Assistance"
  ], (name) => `${name} planned and implemented within approved infrastructure boundaries with testing, rollback, and operational documentation.`),
  "cloud-servers-devops": list([
    "Windows Server Installation","Linux Server Administration","Domain Controller Configuration","File Server Setup",
    "Print Server Setup","Email Server Configuration","Server Migration","Server Monitoring","Server Maintenance","Backup Solutions",
    "Disaster Recovery Planning","Docker Deployment","Container Management","CI/CD Pipeline Implementation","GitHub Actions",
    "DevOps Consulting","Infrastructure Monitoring","Database Administration","Database Backup & Recovery","Google Cloud Services"
  ], (name) => `${name} configured with documented access, change control, monitoring, backup or recovery requirements, and handover where applicable.`),
  "cybersecurity": list([
    "Cybersecurity Consulting","IT Security Audits","Network Security Assessment","Application Security","Website Security",
    "Multi-Factor Authentication","Backup Security","Security Monitoring","Email Security","Phishing Awareness Training",
    "Security Policy Development","Incident Response Planning","Security Configuration Reviews","Security Hardening"
  ], (name) => `${name} scoped for authorized systems and environments, with findings prioritized by risk and remediation ownership.`),
  "managed-it-hardware": list([
    "On-Site IT Support","Desktop Support","Laptop Troubleshooting","Computer Hardware Maintenance","PC Assembly & Upgrades",
    "Operating System Installation","Windows Configuration","Software Installation","Hardware Diagnostics","Employee IT Onboarding",
    "IT Equipment Procurement Assistance","Technical Documentation","IT Consultation","Office IT Support"
  ], (name) => `${name} provided through agreed service scope, authorized access, response procedures, asset records, and support documentation.`),
  "cctv-voip": list([
    "IP Camera Installation","Remote CCTV Monitoring Setup","CCTV Maintenance","Surveillance System Upgrades","Video Door Phone Systems",
    "SIP Trunk Configuration","Call Recording Configuration","Remote Agent Communication Systems","Business Phone Systems",
    "Call Center Solutions","Door Access Control","Smart Office Solutions"
  ], (name) => `${name} integrated with authorized infrastructure, privacy considerations, access controls, testing, and system documentation.`),
  "digital-marketing": list([
    "Complete Digital Marketing Strategy","Digital Marketing Consultation","Digital Marketing Campaign Management","Business Growth Strategy",
    "Online Brand Promotion","B2B Digital Marketing","B2C Digital Marketing","Lead Generation Campaigns","Local Business Marketing",
    "E-Commerce Marketing","Performance Marketing","Marketing Funnel Development","Audience Research","Campaign Reporting",
    "Customer Acquisition Strategy","Retargeting & Remarketing","Digital Campaign Optimization","Competitor Analysis","Marketing Research"
  ], (name) => `${name} developed around approved objectives, audience evidence, channel fit, measurement, testing, and transparent reporting.`),
  "paid-advertising": list([
    "Google Search Ads","Google Display Ads","Google Shopping Ads","Performance Max Campaigns","Local Campaigns",
    "Google Ads Account Setup","Campaign Structure Development","Negative Keyword Management","Ad Copywriting","Conversion Tracking",
    "Google Tag Manager Setup","Google Analytics 4 Integration","Budget Optimization","Campaign Audits","Google Ads Reporting",
    "Meta Ads Account Setup","Conversions API Integration","Lead Generation Ads","Sales Campaigns","Traffic Campaigns",
    "Awareness Campaigns","Catalog Ads","Dynamic Product Ads","Creative Testing","Audience Research","Campaign Optimization",
    "LinkedIn Ads","TikTok Ads","Pinterest Ads","Snapchat Ads","Programmatic Advertising","Display Advertising"
  ], (name) => `${name} managed with platform-compliant setup, approved budgets, conversion measurement, creative testing, and documented reporting.`),
  "seo-aeo-geo": list([
    "Complete SEO Strategy","Off-Page SEO","Local SEO","International SEO","Enterprise SEO","WordPress SEO","Shopify SEO",
    "Website SEO Audits","Competitor SEO Analysis","Search Intent Analysis","Internal Linking","Link Building","Backlink Audits",
    "Crawlability Optimization","Search Console Setup","Google Business Profile Optimization","Local Citation Management",
    "Structured Data","Core Web Vitals Optimization","SEO Reporting","Answer Engine Optimization","Featured Snippet Optimization",
    "Conversational Search Optimization","Voice Search Optimization","Structured Answer Content","Question-Based Content Strategy",
    "Knowledge Panel Optimization","Generative Engine Optimization","AI Search Content Optimization","Generative Search Readiness",
    "Semantic SEO","Topical Authority Development","AI-Friendly Content Structuring","Brand Mention Monitoring",
    "Knowledge Graph Optimization","AI Search Performance Analysis"
  ], (name) => `${name} based on current site evidence and search intent without guarantees for rankings, visibility, or placements.`),
};

