"use client";

import { useState } from "react";
import { Check, Mail, MessageCircleHeart, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useUI } from "@/components/providers/UIProvider";
import { SITE } from "@/lib/site";

export function ContactForm() {
  const { openAssistant } = useUI();
  const [sent, setSent] = useState(false);

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <div>
        <div className="space-y-6">
          <ContactMethod
            icon={<MessageCircleHeart size={20} />}
            title="Beauty Concierge"
            detail="Instant answers, day or night"
            action={
              <button
                type="button"
                onClick={() => openAssistant()}
                className="link-underline text-espresso text-sm"
              >
                Start a chat
              </button>
            }
          />
          <ContactMethod
            icon={<Mail size={20} />}
            title="Email"
            detail={SITE.email}
            action={
              <a
                href={`mailto:${SITE.email}`}
                className="link-underline text-espresso text-sm"
              >
                Write to us
              </a>
            }
          />
          <ContactMethod
            icon={<Phone size={20} />}
            title="Call"
            detail={SITE.phone}
            action={
              <span className="text-taupe text-sm">Mon–Fri, 9–6 EST</span>
            }
          />
        </div>
      </div>

      {sent ? (
        <div className="border-line bg-cream flex flex-col items-center justify-center rounded-lg border p-10 text-center">
          <span className="gradient-gold flex h-14 w-14 items-center justify-center rounded-full">
            <Check size={26} className="text-espresso" />
          </span>
          <h2 className="font-display text-espresso mt-6 text-3xl">
            Message received
          </h2>
          <p className="text-taupe mt-2">
            Our concierge will respond within one business day.
          </p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="border-line bg-cream rounded-lg border p-8"
        >
          <div className="grid gap-4">
            <Field id="c-name" label="Your name" required autoComplete="name" />
            <Field
              id="c-email"
              label="Email address"
              type="email"
              required
              autoComplete="email"
            />
            <div>
              <label htmlFor="c-message" className="sr-only">
                Message
              </label>
              <textarea
                id="c-message"
                rows={5}
                required
                placeholder="How can we help?"
                className="border-line bg-canvas focus:border-espresso w-full resize-none rounded-md border p-4 text-sm focus:outline-none"
              />
            </div>
            <Button type="submit" variant="dark" fullWidth>
              Send message
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}

function ContactMethod({
  icon,
  title,
  detail,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  detail: string;
  action: React.ReactNode;
}) {
  return (
    <div className="border-line bg-cream flex items-start gap-4 rounded-lg border p-6">
      <span className="bg-champagne/60 text-cocoa flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
        {icon}
      </span>
      <div>
        <p className="font-display text-espresso text-xl">{title}</p>
        <p className="text-taupe text-sm">{detail}</p>
        <div className="mt-2">{action}</div>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  ...props
}: {
  id: string;
  label: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        placeholder={label}
        {...props}
        className="border-line bg-canvas focus:border-espresso h-12 w-full rounded-md border px-4 text-sm focus:outline-none"
      />
    </div>
  );
}
