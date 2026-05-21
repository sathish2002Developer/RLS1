import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function ExtrovisPage() {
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
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-primary/90" />
        <div className="relative z-10 w-full px-4 md:px-6 lg:px-12">
          <div className="max-w-4xl">
            <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-accent text-sm mb-6 transition-colors">
              <i className="ri-arrow-left-line" /> Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Extrovis
            </h1>
            <p className="text-white/80 text-lg max-w-2xl leading-relaxed">
              Extrovis leverages advanced visualization and data analytics to transform raw laboratory 
              data into actionable clinical intelligence for better decision-making.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section ref={contentRef} className="py-20 md:py-28 w-full px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="wow">
            <img
              src="https://refexlifesciences.com/assets/Extrovis-CEB4cwPI.png"
              alt="Extrovis"
              className="w-full rounded-lg object-contain"
            />
          </div>
          <div className="wow" data-wow-delay="0.2s">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Clinical Intelligence Platform</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Extrovis is our flagship data visualization and analytics platform built specifically 
              for modern laboratories. It aggregates results from multiple instruments and sites, 
              applies predictive algorithms, and presents insights through intuitive dashboards that 
              drive operational efficiency and clinical excellence.
            </p>
            <ul className="space-y-3">
              {["Unified data dashboards", "Predictive trend analytics", "Instrument integration", "Cloud-based accessibility"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-700 text-sm">
                  <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}