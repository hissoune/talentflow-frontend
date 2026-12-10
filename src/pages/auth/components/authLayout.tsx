import type { ReactNode } from "react";
import { ArrowUpRight, Check, Layers3 } from "lucide-react";
import { Navbar } from "../../../components/shared/Navbar";

interface AuthPageLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
}

const workflowSteps = [
  {
    number: "01",
    title: "Define the role",
    description: "Turn job requirements into clear criteria.",
  },
  {
    number: "02",
    title: "Review candidates",
    description: "Explore profiles and supporting evidence.",
  },
  {
    number: "03",
    title: "Make decisions",
    description: "Keep hiring decisions in your hands.",
  },
];

export function AuthPageLayout({
  title,
  description,
  children,
  footer,
}: AuthPageLayoutProps) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar variant="auth" />

        <div className="grid flex-1 lg:grid-cols-[1.05fr_0.95fr]">
          <section className="flex items-center justify-center py-14 lg:px-12 lg:py-16 xl:px-20">
            <div className="w-full max-w-[420px]">
              <div className="mb-9">
                <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Recruiter workspace
                </p>

                <h1 className="text-[30px] font-semibold tracking-[-0.04em] sm:text-[34px]">
                  {title}
                </h1>

                <p className="mt-3 max-w-sm text-[14px] leading-6 text-muted">
                  {description}
                </p>
              </div>

              {children}

              <div className="mt-9 border-t border-border pt-6 text-center text-[13px] text-muted">
                {footer}
              </div>
            </div>
          </section>

          <aside className="relative hidden overflow-hidden border-l border-border bg-surface-secondary lg:flex">
            <div className="pointer-events-none absolute -right-36 -top-36 size-[520px] rounded-full border border-border/70" />
            <div className="pointer-events-none absolute -right-16 -top-16 size-[280px] rounded-full border border-border/70" />

            <div className="relative flex w-full flex-col justify-between p-12 xl:p-16">
              <div className="max-w-lg">
                <div className="mb-8 flex items-center gap-2 text-xs font-medium text-muted">
                  <Layers3 size={15} strokeWidth={1.7} />
                  <span>THE RECRUITMENT WORKSPACE</span>
                </div>

                <h2 className="text-4xl font-semibold leading-[1.15] tracking-[-0.045em] xl:text-[48px]">
                  Better hiring starts with{" "}
                  <span className="text-muted">better visibility.</span>
                </h2>

                <p className="mt-5 max-w-md text-sm leading-7 text-muted">
                  Bring your recruitment activities together. Follow progress,
                  understand candidate evaluations, and stay in control of
                  every hiring decision.
                </p>
              </div>

              <div className="my-12 rounded-xl border border-border bg-surface p-5 xl:p-6">
                <div className="flex items-center justify-between border-b border-border pb-5">
                  <div>
                    <p className="text-sm font-semibold">
                      Your recruitment process
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      A clearer view from start to finish
                    </p>
                  </div>

                  <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-surface-secondary">
                    <ArrowUpRight size={16} />
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {workflowSteps.map((step) => (
                    <div
                      key={step.number}
                      className="flex items-center gap-4 rounded-lg border border-border bg-surface-secondary px-3.5 py-4"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-xs font-semibold text-muted">
                        {step.number}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium">{step.title}</p>
                        <p className="mt-1 text-xs leading-5 text-muted">
                          {step.description}
                        </p>
                      </div>

                      <Check
                        size={16}
                        className="shrink-0 text-muted"
                        strokeWidth={1.8}
                      />
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-[10px] uppercase tracking-wider text-muted-foreground">
                  Product concept preview
                </p>
              </div>

              <p className="text-xs text-muted">
                TalentFlow AI · Recruitment, with more clarity.
              </p>
            </div>
          </aside>
        </div>
    </main>
  );
}