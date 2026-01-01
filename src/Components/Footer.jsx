import { Heart } from "lucide-react";

function Footer() {
  return (
    <footer className="py-8 px-6 bg-card border-t border-border/50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-2xl font-bold">
          <span className="text-gradient">Ermias</span>
        </div>

        <p className="text-muted-foreground text-sm flex items-center gap-1">
          Made with
          <Heart className="w-4 h-4 text-primary fill-primary" />©{" "}
          {new Date().getFullYear()} All rights reserved.
        </p>

        <div className="flex gap-6">
          <a
            href="#"
            className="text-muted-foreground hover:text-foreground text-sm transition-colors"
          >
            Privacy
          </a>
          <a
            href="#"
            className="text-muted-foreground hover:text-foreground text-sm transition-colors"
          >
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
