import { getBestsellers, PRODUCTS } from "@/lib/products";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { StorySplit } from "@/components/home/StorySplit";
import { Testimonials } from "@/components/home/Testimonials";
import { RewardsTeaser } from "@/components/home/RewardsTeaser";
import { ProductRail } from "@/components/commerce/ProductRail";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  path: "/",
  description:
    "LUMIÈRE — a house of modern luxury beauty. Discover clinically-proven skincare, couture color, an AI shade finder, virtual try-on, and a personal beauty concierge.",
});

export default function HomePage() {
  const bestsellers = getBestsellers();
  const newArrivals = Array.from(
    new Map(
      [...PRODUCTS.filter((p) => p.isNew || p.limited), ...PRODUCTS].map((p) => [
        p.id,
        p,
      ]),
    ).values(),
  ).slice(0, 8);

  return (
    <>
      <Hero />
      <Marquee />

      <Section>
        <div className="container-lux">
          <SectionHeader
            eyebrow="Shop by category"
            title="Curated for every ritual"
            description="From a flawless complexion to couture color and clinical skincare, explore the pillars of the house."
          />
          <div className="mt-12">
            <CategoryGrid />
          </div>
        </div>
      </Section>

      <Section className="bg-cream">
        <div className="container-lux">
          <SectionHeader
            eyebrow="The bestsellers"
            title="Loved by thousands, worn everywhere"
            description="The heroes our clients return to again and again."
          />
          <div className="mt-12">
            <ProductRail products={bestsellers} ariaLabel="Bestselling products" />
          </div>
        </div>
      </Section>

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

      <Section className="bg-cream">
        <div className="container-lux">
          <StorySplit />
        </div>
      </Section>

      <Section>
        <div className="container-lux">
          <SectionHeader
            eyebrow="New & limited"
            title="The latest from the atelier"
          />
          <div className="mt-12">
            <ProductRail products={newArrivals} ariaLabel="New arrivals" />
          </div>
        </div>
      </Section>

      <Section className="bg-cream">
        <div className="container-lux">
          <Testimonials />
        </div>
      </Section>

      <Section>
        <div className="container-lux">
          <Reveal>
            <RewardsTeaser />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
