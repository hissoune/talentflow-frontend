import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Users,
  Settings,
  LogOut,
  ChevronLeft,
  Workflow,
} from "lucide-react";

interface DashboardSidebarProps {
  onNavigate?: () => void;
  onLogout?: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

const navigationItems = [
  { label: "Overview", path: "/dashboard", icon: LayoutDashboard, end: true },
  { label: "Jobs", path: "/dashboard/jobs", icon: BriefcaseBusiness },
  { label: "Candidates", path: "/dashboard/candidates", icon: Users },
];

const linkClass = (isActive: boolean) =>
  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
    isActive
      ? "bg-sidebar-active text-sidebar-active-foreground shadow-sm"
      : "text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground"
  }`;

export default function DashboardSidebar({
  onNavigate,
  onLogout,
  collapsed = false,
  onToggleCollapse,
}: DashboardSidebarProps) {
  return (
    <aside
      className={`flex h-full flex-col border-r border-sidebar-border bg-sidebar bg-[radial-gradient(120%_50%_at_0%_0%,var(--sidebar-glow),transparent_60%)] transition-all duration-300 ${
        collapsed ? "w-[76px]" : "w-64"
      }`}
    >
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-5">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sidebar-active text-sidebar-active-foreground">
            <Workflow size={19} />
          </div>

          {!collapsed && (
            <span className="whitespace-nowrap text-lg font-bold tracking-tight text-sidebar-foreground">
              TalentFlow
            </span>
          )}
        </div>

        {onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Toggle sidebar"
            className="rounded-lg p-1.5 text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground"
          >
            <ChevronLeft size={17} className={collapsed ? "rotate-180" : ""} />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1 px-3 py-6">
        {!collapsed && (
          <p className="mb-3 px-3 text-xs font-semibold tracking-wider text-sidebar-muted/70">
            Workspace
          </p>
        )}

        {navigationItems.map(({ label, path, icon: Icon, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            onClick={onNavigate}
            title={collapsed ? label : undefined}
            className={({ isActive }) => linkClass(isActive)}
          >
            <Icon size={19} className="shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-1 border-t border-sidebar-border px-3 py-4">
        <NavLink
          to="/dashboard/settings"
          onClick={onNavigate}
          title={collapsed ? "Settings" : undefined}
          className={({ isActive }) => linkClass(isActive)}
        >
          <Settings size={19} className="shrink-0" />
          {!collapsed && "Settings"}
        </NavLink>

        {onLogout && (
          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-muted transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
          >
            <LogOut size={19} className="shrink-0" />
            {!collapsed && "Sign out"}
          </button>
        )}
      </div>
    </aside>
  );
}