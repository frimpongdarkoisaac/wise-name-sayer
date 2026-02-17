import { Link } from "react-router-dom";
import { FormInput, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";
import TopicSidebar from "@/components/guide/TopicSidebar";
import { htmlTopics } from "@/data/htmlTopics";
import CodeEditor from "@/components/code-editor/CodeEditor";

const Forms = () => {
  return (
    <LayoutComponent>
      <SEO
        title="HTML Forms & Input - Complete Guide"
        description="Learn how to create HTML forms with various input types, labels, buttons, and validation. Build interactive forms for user data collection."
        keywords="HTML forms, input types, form validation, text input, checkbox, radio button, select, textarea"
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
              <FormInput className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">HTML Basics</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Forms & <span className="text-primary">Input</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Forms are the primary way to collect user input on the web. 
            Learn to build accessible, user-friendly forms with various input types.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="section-container">
          <div className="flex gap-8">
            <TopicSidebar topics={htmlTopics} guideTitle="HTML Guide" guidePath="/html-guide" />
            <div className="flex-1 max-w-4xl space-y-12">
            
            {/* Basic Form Structure */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Basic Form Structure</h2>
              <p className="text-muted-foreground mb-4">
                The <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;form&gt;</code> element wraps 
                all form controls. Key attributes include <code className="px-2 py-1 bg-secondary rounded text-primary">action</code> (where to send data) 
                and <code className="px-2 py-1 bg-secondary rounded text-primary">method</code> (how to send it).
              </p>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">form.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<form action="/submit" method="POST">
  <label for="name">Name:</label>
  <input type="text" id="name" name="name" required>
  
  <label for="email">Email:</label>
  <input type="email" id="email" name="email" required>
  
  <button type="submit">Submit</button>
</form>`}</code>
                </pre>
              </div>
            </article>

            {/* Labels */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Labels</h2>
              <p className="text-muted-foreground mb-4">
                Always use <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;label&gt;</code> elements 
                to associate text with form controls. This improves accessibility and usability.
              </p>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">labels.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<!-- Method 1: Explicit label with for attribute -->
<label for="username">Username:</label>
<input type="text" id="username" name="username">

<!-- Method 2: Implicit label (wrapping) -->
<label>
  Password:
  <input type="password" name="password">
</label>`}</code>
                </pre>
              </div>
            </article>

            {/* Text Inputs */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Text Input Types</h2>
              <p className="text-muted-foreground mb-6">
                HTML5 provides many input types that add validation and show appropriate keyboards on mobile:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary">type="text"</code>
                  <p className="text-sm text-muted-foreground mt-1">Basic text input</p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary">type="email"</code>
                  <p className="text-sm text-muted-foreground mt-1">Email with validation</p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary">type="password"</code>
                  <p className="text-sm text-muted-foreground mt-1">Hidden password input</p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary">type="tel"</code>
                  <p className="text-sm text-muted-foreground mt-1">Phone number input</p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary">type="url"</code>
                  <p className="text-sm text-muted-foreground mt-1">URL with validation</p>
                </div>
                <div className="bg-card rounded-lg border border-border p-4">
                  <code className="text-primary">type="search"</code>
                  <p className="text-sm text-muted-foreground mt-1">Search input with clear button</p>
                </div>
              </div>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">inputs.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<input type="text" placeholder="Enter your name">
<input type="email" placeholder="email@example.com">
<input type="password" placeholder="Password">
<input type="tel" placeholder="555-1234">
<input type="url" placeholder="https://example.com">
<input type="search" placeholder="Search...">`}</code>
                </pre>
              </div>
            </article>

            {/* Number and Date Inputs */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Number & Date Inputs</h2>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">number-date.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<!-- Number input with min, max, step -->
<input type="number" min="0" max="100" step="5">

<!-- Range slider -->
<input type="range" min="0" max="100" value="50">

<!-- Date inputs -->
<input type="date">
<input type="time">
<input type="datetime-local">
<input type="month">
<input type="week">

<!-- Color picker -->
<input type="color" value="#ff0000">`}</code>
                </pre>
              </div>
            </article>

            {/* Checkboxes and Radio Buttons */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Checkboxes & Radio Buttons</h2>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">checkboxes.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<!-- Checkboxes (multiple selections) -->
<fieldset>
  <legend>Select your interests:</legend>
  
  <label>
    <input type="checkbox" name="interests" value="html"> HTML
  </label>
  <label>
    <input type="checkbox" name="interests" value="css"> CSS
  </label>
  <label>
    <input type="checkbox" name="interests" value="js" checked> JavaScript
  </label>
</fieldset>

<!-- Radio buttons (single selection) -->
<fieldset>
  <legend>Select your experience level:</legend>
  
  <label>
    <input type="radio" name="level" value="beginner"> Beginner
  </label>
  <label>
    <input type="radio" name="level" value="intermediate" checked> Intermediate
  </label>
  <label>
    <input type="radio" name="level" value="advanced"> Advanced
  </label>
</fieldset>`}</code>
                </pre>
              </div>
              <div className="bg-primary/5 rounded-lg p-4 border border-primary/20 mt-4">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Note:</strong> Radio buttons with the same <code className="px-1 bg-secondary rounded text-primary">name</code> attribute 
                  belong to the same group, allowing only one selection.
                </p>
              </div>
            </article>

            {/* Select and Textarea */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Select & Textarea</h2>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">select-textarea.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<!-- Dropdown select -->
<label for="country">Country:</label>
<select id="country" name="country">
  <option value="">Select a country</option>
  <option value="us">United States</option>
  <option value="uk">United Kingdom</option>
  <option value="ca">Canada</option>
</select>

<!-- Select with option groups -->
<select name="car">
  <optgroup label="Swedish Cars">
    <option value="volvo">Volvo</option>
    <option value="saab">Saab</option>
  </optgroup>
  <optgroup label="German Cars">
    <option value="mercedes">Mercedes</option>
    <option value="audi">Audi</option>
  </optgroup>
</select>

<!-- Textarea for multi-line text -->
<label for="message">Message:</label>
<textarea id="message" name="message" 
          rows="4" cols="50"
          placeholder="Enter your message..."></textarea>`}</code>
                </pre>
              </div>
            </article>

            {/* Form Validation */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Built-in Validation</h2>
              <p className="text-muted-foreground mb-4">
                HTML5 provides built-in validation attributes:
              </p>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">validation.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<!-- Required field -->
<input type="text" name="username" required>

<!-- Minimum and maximum length -->
<input type="text" name="code" minlength="4" maxlength="8">

<!-- Pattern matching (regex) -->
<input type="text" name="zip" pattern="[0-9]{5}" 
       title="5-digit zip code">

<!-- Number constraints -->
<input type="number" name="age" min="18" max="120">

<!-- Disabled and readonly -->
<input type="text" value="Cannot edit" disabled>
<input type="text" value="Can select but not edit" readonly>`}</code>
                </pre>
              </div>
            </article>

            {/* Buttons */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Buttons</h2>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">buttons.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<!-- Submit button (submits the form) -->
<button type="submit">Submit</button>

<!-- Reset button (clears form fields) -->
<button type="reset">Clear Form</button>

<!-- Regular button (for JavaScript actions) -->
<button type="button">Click Me</button>

<!-- Input-style buttons (less flexible) -->
<input type="submit" value="Submit">
<input type="reset" value="Reset">
<input type="button" value="Click">`}</code>
                </pre>
              </div>
            </article>

            {/* Try It Yourself */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Try It Yourself</h2>
              <CodeEditor
                title="HTML Forms - Live Editor"
                initialHtml={`<form>\n  <label for="name">Name:</label><br>\n  <input type="text" id="name" placeholder="Your name" required><br><br>\n\n  <label for="email">Email:</label><br>\n  <input type="email" id="email" placeholder="email@example.com"><br><br>\n\n  <label for="color">Favorite Color:</label><br>\n  <input type="color" id="color" value="#3498db"><br><br>\n\n  <label>\n    <input type="checkbox" checked> Subscribe to newsletter\n  </label><br><br>\n\n  <button type="button" onclick="alert('Form submitted!')">Submit</button>\n</form>`}
                initialCss={`body { font-family: sans-serif; padding: 10px; }\nlabel { font-weight: bold; color: #2c3e50; }\ninput[type="text"], input[type="email"] {\n  padding: 8px;\n  border: 1px solid #ddd;\n  border-radius: 4px;\n  width: 200px;\n}\nbutton {\n  background: #3498db;\n  color: white;\n  padding: 10px 20px;\n  border: none;\n  border-radius: 4px;\n  cursor: pointer;\n}\nbutton:hover { background: #2980b9; }`}
              />
            </article>

            {/* Key Points */}
            <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
              <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Always use <code className="px-1 bg-secondary rounded text-primary">&lt;label&gt;</code> elements for accessibility</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Use appropriate input types for better UX and validation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Group related controls with <code className="px-1 bg-secondary rounded text-primary">&lt;fieldset&gt;</code> and <code className="px-1 bg-secondary rounded text-primary">&lt;legend&gt;</code></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Use HTML5 validation attributes before JavaScript validation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Always include <code className="px-1 bg-secondary rounded text-primary">name</code> attributes for form submission</span>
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
              <Link to="/html/tables">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous: Tables
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/html/semantic-html">
                Next: Semantic HTML
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default Forms;