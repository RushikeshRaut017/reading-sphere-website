import { ArrowRight, Phone } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { iconMap } from "../lib/icons";
import { facilities, site } from "../data/site";

export default function Facilities() {
  return (
    <section className="facilities section" id="facilities" aria-labelledby="facilities-title">
      <div className="container">
        <div className="facilities__top">
          <SectionHeading
            eyebrow="Facilities"
            title={<span id="facilities-title">Everything you need to study without distraction</span>}
            description="Thoughtfully planned amenities for a comfortable, productive day at the library — from your own desk light to reliable Wi-Fi and a safe, monitored space."
          />
          <Reveal delay={80} className="facilities__summary">
            <span className="facilities__count">11</span>
            <div>
              <strong>study facilities</strong>
              <span>and counting, for your comfort</span>
            </div>
          </Reveal>
        </div>

        <div className="facilities__grid">
          {facilities.map((facility, index) => {
            const Icon = iconMap[facility.icon];
            return (
              <Reveal
                key={facility.title}
                delay={(index % 3) * 70}
                className="facility-card"
              >
                <span className="facility-card__number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="facility-card__icon" aria-hidden="true">
                  {Icon && <Icon size={23} strokeWidth={1.8} />}
                </span>
                <h3>{facility.title}</h3>
                <p>{facility.text}</p>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="facilities__cta">
          <div className="facilities__cta-copy">
            <p className="facilities__cta-eyebrow">Visit before you decide</p>
            <h3>See the space for yourself. We’d be happy to show you around.</h3>
            <p>
              Walk in during opening hours, or call us to plan a visit:{" "}
              <a href={`tel:${site.phones[0].tel}`}>{site.phones[0].display}</a>
            </p>
          </div>
          <div className="facilities__cta-actions">
            <a className="btn btn--gold" href="#contact">
              Enquire Now
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="btn btn--on-dark" href={`tel:${site.phones[1].tel}`}>
              <Phone size={16} aria-hidden="true" />
              Call {site.phones[1].display}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
