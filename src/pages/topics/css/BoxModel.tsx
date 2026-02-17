import { Link } from "react-router-dom";
import { Box, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";
import TopicSidebar from "@/components/guide/TopicSidebar";
import { cssTopics } from "@/data/cssTopics";
import CodeEditor from "@/components/code-editor/CodeEditor";

const BoxModel = () => {
  return (
    <LayoutComponent>
      <SEO
        title="CSS Box Model - Complete Guide"
        description="Understand the CSS box model including content, padding, border, and margin. Learn box-sizing and how elements occupy space on the page."
        keywords="CSS box model, padding, margin, border, box-sizing, content box, border box"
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
              <Box className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">CSS Fundamentals</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            The <span className="text-primary">Box Model</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Every HTML element is a box. Understanding the box model is fundamental 
            to controlling layout and spacing in CSS.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="section-container">
          <div className="flex gap-8">
            <TopicSidebar topics={cssTopics} guideTitle="CSS Guide" guidePath="/css-guide" />
            <div className="flex-1 max-w-4xl space-y-12">
            
              {/* Understanding the Box Model */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Understanding the Box Model</h2>
                <p className="text-muted-foreground mb-6">
                  Every HTML element is treated as a rectangular box. The box model consists of four parts: 
                  content, padding, border, and margin.
                </p>
                
                {/* Visual Box Model */}
                <div className="bg-card rounded-xl border border-border p-8 mb-6">
                  <div className="max-w-md mx-auto">
                    <div className="bg-orange-500/20 p-4 rounded text-center text-sm">
                      <span className="text-orange-400 font-medium">Margin</span>
                      <div className="bg-yellow-500/20 p-4 rounded mt-2">
                        <span className="text-yellow-400 font-medium">Border</span>
                        <div className="bg-green-500/20 p-4 rounded mt-2">
                          <span className="text-green-400 font-medium">Padding</span>
                          <div className="bg-blue-500/30 p-4 rounded mt-2">
                            <span className="text-blue-400 font-medium">Content</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-card rounded-lg border border-border p-4">
                    <h3 className="font-semibold text-blue-400 mb-2">Content</h3>
                    <p className="text-sm text-muted-foreground">The actual content (text, images) of the element</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-4">
                    <h3 className="font-semibold text-green-400 mb-2">Padding</h3>
                    <p className="text-sm text-muted-foreground">Space between content and border (inside the element)</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-4">
                    <h3 className="font-semibold text-yellow-400 mb-2">Border</h3>
                    <p className="text-sm text-muted-foreground">The visible boundary around the element</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-4">
                    <h3 className="font-semibold text-orange-400 mb-2">Margin</h3>
                    <p className="text-sm text-muted-foreground">Space outside the border (between elements)</p>
                  </div>
                </div>
              </article>

              {/* Padding */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Padding</h2>
                <p className="text-muted-foreground mb-4">
                  Padding creates space inside an element, between the content and the border.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* All sides */
.box { padding: 20px; }

/* Vertical | Horizontal */
.box { padding: 10px 20px; }

/* Top | Horizontal | Bottom */
.box { padding: 10px 20px 30px; }

/* Top | Right | Bottom | Left (clockwise) */
.box { padding: 10px 20px 30px 40px; }

/* Individual sides */
.box {
  padding-top: 10px;
  padding-right: 20px;
  padding-bottom: 30px;
  padding-left: 40px;
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Margin */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Margin</h2>
                <p className="text-muted-foreground mb-4">
                  Margin creates space outside an element, separating it from other elements.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* All sides */
.box { margin: 20px; }

/* Vertical | Horizontal */
.box { margin: 10px 20px; }

/* Auto margins for centering */
.container {
  width: 800px;
  margin: 0 auto;  /* Centers horizontally */
}

/* Negative margins (pull elements) */
.overlap { margin-top: -20px; }

/* Individual sides */
.box {
  margin-top: 10px;
  margin-right: 20px;
  margin-bottom: 30px;
  margin-left: 40px;
}`}</code>
                  </pre>
                </div>
                <div className="bg-primary/5 rounded-lg p-4 border border-primary/20 mt-4">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Margin Collapse:</strong> Vertical margins between elements collapse 
                    (the larger margin wins). Horizontal margins don't collapse.
                  </p>
                </div>
              </article>

              {/* Border */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Border</h2>
                <p className="text-muted-foreground mb-4">
                  Borders create visible boundaries around elements.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Shorthand: width style color */
.box { border: 2px solid black; }

/* Individual properties */
.box {
  border-width: 2px;
  border-style: solid;
  border-color: #333;
}

/* Border styles */
.solid { border-style: solid; }
.dashed { border-style: dashed; }
.dotted { border-style: dotted; }
.double { border-style: double; }

/* Individual sides */
.box {
  border-top: 1px solid red;
  border-bottom: 3px dashed blue;
}

/* Border radius (rounded corners) */
.rounded { border-radius: 8px; }
.circle { border-radius: 50%; }
.pill { border-radius: 9999px; }`}</code>
                  </pre>
                </div>
              </article>

              {/* Box Sizing */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Box Sizing</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">box-sizing</code> property 
                  controls how width and height are calculated.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-red-500/10 rounded-lg border border-red-500/30 p-4">
                    <h4 className="font-semibold text-red-400 mb-2">content-box (default)</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Width/height only includes content. Padding and border are added on top.
                    </p>
                    <code className="text-xs text-muted-foreground">
                      Total width = width + padding + border
                    </code>
                  </div>
                  <div className="bg-green-500/10 rounded-lg border border-green-500/30 p-4">
                    <h4 className="font-semibold text-green-400 mb-2">border-box (recommended)</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Width/height includes content, padding, and border.
                    </p>
                    <code className="text-xs text-muted-foreground">
                      Total width = width (includes everything)
                    </code>
                  </div>
                </div>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Best practice: Apply to all elements */
*, *::before, *::after {
  box-sizing: border-box;
}

/* Now width includes padding and border */
.card {
  width: 300px;
  padding: 20px;
  border: 2px solid gray;
  /* Total width is still 300px! */
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Width and Height */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Width and Height</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Fixed dimensions */
.box {
  width: 300px;
  height: 200px;
}

/* Percentage (relative to parent) */
.responsive {
  width: 100%;
  max-width: 800px;
}

/* Min and max constraints */
.flexible {
  width: 50%;
  min-width: 200px;
  max-width: 600px;
}

/* Viewport units */
.fullscreen {
  width: 100vw;
  height: 100vh;
}

/* Auto (default for block elements) */
.auto-width { width: auto; }`}</code>
                  </pre>
                </div>
              </article>

              {/* Try It Yourself */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Try It Yourself</h2>
                <CodeEditor
                  title="Box Model - Live Editor"
                  initialHtml={`<div class="box">Content Box</div>\n<div class="box border-box">Border Box</div>`}
                  initialCss={`* { box-sizing: content-box; }\n\n.box {\n  width: 200px;\n  padding: 20px;\n  border: 5px solid #3498db;\n  margin: 10px;\n  background-color: #ecf0f1;\n  text-align: center;\n}\n\n.border-box {\n  box-sizing: border-box;\n  border-color: #e74c3c;\n}`}
                />
              </article>

              {/* Key Points */}
              <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Always use <code className="px-1 bg-secondary rounded text-primary">box-sizing: border-box</code> for predictable sizing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Padding is inside the element, margin is outside</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use <code className="px-1 bg-secondary rounded text-primary">margin: 0 auto</code> to center block elements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Vertical margins collapse; horizontal margins don't</span>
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
              <Link to="/css/styling-text">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous: Styling Text
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/css/layout">
                Next: Layout Techniques
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default BoxModel;
