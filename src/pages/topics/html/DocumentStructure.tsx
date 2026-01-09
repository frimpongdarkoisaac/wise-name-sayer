import { Link } from "react-router-dom";
import { FileCode, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";
import TopicSidebar from "@/components/guide/TopicSidebar";
import { htmlTopics } from "@/data/htmlTopics";

const DocumentStructure = () => {
  return (
    <LayoutComponent>
      <SEO
        title="HTML Document Structure - Complete Guide"
        description="Learn the essential elements that make up every HTML document: DOCTYPE, html, head, and body tags. Understand how to properly structure your HTML pages."
        keywords="HTML document structure, DOCTYPE, html tag, head tag, body tag, meta tags, HTML basics"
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
              <FileCode className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">HTML Basics</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            HTML Document <span className="text-primary">Structure</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Every HTML document follows a specific structure that browsers use to render web pages correctly. 
            Understanding this structure is the foundation of web development.
          </p>
        </div>
      </section>

      {/* Content with Sidebar */}
      <section className="py-12">
        <div className="section-container">
          <div className="flex gap-8">
            <TopicSidebar 
              topics={htmlTopics} 
              guideTitle="HTML Tutorial" 
              guidePath="/html-guide" 
            />
            
            <div className="flex-1 max-w-4xl space-y-12">
              
              {/* DOCTYPE Declaration */}
              <article>
                <h2 className="text-2xl font-bold mb-4">The DOCTYPE Declaration</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;!DOCTYPE html&gt;</code> declaration 
                  must be the very first line of your HTML document. It tells the browser which version of HTML the page is using.
                </p>
                <p className="text-muted-foreground mb-6">
                  For HTML5 (the current standard), you simply use <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;!DOCTYPE html&gt;</code>. 
                  This ensures the browser renders the page in standards mode, providing consistent behavior across different browsers.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">DOCTYPE example</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<!DOCTYPE html>
<html lang="en">
  <!-- Your document content goes here -->
</html>`}</code>
                  </pre>
                </div>
              </article>

              {/* HTML Element */}
              <article>
                <h2 className="text-2xl font-bold mb-4">The HTML Element</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;html&gt;</code> element is the root element 
                  that contains all other elements on the page. It should include the <code className="px-2 py-1 bg-secondary rounded text-primary">lang</code> attribute 
                  to specify the language of your document.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">html element</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<html lang="en">
  <head>
    <!-- Document metadata -->
  </head>
  <body>
    <!-- Visible content -->
  </body>
</html>`}</code>
                  </pre>
                </div>
              </article>

              {/* Head Element */}
              <article>
                <h2 className="text-2xl font-bold mb-4">The Head Element</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;head&gt;</code> element contains metadata 
                  about the document. This information isn't displayed on the page but is essential for browsers and search engines.
                </p>
                <h3 className="text-lg font-semibold mb-3 mt-6">Common Head Elements:</h3>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span><code className="px-2 py-1 bg-secondary rounded text-primary">&lt;title&gt;</code> - Sets the page title shown in browser tabs and search results</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span><code className="px-2 py-1 bg-secondary rounded text-primary">&lt;meta charset&gt;</code> - Specifies character encoding (use UTF-8)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span><code className="px-2 py-1 bg-secondary rounded text-primary">&lt;meta viewport&gt;</code> - Controls responsive behavior on mobile devices</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span><code className="px-2 py-1 bg-secondary rounded text-primary">&lt;meta description&gt;</code> - Provides a description for search engines</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span><code className="px-2 py-1 bg-secondary rounded text-primary">&lt;link&gt;</code> - Links external resources like CSS stylesheets</span>
                  </li>
                </ul>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">head element</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="A brief description of your page">
  <title>My Awesome Website</title>
  <link rel="stylesheet" href="styles.css">
</head>`}</code>
                  </pre>
                </div>
              </article>

              {/* Body Element */}
              <article>
                <h2 className="text-2xl font-bold mb-4">The Body Element</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;body&gt;</code> element contains all 
                  the visible content of your web page. Everything users see and interact with goes inside the body.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">body element</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<body>
  <header>
    <h1>Welcome to My Website</h1>
    <nav><!-- Navigation links --></nav>
  </header>
  
  <main>
    <article>
      <h2>Main Content</h2>
      <p>This is where your content goes.</p>
    </article>
  </main>
  
  <footer>
    <p>&copy; 2024 My Website</p>
  </footer>
</body>`}</code>
                  </pre>
                </div>
              </article>

              {/* Complete Example */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Complete HTML Document</h2>
                <p className="text-muted-foreground mb-6">
                  Here's a complete, properly structured HTML5 document that you can use as a starting template:
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">index.html</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="A brief description of your page">
  <title>My Website</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header>
    <h1>My Website</h1>
  </header>
  
  <main>
    <h2>Welcome!</h2>
    <p>This is my first web page.</p>
  </main>
  
  <footer>
    <p>&copy; 2024</p>
  </footer>
</body>
</html>`}</code>
                  </pre>
                </div>
              </article>

              {/* Key Points */}
              <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Always start with <code className="px-1 bg-secondary rounded text-primary">&lt;!DOCTYPE html&gt;</code></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Include the <code className="px-1 bg-secondary rounded text-primary">lang</code> attribute on the html element</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Set <code className="px-1 bg-secondary rounded text-primary">charset="UTF-8"</code> for proper character encoding</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use the viewport meta tag for responsive design</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Keep metadata in the head, visible content in the body</span>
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
              <Link to="/html-guide">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to HTML Guide
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/html/text-typography">
                Next: Text & Typography
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default DocumentStructure;
