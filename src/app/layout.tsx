import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alviontechnologies.com"),
  title: {
    default: "Appian, AI & Software Development Company | Alvion Technologies",
    template: "%s | Alvion Technologies",
  },
  description:
    "Alvion Technologies provides Appian development, AI automation, Java, React and React Native development services. Hire dedicated developers in India.",
  keywords: [
    "Hire Appian developers in India",
    "Appian development outsourcing company",
    "Appian staff augmentation services",
    "AI business process automation company",
    "Appian and AI integration services",
    "Appian development company in India",
    "Appian development company in Jaipur",
    "AI development company in India",
    "Java development company in India",
    "React JS development company in India",
    "React Native development company in India",
    "Business process automation company",
  ],
  authors: [{ name: "Alvion Technologies" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://alviontechnologies.com",
    siteName: "Alvion Technologies",
    title: "Appian, AI & Software Development Company | Alvion Technologies",
    description:
      "Alvion Technologies provides Appian development, AI automation, Java, React and React Native development services. Hire dedicated developers in India.",
    images: [
      {
        url: "/alvion-logo.jpg",
        width: 1200,
        height: 630,
        alt: "Alvion Technologies - Appian, AI & Software Development Company",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Appian, AI & Software Development Company | Alvion Technologies",
    description:
      "Alvion Technologies provides Appian development, AI automation, Java, React and React Native development services. Hire dedicated developers in India.",
    images: ["/alvion-logo.jpg"],
  },
  manifest: "/site.webmanifest",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

import Navbar from "@/components/Navbar";
import AICopilot from "@/components/AICopilot";
import JsonLd from "@/components/JsonLd";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Alvion Technologies",
  url: "https://alviontechnologies.com",
  description:
    "Alvion Technologies is a software development company based in Jaipur, India, specializing in Appian low-code development, AI-powered business automation, Java, React and React Native.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
  areaServed: ["Jaipur", "Rajasthan", "India", "United States", "United Kingdom", "Global"],
  sameAs: [
    "https://www.linkedin.com/company/alvion-technologies/",
    "https://www.instagram.com/alviontechnologies/",
  ],
  knowsAbout: [
    "Appian development services",
    "Appian staff augmentation services",
    "Appian and Java integration services",
    "Appian workflow automation for banking",
    "AI-powered business process automation",
    "Appian and AI integration services",
    "AI agent development services",
    "Intelligent document processing solutions",
    "Java and Spring Boot development",
    "React and React Native development",
    "Warehouse management software development",
    "Custom CRM and ERP development in Jaipur",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Alvion Technologies",
  url: "https://alviontechnologies.com",
  publisher: {
    "@type": "Organization",
    name: "Alvion Technologies",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        <Navbar />
        {children}
        <AICopilot />
      </body>
    </html>
  );
}
