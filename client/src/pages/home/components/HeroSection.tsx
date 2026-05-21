import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { heroData } from "@/mocks/labrix-data";

function AnimatedHeading({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <h1 className="text-anime-style-3 text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
      {words.map((word, wi) => (
        <span key={wi} className="split-line mr-4 inline-block overflow-hidden">
          <span className="inline-flex">
            {word.split("").map((char, ci) => (
              <div key={ci} className="inline-block">
                {char}
              </div>
            ))}
          </span>
        </span>
      ))}
    </h1>
  );
}

export default function HeroSection() {
  const sectionRef = useScrollAnimation();
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <section ref={sectionRef} className="hero hero-video dark-section relative min-h-screen flex items-center overflow-hidden">
      <div className="hero-bg-video absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src="https://demo.awaikenthemes.com/assets/videos/labrix-video.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-primary/70" />
      </div>

      <div className="relative z-10 w-full px-4 md:px-6 lg:px-12 pt-32 pb-20">
        <div className="max-w-4xl">
          <AnimatedHeading text={heroData.title} />

          <p className="wow text-white/80 text-base md:text-lg max-w-2xl leading-relaxed mt-8" data-wow-delay="0.2s">
            {heroData.description}
          </p>
        </div>
      </div>
    </section>
  );
}