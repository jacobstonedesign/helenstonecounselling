"use client";

import { useState, FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className="rounded-xl bg-sage-light p-6 text-sage-dark">
        Thank you &mdash; your message has been sent. Helen will get back to
        you as soon as she can.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-sage-dark mb-1">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full rounded-lg border border-sage-light bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sage"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-sage-dark mb-1">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded-lg border border-sage-light bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sage"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-sage-dark mb-1">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full rounded-lg border border-sage-light bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sage"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center rounded-full bg-sage px-7 py-3 text-white hover:bg-sage-dark transition-colors disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Send message"}
      </button>

      {status === "error" && (
        <p className="text-sm text-red-600">
          Something went wrong sending your message &mdash; please try again,
          or email directly.
        </p>
      )}
    </form>
  );
}
