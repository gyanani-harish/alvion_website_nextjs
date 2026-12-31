import type { Metadata } from "next";
import CommercialLandingPage from "@/components/CommercialLandingPage";

export const metadata: Metadata = {
  title: "Appian Development Outsourcing Company in India",
  description:
    "Alvion Technologies is an Appian development outsourcing company in India offering Appian development services, BPM workflow automation, and Appian and AI integration services.",
  keywords: [
    "Appian development company in India",
    "Appian development outsourcing company",
    "Appian development outsourcing India",
    "Appian outsourcing company",
    "Enterprise low-code automation company",
    "Appian workflow automation for banking",
    "Appian development services",
    "Appian low-code development company",
    "Appian BPM development services",
    "Appian workflow automation services",
    "Appian implementation services",
    "Appian application modernization",
    "Appian integration services",
    "Appian application support and maintenance",
    "Appian AI automation solutions",
    "Appian process orchestration services",
    "Appian and AI integration services",
    "Appian and Java integration services",
    "Appian development company in Jaipur",
  ],
  alternates: {
    canonical: "/appian-development-services",
  },
};

export default function AppianDevelopmentServicesPage() {
  return (
    <CommercialLandingPage
      badge="Appian Development & Outsourcing"
      h1="Appian Development Company in India &amp; Outsourcing Partner"
      subtitle="End-to-end Appian development services, Appian BPM development services, and Appian and AI integration services delivered from Jaipur, India."
      serviceName="Appian Development Outsourcing Services"
      serviceDescription="Full-lifecycle Appian low-code development, BPM process orchestration, legacy modernization, and Appian and AI integration services."
      canonicalPath="/appian-development-services"
      overviewTitle="Enterprise Appian Development Outsourcing India"
      overviewParagraphs={[
        "As a specialized Appian development outsourcing company, Alvion Technologies helps enterprises and consulting partners design, build, modernize, and support mission-critical Appian applications without the overhead of large consulting firms.",
        "From Appian workflow automation services and Appian process orchestration services to complex Appian and Java integration services and Appian and AI integration services, our Jaipur engineering team delivers scalable, audit-ready low-code solutions.",
      ]}
      capabilities={[
        {
          title: "Appian Implementation & BPM",
          description:
            "Custom Appian case management, dynamic SAIL interfaces, Appian Records, and high-throughput BPM workflows tailored to your operations.",
        },
        {
          title: "Appian Application Modernization",
          description:
            "Migrate legacy lotus notes, spreadsheets, or monolithic systems onto modern Appian cloud or hybrid architectures.",
        },
        {
          title: "Appian & AI Integration Services",
          description:
            "Embed intelligent document processing, LLM summarization, and AI-driven routing directly inside your Appian processes.",
        },
      ]}
      approachSteps={[
        {
          title: "Process Discovery & Architecture",
          description:
            "Map existing manual bottlenecks, data models, and ERP/CRM touchpoints into a clean Appian target architecture.",
        },
        {
          title: "Iterative Low-Code Delivery",
          description:
            "Deliver working Appian interfaces and workflows in 2-week sprints with continuous stakeholder feedback.",
        },
        {
          title: "Enterprise Integration & Testing",
          description:
            "Connect Java microservices, REST APIs, and AI services with automated regression and performance testing.",
        },
        {
          title: "Application Support & Maintenance",
          description:
            "Provide ongoing Appian application support and maintenance, platform upgrades, and SLA-backed enhancements.",
        },
      ]}
      engagementModels={[
        {
          title: "Turnkey Appian Outsourcing",
          description:
            "Fixed-scope or milestone-based Appian implementation services from requirements through production rollout.",
        },
        {
          title: "Dedicated Offshore Pod",
          description:
            "A cross-functional Appian, Java, and QA pod operating as an extension of your internal IT organization.",
        },
        {
          title: "Support & Modernization Retainer",
          description:
            "Continuous Appian application support and maintenance, health checks, and incremental feature delivery.",
        },
      ]}
      caseStudies={[
        {
          title: "Enterprise GRC Automation Platform",
          href: "/enterprise-grc-automation-platform",
          summary:
            "Unified governance, risk, and compliance workflows with automated audit trails and reporting.",
        },
        {
          title: "Banking Approval Automation",
          href: "/banking-approval",
          summary:
            "Appian workflow automation for banking approvals, reducing turnaround times and manual handoffs.",
        },
        {
          title: "Case Management Solution",
          href: "/case-management",
          summary:
            "Centralized case intake, SLA tracking, and resolution workflows for enterprise service teams.",
        },
      ]}
      faqs={[
        {
          question: "How can I outsource my Appian development project?",
          answer:
            "You can outsource your Appian development project by partnering with a specialized offshore Appian development company like Alvion Technologies. Start with a discovery call to define scope, architecture, and timeline, then choose between a fixed-scope delivery model or a dedicated offshore Appian team.",
        },
        {
          question: "How long does it take to develop an Appian application?",
          answer:
            "A focused Appian workflow or MVP typically takes 4 to 8 weeks to launch, while complex enterprise-wide BPM or multi-system modernization programs generally take 3 to 6 months using iterative agile sprints.",
        },
        {
          question: "Can Appian integrate with existing ERP and CRM systems?",
          answer:
            "Yes. Appian integrates with SAP, Salesforce, Oracle, Microsoft Dynamics, and custom Java or REST/SOAP services using connected systems, integration objects, and API-driven orchestration.",
        },
      ]}
      ctaTitle="Outsource Your Appian Roadmap with Confidence"
      ctaDescription="Partner with Alvion Technologies for reliable Appian development services, Appian and AI integration, and long-term platform support."
    />
  );
}
