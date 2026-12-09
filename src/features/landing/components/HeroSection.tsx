
import {
  ArrowDown,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { ProductPreview } from "./ProductPreview";

export function HeroSection() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 pb-24 pt-24 lg:px-10 lg:pb-32 lg:pt-32">
      <div className="absolute right-[-180px] top-16 -z-0 h-[500px] w-[500px] rounded-full bg-accent blur-[100px]" />

      <div className="relative z-10 grid items-center gap-16 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5">
            <Sparkles size={14} className="text-foreground-secondary" />
            <span className="text-xs font-medium tracking-wide text-foreground-secondary">
              AI-POWERED RECRUITMENT
            </span>
          </div>

          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[68px]">
            Find the right people.
            <span className="mt-2 block text-muted-foreground">
              Make better hiring decisions.
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-muted sm:text-lg">
            From defining the role to evaluating candidates, TalentFlow
            brings your recruitment workflow into one intelligent workspace.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="/register"
              className="inline-flex h-12 items-center gap-3 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
            >
              Start recruiting
              <ArrowRight size={16} />
            </a>

            <a
              href="#workflow"
              className="inline-flex h-12 items-center gap-2 px-4 text-sm font-medium text-foreground-secondary transition hover:text-foreground"
            >
              Discover how it works
              <ArrowDown size={15} />
            </a>
          </div>

          <div className="mt-14 flex items-center gap-4 border-t border-border pt-6">
            <div className="flex -space-x-2">
              {["R", "A", "H"].map((letter) => (
                <div
                  key={letter}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-surface-tertiary text-xs font-semibold text-foreground"
                >
                  {letter}
                </div>
              ))}
            </div>

            <p className="text-xs text-muted">
              Built to support recruiters, not replace their judgment.
            </p>
          </div>
        </div>

        <ProductPreview />
      </div>
    </section>
  );
}
