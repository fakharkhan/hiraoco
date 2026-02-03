import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <Link
              href="#"
              className="font-display text-2xl font-semibold text-foreground hover:text-accent transition-colors"
            >
              Hiroko
            </Link>
            <p className="mt-2 text-sm text-muted">
              2817 Maple Ave, Dallas, TX 75201
            </p>
          </div>
          <nav className="flex flex-wrap gap-6">
            <Link
              href="#about"
              className="text-sm font-medium text-muted hover:text-foreground transition-colors"
            >
              About
            </Link>
            <Link
              href="#menu"
              className="text-sm font-medium text-muted hover:text-foreground transition-colors"
            >
              Menu
            </Link>
            <Link
              href="#location"
              className="text-sm font-medium text-muted hover:text-foreground transition-colors"
            >
              Location
            </Link>
            <Link
              href="#contact"
              className="text-sm font-medium text-muted hover:text-foreground transition-colors"
            >
              Reservations
            </Link>
          </nav>
        </div>
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} Hiroko. All rights reserved.
          </p>
          <a
            href="tel:+12145551234"
            className="text-sm font-medium text-foreground hover:text-accent"
          >
            (214) 555-1234
          </a>
        </div>
      </div>
    </footer>
  );
}
