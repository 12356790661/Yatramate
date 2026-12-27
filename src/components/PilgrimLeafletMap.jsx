"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  MAP_DEFAULT_CENTER,
  MAP_DEFAULT_ZOOM,
  MAP_CATEGORIES,
  APPROXIMATE_ROUTE_LINE,
} from "@/data/mapLocations";

const CATEGORY_COLORS = Object.fromEntries(
  MAP_CATEGORIES.map((c) => [c.id, c.color])
);

const CATEGORY_GLYPH = {
  shrine: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L4 20h16L12 2z"/><path d="M9.5 20v-4a2.5 2.5 0 0 1 5 0v4"/></svg>`,
  registration: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h6M7 14h10"/></svg>`,
  medical: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
  accommodation: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18v-6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6"/><path d="M2 14h20M6 10V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3"/></svg>`,
  transport: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10"/><path d="M4 11h16M8 20l1.5-4M16 20l-1.5-4"/></svg>`,
};

function createMarkerIcon(category, isSelected) {
  const color = CATEGORY_COLORS[category] || "#0b162c";
  const size = isSelected ? 40 : 32;
  const glyph = CATEGORY_GLYPH[category] || CATEGORY_GLYPH.shrine;

  return L.divIcon({
    className: "yatra-marker-wrapper",
    html: `<div class="yatra-marker-pin ${
      isSelected ? "is-selected" : ""
    }" style="width:${size}px;height:${size}px;background:${color};${
      isSelected ? "box-shadow:0 0 0 4px rgba(217,167,74,0.45),0 10px 22px rgba(11,22,44,0.45);" : ""
    }">${glyph}</div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2 - 4],
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildPopupHtml(loc) {
  const gmapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${loc.lat},${loc.lng}`;
  const badgeColor =
    loc.precision === "verified" ? "#2f5e4e" : "#8c5d16";
  const badgeBg =
    loc.precision === "verified" ? "#ebf4f0" : "#f6ecd9";
  const badgeText =
    loc.precision === "verified" ? "OSM / Verified Pin" : "Approx. Reference";

  return `
    <div style="padding:14px 15px;max-width:260px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
        <span style="font-size:10px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${badgeColor};background:${badgeBg};padding:2px 8px;border-radius:999px;">
          ${badgeText}
        </span>
      </div>
      <div style="font-family:var(--font-serif);font-size:15px;font-weight:600;color:#0b162c;line-height:1.25;">
        ${escapeHtml(loc.name)}
      </div>
      <div style="font-size:11px;color:#555;margin-top:2px;">
        ${escapeHtml(loc.nameHi)}
      </div>
      <div style="font-size:12px;color:#8c5d16;font-weight:600;margin-top:8px;">
        ${escapeHtml(loc.distance)} · ${escapeHtml(loc.altitude)}
      </div>
      <div style="font-size:12px;color:#192f54;line-height:1.45;margin-top:6px;">
        ${escapeHtml(loc.description.slice(0, 125))}${loc.description.length > 125 ? "…" : ""}
      </div>
      <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer"
         style="display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:6px 12px;border-radius:999px;background:#0b162c;color:#f6ecd9;font-size:11px;font-weight:600;text-decoration:none;">
        Directions in Google Maps ↗
      </a>
    </div>
  `;
}

export default function PilgrimLeafletMap({
  locations,
  selectedId,
  onSelectLocation,
  showRouteLine,
  isVisible = true,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersLayerRef = useRef(null);
  const markersByIdRef = useRef({});
  const routeLayerRef = useRef(null);
  const [tileError, setTileError] = useState(false);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined;

    const map = L.map(containerRef.current, {
      center: MAP_DEFAULT_CENTER,
      zoom: MAP_DEFAULT_ZOOM,
      zoomControl: false,
      scrollWheelZoom: true,
    });

    L.control.zoom({ position: "bottomright" }).addTo(map);

    const tileLayer = L.tileLayer(
      "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
        maxZoom: 18,
        minZoom: 10,
      }
    );

    let errCount = 0;
    tileLayer.on("tileerror", () => {
      errCount += 1;
      if (errCount >= 3) setTileError(true);
    });
    tileLayer.on("tileload", () => {
      setTileError(false);
    });
    tileLayer.addTo(map);

    // Schematic corridor linking verified/official route waypoints
    const routeLine = L.polyline(APPROXIMATE_ROUTE_LINE, {
      color: "#9e472a",
      weight: 3.5,
      opacity: 0.78,
      dashArray: "8, 7",
    }).bindTooltip(
      "Approximate corridor linking Katra–Bhawan–Bhairon landmarks (not a GPS trail)",
      { sticky: true }
    );
    routeLine.addTo(map);
    routeLayerRef.current = routeLine;

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
      routeLayerRef.current = null;
    };
  }, []);

  // Re-measure map container when becoming visible on mobile tab toggle
  useEffect(() => {
    if (!mapRef.current || !isVisible) return;
    const t = setTimeout(() => {
      mapRef.current?.invalidateSize();
    }, 120);
    return () => clearTimeout(t);
  }, [isVisible]);

  // Toggle schematic route line
  useEffect(() => {
    const map = mapRef.current;
    const route = routeLayerRef.current;
    if (!map || !route) return;
    if (showRouteLine) {
      if (!map.hasLayer(route)) route.addTo(map);
    } else if (map.hasLayer(route)) {
      map.removeLayer(route);
    }
  }, [showRouteLine]);

  // Render filtered markers
  useEffect(() => {
    const layer = markersLayerRef.current;
    if (!layer) return;

    layer.clearLayers();
    markersByIdRef.current = {};

    locations.forEach((loc) => {
      const marker = L.marker([loc.lat, loc.lng], {
        icon: createMarkerIcon(loc.category, loc.id === selectedId),
        title: loc.name,
        zIndexOffset: loc.id === selectedId ? 1000 : 0,
      });

      marker.bindPopup(buildPopupHtml(loc), {
        maxWidth: 270,
        autoPan: true,
        autoPanPaddingTopLeft: [24, 60],
        autoPanPaddingBottomRight: [24, 30],
      });
      marker.on("click", () => {
        onSelectLocation(loc.id);
      });

      marker.addTo(layer);
      markersByIdRef.current[loc.id] = marker;
    });
  }, [locations, selectedId, onSelectLocation]);

  // Fly to selected location & open popup with vertical room so popup is never clipped
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedId) return;

    const loc = locations.find((l) => l.id === selectedId);
    const marker = markersByIdRef.current[selectedId];
    if (loc && marker) {
      const targetZoom = Math.max(map.getZoom(), 14);
      const projected = map.project([loc.lat, loc.lng], targetZoom);
      const offsetCenter = map.unproject(
        projected.subtract([0, 95]),
        targetZoom
      );
      map.flyTo(offsetCenter, targetZoom, {
        duration: 0.55,
      });
      marker.openPopup();
    }
  }, [selectedId, locations]);

  // Fit bounds when resetting or filtering heavily
  const handleResetView = () => {
    const map = mapRef.current;
    if (!map) return;
    if (locations.length > 1) {
      const bounds = L.latLngBounds(locations.map((l) => [l.lat, l.lng]));
      map.fitBounds(bounds, { padding: [44, 44], maxZoom: 14 });
    } else {
      map.setView(MAP_DEFAULT_CENTER, MAP_DEFAULT_ZOOM);
    }
  };

  return (
    <div className="relative h-full w-full min-h-[380px]">
      <div
        ref={containerRef}
        className="h-full w-full rounded-none lg:rounded-3xl overflow-hidden"
        aria-label="Interactive OpenStreetMap of Katra and Shri Mata Vaishno Devi pilgrimage region"
      />

      {/* Recenter button */}
      <button
        type="button"
        onClick={handleResetView}
        className="absolute top-3.5 right-3.5 z-[400] rounded-full bg-white/95 hover:bg-ivory-100 border border-sand-300 shadow-md px-3.5 py-1.5 text-xs font-semibold text-navy-950 transition-colors cursor-pointer"
      >
        Fit All Pins
      </button>

      {/* Tile offline warning */}
      {tileError && (
        <div className="absolute top-14 left-3.5 right-3.5 sm:right-auto z-[400] max-w-sm rounded-2xl bg-navy-950/92 text-ivory-50 border border-gold-400/40 px-4 py-2.5 text-xs shadow-lg">
          OpenStreetMap tiles could not be loaded right now (check your internet
          connection). Verified location details remain available in the list
          view and Google Maps links.
        </div>
      )}
    </div>
  );
}
