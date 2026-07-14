import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Button, buttonVariants } from "@/components/ui/button";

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
              <Link
                href="/dashboard"
                className={buttonVariants({ size: "lg" })}
              >
                Get Started
              </Link>
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </div>
          </section>

          <section
            id="features"
            aria-labelledby="features-heading"
            className="mt-20 scroll-mt-20 sm:mt-24"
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

          <section
            id="pricing"
            aria-labelledby="pricing-heading"
            className="mt-20 scroll-mt-20 sm:mt-24"
          >
            <h2
              id="pricing-heading"
              className="text-2xl font-semibold tracking-tight text-foreground"
            >
              Pricing
            </h2>
            <article className="mt-6 max-w-sm rounded-lg border border-border bg-card p-6">
              <h3 className="font-semibold text-card-foreground">Starter</h3>
              <p className="mt-3 text-3xl font-semibold text-card-foreground">
                Free
              </p>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                <li>Workout tracking</li>
                <li>Nutrition tracking</li>
                <li>Basic AI guidance</li>
              </ul>
              <Link
                href="/dashboard"
                className={buttonVariants({ className: "mt-6" })}
              >
                Start Free
              </Link>
            </article>
          </section>

          <section
            id="about"
            aria-labelledby="about-heading"
            className="mt-20 scroll-mt-20 sm:mt-24"
          >
            <h2
              id="about-heading"
              className="text-2xl font-semibold tracking-tight text-foreground"
            >
              Built for smarter fitness decisions
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
              FitPilot AI combines fitness tracking with AI-powered guidance to
              help you plan healthier routines.
            </p>
          </section>
        </Container>
      </main>
      <Footer />
    </>
  );
}
