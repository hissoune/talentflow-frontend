
import {
  Check,
  ChevronRight,
  Workflow,
} from "lucide-react";
import {
  previewStats,
  previewWorkflow,
} from "../data/landing.data";

export function ProductPreview() {
  return (
    <div className="relative">
      <div className="absolute -inset-5 rounded-2xl bg-accent blur-2xl" />

      <div className="relative overflow-hidden rounded-xl border border-border bg-surface shadow-[0_24px_80px_-35px_rgba(0,0,0,0.2)] dark:shadow-[0_24px_80px_-35px_rgba(0,0,0,0.65)]">
        <div className="flex h-14 items-center justify-between border-b border-border px-5">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-foreground" />
            <span className="text-sm font-semibold">
              Recruitment workspace
            </span>
          </div>
          <span className="text-xs text-muted-foreground">Preview</span>
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">
                WORKSPACE OVERVIEW
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-tight">
                Recruitment pipeline
              </h3>
            </div>

            <div className="rounded-md border border-border p-2">
              <Workflow size={17} />
            </div>
          </div>

          <div className="mt-7 grid grid-cols-3 gap-3">
            {previewStats.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-border p-3 sm:p-4"
              >
                <p className="text-[10px] text-muted-foreground sm:text-xs">
                  {item.label}
                </p>
                <p className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-sm font-semibold">Workflow progress</h4>
              <span className="text-xs text-muted-foreground">
                Illustrative
              </span>
            </div>

            <div className="space-y-3">
              {previewWorkflow.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-3 rounded-lg border border-border p-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent">
                    <item.icon size={17} className="text-foreground-secondary" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium sm:text-sm">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[10px] text-muted-foreground sm:text-xs">
                      {item.status}
                    </p>
                  </div>

                  {item.done ? (
                    <Check size={16} className="text-foreground-secondary" />
                  ) : (
                    <ChevronRight size={16} className="text-muted-foreground" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border bg-surface-secondary px-5 py-3">
          <p className="text-center text-[10px] text-muted-foreground">
            Illustrative interface — no live recruitment data.
          </p>
        </div>
      </div>
    </div>
  );
}
