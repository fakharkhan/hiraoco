export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="section-line mb-6" />
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6">
              A place where tradition meets Dallas
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-6">
              Hiroko brings the art of Japanese cuisine to Dallas. Our chef
              crafts each dish with precision—from pristine nigiri to seasonal
              omakase—using the finest ingredients and time-honored techniques.
            </p>
            <p className="text-muted text-lg leading-relaxed">
              Whether you&apos;re here for a quiet dinner or a special occasion,
              we invite you to slow down and savor every bite in our warm,
              understated space.
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-stone-200">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80')",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
