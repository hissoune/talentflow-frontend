
import { ArrowUpRight, Workflow } from "lucide-react";
import { ThemeSwitcher } from "./ThemeSwitcher";

interface NavbarProps {
  variant?: "landing" | "auth";
}
export function Navbar({ variant = "landing" }: NavbarProps) {

  const sectionHref = (section: string) =>
  variant === "auth" ? `/#${section}` : `#${section}`;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Workflow size={19} />
          </div>
          <span className="text-xl font-semibold tracking-tight">
            talentflow<span className="text-muted-foreground">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          <a href={sectionHref("features")} className="text-sm text-muted transition hover:text-foreground">
            Features
          </a>
          <a href={sectionHref("workflow")} className="text-sm text-muted transition hover:text-foreground">
            How it works
          </a>
          <a href={sectionHref("about")} className="text-sm text-muted transition hover:text-foreground">
            About
          </a>
        </div>

        <div className="flex items-center gap-3">
          <ThemeSwitcher />

          <a
            href="/login"
            className="hidden px-3 py-2 text-sm font-medium text-foreground-secondary transition hover:text-foreground sm:block"
          >
            Sign in
          </a>

          <a
            href="/register"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
          >
            Get started
            <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>
    </header>
  );
}
