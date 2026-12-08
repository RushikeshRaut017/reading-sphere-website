import { ArrowRight, CalendarDays, Clock3, Moon, Sunrise } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { site } from "../data/site";

export default function Hours() {
  return (
    <section className="hours" id="hours" aria-labelledby="hours-title">
      <div className="hours__pattern" aria-hidden="true" />
      <div className="container hours__grid">
        <div className="hours__content">
          <SectionHeading
            tone="dark"
            eyebrow="Opening Hours"
            title={<span id="hours-title">Early mornings. Late nights. Every single day.</span>}
            description="Some students arrive before sunrise. Others stay until the lights go out. Our doors stay open for both — with no weekly off to interrupt your rhythm."
          />
          <Reveal delay={100} className="hours__points">
            <p>
              <Clock3 size={17} aria-hidden="true" />
              17 hours of study time, every day
            </p>
            <p>
              <CalendarDays size={17} aria-hidden="true" />
              Open all 7 days, including Sundays
            </p>
          </Reveal>
          <Reveal delay={160} className="hours__actions">
            <a className="btn btn--gold" href="#contact">
              Plan your visit
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="hours__phone" href={`tel:${site.phones[0].tel}`}>
              or call {site.phones[0].display}
            </a>
          </Reveal>
        </div>

        <Reveal delay={120} className="hours-card">
          <div className="hours-card__header">
            <span className="hours-card__icon" aria-hidden="true">
              <Clock3 size={22} />
            </span>
            <span>Daily timings</span>
            <span className="badge badge--soft">Open all week</span>
          </div>

          <div className="hours-card__time">
            <span>{site.hours.open}</span>
            <span className="hours-card__dash" aria-hidden="true" />
            <span>{site.hours.close}</span>
          </div>
          <p className="hours-card__days">{site.hours.days}</p>

          <div className="hours-card__rows">
            <div>
              <span>
                <Sunrise size={17} aria-hidden="true" />
                Opening time
              </span>
              <strong>{site.hours.open}</strong>
            </div>
            <div>
              <span>
                <Moon size={17} aria-hidden="true" />
                Closing time
              </span>
              <strong>{site.hours.close}</strong>
            </div>
            <div>
              <span>
                <CalendarDays size={17} aria-hidden="true" />
                Availability
              </span>
              <strong>7 Days a Week</strong>
            </div>
          </div>

          <p className="hours-card__note">{site.hours.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
