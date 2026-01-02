import { ExternalLink, Code, Layout, FileText, UserCircle, ShoppingCart, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";

const projects = [
  {
    icon: Layout,
    title: "Responsive Landing Page",
    description: "Build a modern, mobile-first landing page with hero section, features, and footer.",
    difficulty: "Beginner",
    topics: ["HTML5 Structure", "Flexbox", "Media Queries"],
  },
  {
    icon: FileText,
    title: "Contact Form",
    description: "Create an accessible contact form with validation styling and modern input design.",
    difficulty: "Beginner",
    topics: ["Form Elements", "Input Styling", "Accessibility"],
  },
  {
    icon: UserCircle,
    title: "Profile Card Component",
    description: "Design a reusable profile card with image, bio, and social links.",
    difficulty: "Beginner",
    topics: ["Card Layout", "Image Styling", "Hover Effects"],
  },
  {
    icon: ShoppingCart,
    title: "Product Grid",
    description: "Build a responsive product showcase using CSS Grid with filter-ready structure.",
    difficulty: "Intermediate",
    topics: ["CSS Grid", "Card Components", "Responsive Design"],
  },
  {
    icon: Code,
    title: "Code Snippet Display",
    description: "Create a stylized code block component with syntax highlighting CSS.",
    difficulty: "Intermediate",
    topics: ["Pre & Code Elements", "Typography", "Monospace Fonts"],
  },
  {
    icon: Mail,
    title: "Newsletter Section",
    description: "Design an email signup section with input and button styling.",
    difficulty: "Beginner",
    topics: ["Form Design", "Button Styling", "Layout"],
  },
];

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Beginner":
      return "bg-green-500/10 text-green-400";
    case "Intermediate":
      return "bg-yellow-500/10 text-yellow-400";
    case "Advanced":
      return "bg-red-500/10 text-red-400";
    default:
      return "bg-primary/10 text-primary";
  }
};

const Projects = () => {
  return (
    <LayoutComponent>
      <SEO
        title="Projects"
        description="Explore creative HTML and CSS projects including landing pages, forms, and more. Perfect inspiration for web development beginners."
        keywords="HTML projects, CSS projects, web development projects, beginner coding projects, frontend projects"
      />

      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="section-container text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Practice <span className="text-primary">Projects</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Build your skills with hands-on projects. Each project includes step-by-step
            instructions and teaches essential HTML & CSS concepts.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <article
                key={index}
                className="group flex flex-col p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <project.icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(project.difficulty)}`}>
                    {project.difficulty}
                  </span>
                </div>

                <h2 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h2>
                <p className="text-muted-foreground text-sm mb-4 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.topics.map((topic, topicIndex) => (
                    <span
                      key={topicIndex}
                      className="px-2 py-1 rounded-md bg-secondary text-xs text-muted-foreground"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                <Button variant="outline" size="sm" className="w-full mt-auto">
                  View Project
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary/30">
        <div className="section-container text-center">
          <h2 className="text-2xl font-bold mb-4">Have a Project Idea?</h2>
          <p className="text-muted-foreground mb-6">
            We're always looking to add new projects. Share your ideas with us!
          </p>
          <Button asChild>
            <a href="/contact">Suggest a Project</a>
          </Button>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default Projects;
