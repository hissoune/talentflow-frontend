
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 text-center lg:px-10 lg:py-32">
      <p className="text-xs font-semibold tracking-[0.18em] text-muted">
        YOUR RECRUITMENT WORKSPACE
      </p>

      <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">
        Make your next hiring decision with clarity.
      </h2>

      <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-muted">
        Bring your recruitment workflow together and give every candidate
        evaluation the structure it deserves.
      </p>

      <a
        href="/register"
        className="mt-9 inline-flex h-12 items-center gap-3 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
      >
        Get started with TalentFlow
        <ArrowRight size={16} />
      </a>
    </section>
  );
}
