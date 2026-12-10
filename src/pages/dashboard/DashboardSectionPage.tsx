
interface DashboardSectionPageProps {
  title: string;
  description: string;
}

export default function DashboardSectionPage({
  title,
  description,
}: DashboardSectionPageProps) {
  return (
    <section className="mx-auto max-w-7xl space-y-2">
      <h2 className="text-2xl font-bold tracking-tight text-foreground">
        {title}
      </h2>

      <p className="text-sm text-muted">{description}</p>
    </section>
  );
}
