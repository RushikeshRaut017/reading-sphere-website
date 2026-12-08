export default function Logo({ dark = false, className = "" }) {
  return (
    <a
      href="#home"
      className={`logo${dark ? " logo--dark" : ""}${className ? ` ${className}` : ""}`}
    >
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 52 52" width="44" height="44" role="img" aria-hidden="true">
          <rect x="1" y="1" width="50" height="50" rx="15" fill={dark ? "#ffffff" : "#0b2454"} />
          <circle
            cx="26"
            cy="26"
            r="15.5"
            fill="none"
            stroke="#f4b62a"
            strokeWidth="1.7"
          />
          <path
            d="M15.5 31.5c3.5-2.1 7.2-2.1 10.5.2 3.3-2.3 7-2.3 10.5-.2V20.2c-3.5-2.1-7.2-2.1-10.5 0-3.3-2.1-7-2.1-10.5 0v11.3Z"
            fill={dark ? "#0b2454" : "#ffffff"}
          />
          <path d="M26 20.2v11.5" stroke={dark ? "#f4b62a" : "#0b2454"} strokeWidth="1.8" />
          <path
            d="M19 24.8c1.9-.5 3.7-.3 5.1.4M19 27.6c1.9-.5 3.7-.3 5.1.4M27.9 25.2c1.4-.7 3.2-.9 5.1-.4M27.9 28c1.4-.7 3.2-.9 5.1-.4"
            stroke={dark ? "#7fa6ef" : "#9bbcff"}
            strokeWidth="1.1"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </span>
      <span className="logo__text">
        <strong>Reading Sphere</strong>
        <small>Abhyasika</small>
        <span className="sr-only"> — home</span>
      </span>
    </a>
  );
}
