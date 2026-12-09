
import { ArrowUpRight } from "lucide-react";
import { landingFeatures } from "../data/landing.data";

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-t border-border bg-surface-secondary"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-muted">
            WHAT TALENTFLOW DOES
          </p>

          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
            Every stage of recruitment. One connected workflow.
          </h2>

          <p className="mt-5 leading-7 text-muted">
            Bring structure to your recruitment process with AI-assisted
            workflows and clear, evidence-based candidate evaluation.
          </p>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
          {landingFeatures.map((feature) => (
            <article
              key={feature.number}
              className="group bg-surface p-8 transition-colors hover:bg-surface-secondary sm:p-10"
            >
              <div className="flex items-center justify-between">
                <feature.icon size={22} strokeWidth={1.5} />
                <span className="text-xs text-muted-foreground">
                  {feature.number}
                </span>
              </div>

              <h3 className="mt-12 text-xl font-semibold tracking-tight">
                {feature.title}
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-7 text-muted">
                {feature.description}
              </p>

              <div className="mt-8 flex items-center gap-2 text-xs font-medium text-foreground-secondary transition group-hover:text-foreground">
                Explore the workflow
                <ArrowUpRight size={14} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
