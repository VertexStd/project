"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EditorialMedia, motifForCategory } from "@/components/ui/EditorialMedia";
import { Reveal } from "@/components/ui/Reveal";
import { stagger } from "@/animations/variants";

const CATEGORIES = [
  { key: "face", label: "Complexion", href: "/shop?category=face", motifSeed: "cat-face" },
  { key: "lips", label: "Lip", href: "/shop?category=lips", motifSeed: "cat-lips" },
  { key: "eyes", label: "Eyes", href: "/shop?category=eyes", motifSeed: "cat-eyes" },
  { key: "skincare", label: "Skincare", href: "/shop?category=skincare", motifSeed: "cat-skin" },
];

export function CategoryGrid() {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="grid grid-cols-2 gap-4 lg:grid-cols-4"
    >
      {CATEGORIES.map((cat) => (
        <Reveal as="div" key={cat.key}>
          <Link href={cat.href} className="group block">
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
              <motion.div
                className="h-full w-full"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <EditorialMedia
                  seed={cat.motifSeed}
                  motif={motifForCategory(cat.key)}
                  className="h-full w-full"
                  rounded={false}
                />
              </motion.div>
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-espresso/40 to-transparent p-5">
                <span className="flex items-center gap-1.5 font-display text-2xl text-cream">
                  {cat.label}
                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </div>
            </div>
          </Link>
        </Reveal>
      ))}
    </motion.div>
  );
}
