"use client";
import { MoonStar, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";

export default function ToggleThemeButton() {
  const { theme, setTheme } = useTheme();
  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      title="toggle-theme"
      className="p-2 rounded-lg border border-border hover:bg-accent transition-colors ease-in-out text-foreground cursor-pointer"
    >
      <SunMedium className="h-5 w-5 block dark:hidden " />
      <MoonStar className="h-5 w-5 hidden dark:block " />
    </button>
  );
}
