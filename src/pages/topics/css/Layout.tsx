import { Link } from "react-router-dom";
import { LayoutDashboard, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";
import TopicSidebar from "@/components/guide/TopicSidebar";
import { cssTopics } from "@/data/cssTopics";
import CodeEditor from "@/components/code-editor/CodeEditor";

const Layout = () => {
  return (
    <LayoutComponent>
      <SEO
        title="CSS Layout Techniques - Complete Guide"
        description="Learn CSS layout techniques including display property, positioning, and z-index. Master block, inline, and inline-block elements."
        keywords="CSS layout, display property, positioning, static, relative, absolute, fixed, z-index"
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
              <LayoutDashboard className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">CSS Layout</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Layout <span className="text-primary">Techniques</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Master the fundamentals of CSS layout including the display property, 
            positioning, and stacking order with z-index.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="section-container">
          <div className="flex gap-8">
            <TopicSidebar topics={cssTopics} guideTitle="CSS Guide" guidePath="/css-guide" />
            <div className="flex-1 max-w-4xl space-y-12">
            
              {/* Display Property */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Display Property</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">display</code> property determines 
                  how an element is displayed and how it interacts with other elements.
                </p>
                
                <div className="space-y-4 mb-6">
                  <div className="bg-card rounded-lg border border-border p-4">
                    <code className="text-primary text-lg">display: block</code>
                    <p className="text-muted-foreground mt-2">
                      Takes full width available, starts on a new line. Examples: div, p, h1-h6, section
                    </p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-4">
                    <code className="text-primary text-lg">display: inline</code>
                    <p className="text-muted-foreground mt-2">
                      Only takes space needed, flows with text. Width/height don't apply. Examples: span, a, strong
                    </p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-4">
                    <code className="text-primary text-lg">display: inline-block</code>
                    <p className="text-muted-foreground mt-2">
                      Flows inline but accepts width/height. Best of both worlds.
                    </p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-4">
                    <code className="text-primary text-lg">display: none</code>
                    <p className="text-muted-foreground mt-2">
                      Completely removes element from layout. Element takes no space.
                    </p>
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
                    <code className="font-mono text-foreground">{`/* Block element */
.block-box {
  display: block;
  width: 200px;
  height: 100px;
  background: blue;
}

/* Inline element */
.inline-box {
  display: inline;
  padding: 5px 10px;
  background: green;
  /* width and height won't work! */
}

/* Inline-block - best of both */
.inline-block-box {
  display: inline-block;
  width: 100px;
  height: 50px;
  background: red;
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Visibility */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Visibility vs Display None</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Hidden but takes space */
.invisible {
  visibility: hidden;
}

/* Removed from layout entirely */
.removed {
  display: none;
}

/* Transparent but interactive */
.transparent {
  opacity: 0;
}`}</code>
                  </pre>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <div className="bg-card rounded-lg border border-border p-4 text-center">
                    <code className="text-primary">display: none</code>
                    <p className="text-sm text-muted-foreground mt-1">No space, not rendered</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-4 text-center">
                    <code className="text-primary">visibility: hidden</code>
                    <p className="text-sm text-muted-foreground mt-1">Takes space, invisible</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-4 text-center">
                    <code className="text-primary">opacity: 0</code>
                    <p className="text-sm text-muted-foreground mt-1">Takes space, still clickable</p>
                  </div>
                </div>
              </article>

              {/* Positioning */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Positioning</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">position</code> property 
                  controls how an element is positioned in the document.
                </p>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Static (Default)</h3>
                    <p className="text-muted-foreground mb-3">
                      Normal document flow. Top/right/bottom/left properties have no effect.
                    </p>
                    <div className="bg-card rounded-xl border border-border overflow-hidden">
                      <pre className="p-4 text-sm overflow-x-auto">
                        <code className="font-mono text-foreground">{`.static-element {
  position: static; /* default */
}`}</code>
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">Relative</h3>
                    <p className="text-muted-foreground mb-3">
                      Positioned relative to its normal position. Original space is preserved.
                    </p>
                    <div className="bg-card rounded-xl border border-border overflow-hidden">
                      <pre className="p-4 text-sm overflow-x-auto">
                        <code className="font-mono text-foreground">{`.relative-element {
  position: relative;
  top: 20px;    /* Move 20px down from normal position */
  left: 30px;   /* Move 30px right from normal position */
}`}</code>
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">Absolute</h3>
                    <p className="text-muted-foreground mb-3">
                      Positioned relative to nearest positioned ancestor (or viewport if none). 
                      Removed from document flow.
                    </p>
                    <div className="bg-card rounded-xl border border-border overflow-hidden">
                      <pre className="p-4 text-sm overflow-x-auto">
                        <code className="font-mono text-foreground">{`.parent {
  position: relative; /* Creates positioning context */
}

.absolute-child {
  position: absolute;
  top: 0;
  right: 0;
  /* Positioned at top-right of .parent */
}`}</code>
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">Fixed</h3>
                    <p className="text-muted-foreground mb-3">
                      Positioned relative to the viewport. Stays in place when scrolling.
                    </p>
                    <div className="bg-card rounded-xl border border-border overflow-hidden">
                      <pre className="p-4 text-sm overflow-x-auto">
                        <code className="font-mono text-foreground">{`/* Fixed header */
.fixed-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: white;
}

/* Fixed button */
.back-to-top {
  position: fixed;
  bottom: 20px;
  right: 20px;
}`}</code>
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">Sticky</h3>
                    <p className="text-muted-foreground mb-3">
                      Hybrid of relative and fixed. Sticks when scrolling past a threshold.
                    </p>
                    <div className="bg-card rounded-xl border border-border overflow-hidden">
                      <pre className="p-4 text-sm overflow-x-auto">
                        <code className="font-mono text-foreground">{`/* Sticky sidebar */
.sticky-sidebar {
  position: sticky;
  top: 20px; /* Sticks when 20px from top */
}`}</code>
                      </pre>
                    </div>
                  </div>
                </div>
              </article>

              {/* Z-Index */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Z-Index (Stacking Order)</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">z-index</code> property 
                  controls the stacking order of positioned elements.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Higher z-index = appears on top */
.behind {
  position: relative;
  z-index: 1;
}

.in-front {
  position: relative;
  z-index: 10;
}

/* Common z-index scale */
.dropdown { z-index: 100; }
.modal { z-index: 1000; }
.tooltip { z-index: 1100; }`}</code>
                  </pre>
                </div>
                <div className="bg-primary/5 rounded-lg p-4 border border-primary/20 mt-4">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Note:</strong> z-index only works on positioned elements 
                    (relative, absolute, fixed, or sticky).
                  </p>
                </div>
              </article>

              {/* Try It Yourself */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Try It Yourself</h2>
                <CodeEditor
                  title="Layout Techniques - Live Editor"
                  initialHtml={`<div class="parent">\n  <div class="static-box">Static</div>\n  <div class="relative-box">Relative</div>\n  <div class="absolute-box">Absolute</div>\n</div>`}
                  initialCss={`.parent {\n  position: relative;\n  background: #ecf0f1;\n  padding: 40px;\n  height: 200px;\n}\n\n.static-box {\n  background: #3498db;\n  color: white;\n  padding: 10px;\n  margin-bottom: 10px;\n}\n\n.relative-box {\n  position: relative;\n  top: 10px;\n  left: 20px;\n  background: #2ecc71;\n  color: white;\n  padding: 10px;\n}\n\n.absolute-box {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n  background: #e74c3c;\n  color: white;\n  padding: 10px;\n}`}
                />
              </article>

              {/* Key Points */}
              <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Block elements stack vertically, inline elements flow horizontally</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use <code className="px-1 bg-secondary rounded text-primary">position: relative</code> on parent for absolute children</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Fixed elements stay in place when scrolling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Z-index only works on positioned elements</span>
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
              <Link to="/css/box-model">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous: Box Model
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/css/flexbox">
                Next: Flexbox
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default Layout;
