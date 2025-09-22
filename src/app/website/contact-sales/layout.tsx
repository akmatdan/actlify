import React from "react";
import Navbar from "../components/global/navbar"; // Adjust path relative to layout file
import Footer from "../components/global/Footer"; // Adjust path relative to layout file

interface ContactSalesLayoutProps {
  children: React.ReactNode;
}

const ContactSalesLayout: React.FC<ContactSalesLayoutProps> = ({
  children,
}) => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {" "}
      {/* Use div instead of main */}
      <Navbar />
      <main className="flex-grow flex flex-col items-center justify-center">
        {" "}
        {/* main tag now wraps children */}
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default ContactSalesLayout;
