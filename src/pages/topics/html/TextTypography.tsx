import { Link } from "react-router-dom";
import { Type, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";
import TopicSidebar from "@/components/guide/TopicSidebar";
import { htmlTopics } from "@/data/htmlTopics";

const TextTypography = () => {
  return (
    <LayoutComponent>
      <SEO
        title="HTML Text & Typography - Complete Guide"
        description="Learn how to use HTML headings, paragraphs, and text formatting elements. Master typography on the web with semantic HTML elements."
        keywords="HTML headings, HTML paragraphs, text formatting, bold, italic, HTML typography"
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
              <Type className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">HTML Basics</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Text & <span className="text-primary">Typography</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Text is the foundation of most web content. HTML provides various elements to structure 
            and format your text for maximum readability and accessibility.
          </p>
        </div>
      </section>

      {/* Content with Sidebar */}
      <section className="py-12">
        <div className="section-container">
          <div className="flex gap-8">
            <TopicSidebar 
              topics={htmlTopics} 
              guideTitle="HTML Tutorial" 
              guidePath="/html-guide" 
            />
            
            <div className="flex-1 max-w-4xl space-y-12">
              
              {/* Headings */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Headings (h1-h6)</h2>
                <p className="text-muted-foreground mb-4">
                  HTML provides six levels of headings, from <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;h1&gt;</code> (most important) 
                  to <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;h6&gt;</code> (least important). Headings create a hierarchical 
                  structure that helps both users and search engines understand your content.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden mb-6">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">headings.html</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<h1>Main Page Title</h1>
<h2>Section Heading</h2>
<h3>Subsection Heading</h3>
<h4>Sub-subsection Heading</h4>
<h5>Minor Heading</h5>
<h6>Smallest Heading</h6>`}</code>
                  </pre>
                </div>
                <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Best Practice:</strong> Use only one <code className="px-1 bg-secondary rounded text-primary">&lt;h1&gt;</code> per page, 
                    and don't skip heading levels (e.g., don't go from h2 to h4).
                  </p>
                </div>
              </article>

              {/* Paragraphs */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Paragraphs</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;p&gt;</code> element defines a paragraph. 
                  Browsers automatically add margin before and after paragraphs, creating visual separation between blocks of text.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">paragraphs.html</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<p>This is a paragraph of text. It can contain
multiple lines and the browser will wrap the
text automatically based on the container width.</p>

<p>This is another paragraph. Notice how browsers
add space between paragraphs automatically.</p>`}</code>
                  </pre>
                </div>
              </article>

              {/* Text Formatting */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Text Formatting</h2>
                <p className="text-muted-foreground mb-6">
                  HTML provides several elements for formatting text with semantic meaning:
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-card rounded-lg border border-border p-4">
                    <h3 className="font-semibold mb-2">Bold Text</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      <code className="px-1 bg-secondary rounded text-primary">&lt;strong&gt;</code> - Important text (semantic)
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <code className="px-1 bg-secondary rounded text-primary">&lt;b&gt;</code> - Bold text (visual only)
                    </p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-4">
                    <h3 className="font-semibold mb-2">Italic Text</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      <code className="px-1 bg-secondary rounded text-primary">&lt;em&gt;</code> - Emphasized text (semantic)
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <code className="px-1 bg-secondary rounded text-primary">&lt;i&gt;</code> - Italic text (visual only)
                    </p>
                  </div>
                </div>

                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">formatting.html</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<p>This text contains <strong>important</strong> words.</p>
<p>Use <em>emphasis</em> for stressed text.</p>
<p>You can <mark>highlight</mark> text too.</p>
<p>This is <small>smaller</small> text.</p>
<p>H<sub>2</sub>O uses subscript.</p>
<p>E=mc<sup>2</sup> uses superscript.</p>
<p>This is <del>deleted</del> and <ins>inserted</ins>.</p>`}</code>
                  </pre>
                </div>
              </article>

              {/* Line Breaks and Horizontal Rules */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Line Breaks & Horizontal Rules</h2>
                <p className="text-muted-foreground mb-4">
                  Sometimes you need to break text or add visual separation without starting a new paragraph:
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">breaks.html</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<!-- Line break within text -->
<p>Line one<br>Line two<br>Line three</p>

<!-- Horizontal rule for thematic break -->
<p>First section content.</p>
<hr>
<p>Second section content.</p>`}</code>
                  </pre>
                </div>
              </article>

              {/* Blockquotes */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Blockquotes & Citations</h2>
                <p className="text-muted-foreground mb-4">
                  Use blockquotes for longer quotations from external sources:
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">quotes.html</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<blockquote cite="https://source.com">
  <p>The only way to do great work is to love what you do.</p>
  <footer>— <cite>Steve Jobs</cite></footer>
</blockquote>

<!-- Inline quote -->
<p>As Einstein said, <q>Imagination is more important 
than knowledge.</q></p>`}</code>
                  </pre>
                </div>
              </article>

              {/* Preformatted Text */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Preformatted Text & Code</h2>
                <p className="text-muted-foreground mb-4">
                  For code or text where whitespace matters:
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">code.html</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<!-- Inline code -->
<p>Use the <code>console.log()</code> function to debug.</p>

<!-- Preformatted block -->
<pre>
  function hello() {
    console.log("Hello, World!");
  }
</pre>

<!-- Keyboard input -->
<p>Press <kbd>Ctrl</kbd> + <kbd>C</kbd> to copy.</p>`}</code>
                  </pre>
                </div>
              </article>

              {/* Key Points */}
              <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use headings to create a logical document outline</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Prefer <code className="px-1 bg-secondary rounded text-primary">&lt;strong&gt;</code> over <code className="px-1 bg-secondary rounded text-primary">&lt;b&gt;</code> for semantic importance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use <code className="px-1 bg-secondary rounded text-primary">&lt;em&gt;</code> for emphasis, <code className="px-1 bg-secondary rounded text-primary">&lt;i&gt;</code> for visual-only italics</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Don't use <code className="px-1 bg-secondary rounded text-primary">&lt;br&gt;</code> for spacing—use CSS margins instead</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use <code className="px-1 bg-secondary rounded text-primary">&lt;blockquote&gt;</code> for quotes with proper attribution</span>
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
              <Link to="/html/document-structure">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous: Document Structure
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/html/links-navigation">
                Next: Links & Navigation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default TextTypography;
