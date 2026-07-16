import { Checkout } from "@/components/checkout/Checkout";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Checkout",
  path: "/checkout",
  description: "Secure luxury checkout at LUMIÈRE.",
});

export default function CheckoutPage() {
  return <Checkout />;
}
