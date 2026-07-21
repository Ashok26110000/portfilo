import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://harish-portfolio.vercel.app"),
  title: "Ashok D | AI & Full Stack Developer",
  description:
    "Portfolio of Ashok D, an AI & Full Stack Developer from Tamil Nadu, India, specializing in Python, Django, React and JavaScript. Explore projects, skills, and experience.",
  keywords: [
    "Ashok D",
    "AI Engineer",
    "Full Stack Developer",
    "Python Developer",
    "Django Developer",
    "React Developer",
    "Machine Learning",
    "Portfolio",
  ],
  authors: [{ name: "Ashok D" }],
  openGraph: {
    title: "Ashok D | AI & Full Stack Developer",
    description:
      "AI & Full Stack Developer skilled in Python, Django, React and JavaScript. Building AI-powered applications and modern web solutions.",
    url: "https://harish-portfolio.vercel.app",
    siteName: "Ashok D Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashok D | AI & Full Stack Developer",
    description:
      "AI & Full Stack Developer skilled in Python, Django, React and JavaScript.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-body bg-base-900 text-ink-100 antialiased selection:bg-accent/30">
        <div className="pointer-events-none fixed inset-0 bg-grid-glow" />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
