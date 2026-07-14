import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-2 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; 2026 FitPilot AI. All rights reserved.</p>
        <p>Built with Next.js</p>
      </Container>
    </footer>
  );
}
