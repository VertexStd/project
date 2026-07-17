"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Camera, MessageCircleHeart, Sparkles, Wand2 } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { stagger } from "@/animations/variants";
import { useUI } from "@/components/providers/UIProvider";

const EXPERIENCES = [
  {
    icon: Camera,
    title: "AI Shade Finder",
    copy: "Match your foundation in seconds from a single selfie, with a confidence score.",
    href: "/shade-finder",
    cta: "Find your shade",
  },
  {
    icon: Wand2,
    title: "Virtual Try-On",
    copy: "Preview lip, cheek, and eye color live before you commit. See it your way.",
    href: "/virtual-try-on",
    cta: "Try it on",
  },
  {
    icon: Sparkles,
    title: "Beauty Quiz",
    copy: "A ten-step consultation that builds a routine tailored entirely to you.",
    href: "/quiz",
    cta: "Take the quiz",
  },
  {
    icon: MessageCircleHeart,
    title: "Beauty Concierge",
    copy: "Chat with your personal advisor for routines, ingredients, and gifting.",
    href: "#",
    cta: "Ask the advisor",
    assistant: true,
  },
];

export function ExperienceSection() {
  const { openAssistant } = useUI();

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      {EXPERIENCES.map((exp) => {
        const Icon = exp.icon;
        const inner = (
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="group border-line bg-cream hover:border-gold/50 flex h-full flex-col rounded-lg border p-7 transition-colors"
          >
            <span className="bg-champagne/60 text-cocoa group-hover:gradient-gold group-hover:text-espresso flex h-12 w-12 items-center justify-center rounded-full transition-colors">
              <Icon size={22} />
            </span>
            <h3 className="font-display text-espresso mt-6 text-2xl">
              {exp.title}
            </h3>
            <p className="text-taupe mt-3 flex-1 text-sm leading-relaxed">
              {exp.copy}
            </p>
            <span className="text-gold mt-6 text-[0.7rem] tracking-[0.2em] uppercase">
              {exp.cta} →
            </span>
          </motion.div>
        );

        return (
          <Reveal as="div" key={exp.title} className="h-full">
            {exp.assistant ? (
              <button
                type="button"
                onClick={() => openAssistant()}
                className="h-full w-full text-left"
              >
                {inner}
              </button>
            ) : (
              <Link href={exp.href} className="block h-full">
                {inner}
              </Link>
            )}
          </Reveal>
        );
      })}
    </motion.div>
  );
}
