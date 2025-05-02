import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Toaster } from "sonner";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/react";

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
  description: "Turn your meetings into actionable tasks",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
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
