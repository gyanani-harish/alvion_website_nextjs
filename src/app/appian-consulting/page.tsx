import type { Metadata } from "next";
import CommercialLandingPage from "@/components/CommercialLandingPage";

export const metadata: Metadata = {
  title: "Appian Consulting Services | Enterprise Low-Code Architecture",
  description:
    "Alvion Technologies delivers Appian consulting services, enterprise low-code automation architecture, BPM roadmaps, and Appian integration services in India.",
  keywords: [
    "Appian consulting services",
    "Enterprise low-code automation company",
    "Appian BPM development services",
    "Appian application modernization",
    "Appian integration services",
    "Appian workflow automation for banking",
    "Appian development company in India",
  ],
  alternates: {
    canonical: "/appian-consulting",
  },
};

export default function AppianConsultingPage() {
  return (
    <CommercialLandingPage
      badge="Appian Strategy & Architecture"
      h1="Appian Consulting Services"
      subtitle="Align your enterprise low-code roadmap, Data Fabric architecture, and BPM modernization strategy with experienced Appian consultants."
      serviceName="Appian Consulting Services"
      serviceDescription="Strategic Appian consulting services covering process discovery, low-code architecture, legacy modernization, and enterprise ERP/CRM integration."
      canonicalPath="/appian-consulting"
      overviewTitle="Strategic Appian Consulting Without Large-Firm Overhead"
      overviewParagraphs={[
        "Successful Appian programs depend on clean Data Fabric modeling, modular SAIL design, and well-governed integrations before a single process model is deployed. Alvion Technologies provides senior Appian consulting services to help enterprises and mid-market organizations architect scalable solutions.",
        "Whether you are evaluating Appian versus traditional custom development, planning an Appian application modernization roadmap, or connecting Appian with banking, ERP, and CRM platforms, our consultants deliver practical, implementation-ready blueprints.",
      ]}
      capabilities={[
        {
          title: "Appian Architecture & Data Fabric",
          description:
            "Design synced Records, scalable process models, and reusable SAIL UI libraries built for long-term maintainability.",
        },
        {
          title: "ERP, CRM & Legacy Integration",
          description:
            "Architect reliable Appian integration services across SAP, Salesforce, Oracle, and custom Java Spring Boot microservices.",
        },
        {
          title: "Health Checks & Modernization",
          description:
            "Audit existing Appian environments for performance bottlenecks, upgrade readiness, and technical debt reduction.",
        },
      ]}
      approachSteps={[
        {
          title: "Current-State Assessment",
          description:
            "Review existing workflows, system dependencies, compliance requirements, and licensing utilization.",
        },
        {
          title: "Target Architecture Blueprint",
          description:
            "Define Data Fabric schemas, integration patterns, security roles, and release governance.",
        },
        {
          title: "Pilot & Value Validation",
          description:
            "Deliver a high-impact pilot workflow to validate ROI, user adoption, and performance benchmarks.",
        },
        {
          title: "Center of Excellence Enablement",
          description:
            "Establish coding standards, CI/CD pipelines, and team handover or ongoing delivery support.",
        },
      ]}
      engagementModels={[
        {
          title: "Dedicated Team",
          description:
            "Appian architects and developers embedded with your product owners for multi-quarter transformation.",
        },
        {
          title: "Staff Augmentation",
          description:
            "Add principal Appian consultants to guide your internal delivery squads on architecture and reviews.",
        },
        {
          title: "Fixed-Scope Project",
          description:
            "Time-boxed architecture audit, modernization roadmap, or pilot Appian implementation.",
        },
      ]}
      caseStudies={[
        {
          title: "Banking Approval Workflow",
          href: "/banking-approval",
          summary:
            "Appian workflow automation for banking approvals with role-based routing and audit trails.",
        },
        {
          title: "Intelligent Automation Services",
          href: "/services/intelligent-automation",
          summary:
            "Combining Appian orchestration, AI, and unified data management across enterprise operations.",
        },
        {
          title: "Enterprise GRC Automation Platform",
          href: "/enterprise-grc-automation-platform",
          summary:
            "Centralized governance, risk, and compliance workflows built for regulatory visibility.",
        },
      ]}
      faqs={[
        {
          question: "Can Appian integrate with existing ERP and CRM systems?",
          answer:
            "Yes. Appian integrates with SAP, Salesforce, Oracle, Microsoft Dynamics, and custom REST/SOAP or Java services using connected systems and integration objects.",
        },
        {
          question: "What is the difference between Appian and traditional development?",
          answer:
            "Appian accelerates workflow, case management, and UI delivery through visual low-code process orchestration and Data Fabric, whereas traditional development requires building orchestration, state management, and UI plumbing from scratch.",
        },
        {
          question: "When should an enterprise engage Appian consulting services?",
          answer:
            "Engage Appian consulting services before launching a new BPM program, when migrating legacy systems, or when existing Appian applications experience performance or maintainability challenges.",
        },
      ]}
      ctaTitle="Plan Your Appian Architecture with Confidence"
      ctaDescription="Schedule an Appian consulting session with Alvion Technologies to review your roadmap or audit an existing environment."
    />
  );
}
