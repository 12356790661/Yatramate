"use client";

import { useState } from "react";
import { FolderCheck, Shirt, Backpack, Check, RotateCcw } from "lucide-react";
import { PACKING_CATEGORIES, ALL_PACKING_ITEM_IDS } from "@/data/yatraData";

const ICON_MAP = {
  FolderCheck,
  Shirt,
  Backpack,
};

export default function TravelPrepSection({
  packedItemIds,
  onTogglePackingItem,
  onResetPacking,
}) {
  const [mobileCategory, setMobileCategory] = useState("all");

  const totalItems = ALL_PACKING_ITEM_IDS.length;
  const packedCount = ALL_PACKING_ITEM_IDS.filter((id) =>
    packedItemIds.includes(id)
  ).length;
  const overallPercent =
    totalItems === 0 ? 0 : Math.round((packedCount / totalItems) * 100);

  const visibleCategories =
    mobileCategory === "all"
      ? PACKING_CATEGORIES
      : PACKING_CATEGORIES.filter((cat) => cat.id === mobileCategory);

  return (
    <section
      id="packing"
      className="scroll-mt-20 py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              Travel Preparation
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-navy-950">
              Mindful Packing Checklist
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-navy-900/70">
              Pack light, stay protected from shifting weather, and keep
              essential documents effortless to reach. Saved locally in this
              browser only (not synced across devices).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-full bg-white border border-sand-200 px-4 py-2 text-xs sm:text-sm font-medium text-navy-900 shadow-xs tabular-nums">
              <span className="font-bold text-navy-950">{packedCount}</span> /{" "}
              {totalItems} packed{" "}
              <span className="text-gold-700 font-semibold ml-1">
                ({overallPercent}%)
              </span>
            </div>

            <button
              type="button"
              onClick={onResetPacking}
              disabled={packedCount === 0}
              className="inline-flex items-center gap-2 rounded-full border border-sand-300 bg-white px-4 py-2 text-sm font-medium text-navy-900 shadow-xs hover:border-navy-900/40 hover:bg-ivory-100 disabled:opacity-45 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer no-print focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Packing
            </button>
          </div>
        </div>

        {/* Category Filter Tabs (especially helpful on compact screens) */}
        <div
          className="mt-7 flex flex-wrap items-center gap-2 lg:hidden no-print"
          role="tablist"
          aria-label="Filter packing categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileCategory === "all"}
            onClick={() => setMobileCategory("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              mobileCategory === "all"
                ? "bg-navy-950 text-ivory-50"
                : "bg-white border border-sand-200 text-navy-900/75"
            }`}
          >
            All Categories
          </button>
          {PACKING_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={mobileCategory === category.id}
              onClick={() => setMobileCategory(category.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                mobileCategory === category.id
                  ? "bg-navy-950 text-ivory-50"
                  : "bg-white border border-sand-200 text-navy-900/75"
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* 3 Separate Category Columns */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category) => {
            const Icon = ICON_MAP[category.icon] || Backpack;
            const catDone = category.items.filter((item) =>
              packedItemIds.includes(item.id)
            ).length;
            const catTotal = category.items.length;
            const catPercent = Math.round((catDone / catTotal) * 100);

            return (
              <div
                key={category.id}
                className="flex flex-col rounded-3xl bg-white border border-sand-200 shadow-sm overflow-hidden"
              >
                {/* Category Header */}
                <div className="p-6 pb-4 bg-ivory-50/70 border-b border-sand-200/80">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-950 text-gold-400 shrink-0">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-navy-950">
                          {category.title}
                        </h3>
                        <p className="text-xs text-navy-900/60 mt-0.5">
                          {category.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-gold-700 bg-gold-100/90 border border-gold-300/60 px-2.5 py-0.5 rounded-full tabular-nums shrink-0">
                      {catDone}/{catTotal}
                    </span>
                  </div>

                  {/* Category Progress Bar */}
                  <div className="mt-4 h-1.5 w-full rounded-full bg-sand-200/80 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gold-500 transition-all duration-400 ease-out"
                      style={{ width: `${catPercent}%` }}
                    />
                  </div>
                </div>

                {/* Items List */}
                <ul className="divide-y divide-sand-200/60 p-2 sm:p-3 flex-1">
                  {category.items.map((item) => {
                    const isChecked = packedItemIds.includes(item.id);
                    return (
                      <li key={item.id}>
                        <label
                          htmlFor={`pack-${item.id}`}
                          className="group flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-ivory-100/80 transition-colors cursor-pointer select-none"
                        >
                          <div className="relative flex items-center justify-center mt-0.5 shrink-0">
                            <input
                              id={`pack-${item.id}`}
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => onTogglePackingItem(item.id)}
                              className="peer sr-only"
                            />
                            <span
                              className={`flex h-5 w-5 items-center justify-center rounded-md border transition-all duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-gold-500 peer-focus-visible:ring-offset-1 ${
                                isChecked
                                  ? "bg-gold-500 border-gold-500 text-navy-950"
                                  : "bg-white border-sand-300 text-transparent group-hover:border-gold-500"
                              }`}
                            >
                              <Check className="h-3 w-3 stroke-[3]" />
                            </span>
                          </div>
                          <span
                            className={`text-sm leading-snug transition-colors ${
                              isChecked
                                ? "text-navy-900/45 line-through decoration-gold-600/50"
                                : "text-navy-900/85"
                            }`}
                          >
                            {item.label}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
