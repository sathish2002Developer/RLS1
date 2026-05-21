import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { pricingData } from "@/mocks/labrix-data";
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

export default function PricingSection() {
  const sectionRef = useScrollAnimation();

  return (
    <section ref={sectionRef} className="our-pricing bg-section py-20 md:py-28">
      <div className="w-full px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="our-pricing-content">
              <div className="section-title mb-8">
                <h3 className="wow text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
                  {pricingData.subtitle}
                </h3>
                <AnimatedHeading text={pricingData.title} />
                <p className="wow text-gray-600 text-sm leading-relaxed mt-6 max-w-md" data-wow-delay="0.2s">
                  {pricingData.description}
                </p>
              </div>
              <div className="our-pricing-btn wow" data-wow-delay="0.4s">
                <Link to="#" className="btn-default">
                  View Pricing Plans
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="pricing-box flex flex-col gap-6">
              {pricingData.plans.map((plan, i) => (
                <div
                  key={plan.id}
                  className="pricing-item wow bg-white rounded-sm p-8 shadow-sm"
                  data-wow-delay={`${i * 0.2}s`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="pricing-content">
                      <div className="pricing-header mb-4">
                        <h3 className="text-primary font-bold text-xl">{plan.name}</h3>
                      </div>
                      <div className="pricing-price mb-4">
                        <h2 className="text-4xl font-bold text-primary">
                          {plan.price}
                          <sub className="text-sm font-normal text-gray-400 ml-1">{plan.period}</sub>
                        </h2>
                        <p className="text-gray-500 text-sm mt-2">{plan.description}</p>
                      </div>
                      <div className="pricing-btn">
                        <Link to="/contact" className="btn-default text-sm px-5 py-2.5">
                          Get started
                        </Link>
                      </div>
                    </div>
                    <div className="pricing-list">
                      <ul className="space-y-3">
                        {plan.features.map((feature, fi) => (
                          <li key={fi} className="flex items-center gap-3 text-sm text-gray-600">
                            <span className="w-5 h-5 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0">
                              <i className="fa-solid fa-check text-accent text-xs" />
                            </span>
                            {feature}
                          </li>
                        ))}
                      </ul>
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