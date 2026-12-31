import type { Metadata } from "next";
import CommercialLandingPage from "@/components/CommercialLandingPage";

export const metadata: Metadata = {
  title: "Hire Appian Developers in India | Certified Appian Team",
  description:
    "Hire Appian developers in India from Alvion Technologies. Scale with certified Appian developers, dedicated Appian development teams, and flexible contract models.",
  keywords: [
    "Hire Appian developers in India",
    "Hire Appian developers",
    "Hire certified Appian developers",
    "Dedicated Appian development team",
    "Appian developers on contract",
    "Hire offshore Appian developers in India",
    "Appian staff augmentation services",
    "Appian development company in Jaipur",
  ],
  alternates: {
    canonical: "/hire-appian-developers",
  },
};

export default function HireAppianDevelopersPage() {
  return (
    <CommercialLandingPage
      badge="Appian Talent & Dedicated Teams"
      h1="Hire Appian Developers in India"
      subtitle="Scale your enterprise low-code roadmap with certified Appian developers, architects, and QA engineers from Alvion Technologies in Jaipur, India."
      serviceName="Hire Appian Developers in India"
      serviceDescription="Dedicated offshore Appian developers, certified Appian engineers, and contract Appian teams for enterprise BPM, case management, and workflow automation."
      canonicalPath="/hire-appian-developers"
      overviewTitle="Why Hire Offshore Appian Developers in India from Alvion Technologies?"
      overviewParagraphs={[
        "Finding experienced Appian talent locally can be slow and expensive. Alvion Technologies makes it straightforward to hire Appian developers in India who integrate directly into your engineering workflows, sprint ceremonies, and time-zone overlap windows.",
        "Whether you need to hire certified Appian developers for a new BPM rollout, expand an existing Appian application modernization initiative, or engage Appian developers on contract for ongoing support, our Jaipur-based delivery center provides vetted specialists ready to contribute from week one.",
      ]}
      capabilities={[
        {
          title: "Appian BPM & Process Modeling",
          description:
            "End-to-end process modeling, SAIL interfaces, Appian Records, and decision rules built for high-volume enterprise workflows.",
        },
        {
          title: "Appian & Java / API Integrations",
          description:
            "Seamless Appian integration services connecting your low-code workflows with SAP, Salesforce, REST/SOAP APIs, and Java microservices.",
        },
        {
          title: "Appian & AI Automation",
          description:
            "Combine Appian process orchestration with AI document extraction, intelligent routing, and generative AI copilots.",
        },
      ]}
      approachSteps={[
        {
          title: "Skill & Domain Alignment",
          description:
            "Share your Appian version, integration stack, and sprint goals so we match you with developers experienced in your industry.",
        },
        {
          title: "Technical Screening & Onboarding",
          description:
            "Interview our shortlisted Appian engineers directly and onboard them into your Jira, Git, and Appian environments within days.",
        },
        {
          title: "Agile Sprint Delivery",
          description:
            "Developers work as part of your daily standups with transparent velocity tracking, code reviews, and automated testing.",
        },
        {
          title: "Ongoing Governance & Scale",
          description:
            "Scale your dedicated Appian development team up or down on a monthly contract as project phases evolve.",
        },
      ]}
      engagementModels={[
        {
          title: "Dedicated Appian Development Team",
          description:
            "Full-time Appian developers, lead architect, and QA engineer dedicated exclusively to your product roadmap.",
        },
        {
          title: "Appian Developers on Contract",
          description:
            "Flexible monthly contracts for individual senior or mid-level Appian developers to fill immediate skill gaps.",
        },
        {
          title: "Managed Appian Outsourcing",
          description:
            "End-to-end delivery ownership by Alvion Technologies with defined milestones, SLAs, and post-launch support.",
        },
      ]}
      caseStudies={[
        {
          title: "Banking Approval Workflow",
          href: "/banking-approval",
          summary:
            "Automated multi-stage banking approvals with role-based routing, SLA tracking, and audit visibility.",
        },
        {
          title: "Loan Automation Platform",
          href: "/loan-automation",
          summary:
            "Streamlined loan origination and underwriting workflows for faster turnaround and compliance.",
        },
        {
          title: "Digital Insurance Claims",
          href: "/digital-insurance-claims",
          summary:
            "End-to-end claims intake, triage, and settlement automation built for insurance operations.",
        },
      ]}
      faqs={[
        {
          question: "How much does it cost to hire an Appian developer in India?",
          answer:
            "Hiring an Appian developer in India typically costs significantly less than onshore rates while maintaining enterprise quality, with flexible monthly contract pricing based on developer seniority, certification level, and engagement duration.",
        },
        {
          question: "Which companies provide Appian developers on contract?",
          answer:
            "Alvion Technologies provides vetted, experienced Appian developers on flexible monthly contracts from Jaipur, India, supporting banking, insurance, retail, and enterprise automation teams worldwide.",
        },
        {
          question: "How quickly can I onboard a dedicated Appian development team?",
          answer:
            "Most clients interview and onboard individual Appian developers or a dedicated Appian squad within 1 to 2 weeks, depending on specific domain and integration requirements.",
        },
      ]}
      ctaTitle="Ready to Hire Certified Appian Developers?"
      ctaDescription="Tell us about your Appian roadmap and team requirements. We will share tailored developer profiles and engagement options."
    />
  );
}
