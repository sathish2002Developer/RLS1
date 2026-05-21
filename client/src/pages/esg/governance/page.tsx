import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function GovernancePage() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = contentRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            section.querySelectorAll(".wow").forEach((el) => {
              const delayAttr = el.getAttribute("data-wow-delay");
              const delay = delayAttr ? parseFloat(delayAttr) * 1000 : 0;
              if (delay > 0) {
                setTimeout(() => el.classList.add("animated"), delay);
              } else {
                el.classList.add("animated");
              }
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
    <div className="min-h-screen flex flex-col bg-white">
      <section className="relative py-24 md:py-32 bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-primary/90" />
        <div className="relative z-10 w-full px-4 md:px-6 lg:px-12">
          <div className="max-w-4xl">
            <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-accent text-sm mb-6 transition-colors">
              <i className="ri-arrow-left-line" /> Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Corporate Governance
            </h1>
            <p className="text-white/80 text-lg max-w-2xl leading-relaxed">
              Strong governance is the foundation of trust. Our board and leadership team are committed to ethical business practices, transparency, and accountability.
            </p>
          </div>
        </div>
      </section>

      <section ref={contentRef} className="py-20 md:py-28 w-full px-4 md:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="wow">
              <img
                src="https://html.awaikenthemes.com/labrix/images/case-study-3.jpg"
                alt="Governance"
                className="w-full rounded-lg object-cover h-80"
              />
            </div>
            <div className="wow" data-wow-delay="0.2s">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Ethical Standards & Compliance</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our governance framework ensures compliance with international regulations, ethical research standards, and robust internal controls. We maintain independent oversight through our board committees.
              </p>
              <ul className="space-y-3">
                {["Independent board oversight", "Audit & risk committees", "Ethics review board", "Anti-corruption policies"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700 text-sm">
                    <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Board Independence", value: "75%", desc: "Independent board members" },
              { title: "Compliance Rate", value: "100%", desc: "Regulatory compliance across all units" },
              { title: "Ethics Reviews", value: "200+", desc: "Annual ethics review processes" },
            ].map((stat, i) => (
              <div key={i} className="wow bg-surface rounded-sm p-8 text-center" data-wow-delay={`${i * 0.1}s`}>
                <h2 className="text-4xl font-bold text-primary mb-2">{stat.value}</h2>
                <h3 className="text-primary font-semibold text-sm mb-2">{stat.title}</h3>
                <p className="text-gray-500 text-sm">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}