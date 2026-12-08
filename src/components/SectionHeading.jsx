import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  action,
  className = "",
}) {
  return (
    <Reveal
      className={`section-heading section-heading--${align} section-heading--${tone}${
        className ? ` ${className}` : ""
      }`}
    >
      <div className="section-heading__text">
        {eyebrow && (
          <p className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h2>{title}</h2>
        {description && <p className="section-heading__description">{description}</p>}
      </div>
      {action && (
        <a className="text-link" href={action.href}>
          {action.label}
          <ArrowRight size={17} aria-hidden="true" />
        </a>
      )}
    </Reveal>
  );
}
