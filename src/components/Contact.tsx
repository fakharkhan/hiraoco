"use client";

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-stone-100/50">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl mx-auto text-center">
          <div className="section-line mx-auto mb-6" />
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4">
            Reservations
          </h2>
          <p className="text-muted text-lg mb-12">
            Reserve your table for an intimate dining experience. For parties of
            6 or more, please call us directly.
          </p>

          {submitted ? (
            <div className="rounded-2xl border border-border bg-background p-8 text-center">
              <p className="font-display text-xl text-foreground mb-2">
                Thank you for your request.
              </p>
              <p className="text-muted">
                We&apos;ll confirm your reservation by phone or email shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border bg-background p-8 shadow-sm"
            >
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label
                    htmlFor="date"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Date
                  </label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    required
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  />
                </div>
                <div>
                  <label
                    htmlFor="time"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Time
                  </label>
                  <input
                    id="time"
                    name="time"
                    type="time"
                    required
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  />
                </div>
              </div>
              <div className="mb-6">
                <label
                  htmlFor="guests"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Party size
                </label>
                <select
                  id="guests"
                  name="guests"
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                >
                  <option value="">Select</option>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "guest" : "guests"}
                    </option>
                  ))}
                  <option value="6+">6+ guests (we&apos;ll call to confirm)</option>
                </select>
              </div>
              <div className="mb-8">
                <label
                  htmlFor="notes"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Special requests (optional)
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                  placeholder="Dietary needs, occasion, etc."
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-foreground py-4 text-base font-medium text-background hover:bg-accent transition-colors"
              >
                Request reservation
              </button>
            </form>
          )}

          <p className="mt-8 text-sm text-muted">
            Prefer to call?{" "}
            <a
              href="tel:+12145551234"
              className="font-medium text-foreground hover:text-accent"
            >
              (214) 555-1234
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
