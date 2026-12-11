"use client";

import { useEffect, useRef, useState } from "react";

const profiles: Record<string, boolean> = {
  Parker: false,
  Iris: true,
  Ian: false,
  Owen: false,
  Maya: true,
  Chloe: true,
  Rose: true,
  Paul: false
};

function track(
  event: string,
  agent: string
) {
  const analytics = window as Window & {
    dataLayer?: Record<string, unknown>[];
  };

  analytics.dataLayer = analytics.dataLayer || [];

  analytics.dataLayer.push({
    event,
    agent_name: agent,
    page_path: window.location.pathname
  });
}

export default function AgentInterviewModal() {
  const dialog = useRef<HTMLDialogElement>(null);

  const [agent, setAgent] = useState("Iris");
  const [status, setStatus] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const female = profiles[agent] === true;
  const possessive = female ? "her" : "his";
  const object = female ? "her" : "him";
  const subject = female ? "she" : "he";

  useEffect(() => {
    const element = dialog.current;

    function openModal(event: Event) {
      if (!element || element.open) return;

      const name = (
        event as CustomEvent<{ agent: string }>
      ).detail?.agent;

      if (!name || !(name in profiles)) return;

      setAgent(name);
      setStatus(
        process.env.NODE_ENV === "development"
          ? "Please enter a valid email address."
          : ""
      );
      setSubmitted(false);

      track("agent_interview_click", name);

      element.showModal();
      document.body.style.overflow = "hidden";

      requestAnimationFrame(() => {
        element.querySelector<HTMLInputElement>(
          'input[name="email"]'
        )?.focus();
      });
    }

    function closeModal() {
      document.body.style.overflow = "";
    }

    window.addEventListener(
      "open-agent-interview",
      openModal
    );

    element?.addEventListener("close", closeModal);

    return () => {
      window.removeEventListener(
        "open-agent-interview",
        openModal
      );

      element?.removeEventListener("close", closeModal);
    };
  }, []);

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

    const email = String(
      new FormData(form).get("email") || ""
    ).trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Please enter a valid email address.");
      return;
    }

    setStatus("");

    // Local design preview.
    if (process.env.NODE_ENV === "development") {
      setSubmitted(true);
      return;
    }

    const endpoint =
      process.env.NEXT_PUBLIC_INTERVIEW_FORM_ENDPOINT;

    if (!endpoint) {
      setStatus(
        "Interview registration is not yet available."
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
          email,
          agent,
          request_type: "agent_interview"
        })
      });

      if (!response.ok) throw new Error();

      track("agent_interview_registration", agent);

      setSubmitted(true);
      form.reset();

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
      className="book-demo-modal agent-interview-modal"
      aria-label={`Interview ${agent}`}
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

          <h2>It's a date!</h2>

          <p>
            Thank you for your interest in meeting {agent}!
          </p>

          <p>
            We'll let you know as soon as {subject}'s ready
            for {possessive} first interviews.
            We can't wait to introduce you.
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

            <h2>
              {agent} is preparing for {possessive}
              {" "}first interviews.
            </h2>

            <p>
              Soon, you'll be able to interview {agent},
              explore {possessive} skills and discover how
              {" "}{subject} could fit into your supply chain team.
            </p>

            <p>
              Want to be among the first to meet {object}?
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
                  <p>{status}</p>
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
              <label className="book-demo-full">
                Email *
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoFocus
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
                {sending
                  ? "Submitting..."
                  : `Notify me when ${subject}'s ready`}
              </button>
            </div>

          </form>
        </>
      )}
    </dialog>
  );
}
