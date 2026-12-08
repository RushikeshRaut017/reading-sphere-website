import { ArrowUpRight, Clock3, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { directionsUrl, navLinks, site } from "../data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo dark />
            <p className="footer__tagline">{site.tagline}</p>
            <p className="footer__marathi" lang="mr">
              {site.marathiTagline}
            </p>
            <p className="footer__blurb">
              A calm, welcoming self-study library in Alandi, Pune — built for students who
              are serious about their goals.
            </p>
          </div>

          <nav className="footer__col" aria-label="Footer navigation">
            <h2>Explore</h2>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href="#hours">Opening hours</a>
              </li>
            </ul>
          </nav>

          <div className="footer__col">
            <h2>Contact</h2>
            <ul className="footer__contact">
              {site.phones.map((phone) => (
                <li key={phone.tel}>
                  <a href={`tel:${phone.tel}`}>
                    <Phone size={14} aria-hidden="true" />
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__directions"
                >
                  <MapPin size={14} aria-hidden="true" />
                  Get directions
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h2>Visit</h2>
            <address className="footer__address">
              {site.address.lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <p className="footer__hours">
              <Clock3 size={14} aria-hidden="true" />
              {site.hours.label} · {site.hours.days}
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="footer__bottom-tagline">
            Focus <span aria-hidden="true">•</span> Learn <span aria-hidden="true">•</span>{" "}
            Succeed
          </p>
        </div>
      </div>
    </footer>
  );
}
