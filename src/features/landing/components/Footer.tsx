
import { Workflow } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Workflow size={15} />
          </div>
          <span className="font-semibold tracking-tight">talentflow.</span>
        </a>

        <p className="text-xs text-muted-foreground">
          AI-assisted recruitment. Human-led decisions.
        </p>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} TalentFlow AI
        </p>
      </div>
    </footer>
  );
}
