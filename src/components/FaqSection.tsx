import JsonLd from "@/components/JsonLd";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  title?: string;
  faqs: FaqItem[];
}

/**
 * Renders AEO-optimized FAQ headings with direct answers and FAQPage JSON-LD schema.
 */
export default function FaqSection({
  title = "Frequently Asked Questions",
  faqs,
}: FaqSectionProps) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-12">
      <JsonLd data={faqSchema} />
      <h2 className="text-2xl md:text-3xl font-bold text-[#1a233a] mb-6">
        {title}
      </h2>
      <div className="space-y-4">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group bg-white border border-gray-200 rounded-[12px] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] open:border-blue-500/40"
          >
            <summary className="cursor-pointer list-none flex items-center justify-between gap-4">
              <h3 className="text-base md:text-lg font-bold text-[#1a233a] group-open:text-[#1c5fba] transition-colors">
                {faq.question}
              </h3>
              <span className="text-xl font-bold text-[#1c5fba] shrink-0 group-open:rotate-45 transition-transform">
                +
              </span>
            </summary>
            <p className="mt-4 text-zinc-600 text-[15px] md:text-base leading-relaxed">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
