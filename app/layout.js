import "./globals.css";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata = {
  title: "Muhammad Romadhon — AI Engineer",
  description:
    "AI Engineer portfolio — RAG systems, multi-agent systems, real-time voice AI, and MCP tooling.",
  keywords: [
    "Muhammad Romadhon",
    "AI Engineer",
    "RAG",
    "LangGraph",
    "multi-agent systems",
    "MCP",
  ],
  openGraph: {
    title: "Muhammad Romadhon — AI Engineer",
    description:
      "RAG systems, multi-agent orchestration, real-time voice AI, and MCP tooling — five projects, built in the open.",
    type: "website",
    siteName: "Muhammad Romadhon",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Romadhon — AI Engineer",
    description:
      "RAG systems, multi-agent orchestration, real-time voice AI, and MCP tooling — five projects, built in the open.",
  },
};

// TODO once deployed to Vercel: set metadataBase: new URL("https://<your-domain>")
// above so Open Graph / Twitter image URLs resolve to absolute URLs instead of
// relative ones (needed for previews to render correctly on LinkedIn, etc).

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
        <div className="side-rail" aria-hidden="true">
          MUHAMMAD ROMADHON — AI ENGINEER — SYSTEMS, NOT SCRIPTS
        </div>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
