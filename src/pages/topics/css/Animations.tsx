import { Link } from "react-router-dom";
import { Sparkles, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";
import TopicSidebar from "@/components/guide/TopicSidebar";
import { cssTopics } from "@/data/cssTopics";
import CodeEditor from "@/components/code-editor/CodeEditor";

const Animations = () => {
  return (
    <LayoutComponent>
      <SEO
        title="CSS Transitions & Animations - Complete Guide"
        description="Learn CSS transitions and animations including keyframes, timing functions, and creating smooth interactive effects."
        keywords="CSS transitions, CSS animations, keyframes, animation timing, hover effects, CSS motion"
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
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">CSS Effects</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Transitions & <span className="text-primary">Animations</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Add motion and interactivity to your websites with CSS transitions 
            and animations. Create smooth, engaging user experiences.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="section-container">
          <div className="flex gap-8">
            <TopicSidebar topics={cssTopics} guideTitle="CSS Guide" guidePath="/css-guide" />
            <div className="flex-1 max-w-4xl space-y-12">
            
              {/* Transitions */}
              <article>
                <h2 className="text-2xl font-bold mb-4">CSS Transitions</h2>
                <p className="text-muted-foreground mb-4">
                  Transitions create smooth changes between property values when triggered (e.g., on hover).
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Basic transition */
.button {
  background-color: blue;
  transition: background-color 0.3s ease;
}

.button:hover {
  background-color: darkblue;
}

/* Transition properties */
.box {
  transition-property: transform, opacity;
  transition-duration: 0.3s;
  transition-timing-function: ease-in-out;
  transition-delay: 0.1s;
}

/* Shorthand: property duration timing-function delay */
.box {
  transition: all 0.3s ease-in-out;
  transition: transform 0.3s ease, opacity 0.2s linear;
}

/* Multiple properties */
.card {
  transition: 
    transform 0.3s ease,
    box-shadow 0.3s ease,
    background-color 0.2s ease;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Timing Functions */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Timing Functions</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Built-in timing functions */
.linear { transition-timing-function: linear; }
.ease { transition-timing-function: ease; }         /* Default */
.ease-in { transition-timing-function: ease-in; }   /* Slow start */
.ease-out { transition-timing-function: ease-out; } /* Slow end */
.ease-in-out { transition-timing-function: ease-in-out; }

/* Custom cubic-bezier */
.custom {
  transition-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

/* Steps (for sprite animations) */
.steps {
  transition-timing-function: steps(5, end);
}`}</code>
                  </pre>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                  <div className="bg-card rounded-lg border border-border p-3 text-center">
                    <div className="text-sm font-semibold text-primary">linear</div>
                    <p className="text-xs text-muted-foreground">Constant speed</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-3 text-center">
                    <div className="text-sm font-semibold text-primary">ease</div>
                    <p className="text-xs text-muted-foreground">Natural feel</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-3 text-center">
                    <div className="text-sm font-semibold text-primary">ease-in</div>
                    <p className="text-xs text-muted-foreground">Slow start</p>
                  </div>
                  <div className="bg-card rounded-lg border border-border p-3 text-center">
                    <div className="text-sm font-semibold text-primary">ease-out</div>
                    <p className="text-xs text-muted-foreground">Slow end</p>
                  </div>
                </div>
              </article>

              {/* CSS Animations */}
              <article>
                <h2 className="text-2xl font-bold mb-4">CSS Animations</h2>
                <p className="text-muted-foreground mb-4">
                  Animations use keyframes to define complex, multi-step animations that can loop and play automatically.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Define keyframes */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Using percentages */
@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

/* Apply animation */
.element {
  animation: fadeIn 1s ease-out;
}

/* Animation properties */
.element {
  animation-name: bounce;
  animation-duration: 0.5s;
  animation-timing-function: ease-in-out;
  animation-delay: 0.2s;
  animation-iteration-count: infinite;  /* or a number */
  animation-direction: alternate;       /* normal, reverse, alternate */
  animation-fill-mode: forwards;        /* none, forwards, backwards, both */
  animation-play-state: running;        /* running, paused */
}

/* Shorthand */
.element {
  animation: bounce 0.5s ease-in-out 0.2s infinite alternate;
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Common Animation Examples */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Common Animation Examples</h2>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">animations.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Slide in from left */
@keyframes slideInLeft {
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Pulse effect */
@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

/* Spin (loading) */
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.spinner {
  animation: spin 1s linear infinite;
}

/* Shake (error) */
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
}

.error {
  animation: shake 0.5s ease-in-out;
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Transform Property */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Transform Property</h2>
                <p className="text-muted-foreground mb-4">
                  Transforms modify the visual appearance without affecting layout. They're perfect for animations.
                </p>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs text-muted-foreground ml-2">style.css</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="font-mono text-foreground">{`/* Translate (move) */
.move { transform: translate(50px, 100px); }
.move-x { transform: translateX(50px); }
.move-y { transform: translateY(-20px); }

/* Scale (resize) */
.grow { transform: scale(1.2); }
.shrink { transform: scale(0.8); }
.scale-x { transform: scaleX(1.5); }

/* Rotate */
.rotate { transform: rotate(45deg); }
.rotate-3d { transform: rotateY(180deg); }

/* Skew */
.skew { transform: skew(10deg, 5deg); }

/* Multiple transforms */
.fancy {
  transform: translateY(-10px) rotate(5deg) scale(1.1);
}

/* Transform origin (pivot point) */
.from-corner {
  transform-origin: top left;
  transform: rotate(45deg);
}`}</code>
                  </pre>
                </div>
              </article>

              {/* Interactive Example */}
              <article>
                <h2 className="text-2xl font-bold mb-4">Try It Yourself</h2>
                <p className="text-muted-foreground mb-6">
                  Experiment with animations in the live editor:
                </p>
                <CodeEditor 
                  title="Interactive Animation Playground"
                  initialHtml={`<div class="demo-container">
  <div class="box bounce">Bounce</div>
  <div class="box pulse">Pulse</div>
  <div class="box spin">Spin</div>
</div>

<button class="hover-button">Hover Me!</button>

<p class="hint">Edit the CSS to modify animations!</p>`}
                  initialCss={`.demo-container {
  display: flex;
  gap: 20px;
  justify-content: center;
  padding: 20px;
}

.box {
  width: 80px;
  height: 80px;
  background: #3b82f6;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  font-weight: bold;
  font-size: 12px;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.bounce { animation: bounce 1s ease-in-out infinite; }
.pulse { animation: pulse 1.5s ease-in-out infinite; background: #8b5cf6; }
.spin { animation: spin 2s linear infinite; background: #10b981; }

.hover-button {
  display: block;
  margin: 20px auto;
  padding: 12px 24px;
  background: #f59e0b;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.hover-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.2);
}

.hint {
  text-align: center;
  color: #64748b;
  font-size: 14px;
}`}
                />
              </article>

              {/* Key Points */}
              <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Transitions are for simple state changes; animations for complex sequences</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Animate <code className="px-1 bg-secondary rounded text-primary">transform</code> and <code className="px-1 bg-secondary rounded text-primary">opacity</code> for best performance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Use <code className="px-1 bg-secondary rounded text-primary">ease-out</code> for enter animations, <code className="px-1 bg-secondary rounded text-primary">ease-in</code> for exit</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>Keep animations subtle and purposeful</span>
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
              <Link to="/css/responsive-design">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous: Responsive Design
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/css/best-practices">
                Next: Best Practices
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default Animations;
