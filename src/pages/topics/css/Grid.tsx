import { Link } from "react-router-dom";
import { Grid3X3, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";
import TopicSidebar from "@/components/guide/TopicSidebar";
import { cssTopics } from "@/data/cssTopics";
import CodeEditor from "@/components/code-editor/CodeEditor";

const Grid = () => {
  return (
    <LayoutComponent>
      <SEO
        title="CSS Grid - Complete Guide"
        description="Master CSS Grid for two-dimensional layouts. Learn grid containers, grid items, rows, columns, and template areas."
        keywords="CSS grid, grid layout, grid-template-columns, grid-template-rows, grid areas, two-dimensional layout"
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
              <Grid3X3 className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">CSS Layout</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            CSS <span className="text-primary">Grid</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            CSS Grid is a two-dimensional layout system perfect for creating 
            complex page layouts with rows and columns.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="section-container">
          <div className="flex gap-8">
            <TopicSidebar topics={cssTopics} guideTitle="CSS Guide" guidePath="/css-guide" />
            <div className="flex-1 max-w-4xl space-y-12">
            
              {/* Grid Container */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Grid Container</h2>
                <p className="text-muted-foreground mb-4">
                  To use Grid, set <code className="px-2 py-1 bg-secondary rounded text-primary">display: grid</code> on 
                  the parent element.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`.container {
  display: grid;
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Defining Columns and Rows */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Defining Columns and Rows</h2>
                <p className="text-muted-foreground mb-4">
                  Use <code className="px-2 py-1 bg-secondary rounded text-primary">grid-template-columns</code> and 
                  <code className="px-2 py-1 bg-secondary rounded text-primary ml-1">grid-template-rows</code> to define the grid structure.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Fixed widths */
.grid {
  display: grid;
  grid-template-columns: 200px 200px 200px;
  grid-template-rows: 100px 100px;
}

/* Fractional units (fr) */
.grid {
  grid-template-columns: 1fr 2fr 1fr;  /* 3 columns, middle is 2x */
}

/* repeat() function */
.grid {
  grid-template-columns: repeat(3, 1fr);  /* 3 equal columns */
  grid-template-columns: repeat(4, 200px); /* 4 columns of 200px */
}

/* Mixed units */
.grid {
  grid-template-columns: 250px 1fr 1fr;  /* Sidebar + 2 flexible */
}

/* auto-fit and auto-fill for responsive grids */
.grid {
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Gap */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Grid Gap</h2>
                <p className="text-muted-foreground mb-4">
                  Add spacing between grid items with the <code className="px-2 py-1 bg-secondary rounded text-primary">gap</code> property.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;              /* All gaps */
  gap: 10px 20px;         /* Row gap | Column gap */
  row-gap: 10px;          /* Just row gaps */
  column-gap: 20px;       /* Just column gaps */
}`}</code>
                  </pre>
                </div>
                <div className="mt-4 bg-secondary/30 p-4 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-2">Example: 3 columns with gap</p>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-12 bg-primary/30 rounded"></div>
                    <div className="h-12 bg-primary/30 rounded"></div>
                    <div className="h-12 bg-primary/30 rounded"></div>
                    <div className="h-12 bg-primary/30 rounded"></div>
                    <div className="h-12 bg-primary/30 rounded"></div>
                    <div className="h-12 bg-primary/30 rounded"></div>
                  </div>
                </div>
              </article>

              {/* Placing Items */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Placing Grid Items</h2>
                <p className="text-muted-foreground mb-4">
                  Control where items are placed using line numbers or spanning.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Grid line placement */
.item {
  grid-column-start: 1;
  grid-column-end: 3;     /* Spans columns 1-2 */
  grid-row-start: 1;
  grid-row-end: 2;
}

/* Shorthand */
.item {
  grid-column: 1 / 3;     /* Start / End */
  grid-row: 1 / 2;
}

/* Spanning */
.item {
  grid-column: span 2;    /* Span 2 columns */
  grid-row: span 3;       /* Span 3 rows */
}

/* Combined area shorthand */
.item {
  grid-area: 1 / 1 / 3 / 4;  /* row-start / col-start / row-end / col-end */
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Grid Template Areas */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Grid Template Areas</h2>
                <p className="text-muted-foreground mb-4">
                  Create named grid areas for a more visual layout definition.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`.container {
  display: grid;
  grid-template-columns: 200px 1fr 200px;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header header header"
    "sidebar main aside"
    "footer footer footer";
  gap: 20px;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.aside { grid-area: aside; }
.footer { grid-area: footer; }`}</code>
                  </pre>
                </div>
                <div className="bg-primary/5 rounded-lg p-4 border border-primary/20 mt-4">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Tip:</strong> Use a dot (.) to represent empty cells in grid-template-areas.
                  </p>
                </div>
              </article>

              {/* Alignment */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Grid Alignment</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Align all items */
.container {
  justify-items: start | end | center | stretch;  /* Horizontal */
  align-items: start | end | center | stretch;    /* Vertical */
}

/* Align the entire grid */
.container {
  justify-content: start | end | center | space-between | space-around;
  align-content: start | end | center | space-between | space-around;
}

/* Shorthand */
.container {
  place-items: center;           /* align-items + justify-items */
  place-content: center;         /* align-content + justify-content */
}

/* Individual item alignment */
.item {
  justify-self: center;
  align-self: end;
  place-self: center end;
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Interactive Example */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Try It Yourself</h2>
                <p className="text-muted-foreground mb-6">
                  Experiment with CSS Grid in the live editor:
                </p>
                <CodeEditor 
                  title="Interactive Grid Playground"
                  initialHtml={`<div class="grid-container">
  <div class="item header">Header</div>
  <div class="item sidebar">Sidebar</div>
  <div class="item main">Main Content</div>
  <div class="item footer">Footer</div>
</div>

<h3>Try these changes:</h3>
<ul>
  <li>Change grid-template-columns values</li>
  <li>Modify grid-template-areas</li>
  <li>Adjust the gap property</li>
</ul>`}
                  initialCss={`.grid-container {
  display: grid;
  grid-template-columns: 150px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  gap: 10px;
  height: 200px;
}

.item {
  background: #3b82f6;
  color: white;
  padding: 15px;
  border-radius: 8px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
}

.header { grid-area: header; background: #8b5cf6; }
.sidebar { grid-area: sidebar; background: #10b981; }
.main { grid-area: main; }
.footer { grid-area: footer; background: #f59e0b; }

h3 { margin-top: 15px; color: #334155; }
ul { color: #64748b; font-size: 14px; }
li { margin: 5px 0; }`}
                />
              </article>

              {/* Key Points */}
              <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use Grid for 2D layouts (rows AND columns)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use <code className="px-1 bg-secondary rounded text-primary">fr</code> units for flexible, proportional columns</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span><code className="px-1 bg-secondary rounded text-primary">auto-fit</code> + <code className="px-1 bg-secondary rounded text-primary">minmax()</code> creates responsive grids</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Grid template areas make complex layouts readable</span>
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
              <Link to="/css/flexbox">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous: Flexbox
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/css/backgrounds-borders">
                Next: Backgrounds & Borders
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default Grid;
