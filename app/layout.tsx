import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Aniket Andre | Computer Science Engineering Student & Data Scientist",
  description:
    "Aniket Andre is a Computer Science Engineering student specializing in Data Science. Explore his AI/ML projects, open-source contributions, technical blogs and portfolio.",
  verification: { google: "EU5-bjiX0vEE3EvpvsmT-p3mIw1ksG874HicEYoqwKw" },
  openGraph: {
    title: "Aniket Andre | Data Science & AI Engineer",
    description:
      "Portfolio of Aniket Andre: AI/ML projects, open-source work and technical blogs.",
    url: "https://aniketandre.vercel.app",
    siteName: "Aniket Andre",
    type: "website",
  },
  alternates: { canonical: "https://aniketandre.vercel.app" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Apply theme before paint to avoid flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t='dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`,
          }}
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
