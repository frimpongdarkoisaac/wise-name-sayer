import { ExternalLink, BookOpen, Video, Code, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import Layout from "@/components/layout/Layout";

const resources = [
  {
    icon: BookOpen,
    name: "freeCodeCamp",
    description: "Free, comprehensive web development curriculum with hands-on projects and certifications.",
    url: "https://www.freecodecamp.org",
    category: "Learning Platform",
  },
  {
    icon: Code,
    name: "Codecademy",
    description: "Interactive coding lessons with instant feedback. Great for beginners starting from scratch.",
    url: "https://www.codecademy.com",
    category: "Interactive Learning",
  },
  {
    icon: Video,
    name: "Coursera",
    description: "University-level courses from top institutions. Offers certificates upon completion.",
    url: "https://www.coursera.org",
    category: "Online Courses",
  },
  {
    icon: Video,
    name: "Udemy",
    description: "Affordable courses on every web development topic. Frequent sales make it budget-friendly.",
    url: "https://www.udemy.com",
    category: "Online Courses",
  },
  {
    icon: Globe,
    name: "MDN Web Docs",
    description: "The most comprehensive and authoritative documentation for HTML, CSS, and JavaScript.",
    url: "https://developer.mozilla.org",
    category: "Documentation",
  },
  {
    icon: Code,
    name: "CSS-Tricks",
    description: "Tips, tricks, and techniques on using CSS. Great articles and a complete CSS almanac.",
    url: "https://css-tricks.com",
    category: "Blog & Tutorials",
  },
];

const tips = [
  "Practice coding every day, even if it's just for 30 minutes",
  "Build projects to apply what you learn—don't just read tutorials",
  "Use browser developer tools to inspect and learn from other websites",
  "Join online communities like Discord or Reddit to connect with other learners",
  "Don't be afraid to make mistakes—that's how you learn",
];

const Resources = () => {
  return (
    <Layout>
      <SEO
        title="Learning Resources"
        description="Advance your coding skills with recommended platforms like FreeCodeCamp, Codecademy, Coursera, and Udemy. Curated resources for HTML and CSS learners."
        keywords="coding resources, learn HTML, learn CSS, web development courses, programming tutorials, freeCodeCamp, Codecademy"
      />

      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="section-container text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Learning <span className="text-primary">Resources</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Curated collection of the best platforms, tools, and resources to accelerate
            your web development journey.
          </p>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-16">
        <div className="section-container">
          <h2 className="text-2xl font-bold mb-8">Recommended Platforms</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, index) => (
              <article
                key={index}
                className="group flex flex-col p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <resource.icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-secondary text-xs font-medium text-muted-foreground">
                    {resource.category}
                  </span>
                </div>

                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {resource.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 flex-1">
                  {resource.description}
                </p>

                <Button asChild variant="outline" size="sm" className="w-full mt-auto">
                  <a href={resource.url} target="_blank" rel="noopener noreferrer">
                    Visit Site
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-16 bg-secondary/30">
        <div className="section-container">
          <h2 className="text-2xl font-bold mb-8 text-center">
            Tips for <span className="text-primary">Success</span>
          </h2>
          <div className="max-w-2xl mx-auto">
            <ul className="space-y-4">
              {tips.map((tip, index) => (
                <li
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border"
                >
                  <span className="w-8 h-8 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                    {index + 1}
                  </span>
                  <p className="text-foreground/90 pt-1">{tip}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Resources;
