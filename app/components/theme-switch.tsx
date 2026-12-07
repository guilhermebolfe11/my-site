"use client";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import type { ThemeProviderProps } from "next-themes";
import * as React from "react";
import { FaCircleHalfStroke } from "react-icons/fa6";
import type { Locale } from "../i18n";

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}

export const ThemeSwitch: React.FC<{ locale: Locale }> = ({ locale }) => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  if (!mounted) {
    return (
      <span className="flex h-10 w-10 items-center justify-center" aria-hidden="true">
        <FaCircleHalfStroke className="h-4 w-4" />
      </span>
    );
  }

  const label =
    locale === "pt-BR"
      ? resolvedTheme === "dark"
        ? "Ativar tema claro"
        : "Ativar tema escuro"
      : resolvedTheme === "dark"
        ? "Switch to light mode"
        : "Switch to dark mode";

  return (
    <button
      id="theme-toggle"
      type="button"
      aria-label={label}
      onClick={toggleTheme}
      className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800"
    >
      <FaCircleHalfStroke
        aria-hidden="true"
        className={`h-4 w-4 ${
          resolvedTheme === "dark" ? "text-[#D4D4D4]" : "text-[#1c1c1c]"
        }`}
      />
    </button>
  );
};