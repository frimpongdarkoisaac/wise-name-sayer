import { Link } from "react-router-dom";
import { Type, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";
import TopicSidebar from "@/components/guide/TopicSidebar";
import { cssTopics } from "@/data/cssTopics";
import CodeEditor from "@/components/code-editor/CodeEditor";

const StylingText = () => {
  return (
    <LayoutComponent>
      <SEO
        title="Styling Text with CSS - Complete Guide"
        description="Learn CSS text properties including color, font-family, font-size, font-weight, line-height, text-align, and text-decoration."
        keywords="CSS text styling, font-family, font-size, text color, line-height, text-align, typography"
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
              <Type className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">CSS Basics</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Styling <span className="text-primary">Text</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Typography is fundamental to web design. Learn how to control fonts, 
            colors, spacing, and alignment to make your text beautiful and readable.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="section-container">
          <div className="flex gap-8">
            <TopicSidebar topics={cssTopics} guideTitle="CSS Guide" guidePath="/css-guide" />
            <div className="flex-1 max-w-4xl space-y-12">
            
              {/* Color */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Text Color</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">color</code> property sets the text color.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Named colors */
h1 { color: blue; }

/* Hexadecimal */
p { color: #333333; }

/* RGB */
span { color: rgb(255, 99, 71); }

/* RGBA (with transparency) */
a { color: rgba(0, 0, 255, 0.8); }

/* HSL */
h2 { color: hsl(200, 100%, 50%); }`}</code>
                  </pre>
                </div>
              </article>

              {/* Font Family */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Font Family</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">font-family</code> property specifies the typeface.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Font stack with fallbacks */
body {
  font-family: 'Helvetica Neue', Arial, sans-serif;
}

/* Serif fonts */
h1 {
  font-family: Georgia, 'Times New Roman', serif;
}

/* Monospace for code */
code {
  font-family: 'Courier New', Consolas, monospace;
}

/* Google Fonts (after importing) */
.heading {
  font-family: 'Roboto', sans-serif;
}`}</code>
                  </pre>
                </div>
                <div className="bg-primary/5 rounded-lg p-4 border border-primary/20 mt-4">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Tip:</strong> Always provide fallback fonts in case the primary font fails to load.
                  </p>
                </div>
              </article>

              {/* Font Size */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Font Size</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">font-size</code> property controls text size.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Pixels (absolute) */
h1 { font-size: 32px; }

/* Em (relative to parent) */
p { font-size: 1.2em; }

/* Rem (relative to root) - Recommended! */
body { font-size: 16px; }
h1 { font-size: 2rem; }    /* 32px */
h2 { font-size: 1.5rem; }  /* 24px */
p { font-size: 1rem; }     /* 16px */

/* Percentage */
small { font-size: 80%; }

/* Viewport units */
.hero-text { font-size: 5vw; }`}</code>
                  </pre>
                </div>
              </article>

              {/* Font Weight */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Font Weight</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">font-weight</code> property sets how bold the text appears.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Keywords */
.light { font-weight: lighter; }
.normal { font-weight: normal; }
.bold { font-weight: bold; }
.bolder { font-weight: bolder; }

/* Numeric values (100-900) */
.thin { font-weight: 100; }
.regular { font-weight: 400; }
.medium { font-weight: 500; }
.semibold { font-weight: 600; }
.bold { font-weight: 700; }
.extrabold { font-weight: 800; }`}</code>
                  </pre>
                </div>
              </article>

              {/* Line Height */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Line Height</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">line-height</code> property controls spacing between lines.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Unitless (recommended) - multiplier of font-size */
p {
  font-size: 16px;
  line-height: 1.6;  /* 25.6px */
}

/* Pixels */
h1 { line-height: 48px; }

/* Percentage */
.compact { line-height: 120%; }

/* Em */
.spacious { line-height: 2em; }`}</code>
                  </pre>
                </div>
              </article>

              {/* Text Align */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Text Alignment</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">text-align</code> property aligns text horizontally.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Left alignment (default) */
.left { text-align: left; }

/* Center alignment */
.center { text-align: center; }

/* Right alignment */
.right { text-align: right; }

/* Justified (stretches to fill width) */
.justify { text-align: justify; }`}</code>
                  </pre>
                </div>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-secondary/30 p-4 rounded-lg">
                    <p className="text-sm text-left text-muted-foreground">Left aligned text example</p>
                  </div>
                  <div className="bg-secondary/30 p-4 rounded-lg">
                    <p className="text-sm text-center text-muted-foreground">Center aligned text</p>
                  </div>
                </div>
              </article>

              {/* Text Decoration */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Text Decoration</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">text-decoration</code> property adds lines to text.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Remove underline from links */
a { text-decoration: none; }

/* Underline */
.underline { text-decoration: underline; }

/* Line through (strikethrough) */
.strike { text-decoration: line-through; }

/* Overline */
.overline { text-decoration: overline; }

/* Combined with color and style */
.fancy {
  text-decoration: underline wavy red;
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Other Text Properties */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Other Text Properties</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Text transform */
.uppercase { text-transform: uppercase; }
.lowercase { text-transform: lowercase; }
.capitalize { text-transform: capitalize; }

/* Letter spacing */
.spaced { letter-spacing: 2px; }
.tight { letter-spacing: -0.5px; }

/* Word spacing */
.wide-words { word-spacing: 5px; }

/* Text shadow */
h1 {
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

/* Font style */
.italic { font-style: italic; }

/* White space handling */
.nowrap { white-space: nowrap; }`}</code>
                  </pre>
                </div>
              </article>

              {/* Try It Yourself */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Try It Yourself</h2>
                <CodeEditor
                  title="Text Styling - Live Editor"
                  initialHtml={`<h1>Beautiful Typography</h1>\n<p class="intro">This is an introductory paragraph with custom styling.</p>\n<p class="fancy">This text has decorative effects applied.</p>\n<p class="spaced">THIS TEXT HAS LETTER SPACING.</p>`}
                  initialCss={`h1 {\n  font-family: Georgia, serif;\n  color: #2c3e50;\n  font-size: 2rem;\n  text-shadow: 1px 1px 2px rgba(0,0,0,0.1);\n}\n\n.intro {\n  font-size: 1.2rem;\n  line-height: 1.8;\n  color: #555;\n}\n\n.fancy {\n  text-decoration: underline wavy #e74c3c;\n  font-style: italic;\n}\n\n.spaced {\n  letter-spacing: 3px;\n  text-transform: uppercase;\n  font-weight: bold;\n}`}
                />
              </article>

              {/* Key Points */}
              <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use <code className="px-1 bg-secondary rounded text-primary">rem</code> for font sizes for better scalability</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Always provide font-family fallbacks</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use unitless line-height (1.5-1.7 for body text)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Ensure sufficient color contrast for accessibility</span>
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
              <Link to="/css/selectors">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous: CSS Selectors
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/css/box-model">
                Next: Box Model
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default StylingText;
