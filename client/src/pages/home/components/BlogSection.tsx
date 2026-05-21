import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { blogData } from "@/mocks/labrix-data";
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

export default function BlogSection() {
  const sectionRef = useScrollAnimation();

  return (
    <section ref={sectionRef} className="our-blog py-20 md:py-28 bg-white">
      <div className="w-full px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-6">
            <div className="section-title">
              <h3 className="wow text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
                {blogData.subtitle}
              </h3>
              <AnimatedHeading text={blogData.title} />
            </div>
          </div>
          <div className="lg:col-span-6 lg:text-right">
            <div className="section-btn wow" data-wow-delay="0.2s">
              <Link to="#" className="btn-default">
                view all blogs
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogData.posts.map((post, i) => (
            <div
              key={post.id}
              className="post-item wow group"
              data-wow-delay={`${i * 0.2}s`}
            >
              <div className="post-featured-image overflow-hidden rounded-sm mb-6">
                <Link to={post.link}>
                  <figure className="image-anime">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </figure>
                </Link>
              </div>
              <div className="post-item-body">
                <div className="post-item-content mb-4">
                  <h2 className="text-primary font-bold text-lg leading-snug group-hover:text-accent transition-colors">
                    <Link to={post.link}>{post.title}</Link>
                  </h2>
                </div>
                <div className="post-item-btn">
                  <Link to={post.link} className="readmore-btn">
                    learn more
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}