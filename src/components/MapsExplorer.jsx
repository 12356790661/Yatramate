"use client";

import { useState, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import {
  Search,
  MapPin,
  List,
  Map as MapIcon,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  Route,
  X,
  Info,
  Navigation,
} from "lucide-react";
import {
  MAP_CATEGORIES,
  MAP_LOCATIONS,
  UNVERIFIED_FACILITIES_NOTE,
} from "@/data/mapLocations";

// Load Leaflet strictly on the client (never SSR)
const PilgrimLeafletMap = dynamic(() => import("./PilgrimLeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[380px] w-full flex-col items-center justify-center rounded-3xl bg-ivory-100 border border-sand-200 text-navy-900/70 gap-3">
      <div className="h-8 w-8 rounded-full border-2 border-gold-500 border-t-transparent animate-spin" />
      <p className="text-sm font-medium">Loading OpenStreetMap…</p>
    </div>
  ),
});

const CATEGORY_MAP = Object.fromEntries(MAP_CATEGORIES.map((c) => [c.id, c]));

export default function MapsExplorer() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState("bhawan");
  const [mobileView, setMobileView] = useState("map"); // "map" | "list"
  const [showRouteLine, setShowRouteLine] = useState(true);

  const filteredLocations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MAP_LOCATIONS.filter((loc) => {
      const catMatch =
        selectedCategory === "all" || loc.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        loc.name.toLowerCase().includes(q) ||
        loc.nameHi.toLowerCase().includes(q) ||
        loc.description.toLowerCase().includes(q) ||
        loc.facilities.some((f) => f.toLowerCase().includes(q)) ||
        loc.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const selectedLocation = useMemo(
    () =>
      filteredLocations.find((l) => l.id === selectedId) ||
      MAP_LOCATIONS.find((l) => l.id === selectedId) ||
      null,
    [filteredLocations, selectedId]
  );

  const handleSelectLocation = useCallback((id, switchToMapOnMobile = false) => {
    setSelectedId(id);
    if (switchToMapOnMobile) setMobileView("map");
  }, []);

  return (
    <div className="pt-22 sm:pt-26 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header & Transparency Banner */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
            Dedicated Pilgrimage Maps
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-navy-950">
            Katra &amp; Vaishno Devi Region Map
          </h1>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-navy-900/72">
            Explore verified shrines, RFID checkpoints, medical facilities,
            railway station, helipads, and Niharika Complex using OpenStreetMap
            — no paid map APIs, no fabricated pins.
          </p>
        </div>

        <div className="flex items-start gap-2.5 rounded-2xl bg-sage-50 border border-sage-700/20 px-4 py-3 text-xs text-sage-700 max-w-md shadow-xs">
          <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Data honesty:</strong> Pins cite OpenStreetMap or published
            reference coordinates. YatraMate does{" "}
            <strong>not</strong> display live GPS tracking, live crowd counts,
            or live facility status.
          </p>
        </div>
      </div>

      {/* Search + Filters Bar */}
      <div className="mt-6 rounded-3xl bg-white border border-sand-200 p-4 shadow-sm space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          {/* Search input */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-900/45" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Katra, Bhawan, RFID, hospital, helipad, Niharika…"
              aria-label="Search pilgrimage locations"
              className="w-full rounded-2xl bg-ivory-50 border border-sand-300 pl-10 pr-9 py-2.5 text-sm text-navy-950 placeholder:text-navy-900/45 focus:outline-none focus:ring-2 focus:ring-gold-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-navy-900/50 hover:bg-sand-200 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Toggle approximate corridor line */}
          <button
            type="button"
            onClick={() => setShowRouteLine((prev) => !prev)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold border transition-colors cursor-pointer shrink-0 ${
              showRouteLine
                ? "bg-terracotta-50 border-terracotta-600/35 text-terracotta-600"
                : "bg-ivory-50 border-sand-300 text-navy-900/70"
            }`}
          >
            <Route className="h-3.5 w-3.5" />
            {showRouteLine ? "Corridor Line: On" : "Corridor Line: Off"}
          </button>

          {/* Mobile Map/List toggle */}
          <div
            className="grid grid-cols-2 rounded-full bg-ivory-100 p-1 border border-sand-200 lg:hidden"
            role="tablist"
            aria-label="Switch between map view and list view"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileView === "map"}
              onClick={() => setMobileView("map")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                mobileView === "map"
                  ? "bg-navy-950 text-ivory-50"
                  : "text-navy-900/75"
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" />
              Map
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileView === "list"}
              onClick={() => setMobileView("list")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                mobileView === "list"
                  ? "bg-navy-950 text-ivory-50"
                  : "text-navy-900/75"
              }`}
            >
              <List className="h-3.5 w-3.5" />
              List ({filteredLocations.length})
            </button>
          </div>
        </div>

        {/* Category filter chips */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter locations by category"
        >
          {MAP_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            const count =
              cat.id === "all"
                ? MAP_LOCATIONS.length
                : MAP_LOCATIONS.filter((l) => l.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-all cursor-pointer ${
                  active
                    ? "bg-navy-950 text-ivory-50 border-navy-950 shadow-sm"
                    : "bg-white text-navy-900/80 border-sand-200 hover:border-gold-400"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: cat.color }}
                  aria-hidden="true"
                />
                <span>{cat.label}</span>
                <span
                  className={`tabular-nums ${
                    active ? "text-gold-300" : "text-navy-900/45"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Map + List Workspace */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Sidebar List View */}
        <div
          className={`lg:col-span-5 xl:col-span-4 space-y-3 ${
            mobileView === "list" ? "block" : "hidden lg:block"
          }`}
        >
          <div className="rounded-3xl bg-white border border-sand-200 shadow-sm overflow-hidden">
            <div className="px-4 py-3 bg-ivory-100/80 border-b border-sand-200 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-navy-900/70">
                Showing {filteredLocations.length} location
                {filteredLocations.length === 1 ? "" : "s"}
              </span>
              <span className="text-[11px] text-navy-900/55">
                Click to inspect
              </span>
            </div>

            {filteredLocations.length === 0 ? (
              <div className="p-8 text-center">
                <AlertCircle className="h-7 w-7 text-gold-600 mx-auto" />
                <p className="mt-2 text-sm font-semibold text-navy-950">
                  No matching locations found
                </p>
                <p className="mt-1 text-xs text-navy-900/60">
                  Try clearing your search or choosing &ldquo;All Locations&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                  }}
                  className="mt-4 rounded-full bg-navy-950 px-4 py-1.5 text-xs font-semibold text-ivory-50 cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-sand-200/75 max-h-[540px] overflow-y-auto">
                {filteredLocations.map((loc) => {
                  const cat = CATEGORY_MAP[loc.category];
                  const isSelected = loc.id === selectedId;
                  return (
                    <li key={loc.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectLocation(loc.id, true)}
                        className={`w-full text-left p-4 transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-gold-50/90 border-l-4 border-l-gold-600"
                            : "hover:bg-ivory-50 border-l-4 border-l-transparent"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span
                                className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold text-white"
                                style={{ backgroundColor: cat?.color || "#0b162c" }}
                              >
                                {cat?.label}
                              </span>
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                  loc.precision === "verified"
                                    ? "bg-sage-50 text-sage-700"
                                    : "bg-gold-100 text-gold-800"
                                }`}
                              >
                                {loc.precision === "verified"
                                  ? "OSM / Verified"
                                  : "Approx. Ref."}
                              </span>
                            </div>

                            <h2 className="mt-2 text-sm font-semibold text-navy-950 leading-snug">
                              {loc.name}
                            </h2>
                            <p className="text-[11px] text-navy-900/55 mt-0.5">
                              {loc.nameHi}
                            </p>
                            <p className="mt-1.5 text-xs font-medium text-gold-700">
                              {loc.distance} · {loc.altitude}
                            </p>
                          </div>

                          <MapPin
                            className={`h-4 w-4 shrink-0 mt-1 ${
                              isSelected ? "text-gold-600" : "text-navy-900/30"
                            }`}
                          />
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Right Column: Interactive Map + Selected Location Detail Card */}
        <div
          className={`lg:col-span-7 xl:col-span-8 space-y-5 ${
            mobileView === "map" ? "block" : "hidden lg:block"
          }`}
        >
          <div className="h-[460px] sm:h-[520px] lg:h-[590px] w-full rounded-3xl border border-sand-300 shadow-lg shadow-navy-950/8 overflow-hidden bg-ivory-100">
            <PilgrimLeafletMap
              locations={filteredLocations}
              selectedId={selectedId}
              onSelectLocation={(id) => handleSelectLocation(id, false)}
              showRouteLine={showRouteLine}
              isVisible={mobileView === "map"}
            />
          </div>

          {/* Selected Location Detail Drawer Card */}
          {selectedLocation && (
            <article className="rounded-3xl bg-white border border-sand-200 p-5 sm:p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
                      style={{
                        backgroundColor:
                          CATEGORY_MAP[selectedLocation.category]?.color ||
                          "#0b162c",
                      }}
                    >
                      {CATEGORY_MAP[selectedLocation.category]?.label}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        selectedLocation.precision === "verified"
                          ? "bg-sage-50 text-sage-700"
                          : "bg-gold-100 text-gold-800"
                      }`}
                    >
                      <ShieldCheck className="h-3 w-3" />
                      {selectedLocation.coordSource}
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-serif text-2xl font-semibold text-navy-950">
                    {selectedLocation.name}
                  </h2>
                  <p className="text-sm text-navy-900/60 mt-0.5">
                    {selectedLocation.nameHi}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm font-semibold text-gold-700">
                    {selectedLocation.distance} · {selectedLocation.altitude} ·{" "}
                    <span className="font-mono text-[11px] text-navy-900/55">
                      {selectedLocation.lat.toFixed(4)}° N,{" "}
                      {selectedLocation.lng.toFixed(4)}° E
                    </span>
                  </p>
                </div>

                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${selectedLocation.lat},${selectedLocation.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-navy-950 px-5 py-2.5 text-xs sm:text-sm font-semibold text-gold-300 hover:bg-navy-800 transition-colors shrink-0"
                >
                  <Navigation className="h-4 w-4" />
                  Directions in Google Maps
                </a>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-navy-900/78">
                {selectedLocation.description}
              </p>

              <div className="mt-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-navy-900/60">
                  Known Facilities at This Stop
                </h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {selectedLocation.facilities.map((fac) => (
                    <li
                      key={fac}
                      className="rounded-full bg-ivory-100 border border-sand-200 px-3 py-1 text-xs font-medium text-navy-900"
                    >
                      {fac}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 pt-3.5 border-t border-sand-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-navy-900/65">
                <span>{selectedLocation.officialNote}</span>
                <a
                  href={selectedLocation.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-navy-950 hover:text-gold-700 shrink-0"
                >
                  Official Source
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </article>
          )}
        </div>
      </div>

      {/* Transparency Card: Drinking Water, Toilets & Bhojanalayas */}
      <div className="mt-8 rounded-3xl bg-ivory-100 border border-gold-300/65 p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500/20 text-gold-800 shrink-0">
          <Info className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-serif text-lg font-semibold text-navy-950">
            {UNVERIFIED_FACILITIES_NOTE.title}
          </h3>
          <p className="text-xs text-navy-900/55 mt-0.5">
            {UNVERIFIED_FACILITIES_NOTE.titleHi}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-navy-900/78">
            {UNVERIFIED_FACILITIES_NOTE.body}
          </p>
        </div>
      </div>
    </div>
  );
}
