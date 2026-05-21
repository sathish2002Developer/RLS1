import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { caseStudiesData } from "@/mocks/labrix-data";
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

export default function CaseStudySection() {
  const sectionRef = useScrollAnimation();

  return (
    <section ref={sectionRef} className="case-study py-20 md:py-28 bg-white">
      <div className="w-full px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-6">
            <div className="section-title">
              <h3 className="wow text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
                {caseStudiesData.subtitle}
              </h3>
              <AnimatedHeading text={caseStudiesData.title} />
            </div>
          </div>
          <div className="lg:col-span-6 lg:text-right">
            <div className="section-btn wow" data-wow-delay="0.2s">
              <Link to="#" className="btn-default">
                Explore All Studies
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudiesData.studies.map((study, i) => (
            <div
              key={study.id}
              className="case-study-item wow group"
              data-wow-delay={`${i * 0.2}s`}
            >
              <div className="case-study-image relative overflow-hidden rounded-sm mb-6">
                <figure className="image-anime">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </figure>
                <div className="case-study-btn absolute bottom-4 right-4 w-12 h-12 rounded-full flex items-center justify-center bg-white hover:bg-accent transition-colors">
                  <img
                    src="https://html.awaikenthemes.com/labrix/images/arrow-primary.svg"
                    alt=""
                    className="w-4 h-4"
                  />
                </div>
              </div>
              <div className="case-study-content">
                <h2 className="text-primary font-bold text-xl leading-snug group-hover:text-accent transition-colors">
                  <Link to="#">{study.title}</Link>
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}