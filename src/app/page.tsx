import { getBestsellers } from "@/lib/products";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { BestsellersGrid } from "@/components/home/BestsellersGrid";
import { BundleSection } from "@/components/home/BundleSection";
import { ShopTheLook } from "@/components/home/ShopTheLook";
import { BeforeAfterHome } from "@/components/home/BeforeAfterHome";
import { BrandPromise } from "@/components/home/BrandPromise";
import { HowToUse } from "@/components/home/HowToUse";
import { Testimonials } from "@/components/home/Testimonials";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { Section, SectionHeader } from "@/components/ui/Section";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  path: "/",
  description:
    "LUMIÈRE — a house of modern luxury beauty. Discover clinically-proven skincare, couture color, an AI shade finder, virtual try-on, and a personal beauty concierge.",
});

export default function HomePage() {
  const bestsellers = getBestsellers();

  return (
    <>
      <Hero />
      <Marquee />

      {/* Bestsellers — ZERO-style grid with shade swatches */}
      <Section className="bg-cream">
        <div className="container-lux">
          <SectionHeader
            eyebrow="Our bestsellers"
            title="Loved by our community"
            description="The heroes our clients return to again and again."
          />
          <div className="mt-12">
            <BestsellersGrid products={bestsellers} />
          </div>
          <div className="mt-10 text-center">
            <a
              href="/shop"
              className="link-underline text-cocoa hover:text-espresso text-[0.7rem] tracking-[0.2em] uppercase"
            >
              View all products
            </a>
          </div>
        </div>
      </Section>

      {/* Bundle Up & Save */}
      <Section>
        <div className="container-lux">
          <BundleSection />
        </div>
      </Section>

      {/* Shop the Look */}
      <Section className="bg-cream">
        <div className="container-lux">
          <ShopTheLook />
        </div>
      </Section>

      {/* Popular Categories */}
      <Section>
        <div className="container-lux">
          <SectionHeader
            eyebrow="Explore"
            title="Popular categories"
          />
          <div className="mt-12">
            <CategoryGrid />
          </div>
        </div>
      </Section>

      {/* Before & After */}
      <Section className="bg-cream">
        <div className="container-lux">
          <BeforeAfterHome />
        </div>
      </Section>

      {/* Brand Promise */}
      <Section>
        <div className="container-lux">
          <BrandPromise />
        </div>
      </Section>

      {/* How to Use */}
      <Section className="bg-cream">
        <div className="container-lux">
          <HowToUse />
        </div>
      </Section>

      {/* Intelligent beauty tools */}
      <Section>
        <div className="container-lux">
          <SectionHeader
            align="center"
            eyebrow="Intelligent beauty"
            title="A personal consultation, reimagined"
            description="Technology in service of true personalization — so every recommendation feels made for you."
            className="mx-auto"
          />
          <div className="mt-14">
            <ExperienceSection />
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-cream">
        <div className="container-lux">
          <SectionHeader
            align="center"
            eyebrow="Client testimonials"
            title="What they say"
            className="mx-auto"
          />
          <div className="mt-12">
            <Testimonials />
          </div>
        </div>
      </Section>
    </>
  );
}
