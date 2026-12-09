
import { ShieldCheck } from "lucide-react";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-y border-border bg-surface-secondary"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:items-center lg:px-10 lg:py-28">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-muted">
            HUMAN-LED RECRUITMENT
          </p>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
            AI handles the process.
            <span className="block text-muted-foreground">
              Recruiters own the decisions.
            </span>
          </h2>
        </div>

        <div>
          <p className="text-base leading-8 text-muted">
            Automation should make recruitment more structured, not less
            human. TalentFlow helps recruiters organize information,
            evaluate evidence, and understand candidate fit while keeping
            the final decision in their hands.
          </p>

          <div className="mt-8 flex items-center gap-3 border-t border-border pt-6">
            <ShieldCheck size={20} />
            <span className="text-sm font-medium">
              Recruiter oversight at every critical decision.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
