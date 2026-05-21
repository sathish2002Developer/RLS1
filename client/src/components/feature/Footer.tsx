import { Link } from "react-router-dom";
import { footerData } from "@/mocks/labrix-data";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && agreed) {
      setEmail("");
      setAgreed(false);
    }
  };

  return (
    <footer className="main-footer bg-section dark-section py-16 md:py-20">
      <div className="w-full px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="about-footer">
              <div className="footer-logo mb-6">
                <img
                src="https://refexlifesciences.com/assets/RLS_Logo-Cbcp0GA1.png"
                  alt="Refex Life Sciences"
                  className="h-10"
                />
              </div>
              <div className="about-footer-content mb-8">
                <p className="text-white/70 text-sm leading-relaxed">
                  {footerData.description}
                </p>
              </div>
              <div className="footer-newsletter-box">
                <h3 className="text-white font-semibold text-base mb-4">
                  Subscribe to our newsletter
                </h3>
                <form onSubmit={handleSubmit} className="footer-newsletter-form">
                  <div className="form-group flex gap-2 mb-4">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter Your E-mail Address"
                      className="flex-1 px-4 py-3 rounded-sm border border-white/20 bg-white/5 text-white placeholder-white/50 text-sm outline-none focus:border-accent transition-colors"
                      required
                    />
                    <button
                      type="submit"
                      className="w-12 h-12 rounded-sm flex items-center justify-center transition-colors"
                      style={{ backgroundColor: "#d4a853" }}
                    >
                      <img
                        src="https://html.awaikenthemes.com/labrix/images/arrow-primary.svg"
                        alt="Submit"
                        className="w-4 h-4"
                      />
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="privacy"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="w-4 h-4 accent-accent"
                    />
                    <label
                      htmlFor="privacy"
                      className="text-white/60 text-xs"
                    >
                      I agree to the{" "}
                      <a href="#" className="text-accent underline">
                        Privacy Policy
                      </a>
                      .
                    </label>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 md:col-span-1">
            <div className="footer-links-box grid grid-cols-2 gap-8">
              <div className="footer-links">
                <h3 className="text-white font-semibold text-base mb-6">
                  Quick Links
                </h3>
                <ul className="flex flex-col gap-3">
                  {footerData.quickLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="text-white/70 text-sm hover:text-accent transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="footer-links">
                <h3 className="text-white font-semibold text-base mb-6">
                  Our Services
                </h3>
                <ul className="flex flex-col gap-3">
                  {footerData.services.map((service) => (
                    <li key={service.label}>
                      <a
                        href={service.href}
                        className="text-white/70 text-sm hover:text-accent transition-colors"
                      >
                        {service.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="footer-working-hour-box">
              <h3 className="text-white font-semibold text-base mb-6">
                Working Hours
              </h3>
              <ul className="flex flex-col gap-3">
                {footerData.workingHours.map((item) => (
                  <li
                    key={item.day}
                    className="flex justify-between text-sm"
                  >
                    <span className="text-white/70">{item.day}:</span>
                    <span className="text-white/90">{item.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-center">
          <p className="text-white/50 text-sm">{footerData.copyright}</p>
        </div>
      </div>
    </footer>
  );
}