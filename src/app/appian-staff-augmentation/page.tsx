import type { Metadata } from "next";
import CommercialLandingPage from "@/components/CommercialLandingPage";

export const metadata: Metadata = {
  title: "Appian Staff Augmentation Services in India",
  description:
    "Flexible Appian staff augmentation services from Alvion Technologies. Add certified offshore Appian developers on monthly contracts to accelerate delivery.",
  keywords: [
    "Appian staff augmentation services",
    "Appian staff augmentation company",
    "Offshore Appian development company",
    "Appian developers on contract",
    "Hire offshore Appian developers in India",
    "Dedicated Appian development team",
    "IT staff augmentation India",
  ],
  alternates: {
    canonical: "/appian-staff-augmentation",
  },
};

export default function AppianStaffAugmentationPage() {
  return (
    <CommercialLandingPage
      badge="Appian Staff Augmentation"
      h1="Appian Staff Augmentation Services"
      subtitle="Bridge Appian skill gaps fast with pre-vetted, remote Appian developers on monthly contracts from a trusted Appian staff augmentation company in India."
      serviceName="Appian Staff Augmentation Services"
      serviceDescription="On-demand Appian staff augmentation services providing remote Appian developers, architects, and QA engineers on monthly contracts."
      canonicalPath="/appian-staff-augmentation"
      overviewTitle="Scale Your Engineering Capacity Without Recruitment Delays"
      overviewParagraphs={[
        "Enterprise Appian initiatives often stall when internal teams lack specialized SAIL, Records, integration, or upgrade expertise. Alvion Technologies acts as your Appian staff augmentation company, embedding experienced Appian engineers directly into your existing delivery pods.",
        "Our offshore Appian development company model gives you predictable monthly pricing, direct daily communication, and complementary Java, React, and AI engineering support whenever your Appian workflows require custom extensions.",
      ]}
      capabilities={[
        {
          title: "Senior & Mid-Level Appian Engineers",
          description:
            "Developers experienced in Appian process models, SAIL UI, expression rules, and Data Fabric / Records.",
        },
        {
          title: "Full-Stack Extension Support",
          description:
            "Pair Appian engineers with Java Spring Boot and React developers for custom plugins, portals, and APIs.",
        },
        {
          title: "Appian QA & Release Operations",
          description:
            "Dedicated Appian testers and deployment specialists to streamline CI/CD and regression cycles.",
        },
      ]}
      approachSteps={[
        {
          title: "Requirement Intake",
          description:
            "Define the exact Appian skill set, experience level, and overlap hours your project needs.",
        },
        {
          title: "Curated Shortlist in 48–72 Hours",
          description:
            "Review pre-vetted Appian developer profiles and conduct technical interviews with zero obligation.",
        },
        {
          title: "Direct Team Integration",
          description:
            "Selected engineers join your Slack/Teams, Jira, and repositories under your direct sprint management.",
        },
        {
          title: "Flexible Monthly Scaling",
          description:
            "Extend, swap, or scale up your augmented Appian capacity on simple monthly contract terms.",
        },
      ]}
      engagementModels={[
        {
          title: "Individual Contract Developers",
          description:
            "Add 1–2 Appian developers on contract to unblock critical sprint deliverables.",
        },
        {
          title: "Augmented Appian Pod",
          description:
            "Combine 3–5 Appian developers and a QA engineer working alongside your internal product owner.",
        },
        {
          title: "Consulting Partner Overflow",
          description:
            "White-label offshore Appian capacity for Appian consulting partners managing peak client demand.",
        },
      ]}
      caseStudies={[
        {
          title: "ReleaseOps Platform",
          href: "/releaseops",
          summary:
            "Streamlined release governance and deployment workflows for enterprise engineering teams.",
        },
        {
          title: "Regulatory Compliance Management",
          href: "/regulatory-compliance-management-system",
          summary:
            "Automated compliance tracking, policy attestations, and audit reporting workflows.",
        },
        {
          title: "InsurX Insurance Platform",
          href: "/insurx",
          summary:
            "Modernized policy and claims operations with scalable workflow automation.",
        },
      ]}
      faqs={[
        {
          question: "Which companies provide Appian developers on contract?",
          answer:
            "Alvion Technologies provides remote Appian developers on monthly contracts through dedicated Appian staff augmentation services, allowing enterprises and consulting partners to scale Appian capacity quickly from India.",
        },
        {
          question: "What is the difference between Appian staff augmentation and outsourcing?",
          answer:
            "In Appian staff augmentation, our developers join your existing team and follow your sprint management. In Appian outsourcing, Alvion Technologies takes end-to-end responsibility for architecture, delivery, and milestones.",
        },
        {
          question: "Can augmented Appian developers work in US, UK, or European time zones?",
          answer:
            "Yes. Our Jaipur-based Appian engineers provide flexible shift overlap for US, UK, European, and APAC teams to support daily standups and live collaboration.",
        },
      ]}
      ctaTitle="Need Appian Developers on Your Team This Month?"
      ctaDescription="Share your required Appian skills and timeline to receive vetted candidate profiles from Alvion Technologies."
    />
  );
}
