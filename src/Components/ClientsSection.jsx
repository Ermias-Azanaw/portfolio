function ClientsSection() {
  const clients = [
    "TechVenture",
    "Luxe Brand",
    "StartupX",
    "GlobalCo",
    "Innovate Inc",
    "Digital Labs",
  ];

  const testimonials = [
    {
      quote:
        "Ermias transformed our brand completely. His attention to detail and creative vision exceeded all expectations.",
      author: "Sarah Johnson",
      role: "CEO, TechVenture",
    },
    {
      quote:
        "Working with Ermias was a game-changer. He understood our vision and delivered beyond what we imagined.",
      author: "Michael Chen",
      role: "Founder, StartupX",
    },
  ];

  return (
    <section className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        {/* Clients logos */}
        <div className="text-center mb-20">
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-8">
            Trusted By
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {clients.map(function (client, index) {
              return (
                <div
                  key={index}
                  className="text-2xl md:text-3xl font-bold text-muted-foreground/40 hover:text-muted-foreground transition-colors duration-300"
                >
                  {client}
                </div>
              );
            })}
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map(function (testimonial, index) {
            return (
              <div
                key={index}
                className="p-8 rounded-2xl bg-background border border-border/50"
              >
                <div className="text-primary text-5xl font-serif mb-4">"</div>

                <p className="text-lg text-foreground mb-6 leading-relaxed">
                  {testimonial.quote}
                </p>

                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ClientsSection;
