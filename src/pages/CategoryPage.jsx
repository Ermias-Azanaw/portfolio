import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import {
  projects,
  getProjectsByCategory,
  getCategories,
} from "../data/projects";
import ProjectCard from "../Components/ProjectCard";
import Navigation from "../Components/Navigation";
import Footer from "../Components/Footer";
import { Button } from "../Components/ui/button";

const CategoryPage = () => {
  const { categorySlug } = useParams();

  // Convert slug back to category name
  const categories = getCategories();
  const categoryName = categories.find(
    (cat) =>
      cat.toLowerCase().replace(/\s+/g, "-").replace(/\//g, "-") ===
      categorySlug
  );

  const filteredProjects = categoryName
    ? getProjectsByCategory(categoryName)
    : [];
  const otherCategories = categories.filter((cat) => cat !== categoryName);

  if (!categoryName) {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-32 pb-20 px-6 lg:px-12 max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Category Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The category you're looking for doesn't exist.
          </p>
          <Link to="/#portfolio">
            <Button variant="default">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Portfolio
            </Button>
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/#portfolio"
            className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors duration-300 mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
            Back to Portfolio
          </Link>

          <div className="mb-12 animate-fade-up">
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
              Category
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-gradient">{categoryName}</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Explore all projects in the {categoryName} category. Each project
              showcases unique solutions and creative approaches.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          {otherCategories.length > 0 && (
            <div
              className="border-t border-border/50 pt-12 animate-fade-up"
              style={{ animationDelay: "300ms" }}
            >
              <h2 className="text-2xl font-bold mb-6">
                Explore Other Categories
              </h2>
              <div className="flex flex-wrap gap-3">
                {otherCategories.map((category) => {
                  const slug = category
                    .toLowerCase()
                    .replace(/\s+/g, "-")
                    .replace(/\//g, "-");
                  return (
                    <Link
                      key={category}
                      to={`/category/${slug}`}
                      className="px-5 py-2.5 rounded-full border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
                    >
                      {category}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default CategoryPage;
