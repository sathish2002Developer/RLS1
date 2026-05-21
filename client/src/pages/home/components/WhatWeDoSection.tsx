import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { whatWeDoData } from "@/mocks/labrix-data";
import { Link } from "react-router-dom";

function AnimatedHeading({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <h2 className="text-anime-style-3 text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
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

export default function WhatWeDoSection() {
  const sectionRef = useScrollAnimation();

  return (
    <section ref={sectionRef} className="what-we-do bg-section dark-section py-20 md:py-28">
      <div className="w-full px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="what-we-contant">
              <div className="section-title mb-8">
                <h3 className="wow text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
                  {whatWeDoData.subtitle}
                </h3>
                <AnimatedHeading text={whatWeDoData.title} />
                <p className="wow text-white/70 text-sm leading-relaxed mt-6 max-w-lg" data-wow-delay="0.2s">
                  {whatWeDoData.description}
                </p>
              </div>
              <div className="what-we-btn wow mb-12" data-wow-delay="0.4s">
                <Link to="/contact" className="btn-default btn-highlighted">
                  contact us
                </Link>
              </div>
              <div className="what-we-counter-box wow bg-white/5 border border-white/10 rounded-sm p-8" data-wow-delay="0.6s">
                <h2 className="text-5xl font-bold text-accent mb-2">
                  <span className="counter">{whatWeDoData.counterValue}</span>%
                </h2>
                <h3 className="text-white font-bold text-lg mb-2">{whatWeDoData.counterLabel}</h3>
                <p className="text-white/60 text-sm">{whatWeDoData.counterText}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="what-we-item-list flex flex-col gap-4">
              {whatWeDoData.items.map((item, i) => (
                <div
                  key={i}
                  className="what-we-item wow flex gap-6 p-6 rounded-sm border border-white/10 hover:bg-white/5 hover:border-accent/30 transition-all"
                  data-wow-delay={`${i * 0.2}s`}
                >
                  <div className="icon-box w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(212,168,83,0.15)" }}>
                    <img src={item.icon} alt="" className="w-7 h-7" />
                  </div>
                  <div className="what-we-content">
                    <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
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