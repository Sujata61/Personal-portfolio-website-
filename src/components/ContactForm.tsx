"use client";

import { useState } from "react";
import { Send } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

const formSubmitEndpoint = "https://formsubmit.co/ajax/growsujata@gmail.com";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") ?? "");
    const phone = String(formData.get("phone") ?? "");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    if (phone.replace(/\D/g, "").length < 7) {
      setStatus("error");
      setMessage("Please enter a valid phone number.");
      return;
    }

    formData.append("_subject", "New consultation request from Sujata Shrestha website");
    formData.append("_template", "table");
    formData.append("_captcha", "false");

    const response = await fetch(formSubmitEndpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData,
    });

    if (!response.ok) {
      const data = await response.json().catch(() => null);
      setStatus("error");
      setMessage(data?.message ?? "Please check your details and try again.");
      return;
    }

    form.reset();
    setStatus("success");
    setMessage("Thank you. Your consultation request has been received.");
  }

  return (
    <form onSubmit={onSubmit} className="glass rounded-3xl p-5 sm:p-8">
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" placeholder="Your full name" required />
        <Field label="Phone no" name="phone" placeholder="98XXXXXXXX" required />
        <Field label="Email" name="email" type="email" placeholder="you@example.com" required />
        <Field label="Business name" name="businessName" placeholder="Company or brand" required />
        <label className="sm:col-span-2">
          <span className="text-sm font-semibold text-slate-200">Service interested in</span>
          <select
            name="service"
            required
            className="focus-ring mt-2 min-h-12 w-full rounded-2xl border border-white/10 bg-black/45 px-4 text-sm text-white"
          >
            <option value="">Select a service</option>
            <option>AI Marketing Strategy</option>
            <option>Marketing Automation</option>
            <option>AI Content Creation</option>
            <option>Digital Growth Consulting</option>
            <option>Meta Ads & Performance Marketing</option>
            <option>Website & Funnel Strategy</option>
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className="text-sm font-semibold text-slate-200">Message</span>
          <textarea
            name="message"
            required
            rows={5}
            placeholder="Tell Sujata about your goals, current challenge, and timeline."
            className="focus-ring mt-2 w-full resize-none rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-sm leading-6 text-white placeholder:text-slate-600"
          />
        </label>
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="focus-ring mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-6 text-sm font-bold text-white shadow-[0_18px_50px_rgba(59,130,246,0.35)] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        <Send className="h-4 w-4" />
        {status === "submitting" ? "Sending..." : "Send Request"}
      </button>
      {message ? (
        <p className={`mt-4 text-sm ${status === "success" ? "text-cyan-200" : "text-red-300"}`}>{message}</p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <label>
      <span className="text-sm font-semibold text-slate-200">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="focus-ring mt-2 min-h-12 w-full rounded-2xl border border-white/10 bg-black/45 px-4 text-sm text-white placeholder:text-slate-600"
      />
    </label>
  );
}
