import { MapPin, Navigation, Phone } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { directionsUrl, mapEmbedUrl, site } from "../data/site";

export default function Location() {
  return (
    <section className="location section" id="location" aria-labelledby="location-title">
      <div className="container">
        <SectionHeading
          eyebrow="Location"
          title={<span id="location-title">Easy to find, easy to reach</span>}
          description="Right on the Alandi–Pune Road at Dehu Phata, near HP Petrol Pump. A short walk from the main road, with parking available for students."
        />

        <div className="location__grid">
          <Reveal className="map-card">
            <iframe
              title="Map showing the area around Reading Sphere Abhyasika in Alandi, Pune"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="map-card__caption">
              <MapPin size={16} aria-hidden="true" />
              <span>Map centered on the library address</span>
            </div>
          </Reveal>

          <Reveal delay={100} className="location__info">
            <p className="location__eyebrow">Our address</p>
            <h3>{site.name}</h3>
            <address className="location__address">
              {site.address.lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>

            <div className="location__landmark">
              <span className="location__landmark-icon" aria-hidden="true">
                <Navigation size={16} />
              </span>
              <p>
                <strong>Landmark:</strong> Near HP Petrol Pump, Dehu Phata
              </p>
            </div>

            <div className="location__actions">
              <a
                className="btn btn--primary"
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation size={17} aria-hidden="true" />
                Get Directions
              </a>
              <a className="btn btn--ghost" href={`tel:${site.phones[0].tel}`}>
                <Phone size={17} aria-hidden="true" />
                Call us
              </a>
            </div>

            <p className="location__note">
              Using the map? Search the address above, or call us and we’ll guide you to the
              entrance.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
