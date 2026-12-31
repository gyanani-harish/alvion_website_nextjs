import type { Metadata } from "next";
import CommercialLandingPage from "@/components/CommercialLandingPage";

export const metadata: Metadata = {
  title: "React Native Development Company in India | Mobile Apps",
  description:
    "Alvion Technologies is a React Native development company in India offering cross-platform iOS & Android app development and dedicated React Native developers.",
  keywords: [
    "React Native development company",
    "React Native development company in India",
    "Hire React Native developers",
    "React Native app development services",
    "Cross-platform mobile app development",
    "React Native and Java development company",
    "React Native development company in Jaipur",
  ],
  alternates: {
    canonical: "/react-native-development",
  },
};

export default function ReactNativeDevelopmentPage() {
  return (
    <CommercialLandingPage
      badge="Cross-Platform Mobile Engineering"
      h1="React Native Development Company in India"
      subtitle="Launch high-performing iOS and Android apps from a single codebase with experienced React Native developers in Jaipur, India."
      serviceName="React Native App Development Services"
      serviceDescription="Cross-platform mobile app development for iOS and Android, React Native UI/UX, API integration, and dedicated React Native developers."
      canonicalPath="/react-native-development"
      overviewTitle="Cross-Platform Mobile Apps Without Compromising Native Feel"
      overviewParagraphs={[
        "Building and maintaining separate iOS and Android codebases doubles engineering effort. As a React Native development company in India, Alvion Technologies helps startups and enterprises ship polished cross-platform mobile apps faster and more cost-effectively.",
        "Whether you need consumer commerce apps, field-force and warehouse mobility tools, or React Native and Java development company expertise for full-stack mobile platforms, our team handles design, development, and app store deployment.",
      ]}
      capabilities={[
        {
          title: "iOS & Android from One Codebase",
          description:
            "Build responsive, native-feeling mobile experiences with React Native, TypeScript, and modern navigation.",
        },
        {
          title: "Offline Sync, Maps & Push Notifications",
          description:
            "Support field operations, barcode scanning, geolocation, biometric auth, and real-time notifications.",
        },
        {
          title: "Backend & App Store Delivery",
          description:
            "Integrate with Java Spring Boot, Node.js, or Appian backends and manage TestFlight, Play Console, and OTA updates.",
        },
      ]}
      approachSteps={[
        {
          title: "Mobile UX & Architecture",
          description:
            "Design mobile-first flows, offline caching strategies, and native module requirements.",
        },
        {
          title: "Iterative Cross-Platform Build",
          description:
            "Deliver testable iOS and Android builds every sprint for real-device stakeholder review.",
        },
        {
          title: "Device & Performance Testing",
          description:
            "Verify frame rates, memory usage, and network resilience across Android and iOS devices.",
        },
        {
          title: "Store Submission & Maintenance",
          description:
            "Handle Apple App Store and Google Play Store releases plus ongoing OS compatibility updates.",
        },
      ]}
      engagementModels={[
        {
          title: "Dedicated Team",
          description:
            "Dedicated React Native, backend, and mobile QA engineers focused on your mobile product.",
        },
        {
          title: "Staff Augmentation",
          description:
            "Hire React Native developers on monthly contract to accelerate your mobile roadmap.",
        },
        {
          title: "Fixed-Scope Project",
          description:
            "Complete mobile app MVP or v1.0 release with clear milestones and store launch support.",
        },
      ]}
      caseStudies={[
        {
          title: "Smart Grocery Operations",
          href: "/smart-grocery-operations",
          summary:
            "Mobile-enabled grocery ordering, picking, and delivery operations.",
        },
        {
          title: "Consumer Electronics Brand",
          href: "/consumer-electronics-brand",
          summary:
            "Digital commerce and customer engagement experiences for a consumer brand.",
        },
        {
          title: "Cosmetics E-Commerce",
          href: "/cosmetics-ecommerce",
          summary:
            "High-conversion mobile-first shopping and loyalty experience.",
        },
      ]}
      faqs={[
        {
          question: "How much does React Native app development cost in India?",
          answer:
            "React Native app development in India is significantly more cost-effective than building separate native iOS and Android apps. Final cost depends on app complexity, third-party integrations, offline capabilities, and backend requirements.",
        },
        {
          question: "Can React Native build both Android and iOS applications?",
          answer:
            "Yes. React Native compiles to native UI components on both Android and iOS from a shared JavaScript/TypeScript codebase, typically reusing 80–90% of code across both platforms.",
        },
        {
          question: "Can I hire dedicated React Native developers from Alvion Technologies?",
          answer:
            "Yes. You can hire React Native developers on flexible monthly contracts or engage a full mobile + backend squad from our Jaipur office.",
        },
      ]}
      ctaTitle="Launch Your iOS & Android App Faster"
      ctaDescription="Talk to Alvion Technologies about hiring React Native developers or building your mobile application."
    />
  );
}
