"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle color theme"
      className="inline-flex h-9 w-9 items-center justify-center hover:opacity-60"
    >
      {/* Sun: shown in dark mode (click to go light) */}
      <Sun
        className="hidden dark:block"
        size={18}
        strokeWidth={1.5}
        aria-hidden="true"
      />
        {/* Moon: shown in light mode (click to go dark) */}
      <Moon
        className="block dark:hidden"
        size={18}
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </button>
  );
}
