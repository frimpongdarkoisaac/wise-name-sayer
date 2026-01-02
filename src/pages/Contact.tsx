import { Mail, Instagram, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import Layout from "@/components/layout/Layout";

const contactMethods = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Send us a message and we'll get back to you within 24-48 hours.",
    value: "contact@htmlcssblog.com",
    href: "mailto:contact@htmlcssblog.com",
    action: "Send Email",
  },
  {
    icon: Instagram,
    title: "Follow on Instagram",
    description: "Get daily tips, code snippets, and behind-the-scenes content.",
    value: "@htmlcssblog",
    href: "https://instagram.com/htmlcssblog",
    action: "Follow Us",
  },
  {
    icon: MessageCircle,
    title: "Join Discord",
    description: "Connect with other learners and get help from the community.",
    value: "HTML+CSS Community",
    href: "#",
    action: "Join Server",
  },
];

const Contact = () => {
  return (
    <Layout>
      <SEO
        title="Contact Us"
        description="Get in touch with HTML+CSS Blog via email or Instagram. Connect with us for web development resources, tutorials, and project ideas."
        keywords="contact, get in touch, HTML CSS blog, web development help"
      />

      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="section-container text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Get in <span className="text-primary">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have questions, suggestions, or just want to say hello?
            We'd love to hear from you!
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {contactMethods.map((method, index) => (
              <article
                key={index}
                className="group flex flex-col items-center text-center p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <method.icon className="h-8 w-8 text-primary" />
                </div>

                <h2 className="text-xl font-semibold mb-2">{method.title}</h2>
                <p className="text-muted-foreground text-sm mb-4">
                  {method.description}
                </p>
                <p className="text-primary font-medium mb-6">{method.value}</p>

                <Button asChild variant="outline" className="w-full mt-auto">
                  <a
                    href={method.href}
                    target={method.href.startsWith("http") ? "_blank" : undefined}
                    rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    {method.action}
                  </a>
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="py-16 bg-secondary/30">
        <div className="section-container text-center">
          <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Before reaching out, you might find your answer in our FAQ section.
          </p>
          <div className="max-w-2xl mx-auto text-left space-y-4">
            <div className="p-4 rounded-xl bg-card border border-border">
              <h3 className="font-semibold mb-2">Is the content really free?</h3>
              <p className="text-muted-foreground text-sm">
                Yes! All our tutorials and resources are completely free to access.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border">
              <h3 className="font-semibold mb-2">Do I need any prior experience?</h3>
              <p className="text-muted-foreground text-sm">
                Not at all. Our content is designed for complete beginners.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border">
              <h3 className="font-semibold mb-2">Can I use the projects in my portfolio?</h3>
              <p className="text-muted-foreground text-sm">
                Absolutely! We encourage you to customize and showcase your work.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
