import { Link } from "react-router-dom";
import { Table as TableIcon, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";
import TopicSidebar from "@/components/guide/TopicSidebar";
import { htmlTopics } from "@/data/htmlTopics";
import CodeEditor from "@/components/code-editor/CodeEditor";

const Tables = () => {
  return (
    <LayoutComponent>
      <SEO
        title="HTML Tables - Complete Guide"
        description="Learn how to create data tables in HTML. Master table structure, headers, spanning cells, and accessibility for displaying tabular data."
        keywords="HTML tables, table element, tr, td, th, colspan, rowspan, table accessibility"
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
              <TableIcon className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">HTML Basics</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            HTML <span className="text-primary">Tables</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Tables are used to display tabular data in rows and columns. 
            Learn how to create accessible, well-structured data tables.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="section-container">
          <div className="flex gap-8">
            <TopicSidebar topics={htmlTopics} guideTitle="HTML Guide" guidePath="/html-guide" />
            <div className="flex-1 max-w-4xl space-y-12">
            
            {/* Basic Table Structure */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Basic Table Structure</h2>
              <p className="text-muted-foreground mb-4">
                A table consists of <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;table&gt;</code>, 
                <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;tr&gt;</code> (table row), 
                <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;th&gt;</code> (header cell), and 
                <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;td&gt;</code> (data cell) elements.
              </p>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">basic-table.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<table>
  <tr>
    <th>Name</th>
    <th>Age</th>
    <th>City</th>
  </tr>
  <tr>
    <td>Alice</td>
    <td>28</td>
    <td>New York</td>
  </tr>
  <tr>
    <td>Bob</td>
    <td>32</td>
    <td>London</td>
  </tr>
</table>`}</code>
                </pre>
              </div>
              <div className="mt-4 p-4 bg-secondary/30 rounded-lg overflow-x-auto">
                <h4 className="font-semibold mb-2">Result:</h4>
                <table className="w-full text-muted-foreground">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 px-4 font-semibold text-foreground">Name</th>
                      <th className="text-left py-2 px-4 font-semibold text-foreground">Age</th>
                      <th className="text-left py-2 px-4 font-semibold text-foreground">City</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border/50">
                      <td className="py-2 px-4">Alice</td>
                      <td className="py-2 px-4">28</td>
                      <td className="py-2 px-4">New York</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-4">Bob</td>
                      <td className="py-2 px-4">32</td>
                      <td className="py-2 px-4">London</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </article>

            {/* Semantic Table Elements */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Semantic Table Elements</h2>
              <p className="text-muted-foreground mb-4">
                Use semantic elements to organize table sections for better accessibility:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary">&lt;thead&gt;</code>
                  <p className="text-sm text-muted-foreground mt-1">Groups header rows</p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary">&lt;tbody&gt;</code>
                  <p className="text-sm text-muted-foreground mt-1">Groups body content rows</p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary">&lt;tfoot&gt;</code>
                  <p className="text-sm text-muted-foreground mt-1">Groups footer rows</p>
                </div>
              </div>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">semantic-table.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<table>
  <thead>
    <tr>
      <th>Product</th>
      <th>Price</th>
      <th>Quantity</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Widget</td>
      <td>$10</td>
      <td>5</td>
    </tr>
    <tr>
      <td>Gadget</td>
      <td>$25</td>
      <td>2</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td colspan="2">Total</td>
      <td>$100</td>
    </tr>
  </tfoot>
</table>`}</code>
                </pre>
              </div>
            </article>

            {/* Spanning Cells */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Spanning Cells</h2>
              <p className="text-muted-foreground mb-4">
                Use <code className="px-2 py-1 bg-secondary rounded text-primary">colspan</code> and 
                <code className="px-2 py-1 bg-secondary rounded text-primary">rowspan</code> to make cells span multiple columns or rows:
              </p>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">spanning.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<table>
  <tr>
    <th colspan="3">Contact Information</th>
  </tr>
  <tr>
    <td>Name</td>
    <td>Email</td>
    <td>Phone</td>
  </tr>
  <tr>
    <td rowspan="2">Alice</td>
    <td>alice@work.com</td>
    <td>555-1234</td>
  </tr>
  <tr>
    <td>alice@home.com</td>
    <td>555-5678</td>
  </tr>
</table>`}</code>
                </pre>
              </div>
            </article>

            {/* Table Caption */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Table Caption</h2>
              <p className="text-muted-foreground mb-4">
                Use <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;caption&gt;</code> to provide 
                a title or description for the table:
              </p>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">caption.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<table>
  <caption>Monthly Sales Report - Q1 2024</caption>
  <thead>
    <tr>
      <th>Month</th>
      <th>Sales</th>
      <th>Growth</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>January</td>
      <td>$10,000</td>
      <td>+5%</td>
    </tr>
    <tr>
      <td>February</td>
      <td>$12,000</td>
      <td>+20%</td>
    </tr>
  </tbody>
</table>`}</code>
                </pre>
              </div>
            </article>

            {/* Accessible Tables */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Accessible Tables</h2>
              <p className="text-muted-foreground mb-4">
                Make tables accessible with proper headers and scope attributes:
              </p>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">accessible.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<table>
  <caption>Employee Schedule</caption>
  <thead>
    <tr>
      <th scope="col">Employee</th>
      <th scope="col">Monday</th>
      <th scope="col">Tuesday</th>
      <th scope="col">Wednesday</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Alice</th>
      <td>9-5</td>
      <td>9-5</td>
      <td>Off</td>
    </tr>
    <tr>
      <th scope="row">Bob</th>
      <td>10-6</td>
      <td>10-6</td>
      <td>10-6</td>
    </tr>
  </tbody>
</table>`}</code>
                </pre>
              </div>
              <div className="bg-primary/5 rounded-lg p-4 border border-primary/20 mt-4">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Accessibility Tip:</strong> Use <code className="px-1 bg-secondary rounded text-primary">scope="col"</code> for 
                  column headers and <code className="px-1 bg-secondary rounded text-primary">scope="row"</code> for row headers to help screen readers.
                </p>
              </div>
            </article>

            {/* When to Use Tables */}
            <article>
              <h2 className="text-2xl font-bold mb-4">When to Use Tables</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-green-500/10 rounded-lg border border-green-500/30 p-4">
                  <h4 className="font-semibold text-green-400 mb-2">✓ Use Tables For</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Data that belongs in rows and columns</li>
                    <li>• Spreadsheet-like information</li>
                    <li>• Comparison charts</li>
                    <li>• Schedules and timetables</li>
                    <li>• Financial data</li>
                  </ul>
                </div>
                <div className="bg-red-500/10 rounded-lg border border-red-500/30 p-4">
                  <h4 className="font-semibold text-red-400 mb-2">✗ Don't Use Tables For</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Page layout (use CSS Grid/Flexbox)</li>
                    <li>• Navigation menus</li>
                    <li>• Form layouts</li>
                    <li>• General content positioning</li>
                  </ul>
                </div>
              </div>
            </article>

            {/* Try It Yourself */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Try It Yourself</h2>
              <CodeEditor
                title="HTML Tables - Live Editor"
                initialHtml={`<table>\n  <caption>Student Grades</caption>\n  <thead>\n    <tr>\n      <th>Name</th>\n      <th>Math</th>\n      <th>Science</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Alice</td>\n      <td>95</td>\n      <td>88</td>\n    </tr>\n    <tr>\n      <td>Bob</td>\n      <td>82</td>\n      <td>91</td>\n    </tr>\n  </tbody>\n</table>`}
                initialCss={`table {\n  border-collapse: collapse;\n  width: 100%;\n}\nth, td {\n  border: 1px solid #ddd;\n  padding: 8px;\n  text-align: left;\n}\nth {\n  background: #3498db;\n  color: white;\n}\ntr:nth-child(even) {\n  background: #f2f2f2;\n}\ncaption {\n  font-weight: bold;\n  margin-bottom: 8px;\n}`}
              />
            </article>

            {/* Key Points */}
            <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
              <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Use tables only for tabular data, not layout</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Always include <code className="px-1 bg-secondary rounded text-primary">&lt;th&gt;</code> elements for headers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Use <code className="px-1 bg-secondary rounded text-primary">&lt;thead&gt;</code>, <code className="px-1 bg-secondary rounded text-primary">&lt;tbody&gt;</code>, and <code className="px-1 bg-secondary rounded text-primary">&lt;tfoot&gt;</code> for structure</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Add <code className="px-1 bg-secondary rounded text-primary">scope</code> attributes for accessibility</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Use <code className="px-1 bg-secondary rounded text-primary">&lt;caption&gt;</code> to describe the table's purpose</span>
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
              <Link to="/html/lists">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous: Lists
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/html/forms">
                Next: Forms & Input
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default Tables;