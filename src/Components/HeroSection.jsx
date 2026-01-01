    import { ArrowDown } from "lucide-react";
    import { Button } from "./ui/button";

    function HeroSection() {
      return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-hero">
          {/* Background decorative elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
            <div
              className="absolute bottom-1/4 -right-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-float"
              style={{ animationDelay: "-3s" }}
            />
          </div>

          <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20">
            <div className="animate-fade-up">
              <p className="text-primary font-medium tracking-widest uppercase text-sm mb-6">
                Welcome to my portfolio
              </p>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 animate-fade-up-delay">
              Hi, I'm <span className="text-gradient">Ermias</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12 animate-fade-up-delay-2">
              Creative Designer & Digital Specialist crafting beautiful
              experiences that inspire and engage
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up-delay-2">
              <Button variant="hero" asChild>
                <a href="#portfolio">View My Work</a>
              </Button>

              <Button variant="heroOutline" asChild>
                <a href="#contact">Get in Touch</a>
              </Button>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
              <a
                href="#about"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowDown size={24} />
              </a>
            </div>
          </div>
        </section>
      );
    }

    export default HeroSection;
