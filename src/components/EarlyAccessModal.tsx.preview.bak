"use client";

import { useEffect, useRef, useState } from "react";

const agents = [
  "Procurement Agent",
  "Inventory Agent",
  "Inbound Logistics Agent",
  "Outbound Logistics Agent",
  "Master Data Agent",
  "Customer Agent",
  "Returns Agent",
  "Planning Agent"
];

export default function EarlyAccessModal() {
  const dialog = useRef<HTMLDialogElement>(null);

  const [selected, setSelected] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const element = dialog.current;

    function openModal() {
      if (!element || element.open) return;

      setStatus("Please enter a valid email address.");
      setSubmitted(false);
      setSelected([]);

      element.showModal();

      // Focus first name on opening
      requestAnimationFrame(() => {
        element.querySelector<HTMLInputElement>(
          'input[name="first_name"]'
        )?.focus();
      });
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      document.body.style.overflow = "";
    }

    window.addEventListener(
      "open-early-access-modal",
      openModal
    );

    element?.addEventListener("close", closeModal);

    return () => {
      window.removeEventListener(
        "open-early-access-modal",
        openModal
      );

      element?.removeEventListener("close", closeModal);
    };
  }, []);

  function toggleAgent(agent: string) {
    setSelected(current =>
      current.includes(agent)
        ? current.filter(item => item !== agent)
        : [...current, agent]
    );
  }

  async function submit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    // Temporary success preview
    if (process.env.NODE_ENV === "development") {
      setStatus("");
      setSubmitted(true);
      return;
    }


    if (sending) return;

    const form = event.currentTarget;
    const fields = new FormData(form);

    const firstName = String(
      fields.get("first_name") || ""
    ).trim();

    const lastName = String(
      fields.get("last_name") || ""
    ).trim();

    const email = String(
      fields.get("email") || ""
    ).trim();

    const errors: string[] = [];

    if (!firstName || !lastName) {
      errors.push(
        "Please enter your first and last name."
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push(
        "Please enter a valid email address."
      );
    }

    if (errors.length) {
      setStatus(errors.join("\n"));
      return;
    }

    setStatus("");

    // Temporary visual testing mode.
    const preview =
      process.env.NODE_ENV === "development";

    if (preview) {
      setSubmitted(true);
      return;
    }

    const endpoint =
      process.env.NEXT_PUBLIC_EARLY_ACCESS_FORM_ENDPOINT;

    if (!endpoint) {
      setStatus(
        "Early access registration is not yet available."
      );
      return;
    }

    setSending(true);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          first_name: firstName,
          last_name: lastName,
          email,
          agents: selected,
          request_type: "early_access"
        })
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setSubmitted(true);
      form.reset();
      setSelected([]);
    } catch {
      setStatus(
        "We couldn't register your request. Please try again."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      className="book-demo-modal early-access-modal"
      aria-label={
        submitted
          ? "Early access registration successful"
          : "Get early access"
      }
      onClick={event => {
        if (event.target !== dialog.current) return;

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

      {submitted ? (
        <div className="book-demo-success">
          <div className="book-demo-success-icon">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="24"
                cy="24"
                r="20"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M15 24L21 30L33 18"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h2>You're on the list!</h2>

          <p>
            We're excited to have you among our early users!
          </p>

          <p>
            We'll be in touch as soon as your AI agents
            are ready to meet you. We can't wait to show
            you what's possible.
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
        <>
          <div className="book-demo-heading">
            <h2>Be among the first.</h2>

            <p>
              Get early access to specialised AI agents
              and discover a new way to run your operations.
            </p>
          </div>

          <form onSubmit={submit} noValidate>

            {status && (
              <div
                className="book-demo-error"
                role="alert"
              >
                <span className="book-demo-error-icon">
                  !
                </span>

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
                  autoComplete="given-name"
                  autoFocus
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
                Work email *
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </label>
            </div>

            <fieldset className="early-access-agents">
              <legend>
                Which agents are you the most interested in?
              </legend>

              <div className="early-access-agent-grid">
                {agents.map(agent => (
                  <label
                    className="early-access-agent"
                    key={agent}
                  >
                    <input
                      type="checkbox"
                      checked={selected.includes(agent)}
                      onChange={() => toggleAgent(agent)}
                    />
                    <span>{agent}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="book-demo-actions">
              <button
                type="submit"
                className="cta"
                disabled={sending}
              >
                {sending
                  ? "Submitting..."
                  : "Request early access"}
              </button>
            </div>
          </form>
        </>
      )}
    </dialog>
  );
}
