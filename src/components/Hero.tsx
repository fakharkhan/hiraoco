import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=2070&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="font-display text-accent text-lg tracking-[0.3em] uppercase mb-4">
          Dallas, Texas
        </p>
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-foreground mb-6">
          Hiroko
        </h1>
        <p className="mx-auto max-w-xl text-lg text-muted mb-10">
          Refined Japanese dining in the heart of Dallas. Fresh sushi, omakase,
          and seasonal dishes in an intimate setting.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="#contact"
            className="rounded-full bg-foreground px-8 py-4 text-base font-medium text-background hover:bg-accent transition-colors"
          >
            Reserve a Table
          </Link>
          <Link
            href="#menu"
            className="rounded-full border border-border px-8 py-4 text-base font-medium text-foreground hover:border-accent hover:text-accent transition-colors"
          >
            View Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
