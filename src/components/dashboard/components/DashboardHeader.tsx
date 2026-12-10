import { Bell, Menu, Search } from "lucide-react";
import { ThemeSwitcher } from "../../shared/ThemeSwitcher";

interface DashboardHeaderProps {
  title: string;
  description?: string;
  user: {
    firstName: string;
    lastName: string;
    email: string;
  };
  onMenuClick?: () => void;
}

const iconButton =
  "relative rounded-lg p-2 text-muted transition-colors hover:bg-accent hover:text-foreground";

export default function DashboardHeader({
  title,
  description,
  user,
  onMenuClick,
}: DashboardHeaderProps) {
  const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-surface/80 px-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        {onMenuClick && (
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation"
            className={`${iconButton} lg:hidden`}
          >
            <Menu size={20} />
          </button>
        )}

        <div>
          <h1 className="text-lg font-semibold text-foreground">{title}</h1>
          {description && (
            <p className="hidden text-xs text-muted sm:block">{description}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <div className="hidden sm:block">
          <ThemeSwitcher />
        </div>

        <button type="button" aria-label="Search" className={iconButton}>
          <Search size={19} />
        </button>

        <button type="button" aria-label="Notifications" className={iconButton}>
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-foreground ring-2 ring-surface" />
        </button>

        <div className="h-8 w-px bg-border" />

        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground ring-2 ring-border">
            {initials}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-medium text-foreground">
              {user.firstName} {user.lastName}
            </p>
            <p className="max-w-40 truncate text-xs text-muted">{user.email}</p>
          </div>
        </div>
      </div>
    </header>
  );
}