"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS, CATEGORIES } from "@/lib/products";
import { ProductCard } from "@/components/commerce/ProductCard";
import { cn } from "@/lib/utils";
import type { ProductCategory } from "@/types";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating" | "new";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "rating", label: "Top rated" },
  { key: "price-asc", label: "Price: Low to High" },
  { key: "price-desc", label: "Price: High to Low" },
  { key: "new", label: "Newest" },
];

const CONCERNS = [
  "dryness",
  "fine-lines",
  "uneven-tone",
  "dullness",
  "pores",
  "longevity",
];

const FINISHES = ["matte", "satin", "dewy", "radiant", "natural"];

export function ShopView() {
  const params = useSearchParams();
  const initialCategory = params.get("category") as ProductCategory | null;
  const initialFilter = params.get("filter");
  const searchQuery = params.get("q")?.toLowerCase() ?? "";

  const [category, setCategory] = useState<ProductCategory | "all">(
    initialCategory ?? "all",
  );
  const [sort, setSort] = useState<SortKey>("featured");
  const [concerns, setConcerns] = useState<string[]>([]);
  const [finishes, setFinishes] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(150);
  const [onlyBestsellers, setOnlyBestsellers] = useState(
    initialFilter === "bestsellers",
  );
  const [onlyNew, setOnlyNew] = useState(initialFilter === "new");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (category !== "all") list = list.filter((p) => p.category === category);
    if (searchQuery)
      list = list.filter((p) =>
        [p.name, p.subtitle, ...p.tags]
          .join(" ")
          .toLowerCase()
          .includes(searchQuery),
      );
    if (concerns.length)
      list = list.filter((p) => concerns.some((c) => p.concerns.includes(c)));
    if (finishes.length)
      list = list.filter((p) => p.finish && finishes.includes(p.finish));
    list = list.filter((p) => p.price <= maxPrice);
    if (onlyBestsellers) list = list.filter((p) => p.bestseller);
    if (onlyNew) list = list.filter((p) => p.isNew || p.limited);

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "new":
        list.sort((a, b) => Number(b.isNew ?? 0) - Number(a.isNew ?? 0));
        break;
      default:
        list.sort(
          (a, b) => Number(b.bestseller ?? 0) - Number(a.bestseller ?? 0),
        );
    }
    return list;
  }, [
    category,
    searchQuery,
    concerns,
    finishes,
    maxPrice,
    onlyBestsellers,
    onlyNew,
    sort,
  ]);

  function toggle(
    list: string[],
    value: string,
    setter: (v: string[]) => void,
  ) {
    setter(
      list.includes(value) ? list.filter((v) => v !== value) : [...list, value],
    );
  }

  const filterPanel = (
    <div className="space-y-8">
      <FilterGroup title="Category">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={cn(
            "filter-chip",
            category === "all" && "filter-chip-active",
          )}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setCategory(c.key)}
            className={cn(
              "filter-chip",
              category === c.key && "filter-chip-active",
            )}
          >
            {c.label}
          </button>
        ))}
      </FilterGroup>

      <FilterGroup title="Concern">
        {CONCERNS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => toggle(concerns, c, setConcerns)}
            className={cn(
              "filter-chip capitalize",
              concerns.includes(c) && "filter-chip-active",
            )}
          >
            {c.replace("-", " ")}
          </button>
        ))}
      </FilterGroup>

      <FilterGroup title="Finish">
        {FINISHES.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => toggle(finishes, f, setFinishes)}
            className={cn(
              "filter-chip capitalize",
              finishes.includes(f) && "filter-chip-active",
            )}
          >
            {f}
          </button>
        ))}
      </FilterGroup>

      <div>
        <h3 className="text-espresso text-[0.7rem] tracking-[0.2em] uppercase">
          Max price: ${maxPrice}
        </h3>
        <input
          type="range"
          min={20}
          max={150}
          step={5}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="accent-espresso mt-4 w-full"
          aria-label="Maximum price"
        />
      </div>

      <div className="space-y-3">
        <label className="text-cocoa flex items-center gap-3 text-sm">
          <input
            type="checkbox"
            checked={onlyBestsellers}
            onChange={(e) => setOnlyBestsellers(e.target.checked)}
            className="accent-espresso h-4 w-4"
          />
          Bestsellers only
        </label>
        <label className="text-cocoa flex items-center gap-3 text-sm">
          <input
            type="checkbox"
            checked={onlyNew}
            onChange={(e) => setOnlyNew(e.target.checked)}
            className="accent-espresso h-4 w-4"
          />
          New & limited
        </label>
      </div>
    </div>
  );

  return (
    <div className="container-lux pt-36 pb-24">
      {/* Header */}
      <div className="border-line border-b pb-8">
        <span className="eyebrow">The Boutique</span>
        <h1 className="font-display text-foreground mt-4 text-5xl md:text-6xl">
          {category === "all"
            ? "All Products"
            : CATEGORIES.find((c) => c.key === category)?.label}
        </h1>
        <p className="text-muted-foreground mt-3">
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 py-6">
        <button
          type="button"
          onClick={() => setFiltersOpen(true)}
          className="border-line text-muted-foreground hover:text-foreground flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs tracking-[0.15em] uppercase lg:hidden"
        >
          <SlidersHorizontal size={15} /> Filters
        </button>
        <div className="ml-auto flex items-center gap-3">
          <label
            htmlFor="sort"
            className="text-muted-foreground text-xs tracking-[0.15em] uppercase"
          >
            Sort
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="border-line bg-surface text-foreground focus:border-gold rounded-full border px-4 py-2.5 text-sm focus:outline-none"
          >
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
        {/* Desktop filters */}
        <aside className="hidden lg:block">
          <div className="sticky top-32">{filterPanel}</div>
        </aside>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="flex min-h-[40vh] items-center justify-center text-center">
            <div>
              <p className="font-display text-foreground text-3xl">No matches</p>
              <p className="text-muted-foreground mt-2">Try adjusting your filters.</p>
            </div>
          </div>
        ) : (
          <motion.ul
            layout
            className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3"
          >
            {filtered.map((product) => (
              <motion.li layout key={product.id}>
                <ProductCard product={product} />
              </motion.li>
            ))}
          </motion.ul>
        )}
      </div>

      {/* Mobile filter drawer */}
      {filtersOpen && (
        <div className="fixed inset-0 z-[200] lg:hidden">
          <div
            className="bg-espresso/40 absolute inset-0 backdrop-blur-sm"
            onClick={() => setFiltersOpen(false)}
          />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            className="bg-surface absolute top-0 left-0 h-full w-80 max-w-[85%] overflow-y-auto p-6"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-foreground text-2xl">Filters</h2>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters"
                className="text-foreground"
              >
                <X size={20} />
              </button>
            </div>
            {filterPanel}
          </motion.div>
        </div>
      )}
    </div>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-espresso text-[0.7rem] tracking-[0.2em] uppercase">
        {title}
      </h3>
      <div className="mt-4 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
