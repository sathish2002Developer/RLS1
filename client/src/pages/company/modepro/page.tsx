import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function ModeproPage() {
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
              Modepro
            </h1>
            <p className="text-white/80 text-lg max-w-2xl leading-relaxed">
              Modepro delivers innovative diagnostic solutions and advanced laboratory services 
              designed to empower healthcare providers with accurate, timely results.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section ref={contentRef} className="py-20 md:py-28 w-full px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="wow">
            <img
              src="https://refexlifesciences.com/assets/Modepro-web-Cl_mdkF4.png"
              alt="Modepro"
              className="w-full rounded-lg object-contain"
            />
          </div>
          <div className="wow" data-wow-delay="0.2s">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Advanced Diagnostic Excellence</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Modepro specializes in cutting-edge diagnostic technologies that streamline clinical workflows 
              and improve patient outcomes. Our state-of-the-art platforms integrate seamlessly with existing 
              healthcare infrastructure, enabling laboratories to process more samples with greater accuracy 
              and reduced turnaround times.
            </p>
            <ul className="space-y-3">
              {["Automated sample processing", "Real-time result reporting", "Regulatory compliant workflows", "24/7 technical support"].map((item) => (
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