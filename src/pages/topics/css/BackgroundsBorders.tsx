import { Link } from "react-router-dom";
import { Image, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";
import TopicSidebar from "@/components/guide/TopicSidebar";
import { cssTopics } from "@/data/cssTopics";
import CodeEditor from "@/components/code-editor/CodeEditor";

const BackgroundsBorders = () => {
  return (
    <LayoutComponent>
      <SEO
        title="CSS Backgrounds & Borders - Complete Guide"
        description="Learn CSS background and border properties including colors, images, gradients, border-radius, and box shadows."
        keywords="CSS background, background-image, border, border-radius, box-shadow, gradients"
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
              <Image className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">CSS Styling</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Backgrounds & <span className="text-primary">Borders</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Learn how to style element backgrounds with colors, images, and gradients, 
            and create beautiful borders with rounded corners and shadows.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="section-container">
          <div className="flex gap-8">
            <TopicSidebar topics={cssTopics} guideTitle="CSS Guide" guidePath="/css-guide" />
            <div className="flex-1 max-w-4xl space-y-12">
            
              {/* Background Color */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Background Color</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Named color */
.box { background-color: lightblue; }

/* Hexadecimal */
.box { background-color: #f0f0f0; }

/* RGB */
.box { background-color: rgb(240, 240, 240); }

/* RGBA (with transparency) */
.overlay { background-color: rgba(0, 0, 0, 0.5); }

/* HSL */
.box { background-color: hsl(200, 50%, 90%); }`}</code>
                  </pre>
                </div>
              </article>

              {/* Background Image */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Background Image</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Basic background image */
.hero {
  background-image: url('hero.jpg');
}

/* Background repeat */
.pattern {
  background-image: url('pattern.png');
  background-repeat: repeat;      /* Default */
  background-repeat: no-repeat;   /* Show once */
  background-repeat: repeat-x;    /* Horizontal only */
  background-repeat: repeat-y;    /* Vertical only */
}

/* Background position */
.hero {
  background-position: center;
  background-position: top right;
  background-position: 50% 50%;
  background-position: 20px 40px;
}

/* Background size */
.hero {
  background-size: cover;    /* Fill container, may crop */
  background-size: contain;  /* Fit inside, may have gaps */
  background-size: 100% 100%;
  background-size: 300px 200px;
}

/* Background attachment */
.parallax {
  background-attachment: fixed;  /* Parallax effect */
  background-attachment: scroll; /* Default */
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Background Shorthand */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Background Shorthand</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Shorthand syntax */
.hero {
  background: url('hero.jpg') center/cover no-repeat;
}

/* With color fallback */
.hero {
  background: #333 url('hero.jpg') center/cover no-repeat;
}

/* Multiple backgrounds */
.fancy {
  background: 
    url('overlay.png') center/cover,
    url('pattern.png') repeat,
    linear-gradient(to bottom, #333, #111);
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Gradients */}
              <article>
                <h2 className="text-2xl font-bold mb-4">CSS Gradients</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Linear gradient */
.gradient {
  background: linear-gradient(to right, #ff6b6b, #4ecdc4);
  background: linear-gradient(45deg, red, blue);
  background: linear-gradient(to bottom, #333 0%, #666 50%, #999 100%);
}

/* Radial gradient */
.radial {
  background: radial-gradient(circle, #fff, #000);
  background: radial-gradient(ellipse at top, #fff, #000);
}

/* Conic gradient */
.conic {
  background: conic-gradient(red, yellow, green, blue, red);
}

/* Gradient with transparency */
.overlay {
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0),
    rgba(0, 0, 0, 0.8)
  );
}`}</code>
                  </pre>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div className="h-20 rounded-lg bg-gradient-to-r from-red-500 to-blue-500"></div>
                  <div className="h-20 rounded-lg bg-gradient-to-br from-green-400 to-blue-600"></div>
                  <div className="h-20 rounded-lg bg-gradient-to-b from-purple-500 via-pink-500 to-red-500"></div>
                </div>
              </article>

              {/* Border Properties */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Border Properties</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Border shorthand: width style color */
.box { border: 2px solid #333; }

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
.groove { border-style: groove; }
.ridge { border-style: ridge; }

/* Individual sides */
.box {
  border-top: 3px solid red;
  border-right: 2px dashed blue;
  border-bottom: 1px dotted green;
  border-left: none;
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Border Radius */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Border Radius</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* All corners */
.rounded { border-radius: 8px; }

/* Pill shape */
.pill { border-radius: 9999px; }

/* Circle (for square elements) */
.circle { border-radius: 50%; }

/* Individual corners */
.custom {
  border-top-left-radius: 20px;
  border-top-right-radius: 10px;
  border-bottom-right-radius: 20px;
  border-bottom-left-radius: 10px;
}

/* Shorthand: top-left top-right bottom-right bottom-left */
.custom { border-radius: 20px 10px 20px 10px; }`}</code>
                  </pre>
                </div>
                <div className="grid grid-cols-4 gap-4 mt-4">
                  <div className="h-16 bg-primary/30 rounded-none flex items-center justify-center text-xs">none</div>
                  <div className="h-16 bg-primary/30 rounded-lg flex items-center justify-center text-xs">8px</div>
                  <div className="h-16 bg-primary/30 rounded-full flex items-center justify-center text-xs">50%</div>
                  <div className="h-16 bg-primary/30 rounded-[20px_5px] flex items-center justify-center text-xs">mixed</div>
                </div>
              </article>

              {/* Box Shadow */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Box Shadow</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Syntax: offset-x offset-y blur spread color */
.shadow {
  box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.3);
}

/* Multiple shadows */
.layered {
  box-shadow: 
    0 1px 3px rgba(0, 0, 0, 0.12),
    0 1px 2px rgba(0, 0, 0, 0.24);
}

/* Inset shadow (inner shadow) */
.inset {
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
}

/* Glow effect */
.glow {
  box-shadow: 0 0 20px rgba(66, 153, 225, 0.5);
}

/* Card shadow */
.card {
  box-shadow: 
    0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -1px rgba(0, 0, 0, 0.06);
}`}</code>
                  </pre>
                </div>
                <div className="grid grid-cols-3 gap-6 mt-4">
                  <div className="h-20 bg-card rounded-lg shadow-sm flex items-center justify-center text-xs">small</div>
                  <div className="h-20 bg-card rounded-lg shadow-lg flex items-center justify-center text-xs">large</div>
                  <div className="h-20 bg-card rounded-lg shadow-2xl flex items-center justify-center text-xs">2xl</div>
                </div>
              </article>

              {/* Try It Yourself */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Try It Yourself</h2>
                <CodeEditor
                  title="Backgrounds & Borders - Live Editor"
                  initialHtml={`<div class="gradient-box">Gradient</div>\n<div class="rounded-box">Rounded</div>\n<div class="shadow-box">Shadow</div>`}
                  initialCss={`.gradient-box {\n  background: linear-gradient(135deg, #667eea, #764ba2);\n  color: white;\n  padding: 20px;\n  margin: 10px;\n  text-align: center;\n  border-radius: 8px;\n}\n\n.rounded-box {\n  background: #3498db;\n  color: white;\n  padding: 20px;\n  margin: 10px;\n  text-align: center;\n  border-radius: 50px;\n}\n\n.shadow-box {\n  background: white;\n  padding: 20px;\n  margin: 10px;\n  text-align: center;\n  border-radius: 8px;\n  box-shadow: 0 10px 30px rgba(0,0,0,0.2);\n}`}
                />
              </article>

              {/* Key Points */}
              <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use <code className="px-1 bg-secondary rounded text-primary">background-size: cover</code> for full-bleed images</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Linear gradients are great for overlays and backgrounds</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use <code className="px-1 bg-secondary rounded text-primary">border-radius: 50%</code> for circles</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Layer multiple box-shadows for depth</span>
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
              <Link to="/css/grid">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous: CSS Grid
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/css/responsive-design">
                Next: Responsive Design
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default BackgroundsBorders;
