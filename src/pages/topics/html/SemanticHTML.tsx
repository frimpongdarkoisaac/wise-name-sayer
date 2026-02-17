import { Link } from "react-router-dom";
import { Layout, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";
import TopicSidebar from "@/components/guide/TopicSidebar";
import { htmlTopics } from "@/data/htmlTopics";
import CodeEditor from "@/components/code-editor/CodeEditor";

const SemanticHTML = () => {
  return (
    <LayoutComponent>
      <SEO
        title="Semantic HTML - Complete Guide"
        description="Learn how to use semantic HTML elements for better accessibility and SEO. Master header, nav, main, article, section, aside, and footer elements."
        keywords="semantic HTML, HTML5 semantic elements, header, nav, main, article, section, aside, footer, accessibility"
        type="article"
      />

      {/* Hero */}
      <section className="py-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="section-container">
          <Link to="/html-guide" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to HTML Guide
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Layout className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">HTML Basics</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Semantic <span className="text-primary">HTML</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Semantic HTML uses meaningful elements that describe their content, 
            improving accessibility, SEO, and code maintainability.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="section-container">
          <div className="flex gap-8">
            <TopicSidebar topics={htmlTopics} guideTitle="HTML Guide" guidePath="/html-guide" />
            <div className="flex-1 max-w-4xl space-y-12">
            
            {/* Why Semantic HTML */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Why Use Semantic HTML?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-card rounded-lg border border-border p-4">
                  <h3 className="font-semibold text-primary mb-2">🔍 Better SEO</h3>
                  <p className="text-sm text-muted-foreground">Search engines understand your content structure better</p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <h3 className="font-semibold text-primary mb-2">♿ Accessibility</h3>
                  <p className="text-sm text-muted-foreground">Screen readers can navigate content more effectively</p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <h3 className="font-semibold text-primary mb-2">🛠️ Maintainability</h3>
                  <p className="text-sm text-muted-foreground">Code is easier to read and understand</p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <h3 className="font-semibold text-primary mb-2">📱 Consistency</h3>
                  <p className="text-sm text-muted-foreground">Standard structure across different pages</p>
                </div>
              </div>
            </article>

            {/* Page Structure Elements */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Page Structure Elements</h2>
              <p className="text-muted-foreground mb-6">
                These elements define the major sections of your page:
              </p>
              
              <div className="space-y-4 mb-6">
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary text-lg">&lt;header&gt;</code>
                  <p className="text-muted-foreground mt-2">
                    Introductory content, typically contains logo, navigation, and site title. 
                    Can be used for page header or section header.
                  </p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary text-lg">&lt;nav&gt;</code>
                  <p className="text-muted-foreground mt-2">
                    Navigation links section. Use for main site navigation, breadcrumbs, or table of contents.
                  </p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary text-lg">&lt;main&gt;</code>
                  <p className="text-muted-foreground mt-2">
                    The main content of the page. Should only be used once per page and contain unique content.
                  </p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary text-lg">&lt;footer&gt;</code>
                  <p className="text-muted-foreground mt-2">
                    Footer for the page or section. Contains copyright, contact info, related links.
                  </p>
                </div>
              </div>

              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">page-structure.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<body>
  <header>
    <h1>My Website</h1>
    <nav>
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <h2>Welcome to Our Site</h2>
    <p>Main content goes here...</p>
  </main>

  <footer>
    <p>&copy; 2024 My Website. All rights reserved.</p>
  </footer>
</body>`}</code>
                </pre>
              </div>
            </article>

            {/* Content Section Elements */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Content Section Elements</h2>
              
              <div className="space-y-4 mb-6">
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary text-lg">&lt;article&gt;</code>
                  <p className="text-muted-foreground mt-2">
                    Self-contained, independent content that could be distributed separately. 
                    Blog posts, news articles, comments, product cards.
                  </p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary text-lg">&lt;section&gt;</code>
                  <p className="text-muted-foreground mt-2">
                    Thematic grouping of content, typically with a heading. 
                    Chapters, tabbed content, different parts of a page.
                  </p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary text-lg">&lt;aside&gt;</code>
                  <p className="text-muted-foreground mt-2">
                    Content tangentially related to the main content. 
                    Sidebars, pull quotes, advertisements, related links.
                  </p>
                </div>
              </div>

              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">content-sections.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<main>
  <article>
    <header>
      <h2>How to Learn HTML</h2>
      <p>Published on <time datetime="2024-01-15">January 15, 2024</time></p>
    </header>
    
    <section>
      <h3>Getting Started</h3>
      <p>First, you'll need a text editor...</p>
    </section>
    
    <section>
      <h3>Basic Syntax</h3>
      <p>HTML uses tags to define elements...</p>
    </section>
    
    <footer>
      <p>Written by Jane Doe</p>
    </footer>
  </article>
  
  <aside>
    <h3>Related Articles</h3>
    <ul>
      <li><a href="/css-basics">CSS Basics</a></li>
      <li><a href="/js-intro">JavaScript Introduction</a></li>
    </ul>
  </aside>
</main>`}</code>
                </pre>
              </div>
            </article>

            {/* Other Semantic Elements */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Other Semantic Elements</h2>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">other-semantic.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<!-- Time element with machine-readable datetime -->
<time datetime="2024-01-15T14:30">January 15, 2024 at 2:30 PM</time>

<!-- Address for contact information -->
<address>
  Contact us at:
  <a href="mailto:hello@example.com">hello@example.com</a>
</address>

<!-- Figure with caption -->
<figure>
  <img src="chart.png" alt="Sales growth chart">
  <figcaption>Figure 1: Q1 2024 Sales Growth</figcaption>
</figure>

<!-- Mark highlighted text -->
<p>Search results for <mark>HTML tutorial</mark></p>

<!-- Details and summary (collapsible) -->
<details>
  <summary>Click to expand</summary>
  <p>Hidden content revealed when clicked.</p>
</details>`}</code>
                </pre>
              </div>
            </article>

            {/* Semantic vs Non-Semantic */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Semantic vs Non-Semantic</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-red-500/10 rounded-lg border border-red-500/30 p-4">
                  <h4 className="font-semibold text-red-400 mb-3">❌ Non-Semantic (Avoid)</h4>
                  <pre className="text-sm text-muted-foreground overflow-x-auto">
{`<div id="header">
  <div class="nav">...</div>
</div>
<div id="content">
  <div class="article">...</div>
</div>
<div id="footer">...</div>`}
                  </pre>
                </div>
                <div className="bg-green-500/10 rounded-lg border border-green-500/30 p-4">
                  <h4 className="font-semibold text-green-400 mb-3">✓ Semantic (Preferred)</h4>
                  <pre className="text-sm text-muted-foreground overflow-x-auto">
{`<header>
  <nav>...</nav>
</header>
<main>
  <article>...</article>
</main>
<footer>...</footer>`}
                  </pre>
                </div>
              </div>
            </article>

            {/* Complete Example */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Complete Semantic Page</h2>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">semantic-page.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Blog</title>
</head>
<body>
  <header>
    <h1>My Tech Blog</h1>
    <nav aria-label="Main navigation">
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/articles">Articles</a></li>
        <li><a href="/about">About</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <article>
      <header>
        <h2>Understanding Semantic HTML</h2>
        <p>By <address>Jane Smith</address></p>
        <time datetime="2024-01-20">January 20, 2024</time>
      </header>
      
      <section>
        <h3>Introduction</h3>
        <p>Semantic HTML improves accessibility...</p>
      </section>
      
      <section>
        <h3>Key Elements</h3>
        <p>The most important semantic elements...</p>
      </section>
    </article>
    
    <aside aria-label="Related content">
      <h3>Related Posts</h3>
      <nav>
        <ul>
          <li><a href="/html-basics">HTML Basics</a></li>
          <li><a href="/css-intro">CSS Introduction</a></li>
        </ul>
      </nav>
    </aside>
  </main>

  <footer>
    <p>&copy; 2024 My Tech Blog</p>
    <nav aria-label="Footer navigation">
      <a href="/privacy">Privacy</a>
      <a href="/terms">Terms</a>
    </nav>
  </footer>
</body>
</html>`}</code>
                </pre>
              </div>
            </article>

            {/* Try It Yourself */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Try It Yourself</h2>
              <CodeEditor
                title="Semantic HTML - Live Editor"
                initialHtml={`<header>\n  <h1>My Blog</h1>\n  <nav>\n    <a href="#">Home</a> |\n    <a href="#">About</a> |\n    <a href="#">Contact</a>\n  </nav>\n</header>\n\n<main>\n  <article>\n    <h2>My First Post</h2>\n    <p>Published on <time datetime="2024-01-15">Jan 15, 2024</time></p>\n    <p>This is a blog post using semantic HTML elements.</p>\n  </article>\n\n  <aside>\n    <h3>Related Links</h3>\n    <ul>\n      <li><a href="#">HTML Guide</a></li>\n      <li><a href="#">CSS Guide</a></li>\n    </ul>\n  </aside>\n</main>\n\n<footer>\n  <p>&copy; 2024 My Blog</p>\n</footer>`}
                initialCss={`body { font-family: sans-serif; margin: 0; }\nheader {\n  background: #2c3e50;\n  color: white;\n  padding: 16px;\n}\nnav a { color: #ecf0f1; text-decoration: none; }\nmain { display: flex; gap: 20px; padding: 16px; }\narticle { flex: 2; }\naside {\n  flex: 1;\n  background: #f8f9fa;\n  padding: 12px;\n  border-radius: 8px;\n}\nfooter {\n  background: #34495e;\n  color: white;\n  text-align: center;\n  padding: 12px;\n}`}
              />
            </article>

            {/* Key Points */}
            <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
              <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Use <code className="px-1 bg-secondary rounded text-primary">&lt;main&gt;</code> once per page for primary content</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Use <code className="px-1 bg-secondary rounded text-primary">&lt;article&gt;</code> for standalone, reusable content</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Use <code className="px-1 bg-secondary rounded text-primary">&lt;section&gt;</code> for thematic groupings with headings</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Use <code className="px-1 bg-secondary rounded text-primary">&lt;nav&gt;</code> for navigation links, add <code className="px-1 bg-secondary rounded text-primary">aria-label</code> if multiple navs</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Prefer semantic elements over generic <code className="px-1 bg-secondary rounded text-primary">&lt;div&gt;</code> and <code className="px-1 bg-secondary rounded text-primary">&lt;span&gt;</code></span>
                </li>
              </ul>
            </article>

            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 bg-secondary/30">
        <div className="section-container">
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            <Button asChild variant="outline" size="lg">
              <Link to="/html/forms">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous: Forms & Input
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/css-guide">
                Continue to CSS Guide
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default SemanticHTML;
