import { Button } from "@/components/ui/button";
import { Container } from "./Container";

const navigation = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
];

export function Header() {
  return (
    <header className="border-b border-border">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#" className="text-base font-semibold text-foreground">
          FitPilot AI
        </a>
        <nav aria-label="Main navigation" className="hidden gap-6 sm:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <Button>Get Started</Button>
      </Container>
    </header>
  );
}
