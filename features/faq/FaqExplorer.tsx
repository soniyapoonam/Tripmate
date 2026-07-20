"use client";

import { useMemo, useState } from "react";

import { Accordion } from "@/components/shared/Accordion";
import { Input } from "@/components/ui/Input";
import { faqCategories, faqs } from "@/content/faqs";
import { cn } from "@/utils/cn";

export function FaqExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return faqs.filter((faq) => {
      const matchesCategory = category === "All" || faq.category === category;
      const haystack = `${faq.question} ${faq.answer}`.toLowerCase();
      const matchesQuery = haystack.includes(query.trim().toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div className="space-y-8">
      <Input
        label="Search FAQs"
        placeholder="Search by booking, pricing, airport..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      <div className="flex flex-wrap gap-2">
        {faqCategories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-ui",
              category === item
                ? "bg-primary text-white"
                : "bg-section text-heading hover:bg-primary/10 hover:text-primary",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <Accordion items={filtered} />
      ) : (
        <p className="rounded-[var(--radius-card)] border border-border bg-section p-6 text-paragraph">
          No FAQs matched your search. Try another keyword or browse all categories.
        </p>
      )}
    </div>
  );
}
