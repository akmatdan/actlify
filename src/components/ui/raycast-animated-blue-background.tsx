"use client";

import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import UnicornScene from "unicornstudio-react";

export const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);

    // Call handler right away so state gets updated with initial window size
    handleResize();

    // Remove event listener on cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return windowSize;
};

export const Component = () => {
  const { width, height } = useWindowSize();
  const [isLoaded, setIsLoaded] = useState(false);

  // Responsive dimensions based on screen size
  const getResponsiveDimensions = () => {
    if (width <= 640) {
      // Mobile: smaller dimensions for better performance
      return {
        width: Math.max(width || 375, 375),
        height: Math.max(height || 667, 667),
      };
    } else if (width <= 1024) {
      // Tablet: medium dimensions
      return {
        width: Math.max(width || 768, 768),
        height: Math.max(height || 1024, 1024),
      };
    } else {
      // Desktop: high quality dimensions - use actual screen size for best quality
      return {
        width: Math.max(width || 1920, 1920),
        height: Math.max(height || 1080, 1080),
      };
    }
  };

  const { width: sceneWidth, height: sceneHeight } = getResponsiveDimensions();

  useEffect(() => {
    if (width > 0 && height > 0) {
      setIsLoaded(true);
    }
  }, [width, height]);

  if (!isLoaded) {
    return (
      <div className="w-full h-screen bg-black flex items-center justify-center">
        <div className="text-white text-sm sm:text-base">Loading...</div>
      </div>
    );
  }

  return (
    <div className={cn("w-full h-screen overflow-hidden relative")}>
      <div className="w-full h-full">
        <UnicornScene
          production={true}
          projectId="ed7SJMvTJEVxfqzypOOQ"
          width={sceneWidth}
          height={sceneHeight}
        />
      </div>
    </div>
  );
};
