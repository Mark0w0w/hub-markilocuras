import { useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [light, setLight] = useState(() =>
    document.documentElement.classList.contains("light")
  );

  const toggle = () => {
    const next = !light;
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("tema", next ? "light" : "dark");
    } catch {}
    setLight(next);
  };

  const Icon = light ? Moon : Sun;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Cambiar a modo oscuro" : "Cambiar a modo claro"}
      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Icon className="h-5 w-5" />
    </button>
  );
}
