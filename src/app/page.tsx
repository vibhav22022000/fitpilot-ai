import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";

const features = [
  {
    title: "Workout Tracking",
    description: "Log training sessions and keep progress visible.",
  },
  {
    title: "Nutrition Tracking",
    description: "Track meals and habits alongside your fitness goals.",
  },
  {
    title: "AI Coaching",
    description: "Get guidance that helps you plan the next best step.",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Container className="py-20 sm:py-28">
          <section className="max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
              FitPilot AI
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Plan workouts, track nutrition, and build healthier routines with
              a simple AI fitness copilot.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg">Get Started</Button>
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </div>
          </section>

          <section
            aria-labelledby="features-heading"
            className="mt-20 sm:mt-24"
          >
            <h2 id="features-heading" className="sr-only">
              Features
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {features.map((feature) => (
                <article
                  key={feature.title}
                  className="rounded-lg border border-border bg-card p-6"
                >
                  <h3 className="font-semibold text-card-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </Container>
      </main>
      <Footer />
    </>
  );
}
