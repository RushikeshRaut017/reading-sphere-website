import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { navLinks, site } from "../data/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.slice(1));
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);

      const marker = window.innerHeight * 0.28;
      let current = "home";
      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) {
          current = id;
        }
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="topbar">
        <div className="container topbar__inner">
          <p className="topbar__item">
            <span className="topbar__dot" aria-hidden="true" />
            Admissions open · Alandi, Pune
          </p>
          <div className="topbar__right">
            <span className="topbar__item">{site.hours.label} · {site.hours.days}</span>
            <a className="topbar__phone" href={`tel:${site.phones[0].tel}`}>
              <Phone size={13} aria-hidden="true" />
              {site.phones[0].display}
            </a>
          </div>
        </div>
      </div>

      <div className="container">
        <nav className="nav" aria-label="Main navigation">
          <Logo />

          <ul className="nav__links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  className={`nav__link${active === link.href.slice(1) ? " is-active" : ""}`}
                  href={link.href}
                  aria-current={active === link.href.slice(1) ? "location" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav__actions">
            <a className="nav__phone" href={`tel:${site.phones[0].tel}`} aria-label={`Call ${site.phones[0].display}`}>
              <Phone size={17} aria-hidden="true" />
            </a>
            <a className="btn btn--primary btn--sm nav__cta" href="#contact">
              Enquire for Admission
            </a>
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </nav>

        <div id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`} hidden={!open}>
          <ul className="mobile-menu__links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={active === link.href.slice(1) ? "is-active" : ""}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mobile-menu__footer">
            <a className="btn btn--primary" href="#contact" onClick={() => setOpen(false)}>
              Enquire for Admission
            </a>
            <div className="mobile-menu__call">
              <span>Call us</span>
              {site.phones.map((phone) => (
                <a key={phone.tel} href={`tel:${phone.tel}`}>
                  {phone.display}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
