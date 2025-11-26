import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import FloatingCTA from "./components/FloatingCTA";
import { LeadMagnetProvider } from "./providers";

export const metadata: Metadata = {
  title: "MTS Infonet",
  description: "MTS Infonet - Let's Protect your Business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <LeadMagnetProvider>
          <Header />
          <FloatingCTA />
          {children}
        </LeadMagnetProvider>
      </body>
    </html>
  );
}
