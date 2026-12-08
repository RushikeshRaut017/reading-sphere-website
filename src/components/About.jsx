import { ArrowRight, Clock3 } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { iconMap } from "../lib/icons";
import { aboutHighlights, site } from "../data/site";

export default function About() {
  return (
    <section className="about section" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <Reveal className="about__media">
          <div className="about__image-main">
            <img
              src="/images/about.jpg"
              alt="Comfortable seating and a calm study environment at Reading Sphere Abhyasika"
              width="1400"
              height="933"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="about__image-small">
            <img
              src="/images/gallery-details.jpg"
              alt="A study desk with books, notes and an individual reading light"
              width="1400"
              height="933"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="about__time-card">
            <span className="about__time-icon" aria-hidden="true">
              <Clock3 size={22} />
            </span>
            <div>
              <strong>17 hours</strong>
              <span>of quiet study, every day</span>
            </div>
          </div>
          <div className="about__media-outline" aria-hidden="true" />
        </Reveal>

        <div className="about__content">
          <SectionHeading
            eyebrow="About Reading Sphere"
            title={<span id="about-title">A Better Place to Focus, Learn &amp; Succeed</span>}
            description={site.name + " is designed to provide students with a peaceful, comfortable, and distraction-free environment where they can concentrate on their studies and achieve their academic goals."}
          />

          <Reveal delay={80}>
            <p className="about__copy">
              From early-morning preparation to late-night revision, every detail of the
              space is planned around one thing — helping you study better. Settle into your
              own desk, switch on your light and give your goals the attention they deserve.
            </p>
          </Reveal>

          <div className="about__highlights">
            {aboutHighlights.map((item, index) => {
              const Icon = iconMap[item.icon];
              return (
                <Reveal key={item.title} delay={100 + index * 60} className="about-highlight">
                  <span className="about-highlight__icon" aria-hidden="true">
                    {Icon && <Icon size={20} />}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={260} className="about__footer">
            <a className="text-link" href="#facilities">
              Explore our facilities
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <p className="about__quote">“A focused mind needs the right space.”</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
