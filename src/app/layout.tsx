import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Sidebar from "@/components/sidebar";

const SITE_URL = "https://its-mrinank.com";
const SITE_NAME = "Mrinank Bhowmick";
const TITLE = "Mrinank Bhowmick | Software Developer & Engineer";
const DESCRIPTION =
  "Portfolio of Mrinank Bhowmick, a full-stack web, AI systems, and data engineer building web apps, AI agents, and data pipelines with Next.js, Cloudflare, and Python.";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Mrinank Bhowmick",
  },
  description: DESCRIPTION,
  keywords: [
    "Mrinank Bhowmick",
    "Mrinank",
    "software developer",
    "AI engineer",
    "full stack developer",
    "Next.js developer",
    "portfolio",
    "open source",
    "Cloudflare Workers",
    "KIIT",
  ],
  authors: [{ name: "Mrinank Bhowmick", url: SITE_URL }],
  creator: "Mrinank Bhowmick",
  publisher: "Mrinank Bhowmick",
  category: "technology",
  alternates: {
    canonical: "/",
    types: {
      "text/plain": "/llm.txt",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: `${SITE_NAME} Portfolio`,
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Mrinank Bhowmick - Software Developer & Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@mrinank110",
    creator: "@mrinank110",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og.jpg",
        alt: "Mrinank Bhowmick - Software Developer & Engineer",
      },
    ],
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
    shortcut: "/favicon.ico",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Mrinank Bhowmick",
      url: SITE_URL,
      image: `${SITE_URL}/og.jpg`,
      jobTitle: "Software Developer & Engineer",
      description: DESCRIPTION,
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Kalinga Institute of Industrial Technology (KIIT)",
        sameAs: "https://kiit.ac.in",
      },
      worksFor: {
        "@type": "Organization",
        name: "Accenture",
      },
      knowsAbout: [
        "Software Development",
        "Full-Stack Web Development",
        "Artificial Intelligence",
        "AI Agents",
        "TypeScript",
        "Python",
        "Next.js",
        "Cloudflare Workers",
        "Google Cloud Platform",
        "Data Engineering",
      ],
      sameAs: [
        "https://www.linkedin.com/in/mrinank-bhowmick/",
        "https://github.com/Mrinank-Bhowmick/",
        "https://x.com/mrinank110",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${SITE_NAME} - Portfolio`,
      description: DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

// Force static generation
export const dynamic = "force-static";
export const revalidate = false;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} font-[family-name:var(--font-geist-sans)] antialiased text-white`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-gold-500 focus:px-4 focus:py-2 focus:font-semibold focus:text-black"
        >
          Skip to content
        </a>
        <div className="flex flex-col md:flex-row">
          <div className="hidden md:block">
            <Sidebar />
          </div>
          {children}
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
