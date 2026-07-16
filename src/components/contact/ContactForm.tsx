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
          <ContactMethod icon={<MessageCircleHeart size={20} />} title="Beauty Concierge" detail="Instant answers, day or night" action={<button type="button" onClick={() => openAssistant()} className="link-underline text-sm text-espresso">Start a chat</button>} />
          <ContactMethod icon={<Mail size={20} />} title="Email" detail={SITE.email} action={<a href={`mailto:${SITE.email}`} className="link-underline text-sm text-espresso">Write to us</a>} />
          <ContactMethod icon={<Phone size={20} />} title="Call" detail={SITE.phone} action={<span className="text-sm text-taupe">Mon–Fri, 9–6 EST</span>} />
        </div>
      </div>

      {sent ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-line bg-cream p-10 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full gradient-gold"><Check size={26} className="text-espresso" /></span>
          <h2 className="mt-6 font-display text-3xl text-espresso">Message received</h2>
          <p className="mt-2 text-taupe">Our concierge will respond within one business day.</p>
        </div>
      ) : (
        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="rounded-lg border border-line bg-cream p-8"
        >
          <div className="grid gap-4">
            <Field id="c-name" label="Your name" required autoComplete="name" />
            <Field id="c-email" label="Email address" type="email" required autoComplete="email" />
            <div>
              <label htmlFor="c-message" className="sr-only">Message</label>
              <textarea id="c-message" rows={5} required placeholder="How can we help?" className="w-full resize-none rounded-md border border-line bg-canvas p-4 text-sm focus:border-espresso focus:outline-none" />
            </div>
            <Button type="submit" variant="dark" fullWidth>Send message</Button>
          </div>
        </form>
      )}
    </div>
  );
}

function ContactMethod({ icon, title, detail, action }: { icon: React.ReactNode; title: string; detail: string; action: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4 rounded-lg border border-line bg-cream p-6">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-champagne/60 text-cocoa">{icon}</span>
      <div>
        <p className="font-display text-xl text-espresso">{title}</p>
        <p className="text-sm text-taupe">{detail}</p>
        <div className="mt-2">{action}</div>
      </div>
    </div>
  );
}

function Field({ id, label, ...props }: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">{label}</label>
      <input id={id} placeholder={label} {...props} className="h-12 w-full rounded-md border border-line bg-canvas px-4 text-sm focus:border-espresso focus:outline-none" />
    </div>
  );
}
