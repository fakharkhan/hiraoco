export default function Location() {
  return (
    <section id="location" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <div className="section-line mb-6" />
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6">
              Find us in Dallas
            </h2>
            <div className="space-y-6 text-muted">
              <p className="text-lg">
                <span className="font-medium text-foreground">Address</span>
                <br />
                2817 Maple Ave, Dallas, TX 75201
              </p>
              <p className="text-lg">
                <span className="font-medium text-foreground">Hours</span>
                <br />
                Tue – Thu: 5:00 PM – 10:00 PM
                <br />
                Fri – Sat: 5:00 PM – 11:00 PM
                <br />
                Sun: 5:00 PM – 9:00 PM
                <br />
                Closed Monday
              </p>
              <p className="text-lg">
                <span className="font-medium text-foreground">Phone</span>
                <br />
                <a
                  href="tel:+12145551234"
                  className="hover:text-accent transition-colors"
                >
                  (214) 555-1234
                </a>
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-stone-200 min-h-[280px]">
            <a
              href="https://www.google.com/maps/search/2817+Maple+Ave,+Dallas,+TX+75201"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 bg-cover bg-center hover:opacity-95 transition-opacity"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80')",
              }}
              aria-label="Open Hiroko location in Google Maps"
            />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="inline-block rounded-full bg-background/90 backdrop-blur px-4 py-2 text-sm font-medium text-foreground">
                View on Google Maps →
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
