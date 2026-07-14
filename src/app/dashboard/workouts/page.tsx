import { Button } from "@/components/ui/button";

const workoutSummaries = [
  { type: "Strength Training", sessions: "2", minutes: "90" },
  { type: "Cardio", sessions: "1", minutes: "35" },
  { type: "Mobility", sessions: "1", minutes: "20" },
];

const recentWorkouts = [
  {
    name: "Upper Body Strength",
    date: "Jul 10, 2026",
    duration: "45 min",
    category: "Strength Training",
  },
  {
    name: "Zone 2 Run",
    date: "Jul 9, 2026",
    duration: "35 min",
    category: "Cardio",
  },
  {
    name: "Morning Mobility",
    date: "Jul 8, 2026",
    duration: "20 min",
    category: "Mobility",
  },
];

export default function WorkoutsPage() {
  return (
    <div className="space-y-8">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Workouts
          </h1>
          <p className="mt-3 text-muted-foreground">
            Track training sessions and review workout activity over time.
          </p>
        </div>
        <Button type="button">Log workout</Button>
      </section>

      <section aria-labelledby="workout-summary-heading">
        <h2 id="workout-summary-heading" className="sr-only">
          Workout summary
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {workoutSummaries.map((summary) => (
            <article
              key={summary.type}
              className="rounded-lg border border-border bg-card p-6"
            >
              <h3 className="font-semibold text-card-foreground">
                {summary.type}
              </h3>
              <dl className="mt-4 space-y-3 text-sm text-muted-foreground">
                <div className="flex justify-between gap-4">
                  <dt>Sessions completed</dt>
                  <dd className="font-medium text-card-foreground">
                    {summary.sessions}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Total minutes</dt>
                  <dd className="font-medium text-card-foreground">
                    {summary.minutes}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="recent-workouts-heading"
        className="rounded-lg border border-border bg-card p-6"
      >
        <h2
          id="recent-workouts-heading"
          className="font-semibold text-card-foreground"
        >
          Recent workouts
        </h2>
        <div className="mt-4 divide-y divide-border">
          {recentWorkouts.map((workout) => (
            <article
              key={`${workout.name}-${workout.date}`}
              className="py-4 first:pt-0 last:pb-0"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-medium text-card-foreground">
                    {workout.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {workout.date} - {workout.category}
                  </p>
                </div>
                <p className="text-sm font-medium text-card-foreground">
                  {workout.duration}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
