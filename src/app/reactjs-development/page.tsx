import type { Metadata } from "next";
import CommercialLandingPage from "@/components/CommercialLandingPage";

export const metadata: Metadata = {
  title: "React JS Development Company in India | React & Next.js",
  description:
    "Alvion Technologies is a React JS development company in India offering React TypeScript development services, SaaS dashboards, and dedicated React JS developers.",
  keywords: [
    "React JS development company",
    "React JS development company in India",
    "Hire React JS developers",
    "React web application development",
    "React TypeScript development services",
    "React frontend development company",
    "React dashboard development services",
    "React SaaS application development",
    "Offshore React development company",
    "React developer staff augmentation",
    "React and Java full-stack development",
    "React and Spring Boot development company",
    "React development company in Jaipur",
  ],
  alternates: {
    canonical: "/reactjs-development",
  },
};

export default function ReactJsDevelopmentPage() {
  return (
    <CommercialLandingPage
      badge="React.js, Next.js & TypeScript"
      h1="React JS Development Company in India"
      subtitle="Build fast, accessible SaaS platforms, enterprise dashboards, and modern web applications with a dedicated React JS development company."
      serviceName="React JS Development Services"
      serviceDescription="Custom React web application development, React TypeScript development services, SaaS dashboards, and dedicated React developers."
      canonicalPath="/reactjs-development"
      overviewTitle="Modern React & TypeScript Frontends Engineered for Conversion & Speed"
      overviewParagraphs={[
        "Users judge enterprise and SaaS products by their speed and clarity. As an offshore React development company based in Jaipur, India, Alvion Technologies builds responsive React and Next.js web applications backed by strict TypeScript typing and clean component architecture.",
        "From React dashboard development services and React SaaS application development to React and Java full-stack development, our frontend engineers deliver interfaces that scale smoothly as your product grows.",
      ]}
      capabilities={[
        {
          title: "React & Next.js Web Applications",
          description:
            "SEO-friendly, server-rendered and client-interactive web apps built with React, Next.js, and TypeScript.",
        },
        {
          title: "SaaS & Enterprise Dashboards",
          description:
            "Data-rich analytics, role-based portals, and Excel-to-web operational dashboards with crisp UX.",
        },
        {
          title: "React Developer Staff Augmentation",
          description:
            "Hire React JS developers on flexible monthly contracts to accelerate your frontend sprint velocity.",
        },
      ]}
      approachSteps={[
        {
          title: "UX & Component Architecture",
          description:
            "Translate wireframes or Figma designs into reusable, accessible design-system components.",
        },
        {
          title: "Type-Safe API Integration",
          description:
            "Connect cleanly to Java Spring Boot, Node.js, or Appian APIs with predictable state management.",
        },
        {
          title: "Performance & SEO Optimization",
          description:
            "Optimize Core Web Vitals, bundle splitting, metadata, and structured data.",
        },
        {
          title: "QA & Continuous Delivery",
          description:
            "Cross-browser testing, automated linting/typechecks, and smooth production releases.",
        },
      ]}
      engagementModels={[
        {
          title: "Dedicated Team",
          description:
            "Dedicated React, TypeScript, and backend engineers owning your web application roadmap.",
        },
        {
          title: "Staff Augmentation",
          description:
            "Embed vetted React JS developers directly into your product engineering team.",
        },
        {
          title: "Fixed-Scope Project",
          description:
            "End-to-end SaaS MVP, customer portal, or dashboard build on an agreed milestone schedule.",
        },
      ]}
      caseStudies={[
        {
          title: "Restaurant SaaS Application",
          href: "/restaurant-saas-application",
          summary:
            "Modern web SaaS interface for multi-location restaurant operations and analytics.",
        },
        {
          title: "Smart Property Management Platform",
          href: "/smart-property-management-platform",
          summary:
            "Interactive property, tenant, and operations management web application.",
        },
        {
          title: "Retail Transformation Services",
          href: "/services/retail",
          summary:
            "Customer-facing commerce and internal operations dashboards for retail brands.",
        },
      ]}
      faqs={[
        {
          question: "How can I hire a dedicated React development team?",
          answer:
            "You can hire a dedicated React development team from Alvion Technologies by sharing your tech stack (React, Next.js, TypeScript) and sprint goals. We provide vetted developer profiles for direct interviews and onboard your team within 1–2 weeks.",
        },
        {
          question: "Do you provide React TypeScript development services?",
          answer:
            "Yes. TypeScript is our standard for React and Next.js projects, ensuring safer refactoring, clear API contracts, and fewer runtime bugs.",
        },
        {
          question: "Can your React team work alongside our Java or Appian backend?",
          answer:
            "Yes. We regularly deliver React and Java full-stack development as well as custom React portals that integrate with Appian workflows via REST APIs.",
        },
      ]}
      ctaTitle="Build Your Next React Web Application"
      ctaDescription="Partner with Alvion Technologies to hire React JS developers or launch a scalable SaaS frontend."
    />
  );
}
