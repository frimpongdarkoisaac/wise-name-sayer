import { Link } from "react-router-dom";
import { MousePointer, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";
import TopicSidebar from "@/components/guide/TopicSidebar";
import { cssTopics } from "@/data/cssTopics";
import CodeEditor from "@/components/code-editor/CodeEditor";

const Selectors = () => {
  return (
    <LayoutComponent>
      <SEO
        title="CSS Selectors - Complete Guide"
        description="Master CSS selectors including type, class, ID, and advanced selectors. Learn how to target HTML elements precisely for styling."
        keywords="CSS selectors, class selector, ID selector, attribute selector, pseudo-class, pseudo-element"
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
              <MousePointer className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">CSS Basics</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            CSS <span className="text-primary">Selectors</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Selectors are patterns used to select and style HTML elements. 
            Master them to target any element on your page precisely.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="section-container">
          <div className="flex gap-8">
            <TopicSidebar topics={cssTopics} guideTitle="CSS Guide" guidePath="/css-guide" />
            <div className="flex-1 max-w-4xl space-y-12">
            
              {/* Type Selectors */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Type Selectors</h2>
                <p className="text-muted-foreground mb-4">
                  Type selectors target all elements of a given HTML tag type.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Selects all paragraph elements */
p {
  color: blue;
  line-height: 1.6;
}

/* Selects all heading 1 elements */
h1 {
  font-size: 2rem;
  font-weight: bold;
}

/* Selects all anchor elements */
a {
  text-decoration: none;
  color: purple;
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Class Selectors */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Class Selectors</h2>
                <p className="text-muted-foreground mb-4">
                  Class selectors target elements with a specific class attribute. Classes are defined with a 
                  <strong className="text-foreground"> dot (.)</strong> before the class name.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Selects all elements with class="intro" */
.intro {
  font-size: 1.2rem;
  color: #333;
}

/* Selects all elements with class="highlight" */
.highlight {
  background-color: yellow;
  padding: 0.25rem;
}

/* Multiple classes on one element */
.btn {
  padding: 10px 20px;
  border-radius: 5px;
}

.btn-primary {
  background-color: blue;
  color: white;
}`}</code>
                  </pre>
                </div>
                <div className="mt-4 bg-secondary/30 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">HTML Usage:</strong>{" "}
                    <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;p class="intro"&gt;...&lt;/p&gt;</code>
                  </p>
                </div>
              </article>

              {/* ID Selectors */}
              <article>
                <h2 className="text-2xl font-bold mb-4">ID Selectors</h2>
                <p className="text-muted-foreground mb-4">
                  ID selectors target a unique element with a specific ID. IDs are defined with a 
                  <strong className="text-foreground"> hash (#)</strong> before the ID name.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Selects the element with id="header" */
#header {
  background-color: navy;
  color: white;
  padding: 20px;
}

/* Selects the element with id="main-content" */
#main-content {
  max-width: 1200px;
  margin: 0 auto;
}`}</code>
                  </pre>
                </div>
                <div className="bg-primary/5 rounded-lg p-4 border border-primary/20 mt-4">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Note:</strong> IDs should be unique per page. 
                    For reusable styles, prefer classes over IDs.
                  </p>
                </div>
              </article>

              {/* Universal Selector */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Universal Selector</h2>
                <p className="text-muted-foreground mb-4">
                  The universal selector (*) targets all elements on the page.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">reset.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Reset default margins and padding */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Advanced Selectors */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Advanced Selectors</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Descendant Selector</h3>
                    <p className="text-muted-foreground mb-3">Selects elements that are descendants of a specified element.</p>
                    <div className="bg-card rounded-xl border border-border overflow-hidden">
                      <pre className="p-4 text-sm overflow-x-auto">
                        <code className="font-mono text-foreground">{`/* Selects all <p> inside <article> */
article p {
  color: gray;
}`}</code>
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">Child Selector (&gt;)</h3>
                    <p className="text-muted-foreground mb-3">Selects direct children only.</p>
                    <div className="bg-card rounded-xl border border-border overflow-hidden">
                      <pre className="p-4 text-sm overflow-x-auto">
                        <code className="font-mono text-foreground">{`/* Selects <li> that are direct children of <ul> */
ul > li {
  list-style: square;
}`}</code>
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">Adjacent Sibling Selector (+)</h3>
                    <p className="text-muted-foreground mb-3">Selects an element immediately following another.</p>
                    <div className="bg-card rounded-xl border border-border overflow-hidden">
                      <pre className="p-4 text-sm overflow-x-auto">
                        <code className="font-mono text-foreground">{`/* Selects <p> immediately after <h2> */
h2 + p {
  font-size: 1.1rem;
  font-weight: 500;
}`}</code>
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">Attribute Selector</h3>
                    <p className="text-muted-foreground mb-3">Selects elements based on attributes.</p>
                    <div className="bg-card rounded-xl border border-border overflow-hidden">
                      <pre className="p-4 text-sm overflow-x-auto">
                        <code className="font-mono text-foreground">{`/* Selects all inputs with type="text" */
input[type="text"] {
  border: 1px solid #ccc;
  padding: 8px;
}

/* Selects links with target="_blank" */
a[target="_blank"] {
  color: red;
}`}</code>
                      </pre>
                    </div>
                  </div>
                </div>
              </article>

              {/* Pseudo-classes */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Pseudo-classes</h2>
                <p className="text-muted-foreground mb-4">
                  Pseudo-classes select elements based on their state or position.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Hover state */
a:hover {
  color: red;
  text-decoration: underline;
}

/* Focus state */
input:focus {
  outline: 2px solid blue;
}

/* First child */
li:first-child {
  font-weight: bold;
}

/* Last child */
li:last-child {
  border-bottom: none;
}

/* Nth child */
tr:nth-child(even) {
  background-color: #f2f2f2;
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Pseudo-elements */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Pseudo-elements</h2>
                <p className="text-muted-foreground mb-4">
                  Pseudo-elements style specific parts of an element.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* First line of paragraph */
p::first-line {
  font-weight: bold;
}

/* First letter (drop cap) */
p::first-letter {
  font-size: 3rem;
  float: left;
}

/* Before content */
.quote::before {
  content: '"';
  font-size: 2rem;
}

/* After content */
.quote::after {
  content: '"';
  font-size: 2rem;
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Try It Yourself */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Try It Yourself</h2>
                <CodeEditor
                  title="CSS Selectors - Live Editor"
                  initialHtml={`<h1>Main Title</h1>\n<p class="intro">This has class "intro".</p>\n<p id="special">This has id "special".</p>\n<ul>\n  <li>First item</li>\n  <li>Second item</li>\n  <li>Third item</li>\n</ul>\n<a href="#">Hover over me!</a>`}
                  initialCss={`h1 {\n  color: navy;\n}\n\n.intro {\n  font-size: 1.2rem;\n  color: #555;\n}\n\n#special {\n  background-color: lightyellow;\n  padding: 8px;\n}\n\nli:first-child {\n  font-weight: bold;\n}\n\na:hover {\n  color: red;\n  text-decoration: underline;\n}`}
                />
              </article>

              {/* Key Points */}
              <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use classes for reusable styles, IDs for unique elements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Combine selectors for more specific targeting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Pseudo-classes (:hover, :focus) handle interactive states</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Pseudo-elements (::before, ::after) create visual content</span>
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
              <Link to="/css/introduction">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous: Introduction
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/css/styling-text">
                Next: Styling Text
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default Selectors;
