import type { Metadata } from "next";
import CommercialLandingPage from "@/components/CommercialLandingPage";

export const metadata: Metadata = {
  title: "Software Development Company in Jaipur | Custom Software",
  description:
    "Alvion Technologies is a software development company in Jaipur offering custom CRM/ERP, business automation, Appian, AI, Java, and React development.",
  keywords: [
    "Software development company in Jaipur",
    "Custom software development company in Jaipur",
    "Business automation company in Jaipur",
    "Custom business automation software Jaipur",
    "Appian development company in Jaipur",
    "AI development company in Jaipur",
    "Java development company in Jaipur",
    "React development company in Jaipur",
    "React Native development company in Jaipur",
    "Digital transformation services for SMEs",
    "Custom CRM development company",
    "Custom ERP development company",
  ],
  alternates: {
    canonical: "/custom-software-development-jaipur",
  },
};

export default function CustomSoftwareDevelopmentJaipurPage() {
  return (
    <CommercialLandingPage
      badge="Jaipur Technology Partner"
      h1="Software Development Company in Jaipur"
      subtitle="Partner with a Jaipur-based engineering team for custom CRM/ERP, business automation, Appian, AI, Java, React, and React Native development."
      serviceName="Custom Software Development in Jaipur"
      serviceDescription="Custom business software, CRM/ERP development, Excel-to-web digitalization, Appian, AI, Java, and React solutions in Jaipur, Rajasthan."
      canonicalPath="/custom-software-development-jaipur"
      overviewTitle="Local Face-to-Face Collaboration, Enterprise-Grade Engineering"
      overviewParagraphs={[
        "As a software development company in Jaipur, Alvion Technologies combines the accessibility of a local Rajasthan technology partner with enterprise engineering standards honed across global banking, insurance, and retail projects.",
        "Whether you are a Jaipur or Rajasthan business looking for custom CRM development, warehouse and dealer management software, or digital transformation services for SMEs—or an enterprise seeking an offshore engineering hub—we build software tailored to your exact operations.",
      ]}
      capabilities={[
        {
          title: "Custom CRM, ERP & Business Portals",
          description:
            "Replace manual registers and Excel sheets with custom business management software built around your workflows.",
        },
        {
          title: "Inventory, Warehouse & Dealer Systems",
          description:
            "Real-time stock, supplier, and distributor management software for manufacturing, wholesale, and retail businesses.",
        },
        {
          title: "Appian, AI & Full-Stack Engineering",
          description:
            "Enterprise Appian BPM, AI-powered custom software development, Java Spring Boot, React, and React Native apps.",
        },
      ]}
      approachSteps={[
        {
          title: "On-Site or Virtual Discovery",
          description:
            "Meet with our Jaipur team to map your current workflows, pain points, and commercial goals.",
        },
        {
          title: "Prototype & Architecture",
          description:
            "Validate screen mockups and data models early so stakeholders see exactly what is being built.",
        },
        {
          title: "Agile Build & Data Migration",
          description:
            "Develop your custom software in transparent sprints and cleanly migrate existing Excel or legacy data.",
        },
        {
          title: "Training & Long-Term Support",
          description:
            "Train your staff in Jaipur or remotely and provide ongoing maintenance as your business grows.",
        },
      ]}
      engagementModels={[
        {
          title: "Dedicated Team",
          description:
            "A dedicated Jaipur engineering team for continuous product evolution and multi-department digitalization.",
        },
        {
          title: "Staff Augmentation",
          description:
            "Expand your existing IT team with local or remote Appian, Java, React, and AI developers.",
        },
        {
          title: "Fixed-Scope Project",
          description:
            "Turnkey custom CRM, inventory, or business automation software delivered on a fixed budget and timeline.",
        },
      ]}
      caseStudies={[
        {
          title: "Warehouse Management System",
          href: "/warehouse-management-system",
          summary:
            "Custom warehouse and inventory management software built for operational accuracy.",
        },
        {
          title: "Landmaark Developer Platform",
          href: "/landmaark-developer",
          summary:
            "Custom real estate and developer operations platform.",
        },
        {
          title: "Unified Property Operations Platform",
          href: "/unified-property-operations-platform",
          summary:
            "Centralized digital operations, billing, and tenant management software.",
        },
      ]}
      faqs={[
        {
          question: "How much does custom CRM development cost in India?",
          answer:
            "Custom CRM development in India varies based on user roles, pipeline automation, ERP/accounting integrations, and AI features. A focused SME CRM can be built in 4–8 weeks, while enterprise multi-branch platforms are scoped by module.",
        },
        {
          question: "Do you work with SMEs and local businesses in Jaipur and Rajasthan?",
          answer:
            "Yes. Alvion Technologies works closely with businesses in Jaipur and across Rajasthan to digitize manual operations, replace Excel workflows, and build custom CRM, inventory, and dealer management software.",
        },
        {
          question: "What technologies does Alvion Technologies specialize in?",
          answer:
            "We specialize in Appian low-code development, AI-powered business automation, Java and Spring Boot, React.js/Next.js, and React Native mobile app development.",
        },
      ]}
      ctaTitle="Work with a Trusted Software Partner in Jaipur"
      ctaDescription="Visit or call Alvion Technologies in Jaipur to discuss your custom software or business automation project."
    />
  );
}
