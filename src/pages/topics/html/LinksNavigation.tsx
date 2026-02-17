import { Link } from "react-router-dom";
import { Link2, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";
import TopicSidebar from "@/components/guide/TopicSidebar";
import { htmlTopics } from "@/data/htmlTopics";
import CodeEditor from "@/components/code-editor/CodeEditor";

const LinksNavigation = () => {
  return (
    <LayoutComponent>
      <SEO
        title="HTML Links & Navigation - Complete Guide"
        description="Learn how to create hyperlinks in HTML using anchor tags. Understand relative vs absolute URLs, navigation, and best practices for accessible links."
        keywords="HTML links, anchor tag, href attribute, navigation, hyperlinks, relative URLs, absolute URLs"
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
              <Link2 className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">HTML Basics</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Links & <span className="text-primary">Navigation</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Links are the backbone of the web, connecting pages and resources together. 
            Learn how to create effective, accessible hyperlinks in HTML.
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
              
              {/* Anchor Element */}
              <article>
                <h2 className="text-2xl font-bold mb-4">The Anchor Element</h2>
                <p className="text-muted-foreground mb-4">
                  The <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;a&gt;</code> (anchor) element 
                  creates hyperlinks. The <code className="px-2 py-1 bg-secondary rounded text-primary">href</code> attribute 
                  specifies the link destination.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">links.html</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<!-- Basic link -->
<a href="https://example.com">Visit Example</a>

<!-- Link to local page -->
<a href="/about.html">About Us</a>

<!-- Link to section on same page -->
<a href="#contact">Contact Section</a>`}</code>
                  </pre>
                </div>
              </article>

              {/* Relative vs Absolute URLs */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Relative vs Absolute URLs</h2>
                <p className="text-muted-foreground mb-6">
                  Understanding the difference between relative and absolute URLs is crucial for proper linking:
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-card rounded-lg border border-border p-5">
                    <h3 className="font-semibold mb-3 text-primary">Absolute URLs</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Include the complete address with protocol and domain. Use for external websites.
                    </p>
                    <code className="text-xs bg-secondary px-2 py-1 rounded block">
                      https://www.google.com/search
                    </code>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-5">
                    <h3 className="font-semibold mb-3 text-primary">Relative URLs</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Relative to the current page or root. Use for internal pages on your site.
                    </p>
                    <code className="text-xs bg-secondary px-2 py-1 rounded block">
                      /about.html or ../images/logo.png
                    </code>
                  </div>
                </div>

                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">url-types.html</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<!-- Absolute URL (external site) -->
<a href="https://www.mozilla.org">Mozilla</a>

<!-- Root-relative URL (starts from domain root) -->
<a href="/products/shoes.html">Shoes</a>

<!-- Relative URL (relative to current file) -->
<a href="contact.html">Contact</a>
<a href="../images/photo.jpg">Photo</a>`}</code>
                  </pre>
                </div>
              </article>

              {/* Opening Links */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Opening Links in New Tabs</h2>
                <p className="text-muted-foreground mb-4">
                  Use <code className="px-2 py-1 bg-secondary rounded text-primary">target="_blank"</code> to open links 
                  in a new tab. Always add security attributes when doing this:
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">new-tab.html</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<!-- Open in new tab with security -->
<a href="https://example.com" 
   target="_blank" 
   rel="noopener noreferrer">
  Visit Example (opens in new tab)
</a>`}</code>
                  </pre>
                </div>
                <div className="bg-primary/5 rounded-lg p-4 border border-primary/20 mt-4">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Security Note:</strong> Always use <code className="px-1 bg-secondary rounded text-primary">rel="noopener noreferrer"</code> with 
                    <code className="px-1 bg-secondary rounded text-primary">target="_blank"</code> to prevent security vulnerabilities.
                  </p>
                </div>
              </article>

              {/* Email and Phone Links */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Email & Phone Links</h2>
                <p className="text-muted-foreground mb-4">
                  HTML supports special link types for email and phone numbers:
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">special-links.html</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<!-- Email link -->
<a href="mailto:hello@example.com">Send Email</a>

<!-- Email with subject and body -->
<a href="mailto:hello@example.com?subject=Hello&body=Hi there!">
  Email with Subject
</a>

<!-- Phone link -->
<a href="tel:+1234567890">Call Us</a>

<!-- SMS link -->
<a href="sms:+1234567890">Send SMS</a>`}</code>
                  </pre>
                </div>
              </article>

              {/* Page Anchors */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Page Anchors (Jump Links)</h2>
                <p className="text-muted-foreground mb-4">
                  Link to specific sections on the same page using ID attributes:
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">anchors.html</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<!-- Navigation with jump links -->
<nav>
  <a href="#about">About</a>
  <a href="#services">Services</a>
  <a href="#contact">Contact</a>
</nav>

<!-- Sections with IDs -->
<section id="about">
  <h2>About Us</h2>
  <p>About content...</p>
</section>

<section id="services">
  <h2>Our Services</h2>
  <p>Services content...</p>
</section>

<section id="contact">
  <h2>Contact Us</h2>
  <p>Contact form...</p>
</section>

<!-- Back to top link -->
<a href="#top">Back to Top</a>`}</code>
                  </pre>
                </div>
              </article>

              {/* Download Links */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Download Links</h2>
                <p className="text-muted-foreground mb-4">
                  Use the <code className="px-2 py-1 bg-secondary rounded text-primary">download</code> attribute 
                  to trigger file downloads:
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">download.html</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`<!-- Download with original filename -->
<a href="/files/document.pdf" download>
  Download PDF
</a>

<!-- Download with custom filename -->
<a href="/files/report-2024.pdf" download="annual-report.pdf">
  Download Report
</a>`}</code>
                  </pre>
                </div>
              </article>

              {/* Accessible Links */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Accessible Link Text</h2>
                <p className="text-muted-foreground mb-4">
                  Write descriptive link text that makes sense out of context:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-red-500/10 rounded-lg border border-red-500/30 p-4">
                    <h4 className="font-semibold text-red-400 mb-2">❌ Bad Examples</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• <code className="px-1 bg-secondary rounded">Click here</code></li>
                      <li>• <code className="px-1 bg-secondary rounded">Read more</code></li>
                      <li>• <code className="px-1 bg-secondary rounded">Learn more</code></li>
                    </ul>
                  </div>
                  <div className="bg-green-500/10 rounded-lg border border-green-500/30 p-4">
                    <h4 className="font-semibold text-green-400 mb-2">✓ Good Examples</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• <code className="px-1 bg-secondary rounded">View our pricing plans</code></li>
                      <li>• <code className="px-1 bg-secondary rounded">Read the full article about CSS Grid</code></li>
                      <li>• <code className="px-1 bg-secondary rounded">Download the 2024 annual report</code></li>
                    </ul>
                  </div>
                </div>
              </article>

              {/* Try It Yourself */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Try It Yourself</h2>
                <CodeEditor
                  title="Links & Navigation - Live Editor"
                  initialHtml={`<nav>\n  <a href="#about">About</a>\n  <a href="#services">Services</a>\n  <a href="#contact">Contact</a>\n</nav>\n\n<section id="about">\n  <h2>About Us</h2>\n  <p>We build great websites.</p>\n</section>\n\n<section id="services">\n  <h2>Services</h2>\n  <p>Web design and development.</p>\n</section>\n\n<a href="mailto:hello@example.com">Email Us</a>`}
                  initialCss={`body { font-family: sans-serif; padding: 10px; }\nnav { display: flex; gap: 16px; margin-bottom: 20px; }\nnav a {\n  color: #3498db;\n  text-decoration: none;\n  padding: 4px 8px;\n}\nnav a:hover {\n  background: #3498db;\n  color: white;\n  border-radius: 4px;\n}\nsection { margin: 20px 0; }\nh2 { color: #2c3e50; }`}
                />
              </article>

              {/* Key Points */}
              <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use relative URLs for internal links, absolute for external sites</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Always add <code className="px-1 bg-secondary rounded text-primary">rel="noopener noreferrer"</code> with <code className="px-1 bg-secondary rounded text-primary">target="_blank"</code></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Write descriptive, meaningful link text for accessibility</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use <code className="px-1 bg-secondary rounded text-primary">mailto:</code> and <code className="px-1 bg-secondary rounded text-primary">tel:</code> for contact links</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use page anchors (#id) for in-page navigation</span>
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
              <Link to="/html/text-typography">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous: Text & Typography
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/html/images-media">
                Next: Images & Media
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default LinksNavigation;
