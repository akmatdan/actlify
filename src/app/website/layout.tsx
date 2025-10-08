import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/app/website/providers/theme-provider";
import { ClerkProvider } from "@clerk/nextjs";
import ModalProvider from "@/app/website/providers/modal-provider";
import { Toaster } from "@/components/ui/sonner";
import { BillingProvider } from "@/app/website/providers/billing-provider";
import Script from "next/script";

const font = DM_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Actlify.",
  description: "Turn Talk into Action",
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <BillingProvider>
      <ModalProvider>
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
        {children}
      </ModalProvider>
    </BillingProvider>
  );
}
