import { Link } from "react-router-dom";
import { List, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";

const Lists = () => {
  return (
    <LayoutComponent>
      <SEO
        title="HTML Lists - Complete Guide"
        description="Learn how to create ordered, unordered, and description lists in HTML. Master nested lists and list styling for organized content."
        keywords="HTML lists, ordered list, unordered list, ol, ul, li, description list, nested lists"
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
              <List className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">HTML Basics</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            HTML <span className="text-primary">Lists</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Lists are essential for organizing information. HTML provides three types of lists: 
            ordered, unordered, and description lists.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="section-container">
          <div className="max-w-4xl mx-auto space-y-12">
            
            {/* Unordered Lists */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Unordered Lists</h2>
              <p className="text-muted-foreground mb-4">
                Use <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;ul&gt;</code> for lists where 
                the order doesn't matter. Each item uses <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;li&gt;</code>. 
                By default, items display with bullet points.
              </p>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">unordered.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<h3>Shopping List</h3>
<ul>
  <li>Apples</li>
  <li>Bread</li>
  <li>Milk</li>
  <li>Eggs</li>
</ul>`}</code>
                </pre>
              </div>
              <div className="mt-4 p-4 bg-secondary/30 rounded-lg">
                <h4 className="font-semibold mb-2">Result:</h4>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  <li>Apples</li>
                  <li>Bread</li>
                  <li>Milk</li>
                  <li>Eggs</li>
                </ul>
              </div>
            </article>

            {/* Ordered Lists */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Ordered Lists</h2>
              <p className="text-muted-foreground mb-4">
                Use <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;ol&gt;</code> when the order 
                of items matters. Items are automatically numbered.
              </p>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">ordered.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<h3>Recipe Steps</h3>
<ol>
  <li>Preheat oven to 350°F</li>
  <li>Mix dry ingredients</li>
  <li>Add wet ingredients</li>
  <li>Bake for 25 minutes</li>
</ol>

<!-- Start from a different number -->
<ol start="5">
  <li>Item 5</li>
  <li>Item 6</li>
</ol>

<!-- Reversed order -->
<ol reversed>
  <li>Third place</li>
  <li>Second place</li>
  <li>First place</li>
</ol>`}</code>
                </pre>
              </div>
              <div className="mt-4 p-4 bg-secondary/30 rounded-lg">
                <h4 className="font-semibold mb-2">Result:</h4>
                <ol className="list-decimal list-inside text-muted-foreground space-y-1">
                  <li>Preheat oven to 350°F</li>
                  <li>Mix dry ingredients</li>
                  <li>Add wet ingredients</li>
                  <li>Bake for 25 minutes</li>
                </ol>
              </div>
            </article>

            {/* List Types */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Ordered List Types</h2>
              <p className="text-muted-foreground mb-4">
                Change the numbering style with the <code className="px-2 py-1 bg-secondary rounded text-primary">type</code> attribute:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary">type="1"</code>
                  <p className="text-sm text-muted-foreground mt-1">Numbers (default): 1, 2, 3...</p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary">type="a"</code>
                  <p className="text-sm text-muted-foreground mt-1">Lowercase letters: a, b, c...</p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary">type="A"</code>
                  <p className="text-sm text-muted-foreground mt-1">Uppercase letters: A, B, C...</p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary">type="i"</code>
                  <p className="text-sm text-muted-foreground mt-1">Lowercase Roman: i, ii, iii...</p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary">type="I"</code>
                  <p className="text-sm text-muted-foreground mt-1">Uppercase Roman: I, II, III...</p>
                </div>
              </div>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">list-types.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<ol type="A">
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
</ol>

<ol type="i">
  <li>Introduction</li>
  <li>Methods</li>
  <li>Results</li>
</ol>`}</code>
                </pre>
              </div>
            </article>

            {/* Nested Lists */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Nested Lists</h2>
              <p className="text-muted-foreground mb-4">
                Lists can be nested inside other lists to create hierarchical structures:
              </p>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">nested.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<ul>
  <li>Frontend
    <ul>
      <li>HTML</li>
      <li>CSS</li>
      <li>JavaScript</li>
    </ul>
  </li>
  <li>Backend
    <ul>
      <li>Node.js</li>
      <li>Python</li>
      <li>Databases</li>
    </ul>
  </li>
  <li>DevOps
    <ul>
      <li>Docker</li>
      <li>CI/CD</li>
    </ul>
  </li>
</ul>`}</code>
                </pre>
              </div>
            </article>

            {/* Description Lists */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Description Lists</h2>
              <p className="text-muted-foreground mb-4">
                Use <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;dl&gt;</code> for term-description pairs, 
                like glossaries or metadata:
              </p>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">description.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language - the structure of web pages</dd>
  
  <dt>CSS</dt>
  <dd>Cascading Style Sheets - the presentation of web pages</dd>
  
  <dt>JavaScript</dt>
  <dd>Programming language for web interactivity</dd>
</dl>

<!-- Multiple descriptions for one term -->
<dl>
  <dt>Web Browser</dt>
  <dd>Chrome</dd>
  <dd>Firefox</dd>
  <dd>Safari</dd>
  <dd>Edge</dd>
</dl>`}</code>
                </pre>
              </div>
              <div className="mt-4 p-4 bg-secondary/30 rounded-lg">
                <h4 className="font-semibold mb-2">Result:</h4>
                <dl className="text-muted-foreground">
                  <dt className="font-semibold text-foreground">HTML</dt>
                  <dd className="ml-4 mb-2">HyperText Markup Language - the structure of web pages</dd>
                  <dt className="font-semibold text-foreground">CSS</dt>
                  <dd className="ml-4 mb-2">Cascading Style Sheets - the presentation of web pages</dd>
                  <dt className="font-semibold text-foreground">JavaScript</dt>
                  <dd className="ml-4">Programming language for web interactivity</dd>
                </dl>
              </div>
            </article>

            {/* Common Uses */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Common List Use Cases</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-card rounded-lg border border-border p-4">
                  <h4 className="font-semibold mb-2 text-primary">Navigation Menus</h4>
                  <p className="text-sm text-muted-foreground">Use unordered lists for site navigation</p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <h4 className="font-semibold mb-2 text-primary">Step-by-Step Instructions</h4>
                  <p className="text-sm text-muted-foreground">Use ordered lists for tutorials and recipes</p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <h4 className="font-semibold mb-2 text-primary">Feature Lists</h4>
                  <p className="text-sm text-muted-foreground">Use unordered lists for product features</p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <h4 className="font-semibold mb-2 text-primary">Glossaries</h4>
                  <p className="text-sm text-muted-foreground">Use description lists for definitions</p>
                </div>
              </div>
            </article>

            {/* Key Points */}
            <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
              <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Use <code className="px-1 bg-secondary rounded text-primary">&lt;ul&gt;</code> when order doesn't matter</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Use <code className="px-1 bg-secondary rounded text-primary">&lt;ol&gt;</code> for sequential or ranked content</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Use <code className="px-1 bg-secondary rounded text-primary">&lt;dl&gt;</code> for term-definition pairs</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Lists can be nested to create hierarchies</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Style lists with CSS (list-style-type, list-style-position)</span>
                </li>
              </ul>
            </article>

          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 bg-secondary/30">
        <div className="section-container">
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            <Button asChild variant="outline" size="lg">
              <Link to="/html/images-media">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous: Images & Media
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/html/tables">
                Next: Tables
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default Lists;