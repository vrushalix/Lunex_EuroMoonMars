"use client";

import { FormEvent, useState } from "react";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error ?? "We could not process your subscription.");
      }

      setEmail("");
      setMessage("Check your inbox to confirm your subscription.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "We could not process your subscription.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="subscribe-section" aria-labelledby="subscribe-heading">
      <div>
        <p className="listing-kicker">The Lunex letter</p>
        <h2 id="subscribe-heading">New reporting, when it is ready.</h2>
      </div>
      <form className="subscribe-form" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="subscriber-email">Email address</label>
        <input
          id="subscriber-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Subscribing" : "Subscribe"}
        </button>
        <p className="form-message" aria-live="polite">{message}</p>
      </form>
    </section>
  );
}
