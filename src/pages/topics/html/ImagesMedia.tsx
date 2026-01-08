import { Link } from "react-router-dom";
import { Image, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import LayoutComponent from "@/components/layout/Layout";

const ImagesMedia = () => {
  return (
    <LayoutComponent>
      <SEO
        title="HTML Images & Media - Complete Guide"
        description="Learn how to add images, videos, and audio to your HTML pages. Master the img element, alt text, responsive images, and multimedia embedding."
        keywords="HTML images, img tag, alt text, responsive images, HTML video, HTML audio, figure element"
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
              <Image className="h-6 w-6 text-primary" />
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">HTML Basics</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Images & <span className="text-primary">Media</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Learn how to enhance your web pages with images, videos, and audio. 
            Master responsive images and accessibility best practices.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="section-container">
          <div className="max-w-4xl mx-auto space-y-12">
            
            {/* The img Element */}
            <article>
              <h2 className="text-2xl font-bold mb-4">The Image Element</h2>
              <p className="text-muted-foreground mb-4">
                The <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;img&gt;</code> element embeds images 
                in your page. It's a self-closing tag that requires at least two attributes:
              </p>
              <ul className="space-y-2 text-muted-foreground mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span><code className="px-1 bg-secondary rounded text-primary">src</code> - The path to the image file</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span><code className="px-1 bg-secondary rounded text-primary">alt</code> - Alternative text for accessibility</span>
                </li>
              </ul>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">images.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<!-- Basic image -->
<img src="photo.jpg" alt="A scenic mountain landscape">

<!-- Image with dimensions -->
<img src="logo.png" alt="Company Logo" width="200" height="100">

<!-- Image from external URL -->
<img src="https://example.com/image.jpg" 
     alt="Description of the image">`}</code>
                </pre>
              </div>
            </article>

            {/* Alt Text */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Writing Good Alt Text</h2>
              <p className="text-muted-foreground mb-4">
                Alt text is crucial for accessibility and SEO. It describes the image for users who can't see it 
                (screen readers, slow connections, broken images).
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-red-500/10 rounded-lg border border-red-500/30 p-4">
                  <h4 className="font-semibold text-red-400 mb-2">❌ Bad Alt Text</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• <code className="px-1 bg-secondary rounded">alt="image"</code></li>
                    <li>• <code className="px-1 bg-secondary rounded">alt="photo.jpg"</code></li>
                    <li>• <code className="px-1 bg-secondary rounded">alt=""</code> (for meaningful images)</li>
                    <li>• <code className="px-1 bg-secondary rounded">alt="Click here"</code></li>
                  </ul>
                </div>
                <div className="bg-green-500/10 rounded-lg border border-green-500/30 p-4">
                  <h4 className="font-semibold text-green-400 mb-2">✓ Good Alt Text</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• <code className="px-1 bg-secondary rounded">alt="Golden retriever playing in the park"</code></li>
                    <li>• <code className="px-1 bg-secondary rounded">alt="Sales chart showing 25% growth"</code></li>
                    <li>• <code className="px-1 bg-secondary rounded">alt=""</code> (for decorative images only)</li>
                  </ul>
                </div>
              </div>
              <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Tip:</strong> For purely decorative images, use an empty alt attribute 
                  <code className="px-1 bg-secondary rounded text-primary">alt=""</code> so screen readers skip them.
                </p>
              </div>
            </article>

            {/* Figure Element */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Figure & Figcaption</h2>
              <p className="text-muted-foreground mb-4">
                Use <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;figure&gt;</code> and 
                <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;figcaption&gt;</code> to group 
                images with captions:
              </p>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">figure.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<figure>
  <img src="sunset.jpg" 
       alt="Orange and pink sunset over the ocean">
  <figcaption>
    Sunset at Malibu Beach, California
  </figcaption>
</figure>`}</code>
                </pre>
              </div>
            </article>

            {/* Responsive Images */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Responsive Images</h2>
              <p className="text-muted-foreground mb-4">
                Serve different image sizes based on screen size using <code className="px-2 py-1 bg-secondary rounded text-primary">srcset</code> and 
                <code className="px-2 py-1 bg-secondary rounded text-primary">sizes</code>:
              </p>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">responsive.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<!-- Responsive image with multiple sizes -->
<img src="hero-800.jpg"
     srcset="hero-400.jpg 400w,
             hero-800.jpg 800w,
             hero-1200.jpg 1200w"
     sizes="(max-width: 600px) 400px,
            (max-width: 1000px) 800px,
            1200px"
     alt="Hero banner image">

<!-- Picture element for art direction -->
<picture>
  <source media="(min-width: 800px)" srcset="wide.jpg">
  <source media="(min-width: 400px)" srcset="medium.jpg">
  <img src="small.jpg" alt="Responsive image">
</picture>`}</code>
                </pre>
              </div>
            </article>

            {/* Video Element */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Video Element</h2>
              <p className="text-muted-foreground mb-4">
                Embed videos directly in your page with the <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;video&gt;</code> element:
              </p>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">video.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<!-- Basic video with controls -->
<video src="video.mp4" controls>
  Your browser doesn't support video.
</video>

<!-- Video with multiple sources and options -->
<video controls width="640" height="360" poster="thumbnail.jpg">
  <source src="video.webm" type="video/webm">
  <source src="video.mp4" type="video/mp4">
  <p>Your browser doesn't support HTML5 video.</p>
</video>

<!-- Autoplay (muted required for autoplay) -->
<video autoplay muted loop playsinline>
  <source src="background.mp4" type="video/mp4">
</video>`}</code>
                </pre>
              </div>
            </article>

            {/* Audio Element */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Audio Element</h2>
              <p className="text-muted-foreground mb-4">
                Add audio to your page with the <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;audio&gt;</code> element:
              </p>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">audio.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<!-- Basic audio with controls -->
<audio src="song.mp3" controls>
  Your browser doesn't support audio.
</audio>

<!-- Audio with multiple sources -->
<audio controls>
  <source src="song.ogg" type="audio/ogg">
  <source src="song.mp3" type="audio/mpeg">
  Your browser doesn't support audio.
</audio>`}</code>
                </pre>
              </div>
            </article>

            {/* Embedding YouTube */}
            <article>
              <h2 className="text-2xl font-bold mb-4">Embedding External Videos</h2>
              <p className="text-muted-foreground mb-4">
                Use <code className="px-2 py-1 bg-secondary rounded text-primary">&lt;iframe&gt;</code> to embed YouTube and other external videos:
              </p>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground ml-2">embed.html</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="font-mono text-foreground">{`<!-- YouTube embed -->
<iframe 
  width="560" 
  height="315" 
  src="https://www.youtube.com/embed/VIDEO_ID"
  title="Video title"
  frameborder="0" 
  allow="accelerometer; autoplay; clipboard-write; 
         encrypted-media; gyroscope; picture-in-picture" 
  allowfullscreen>
</iframe>

<!-- Responsive iframe wrapper -->
<div style="position: relative; padding-bottom: 56.25%; height: 0;">
  <iframe style="position: absolute; top: 0; left: 0; 
                  width: 100%; height: 100%;"
          src="https://www.youtube.com/embed/VIDEO_ID"
          title="Video title"
          allowfullscreen>
  </iframe>
</div>`}</code>
                </pre>
              </div>
            </article>

            {/* Key Points */}
            <article className="bg-primary/5 rounded-xl p-6 border border-primary/20">
              <h2 className="text-xl font-bold mb-4">Key Points to Remember</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Always include meaningful alt text for images</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Use figure and figcaption for images with captions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Provide multiple image sizes for responsive design</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Include fallback content for video and audio elements</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Autoplay videos must be muted to work</span>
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
              <Link to="/html/links-navigation">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous: Links & Navigation
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/html/lists">
                Next: Lists
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </LayoutComponent>
  );
};

export default ImagesMedia;