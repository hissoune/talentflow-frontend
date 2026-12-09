
import { ArrowRight } from "lucide-react";
import { landingSteps } from "../data/landing.data";

export function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.18em] text-muted">
          HOW IT WORKS
        </p>

        <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
          From job description to informed decisions.
        </h2>
      </div>

      <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {landingSteps.map((step, index) => (
          <div key={step.number} className="relative">
            <p className="text-sm font-medium text-muted-foreground">
              {step.number}
            </p>

            <div className="mb-7 mt-5 h-px bg-border" />

            <h3 className="text-lg font-semibold tracking-tight">
              {step.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-muted">
              {step.description}
            </p>

            {index !== landingSteps.length - 1 && (
              <ArrowRight
                size={17}
                className="absolute right-0 top-0 hidden text-muted-foreground lg:block"
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
