import { Link } from "react-router-dom";
import { Columns, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";
import TopicSidebar from "@/components/guide/TopicSidebar";
import { cssTopics } from "@/data/cssTopics";

const Flexbox = () => {
  return (
    <LayoutComponent>
      <SEO
        title="CSS Flexbox - Complete Guide"
        description="Master CSS Flexbox for one-dimensional layouts. Learn flex containers, flex items, alignment, and distribution of space."
        keywords="CSS flexbox, flex container, flex items, justify-content, align-items, flex-direction"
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
              <Columns className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">CSS Layout</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            CSS <span className="text-primary">Flexbox</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Flexbox is a one-dimensional layout method for arranging items in rows or columns. 
            It's perfect for navigation, cards, and responsive layouts.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="section-container">
          <div className="flex gap-8">
            <TopicSidebar topics={cssTopics} guideTitle="CSS Guide" guidePath="/css-guide" />
            <div className="flex-1 max-w-4xl space-y-12">
            
              {/* Flex Container */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Flex Container</h2>
                <p className="text-muted-foreground mb-4">
                  To use Flexbox, set <code className="px-2 py-1 bg-secondary rounded text-primary">display: flex</code> on 
                  the parent element. This makes all direct children "flex items".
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
  display: flex;
}

/* Children become flex items automatically */
.container > .item {
  /* These are now flex items */
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Flex Direction */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Flex Direction</h2>
                <p className="text-muted-foreground mb-4">
                  Controls the direction items are placed in the container.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Horizontal (default) */
.row { flex-direction: row; }

/* Horizontal reversed */
.row-reverse { flex-direction: row-reverse; }

/* Vertical */
.column { flex-direction: column; }

/* Vertical reversed */
.column-reverse { flex-direction: column-reverse; }`}</code>
                  </pre>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="bg-secondary/30 p-4 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-2">row (default)</p>
                    <div className="flex gap-2">
                      <div className="w-8 h-8 bg-primary/30 rounded flex items-center justify-center text-xs">1</div>
                      <div className="w-8 h-8 bg-primary/30 rounded flex items-center justify-center text-xs">2</div>
                      <div className="w-8 h-8 bg-primary/30 rounded flex items-center justify-center text-xs">3</div>
                    </div>
                  </div>
                  <div className="bg-secondary/30 p-4 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-2">column</p>
                    <div className="flex flex-col gap-2">
                      <div className="w-8 h-8 bg-primary/30 rounded flex items-center justify-center text-xs">1</div>
                      <div className="w-8 h-8 bg-primary/30 rounded flex items-center justify-center text-xs">2</div>
                      <div className="w-8 h-8 bg-primary/30 rounded flex items-center justify-center text-xs">3</div>
                    </div>
                  </div>
                </div>
              </article>

              {/* Justify Content */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Justify Content (Main Axis)</h2>
                <p className="text-muted-foreground mb-4">
                  Aligns items along the main axis (horizontal for row, vertical for column).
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
  display: flex;
  justify-content: flex-start;    /* Start (default) */
  justify-content: flex-end;      /* End */
  justify-content: center;        /* Center */
  justify-content: space-between; /* Space between items */
  justify-content: space-around;  /* Space around items */
  justify-content: space-evenly;  /* Equal space everywhere */
}`}</code>
                  </pre>
                </div>
                <div className="space-y-3 mt-4">
                  <div className="bg-secondary/30 p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-2">space-between</p>
                    <div className="flex justify-between">
                      <div className="w-8 h-8 bg-primary/30 rounded"></div>
                      <div className="w-8 h-8 bg-primary/30 rounded"></div>
                      <div className="w-8 h-8 bg-primary/30 rounded"></div>
                    </div>
                  </div>
                  <div className="bg-secondary/30 p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-2">center</p>
                    <div className="flex justify-center gap-2">
                      <div className="w-8 h-8 bg-primary/30 rounded"></div>
                      <div className="w-8 h-8 bg-primary/30 rounded"></div>
                      <div className="w-8 h-8 bg-primary/30 rounded"></div>
                    </div>
                  </div>
                </div>
              </article>

              {/* Align Items */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Align Items (Cross Axis)</h2>
                <p className="text-muted-foreground mb-4">
                  Aligns items along the cross axis (vertical for row, horizontal for column).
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
  display: flex;
  height: 200px;
  align-items: stretch;     /* Fill height (default) */
  align-items: flex-start;  /* Top */
  align-items: flex-end;    /* Bottom */
  align-items: center;      /* Center vertically */
  align-items: baseline;    /* Align text baselines */
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Gap */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Gap</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">gap</code> property adds space between flex items.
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
  display: flex;
  gap: 20px;              /* All sides */
  gap: 10px 20px;         /* Row gap | Column gap */
  row-gap: 10px;          /* Just row gap */
  column-gap: 20px;       /* Just column gap */
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Flex Wrap */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Flex Wrap</h2>
                <p className="text-muted-foreground mb-4">
                  Controls whether items wrap to new lines when they don't fit.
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
  display: flex;
  flex-wrap: nowrap;       /* Single line (default) */
  flex-wrap: wrap;         /* Wrap to new lines */
  flex-wrap: wrap-reverse; /* Wrap upward */
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Flex Item Properties */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Flex Item Properties</h2>
                <p className="text-muted-foreground mb-4">
                  Properties that apply to individual flex items.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Flex grow - how much item grows */
.item { flex-grow: 1; }  /* Takes available space */

/* Flex shrink - how much item shrinks */
.item { flex-shrink: 0; }  /* Won't shrink */

/* Flex basis - initial size */
.item { flex-basis: 200px; }

/* Shorthand: grow shrink basis */
.item { flex: 1; }           /* flex: 1 1 0% */
.item { flex: 0 0 200px; }   /* Fixed 200px, no grow/shrink */
.item { flex: 1 1 auto; }    /* Grow and shrink */

/* Align self - override container alignment */
.special-item { align-self: flex-end; }

/* Order - change visual order */
.first { order: -1; }
.last { order: 999; }`}</code>
                  </pre>
                </div>
              </article>

              {/* Common Patterns */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Common Flexbox Patterns</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">patterns.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Center anything */
.center-everything {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Navigation bar */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Card layout */
.card-container {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
.card {
  flex: 1 1 300px; /* Grow, shrink, min 300px */
}

/* Sticky footer */
.page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.main { flex: 1; }
.footer { /* Stays at bottom */ }`}</code>
                  </pre>
                </div>
              </article>

              {/* Key Points */}
              <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span><code className="px-1 bg-secondary rounded text-primary">justify-content</code> works on the main axis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span><code className="px-1 bg-secondary rounded text-primary">align-items</code> works on the cross axis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use <code className="px-1 bg-secondary rounded text-primary">flex: 1</code> for items to share space equally</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use <code className="px-1 bg-secondary rounded text-primary">gap</code> instead of margins between items</span>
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
              <Link to="/css/layout">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous: Layout Techniques
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/css/grid">
                Next: CSS Grid
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default Flexbox;
