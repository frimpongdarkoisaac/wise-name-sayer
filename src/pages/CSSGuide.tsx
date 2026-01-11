import { Link } from "react-router-dom";
import { Palette, Box, LayoutGrid, Layers, Move, Smartphone, Sparkles, Settings, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";

const topics = [
  {
    icon: Palette,
    title: "Introduction to CSS",
    description: "Learn what CSS is, how it works, and why it's essential for web design.",
    concepts: ["What is CSS", "CSS syntax", "How CSS works", "CSS versions"],
    path: "/css/introduction",
  },
  {
    icon: Palette,
    title: "CSS Selectors",
    description: "Target HTML elements precisely using type, class, ID, and advanced selectors.",
    concepts: ["Type selectors", "Class & ID selectors", "Pseudo-classes", "Attribute selectors"],
    path: "/css/selectors",
  },
  {
    icon: Settings,
    title: "Styling Text",
    description: "Control typography with font properties, colors, and text decoration.",
    concepts: ["Font family & size", "Color & weight", "Line height", "Text decoration"],
    path: "/css/styling-text",
  },
  {
    icon: Box,
    title: "Box Model",
    description: "Understand content, padding, border, and margin relationships.",
    concepts: ["Content area", "Padding", "Border", "Margin & box-sizing"],
    path: "/css/box-model",
  },
  {
    icon: Move,
    title: "Layout & Positioning",
    description: "Control element placement with static, relative, absolute, and fixed positioning.",
    concepts: ["Static & relative", "Absolute & fixed", "Z-index", "Sticky positioning"],
    path: "/css/layout",
  },
  {
    icon: LayoutGrid,
    title: "Flexbox Layout",
    description: "Create flexible one-dimensional layouts for rows and columns.",
    concepts: ["Flex container", "Flex items", "Justify & align", "Flex wrap"],
    path: "/css/flexbox",
  },
  {
    icon: Layers,
    title: "CSS Grid",
    description: "Build powerful two-dimensional layouts with rows and columns.",
    concepts: ["Grid container", "Grid items", "Template areas", "Gap & alignment"],
    path: "/css/grid",
  },
  {
    icon: Palette,
    title: "Backgrounds & Borders",
    description: "Style backgrounds with colors, images, gradients, and create decorative borders.",
    concepts: ["Background color", "Background image", "Border styles", "Border radius"],
    path: "/css/backgrounds-borders",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description: "Create layouts that adapt to different screen sizes with media queries.",
    concepts: ["Media queries", "Breakpoints", "Viewport units", "Mobile-first"],
    path: "/css/responsive-design",
  },
  {
    icon: Sparkles,
    title: "Transitions & Animations",
    description: "Add smooth transitions and keyframe animations to your elements.",
    concepts: ["Transition properties", "Keyframes", "Animation timing", "CSS variables"],
    path: "/css/animations",
  },
  {
    icon: Settings,
    title: "Best Practices",
    description: "Learn CSS best practices for maintainable and efficient stylesheets.",
    concepts: ["Code organization", "Naming conventions", "Performance", "Accessibility"],
    path: "/css/best-practices",
  },
];

const codeExamples = [
  {
    title: "CSS Syntax",
    code: `h1 {
  color: blue;
  font-size: 24px;
}`,
    description: "h1 is the selector, color and font-size are properties",
  },
  {
    title: "Class Selector",
    code: `.intro {
  color: red;
  font-weight: bold;
}`,
    description: "Classes are defined with a dot (.) before the name",
  },
  {
    title: "Box Model",
    code: `div {
  width: 200px;
  padding: 10px;
  border: 2px solid black;
  margin: 20px;
  box-sizing: border-box;
}`,
    description: "Content, padding, border, and margin make up the box model",
  },
  {
    title: "Flexbox",
    code: `.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}`,
    description: "Create flexible layouts with justify and align properties",
  },
  {
    title: "CSS Grid",
    code: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}`,
    description: "Build two-dimensional layouts with rows and columns",
  },
  {
    title: "Media Query",
    code: `@media (max-width: 768px) {
  .container {
    flex-direction: column;
  }
}`,
    description: "Apply styles based on screen size for responsive design",
  },
];

const CSSGuide = () => {
  return (
    <LayoutComponent>
      <SEO
        title="CSS Guide"
        description="Learn CSS with examples: selectors, box model, Flexbox, Grid, responsive design, and animations. Complete beginner's guide to CSS3."
        keywords="CSS tutorial, learn CSS, CSS basics, CSS3, Flexbox, Grid, responsive design, CSS animations, web styling"
        type="article"
      />

      {/* JSON-LD for Article */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Complete CSS Guide for Beginners",
          description: "Learn CSS with examples: selectors, box model, Flexbox, Grid, responsive design, and animations.",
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
            <Palette className="h-4 w-4" />
            Complete Guide
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Learn <span className="text-primary">CSS</span> from Scratch
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            CSS (Cascading Style Sheets) brings your web pages to life with colors, layouts, 
            and animations. Master these concepts to create stunning designs.
          </p>
        </div>
      </section>

      {/* What is CSS */}
      <section className="py-16">
        <div className="section-container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">What is CSS?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              CSS stands for <strong className="text-foreground">Cascading Style Sheets</strong>.
              It's a language used to style the appearance of web pages. CSS allows you to change 
              colors, fonts, layouts, and more, making your web pages look attractive and professional.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              CSS was introduced in 1996 to provide a way to separate content (HTML) from design (CSS). 
              It has evolved with new features and modules over the years, with CSS3 being the latest major version.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Think of CSS as the clothes and accessories of a web page. While HTML is the skeleton, 
              CSS dresses it up and makes it look good.
            </p>

            {/* Code Example */}
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="text-xs text-muted-foreground ml-2">styles.css</span>
              </div>
              <pre className="p-6 text-sm overflow-x-auto">
                <code className="font-mono">
                  <span className="text-muted-foreground">{"/* Basic CSS Example */"}</span>
                  {"\n"}
                  <span className="text-primary">{"body"}</span>
                  <span className="text-foreground">{" {"}</span>
                  {"\n"}
                  {"  "}<span className="text-green-400">{"font-family"}</span>
                  <span className="text-foreground">{": "}</span>
                  <span className="text-yellow-400">{"Arial, sans-serif"}</span>
                  <span className="text-foreground">{";"}</span>
                  {"\n"}
                  {"  "}<span className="text-green-400">{"background-color"}</span>
                  <span className="text-foreground">{": "}</span>
                  <span className="text-yellow-400">{"#f5f5f5"}</span>
                  <span className="text-foreground">{";"}</span>
                  {"\n"}
                  <span className="text-foreground">{"}"}</span>
                  {"\n\n"}
                  <span className="text-primary">{".container"}</span>
                  <span className="text-foreground">{" {"}</span>
                  {"\n"}
                  {"  "}<span className="text-green-400">{"max-width"}</span>
                  <span className="text-foreground">{": "}</span>
                  <span className="text-yellow-400">{"1200px"}</span>
                  <span className="text-foreground">{";"}</span>
                  {"\n"}
                  {"  "}<span className="text-green-400">{"margin"}</span>
                  <span className="text-foreground">{": "}</span>
                  <span className="text-yellow-400">{"0 auto"}</span>
                  <span className="text-foreground">{";"}</span>
                  {"\n"}
                  {"  "}<span className="text-green-400">{"padding"}</span>
                  <span className="text-foreground">{": "}</span>
                  <span className="text-yellow-400">{"20px"}</span>
                  <span className="text-foreground">{";"}</span>
                  {"\n"}
                  <span className="text-foreground">{"}"}</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Adding CSS to HTML */}
      <section className="py-16 bg-secondary/30">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-center mb-4">
            Adding CSS to <span className="text-primary">HTML</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            There are three ways to add CSS to your HTML documents
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-lg font-semibold mb-3 text-primary">Inline Styles</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Written directly in the HTML element using the style attribute.
              </p>
              <div className="bg-secondary/50 rounded-lg p-3">
                <code className="text-xs font-mono text-foreground">
                  {'<p style="color: red;">Text</p>'}
                </code>
              </div>
            </article>

            <article className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-lg font-semibold mb-3 text-primary">Internal Styles</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Written within a &lt;style&gt; tag inside the &lt;head&gt; section.
              </p>
              <div className="bg-secondary/50 rounded-lg p-3">
                <code className="text-xs font-mono text-foreground">
                  {"<style> p { color: red; } </style>"}
                </code>
              </div>
            </article>

            <article className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-lg font-semibold mb-3 text-primary">External Styles</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Written in a separate CSS file, linked with &lt;link&gt; tag.
              </p>
              <div className="bg-secondary/50 rounded-lg p-3">
                <code className="text-xs font-mono text-foreground">
                  {'<link rel="stylesheet" href="styles.css">'}
                </code>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Topics Grid */}
      <section className="py-16">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-center mb-4">
            Core <span className="text-primary">Topics</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            Master these fundamental CSS concepts to create beautiful designs
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {topics.map((topic, index) => (
              <Link
                key={index}
                to={topic.path}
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
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Code Examples */}
      <section className="py-16 bg-secondary/30">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-center mb-4">
            Code <span className="text-primary">Examples</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            Common CSS patterns you'll use in every project
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {codeExamples.map((example, index) => (
              <article
                key={index}
                className="bg-card rounded-xl border border-border overflow-hidden"
              >
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-sm font-medium">{example.title}</span>
                </div>
                <pre className="p-4 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground/90">{example.code}</code>
                </pre>
                <div className="px-4 py-3 border-t border-border">
                  <p className="text-xs text-muted-foreground">{example.description}</p>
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
            Put your CSS knowledge to work with hands-on projects that combine HTML and CSS.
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

export default CSSGuide;
