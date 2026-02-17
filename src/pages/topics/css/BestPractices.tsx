import { Link } from "react-router-dom";
import { CheckCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";
import TopicSidebar from "@/components/guide/TopicSidebar";
import { cssTopics } from "@/data/cssTopics";
import CodeEditor from "@/components/code-editor/CodeEditor";

const BestPractices = () => {
  return (
    <LayoutComponent>
      <SEO
        title="CSS Best Practices - Complete Guide"
        description="Learn CSS best practices for writing maintainable, performant, and scalable stylesheets. Master naming conventions and organization."
        keywords="CSS best practices, CSS organization, naming conventions, BEM, CSS performance, maintainable CSS"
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
              <CheckCircle className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">CSS Mastery</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            CSS <span className="text-primary">Best Practices</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Write maintainable, efficient, and scalable CSS with these 
            proven best practices and coding standards.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="section-container">
          <div className="flex gap-8">
            <TopicSidebar topics={cssTopics} guideTitle="CSS Guide" guidePath="/css-guide" />
            <div className="flex-1 max-w-4xl space-y-12">
            
              {/* Organizing Stylesheets */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Organizing Your Stylesheet</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">organized.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* =================================
   1. CSS Reset / Normalize
   ================================= */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* =================================
   2. CSS Variables (Custom Properties)
   ================================= */
:root {
  --color-primary: #3b82f6;
  --color-text: #1f2937;
  --font-sans: 'Inter', sans-serif;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 2rem;
}

/* =================================
   3. Base Styles
   ================================= */
body {
  font-family: var(--font-sans);
  color: var(--color-text);
  line-height: 1.6;
}

/* =================================
   4. Layout Components
   ================================= */
.container { ... }
.grid { ... }

/* =================================
   5. UI Components
   ================================= */
.button { ... }
.card { ... }

/* =================================
   6. Utilities
   ================================= */
.text-center { text-align: center; }
.mb-1 { margin-bottom: var(--spacing-sm); }`}</code>
                  </pre>
                </div>
              </article>

              {/* CSS Variables */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Use CSS Variables</h2>
                <p className="text-muted-foreground mb-4">
                  CSS custom properties (variables) make your code more maintainable and enable dynamic theming.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">variables.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Define variables in :root */
:root {
  /* Colors */
  --color-primary: #3b82f6;
  --color-primary-dark: #2563eb;
  --color-secondary: #64748b;
  --color-background: #ffffff;
  --color-text: #1f2937;
  
  /* Typography */
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  
  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-4: 1rem;
  --space-8: 2rem;
  
  /* Border radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 1rem;
}

/* Dark theme override */
[data-theme="dark"] {
  --color-background: #0f172a;
  --color-text: #f1f5f9;
}

/* Use variables */
.button {
  background-color: var(--color-primary);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-md);
}

.button:hover {
  background-color: var(--color-primary-dark);
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Naming Conventions */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Naming Conventions (BEM)</h2>
                <p className="text-muted-foreground mb-4">
                  BEM (Block, Element, Modifier) is a popular naming convention that creates clear, 
                  maintainable class names.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">bem.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Block: Standalone component */
.card { }
.navigation { }
.button { }

/* Element: Part of a block (double underscore) */
.card__title { }
.card__image { }
.card__content { }
.navigation__item { }

/* Modifier: Variation (double hyphen) */
.card--featured { }
.button--primary { }
.button--large { }
.navigation__item--active { }

/* Example usage */
.card {
  background: white;
  border-radius: 8px;
}

.card__title {
  font-size: 1.5rem;
  font-weight: bold;
}

.card__content {
  padding: 1rem;
}

.card--featured {
  border: 2px solid var(--color-primary);
}`}</code>
                  </pre>
                </div>
                <div className="bg-primary/5 rounded-lg p-4 border border-primary/20 mt-4">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">BEM Structure:</strong>{" "}
                    <code className="px-1 bg-secondary rounded text-primary">.block__element--modifier</code>
                  </p>
                </div>
              </article>

              {/* Avoiding Redundancy */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Avoiding Redundancy</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">dry.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* ❌ Bad: Repetitive */
.button-primary {
  padding: 10px 20px;
  border-radius: 5px;
  font-weight: bold;
  background: blue;
}
.button-secondary {
  padding: 10px 20px;
  border-radius: 5px;
  font-weight: bold;
  background: gray;
}

/* ✓ Good: DRY (Don't Repeat Yourself) */
.button {
  padding: 10px 20px;
  border-radius: 5px;
  font-weight: bold;
}
.button--primary { background: blue; }
.button--secondary { background: gray; }

/* Use shorthand properties */
/* ❌ Bad */
.box {
  margin-top: 10px;
  margin-right: 20px;
  margin-bottom: 10px;
  margin-left: 20px;
}

/* ✓ Good */
.box {
  margin: 10px 20px;
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Performance Optimization */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Performance Optimization</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">performance.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* 1. Avoid overly specific selectors */
/* ❌ Bad */
body div.container ul.nav li a.active { }

/* ✓ Good */
.nav__link--active { }

/* 2. Avoid universal selectors in the middle */
/* ❌ Bad */
.container * .item { }

/* ✓ Good */
.container .item { }

/* 3. Use efficient selectors */
/* Rightmost selector is evaluated first! */
/* ❌ Slower (checks all divs) */
.sidebar div { }

/* ✓ Faster (checks only .sidebar-item) */
.sidebar-item { }

/* 4. Minimize reflows */
/* ❌ Causes layout recalculation */
.box { width: 100px; } /* then JS changes it */

/* ✓ Use transform for movement */
.box { transform: translateX(100px); }

/* 5. Use will-change sparingly */
.animated {
  will-change: transform; /* Only when needed */
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Commenting */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Commenting & Documentation</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">documented.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* =================================
   Component: Button
   Description: Primary action buttons
   Usage: <button class="button button--primary">
   ================================= */

.button {
  /* Base button styles */
  display: inline-flex;
  align-items: center;
  padding: var(--space-2) var(--space-4);
  
  /* Typography */
  font-size: var(--font-size-base);
  font-weight: 500;
  
  /* Visual */
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  
  /* Animation */
  transition: all 0.2s ease;
}

/* TODO: Add focus styles for accessibility */
/* FIXME: Button text wraps incorrectly on mobile */
/* NOTE: Using !important to override third-party styles */`}</code>
                  </pre>
                </div>
              </article>

              {/* Quick Reference */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Quick Reference Checklist</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-green-500/10 rounded-lg border border-green-500/30 p-4">
                    <h4 className="font-semibold text-green-400 mb-3">✓ Do</h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Use CSS variables for repeated values</li>
                      <li>• Use a consistent naming convention</li>
                      <li>• Use shorthand properties</li>
                      <li>• Organize styles logically</li>
                      <li>• Use mobile-first approach</li>
                      <li>• Comment complex code</li>
                      <li>• Use box-sizing: border-box</li>
                    </ul>
                  </div>
                  <div className="bg-red-500/10 rounded-lg border border-red-500/30 p-4">
                    <h4 className="font-semibold text-red-400 mb-3">✗ Avoid</h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Using !important (except overrides)</li>
                      <li>• Overly specific selectors</li>
                      <li>• Inline styles</li>
                      <li>• Magic numbers (use variables)</li>
                      <li>• Deep nesting (&gt;3 levels)</li>
                      <li>• Repeating the same code</li>
                      <li>• Styling with IDs</li>
                    </ul>
                  </div>
                </div>
              </article>

              {/* Try It Yourself */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Try It Yourself</h2>
                <p className="text-muted-foreground mb-4">Practice using CSS variables and BEM naming:</p>
                <CodeEditor
                  title="Best Practices - Live Editor"
                  initialHtml={`<div class="card card--featured">\n  <h2 class="card__title">Featured Card</h2>\n  <p class="card__content">Using BEM naming and CSS variables.</p>\n  <button class="button button--primary">Learn More</button>\n</div>`}
                  initialCss={`:root {\n  --color-primary: #3b82f6;\n  --color-text: #1f2937;\n  --radius: 8px;\n  --space: 1rem;\n}\n\n.card {\n  background: white;\n  border-radius: var(--radius);\n  padding: var(--space);\n  border: 1px solid #e5e7eb;\n}\n\n.card--featured {\n  border-color: var(--color-primary);\n}\n\n.card__title {\n  color: var(--color-text);\n  margin-bottom: var(--space);\n}\n\n.card__content {\n  color: #6b7280;\n}\n\n.button {\n  padding: 8px 16px;\n  border: none;\n  border-radius: var(--radius);\n  cursor: pointer;\n  margin-top: var(--space);\n}\n\n.button--primary {\n  background: var(--color-primary);\n  color: white;\n}`}
                />
              </article>

              {/* Key Points */}
              <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use CSS variables for colors, spacing, and fonts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Follow a naming convention like BEM for scalable CSS</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Keep selectors simple and avoid deep nesting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Organize your stylesheet with clear sections</span>
                  </li>
                </ul>
              </article>

              {/* Congratulations */}
              <article className="bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-xl p-8 border border-primary/30 text-center">
                <h2 className="text-2xl font-bold mb-4">🎉 Congratulations!</h2>
                <p className="text-muted-foreground mb-6">
                  You've completed the CSS Guide! You now have a solid foundation in CSS. 
                  Keep practicing by building projects and experimenting with new techniques.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild variant="hero" size="lg">
                    <Link to="/projects">View Projects</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/html-guide">Review HTML Guide</Link>
                  </Button>
                </div>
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
              <Link to="/css/animations">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous: Animations
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/projects">
                Explore Projects
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default BestPractices;
