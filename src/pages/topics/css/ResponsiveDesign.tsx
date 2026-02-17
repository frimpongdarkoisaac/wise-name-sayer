import { Link } from "react-router-dom";
import { Smartphone, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";
import TopicSidebar from "@/components/guide/TopicSidebar";
import { cssTopics } from "@/data/cssTopics";
import CodeEditor from "@/components/code-editor/CodeEditor";

const ResponsiveDesign = () => {
  return (
    <LayoutComponent>
      <SEO
        title="Responsive Design with CSS - Complete Guide"
        description="Learn responsive web design with CSS media queries, breakpoints, responsive units, and mobile-first approach."
        keywords="responsive design, media queries, breakpoints, mobile-first, viewport units, CSS responsive"
        type="article"
      />

      {/* Hero */}
      <section className="py-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="section-container">
          <Link to="/css-guide" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to CSS Guide
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Smartphone className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">CSS Layout</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Responsive <span className="text-primary">Design</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Responsive design makes web pages look good on all devices. 
            Learn media queries, breakpoints, and responsive units.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="section-container">
          <div className="flex gap-8">
            <TopicSidebar topics={cssTopics} guideTitle="CSS Guide" guidePath="/css-guide" />
            <div className="flex-1 max-w-4xl space-y-12">
            
              {/* Viewport Meta Tag */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Viewport Meta Tag</h2>
                <p className="text-muted-foreground mb-4">
                  Essential for responsive design. Always include this in your HTML &lt;head&gt;:
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">index.html</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<meta name="viewport" content="width=device-width, initial-scale=1.0">`}</code>
                  </pre>
                </div>
              </article>

              {/* Media Queries */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Media Queries</h2>
                <p className="text-muted-foreground mb-4">
                  Media queries apply different styles based on screen size or device characteristics.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Basic media query */
@media (max-width: 768px) {
  .container {
    padding: 10px;
  }
}

/* Min-width (mobile-first approach) */
@media (min-width: 768px) {
  .container {
    max-width: 720px;
  }
}

/* Range */
@media (min-width: 768px) and (max-width: 1024px) {
  /* Tablet only styles */
}

/* Multiple conditions */
@media (min-width: 768px) and (orientation: landscape) {
  /* Landscape tablets and larger */
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Common Breakpoints */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Common Breakpoints</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">breakpoints.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Mobile first approach */

/* Base styles (mobile) */
.container { padding: 16px; }

/* Small tablets (640px+) */
@media (min-width: 640px) {
  .container { max-width: 640px; }
}

/* Tablets (768px+) */
@media (min-width: 768px) {
  .container { max-width: 768px; }
}

/* Laptops (1024px+) */
@media (min-width: 1024px) {
  .container { max-width: 1024px; }
}

/* Desktops (1280px+) */
@media (min-width: 1280px) {
  .container { max-width: 1280px; }
}`}</code>
                  </pre>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                  <div className="bg-card rounded-lg border border-border p-3 text-center">
                    <div className="text-lg font-bold text-primary">640px</div>
                    <p className="text-xs text-muted-foreground">Small (sm)</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-3 text-center">
                    <div className="text-lg font-bold text-primary">768px</div>
                    <p className="text-xs text-muted-foreground">Medium (md)</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-3 text-center">
                    <div className="text-lg font-bold text-primary">1024px</div>
                    <p className="text-xs text-muted-foreground">Large (lg)</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-3 text-center">
                    <div className="text-lg font-bold text-primary">1280px</div>
                    <p className="text-xs text-muted-foreground">XL</p>
                  </div>
                </div>
              </article>

              {/* Responsive Units */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Responsive Units</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Percentages */
.container { width: 90%; }
.sidebar { width: 25%; }

/* Viewport units */
.hero {
  height: 100vh;    /* 100% viewport height */
  width: 100vw;     /* 100% viewport width */
}
.section { min-height: 50vh; }

/* Modern viewport units (safe area) */
.mobile-safe {
  height: 100dvh;   /* Dynamic viewport height */
  padding-top: 1svh; /* Small viewport height */
}

/* Em (relative to parent font-size) */
.child { padding: 1.5em; }

/* Rem (relative to root font-size) - Recommended! */
html { font-size: 16px; }
h1 { font-size: 2rem; }      /* 32px */
p { margin-bottom: 1rem; }   /* 16px */

/* clamp() for fluid sizing */
.title {
  font-size: clamp(1.5rem, 4vw, 3rem);
  /* min: 1.5rem, preferred: 4vw, max: 3rem */
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Responsive Images */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Responsive Images</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Basic responsive image */
img {
  max-width: 100%;
  height: auto;
}

/* Responsive background */
.hero {
  background-image: url('hero-mobile.jpg');
  background-size: cover;
}

@media (min-width: 768px) {
  .hero {
    background-image: url('hero-desktop.jpg');
  }
}

/* Object-fit for images */
.thumbnail {
  width: 200px;
  height: 200px;
  object-fit: cover;      /* Crop to fit */
  object-fit: contain;    /* Fit inside */
  object-position: center;
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Responsive Layout Example */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Responsive Layout Example</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">responsive-layout.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Mobile first layout */
.container {
  display: grid;
  gap: 20px;
  padding: 16px;
}

.card-grid {
  display: grid;
  gap: 16px;
  grid-template-columns: 1fr;  /* 1 column on mobile */
}

/* Tablet: 2 columns */
@media (min-width: 768px) {
  .container {
    padding: 24px;
  }
  
  .card-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }
}

/* Desktop: 3 columns with sidebar */
@media (min-width: 1024px) {
  .container {
    display: grid;
    grid-template-columns: 250px 1fr;
    gap: 32px;
    max-width: 1200px;
    margin: 0 auto;
  }
  
  .card-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Mobile-First Approach */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Mobile-First Approach</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                  <div className="bg-green-500/10 rounded-lg border border-green-500/30 p-4">
                    <h4 className="font-semibold text-green-400 mb-2">✓ Mobile-First (Recommended)</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Write base styles for mobile, add complexity for larger screens.
                    </p>
                    <code className="text-xs text-muted-foreground">
                      Use <span className="text-primary">min-width</span> media queries
                    </code>
                  </div>
                  <div className="bg-red-500/10 rounded-lg border border-red-500/30 p-4">
                    <h4 className="font-semibold text-red-400 mb-2">✗ Desktop-First</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Write base styles for desktop, override for smaller screens.
                    </p>
                    <code className="text-xs text-muted-foreground">
                      Uses <span className="text-primary">max-width</span> media queries
                    </code>
                  </div>
                </div>
              </article>

              {/* Try It Yourself */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Try It Yourself</h2>
                <CodeEditor
                  title="Responsive Design - Live Editor"
                  initialHtml={`<div class="container">\n  <div class="card">Card 1</div>\n  <div class="card">Card 2</div>\n  <div class="card">Card 3</div>\n</div>`}
                  initialCss={`.container {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));\n  gap: 16px;\n  padding: 16px;\n}\n\n.card {\n  background: #3498db;\n  color: white;\n  padding: 20px;\n  text-align: center;\n  border-radius: 8px;\n  font-size: clamp(0.8rem, 2vw, 1.2rem);\n}`}
                />
              </article>

              {/* Key Points */}
              <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Always include the viewport meta tag</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use mobile-first approach with <code className="px-1 bg-secondary rounded text-primary">min-width</code></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use <code className="px-1 bg-secondary rounded text-primary">rem</code> units for scalable typography</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Test on real devices, not just browser resizing</span>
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
              <Link to="/css/backgrounds-borders">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous: Backgrounds & Borders
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/css/animations">
                Next: Transitions & Animations
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default ResponsiveDesign;
