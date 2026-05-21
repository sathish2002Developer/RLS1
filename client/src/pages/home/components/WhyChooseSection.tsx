import { useScrollAnimation } from "@/hooks/useScrollAnimation";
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

const stats = [
  { value: "15+", label: "Years of Excellence" },
  { value: "50+", label: "Global Partners" },
  { value: "4K+", label: "Research Projects" },
  { value: "99%", label: "Client Satisfaction" },
];

export default function WhoWeAreSection() {
  const sectionRef = useScrollAnimation();

  return (
    <section ref={sectionRef} className="who-we-are py-20 md:py-28 bg-white">
      <div className="w-full px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Image */}
          <div className="lg:col-span-5">
            <div className="who-we-are-image-box relative">
              <div className="who-we-are-image image-anime rounded-lg overflow-hidden">
                <img
                  src="https://html.awaikenthemes.com/labrix/images/why-choose-image.jpg"
                  alt="Who We Are"
                  className="w-full h-[480px] md:h-[560px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 md:-right-6 bg-primary text-white p-5 md:p-6 rounded-lg shadow-xl">
                <p className="text-accent text-xs font-semibold uppercase tracking-wider mb-1">Established</p>
                <p className="text-3xl md:text-4xl font-bold">2010</p>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-7">
            <div className="section-title mb-6">
              <h3 className="wow text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
                Who We Are
              </h3>
              <AnimatedHeading text="A team of scientists, engineers, and visionaries committed to innovation" />
            </div>

            <p className="wow text-gray-600 text-base leading-relaxed mb-8" data-wow-delay="0.2s">
              Founded with a mission to bridge the gap between laboratory science and real-world impact, 
              we have grown into a global research organization trusted by universities, governments, and 
              industry leaders. Our multidisciplinary teams specialize in biomedical research, materials 
              science, environmental monitoring, and diagnostic sciences — delivering precision, innovation, 
              and integrity in every project we undertake.
            </p>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
              <div className="wow p-6 bg-surface rounded-lg border border-gray-100" data-wow-delay="0.3s">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <i className="ri-focus-3-line text-accent text-lg" />
                </div>
                <h4 className="text-primary font-bold text-lg mb-2">Our Mission</h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                  To accelerate scientific discovery and translate laboratory insights into solutions 
                  that improve human health, protect the environment, and advance industry standards.
                </p>
              </div>
              <div className="wow p-6 bg-surface rounded-lg border border-gray-100" data-wow-delay="0.45s">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <i className="ri-eye-line text-accent text-lg" />
                </div>
                <h4 className="text-primary font-bold text-lg mb-2">Our Vision</h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                  To become the world&apos;s most trusted scientific partner, setting the benchmark for 
                  research quality, ethical standards, and collaborative innovation across every continent.
                </p>
              </div>
            </div>

            {/* Stats row */}
            <div className="wow grid grid-cols-2 md:grid-cols-4 gap-4 mb-8" data-wow-delay="0.5s">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center p-4 bg-white rounded-lg border border-gray-100">
                  <p className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="text-gray-500 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="wow" data-wow-delay="0.6s">
              <Link to="/about" className="btn-default inline-flex items-center gap-2">
                Read Our Full Story
                <i className="ri-arrow-right-line text-sm" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}