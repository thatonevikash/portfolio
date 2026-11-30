export type Theme = "light" | "dark" | "system";
export const themeStorageKey = "portfolio-theme";
// Runs in <head>, before the themed body paints. CSS handles live system changes.
export const themeScript = `(function(){try{var t=localStorage.getItem('${themeStorageKey}');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:'system'}catch(e){document.documentElement.dataset.theme='system'}})()`;
