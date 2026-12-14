"use client";

import { trackEvent } from "@/lib/analytics";

import { useEffect, useRef, useState } from "react";
import PhoneInput, {
  isValidPhoneNumber,
  getCountries
} from "react-phone-number-input";
import type { Country, Value } from "react-phone-number-input";
import "react-phone-number-input/style.css";

export default function BookDemoModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [expertMode, setExpertMode] = useState(false);

  const [country, setCountry] = useState<Country>();
  const [phone, setPhone] = useState<Value>();
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let active = true;

    async function detectCountry() {
      const countries = getCountries();

      // Browser locale as a fallback.
      try {
        const region = new Intl.Locale(
          navigator.language
        ).region as Country;

        if (countries.includes(region)) {
          setCountry(region);
        }
      } catch {}

      // Detect country using the visitor's IP address.
      try {
        const response = await fetch(
          "https://ipapi.co/country/",
          { signal: AbortSignal.timeout(4000) }
        );

        if (!response.ok) return;

        const code = (
          await response.text()
        ).trim().toUpperCase() as Country;

        if (active && countries.includes(code)) {
          setCountry(code);
        }
      } catch {}
    }

    function openModal(event: Event) {
      if (dialog.current?.open) return;

      setExpertMode(event.type === "open-expert-modal");

      trackEvent(
        event.type === "open-expert-modal"
          ? "expert_contact_click"
          : "book_demo_click"
      );

      setStatus("");
      setSubmitted(false);
      dialog.current?.showModal();
      document.body.style.overflow = "hidden";

      detectCountry();
    }

    function closeModal() {
      document.body.style.overflow = "";
    }

    const element = dialog.current;

    window.addEventListener("open-demo-modal", openModal);
    window.addEventListener("open-expert-modal", openModal);
    element?.addEventListener("close", closeModal);

    return () => {
      active = false;
      window.removeEventListener("open-expert-modal", openModal);
      window.removeEventListener(
        "open-demo-modal", openModal
      );
      element?.removeEventListener("close", closeModal);
      document.body.style.overflow = "";
    };
  }, []);

  async function submit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (sending) return;

    


    const fields = new FormData(event.currentTarget);
    const firstName = String(fields.get("first_name") || "").trim();
    const lastName = String(fields.get("last_name") || "").trim();
    const email = String(fields.get("email") || "").trim();

    const errors: string[] = [];

    if (!firstName || !lastName) {
      errors.push("Please enter your first and last name.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push("Please enter a valid email address.");
    }

    if (!phone || !isValidPhoneNumber(phone)) {
      errors.push("Please enter a valid phone number.");
    }

    if (errors.length) {
      setStatus(errors.join("\n"));
      return;
    }

    const endpoint =
      process.env.NEXT_PUBLIC_DEMO_FORM_ENDPOINT;

    if (!endpoint) {
      setStatus("Demo booking is not yet available.");
      return;
    }

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setSending(true);
    setStatus("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          ...data,
          phone,
          request_type: expertMode ? "expert" : "demo"
        })
      });

      if (!response.ok) throw new Error();

      trackEvent(
        expertMode
          ? "expert_contact_submit"
          : "book_demo_submit"
      );

      setSubmitted(true);
      form.reset();
      setPhone(undefined);
    } catch {
      setStatus(
        "Unable to submit your request. Please try again."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      className="book-demo-modal"
      aria-label={
        submitted
          ? "Request successful"
          : expertMode
            ? "Talk to an AI expert"
            : "Book a demo with SlashFlow"
      }
      onClick={event => {
        if (event.target === dialog.current) {
          const rect =
            dialog.current.getBoundingClientRect();

          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          ) {
            dialog.current.close();
          }
        }
      }}
    >
      <button
        type="button"
        className="book-demo-close"
        aria-label="Close"
        onClick={() => dialog.current?.close()}
      >
        ×
      </button>

      {!submitted && (
<div className="book-demo-heading">
        <h2 id="book-demo-title">
          {expertMode
            ? "Talk to an AI expert."
            : "Book a demo with SlashFlow."}
        </h2>
        <p>
          {expertMode
            ? "Let's explore your operational challenges and how AI can help solve them."
            : "Discover what AI can do for your business."}
        </p>
      </div>
)}

      {submitted ? (
        <div className="book-demo-success">
          <div className="book-demo-success-icon">
            <svg viewBox="0 0 48 48" fill="none"
              aria-hidden="true">
              <circle cx="24" cy="24" r="20"
                stroke="currentColor" strokeWidth="2" />
              <path d="M15 24L21 30L33 18"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round" />
            </svg>
          </div>

          <h2>
            {expertMode
              ? "Great things start with a conversation!"
              : "Exciting times ahead!"}
          </h2>

          <p>
            {expertMode
              ? "Thank you for reaching out!"
              : "Thank you for your interest in SlashFlow!"}
          </p>

          <p>
            {expertMode
              ? "One of our AI experts will be in touch shortly. We're excited to explore your ideas, challenges and the possibilities ahead."
              : "Our team will be in touch shortly to arrange your demo. We look forward to exploring what AI can do for your business."}
          </p>

          <button
            type="button"
            className="cta book-demo-success-button"
            onClick={() => dialog.current?.close()}
          >
            Close
          </button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          {status && (
            <div className="book-demo-error" role="alert">
              <span className="book-demo-error-icon">!</span>
              <div className="book-demo-error-copy">
                {status.split("\n").map(message => (
                  <p key={message}>{message}</p>
                ))}
              </div>
              <button
                type="button"
                className="book-demo-error-close"
                aria-label="Dismiss error message"
                onClick={() => setStatus("")}
              >
                ×
              </button>
            </div>
          )}

          <div className="book-demo-fields">
            <label>
              First name *
              <input
                name="first_name"
                autoFocus
                autoComplete="given-name"
                required
              />
            </label>

            <label>
              Last name *
              <input
                name="last_name"
                autoComplete="family-name"
                required
              />
            </label>

            <label className="book-demo-full">
              Email *
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </label>

            <label className="book-demo-full">
              Phone number *
              <PhoneInput
                international
                countryCallingCodeEditable={false}
                defaultCountry={country}
                value={phone}
                onChange={setPhone}
                autoComplete="tel"
                required
              />
            </label>
          </div>

          

          <div className="book-demo-actions">
            <button
              type="submit"
              className="cta"
              disabled={sending}
            >
              {sending ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
