const categories = [
  {
    title: "Sashimi & Nigiri",
    items: [
      { name: "Omakase Sashimi", desc: "Chef's selection of the day", price: "Market" },
      { name: "Salmon Nigiri (2 pcs)", desc: "Atlantic salmon", price: "8" },
      { name: "Tuna Nigiri (2 pcs)", desc: "Bluefin akami", price: "12" },
      { name: "Yellowtail Nigiri (2 pcs)", desc: "Hamachi", price: "10" },
      { name: "Uni (2 pcs)", desc: "Santa Barbara sea urchin", price: "24" },
    ],
  },
  {
    title: "Signature Rolls",
    items: [
      { name: "Hiroko Roll", desc: "Spicy tuna, cucumber, avocado, tobiko", price: "18" },
      { name: "Dragon Roll", desc: "Eel, cucumber, avocado", price: "22" },
      { name: "Spicy Salmon Roll", desc: "Salmon, sriracha, scallion", price: "16" },
      { name: "Vegetable Roll", desc: "Seasonal vegetables, sesame", price: "12" },
    ],
  },
  {
    title: "Hot Dishes",
    items: [
      { name: "Miso Black Cod", desc: "48-hour marinated, broiled", price: "32" },
      { name: "Chicken Teriyaki", desc: "Grilled, house teriyaki glaze", price: "24" },
      { name: "Tempura Moriawase", desc: "Assorted vegetables and shrimp", price: "26" },
      { name: "Tonkatsu", desc: "Panko pork cutlet, cabbage, tonkatsu sauce", price: "28" },
    ],
  },
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 md:py-32 bg-stone-100/50">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-line mx-auto mb-6" />
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4">
            Our Menu
          </h2>
          <p className="text-muted text-lg">
            A selection of our most loved dishes. Full menu available at the
            restaurant.
          </p>
        </div>

        <div className="space-y-16">
          {categories.map((category) => (
            <div key={category.title}>
              <h3 className="font-display text-2xl font-semibold text-foreground mb-8 border-b border-border pb-2">
                {category.title}
              </h3>
              <ul className="space-y-6">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-border/60 pb-6"
                  >
                    <div>
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-sm text-muted">{item.desc}</p>
                    </div>
                    <p className="font-display text-accent font-semibold shrink-0">
                      ${item.price}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
