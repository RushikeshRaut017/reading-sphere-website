/**
 * Optional Google Analytics 4 integration.
 * Set VITE_GA_MEASUREMENT_ID in your environment to enable it.
 * When unset, no analytics script is loaded at all.
 */
export function initAnalytics() {
  const measurementId = (import.meta.env.VITE_GA_MEASUREMENT_ID || "").trim();
  if (!measurementId || typeof document === "undefined") return;
  if (document.querySelector(`script[data-ga="${measurementId}"]`)) return;

  const script = document.createElement("script");
  script.async = true;
  script.dataset.ga = measurementId;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
    measurementId,
  )}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", measurementId, { anonymize_ip: true });
}
