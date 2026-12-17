// Tema claro/oscuro. El tema inicial lo aplica el script inline de BaseHead.astro (sin parpadeo).
const root = document.documentElement;
const STORAGE_KEY = "theme";

export function setTheme(isDark, persist = true) {
  root.setAttribute("data-theme", isDark ? "dark" : "light");
  root.classList.toggle("dark-theme", isDark);
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
    } catch {}
  }
}

export function initTheme(onChange) {
  document.getElementById("themeBtn")?.addEventListener("click", () => {
    setTheme(root.getAttribute("data-theme") !== "dark");
    onChange?.();
  });
}
