import Link from "next/link";
import Footer from "@/components/Footer";
import FaqSection, { FaqItem } from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";

export interface ServiceCard {
  title: string;
  description: string;
}

export interface CaseStudyLink {
  title: string;
  href: string;
  summary: string;
}

export interface CommercialPageProps {
  badge: string;
  h1: string;
  subtitle: string;
  serviceName: string;
  serviceDescription: string;
  canonicalPath: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  capabilities: ServiceCard[];
  approachSteps: ServiceCard[];
  engagementModels: ServiceCard[];
  caseStudies: CaseStudyLink[];
  faqs: FaqItem[];
  ctaTitle: string;
  ctaDescription: string;
}

/**
 * Shared server-rendered template for commercial SEO, AEO, and GEO landing pages.
 */
export default function CommercialLandingPage({
  badge,
  h1,
  subtitle,
  serviceName,
  serviceDescription,
  canonicalPath,
  overviewTitle,
  overviewParagraphs,
  capabilities,
  approachSteps,
  engagementModels,
  caseStudies,
  faqs,
  ctaTitle,
  ctaDescription,
}: CommercialPageProps) {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    description: serviceDescription,
    url: `https://alviontechnologies.com${canonicalPath}`,
    provider: {
      "@type": "Organization",
      name: "Alvion Technologies",
      url: "https://alviontechnologies.com",
    },
    areaServed: ["India", "United States", "United Kingdom", "Global"],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <main className="bg-white pt-20">
        {/* HERO */}
        <section className="relative w-full bg-[#1a1f3c] py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d142b] via-[#1a1f3c] to-[#1e3a8a]/60" />
          <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold uppercase tracking-wider mb-5">
              {badge}
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-5">
              {h1}
            </h1>
            <p className="text-zinc-200 text-base md:text-lg max-w-3xl leading-relaxed mb-8">
              {subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="px-8 py-3.5 bg-[#1c5fba] hover:bg-blue-600 text-white font-bold rounded-full transition-colors text-sm uppercase tracking-wide"
              >
                Schedule a Consultation
              </Link>
              <Link
                href="/services"
                className="px-8 py-3.5 border border-white/30 hover:border-white text-white font-semibold rounded-full transition-colors text-sm uppercase tracking-wide"
              >
                Explore All Services
              </Link>
            </div>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <div className="bg-[#f8f9fc] py-16">
          <div className="max-w-5xl mx-auto px-6 md:px-12 space-y-16">
            {/* Overview */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a233a] mb-5">
                {overviewTitle}
              </h2>
              <div className="space-y-4">
                {overviewParagraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-zinc-600 text-[15px] md:text-base leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>

            {/* Core Capabilities */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a233a] mb-6">
                Core Services &amp; Capabilities
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {capabilities.map((item) => (
                  <div
                    key={item.title}
                    className="bg-white border border-gray-100 rounded-[12px] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
                  >
                    <h3 className="text-[17px] md:text-lg font-bold text-[#1a233a] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm md:text-[15px] text-zinc-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Implementation Approach */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a233a] mb-6">
                Implementation Approach
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {approachSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className="bg-white border border-gray-100 rounded-[12px] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1c5fba]">
                      Step {index + 1}
                    </span>
                    <h3 className="text-lg font-bold text-[#1a233a] mt-1 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm md:text-[15px] text-zinc-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Engagement Models */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a233a] mb-6">
                Flexible Engagement Models
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {engagementModels.map((model) => (
                  <div
                    key={model.title}
                    className="bg-white border border-gray-100 rounded-[12px] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
                  >
                    <h3 className="text-[17px] md:text-lg font-bold text-[#1a233a] mb-3">
                      {model.title}
                    </h3>
                    <p className="text-sm md:text-[15px] text-zinc-600 leading-relaxed">
                      {model.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Relevant Case Studies */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a233a] mb-6">
                Relevant Case Studies &amp; Solutions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {caseStudies.map((cs) => (
                  <Link
                    key={cs.href}
                    href={cs.href}
                    className="block bg-white border border-gray-100 hover:border-blue-500/40 rounded-[12px] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-all"
                  >
                    <h3 className="text-[17px] font-bold text-[#1c5fba] mb-2">
                      {cs.title}
                    </h3>
                    <p className="text-sm text-zinc-600 leading-relaxed">
                      {cs.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </section>

            {/* AEO FAQs */}
            <FaqSection faqs={faqs} />

            {/* CTA */}
            <section className="bg-[#1a1f3c] text-white rounded-[16px] p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                {ctaTitle}
              </h2>
              <p className="text-zinc-200 max-w-2xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
                {ctaDescription}
              </p>
              <Link
                href="/contact"
                className="inline-block px-10 py-3.5 bg-[#1c5fba] hover:bg-blue-600 text-white font-bold rounded-full transition-colors text-sm uppercase tracking-wide"
              >
                Contact Alvion Technologies
              </Link>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
