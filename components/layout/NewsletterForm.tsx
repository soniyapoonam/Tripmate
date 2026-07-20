"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";

/**
 * Shell-only newsletter form UI for the dark footer.
 * Submission to the API will be wired in a later phase.
 */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) {
      setMessage("Please enter a valid email address.");
      return;
    }
    setMessage("Newsletter signup will be connected in a later phase.");
  };

  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate>
      <label className="sr-only" htmlFor="newsletter-email">
        Email for newsletter
      </label>
      <input
        id="newsletter-email"
        type="email"
        name="newsletter-email"
        placeholder="Your email address"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="min-h-12 w-full rounded-[14px] border border-white/15 bg-white/[0.04] px-4 text-sm text-white transition-all duration-300 placeholder:text-white/40 focus:border-primary focus:shadow-glow focus:outline-none"
      />
      <Button type="submit" size="sm" fullWidth>
        Subscribe
      </Button>
      {message ? <p className="text-xs text-primary-soft">{message}</p> : null}
    </form>
  );
}
