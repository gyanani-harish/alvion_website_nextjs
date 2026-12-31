import type { Metadata } from "next";
import CommercialLandingPage from "@/components/CommercialLandingPage";

export const metadata: Metadata = {
  title: "IT Staff Augmentation India | Dedicated Offshore Teams",
  description:
    "IT staff augmentation India services from Alvion Technologies. Hire dedicated offshore developers in Appian, AI, Java, Spring Boot, React, and React Native.",
  keywords: [
    "IT staff augmentation India",
    "Dedicated offshore development team India",
    "Appian staff augmentation services",
    "Java staff augmentation services",
    "React developer staff augmentation",
    "Hire Appian developers in India",
    "Hire Java developers in India",
    "Hire React JS developers",
  ],
  alternates: {
    canonical: "/it-staff-augmentation",
  },
};

export default function ItStaffAugmentationPage() {
  return (
    <CommercialLandingPage
      badge="Global Engineering Capacity"
      h1="IT Staff Augmentation India"
      subtitle="Expand your engineering velocity with a dedicated offshore development team in India across Appian, AI, Java, React, and React Native."
      serviceName="IT Staff Augmentation Services in India"
      serviceDescription="Dedicated offshore engineering teams and contract developers in Appian, AI, Java Spring Boot, React, and React Native."
      canonicalPath="/it-staff-augmentation"
      overviewTitle="On-Demand Engineering Talent That Works Like Your Own Team"
      overviewParagraphs={[
        "Hiring specialized software engineers locally takes months of recruiting and high fixed overhead. Through IT staff augmentation India services from Alvion Technologies, you gain immediate access to vetted engineers in Jaipur who integrate directly into your workflows.",
        "Unlike generalist staffing agencies, we specialize in Appian low-code, AI automation, Java Spring Boot, React, and React Native—giving you engineers backed by real internal delivery leadership.",
      ]}
      capabilities={[
        {
          title: "Appian & Low-Code Specialists",
          description:
            "Certified Appian developers, SAIL UI engineers, and Appian QA specialists ready for sprint delivery.",
        },
        {
          title: "Java, Spring Boot & AI Engineers",
          description:
            "Backend engineers experienced in microservices, REST APIs, RAG applications, and AI integrations.",
        },
        {
          title: "React & React Native Developers",
          description:
            "Frontend and mobile developers building TypeScript web apps, SaaS dashboards, and cross-platform mobile apps.",
        },
      ]}
      approachSteps={[
        {
          title: "Role & Stack Specification",
          description:
            "Share your required tech stack, seniority, team culture, and time-zone overlap preferences.",
        },
        {
          title: "Vetted Candidate Interviews",
          description:
            "Interview pre-screened engineers from our Jaipur talent bench within 48–72 hours.",
        },
        {
          title: "Seamless Onboarding",
          description:
            "Developers join your Slack/Teams, Jira, GitHub, and daily standups with zero administrative friction.",
        },
        {
          title: "Retention & Flexible Scaling",
          description:
            "Simple monthly billing with the freedom to scale your dedicated offshore development team as priorities shift.",
        },
      ]}
      engagementModels={[
        {
          title: "Dedicated Team",
          description:
            "A full cross-functional offshore pod (tech lead, developers, QA) dedicated exclusively to your company.",
        },
        {
          title: "Staff Augmentation",
          description:
            "Individual contract developers embedded directly into your existing engineering squads.",
        },
        {
          title: "Fixed-Scope Project",
          description:
            "Transition specific modules or backlogs to a milestone-driven delivery team whenever needed.",
        },
      ]}
      caseStudies={[
        {
          title: "ReleaseOps Platform",
          href: "/releaseops",
          summary:
            "Enterprise release governance and engineering workflow automation.",
        },
        {
          title: "Healthcare Workflow Automation",
          href: "/services/healthcare/healthcare-workflow-automation",
          summary:
            "Scalable workflow automation built for regulated healthcare operations.",
        },
        {
          title: "InsurX Insurance Platform",
          href: "/insurx",
          summary:
            "Modernized insurance policy and claims platform delivered with agile engineering.",
        },
      ]}
      faqs={[
        {
          question: "How quickly can I build a dedicated offshore development team in India?",
          answer:
            "Most clients interview shortlisted candidates within 48–72 hours and onboard individual developers or a dedicated offshore development team within 1 to 2 weeks.",
        },
        {
          question: "Which technologies are covered under your IT staff augmentation services?",
          answer:
            "Our core staff augmentation bench covers Appian low-code, AI/LLM engineering, Java and Spring Boot, React.js/Next.js, React Native, and QA automation.",
        },
        {
          question: "Who manages the augmented developers day-to-day?",
          answer:
            "You retain full day-to-day sprint and backlog control—our developers attend your standups and commit directly to your repositories, while Alvion handles HR, payroll, and retention.",
        },
      ]}
      ctaTitle="Scale Your Engineering Team from India"
      ctaDescription="Tell us which roles you need to fill and we will share matching developer profiles from Alvion Technologies."
    />
  );
}
