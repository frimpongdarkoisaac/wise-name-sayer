import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import Layout from "@/components/layout/Layout";

const Contact = () => {
  return (
    <Layout>
      <SEO
        title="Contact Us"
        description="Get in touch with HTML+CSS Blog via email. Connect with us for web development resources, tutorials, and project ideas."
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

      {/* Email Contact */}
      <section className="py-16">
        <div className="section-container">
          <div className="max-w-xl mx-auto">
            <article className="group flex flex-col items-center text-center p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Mail className="h-8 w-8 text-primary" />
              </div>

              <h2 className="text-xl font-semibold mb-2">Email Us</h2>
              <p className="text-muted-foreground text-sm mb-4">
                Send us a message and we'll get back to you within 24-48 hours.
              </p>
              <p className="text-primary font-medium mb-6">htmlcssblog@gmail.com</p>

              <Button asChild variant="outline" className="w-full mt-auto">
                <a href="mailto:htmlcssblog@gmail.com">
                  Send Email
                </a>
              </Button>
            </article>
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
