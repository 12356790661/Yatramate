"use client";

import { useSyncExternalStore, useCallback, useMemo } from "react";

const STORAGE_EVENT_NAME = "yatramate-local-storage";

function safeParse(raw, fallback, sanitize) {
  if (typeof raw !== "string") return fallback;
  try {
    const parsed = JSON.parse(raw);
    return sanitize ? sanitize(parsed) : parsed;
  } catch {
    return fallback;
  }
}

/**
 * Hydration-safe, corruption-tolerant localStorage hook using useSyncExternalStore.
 * - Immediately persists changes to window.localStorage.
 * - Syncs updates across components on the same page and across tabs in the same browser.
 * - Safely recovers from missing, malformed, wrong-type, or outdated data without crashing.
 */
export function useLocalStorage(key, initialValue, sanitize) {
  const serializedInitial = useMemo(
    () => JSON.stringify(initialValue),
    [initialValue]
  );

  const subscribe = useCallback(
    (callback) => {
      const onStorage = (event) => {
        if (!event.key || event.key === key) callback();
      };
      const onCustom = (event) => {
        if (!event?.detail?.key || event.detail.key === key) callback();
      };

      window.addEventListener("storage", onStorage);
      window.addEventListener(STORAGE_EVENT_NAME, onCustom);
      return () => {
        window.removeEventListener("storage", onStorage);
        window.removeEventListener(STORAGE_EVENT_NAME, onCustom);
      };
    },
    [key]
  );

  const rawValue = useSyncExternalStore(
    subscribe,
    () => {
      try {
        const stored = window.localStorage.getItem(key);
        return stored === null ? serializedInitial : stored;
      } catch {
        return serializedInitial;
      }
    },
    () => serializedInitial
  );

  const value = useMemo(
    () => safeParse(rawValue, initialValue, sanitize),
    [rawValue, initialValue, sanitize]
  );

  const setValue = useCallback(
    (updater) => {
      try {
        const currentRaw = window.localStorage.getItem(key);
        const currentValue =
          currentRaw !== null
            ? safeParse(currentRaw, initialValue, sanitize)
            : initialValue;

        const nextRawValue =
          updater instanceof Function ? updater(currentValue) : updater;
        const nextValue = sanitize ? sanitize(nextRawValue) : nextRawValue;

        window.localStorage.setItem(key, JSON.stringify(nextValue));
        window.dispatchEvent(
          new CustomEvent(STORAGE_EVENT_NAME, { detail: { key } })
        );
      } catch {
        // Ignore storage write errors (e.g., private browsing quota restrictions)
      }
    },
    [key, initialValue, sanitize]
  );

  return [value, setValue];
}
