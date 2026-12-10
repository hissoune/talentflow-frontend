import { useOutletContext } from "react-router-dom";
import { BriefcaseBusiness, Users, CalendarCheck, BadgeCheck, Activity, BarChart3 } from "lucide-react";
import type { AuthUser } from "../../redux/features/auth/auth.types";

interface ProtectedRouteContext {
  user: AuthUser;
}

const stats = [
  { label: "Open jobs", icon: BriefcaseBusiness },
  { label: "Candidates", icon: Users },
  { label: "In interview", icon: CalendarCheck },
  { label: "Hired", icon: BadgeCheck },
];

export default function OverviewPage() {
  const { user } = useOutletContext<ProtectedRouteContext>();

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          Welcome back, {user.firstName}.
        </h2>
        <p className="mt-1 text-sm text-muted">
          Here's what's happening with your recruitment workspace.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, icon: Icon }) => (
          <div
            key={label}
            className="rounded-xl border border-border bg-surface p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted">{label}</p>
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-secondary text-foreground-secondary">
                <Icon size={17} />
              </span>
            </div>
            {/* Replace "—" with the value from the dashboard API */}
            <p className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
              —
            </p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-surface p-6 shadow-sm lg:col-span-2">
          <h3 className="font-semibold text-foreground">Recruitment overview</h3>
          <div className="mt-4 flex h-48 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border-strong bg-surface-secondary text-center">
            <BarChart3 size={22} className="text-muted" />
            <p className="text-sm text-muted">
              Your hiring pipeline will show up here once you add jobs.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
          <h3 className="font-semibold text-foreground">Recent activity</h3>
          <div className="mt-4 flex h-48 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border-strong bg-surface-secondary text-center">
            <Activity size={22} className="text-muted" />
            <p className="text-sm text-muted">
              New applications and updates will appear here.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}