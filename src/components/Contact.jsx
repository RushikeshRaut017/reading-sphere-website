import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import EnquiryForm from "./EnquiryForm";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { admissionSteps, site } from "../data/site";

export default function Contact() {
  return (
    <section className="contact section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          eyebrow="Admission Enquiry"
          title={<span id="contact-title">Let’s find you a seat</span>}
          description="Ask us about availability, fees or visiting the library. Call, message on WhatsApp, or send the form below — whichever feels easiest."
        />

        <div className="contact__grid">
          <div className="contact__aside">
            <Reveal className="contact-channel">
              <div className="contact-channel__head">
                <span className="contact-channel__icon" aria-hidden="true">
                  <Phone size={20} />
                </span>
                <div>
                  <h3>Call us</h3>
                  <p>Speak to us during opening hours.</p>
                </div>
              </div>
              <ul className="contact-numbers">
                {site.phones.map((phone) => (
                  <li key={phone.tel}>
                    <a href={`tel:${phone.tel}`} className="contact-numbers__call">
                      <Phone size={16} aria-hidden="true" />
                      {phone.display}
                    </a>
                    <a
                      href={`https://wa.me/${phone.whatsapp}?text=${encodeURIComponent(
                        site.whatsappMessage,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-numbers__wa"
                      aria-label={`Message ${phone.display} on WhatsApp`}
                    >
                      <MessageCircle size={16} aria-hidden="true" />
                      WhatsApp
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={80} className="contact-channel contact-channel--gold">
              <div className="contact-channel__head">
                <span className="contact-channel__icon" aria-hidden="true">
                  <MessageCircle size={20} />
                </span>
                <div>
                  <h3>WhatsApp enquiry</h3>
                  <p>Send a quick message and we’ll reply.</p>
                </div>
              </div>
              <a
                className="btn btn--dark btn--wide"
                href={`https://wa.me/${site.phones[0].whatsapp}?text=${encodeURIComponent(
                  site.whatsappMessage,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </Reveal>

            <Reveal delay={140} className="admission-steps">
              <p className="admission-steps__label">How admission works</p>
              <ol>
                {admissionSteps.map((step, index) => (
                  <li key={step.title}>
                    <span className="admission-steps__number" aria-hidden="true">
                      {index + 1}
                    </span>
                    <div>
                      <strong>{step.title}</strong>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={200} className="contact-address">
              <MapPin size={18} aria-hidden="true" />
              <p>
                {site.address.lines.slice(0, 2).join(", ")} ·{" "}
                {site.address.lines[site.address.lines.length - 1]}
              </p>
            </Reveal>
          </div>

          <Reveal delay={100} className="contact__form">
            <EnquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
