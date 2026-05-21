import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function StockInformationPage() {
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
              Stock Information
            </h1>
            <p className="text-white/80 text-lg max-w-2xl leading-relaxed">
              Real-time stock data, historical performance, dividend information, and analyst coverage for informed investment decisions.
            </p>
          </div>
        </div>
      </section>

      <section ref={contentRef} className="py-20 md:py-28 w-full px-4 md:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[
              { label: "Current Price", value: "$142.50", change: "+2.4%" },
              { label: "Market Cap", value: "$2.1B", change: "" },
              { label: "52 Week High", value: "$158.20", change: "" },
              { label: "52 Week Low", value: "$98.45", change: "" },
            ].map((stat, i) => (
              <div key={i} className="wow bg-surface rounded-sm p-6 text-center" data-wow-delay={`${i * 0.1}s`}>
                <h3 className="text-2xl md:text-3xl font-bold text-primary mb-1">{stat.value}</h3>
                <p className="text-gray-500 text-sm">{stat.label}</p>
                {stat.change && (
                  <span className="text-green-600 text-xs font-semibold mt-1 inline-block">{stat.change}</span>
                )}
              </div>
            ))}
          </div>

          <div className="bg-surface rounded-sm p-8 mb-12">
            <h3 className="text-primary font-bold text-lg mb-4">Dividend History</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Ex-Date</th>
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Amount</th>
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Type</th>
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Payment Date</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { exDate: "May 15, 2025", amount: "$0.42", type: "Quarterly", payment: "Jun 01, 2025" },
                    { exDate: "Feb 14, 2025", amount: "$0.42", type: "Quarterly", payment: "Mar 01, 2025" },
                    { exDate: "Nov 15, 2024", amount: "$0.40", type: "Quarterly", payment: "Dec 01, 2024" },
                    { exDate: "Aug 15, 2024", amount: "$0.40", type: "Quarterly", payment: "Sep 01, 2024" },
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-gray-100 last:border-0">
                      <td className="py-3 px-4 text-primary">{row.exDate}</td>
                      <td className="py-3 px-4 text-primary font-semibold">{row.amount}</td>
                      <td className="py-3 px-4 text-gray-600">{row.type}</td>
                      <td className="py-3 px-4 text-gray-600">{row.payment}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}