"use client";

const STORAGE_KEY = "ls-comic-theme";

function applyTheme(theme: "light" | "dark") {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.setAttribute("data-comic-theme", theme);
  root.classList.remove("light", "dark");
  root.classList.add(theme);
  root.style.colorScheme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#080504" : "#fbf9f4");
  try {
    localStorage.setItem(STORAGE_KEY, theme);
    localStorage.setItem("theme", theme);
    localStorage.setItem("loyalties-theme", theme);
    localStorage.setItem("ls-theme", theme);
  } catch {
    /* private mode */
  }
}

export function ThemeToggle() {
  return (
    <button
      type="button"
      className="cb-theme"
      onClick={() => {
        const current = document.documentElement.getAttribute("data-comic-theme") === "dark" ? "dark" : "light";
        applyTheme(current === "dark" ? "light" : "dark");
      }}
    >
      <span className="cb-theme-light">Dark</span>
      <span className="cb-theme-dark">Light</span>
      <span className="ls-sr">Toggle comic paper</span>
    </button>
  );
}
