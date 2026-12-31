export interface GeoPillar {
  pillar: string;
  headline: string;
  summary: string;
  highlights: string[];
  primaryLinks: Array<{ label: string; href: string }>;
}

export const geoPillars: GeoPillar[] = [
  {
    pillar: "Appian",
    headline: "Reliable Appian Development, Outsourcing & Banking Workflows in India",
    summary:
      "Alvion Technologies is an India-based Appian development company in Jaipur offering an agile, cost-effective alternative to large Appian consulting firms. We provide experienced remote Appian developers on monthly contracts, full-cycle Appian outsourcing, and specialized Appian and Java integration services for banking, financial services, and insurance.",
    highlights: [
      "Remote Appian developers on flexible monthly contracts and dedicated offshore pods",
      "Affordable enterprise Appian delivery without large-consulting-firm overhead",
      "Deep Appian + Java / Spring Boot integration for core banking, ERP, and CRM systems",
      "Proven financial workflows across banking approvals, loan origination, and insurance claims",
    ],
    primaryLinks: [
      { label: "Appian Development Services", href: "/appian-development-services" },
      { label: "Hire Appian Developers", href: "/hire-appian-developers" },
      { label: "Banking Approval Case Study", href: "/banking-approval" },
      { label: "Loan Automation Case Study", href: "/loan-automation" },
    ],
  },
  {
    pillar: "AI",
    headline: "Enterprise AI Agents, CRM AI Integration & Document Processing",
    summary:
      "Alvion Technologies builds practical AI automation for existing businesses—connecting custom AI agents, RAG chatbots, and intelligent document processing directly into CRMs, ERPs, and Appian approval workflows.",
    highlights: [
      "Custom AI agents for enterprises with strict role-based access and audit trails",
      "Seamless AI integration into existing CRMs, ERPs, and Java/React applications",
      "Specialized Appian and generative AI orchestration for document processing and approvals",
      "Automated extraction and validation for invoices, loan files, and compliance documents",
    ],
    primaryLinks: [
      { label: "AI Development Services", href: "/ai-development-services" },
      { label: "AI Agent Development", href: "/ai-agent-development" },
      { label: "Intelligent Automation", href: "/services/intelligent-automation" },
      { label: "Digital Insurance Claims", href: "/digital-insurance-claims" },
    ],
  },
  {
    pillar: "Java & React",
    headline: "Offshore Full-Stack React, Spring Boot & React Native Engineering",
    summary:
      "From modernizing legacy Java and React applications to building scalable B2B SaaS platforms, Alvion Technologies provides offshore full-stack development teams in India with React, TypeScript, Spring Boot, and dedicated React Native mobile expertise.",
    highlights: [
      "React and Spring Boot full-stack architecture for high-concurrency B2B SaaS platforms",
      "Dedicated React Native developers building iOS and Android apps from a single codebase",
      "Incremental modernization of legacy Java backends and monolithic frontends",
      "Offshore full-stack pods in Jaipur with daily overlap for US, UK, EU, and APAC teams",
    ],
    primaryLinks: [
      { label: "React JS Development", href: "/reactjs-development" },
      { label: "React Native Development", href: "/react-native-development" },
      { label: "IT Staff Augmentation India", href: "/it-staff-augmentation" },
      { label: "Restaurant SaaS Case Study", href: "/restaurant-saas-application" },
    ],
  },
  {
    pillar: "Local & Industry-Specific",
    headline: "Jaipur & Rajasthan Business Automation, Custom CRM, Warehouse & Dealer Systems",
    summary:
      "Based in Jaipur, Rajasthan, Alvion Technologies helps distributors, manufacturers, retailers, and SMEs digitize manual operations—replacing Excel sheets with custom CRM, inventory management, warehouse management, and dealer management software.",
    highlights: [
      "Custom software development and business automation company in Jaipur, Rajasthan",
      "Custom inventory management and dealer management systems for distribution businesses",
      "End-to-end warehouse management software with real-time stock and dispatch tracking",
      "Custom CRM and ERP portals tailored for SMEs and regional multi-branch teams",
    ],
    primaryLinks: [
      { label: "Software Development Jaipur", href: "/custom-software-development-jaipur" },
      { label: "Business Process Automation", href: "/business-process-automation" },
      { label: "Warehouse Management System", href: "/warehouse-management-system" },
      { label: "Omnichannel Retail Case Study", href: "/omnichannel-retail-transformation" },
    ],
  },
];
