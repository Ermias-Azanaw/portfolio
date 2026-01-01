import { ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProjectCard = ({ project, index }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    const categorySlug = project.category
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/\//g, "-");
    navigate(`/category/${categorySlug}`);
  };

  return (
    <div
      onClick={handleClick}
      className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer hover-lift animate-fade-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />

      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-background/90 via-background/20 to-transparent">
        <span className="text-primary text-sm font-medium mb-2">
          {project.category}
        </span>
        <h3 className="text-xl font-bold text-foreground mb-2">
          {project.title}
        </h3>
        <p className="text-muted-foreground text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {project.description}
        </p>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300 flex items-center justify-center">
        <div className="w-12 h-12 rounded-full bg-foreground/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
          <ExternalLink className="w-5 h-5 text-foreground" />
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
