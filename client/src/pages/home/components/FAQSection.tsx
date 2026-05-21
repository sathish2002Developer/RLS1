import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { faqData } from "@/mocks/labrix-data";
import { Link } from "react-router-dom";

function AnimatedHeading({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <h2 className="text-anime-style-3 text-3xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight">
      {words.map((word, wi) => (
        <span key={wi} className="split-line mr-3 inline-block overflow-hidden">
          <span className="inline-flex">
            {word.split("").map((char, ci) => (
              <div key={ci} className="inline-block">{char}</div>
            ))}
          </span>
        </span>
      ))}
    </h2>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(1);
  const sectionRef = useScrollAnimation();

  return (
    <section ref={sectionRef} className="our-faqs py-20 md:py-28 bg-white">
      <div className="w-full px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="faqs-content sticky top-32">
              <div className="section-title mb-8">
                <h3 className="wow text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
                  {faqData.subtitle}
                </h3>
                <AnimatedHeading text={faqData.title} />
                <p className="wow text-gray-600 text-sm leading-relaxed mt-6" data-wow-delay="0.2s">
                  {faqData.description}
                </p>
              </div>
              <div className="our-faqs-btn wow" data-wow-delay="0.4s">
                <Link to="#" className="btn-default">
                  View All Faqs
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="faq-accordion">
              {faqData.questions.map((faq, i) => (
                <div
                  key={faq.id}
                  className="accordion-item wow border-b border-gray-200"
                  data-wow-delay={`${i * 0.2}s`}
                >
                  <button
                    className="accordion-button w-full text-left flex items-center justify-between py-5 text-lg font-semibold text-primary hover:text-accent transition-colors"
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  >
                    <span>Q{faq.id}. {faq.question}</span>
                    <span className={`transition-transform duration-300 ${openIndex === i ? "rotate-45" : ""}`}>
                      <i className="fa-solid fa-plus text-sm" />
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      openIndex === i ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="accordion-body py-4 text-gray-600 text-sm leading-relaxed">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}