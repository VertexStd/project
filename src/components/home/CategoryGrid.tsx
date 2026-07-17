"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { stagger } from "@/animations/variants";
import { imageForCategory } from "@/lib/product-images";

const CATEGORIES = [
  { key: "face", label: "Face", href: "/shop?category=face" },
  { key: "eyes", label: "Eyes", href: "/shop?category=eyes" },
  { key: "lips", label: "Lips", href: "/shop?category=lips" },
  { key: "skincare", label: "Skincare", href: "/shop?category=skincare" },
  { key: "fragrance", label: "Fragrance", href: "/shop?category=fragrance" },
  { key: "sets", label: "Gifts & Bundles", href: "/shop?category=sets" },
];

/** ZERO-style popular categories grid with real photography. */
export function CategoryGrid() {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6"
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
                <Image
                  src={imageForCategory(cat.key)}
                  alt={cat.label}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 16vw"
                />
              </motion.div>
              <div className="from-espresso/50 absolute inset-0 flex items-end bg-gradient-to-t to-transparent p-4">
                <span className="font-display text-cream flex items-center gap-1 text-lg md:text-xl">
                  {cat.label}
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
