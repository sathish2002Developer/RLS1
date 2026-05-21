import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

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

const journeyMilestones = [
  { year: "2010", title: "Founded", description: "Refex Life Sciences was established with a vision to bridge the gap between scientific research and real-world applications." },
  { year: "2014", title: "First Major Breakthrough", description: "Achieved our first FDA registration, opening doors to clinical diagnostic services across the United States." },
  { year: "2017", title: "Global Expansion", description: "Expanded operations to 12 countries, establishing partnerships with leading healthcare institutions worldwide." },
  { year: "2020", title: "Three Pillars Strategy", description: "Launched Modepro, RLFC, and Extrovis — our three business divisions transforming laboratory sciences." },
  { year: "2023", title: "Digital Transformation", description: "Introduced AI-powered diagnostics and cloud-based lab management, processing over 1 million samples annually." },
  { year: "2025", title: "Industry Leadership", description: "Recognized as a top-10 global laboratory services provider with ISO 15189 and CAP accreditation." },
];

const leaders = [
  { name: "Dr. Sarah Mitchell", role: "Chief Executive Officer", image: "https://html.awaikenthemes.com/labrix/images/author-1.jpg", bio: "With over 20 years in biomedical research, Dr. Mitchell leads Refex Life Sciences with a passion for innovation and patient-centric science." },
  { name: "James Chen", role: "Chief Operating Officer", image: "https://html.awaikenthemes.com/labrix/images/author-2.jpg", bio: "James oversees global operations, ensuring seamless delivery of laboratory services across all our international facilities." },
  { name: "Dr. Aisha Patel", role: "Chief Scientific Officer", image: "https://html.awaikenthemes.com/labrix/images/author-3.jpg", bio: "A pioneer in genomic research, Dr. Patel drives our R&D pipeline and scientific partnerships with top universities." },
  { name: "Robert Kim", role: "Chief Financial Officer", image: "https://html.awaikenthemes.com/labrix/images/author-1.jpg", bio: "Robert brings 15 years of healthcare finance expertise, steering Refex Life Sciences toward sustainable growth and shareholder value." },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);
  const visionRef = useRef<HTMLDivElement>(null);
  const leadershipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const setupObserver = (ref: React.RefObject<HTMLDivElement | null>) => {
      const section = ref.current;
      if (!section) return () => {};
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
              section.querySelectorAll(".image-anime").forEach((el) => {
                el.classList.add("revealed");
              });
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      observer.observe(section);
      return () => observer.disconnect();
    };

    const cleanup1 = setupObserver(sectionRef);
    const cleanup2 = setupObserver(journeyRef);
    const cleanup3 = setupObserver(visionRef);
    const cleanup4 = setupObserver(leadershipRef);

    return () => {
      cleanup1();
      cleanup2();
      cleanup3();
      cleanup4();
    };
  }, []);

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="dark-section py-24 md:py-32">
        <div className="w-full px-4 md:px-6 lg:px-12 text-center">
          <h3 className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">About Us</h3>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            About Our Laboratory
          </h1>
        </div>
      </section>

      {/* Content */}
      <section ref={sectionRef} className="py-20 md:py-28 bg-white">
        <div className="w-full px-4 md:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="image-anime rounded-sm overflow-hidden">
              <img
                src="https://html.awaikenthemes.com/labrix/images/about-us-image-1.jpg"
                alt="About Refex Life Sciences"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div>
              <div className="section-title mb-8">
                <h3 className="wow text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
                  About Our Laboratory
                </h3>
                <AnimatedHeading text="Pioneering scientific research to transform knowledge into real-world solutions" />
              </div>
              <p className="wow text-gray-600 text-sm leading-relaxed mb-6" data-wow-delay="0.2s">
                Our laboratory is dedicated to bridging the gap between scientific theory and practical application. With a team of expert researchers and state-of-the-art facilities, we deliver innovative solutions across multiple disciplines.
              </p>
              <p className="wow text-gray-600 text-sm leading-relaxed" data-wow-delay="0.4s">
                From biomedical research to environmental monitoring, our work is rooted in curiosity, driven by data, and designed to deliver meaningful impact. We partner with global institutions and private sector leaders to advance scientific understanding.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "15+", label: "Years Of Experience" },
              { value: "5K+", label: "Satisfied Clients" },
              { value: "4K+", label: "Industry Collaborations" },
              { value: "14K", label: "Reviews" },
            ].map((stat, i) => (
              <div
                key={i}
                className="wow bg-surface rounded-sm p-8 text-center"
                data-wow-delay={`${i * 0.1}s`}
              >
                <h2 className="text-4xl font-bold text-primary mb-2">{stat.value}</h2>
                <p className="text-gray-500 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section ref={journeyRef} className="py-20 md:py-28 bg-[#f8fafb]">
        <div className="w-full px-4 md:px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h3 className="wow text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
              Our Journey
            </h3>
            <AnimatedHeading text="A Timeline of Innovation and Growth" />
          </div>

          <div className="max-w-5xl mx-auto relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2" />

            <div className="space-y-12 md:space-y-0">
              {journeyMilestones.map((milestone, i) => (
                <div key={milestone.year} className={`wow relative md:flex md:items-center ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`} data-wow-delay={`${i * 0.1}s`}>
                  <div className="md:w-1/2 md:px-8">
                    <div className={`p-6 bg-white rounded-lg border border-gray-100 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <span className="text-accent font-bold text-2xl mb-2 block">{milestone.year}</span>
                      <h4 className="text-primary font-bold text-lg mb-2">{milestone.title}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-white shadow-sm z-10" />
                  <div className="md:w-1/2 md:px-8" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section ref={visionRef} className="py-20 md:py-28 bg-white">
        <div className="w-full px-4 md:px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h3 className="wow text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
              Vision & Mission
            </h3>
            <AnimatedHeading text="What Drives Us Every Day" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Vision Card */}
            <div className="wow p-8 md:p-12 bg-primary rounded-lg text-white" data-wow-delay="0.1s">
              <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center mb-6">
                <i className="ri-eye-line text-accent text-2xl" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Our Vision</h3>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                To be the world's most trusted partner in scientific discovery, where every laboratory test contributes to healthier communities, safer environments, and breakthrough innovations that improve human life.
              </p>
              <ul className="space-y-3">
                {["Global scientific leadership", "Accessible healthcare diagnostics", "Sustainable innovation practices"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-white/70 text-sm">
                    <i className="ri-check-line text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Mission Card */}
            <div className="wow p-8 md:p-12 bg-[#f8fafb] rounded-lg border border-gray-100" data-wow-delay="0.2s">
              <div className="w-14 h-14 rounded-full bg-accent/15 flex items-center justify-center mb-6">
                <i className="ri-compass-3-line text-accent text-2xl" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                To deliver accurate, timely, and innovative laboratory solutions that empower healthcare providers, advance scientific research, and create positive social impact through responsible business practices.
              </p>
              <ul className="space-y-3">
                {["Precision in every test", "Collaboration with global partners", "Ethical and transparent operations"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-600 text-sm">
                    <i className="ri-check-line text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section ref={leadershipRef} className="py-20 md:py-28 bg-[#f8fafb]">
        <div className="w-full px-4 md:px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h3 className="wow text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
              Our Leadership
            </h3>
            <AnimatedHeading text="Meet the Team Steering Our Future" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {leaders.map((leader, i) => (
              <div key={leader.name} className="wow group bg-white rounded-lg overflow-hidden border border-gray-100 hover:border-accent/30 transition-all duration-500 hover:-translate-y-1" data-wow-delay={`${i * 0.1}s`}>
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <h4 className="text-primary font-bold text-lg mb-1 group-hover:text-accent transition-colors">{leader.name}</h4>
                  <p className="text-accent text-xs font-semibold uppercase tracking-wider mb-3">{leader.role}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{leader.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}