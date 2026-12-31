import type { Metadata } from "next";
import CommercialLandingPage from "@/components/CommercialLandingPage";

export const metadata: Metadata = {
  title: "AI Business Process Automation Company",
  description:
    "Alvion Technologies is an AI business process automation company in India helping enterprises and SMEs replace manual workflows, Excel sheets, and disconnected systems.",
  keywords: [
    "AI business process automation company",
    "Business process automation company",
    "AI-powered business process automation",
    "Business process digitalization services",
    "Custom CRM development company",
    "Custom ERP development company",
    "Business management software development",
    "Excel to web application development",
    "Manual process automation solutions",
    "Custom inventory management software",
    "AI-powered inventory management software",
    "Supplier management software development",
    "Warehouse management software development",
    "Dealer management system development",
    "Business automation company in Jaipur",
    "Custom software development company in Jaipur",
    "Digital transformation services for SMEs",
  ],
  alternates: {
    canonical: "/business-process-automation",
  },
};

export default function BusinessProcessAutomationPage() {
  return (
    <CommercialLandingPage
      badge="Business Process Automation & Digitalization"
      h1="AI Business Process Automation Company"
      subtitle="Eliminate manual bottlenecks, replace fragile spreadsheets, and automate end-to-end operations with AI-powered business process automation."
      serviceName="AI Business Process Automation Services"
      serviceDescription="Business process automation, Excel to web application development, custom CRM/ERP, and warehouse and inventory management software."
      canonicalPath="/business-process-automation"
      overviewTitle="Transform Manual Operations into Automated Digital Workflows"
      overviewParagraphs={[
        "Growing businesses lose hours every week to manual data entry, disconnected Excel trackers, and email-based approvals. As an AI business process automation company, Alvion Technologies designs custom software and intelligent workflows that connect your sales, inventory, finance, and operations teams.",
        "Whether you are an enterprise orchestrating complex approvals in Appian or an SME looking for business process digitalization services in Jaipur and across India, we build practical, ROI-focused automation tailored to how your team actually works.",
      ]}
      capabilities={[
        {
          title: "Excel to Web Application Development",
          description:
            "Convert complex spreadsheets into secure, multi-user web applications with role-based access, validations, and live dashboards.",
        },
        {
          title: "Inventory, Warehouse & Dealer Systems",
          description:
            "Custom inventory management software, warehouse management software development, and dealer management systems with real-time stock visibility.",
        },
        {
          title: "AI Workflow & Document Automation",
          description:
            "Automate invoice extraction, order processing, and approval routing using AI agents and intelligent document processing.",
        },
      ]}
      approachSteps={[
        {
          title: "Operational Audit",
          description:
            "Shadow key workflows to identify repetitive manual tasks, spreadsheet dependencies, and approval delays.",
        },
        {
          title: "Workflow & Data Design",
          description:
            "Design clean data schemas, automated triggers, and intuitive dashboards tailored to your staff.",
        },
        {
          title: "Rapid Build & AI Integration",
          description:
            "Develop using Appian, React, Java Spring Boot, and AI APIs to deliver measurable efficiency gains fast.",
        },
        {
          title: "Rollout, Training & Support",
          description:
            "Migrate historical data, train your team, and provide ongoing enhancements as your business scales.",
        },
      ]}
      engagementModels={[
        {
          title: "Workflow Automation Sprint",
          description:
            "Targeted 4–6 week engagement to automate one high-impact process such as order intake or invoice approvals.",
        },
        {
          title: "Custom Business Software Build",
          description:
            "End-to-end development of custom CRM, ERP, supplier management, or warehouse management software.",
        },
        {
          title: "Dedicated Automation Partner",
          description:
            "Continuous digitalization roadmap for SMEs and enterprises modernizing operations department by department.",
        },
      ]}
      caseStudies={[
        {
          title: "Warehouse Management System",
          href: "/warehouse-management-system",
          summary:
            "End-to-end warehouse operations, stock tracking, and dispatch automation for distribution teams.",
        },
        {
          title: "Omnichannel Retail Transformation",
          href: "/omnichannel-retail-transformation",
          summary:
            "Unified order, inventory, and customer workflows across online and offline retail channels.",
        },
        {
          title: "Smart Grocery Operations",
          href: "/smart-grocery-operations",
          summary:
            "Real-time inventory, supplier coordination, and fulfillment automation for high-velocity retail.",
        },
      ]}
      faqs={[
        {
          question: "How can AI reduce manual work in my company?",
          answer:
            "AI reduces manual work by automatically extracting data from PDFs and invoices, categorizing support or order emails, summarizing reports, and triggering approval workflows without human data entry.",
        },
        {
          question: "How can I replace Excel with custom business software?",
          answer:
            "Replacing Excel starts by mapping your spreadsheet formulas, user roles, and approval steps into a centralized database and web application. Alvion Technologies migrates your existing data into a secure React, Java, or Appian platform with automated reporting.",
        },
        {
          question: "How can I automate my inventory and order management?",
          answer:
            "You can automate inventory and order management with custom software that syncs purchase orders, warehouse stock levels, dealer orders, and invoicing in real time, eliminating stockouts and manual reconciliation.",
        },
      ]}
      ctaTitle="Ready to Automate Your Business Processes?"
      ctaDescription="Book a process discovery session with Alvion Technologies to identify quick-win automation opportunities."
    />
  );
}
