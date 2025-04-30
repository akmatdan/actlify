import React from "react";
import Navbar from "../components/global/navbar";
import Footer from "../components/global/Footer";

const PrivacyPage = () => {
  return (
    <main className="flex flex-col items-center justify-center bg-black min-h-screen">
      <Navbar />
      <div className="flex-grow container mx-auto px-4 py-24 text-white">
        <h1 className="text-4xl font-bold mt-32 mb-8">Privacy Policy</h1>
        <div className="prose prose-invert max-w-none text-neutral-300">
          {/* Add your Privacy Policy content here */}
          <p>
            Your privacy is important to us. It is Actlify's policy to respect
            your privacy regarding any information we may collect from you
            across our website, actlify.com, and other sites we own and operate.
          </p>
          <p>
            We only ask for personal information when we truly need it to
            provide a service to you. We collect it by fair and lawful means,
            with your knowledge and consent. We also let you know why we're
            collecting it and how it will be used.
          </p>
          {/* ... more privacy content ... */}
          <p>
            We do not share your personal information with anyone except to
            comply with the law, develop our products, or protect our rights.
          </p>
          <p>
            We will not sell or rent your personal information to any third
            party.
          </p>
          <p>
            We only retain collected information for as long as necessary to
            provide you with your requested service. What data we store, we'll
            protect within commercially acceptable means to prevent loss and
            theft, as well as unauthorized access, disclosure, copying, use or
            modification.
          </p>
          <p>
            We do not provide any of your data to third parties for marketing
            purposes.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
};

export default PrivacyPage;
