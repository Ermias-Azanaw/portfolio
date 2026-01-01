import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

function PortfolioSection() {
  // Show only first 6 projects on homepage
  const featuredProjects = projects.slice(0, 6);

  return (
    <section id="portfolio" className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
            My Work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A collection of my recent work showcasing creative solutions across
            various industries and design disciplines.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map(function (project, index) {
            return (
              <ProjectCard key={project.id} project={project} index={index} />
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PortfolioSection;
