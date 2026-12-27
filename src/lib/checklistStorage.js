import { CHECKLIST_TASKS, ALL_PACKING_ITEM_IDS } from "../data/yatraData.js";

// Single source of truth for persistent keys — never rotate arbitrarily on deploys
export const CHECKLIST_STORAGE_KEY = "yatramate_checklist_v2";
export const PACKING_STORAGE_KEY = "yatramate_packing_v2";

// Legacy v1 keys kept strictly for one-time non-destructive migration
const LEGACY_CHECKLIST_KEY = "yatramate_checklist_v1";
const LEGACY_PACKING_KEY = "yatramate_packing_v1";

const LEGACY_CHECKLIST_MAP = {
  "complete-registration": "online-registration",
  "rfid-pickup-plan": "rfid-collection-plan",
  "emergency-plan": "emergency-contacts",
  "weather-gear-check": "footwear-rain-gear",
};

export const VALID_CHECKLIST_IDS = CHECKLIST_TASKS.map((t) => t.id);
export const VALID_PACKING_IDS = [...ALL_PACKING_ITEM_IDS];

const VALID_CHECKLIST_SET = new Set(VALID_CHECKLIST_IDS);
const VALID_PACKING_SET = new Set(VALID_PACKING_IDS);

/**
 * Safely filters any parsed localStorage value down to a deduplicated array
 * of valid string IDs. Never throws on null, primitives, objects, or stale IDs.
 */
function sanitizeIdList(value, validSet, legacyMap = null) {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  const result = [];

  for (const item of value) {
    if (typeof item !== "string") continue;
    const mapped = legacyMap && legacyMap[item] ? legacyMap[item] : item;
    if (validSet.has(mapped) && !seen.has(mapped)) {
      seen.add(mapped);
      result.push(mapped);
    }
  }
  return result;
}

export function sanitizeChecklistIds(value) {
  return sanitizeIdList(value, VALID_CHECKLIST_SET, LEGACY_CHECKLIST_MAP);
}

export function sanitizePackingIds(value) {
  return sanitizeIdList(value, VALID_PACKING_SET);
}

/**
 * One-time non-destructive migration from v1 keys to v2 keys.
 * Only runs if the v2 key does not already exist. Never deletes v1 data.
 */
export function migrateLegacyChecklistStorage() {
  if (typeof window === "undefined") return;
  try {
    if (window.localStorage.getItem(CHECKLIST_STORAGE_KEY) === null) {
      const legacyRaw = window.localStorage.getItem(LEGACY_CHECKLIST_KEY);
      if (legacyRaw !== null) {
        const parsed = JSON.parse(legacyRaw);
        const migrated = sanitizeChecklistIds(parsed);
        if (migrated.length > 0) {
          window.localStorage.setItem(
            CHECKLIST_STORAGE_KEY,
            JSON.stringify(migrated)
          );
        }
      }
    }

    if (window.localStorage.getItem(PACKING_STORAGE_KEY) === null) {
      const legacyRaw = window.localStorage.getItem(LEGACY_PACKING_KEY);
      if (legacyRaw !== null) {
        const parsed = JSON.parse(legacyRaw);
        const migrated = sanitizePackingIds(parsed);
        if (migrated.length > 0) {
          window.localStorage.setItem(
            PACKING_STORAGE_KEY,
            JSON.stringify(migrated)
          );
        }
      }
    }
  } catch {
    // Ignore corrupted legacy entries or restricted storage modes
  }
}
