export interface AeoFaqItem {
  category: "Appian" | "AI" | "Java" | "React" | "Business";
  question: string;
  answer: string;
  targetHref: string;
}

export const aeoFaqs: AeoFaqItem[] = [
  // Appian (6)
  {
    category: "Appian",
    question: "How much does it cost to hire an Appian developer in India?",
    answer:
      "Hiring an Appian developer in India typically costs significantly less than onshore rates while maintaining enterprise quality, with flexible monthly contract pricing based on developer seniority, Appian certification level, and engagement duration.",
    targetHref: "/hire-appian-developers",
  },
  {
    category: "Appian",
    question: "How can I outsource my Appian development project?",
    answer:
      "You can outsource your Appian development project by partnering with a specialized offshore Appian development company like Alvion Technologies. Start with a discovery call to define scope, architecture, and timeline, then choose between a fixed-scope delivery model or a dedicated offshore Appian team.",
    targetHref: "/appian-development-services",
  },
  {
    category: "Appian",
    question: "Which companies provide Appian developers on contract?",
    answer:
      "Alvion Technologies provides vetted, experienced Appian developers on flexible monthly contracts from Jaipur, India, supporting banking, insurance, retail, and enterprise automation teams worldwide through dedicated Appian staff augmentation services.",
    targetHref: "/appian-staff-augmentation",
  },
  {
    category: "Appian",
    question: "How long does it take to develop an Appian application?",
    answer:
      "A focused Appian workflow or MVP typically takes 4 to 8 weeks to launch, while complex enterprise-wide BPM or multi-system modernization programs generally take 3 to 6 months using iterative agile sprints.",
    targetHref: "/appian-development-services",
  },
  {
    category: "Appian",
    question: "Can Appian integrate with existing ERP and CRM systems?",
    answer:
      "Yes. Appian integrates with SAP, Salesforce, Oracle, Microsoft Dynamics, and custom REST/SOAP or Java services using connected systems, integration objects, and API-driven orchestration.",
    targetHref: "/appian-consulting",
  },
  {
    category: "Appian",
    question: "What is the difference between Appian and traditional development?",
    answer:
      "Appian accelerates workflow, case management, and UI delivery through visual low-code process orchestration and Data Fabric, whereas traditional development requires building orchestration, state management, and UI plumbing from scratch.",
    targetHref: "/appian-consulting",
  },

  // AI (5)
  {
    category: "AI",
    question: "How can AI automate my business processes?",
    answer:
      "AI automates business processes by reading unstructured documents, answering customer or employee queries, classifying incoming requests, and triggering next-step actions inside platforms like Appian, CRM, and ERP systems.",
    targetHref: "/ai-development-services",
  },
  {
    category: "AI",
    question: "How much does it cost to build a custom AI agent?",
    answer:
      "The cost to build a custom AI agent depends on the number of system integrations, retrieval data volume, and compliance guardrails required. A focused proof of concept typically takes 2–4 weeks, while production multi-system agents are scoped by sprint or milestone.",
    targetHref: "/ai-agent-development",
  },
  {
    category: "AI",
    question: "Can AI be integrated into existing business software?",
    answer:
      "Yes. Alvion Technologies integrates AI capabilities into existing Appian applications, Java/Spring Boot backends, React dashboards, and third-party CRMs via secure APIs without requiring a full system rewrite.",
    targetHref: "/ai-development-services",
  },
  {
    category: "AI",
    question: "How can AI reduce manual work in my company?",
    answer:
      "AI reduces manual work by automatically extracting data from PDFs and invoices, categorizing support or order emails, summarizing reports, and triggering approval workflows without manual data entry.",
    targetHref: "/business-process-automation",
  },
  {
    category: "AI",
    question: "How can I build an AI chatbot using my company data?",
    answer:
      "Using Retrieval-Augmented Generation (RAG), we index your approved documents, policies, and databases into a secure vector store so an AI chatbot answers questions accurately using only your verified company knowledge.",
    targetHref: "/ai-agent-development",
  },

  // Java (3)
  {
    category: "Java",
    question: "How much does it cost to hire Java developers in India?",
    answer:
      "Hiring Java developers in India offers substantial cost savings compared to onshore hiring, with monthly rates determined by experience level (mid-level vs. senior/architect), Spring Boot and microservices expertise, and engagement duration.",
    targetHref: "/services/development-and-implementation",
  },
  {
    category: "Java",
    question: "How can I modernize my legacy Java application?",
    answer:
      "Legacy Java application modernization typically follows a strangler-fig pattern: containerizing the existing app, extracting high-change modules into Spring Boot microservices, upgrading the JDK, and modernizing the frontend with React.",
    targetHref: "/services/development-and-implementation",
  },
  {
    category: "Java",
    question: "Why choose Spring Boot for enterprise applications?",
    answer:
      "Spring Boot provides production-ready defaults, embedded servers, strong security (Spring Security), mature database integration (Spring Data), and broad cloud compatibility, allowing teams to build scalable enterprise Java microservices much faster.",
    targetHref: "/services/development-and-implementation",
  },

  // React (3)
  {
    category: "React",
    question: "How much does React Native app development cost in India?",
    answer:
      "React Native app development in India is significantly more cost-effective than building separate native iOS and Android apps. Final cost depends on app complexity, third-party integrations, offline capabilities, and backend requirements.",
    targetHref: "/react-native-development",
  },
  {
    category: "React",
    question: "Can React Native build both Android and iOS applications?",
    answer:
      "Yes. React Native compiles to native UI components on both Android and iOS from a shared JavaScript/TypeScript codebase, typically reusing 80–90% of code across both platforms.",
    targetHref: "/react-native-development",
  },
  {
    category: "React",
    question: "How can I hire a dedicated React development team?",
    answer:
      "You can hire a dedicated React development team from Alvion Technologies by sharing your tech stack (React, Next.js, TypeScript) and sprint goals. We provide vetted developer profiles for direct interviews and onboard your team within 1–2 weeks.",
    targetHref: "/reactjs-development",
  },

  // Business (3)
  {
    category: "Business",
    question: "How can I replace Excel with custom business software?",
    answer:
      "Replacing Excel starts by mapping your spreadsheet formulas, user roles, and approval steps into a centralized database and web application. Alvion Technologies migrates your existing data into a secure React, Java, or Appian platform with automated reporting.",
    targetHref: "/business-process-automation",
  },
  {
    category: "Business",
    question: "How much does custom CRM development cost in India?",
    answer:
      "Custom CRM development in India varies based on user roles, pipeline automation, ERP/accounting integrations, and AI features. A focused SME CRM can be built in 4–8 weeks, while enterprise multi-branch platforms are scoped by module.",
    targetHref: "/custom-software-development-jaipur",
  },
  {
    category: "Business",
    question: "How can I automate my inventory and order management?",
    answer:
      "You can automate inventory and order management with custom software that syncs purchase orders, warehouse stock levels, dealer orders, and invoicing in real time, eliminating stockouts and manual reconciliation.",
    targetHref: "/business-process-automation",
  },
];
