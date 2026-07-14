import type { ReactNode } from "react";
import Link from "next/link";

import { Container } from "@/components/layout/Container";

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <Container className="flex h-16 items-center justify-between">
          <Link href="/" className="text-base font-semibold text-foreground">
            FitPilot AI
          </Link>
          <p className="text-sm text-muted-foreground">Dashboard</p>
        </Container>
      </header>

      <Container className="grid gap-8 py-8 md:grid-cols-[12rem_1fr]">
        <aside>
          <nav aria-label="Dashboard navigation" className="space-y-1">
            <Link
              href="/dashboard"
              className="block rounded-lg bg-muted px-3 py-2 text-sm font-medium text-foreground"
            >
              Overview
            </Link>
            <Link
              href="/dashboard/workouts"
              className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
            >
              Workouts
            </Link>
            {["Nutrition", "Progress"].map((item) => (
              <span
                key={item}
                aria-disabled="true"
                className="block rounded-lg px-3 py-2 text-sm text-muted-foreground opacity-60"
              >
                {item}
              </span>
            ))}
          </nav>
        </aside>

        <main>{children}</main>
      </Container>
    </div>
  );
}
