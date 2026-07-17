import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS, getProductBySlug, getRelated } from "@/lib/products";
import {
  buildMetadata,
  breadcrumbSchema,
  productSchema,
  faqSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProductDetail } from "@/components/product/ProductDetail";
import { ProductResults } from "@/components/product/ProductResults";
import { ProductReviews } from "@/components/product/ProductReviews";
import { ProductQA } from "@/components/product/ProductQA";
import { FrequentlyBought } from "@/components/product/FrequentlyBought";
import { RecentlyViewed } from "@/components/commerce/RecentlyViewed";
import { ProductRail } from "@/components/commerce/ProductRail";
import { Section, SectionHeader } from "@/components/ui/Section";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return buildMetadata({ title: "Not found" });
  return buildMetadata({
    title: product.name,
    description: product.description,
    path: `/product/${product.slug}`,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelated(product);

  return (
    <>
      <JsonLd
        data={[
          productSchema(product),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Shop", url: "/shop" },
            { name: product.name, url: `/product/${product.slug}` },
          ]),
          faqSchema(product.qanda),
        ]}
      />

      <ProductDetail product={product} />

      {product.clinicalResults && (
        <Section className="bg-cream">
          <div className="container-lux">
            <ProductResults product={product} />
          </div>
        </Section>
      )}

      <Section>
        <div className="container-lux">
          <SectionHeader
            eyebrow="Complete the ritual"
            title="Frequently bought together"
          />
          <div className="mt-10">
            <FrequentlyBought main={product} extras={related} />
          </div>
        </div>
      </Section>

      <Section id="reviews" className="bg-cream">
        <div className="container-lux">
          <SectionHeader eyebrow="Client reviews" title="Loved & reviewed" />
          <div className="mt-12">
            <ProductReviews product={product} />
          </div>
        </div>
      </Section>

      <Section>
        <div className="container-lux">
          <SectionHeader eyebrow="Questions & answers" title="Ask the house" />
          <div className="mt-12">
            <ProductQA items={product.qanda} />
          </div>
        </div>
      </Section>

      <Section className="bg-cream">
        <div className="container-lux">
          <SectionHeader
            eyebrow="You may also love"
            title="Recommended for you"
          />
          <div className="mt-12">
            <ProductRail products={related} ariaLabel="Recommended products" />
          </div>
        </div>
      </Section>

      <RecentlyViewed excludeId={product.id} />
    </>
  );
}
