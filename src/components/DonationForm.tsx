"use client";

import { useState } from "react";
import { donate } from "@/config/content";

const PRESETS = [25, 50, 100, 250, 500];

export default function DonationForm() {
  const [amount, setAmount] = useState<number | "other">(50);
  const [customAmount, setCustomAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const value = amount === "other" ? Number(customAmount) || 0 : amount;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (value < 1) {
      setError("Please enter an amount.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: value }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      if (data.url) window.location.href = data.url;
      else throw new Error("No checkout URL");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start checkout. Please try again.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto text-left">
      <p className="text-sm text-[var(--muted)] mb-4">Choose an amount (USD)</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {PRESETS.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setAmount(n)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors ${
              amount === n
                ? "bg-[var(--primary)] text-white"
                : "bg-[var(--cream)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--primary)]"
            }`}
          >
            ${n}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setAmount("other")}
          className={`px-4 py-2.5 text-sm font-medium transition-colors ${
            amount === "other"
              ? "bg-[var(--primary)] text-white"
              : "bg-[var(--cream)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--primary)]"
          }`}
        >
          Other
        </button>
      </div>
      {amount === "other" && (
        <div className="mb-6">
          <label htmlFor="custom-amount" className="sr-only">
            Custom amount (USD)
          </label>
          <div className="flex items-center border-b border-[var(--border)] focus-within:border-[var(--primary)] transition-colors">
            <span className="text-[var(--muted)] mr-2">$</span>
            <input
              id="custom-amount"
              type="number"
              min="1"
              step="1"
              placeholder="0"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="w-full py-3 bg-transparent text-[var(--foreground)] placeholder-[var(--muted)] focus:outline-none"
            />
          </div>
        </div>
      )}
      {error && (
        <p className="text-sm text-red-600 mb-4" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={loading || value < 1}
        className="w-full py-4 bg-[var(--primary)] text-white text-sm font-medium tracking-wide hover:bg-[var(--primary-light)] disabled:opacity-50 disabled:pointer-events-none transition-colors"
      >
        {loading ? "Taking you to checkout…" : `Donate $${value}`}
      </button>
      <p className="mt-4 text-xs text-[var(--muted)] text-center">
        Secure payment powered by Stripe.
      </p>
      {donate.url && donate.url !== "https://example.com/donate" && (
        <p className="mt-3 text-xs text-[var(--muted)] text-center">
          Prefer another method?{" "}
          <a href={donate.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--primary)]">
            Donate here
          </a>
        </p>
      )}
    </form>
  );
}
