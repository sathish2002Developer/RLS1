import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function PresentationsPage() {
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
              Presentations
            </h1>
            <p className="text-white/80 text-lg max-w-2xl leading-relaxed">
              Investor presentations, quarterly earnings calls, and conference materials for analysts and shareholders.
            </p>
          </div>
        </div>
      </section>

      <section ref={contentRef} className="py-20 md:py-28 w-full px-4 md:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-6">
            {[
              { title: "Q1 2025 Earnings Presentation", type: "Earnings Call", date: "May 2025" },
              { title: "Annual Investor Day 2025", type: "Investor Event", date: "April 2025" },
              { title: "Q4 2024 Earnings Presentation", type: "Earnings Call", date: "February 2025" },
              { title: "Healthcare Innovation Summit", type: "Conference", date: "January 2025" },
              { title: "Q3 2024 Earnings Presentation", type: "Earnings Call", date: "November 2024" },
            ].map((item, i) => (
              <div key={i} className="wow flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-surface rounded-sm hover:bg-gray-50 transition-colors" data-wow-delay={`${i * 0.1}s`}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-presentation-screen text-accent" />
                  </div>
                  <div>
                    <h4 className="text-primary font-semibold text-sm">{item.title}</h4>
                    <p className="text-gray-500 text-xs">{item.type} &middot; {item.date}</p>
                  </div>
                </div>
                <button className="btn-default btn-highlighted text-xs px-4 py-2 whitespace-nowrap">View Presentation</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}