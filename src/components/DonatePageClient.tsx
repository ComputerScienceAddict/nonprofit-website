"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { donate } from "@/config/content";
import DonationForm from "./DonationForm";

function DonateContentInner() {
  const searchParams = useSearchParams();
  const success = searchParams.get("success") === "true";
  const canceled = searchParams.get("canceled") === "true";

  if (success) {
    return (
      <div className="max-w-xl mx-auto text-center">
        <div className="w-12 h-px bg-[var(--accent)] mx-auto mb-8" />
        <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-tight text-[var(--foreground)] mb-4">
          Thank you.
        </h2>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          Your donation was received. You&rsquo;re changing lives with your love.
        </p>
      </div>
    );
  }

  if (canceled) {
    return (
      <div className="max-w-xl mx-auto text-center">
        <p className="text-[var(--muted)] mb-8">Checkout was canceled. You can try again whenever you&rsquo;re ready.</p>
        <DonationForm />
      </div>
    );
  }

  return (
    <>
      <div className="max-w-2xl mx-auto text-center mb-12">
        <div className="w-12 h-px bg-[var(--accent)] mx-auto mb-8" />
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.15] tracking-tight text-[var(--foreground)]">
          Thank you for your generosity
        </h2>
        <p className="mt-5 sm:mt-6 text-base sm:text-lg text-[var(--muted)] leading-relaxed">
          {donate.monthlyCta}
        </p>
      </div>
      <DonationForm />
    </>
  );
}

export default function DonatePageClient() {
  return (
    <Suspense fallback={<div className="min-h-[200px]" />}>
      <DonateContentInner />
    </Suspense>
  );
}
