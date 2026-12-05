"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import {
  applyThemeToDocument,
  resolveInitialTheme,
  writeStoredTheme,
} from "@/lib/theme";
import type { ThemeMode } from "@/types/preview";
import { cn } from "@/lib/cn";

const THEME_CHANGE_EVENT = "devengo:theme-change";

function subscribeToTheme(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(THEME_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getClientThemeSnapshot(): ThemeMode {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") {
      return attr;
    }
  }
  return resolveInitialTheme();
}

function getServerThemeSnapshot(): ThemeMode {
  return "light";
}

export interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getClientThemeSnapshot,
    getServerThemeSnapshot
  );

  const nextTheme: ThemeMode = theme === "dark" ? "light" : "dark";
  const label =
    theme === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro";

  function handleToggle() {
    applyThemeToDocument(nextTheme);
    writeStoredTheme(nextTheme);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-xl border border-control-line bg-surface text-ink transition-colors duration-150 hover:border-control-line-hover hover:bg-surface-subtle cursor-pointer",
        className
      )}
    >
      {theme === "dark" ? (
        <Sun
          aria-hidden="true"
          className="h-[18px] w-[18px]"
          strokeWidth={1.9}
        />
      ) : (
        <Moon
          aria-hidden="true"
          className="h-[18px] w-[18px]"
          strokeWidth={1.9}
        />
      )}
    </button>
  );
}
