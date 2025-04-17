import React from "react";
import Navbar from "../components/global/navbar";
import Footer from "../components/global/Footer";

const TermsPage = () => {
  return (
    <main className="flex flex-col items-center justify-center bg-black min-h-screen">
      <Navbar />
      <div className="flex-grow container mx-auto px-4 py-24 text-white">
        <h1 className="text-4xl font-bold mt-32 mb-8">Terms of Service</h1>
        <div className="prose prose-invert max-w-none text-neutral-300">
          {/* Add your Terms of Service content here */}
          <p>Welcome to Actlify!</p>
          <p>
            These terms and conditions outline the rules and regulations for the
            use of Actlify's Website, located at [Your Website URL].
          </p>
          <p>
            By accessing this website we assume you accept these terms and
            conditions. Do not continue to use Actlify if you do not agree to
            take all of the terms and conditions stated on this page.
          </p>
          {/* ... more terms content ... */}
          <p className="mt-10">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
};

export default TermsPage;
