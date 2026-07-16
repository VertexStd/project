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
        [p.name, p.subtitle, ...p.tags].join(" ").toLowerCase().includes(searchQuery),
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
        list.sort((a, b) => Number(b.bestseller ?? 0) - Number(a.bestseller ?? 0));
    }
    return list;
  }, [category, searchQuery, concerns, finishes, maxPrice, onlyBestsellers, onlyNew, sort]);

  function toggle(list: string[], value: string, setter: (v: string[]) => void) {
    setter(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  }

  const filterPanel = (
    <div className="space-y-8">
      <FilterGroup title="Category">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={cn("filter-chip", category === "all" && "filter-chip-active")}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setCategory(c.key)}
            className={cn("filter-chip", category === c.key && "filter-chip-active")}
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
            className={cn("filter-chip capitalize", concerns.includes(c) && "filter-chip-active")}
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
            className={cn("filter-chip capitalize", finishes.includes(f) && "filter-chip-active")}
          >
            {f}
          </button>
        ))}
      </FilterGroup>

      <div>
        <h3 className="text-[0.7rem] uppercase tracking-[0.2em] text-espresso">
          Max price: ${maxPrice}
        </h3>
        <input
          type="range"
          min={20}
          max={150}
          step={5}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-4 w-full accent-espresso"
          aria-label="Maximum price"
        />
      </div>

      <div className="space-y-3">
        <label className="flex items-center gap-3 text-sm text-cocoa">
          <input
            type="checkbox"
            checked={onlyBestsellers}
            onChange={(e) => setOnlyBestsellers(e.target.checked)}
            className="h-4 w-4 accent-espresso"
          />
          Bestsellers only
        </label>
        <label className="flex items-center gap-3 text-sm text-cocoa">
          <input
            type="checkbox"
            checked={onlyNew}
            onChange={(e) => setOnlyNew(e.target.checked)}
            className="h-4 w-4 accent-espresso"
          />
          New & limited
        </label>
      </div>
    </div>
  );

  return (
    <div className="container-lux pb-24 pt-36">
      {/* Header */}
      <div className="border-b border-line pb-8">
        <span className="eyebrow">The Boutique</span>
        <h1 className="mt-4 font-display text-5xl text-espresso md:text-6xl">
          {category === "all"
            ? "All Products"
            : CATEGORIES.find((c) => c.key === category)?.label}
        </h1>
        <p className="mt-3 text-taupe">
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 py-6">
        <button
          type="button"
          onClick={() => setFiltersOpen(true)}
          className="flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-xs uppercase tracking-[0.15em] text-cocoa lg:hidden"
        >
          <SlidersHorizontal size={15} /> Filters
        </button>
        <div className="ml-auto flex items-center gap-3">
          <label htmlFor="sort" className="text-xs uppercase tracking-[0.15em] text-taupe">
            Sort
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-full border border-line bg-cream px-4 py-2.5 text-sm text-espresso focus:border-espresso focus:outline-none"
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
              <p className="font-display text-3xl text-espresso">No matches</p>
              <p className="mt-2 text-taupe">Try adjusting your filters.</p>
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
            className="absolute inset-0 bg-espresso/40 backdrop-blur-sm"
            onClick={() => setFiltersOpen(false)}
          />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            className="absolute left-0 top-0 h-full w-80 max-w-[85%] overflow-y-auto bg-cream p-6"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-2xl text-espresso">Filters</h2>
              <button type="button" onClick={() => setFiltersOpen(false)} aria-label="Close filters">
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

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[0.7rem] uppercase tracking-[0.2em] text-espresso">{title}</h3>
      <div className="mt-4 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
