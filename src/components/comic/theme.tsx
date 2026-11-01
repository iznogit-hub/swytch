"use client";

const STORAGE_KEY = "ls-comic-theme";

function applyTheme(theme: "light" | "dark") {
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.setAttribute("data-comic-theme", theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#000000" : "#ffffff");
  try {
    localStorage.setItem(STORAGE_KEY, theme);
    localStorage.setItem("loyalties-theme", theme);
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
