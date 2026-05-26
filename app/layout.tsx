import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Checkout Rescuer — Recover Abandoned Shopify Checkouts",
  description: "AI-powered abandoned checkout recovery for Shopify stores. Analyze why customers leave and send personalized recovery emails automatically."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="92076a5b-5b0f-4e1c-99ee-393b014ff9f9"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
