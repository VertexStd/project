import { WishlistView } from "@/components/commerce/WishlistView";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Wishlist",
  path: "/wishlist",
  description: "Your saved LUMIÈRE pieces, kept for later.",
});

export default function WishlistPage() {
  return <WishlistView />;
}
