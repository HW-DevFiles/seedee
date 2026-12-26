import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { themeScript } from "@/lib/theme";
import "./theme.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://seedee.ai"),
  title: "Seedee — Independent AI lab",
  description:
    "Seedee is an independent AI lab building thoughtful tools for everyday life.",
  openGraph: {
    title: "Seedee — Independent AI lab",
    description:
      "Seedee is an independent AI lab building thoughtful tools for everyday life.",
    siteName: "Seedee",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>
            {"[data-reveal]{opacity:1!important;transform:none!important}"}
          </style>
        </noscript>
      </head>
      <body id="top">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
