import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { site, whatsappUrl } from "../data/site";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <div className="floating-actions" role="group" aria-label="Quick contact actions">
      <button
        type="button"
        className={`floating-action floating-action--top${showTop ? " is-visible" : ""}`}
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp size={19} aria-hidden="true" />
      </button>

      <a
        className="floating-action floating-action--call"
        href={`tel:${site.phones[0].tel}`}
        aria-label={`Call ${site.name} on ${site.phones[0].display}`}
      >
        <Phone size={20} aria-hidden="true" />
      </a>

      <a
        className="floating-action floating-action--whatsapp"
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
      >
        <MessageCircle size={23} aria-hidden="true" />
        <span className="sr-only">Enquire on WhatsApp</span>
      </a>
    </div>
  );
}
