import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { gallery } from "../data/site";

export default function Gallery() {
  const [active, setActive] = useState(null);
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const lastFocusedRef = useRef(null);
  const isOpen = active !== null;

  const close = () => setActive(null);
  const showPrevious = () =>
    setActive((current) => (current === null ? null : (current - 1 + gallery.length) % gallery.length));
  const showNext = () =>
    setActive((current) => (current === null ? null : (current + 1) % gallery.length));

  useEffect(() => {
    if (!isOpen) return;

    lastFocusedRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = [
          ...dialogRef.current.querySelectorAll("button:not([disabled])"),
        ].filter((element) => element.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (lastFocusedRef.current instanceof HTMLElement) {
        lastFocusedRef.current.focus();
      }
    };
  }, [isOpen]);

  return (
    <section className="gallery section" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHeading
          eyebrow="Gallery"
          title={<span id="gallery-title">A glimpse of the space waiting for you</span>}
          description="Clean desks, comfortable seating and calm corners — designed to make long study hours feel lighter."
          action={{ label: "Visit the library", href: "#location" }}
        />

        <div className="gallery__grid">
          {gallery.map((image, index) => (
            <Reveal
              key={image.src}
              delay={(index % 3) * 60}
              className={`gallery-card gallery-card--${image.span}`}
            >
              <button
                type="button"
                className="gallery-card__button"
                onClick={() => setActive(index)}
                aria-label={`View photo: ${image.caption}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  width="1400"
                  height="933"
                  loading="lazy"
                  decoding="async"
                />
                <span className="gallery-card__shade" aria-hidden="true" />
                <span className="gallery-card__label">
                  <span>{image.caption}</span>
                  <span className="gallery-card__expand" aria-hidden="true">
                    <Expand size={15} />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="gallery__note">
          <p>Like what you see? The best way to experience it is in person.</p>
          <a className="text-link" href="#contact">
            Book a visit
            <ChevronRight size={17} aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      {isOpen && (
        <div
          ref={dialogRef}
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo gallery: ${gallery[active].caption}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <button
            ref={closeRef}
            type="button"
            className="lightbox__close"
            onClick={close}
            aria-label="Close photo gallery"
          >
            <X size={22} aria-hidden="true" />
          </button>

          <div className="lightbox__content">
            <button
              type="button"
              className="lightbox__arrow lightbox__arrow--prev"
              onClick={showPrevious}
              aria-label="Previous photo"
            >
              <ChevronLeft size={24} aria-hidden="true" />
            </button>

            <figure className="lightbox__figure">
              <img src={gallery[active].src} alt={gallery[active].alt} decoding="async" />
              <figcaption aria-live="polite">
                <span>{gallery[active].caption}</span>
                <span className="lightbox__count">
                  {active + 1} / {gallery.length}
                </span>
              </figcaption>
            </figure>

            <button
              type="button"
              className="lightbox__arrow lightbox__arrow--next"
              onClick={showNext}
              aria-label="Next photo"
            >
              <ChevronRight size={24} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
