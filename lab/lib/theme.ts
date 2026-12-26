export type Theme = "light" | "dark";

const storageKey = "seedee-theme";

// Runs inline in <head>, before first paint, so a dark visitor never sees a
// white flash. It owns <html data-theme> and keeps it in step with the system
// setting and with other tabs.
export const themeScript = `(function () {
  var root = document.documentElement;
  var system = matchMedia("(prefers-color-scheme: dark)");
  function apply() {
    var saved;
    try { saved = localStorage.getItem("${storageKey}"); } catch (e) {}
    root.dataset.theme =
      saved === "light" || saved === "dark" ? saved : system.matches ? "dark" : "light";
  }
  apply();
  system.addEventListener("change", apply);
  addEventListener("storage", apply);
})()`;

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

export function chooseTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  const system = matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
  try {
    // A choice that matches the system isn't saved, so the site goes back to
    // following the system instead of pinning that theme forever.
    if (theme === system) localStorage.removeItem(storageKey);
    else localStorage.setItem(storageKey, theme);
  } catch {
    // Storage can be blocked; the choice then lasts until the next page load.
  }
}
