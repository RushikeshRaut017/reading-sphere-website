export default function Logo({ dark = false, className = "" }) {
  return (
    <a
      href="#home"
      className={`logo${dark ? " logo--dark" : ""}${className ? ` ${className}` : ""}`}
    >
      <span className="logo__mark" aria-hidden="true">
        <img
          src="/images/Reading sphere logo2.jpeg"
          alt=""
          width="1254"
          height="1254"
          decoding="async"
        />
      </span>
      <span className="logo__text">
        <strong>Reading Sphere</strong>
        <small>Abhyasika</small>
        <span className="sr-only"> — home</span>
      </span>
    </a>
  );
}
