import { useEffect, useRef, useState } from "react";

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            section.querySelectorAll(".wow").forEach((el) => {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="pt-24">
      <section className="dark-section py-24 md:py-32">
        <div className="w-full px-4 md:px-6 lg:px-12 text-center">
          <h3 className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">Contact Us</h3>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Get In Touch
          </h1>
        </div>
      </section>

      <section ref={sectionRef} className="py-20 md:py-28 bg-white">
        <div className="w-full px-4 md:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="wow" data-wow-delay="0s">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                Have a project in mind?
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-8">
                Whether you're conducting a one-time analysis or managing a large-scale research initiative, we'd love to hear from you. Fill out the form and our team will get back to you within 24 hours.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-location-dot text-accent" />
                  </div>
                  <div>
                    <h4 className="text-primary font-semibold text-sm">Address</h4>
                    <p className="text-gray-500 text-sm">123 Science Avenue, Research District, NY 10001</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-phone text-accent" />
                  </div>
                  <div>
                    <h4 className="text-primary font-semibold text-sm">Phone</h4>
                    <p className="text-gray-500 text-sm">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-envelope text-accent" />
                  </div>
                  <div>
                    <h4 className="text-primary font-semibold text-sm">Email</h4>
                    <p className="text-gray-500 text-sm">contact@labrix.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-clock text-accent" />
                  </div>
                  <div>
                    <h4 className="text-primary font-semibold text-sm">Working Hours</h4>
                    <p className="text-gray-500 text-sm">Mon - Fri: 10:00AM - 07:00PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="wow bg-surface rounded-sm p-8 md:p-10" data-wow-delay="0.2s">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-sm border border-gray-200 bg-white text-sm outline-none focus:border-accent transition-colors"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-sm border border-gray-200 bg-white text-sm outline-none focus:border-accent transition-colors"
                    required
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-sm border border-gray-200 bg-white text-sm outline-none focus:border-accent transition-colors"
                  required
                />
                <textarea
                  placeholder="Your Message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-sm border border-gray-200 bg-white text-sm outline-none focus:border-accent transition-colors resize-none"
                  required
                  maxLength={500}
                />
                <button type="submit" className="btn-default btn-highlighted w-full md:w-auto">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}