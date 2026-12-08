import {
  ArrowRight,
  Armchair,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Reveal from "./Reveal";
import { directionsUrl, site } from "../data/site";

const trustItems = [
  { icon: Clock3, label: site.hours.label, sub: "Open every day" },
  { icon: Armchair, label: "Individual desks", sub: "Light + charging point" },
  { icon: ShieldCheck, label: "CCTV secured", sub: "Safe study environment" },
  { icon: CalendarDays, label: site.hours.days, sub: "No weekly off" },
];

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__glow hero__glow--one" aria-hidden="true" />
      <div className="hero__glow hero__glow--two" aria-hidden="true" />

      <div className="container">
        <div className="hero__grid">
          <div className="hero__content">
            <Reveal className="hero__badges">
              <span className="badge badge--gold">
                <Sparkles size={14} aria-hidden="true" />
                Admissions Open
              </span>
              <span className="hero__place">
                <MapPin size={14} aria-hidden="true" />
                Alandi, Pune
              </span>
            </Reveal>

            <Reveal delay={60}>
              <p className="hero__brand">Reading Sphere Abhyasika</p>
              <h1 id="hero-title">
                Your Dedicated Space for <span className="mark">Focused Learning</span>
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="hero__marathi" lang="mr">
                {site.marathiTagline}
              </p>
              <p className="hero__tagline">
                Focus <span aria-hidden="true">•</span> Learn <span aria-hidden="true">•</span> Succeed
              </p>
            </Reveal>

            <Reveal delay={180} className="hero__actions">
              <a className="btn btn--primary" href="#contact">
                Enquire for Admission
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a
                className="btn btn--ghost"
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin size={18} aria-hidden="true" />
                Get Directions
              </a>
            </Reveal>

            <Reveal delay={240} className="hero__assurance">
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Your seat, your light, your focus — all day, every day.</span>
            </Reveal>
          </div>

          <Reveal delay={140} className="hero__visual">
            <div className="hero__image-frame">
              <img
                className="hero__image"
                src="/images/hero.jpg"
                alt="A calm, well-lit study hall with individual desks at Reading Sphere Abhyasika"
                width="1400"
                height="933"
                fetchPriority="high"
                decoding="async"
              />
              <div className="hero__image-shade" aria-hidden="true" />

              <div className="hero__open-card">
                <span className="hero__open-icon" aria-hidden="true">
                  <Clock3 size={19} />
                </span>
                <div>
                  <p className="hero__open-label">
                    <span className="live-dot" aria-hidden="true" />
                    Open every day
                  </p>
                  <p className="hero__open-time">{site.hours.label}</p>
                  <p className="hero__open-days">Walk in during opening hours</p>
                </div>
              </div>

              <span className="hero__image-chip">
                <Sparkles size={14} aria-hidden="true" />
                A calmer place to study
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="hero__trust">
          {trustItems.map(({ icon: Icon, label, sub }) => (
            <div className="trust-item" key={label}>
              <span className="trust-item__icon" aria-hidden="true">
                <Icon size={18} />
              </span>
              <div>
                <strong>{label}</strong>
                <span>{sub}</span>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
