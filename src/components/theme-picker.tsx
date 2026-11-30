"use client";

import { useSyncExternalStore } from "react";

import { type Theme, themeStorageKey as key } from "@/lib/theme";
const subscribe = (callback: () => void) => {
  const sync = (event: StorageEvent) => {
    if (event.key !== key && event.key !== null) return;
    document.documentElement.dataset.theme =
      event.newValue === "light" || event.newValue === "dark" ? event.newValue : "system";
    callback();
  };
  window.addEventListener("storage", sync);
  window.addEventListener("theme-change", callback);
  return () => {
    window.removeEventListener("storage", sync);
    window.removeEventListener("theme-change", callback);
  };
};
const snapshot = (): Theme => {
  const theme = document.documentElement.dataset.theme;
  return theme === "light" || theme === "dark" ? theme : "system";
};

export function ThemePicker() {
  const theme = useSyncExternalStore(subscribe, snapshot, () => "system" as Theme);
  return (
    <label className="theme-picker">
      <span>Theme</span>
      <select
        aria-label="Color theme"
        value={theme}
        onChange={(event) => {
          const value = event.target.value as Theme;
          document.documentElement.dataset.theme = value;
          try {
            localStorage.setItem(key, value);
          } catch {
            /* Theme still works without storage. */
          }
          window.dispatchEvent(new Event("theme-change"));
        }}
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}
