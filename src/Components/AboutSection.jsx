import { Palette, Lightbulb, Target, Sparkles } from "lucide-react";

function AboutSection() {
  const highlights = [
    { icon: Palette, label: "Creative Vision", value: "10+ Years" },
    { icon: Lightbulb, label: "Projects Completed", value: "200+" },
    { icon: Target, label: "Happy Clients", value: "150+" },
    { icon: Sparkles, label: "Awards Won", value: "25+" },
  ];

  return (
    <section id="about" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
              About Me
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Passionate about creating{" "}
              <span className="text-gradient">meaningful designs</span>
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              I'm Ermias, a passionate and detail-oriented creative professional
              with over a decade of experience in transforming ideas into
              stunning visual experiences. My approach combines strategic
              thinking with artistic excellence to deliver designs that not only
              look beautiful but also achieve real results.
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Whether it's crafting a brand identity, designing intuitive user
              interfaces, or creating compelling social media content, I bring
              the same level of dedication and creativity to every project. I
              believe great design has the power to connect, inspire, and drive
              action.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {highlights.map(function (item, index) {
                return (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <p className="text-2xl font-bold text-foreground">
                      {item.value}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Image / Visual */}
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-card overflow-hidden shadow-card">
              <div className="absolute inset-0 bg-primary/5" />
              <div className="absolute inset-8 rounded-2xl border border-primary/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 rounded-full bg-primary/20 mx-auto mb-6 flex items-center justify-center">
                    <span className="text-5xl font-bold text-gradient">E</span>
                  </div>
                  <p className="text-xl font-semibold text-foreground">
                    Ermias
                  </p>
                  <p className="text-muted-foreground">Creative Designer</p>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-2xl blur-xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-2xl blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
