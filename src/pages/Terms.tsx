import SEO from "@/components/seo/SEO";
import Layout from "@/components/layout/Layout";

const Terms = () => {
  return (
    <Layout>
      <SEO
        title="Terms & Conditions"
        description="Read the Terms and Conditions for using the HTML+CSS Blog. Learn about usage, conduct, affiliate links, and more."
        keywords="terms and conditions, legal, usage policy, HTML CSS blog"
      />

      {/* Hero */}
      <section className="py-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="section-container text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Terms & <span className="text-primary">Conditions</span>
          </h1>
          <p className="text-muted-foreground">Last updated: January 2026</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="section-container">
          <article className="max-w-3xl mx-auto prose prose-invert prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-a:text-primary">
            <h2>1. Introduction</h2>
            <p>
              Welcome to HTML+CSS Blog. By accessing or using our website, you agree to be bound by
              these Terms and Conditions. If you disagree with any part of these terms, please do not
              use our website.
            </p>

            <h2>2. Use of Content</h2>
            <p>
              All content on this website, including tutorials, code examples, and articles, is provided
              for educational purposes. You may use the code snippets in your personal and commercial
              projects. However, you may not reproduce, distribute, or republish our written content
              without permission.
            </p>

            <h2>3. User Conduct</h2>
            <p>
              When using our website or interacting with our community, you agree to:
            </p>
            <ul>
              <li>Treat others with respect and courtesy</li>
              <li>Not post spam, harmful content, or misleading information</li>
              <li>Not attempt to access restricted areas or systems</li>
              <li>Not use the site for any illegal purposes</li>
            </ul>

            <h2>4. Affiliate Links</h2>
            <p>
              Our website may contain affiliate links to third-party products or services. We may earn
              a commission if you make a purchase through these links, at no additional cost to you.
              We only recommend products we believe provide value to our audience.
            </p>

            <h2>5. Disclaimer</h2>
            <p>
              The information on this website is provided "as is" without any warranties. While we
              strive to keep our content accurate and up-to-date, we make no guarantees about the
              completeness, reliability, or suitability of the information.
            </p>

            <h2>6. Limitation of Liability</h2>
            <p>
              HTML+CSS Blog shall not be liable for any damages arising from the use or inability to
              use our website or content. This includes, but is not limited to, direct, indirect,
              incidental, or consequential damages.
            </p>

            <h2>7. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Changes will be effective
              immediately upon posting to the website. Your continued use of the site after any
              changes constitutes acceptance of the new terms.
            </p>

            <h2>8. Contact</h2>
            <p>
              If you have any questions about these Terms and Conditions, please contact us at{" "}
              <a href="mailto:contact@htmlcssblog.com">contact@htmlcssblog.com</a>.
            </p>
          </article>
        </div>
      </section>
    </Layout>
  );
};

export default Terms;
