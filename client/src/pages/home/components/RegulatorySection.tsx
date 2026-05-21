import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const approvals = [
  {
    name: "FDA Registered",
    description: "U.S. Food and Drug Administration registered laboratory facility for diagnostic testing and medical device evaluation.",
    icon: "fa-solid fa-shield-halved",
  },
  {
    name: "CAP Accredited",
    description: "College of American Pathologists accreditation ensuring the highest standards in laboratory quality and patient safety.",
    icon: "fa-solid fa-microscope",
  },
  {
    name: "CLIA Certified",
    description: "Clinical Laboratory Improvement Amendments certification for clinical diagnostic testing across all complexity levels.",
    icon: "fa-solid fa-flask",
  },
  {
    name: "ISO 15189",
    description: "International standard for medical laboratories, demonstrating competence and quality management systems.",
    icon: "fa-solid fa-certificate",
  },
  {
    name: "GMP Compliant",
    description: "Good Manufacturing Practice compliance for pharmaceutical testing and quality control procedures.",
    icon: "fa-solid fa-pills",
  },
  {
    name: "HIPAA Certified",
    description: "Health Insurance Portability and Accountability Act compliance ensuring patient data privacy and security.",
    icon: "fa-solid fa-lock",
  },
];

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

export default function RegulatorySection() {
  const sectionRef = useScrollAnimation();

  return (
    <section ref={sectionRef} className="regulatory-approvals py-20 md:py-28 bg-white">
      <div className="w-full px-4 md:px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h3 className="wow text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            Certifications
          </h3>
          <AnimatedHeading text="Regulatory Approvals & Accreditations" />
          <p className="wow text-gray-600 text-sm leading-relaxed mt-6" data-wow-delay="0.2s">
            Our laboratory operations meet and exceed the most stringent international standards. Each certification reflects our unwavering commitment to quality, safety, and regulatory excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {approvals.map((item, index) => (
            <div
              key={item.name}
              className="wow group p-6 md:p-8 bg-surface rounded-lg border border-gray-100 hover:border-accent/30 transition-all duration-500 hover:-translate-y-1"
              data-wow-delay={`${index * 0.1}s`}
            >
              <div className="w-14 h-14 rounded-full bg-accent/15 flex items-center justify-center mb-5 group-hover:bg-accent/25 transition-colors">
                <i className={`${item.icon} text-accent text-xl`} />
              </div>
              <h4 className="text-primary font-bold text-lg mb-3 group-hover:text-accent transition-colors">
                {item.name}
              </h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}