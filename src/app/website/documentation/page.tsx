import React from "react";
import Navbar from "../components/global/navbar";
import Footer from "../components/global/Footer";

const DocumentationPage = () => {
  return (
    <main className="flex flex-col items-center justify-center bg-black min-h-screen">
      <Navbar />
      <div className="flex-grow container mx-auto px-4 py-24 text-white text-center">
        <h1 className="text-4xl font-bold mt-32">Documentation Page</h1>
        <p className="text-xl mt-4 text-neutral-400">
          Product documentation coming soon!
        </p>
      </div>
      <Footer />
    </main>
  );
};

export default DocumentationPage;
