"use client";

import { useState, type FormEvent } from "react";

import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

/**
 * Marketing contact form UI only.
 * Backend submission will be connected in a later API phase.
 */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !phone || !email || !message) {
      setStatus("error");
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setIsSubmitting(false);
    setStatus("success");
    form.reset();
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <Input name="name" label="Full Name" required placeholder="Your name" />
      <Input name="phone" label="Phone" required placeholder="+91" />
      <Input name="email" type="email" label="Email" required placeholder="you@example.com" />
      <Input name="subject" label="Subject" placeholder="Airport transfer / Outstation trip" />
      <Textarea name="message" label="Message" required placeholder="Tell us your route and travel date" />
      <Button type="submit" isLoading={isSubmitting} fullWidth>
        Send Enquiry
      </Button>
      {status === "success" ? (
        <Alert variant="success" title="Enquiry captured">
          Thanks for reaching out. Our team will respond shortly. API delivery will be enabled in a
          later phase.
        </Alert>
      ) : null}
      {status === "error" ? (
        <Alert variant="error" title="Missing details">
          Please fill name, phone, email, and message to continue.
        </Alert>
      ) : null}
    </form>
  );
}
