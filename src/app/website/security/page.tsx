import React from "react";
import { ShieldCheck, Lock, DatabaseZap, ServerCog } from "lucide-react"; // Example icons

const SecurityPage = () => {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-16 lg:py-24">
        <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-center mb-12">
          Your Security is Our Priority
        </h1>

        <p className="text-lg text-muted-foreground text-center mb-16">
          At Actlify, we understand the importance of keeping your data safe and
          secure. We employ industry-best practices and technologies to protect
          your information at every level.
        </p>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Feature 1: Data Encryption */}
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <Lock className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Data Encryption</h3>
              <p className="text-muted-foreground">
                All your data, both in transit and at rest, is encrypted using
                strong, industry-standard encryption protocols (TLS/SSL and
                AES-256). This ensures that your sensitive information remains
                confidential and protected from unauthorized access.
              </p>
            </div>
          </div>

          {/* Feature 2: Secure Infrastructure */}
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <ServerCog className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Secure Infrastructure
              </h3>
              <p className="text-muted-foreground">
                Our platform is hosted on secure, reliable cloud infrastructure
                that provides robust physical and network security measures. We
                regularly patch and update our systems to protect against
                emerging threats.
              </p>
            </div>
          </div>

          {/* Feature 3: Access Control */}
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <ShieldCheck className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Strict Access Control
              </h3>
              <p className="text-muted-foreground">
                We implement strict access controls and authentication
                mechanisms to ensure that only authorized personnel can access
                sensitive systems and data. Role-based access ensures users only
                see what they need to.
              </p>
            </div>
          </div>

          {/* Feature 4: Compliance & Audits */}
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <DatabaseZap className="h-8 w-8 text-primary" />{" "}
              {/* Placeholder icon */}
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Compliance & Regular Audits
              </h3>
              <p className="text-muted-foreground">
                We adhere to relevant data protection regulations and conduct
                regular security audits and penetration testing to identify and
                address potential vulnerabilities proactively. (Details on
                specific compliance like SOC 2, GDPR can be added here).
              </p>
            </div>
          </div>
        </div>

        <div className="text-center border-t pt-10 mt-16">
          <h3 className="text-2xl font-semibold mb-4">Have Questions?</h3>
          <p className="text-muted-foreground mb-6">
            If you have any specific security concerns or questions, please
            don't hesitate to reach out to our support team.
          </p>
          {/* Optional: Link to contact or support page */}
          {/* <Link href="/website/support" className={buttonVariants({ variant: "default" })}>
            Contact Support
          </Link> */}
        </div>
      </div>
    </div>
  );
};

export default SecurityPage;
