
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "../providers/useTheme";

const options = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
] as const;

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Appearance"
      className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-secondary p-1"
    >
      {options.map(({ value, label, Icon }) => {
        const isActive = theme === value;

        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-label={`${label} theme`}
            aria-pressed={isActive}
            title={label}
            className={`
              flex h-8 w-8 items-center justify-center rounded-md
              transition-colors duration-150
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-foreground/30
              ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted hover:bg-accent hover:text-foreground"
              }
            `}
          >
            <Icon size={15} strokeWidth={1.8} />
          </button>
        );
      })}
    </div>
  );
}
