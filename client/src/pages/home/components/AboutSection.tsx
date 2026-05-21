import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Link } from "react-router-dom";

const companies = [
  {
    name: "Modepro",
    tagline: "Advanced Diagnostics",
    description: "Innovative diagnostic solutions delivering accurate, timely results for modern healthcare.",
    image: "https://refexlifesciences.com/assets/Modepro-web-Cl_mdkF4.png",
    link: "/company/modepro",
  },
  {
    name: "RLFC",
    tagline: "Reference Laboratory",
    description: "World-class reference lab connecting communities with standardized, high-quality testing.",
    image: "https://refexlifesciences.com/assets/RLFC-web-DNwvt2Dr.png",
    link: "/company/rlfc",
  },
  {
    name: "Extrovis",
    tagline: "Clinical Intelligence",
    description: "Data visualization and analytics transforming lab data into actionable clinical insights.",
    image: "https://refexlifesciences.com/assets/Extrovis-CEB4cwPI.png",
    link: "/company/extrovis",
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

export default function AboutSection() {
  const sectionRef = useScrollAnimation();

  return (
    <section ref={sectionRef} className="about-us py-20 md:py-28 bg-white">
      <div className="w-full px-4 md:px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <h3 className="wow text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            Our Companies
          </h3>
          <AnimatedHeading text="Three Pillars Driving Scientific Excellence" />
        </div>

        {/* 3 Company Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {companies.map((company, index) => (
            <Link
              key={company.name}
              to={company.link}
              className="wow group block relative bg-[#f8fafb] rounded-lg overflow-hidden border border-gray-100 hover:border-accent/30 transition-all duration-500 hover:-translate-y-1"
              data-wow-delay={`${0.2 + index * 0.15}s`}
            >
              {/* Image area */}
              <div className="relative h-56 md:h-64 flex items-center justify-center p-8 bg-white">
                <img
                  src={company.image}
                  alt={company.name}
                  className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-accent text-xs font-semibold uppercase tracking-wider mb-2 block">
                  {company.tagline}
                </span>
                <h4 className="text-primary font-bold text-xl mb-3 group-hover:text-accent transition-colors">
                  {company.name}
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {company.description}
                </p>
                <span className="inline-flex items-center gap-2 text-primary text-sm font-semibold group-hover:text-accent transition-colors">
                  Learn More
                  <i className="ri-arrow-right-line text-sm transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}