import type { Metadata } from "next";
import CommercialLandingPage from "@/components/CommercialLandingPage";

export const metadata: Metadata = {
  title: "AI Agent Development Services | Agentic AI Solutions",
  description:
    "Alvion Technologies offers AI agent development services, agentic AI workflows, RAG chatbots, and custom AI solutions for enterprises in India and worldwide.",
  keywords: [
    "AI agent development services",
    "AI agent development company",
    "Agentic AI development services",
    "AI chatbot development services",
    "RAG application development services",
    "Generative AI development services",
    "AI-powered CRM development",
    "AI development company in India",
  ],
  alternates: {
    canonical: "/ai-agent-development",
  },
};

export default function AiAgentDevelopmentPage() {
  return (
    <CommercialLandingPage
      badge="Agentic AI & RAG Systems"
      h1="AI Agent Development Services"
      subtitle="Build autonomous, guardrailed AI agents and RAG-powered copilots that execute multi-step workflows across your CRM, ERP, and Appian systems."
      serviceName="AI Agent Development Services"
      serviceDescription="Custom AI agent development services, agentic AI workflows, enterprise RAG chatbots, and tool-calling automation."
      canonicalPath="/ai-agent-development"
      overviewTitle="From Static Chatbots to Action-Taking Enterprise AI Agents"
      overviewParagraphs={[
        "Modern businesses need more than basic Q&A bots. With AI agent development services from Alvion Technologies, your AI systems can retrieve verified company knowledge, call internal APIs, update CRM records, and trigger Appian approval workflows.",
        "Our Jaipur engineering team designs agentic AI development services with strict access controls, human-in-the-loop checkpoints, and measurable accuracy benchmarks so every automated action is auditable and reliable.",
      ]}
      capabilities={[
        {
          title: "Multi-Step Agentic Workflows",
          description:
            "AI agents that plan, query databases, invoke REST APIs, and route exceptions to human reviewers.",
        },
        {
          title: "RAG Knowledge Copilots",
          description:
            "Retrieval-Augmented Generation chatbots grounded in your SOPs, contracts, product catalogs, and tickets.",
        },
        {
          title: "AI-Powered CRM & Appian Agents",
          description:
            "Embed AI agents directly inside CRM pipelines and Appian case management for lead triage, summarization, and drafting.",
        },
      ]}
      approachSteps={[
        {
          title: "Task & Tool Mapping",
          description:
            "Define the exact decisions, APIs, and data sources the AI agent is authorized to access.",
        },
        {
          title: "RAG & Prompt Engineering",
          description:
            "Build chunking, vector indexing, and evaluation datasets to minimize hallucinations.",
        },
        {
          title: "Guardrails & Human-in-the-Loop",
          description:
            "Add confidence thresholds, approval gates, and full action logging for compliance.",
        },
        {
          title: "Production Deployment & Eval",
          description:
            "Deploy with latency monitoring, cost controls, and continuous accuracy evaluation.",
        },
      ]}
      engagementModels={[
        {
          title: "Dedicated Team",
          description:
            "Full-time AI, Python, and full-stack engineers dedicated to your agentic AI product roadmap.",
        },
        {
          title: "Staff Augmentation",
          description:
            "Embed experienced LLM, RAG, and integration engineers directly into your existing product team.",
        },
        {
          title: "Fixed-Scope Project",
          description:
            "Rapid 3–6 week AI agent PoC or production chatbot build with defined deliverables.",
        },
      ]}
      caseStudies={[
        {
          title: "Intelligent Automation Services",
          href: "/services/intelligent-automation",
          summary:
            "AI-assisted workflow orchestration and operational automation across regulated industries.",
        },
        {
          title: "Banking Services & SmartLoan 360",
          href: "/services/banking/smartloan-360",
          summary:
            "Faster loan origination, document triage, and customer onboarding for banking teams.",
        },
        {
          title: "Digital Insurance Claims",
          href: "/digital-insurance-claims",
          summary:
            "Automated claims intake, document review, and settlement routing.",
        },
      ]}
      faqs={[
        {
          question: "How much does it cost to build a custom AI agent?",
          answer:
            "The cost to build a custom AI agent depends on the number of system integrations, retrieval data volume, and compliance guardrails required. A focused PoC typically takes 2–4 weeks, while production multi-system agents are scoped by sprint or milestone.",
        },
        {
          question: "How can I build an AI chatbot using my company data?",
          answer:
            "We use Retrieval-Augmented Generation (RAG) to index your approved company documents and databases into a secure vector store, ensuring the chatbot answers using only your verified internal knowledge.",
        },
        {
          question: "Can AI agents integrate with my existing CRM or Appian workflows?",
          answer:
            "Yes. Our AI agents connect via secure REST APIs and webhooks to CRMs, ERPs, Java backends, and Appian process models to read context and trigger workflow updates.",
        },
      ]}
      ctaTitle="Launch Your Custom AI Agent Safely"
      ctaDescription="Talk to Alvion Technologies about building a proof of concept or production AI agent for your business."
    />
  );
}
