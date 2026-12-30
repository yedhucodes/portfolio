import type { Metadata } from "next";
import "@fontsource-variable/archivo/standard.css";
import "@fontsource-variable/space-grotesk";
import "@fontsource/space-mono/latin-700.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./sections.css";
import "./about.css";
import "./work.css";
import { ThemeProvider } from "@/contexts/ThemeContext";

export const metadata: Metadata = {
  title: "Yedhu Krishnan | Software Engineer at Raintech Software Pvt Ltd",
  description:
    "Yedhu Krishnan builds point-of-sale software, WhatsApp workflows and desktop apps. Explore his projects and source code.",
  keywords: [
    "automation engineer",
    "full-stack developer",
    "software engineer",
    "n8n automation",
    "Python developer",
    "Flask Django",
    "web development",
    "POS system",
    "Yedhu Krishnan",
  ],
  authors: [{ name: "Yedhu Krishnan" }],
  creator: "Yedhu Krishnan",
  openGraph: {
    type: "website",
    title: "Yedhu Krishnan | Software Engineer at Raintech Software Pvt Ltd",
    description:
      "Yedhu Krishnan builds point-of-sale software, WhatsApp workflows and desktop apps. Explore his projects and source code.",
    siteName: "yedhu.codes",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yedhu Krishnan | Software Engineer at Raintech Software Pvt Ltd",
    description:
      "Yedhu Krishnan builds point-of-sale software, WhatsApp workflows and desktop apps. Explore his projects and source code.",
  },
};

import SmoothScrolling from "@/components/SmoothScrolling";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <SmoothScrolling>{children}</SmoothScrolling>
        </ThemeProvider>
      </body>
    </html>
  );
}
