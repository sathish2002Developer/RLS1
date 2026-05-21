import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function IntroVideoSection() {
  const sectionRef = useScrollAnimation();

  return (
    <section ref={sectionRef} className="intro-video bg-section relative overflow-hidden">
      <div className="w-full">
        <div className="intro-video-box relative">
          <div className="intro-video-image relative">
            <figure>
              <img
                src="https://html.awaikenthemes.com/labrix/images/intro-video-image.jpg"
                alt="Intro Video"
                className="w-full h-[500px] md:h-[600px] object-cover"
              />
            </figure>
            <div className="absolute inset-0 bg-primary/50" />
          </div>
          <div className="video-play-border-button absolute inset-0 flex items-center justify-center">
            <button className="wow w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-white/30 flex items-center justify-center text-white text-lg font-semibold hover:bg-white/10 transition-all hover:scale-110">
              Play
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}