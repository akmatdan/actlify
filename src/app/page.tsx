import React from "react";

// Update the import path after renaming the folder
import HomePage from "./website/page";

// Re-export the component from the renamed folder
export default HomePage;

// Remove the temporary RootPage definition below
/* 
// Remove the re-export
// import HomePage from "./(website)/page";

// Directly define the minimal component here
export default function RootPage() {
  return (
    <div>
      <h1>Hello from Actlify Root!</h1>
      <p>If you see this, the direct root page works.</p>
    </div>
  );
}
*/
