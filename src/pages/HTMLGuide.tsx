import { Link } from "react-router-dom";
import { FileCode, Layout, Type, Image, Link2, List, Table, FormInput, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";

const topics = [
  {
    icon: FileCode,
    title: "HTML Document Structure",
    description: "Learn the essential elements that make up every HTML document: DOCTYPE, html, head, and body.",
    concepts: ["DOCTYPE declaration", "html, head, body", "Meta tags", "Title element"],
  },
  {
    icon: Type,
    title: "Text & Typography",
    description: "Master headings, paragraphs, and text formatting elements for readable content.",
    concepts: ["Headings h1-h6", "Paragraphs", "Bold & italic", "Line breaks"],
  },
  {
    icon: Link2,
    title: "Links & Navigation",
    description: "Create hyperlinks to connect pages and navigate users through your website.",
    concepts: ["Anchor tags", "Relative vs absolute URLs", "Opening in new tabs", "Email links"],
  },
  {
    icon: Image,
    title: "Images & Media",
    description: "Add images, videos, and audio to enhance your web pages visually.",
    concepts: ["img element", "Alt text", "Figure & figcaption", "Responsive images"],
  },
  {
    icon: List,
    title: "Lists",
    description: "Organize information with ordered, unordered, and description lists.",
    concepts: ["Ordered lists", "Unordered lists", "Nested lists", "Description lists"],
  },
  {
    icon: Table,
    title: "Tables",
    description: "Display tabular data properly with rows, columns, and proper table structure.",
    concepts: ["Table structure", "Headers", "Spanning cells", "Accessibility"],
  },
  {
    icon: FormInput,
    title: "Forms & Input",
    description: "Build interactive forms to collect user data with various input types.",
    concepts: ["Form element", "Input types", "Labels", "Buttons"],
  },
  {
    icon: Layout,
    title: "Semantic HTML",
    description: "Use meaningful elements that describe your content for better SEO and accessibility.",
    concepts: ["header, nav, main", "article, section", "aside, footer", "Accessibility benefits"],
  },
];

const HTMLGuide = () => {
  return (
    <LayoutComponent>
      <SEO
        title="HTML Guide"
        description="Learn the basics of HTML: structure, tags, attributes, forms, and semantic elements. Complete beginner's guide to HTML5."
        keywords="HTML tutorial, learn HTML, HTML basics, HTML5, HTML elements, HTML tags, web development"
        type="article"
      />

      {/* JSON-LD for Article */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Complete HTML Guide for Beginners",
          description: "Learn the basics of HTML: structure, tags, attributes, forms, and semantic elements.",
          author: {
            "@type": "Organization",
            name: "HTML+CSS Blog",
          },
        })}
      </script>

      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="section-container text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <FileCode className="h-4 w-4" />
            Complete Guide
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Learn <span className="text-primary">HTML</span> from Scratch
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            HTML (HyperText Markup Language) is the foundation of every website.
            Master these concepts to build any web page you can imagine.
          </p>
        </div>
      </section>

      {/* What is HTML */}
      <section className="py-16">
        <div className="section-container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">What is HTML?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              HTML stands for <strong className="text-foreground">HyperText Markup Language</strong>.
              It's the standard markup language used to create web pages. HTML describes the structure
              of a web page using elements (also called tags) that tell the browser how to display content.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Think of HTML as the skeleton of a website. It provides the basic structure, while CSS
              adds the styling (colors, fonts, layout) and JavaScript adds interactivity.
            </p>

            {/* Code Example */}
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="text-xs text-muted-foreground ml-2">example.html</span>
              </div>
              <pre className="p-6 text-sm overflow-x-auto">
                <code className="font-mono">
                  <span className="text-muted-foreground">{"<!DOCTYPE html>"}</span>
                  {"\n"}
                  <span className="text-primary">{"<html"}</span>
                  <span className="text-green-400">{" lang"}</span>
                  <span className="text-foreground">{"="}</span>
                  <span className="text-yellow-400">{'"en"'}</span>
                  <span className="text-primary">{">"}</span>
                  {"\n"}
                  {"  "}<span className="text-primary">{"<head>"}</span>
                  {"\n"}
                  {"    "}<span className="text-primary">{"<meta"}</span>
                  <span className="text-green-400">{" charset"}</span>
                  <span className="text-foreground">{"="}</span>
                  <span className="text-yellow-400">{'"UTF-8"'}</span>
                  <span className="text-primary">{" />"}</span>
                  {"\n"}
                  {"    "}<span className="text-primary">{"<title>"}</span>
                  <span className="text-foreground">My Page</span>
                  <span className="text-primary">{"</title>"}</span>
                  {"\n"}
                  {"  "}<span className="text-primary">{"</head>"}</span>
                  {"\n"}
                  {"  "}<span className="text-primary">{"<body>"}</span>
                  {"\n"}
                  {"    "}<span className="text-primary">{"<h1>"}</span>
                  <span className="text-foreground">Welcome!</span>
                  <span className="text-primary">{"</h1>"}</span>
                  {"\n"}
                  {"    "}<span className="text-primary">{"<p>"}</span>
                  <span className="text-foreground">This is a paragraph.</span>
                  <span className="text-primary">{"</p>"}</span>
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

      {/* Topics Grid */}
      <section className="py-16 bg-secondary/30">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-center mb-4">
            Core <span className="text-primary">Topics</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            Master these fundamental HTML concepts to build any web page
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {topics.map((topic, index) => (
              <article
                key={index}
                className="group flex gap-4 p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="w-12 h-12 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <topic.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {topic.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-3">
                    {topic.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {topic.concepts.map((concept, conceptIndex) => (
                      <span
                        key={conceptIndex}
                        className="px-2 py-1 rounded-md bg-secondary text-xs text-muted-foreground"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-16">
        <div className="section-container text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Practice?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Put your knowledge to the test with hands-on projects designed for beginners.
          </p>
          <Button asChild variant="hero" size="lg">
            <Link to="/projects">
              View Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default HTMLGuide;
