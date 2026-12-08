import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  MessageCircle,
  Send,
} from "lucide-react";
import { site } from "../data/site";
import {
  enquiryMessage,
  initialEnquiry,
  normalizeMobile,
  validateEnquiry,
} from "../lib/form";

const FORM_ENDPOINT = (import.meta.env.VITE_FORMSPREE_ENDPOINT || "").trim();
const WHATSAPP_NUMBER = site.phones[0].whatsapp;

function whatsappLink(values) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiryMessage(values))}`;
}

export default function EnquiryForm() {
  const [values, setValues] = useState(initialEnquiry);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState({ type: "idle" });
  const [sending, setSending] = useState(false);

  const visibleError = (field) =>
    (touched[field] || attempted) && errors[field] ? errors[field] : "";

  const handleChange = (field) => (event) => {
    const next = { ...values, [field]: event.target.value };
    setValues(next);
    if (attempted || errors[field]) {
      const nextErrors = validateEnquiry(next);
      setErrors((current) => ({ ...current, [field]: nextErrors[field] }));
    }
    if (status.type !== "idle") setStatus({ type: "idle" });
  };

  const handleBlur = (field) => () => {
    setTouched((current) => ({ ...current, [field]: true }));
    const nextErrors = validateEnquiry(values);
    setErrors((current) => ({ ...current, [field]: nextErrors[field] }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setAttempted(true);
    const nextErrors = validateEnquiry(values);
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(`enquiry-${firstInvalid}`)?.focus();
      return;
    }

    // Honeypot: pretend everything went fine for bots, send nothing.
    if (values.company) {
      setStatus({ type: "success" });
      return;
    }

    if (!FORM_ENDPOINT) {
      const href = whatsappLink(values);
      const opened = window.open(href, "_blank", "noopener,noreferrer");
      setStatus({ type: "whatsapp", href, opened: Boolean(opened) });
      return;
    }

    setSending(true);
    setStatus({ type: "sending" });

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          mobile: normalizeMobile(values.mobile),
          message: values.message.trim(),
          _subject: `New admission enquiry — ${site.name}`,
        }),
      });

      if (!response.ok) {
        throw new Error(`Form service responded with ${response.status}`);
      }

      setStatus({ type: "success" });
      setValues(initialEnquiry);
      setTouched({});
      setAttempted(false);
      setErrors({});
    } catch (error) {
      console.error("Enquiry submission failed:", error);
      setStatus({ type: "error", href: whatsappLink(values) });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="enquiry-card">
      <div className="enquiry-card__head">
        <span className="badge badge--soft">Admission enquiry</span>
        <h3>Send us your details</h3>
        <p>We’ll get back to you during opening hours. No spam, ever.</p>
      </div>

      <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="enquiry-name">
            Student name <span aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange("name")}
            onBlur={handleBlur("name")}
            placeholder="Enter the student’s full name"
            autoComplete="name"
            maxLength={80}
            required
            aria-required="true"
            aria-invalid={visibleError("name") ? "true" : undefined}
            aria-describedby={visibleError("name") ? "enquiry-name-error" : undefined}
            disabled={sending}
          />
          {visibleError("name") && (
            <p className="form-error" id="enquiry-name-error" role="alert">
              <AlertCircle size={14} aria-hidden="true" />
              {visibleError("name")}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-mobile">
            Mobile number <span aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-mobile"
            name="mobile"
            type="tel"
            inputMode="numeric"
            value={values.mobile}
            onChange={handleChange("mobile")}
            onBlur={handleBlur("mobile")}
            placeholder="e.g. 98765 43210"
            autoComplete="tel-national"
            maxLength={16}
            required
            aria-required="true"
            aria-invalid={visibleError("mobile") ? "true" : undefined}
            aria-describedby={visibleError("mobile") ? "enquiry-mobile-error" : "enquiry-mobile-hint"}
            disabled={sending}
          />
          {visibleError("mobile") ? (
            <p className="form-error" id="enquiry-mobile-error" role="alert">
              <AlertCircle size={14} aria-hidden="true" />
              {visibleError("mobile")}
            </p>
          ) : (
            <p className="form-hint" id="enquiry-mobile-hint">
              10-digit Indian mobile number. You can also enter +91.
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-message">
            Message <span className="form-optional">(optional)</span>
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={4}
            value={values.message}
            onChange={handleChange("message")}
            onBlur={handleBlur("message")}
            placeholder="Ask about seat availability, fees, timings or anything else…"
            maxLength={500}
            aria-invalid={visibleError("message") ? "true" : undefined}
            aria-describedby={
              visibleError("message") ? "enquiry-message-error" : "enquiry-message-count"
            }
            disabled={sending}
          />
          <div className="form-meta">
            {visibleError("message") ? (
              <p className="form-error" id="enquiry-message-error" role="alert">
                <AlertCircle size={14} aria-hidden="true" />
                {visibleError("message")}
              </p>
            ) : (
              <span />
            )}
            <span className="form-count" id="enquiry-message-count">
              {values.message.length}/500
            </span>
          </div>
        </div>

        {/* Honeypot: hidden from visitors and assistive technology */}
        <div className="form-honeypot" aria-hidden="true">
          <label htmlFor="enquiry-company">Company</label>
          <input
            id="enquiry-company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.company}
            onChange={handleChange("company")}
          />
        </div>

        <button className="btn btn--primary btn--wide" type="submit" disabled={sending}>
          {sending ? (
            <>
              <Loader2 className="spin" size={18} aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Submit Enquiry
              <Send size={17} aria-hidden="true" />
            </>
          )}
        </button>

        {!FORM_ENDPOINT && (
          <p className="form__delivery-note">
            <Info size={15} aria-hidden="true" />
            Online form delivery isn’t connected in this build. Submitting prepares your
            enquiry in WhatsApp so it still reaches us.
          </p>
        )}

        <div className="form-status" aria-live="polite">
          {status.type === "success" && (
            <div className="form-alert form-alert--success">
              <CheckCircle2 size={18} aria-hidden="true" />
              <div>
                <strong>Thank you! Your enquiry has been sent.</strong>
                <p>We’ll get in touch with you soon during library hours.</p>
              </div>
            </div>
          )}

          {status.type === "whatsapp" && (
            <div className="form-alert form-alert--notice">
              <MessageCircle size={18} aria-hidden="true" />
              <div>
                <strong>
                  {status.opened
                    ? "Your enquiry is ready in WhatsApp."
                    : "Open WhatsApp to send your enquiry."}
                </strong>
                <p>
                  {status.opened
                    ? "Press send in the WhatsApp window to reach us. Your details have not been sent yet."
                    : "WhatsApp didn’t open automatically — use the link below, then press send."}
                </p>
                <a
                  className="text-link"
                  href={status.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open WhatsApp again
                </a>
              </div>
            </div>
          )}

          {status.type === "error" && (
            <div className="form-alert form-alert--error" role="alert">
              <AlertCircle size={18} aria-hidden="true" />
              <div>
                <strong>We couldn’t submit the form.</strong>
                <p>
                  Please check your connection and try again, or send your enquiry directly
                  on WhatsApp.
                </p>
                <a
                  className="text-link"
                  href={status.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Send on WhatsApp instead
                </a>
              </div>
            </div>
          )}
        </div>

        <p className="form-privacy">
          By submitting, you agree to be contacted about your admission enquiry. Your details
          are never shown publicly.
        </p>
      </form>
    </div>
  );
}
