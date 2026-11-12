"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const options = [
  { value: "light", label: "Light theme", icon: Sun },
  { value: "dark", label: "Dark theme", icon: Moon },
  { value: "system", label: "System theme", icon: Monitor },
] as const;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <fieldset className="theme-toggle" disabled={!mounted}>
      <legend className="sr-only">Colour theme</legend>
      {options.map(({ value, label, icon: Icon }) => (
        <label key={value} className="theme-option" title={label}>
          <input
            type="radio"
            name="colour-theme"
            value={value}
            aria-label={label}
            checked={(mounted ? theme : "system") === value}
            onChange={() => setTheme(value)}
            className="theme-radio"
          />
          <span>
            <Icon aria-hidden="true" />
          </span>
        </label>
      ))}
    </fieldset>
  );
}
