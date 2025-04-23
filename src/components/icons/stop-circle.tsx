import React from "react";

const StopCircle = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Circle outline */}
    <circle cx="12" cy="12" r="10" />
    {/* Square stop button inside */}
    <rect x="9" y="9" width="6" height="6" fill="currentColor" />
  </svg>
);

export default StopCircle;
