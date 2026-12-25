import { Englebert, Quicksand, Rubik, Corinthia } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { profile } from "@/data/profile";
import { Analytics } from "@vercel/analytics/next";

const englebert = Englebert({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-englebert",
  display: "swap",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rubik",
  display: "swap",
});

const corinthia = Corinthia({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-corinthia",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  verification: {
    other: {
      "msvalidate.01": "5696078081F22AC84E865177765E16E4",
    },
  },


  description: profile.summary,
  keywords: [
    "Abdullah Akram",
    "Mid-Level Software Engineer",
    "Node.js Developer",
    "Python Developer",
    "Next.js Portfolio",
    "Cloud Computing",
    "Microsoft Azure",
    "DevOps Engineer",
  ],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: profile.siteUrl,
    siteName: profile.name,
    title: `${profile.name} — ${profile.role}`,
    description: profile.summary,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: profile.siteUrl,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    jobTitle: profile.role,
    description: profile.summary,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.education.institution,
    },
    sameAs: [
      profile.socials.github,
      profile.socials.linkedin,
      profile.socials.youtube,
      profile.socials.instagram,
      profile.socials.tiktok,
      profile.socials.snapchat,
      profile.socials.linktree,
    ],
  };

  return (
    <html
      lang="en"
      className={`${englebert.variable} ${quicksand.variable} ${rubik.variable} ${corinthia.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-canvas text-ink antialiased selection:bg-accent selection:text-surface-elevated">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}