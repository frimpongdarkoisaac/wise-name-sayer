import { Accessibility, Award } from "lucide-react";
import SEO from "@/components/seo/SEO";
import Layout from "@/components/layout/Layout";

const values = [
  {
    number: "1",
    icon: Accessibility,
    title: "Accessibility",
    description: "Making web development knowledge accessible to everyone, regardless of background.",
  },
  {
    number: "2",
    icon: Award,
    title: "Quality",
    description: "Providing accurate, up-to-date, and practical information you can trust.",
  },
];

const About = () => {
  return (
    <Layout>
      <SEO
        title="About Us"
        description="Learn about HTML+CSS Blog's mission to demystify code and make web development accessible to everyone."
        keywords="about us, HTML CSS blog, web development education, learn coding"
      />

      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="section-container text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            About <span className="text-primary">Us</span>
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="section-container">
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-lg prose-invert">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Welcome to the HTML + CSS Blog. We are dedicated to providing high-quality, accessible resources for anyone looking to start their journey in web development.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Our mission is to demystify code and make the web a more beautiful place, one website at a time. Whether you're a complete beginner or looking to refresh your skills, we have something for you.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe that learning to code should be fun, engaging, and practical. That's why our tutorials focus on real-world examples and modern best practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-secondary/30">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our <span className="text-primary">Values</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {values.map((value, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 rounded-xl bg-card border border-border"
              >
                <div className="w-12 h-12 shrink-0 rounded-lg bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-xl">{value.number}</span>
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
    </Layout>
  );
};

export default About;
