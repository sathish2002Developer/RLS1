import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { howItWorksData } from "@/mocks/labrix-data";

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

export default function HowItWorksSection() {
  const sectionRef = useScrollAnimation();

  return (
    <section ref={sectionRef} className="how-it-work py-20 md:py-28 bg-white">
      <div className="w-full px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="how-work-image-box relative">
              <div className="how-work-image image-anime rounded-sm overflow-hidden">
                <figure>
                  <img
                    src="https://html.awaikenthemes.com/labrix/images/how-work-image.jpg"
                    alt="How It Works"
                    className="w-full h-[500px] object-cover"
                  />
                </figure>
              </div>
              <div className="satisfy-client-box absolute -bottom-6 -right-6 bg-white p-4 rounded-sm shadow-lg flex items-center gap-4">
                <div className="satisfy-client-images">
                  <div className="satisfy-client-image">
                    <img src="https://html.awaikenthemes.com/labrix/images/satisfy-client-img-1.jpg" alt="" />
                  </div>
                  <div className="satisfy-client-image">
                    <img src="https://html.awaikenthemes.com/labrix/images/satisfy-client-img-2.jpg" alt="" />
                  </div>
                  <div className="satisfy-client-image">
                    <img src="https://html.awaikenthemes.com/labrix/images/satisfy-client-img-3.jpg" alt="" />
                  </div>
                  <div className="satisfy-client-image">
                    <img src="https://html.awaikenthemes.com/labrix/images/satisfy-client-img-4.jpg" alt="" />
                  </div>
                  <div className="satisfy-client-image">
                    <img src="https://html.awaikenthemes.com/labrix/images/satisfy-client-img-5.jpg" alt="" />
                  </div>
                </div>
                <div className="satisfy-client-content">
                  <h3 className="text-primary font-bold text-sm">5K+ Satisfied Clients</h3>
                  <p className="text-gray-500 text-xs">Trusted by organizations, institutions, and researchers worldwide.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="how-work-content">
              <div className="section-title mb-8">
                <h3 className="wow text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
                  {howItWorksData.subtitle}
                </h3>
                <AnimatedHeading text={howItWorksData.title} />
                <p className="wow text-gray-600 text-sm leading-relaxed mt-6" data-wow-delay="0.2s">
                  {howItWorksData.description}
                </p>
              </div>

              <div className="work-steps-list relative">
                {howItWorksData.steps.map((step, i) => (
                  <div
                    key={i}
                    className="work-steps-item wow relative pl-8 pb-10 last:pb-0"
                    data-wow-delay={`${0.4 + i * 0.2}s`}
                  >
                    <div className="absolute left-0 top-0 w-4 h-4 rounded-full bg-accent border-4 border-white shadow" />
                    <div className="absolute left-[7px] top-4 bottom-0 w-0.5 bg-gray-100 last:hidden" />
                    <div className="work-step-no mb-2">
                      <h3 className="text-accent text-sm font-semibold uppercase tracking-wider">{step.no}</h3>
                    </div>
                    <div className="work-step-content">
                      <h3 className="text-primary font-bold text-lg mb-2">{step.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}