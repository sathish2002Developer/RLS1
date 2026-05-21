import { useEffect, useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { testimonialsData } from "@/mocks/labrix-data";

function AnimatedHeading({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <h2 className="text-anime-style-3 text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight text-center">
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

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const sectionRef = useScrollAnimation();

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonialsData.testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const current = testimonialsData.testimonials[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="our-testimonials bg-section dark-section py-20 md:py-28 relative"
      style={{
        backgroundImage: "url(https://html.awaikenthemes.com/labrix/images/intro-video-image.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-primary/80" />
      <div className="relative z-10 w-full px-4 md:px-6 lg:px-12">
        <div className="text-center mb-16">
          <div className="section-title section-title-center">
            <h3 className="wow text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
              {testimonialsData.subtitle}
            </h3>
            <AnimatedHeading text={testimonialsData.title} />
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="testimonial-slider">
            <div className="testimonial-item flex flex-col lg:flex-row gap-8 items-center">
              <div className="author-image relative w-64 h-80 overflow-hidden rounded-sm flex-shrink-0">
                <img
                  src={current.image}
                  alt={current.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 right-4 video-play-button w-12 h-12">
                  <i className="fa-solid fa-play text-xs" />
                </div>
              </div>
              <div className="testimonial-content flex-1">
                <div className="testimonial-quote mb-6">
                  <img
                    src="https://html.awaikenthemes.com/labrix/images/testimonial-quote.svg"
                    alt="Quote"
                    className="w-12 h-12"
                  />
                </div>
                <div className="testimonial-info mb-8">
                  <p className="text-white/80 text-base md:text-lg leading-relaxed italic">
                    {current.quote}
                  </p>
                </div>
                <div className="author-content">
                  <h3 className="text-white font-bold text-xl mb-1">{current.name}</h3>
                  <p className="text-white/60 text-sm">{current.role}</p>
                </div>
              </div>
            </div>

            <div className="testimonial-pagination flex justify-center gap-3 mt-10">
              {testimonialsData.testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    i === activeIndex ? "bg-accent" : "bg-white/40"
                  }`}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}