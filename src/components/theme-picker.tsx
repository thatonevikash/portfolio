"use client";

import { useSyncExternalStore } from "react";

import { type Theme, themeStorageKey as key } from "@/lib/theme";

import { Monitor, Moon, Sun } from "lucide-react";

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
    <div className="theme-picker" role="group" aria-label="Color theme">
      {(
        [
          ["system", Monitor],
          ["light", Sun],
          ["dark", Moon],
        ] as const
      ).map(([value, ThemeIcon]) => (
        <button
          key={value}
          type="button"
          aria-label={`${value[0].toUpperCase()}${value.slice(1)} theme`}
          aria-pressed={theme === value}
          title={`${value[0].toUpperCase()}${value.slice(1)} theme`}
          onClick={() => {
            document.documentElement.dataset.theme = value;
            try {
              localStorage.setItem(key, value);
            } catch {
              /* Theme still works without storage. */
            }
            window.dispatchEvent(new Event("theme-change"));
          }}
        >
          <ThemeIcon size={14} strokeWidth={1.75} className="icon" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
