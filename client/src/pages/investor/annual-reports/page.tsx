import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function AnnualReportsPage() {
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
              Annual Reports
            </h1>
            <p className="text-white/80 text-lg max-w-2xl leading-relaxed">
              Comprehensive annual reports detailing our financial performance, strategic achievements, and future outlook for shareholders and stakeholders.
            </p>
          </div>
        </div>
      </section>

      <section ref={contentRef} className="py-20 md:py-28 w-full px-4 md:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">Financial Highlights</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: "Revenue Growth", value: "+18%" },
                { label: "R&D Investment", value: "$45M" },
                { label: "Market Cap", value: "$2.1B" },
                { label: "EBITDA Margin", value: "28%" },
              ].map((stat, i) => (
                <div key={i} className="wow bg-surface rounded-sm p-6 text-center" data-wow-delay={`${i * 0.1}s`}>
                  <h3 className="text-3xl font-bold text-primary mb-2">{stat.value}</h3>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">Report Archive</h2>
            {[
              { year: "2025", title: "Annual Report FY 2024-25", size: "4.2 MB", date: "March 2025" },
              { year: "2024", title: "Annual Report FY 2023-24", size: "3.8 MB", date: "March 2024" },
              { year: "2023", title: "Annual Report FY 2022-23", size: "3.5 MB", date: "March 2023" },
              { year: "2022", title: "Annual Report FY 2021-22", size: "3.2 MB", date: "March 2022" },
            ].map((report, i) => (
              <div key={i} className="wow flex items-center justify-between p-6 bg-surface rounded-sm hover:bg-gray-50 transition-colors" data-wow-delay={`${i * 0.1}s`}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-file-pdf text-accent" />
                  </div>
                  <div>
                    <h4 className="text-primary font-semibold text-sm">{report.title}</h4>
                    <p className="text-gray-500 text-xs">{report.date} &middot; {report.size}</p>
                  </div>
                </div>
                <button className="btn-default btn-highlighted text-xs px-4 py-2">Download</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}