import Image from "next/image";
import {
  EditorialMedia,
  motifForCategory,
  type Motif,
} from "@/components/ui/EditorialMedia";
import { imageForProduct } from "@/lib/product-images";
import { cn } from "@/lib/utils";

interface ProductImageProps {
  seed: string;
  alt: string;
  src?: string;
  motif?: Motif;
  category?: string;
  className?: string;
  rounded?: boolean;
  priority?: boolean;
  fill?: boolean;
  sizes?: string;
}

/**
 * Renders a real product/editorial photo when available, otherwise falls back
 * to the deterministic EditorialMedia gradient system.
 */
export function ProductImage({
  seed,
  alt,
  src,
  motif,
  category,
  className,
  rounded = true,
  priority = false,
  fill = true,
  sizes = "(max-width: 768px) 50vw, 25vw",
}: ProductImageProps) {
  const resolved = src ?? imageForProduct(seed);

  if (!resolved) {
    return (
      <EditorialMedia
        seed={seed}
        motif={motif ?? (category ? motifForCategory(category) : "bottle")}
        label={alt}
        className={className}
        rounded={rounded}
      />
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden",
        rounded && "rounded-lg",
        fill ? "h-full w-full" : className,
      )}
    >
      <Image
        src={resolved}
        alt={alt}
        fill={fill}
        priority={priority}
        sizes={sizes}
        className={cn("object-cover", fill ? className : undefined)}
      />
    </div>
  );
}
