"use client";

import { useState, FormEvent } from "react";

interface EmailFormProps {
  source: string;
  variant?: "hero" | "banner";
}

export default function EmailForm({ source, variant = "hero" }: EmailFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
    }
  }

  if (variant === "banner") {
    return (
      <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            disabled={status === "loading" || status === "success"}
            className="flex-1 px-5 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white/50 transition-colors disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={status === "loading" || status === "success"}
            className="px-6 py-3.5 rounded-2xl font-display font-700 text-dark bg-[#c8e6a0] hover:bg-[#a8d46e] transition-colors disabled:opacity-60 whitespace-nowrap"
            style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700 }}
          >
            {status === "loading"
              ? "Joining…"
              : status === "success"
              ? "✓ You're on the list"
              : "Join waitlist"}
          </button>
        </div>
        {status === "error" && (
          <p className="mt-2 text-sm text-red-300">{errorMessage}</p>
        )}
        {status === "success" && (
          <p className="mt-2 text-sm text-[#c8e6a0]">✓ You&apos;re on the list! We&apos;ll be in touch.</p>
        )}
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          disabled={status === "loading" || status === "success"}
          className="flex-1 px-5 py-3.5 rounded-2xl border-2 border-[#e8e4de] bg-white focus:outline-none focus:border-[#a8d46e] transition-colors text-dark placeholder-[#9a9590] disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={status === "loading" || status === "success"}
          className="px-6 py-3.5 rounded-2xl text-dark font-semibold transition-colors disabled:opacity-60 whitespace-nowrap"
          style={{
            fontFamily: "Nunito, sans-serif",
            fontWeight: 700,
            backgroundColor: status === "success" ? "#a8d46e" : "#c8e6a0",
          }}
          onMouseEnter={(e) => {
            if (status === "idle") (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#a8d46e";
          }}
          onMouseLeave={(e) => {
            if (status === "idle") (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#c8e6a0";
          }}
        >
          {status === "loading"
            ? "Joining…"
            : status === "success"
            ? "✓ You're on the list"
            : "Try Doobie free ✦"}
        </button>
      </div>
      {status === "error" && (
        <p className="mt-2 text-sm text-red-500">{errorMessage}</p>
      )}
    </form>
  );
}
