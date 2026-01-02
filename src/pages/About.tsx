import { Target, Heart, Users, Award } from "lucide-react";
import SEO from "@/components/seo/SEO";
import Layout from "@/components/layout/Layout";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To make web development accessible to everyone, regardless of their background or experience level.",
  },
  {
    icon: Heart,
    title: "Passion for Teaching",
    description: "We believe in breaking down complex concepts into simple, digestible lessons that anyone can follow.",
  },
  {
    icon: Users,
    title: "Community First",
    description: "Building a supportive community where learners can grow together and help each other succeed.",
  },
  {
    icon: Award,
    title: "Quality Content",
    description: "Every tutorial is carefully crafted to ensure accuracy, relevance, and practical applicability.",
  },
];

const About = () => {
  return (
    <Layout>
      <SEO
        title="About Us"
        description="Learn about HTML+CSS Blog's mission to teach HTML and CSS to beginners. Discover our story, values, and commitment to quality web development education."
        keywords="about us, HTML CSS blog, web development education, learn coding"
      />

      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="section-container text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            About <span className="text-primary">HTML+CSS Blog</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're passionate about helping beginners learn HTML and CSS through practical,
            hands-on tutorials that build real-world skills.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="section-container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <div className="prose prose-lg prose-invert">
              <p className="text-muted-foreground leading-relaxed mb-4">
                HTML+CSS Blog started as a simple idea: create a resource that teaches web development
                the way we wished we had learned it. Too many tutorials are either too complex for
                beginners or too shallow to be useful.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We focus on the fundamentals because we believe that a strong foundation in HTML and
                CSS is essential for any web developer. Whether you want to build simple websites or
                eventually learn JavaScript frameworks, understanding the basics is crucial.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our content is designed to be practical and project-based. We don't just explain
                concepts—we show you how to apply them in real projects that you can add to your
                portfolio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-secondary/30">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-center mb-12">
            What Drives <span className="text-primary">Us</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 rounded-xl bg-card border border-border"
              >
                <div className="w-12 h-12 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Tutorials</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">20+</div>
              <div className="text-muted-foreground">Projects</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">10K+</div>
              <div className="text-muted-foreground">Learners</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">Free Content</div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
