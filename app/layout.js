import {Inter} from "next/font/google"
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";

export const metadata = {
  title: "SENSEAI",
  description: "It a interview prepration ai tool",
};
const inter=Inter({subsets:["latin"]})

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.className}`}
      >
     <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
          <Header/>
            <main className="min-h-screen">
                {children}
            </main>
            <Toaster richColors/>
          <footer className="bg-muted/50 py-2">
            <div className="container mx-auto px-4 text-center text-gray-200">
              <p>All Rights are Reserved</p>
              <p>Copyright © 2025</p>
            </div>
          </footer>
          </ThemeProvider>
      </body>
    </html>
    </ClerkProvider>
  );
}
