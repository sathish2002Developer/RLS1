import { useEffect, useRef } from "react";
import { servicesData } from "@/mocks/labrix-data";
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

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            section.querySelectorAll(".wow").forEach((el) => {
              el.classList.add("animated");
            });
            section.querySelectorAll(".text-anime-style-3").forEach((el) => {
              el.classList.add("animated");
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pt-24">
      <section className="dark-section py-24 md:py-32">
        <div className="w-full px-4 md:px-6 lg:px-12 text-center">
          <h3 className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">Our Services</h3>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Key Research Fields
          </h1>
        </div>
      </section>

      <section ref={sectionRef} className="bg-section py-20 md:py-28">
        <div className="w-full px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="section-title max-w-3xl mx-auto">
              <h3 className="wow text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
                {servicesData.subtitle}
              </h3>
              <AnimatedHeading text={servicesData.title} />
              <p className="wow text-gray-600 text-sm leading-relaxed mt-6" data-wow-delay="0.2s">
                {servicesData.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesData.services.map((service, i) => (
              <div
                key={service.id}
                className={`service-item wow relative overflow-hidden rounded-sm min-h-[380px] flex flex-col justify-end p-6 ${
                  i === 0 ? "active" : ""
                }`}
                data-wow-delay={`${i * 0.2}s`}
              >
                <div className="service-image absolute inset-0">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                </div>
                <div className="service-body relative z-10">
                  <div className="service-body-header flex items-start justify-between mb-4">
                    <div className="icon-box w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                      <img src={service.icon} alt="" className="w-6 h-6" />
                    </div>
                    <div className="service-readmore-btn w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                      <img
                        src="https://html.awaikenthemes.com/labrix/images/arrow-white.svg"
                        alt=""
                        className="w-4 h-4"
                      />
                    </div>
                  </div>
                  <div className="service-content">
                    <h3 className="text-white font-bold text-lg mb-2">
                      <Link to="#" className="hover:text-accent transition-colors">{service.title}</Link>
                    </h3>
                    <p className="text-white/70 text-sm">{service.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}