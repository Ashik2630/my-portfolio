import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import ScrollProgress from "@/components/ScrollProgress";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Ashikur Rahman | Frontend Developer",
  description: "Personal portfolio of Ashikur Rahman, a Frontend Developer based in Bangladesh.",
  openGraph: {
    title: "Ashikur Rahman | Frontend Developer",
    description: "Portfolio of Ashikur Rahman. Built 6+ deployed apps with React, Next.js, and REST APIs.",
    url: "https://ashikur-portfolio.vercel.app", 
    siteName: "Ashikur Rahman Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashikur Rahman | Frontend Developer",
    description: "Portfolio of Ashikur Rahman. Built 6+ deployed apps with React, Next.js, and REST APIs.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Ashikur Rahman",
              jobTitle: "Frontend Developer",
              url: "https://ashikur-portfolio.vercel.app",
              sameAs: [
                "https://github.com/Ashik2630",
                "https://www.linkedin.com/in/ashikur35/"
              ]
            })
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-primary selection:text-white`}>
        <Preloader />
        <ScrollProgress />
        <CustomCursor />
        <div className="noise-overlay" aria-hidden="true" />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
