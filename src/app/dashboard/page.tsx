const summaryCards = [
  { title: "Workouts this week", value: "0" },
  { title: "Meals logged", value: "0" },
  { title: "Current streak", value: "0 days" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Dashboard
        </h1>
        <p className="mt-3 text-muted-foreground">
          Welcome back. Your fitness overview will appear here as you start
          tracking.
        </p>
      </section>

      <section aria-labelledby="summary-heading">
        <h2 id="summary-heading" className="sr-only">
          Summary
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {summaryCards.map((card) => (
            <article
              key={card.title}
              className="rounded-lg border border-border bg-card p-6"
            >
              <h3 className="text-sm font-medium text-muted-foreground">
                {card.title}
              </h3>
              <p className="mt-3 text-3xl font-semibold text-card-foreground">
                {card.value}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="recent-activity-heading"
        className="rounded-lg border border-border bg-card p-6"
      >
        <h2
          id="recent-activity-heading"
          className="font-semibold text-card-foreground"
        >
          Recent activity
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          No activity yet. Start tracking to see updates here.
        </p>
      </section>
    </div>
  );
}
