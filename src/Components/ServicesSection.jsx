import {
  Palette,
  Layers,
  Monitor,
  Share2,
  PenTool,
  Megaphone,
} from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Palette,
      title: "Graphic Design",
      description:
        "Creating stunning visuals that communicate your brand message effectively and memorably.",
    },
    {
      icon: Layers,
      title: "Brand Identity",
      description:
        "Developing cohesive brand identities that resonate with your target audience.",
    },
    {
      icon: Monitor,
      title: "UI/UX Design",
      description:
        "Designing intuitive and beautiful user interfaces that enhance user experience.",
    },
    {
      icon: Share2,
      title: "Social Media Design",
      description:
        "Crafting scroll-stopping social media content that drives engagement.",
    },
    {
      icon: PenTool,
      title: "Illustration",
      description:
        "Custom illustrations that bring your ideas to life with unique artistic flair.",
    },
    {
      icon: Megaphone,
      title: "Marketing Design",
      description:
        "High-impact marketing materials that convert and drive results.",
    },
  ];

  return (
    <section id="services" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
            What I Do
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Services & <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive design services tailored to elevate your brand and
            achieve your business goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 hover-lift"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
