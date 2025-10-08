import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Toaster } from "sonner";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

// Restore dynamic imports
const Providers = dynamic(() => import("@/components/providers"), {
  ssr: false,
});

const SocketProvider = dynamic(
  () => import("@/lib/socket").then((mod) => mod.SocketProvider),
  {
    ssr: false,
  }
);

export const metadata: Metadata = {
  title: "Actlify",
  description: "Turn every leak into a lead",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <head>
          <Script
            id="apollo-tracker"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                function initApollo(){
                  var n=Math.random().toString(36).substring(7),o=document.createElement("script");
                  o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n,o.async=!0,o.defer=!0,
                  o.onload=function(){window.trackingFunctions.onLoad({appId:"68b85cbbe6ce35001d70d337"})},
                  document.head.appendChild(o)
                }
                initApollo();
              `,
            }}
          />
        </head>
        <body className={`${inter.className} bg-black`}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <Suspense fallback={null}>
              <Providers>
                <SocketProvider>
                  {children}
                  <Toaster position="bottom-center" />
                </SocketProvider>
              </Providers>
            </Suspense>
            <Analytics />
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
