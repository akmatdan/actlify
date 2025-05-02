import React from "react";

const ProductDemoSection = () => {
  return (
    <section className="mb-16 md:mb-24 px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-white">
        See Actlify in Action
      </h2>
      <div className="bg-[#111111] border border-neutral-800 rounded-lg p-8 md:p-16 h-64 md:h-96 flex items-center justify-center">
        <p className="text-neutral-400 text-xl">
          [Placeholder for Screenshot / Embedded Demo Video]
        </p>
      </div>
      {/* Optional: Add a button to request a personalized demo */}
      {/* <Button className="mt-8">Request a Demo</Button> */}
    </section>
  );
};

export default ProductDemoSection;
