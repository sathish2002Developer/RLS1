import { useEffect, useRef } from 'react';
import { team } from '../../mocks/data';

export default function Team() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 lg:py-32 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}></div>
        </div>
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="max-w-3xl">
            <span className="text-accent font-medium text-sm tracking-wide uppercase">Our Team</span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">
              Meet the People
              <br />
              Behind Advisio
            </h1>
            <p className="text-white/60 text-lg leading-relaxed max-w-2xl">
              Our team combines decades of experience across financial planning, investment management, tax advisory, and business consulting to deliver exceptional results.
            </p>
          </div>
        </div>
      </section>

      <div ref={sectionRef}>
        {/* Leadership */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="w-full px-6 lg:px-12">
            <div className="text-center mb-16 animate-on-scroll">
              <span className="text-accent font-medium text-sm tracking-wide uppercase">Leadership</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mt-3">
                Executive Team
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {team.map((member, index) => (
                <div
                  key={member.id}
                  className="animate-on-scroll group"
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="relative overflow-hidden rounded-2xl mb-5">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                      <p className="text-white/80 text-sm leading-relaxed mb-4">{member.bio}</p>
                      <div className="flex gap-3">
                        <a href={member.social.linkedin} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-accent transition-colors">
                          <i className="ri-linkedin-fill"></i>
                        </a>
                        <a href={member.social.twitter} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-accent transition-colors">
                          <i className="ri-twitter-x-fill"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-primary">{member.name}</h3>
                  <p className="text-accent font-medium text-sm mt-1">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Advisors Grid */}
        <section className="py-20 lg:py-28 bg-surface">
          <div className="w-full px-6 lg:px-12">
            <div className="text-center mb-16 animate-on-scroll">
              <span className="text-accent font-medium text-sm tracking-wide uppercase">Advisors</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mt-3">
                Senior Advisors
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'David Chen', role: 'Senior Tax Advisor', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop&crop=face' },
                { name: 'Rachel Foster', role: 'Wealth Strategist', image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=500&fit=crop&crop=face' },
                { name: 'Michael Torres', role: 'Investment Analyst', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=500&fit=crop&crop=face' },
                { name: 'Amanda Brooks', role: 'Business Consultant', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop&crop=face' },
                { name: 'Robert Kim', role: 'Risk Manager', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop&crop=face' },
                { name: 'Lisa Park', role: 'Estate Planner', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop&crop=face' },
              ].map((advisor, index) => (
                <div
                  key={advisor.name}
                  className="animate-on-scroll flex items-center gap-5 bg-white rounded-xl p-5 card-hover"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <img
                    src={advisor.image}
                    alt={advisor.name}
                    className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                  />
                  <div>
                    <h4 className="font-semibold text-primary">{advisor.name}</h4>
                    <p className="text-accent text-sm">{advisor.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Join Team CTA */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="w-full px-6 lg:px-12">
            <div className="animate-on-scroll bg-primary rounded-2xl p-10 lg:p-16 text-center">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
                Join Our Team
              </h2>
              <p className="text-white/60 text-lg max-w-2xl mx-auto mb-8">
                We are always looking for exceptional talent to help us deliver outstanding financial advisory services. Explore career opportunities at Advisio.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-3 bg-white text-primary px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-xl"
              >
                View Open Positions
                <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <i className="ri-arrow-right-line text-white text-sm"></i>
                </span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}