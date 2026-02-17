import { Link } from "react-router-dom";
import { Paintbrush, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";
import TopicSidebar from "@/components/guide/TopicSidebar";
import { cssTopics } from "@/data/cssTopics";
import CodeEditor from "@/components/code-editor/CodeEditor";

const Introduction = () => {
  return (
    <LayoutComponent>
      <SEO
        title="Introduction to CSS - Complete Guide"
        description="Learn the basics of CSS (Cascading Style Sheets). Understand what CSS is, its history, and how it styles web pages."
        keywords="CSS introduction, what is CSS, CSS basics, cascading style sheets, web styling"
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
              <Paintbrush className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">CSS Basics</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Introduction to <span className="text-primary">CSS</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            CSS (Cascading Style Sheets) is the language that styles the web. 
            Learn how CSS transforms plain HTML into beautiful, engaging websites.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="section-container">
          <div className="flex gap-8">
            <TopicSidebar topics={cssTopics} guideTitle="CSS Guide" guidePath="/css-guide" />
            <div className="flex-1 max-w-4xl space-y-12">
            
              {/* What is CSS */}
              <article>
                <h2 className="text-2xl font-bold mb-4">What is CSS?</h2>
                <p className="text-muted-foreground mb-4">
                  <strong className="text-foreground">CSS</strong> stands for <strong className="text-foreground">Cascading Style Sheets</strong>. 
                  It's a language used to style the appearance of web pages. CSS allows you to change colors, fonts, 
                  layouts, and more, making your web pages look attractive and professional.
                </p>
                <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Analogy:</strong> Think of CSS as the clothes and accessories of a web page. 
                    While HTML is the skeleton, CSS dresses it up and makes it look good.
                  </p>
                </div>
              </article>

              {/* History */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Brief History of CSS</h2>
                <p className="text-muted-foreground mb-4">
                  CSS was introduced in <strong className="text-foreground">1996</strong> to provide a way to separate 
                  content (HTML) from design (CSS). It has evolved with new features and modules over the years, 
                  with <strong className="text-foreground">CSS3</strong> being the latest major version.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-card rounded-lg border border-border p-4 text-center">
                    <div className="text-2xl font-bold text-primary mb-1">1996</div>
                    <p className="text-sm text-muted-foreground">CSS1 Released</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-4 text-center">
                    <div className="text-2xl font-bold text-primary mb-1">1998</div>
                    <p className="text-sm text-muted-foreground">CSS2 Released</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-4 text-center">
                    <div className="text-2xl font-bold text-primary mb-1">2011+</div>
                    <p className="text-sm text-muted-foreground">CSS3 Modules</p>
                  </div>
                </div>
              </article>

              {/* Basic Structure */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Basic Structure of CSS</h2>
                <p className="text-muted-foreground mb-4">
                  CSS is written in <strong className="text-foreground">rules</strong>. Each rule has a 
                  <strong className="text-foreground"> selector</strong> and a <strong className="text-foreground">declaration block</strong>. 
                  The selector tells which HTML element to style, and the declaration block contains one or more declarations, 
                  each with a property and a value.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`h1 {
  color: blue;
  font-size: 24px;
}`}</code>
                  </pre>
                </div>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-card rounded-lg border border-border p-4">
                    <code className="text-primary">h1</code>
                    <p className="text-sm text-muted-foreground mt-1">Selector - targets all h1 elements</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-4">
                    <code className="text-primary">color</code>
                    <p className="text-sm text-muted-foreground mt-1">Property - what to change</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-4">
                    <code className="text-primary">blue</code>
                    <p className="text-sm text-muted-foreground mt-1">Value - the new style</p>
                  </div>
                </div>
              </article>

              {/* How CSS Works */}
              <article>
                <h2 className="text-2xl font-bold mb-4">How CSS Works with HTML</h2>
                <p className="text-muted-foreground mb-4">
                  CSS works by selecting HTML elements and applying styles to them. The browser reads both 
                  the HTML and CSS, then combines them to render the styled page.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-card rounded-xl border border-border overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                      <span className="text-xs text-muted-foreground">index.html</span>
                    </div>
                    <pre className="p-4 text-sm overflow-x-auto">
                      <code className="font-mono text-foreground">{`<h1>Hello World</h1>
<p>Welcome to CSS!</p>`}</code>
                    </pre>
                  </div>
                  <div className="bg-card rounded-xl border border-border overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                      <span className="text-xs text-muted-foreground">style.css</span>
                    </div>
                    <pre className="p-4 text-sm overflow-x-auto">
                      <code className="font-mono text-foreground">{`h1 { color: blue; }
p { color: gray; }`}</code>
                    </pre>
                  </div>
                </div>
              </article>

              {/* Why Learn CSS */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Why Learn CSS?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-card rounded-lg border border-border p-4">
                    <h3 className="font-semibold text-primary mb-2">🎨 Creative Control</h3>
                    <p className="text-sm text-muted-foreground">Design unique, beautiful websites that stand out</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-4">
                    <h3 className="font-semibold text-primary mb-2">📱 Responsive Design</h3>
                    <p className="text-sm text-muted-foreground">Make websites work on any device size</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-4">
                    <h3 className="font-semibold text-primary mb-2">⚡ Performance</h3>
                    <p className="text-sm text-muted-foreground">Create fast, efficient websites with clean code</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-4">
                    <h3 className="font-semibold text-primary mb-2">💼 Career Opportunities</h3>
                    <p className="text-sm text-muted-foreground">Essential skill for web development jobs</p>
                  </div>
                </div>
              </article>

              {/* Try It Yourself */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Try It Yourself</h2>
                <p className="text-muted-foreground mb-4">Edit the CSS below to see how styles affect the HTML:</p>
                <CodeEditor
                  title="CSS Basics - Live Editor"
                  initialHtml={`<h1>Hello World</h1>\n<p>Welcome to CSS! Try changing the styles.</p>\n<p class="highlight">This is highlighted text.</p>`}
                  initialCss={`h1 {\n  color: blue;\n  font-size: 2rem;\n}\n\np {\n  color: gray;\n  line-height: 1.6;\n}\n\n.highlight {\n  background-color: yellow;\n  padding: 4px 8px;\n}`}
                />
              </article>

              {/* Key Points */}
              <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>CSS stands for Cascading Style Sheets</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>CSS separates content (HTML) from presentation (styling)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>CSS rules consist of selectors, properties, and values</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>CSS3 is the current version with modern features</span>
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
              <Link to="/css-guide">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to CSS Guide
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/css/selectors">
                Next: CSS Selectors
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default Introduction;
