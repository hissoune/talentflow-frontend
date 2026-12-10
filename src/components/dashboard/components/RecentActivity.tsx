
import { Clock3 } from "lucide-react";

export interface Activity {
  id: string;
  actorName: string;
  description: string;
  target: string;
  createdAt: string;
  type: "candidate" | "job" | "screening";
}

interface RecentActivityProps {
  activities: Activity[];
  isLoading?: boolean;
}

const activityStyles: Record<Activity["type"], string> = {
  candidate: "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
  job: "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
  screening: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
};

function formatActivityDate(date: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(parsedDate);
}

export default function RecentActivity({
  activities,
  isLoading = false,
}: RecentActivityProps) {
  if (isLoading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
        <h2 className="font-semibold text-slate-900 dark:text-white">
          Recent activity
        </h2>
        <p className="mt-6 text-sm text-slate-500">
          Loading activity...
        </p>
      </div>
    );
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
        <h2 className="font-semibold text-slate-900 dark:text-white">
          Recent activity
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Latest updates from your workspace
        </p>
      </div>

      {activities.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
          <div className="rounded-full bg-slate-100 p-3 dark:bg-slate-800">
            <Clock3 className="text-slate-500" size={22} />
          </div>

          <p className="mt-3 text-sm font-medium text-slate-900 dark:text-white">
            No activity yet
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Workspace activity will appear here.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-3 px-5 py-4"
            >
              <div
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${activityStyles[activity.type]}`}
              >
                {activity.actorName
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {activity.actorName}
                  </span>{" "}
                  {activity.description}{" "}
                  <span className="font-medium text-slate-900 dark:text-white">
                    {activity.target}
                  </span>
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {formatActivityDate(activity.createdAt)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
