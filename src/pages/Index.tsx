import { Link } from "react-router-dom";
import { ArrowRight, Code, Layers, Palette, Zap, BookOpen, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import Layout from "@/components/layout/Layout";

const features = [
  {
    icon: Code,
    title: "HTML Fundamentals",
    description: "Master the building blocks of every website with semantic HTML5 elements.",
  },
  {
    icon: Palette,
    title: "CSS Styling",
    description: "Learn modern CSS techniques including Flexbox, Grid, and animations.",
  },
  {
    icon: Layers,
    title: "Real Projects",
    description: "Build portfolio-worthy projects like landing pages, forms, and layouts.",
  },
  {
    icon: Zap,
    title: "Best Practices",
    description: "Write clean, maintainable code following industry standards.",
  },
];

const latestTopics = [
  { title: "HTML Document Structure", path: "/html-guide", category: "HTML Basics" },
  { title: "Building Responsive Layouts", path: "/projects", category: "Projects" },
  { title: "CSS Flexbox Mastery", path: "/html-guide", category: "CSS" },
  { title: "Form Design Patterns", path: "/projects", category: "Projects" },
];

const Index = () => {
  return (
    <Layout>
      <SEO
        title="HTML+CSS Blog - Learn Web Development from Scratch"
        description="Master HTML and CSS with our comprehensive tutorials, hands-on projects, and beginner-friendly guides. Start your web development journey today."
        keywords="HTML tutorial, CSS tutorial, web development, learn coding, frontend development, beginner programming"
      />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "HTML+CSS Blog",
          description: "Learn HTML and CSS with tutorials, projects, and guides for beginners.",
          url: "https://htmlcssblog.com",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://htmlcssblog.com/search?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        })}
      </script>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMjIiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PHBhdGggZD0iTTM2IDM0aDR2MWgtNHYtMXptMC0yaDF2NGgtMXYtNHptLTJ2MWg0di0xaC00em0wIDJoMXY0aC0xdi00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

        <div className="section-container relative z-10 text-center py-20">
          <div className="animate-slide-up">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Rocket className="h-4 w-4" />
              Start Learning Today
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
              Master{" "}
              <span className="text-gradient">HTML & CSS</span>
              <br />
              Build Amazing Websites
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Your complete guide to web development fundamentals. Learn HTML structure,
              CSS styling, and build real-world projects from scratch.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="hero" size="xl">
                <Link to="/html-guide">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Start Learning
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="xl">
                <Link to="/projects">
                  View Projects
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Code Preview */}
          <div className="mt-16 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="bg-card rounded-xl border border-border overflow-hidden shadow-2xl shadow-primary/5">
              <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="text-xs text-muted-foreground ml-2">index.html</span>
              </div>
              <pre className="p-6 text-left text-sm overflow-x-auto">
                <code className="font-mono">
                  <span className="text-muted-foreground">{"<!DOCTYPE html>"}</span>
                  {"\n"}
                  <span className="text-primary">{"<html>"}</span>
                  {"\n"}
                  {"  "}<span className="text-primary">{"<head>"}</span>
                  {"\n"}
                  {"    "}<span className="text-primary">{"<title>"}</span>
                  <span className="text-foreground">My First Website</span>
                  <span className="text-primary">{"</title>"}</span>
                  {"\n"}
                  {"  "}<span className="text-primary">{"</head>"}</span>
                  {"\n"}
                  {"  "}<span className="text-primary">{"<body>"}</span>
                  {"\n"}
                  {"    "}<span className="text-primary">{"<h1>"}</span>
                  <span className="text-foreground">Hello, World!</span>
                  <span className="text-primary">{"</h1>"}</span>
                  {"\n"}
                  {"  "}<span className="text-primary">{"</body>"}</span>
                  {"\n"}
                  <span className="text-primary">{"</html>"}</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What You'll <span className="text-primary">Learn</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to go from beginner to building professional websites
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Topics */}
      <section className="py-20">
        <div className="section-container">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-2">
                Popular <span className="text-primary">Topics</span>
              </h2>
              <p className="text-muted-foreground">Start with these essential lessons</p>
            </div>
            <Button asChild variant="outline">
              <Link to="/html-guide">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {latestTopics.map((topic, index) => (
              <Link
                key={index}
                to={topic.path}
                className="group flex items-center justify-between p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div>
                  <span className="text-xs text-primary font-medium uppercase tracking-wider">
                    {topic.category}
                  </span>
                  <h3 className="font-semibold text-lg mt-1 group-hover:text-primary transition-colors">
                    {topic.title}
                  </h3>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="section-container text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Join thousands of learners who have built their first websites with our tutorials.
          </p>
          <Button asChild variant="hero" size="xl">
            <Link to="/html-guide">
              Begin Learning Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
