import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://duskymoon.vercel.app/#founder",
      "name": "Karan Gupta",
      "alternateName": ["Kxrn", "Chitresh", "Chitresh Gupta"],
      "url": "https://kxrn.is-a.dev",
      "image": "https://duskymoon.vercel.app/assets/artists/kxrn.png",
      "jobTitle": "Founder, Producer & Publisher",
      "description":
        "Indian entrepreneur, music producer, systems developer, and founder of Gupta Ventures, DuskyMoon Productions, and NOIRWEAR.",
      "worksFor": {
        "@id": "https://duskymoon.vercel.app/#parent-organization"
      },
      "sameAs": [
        "https://kxrn.is-a.dev",
        "https://www.wikidata.org/wiki/Q141046426",
        "https://musicbrainz.org/artist/efbc6b4f-363b-4bbd-a5db-f4d4e8817607",
        "https://www.discogs.com/artist/18300963-kxrn-gupta",
        "https://www.linkedin.com/in/karanguptadev/",
        "https://github.com/kxrn-gupta",
        "https://www.instagram.com/kxrn_gupta/",
        "https://open.spotify.com/artist/57sDiEfeHnIZX2g7gvPBR2"
      ]
    },
    {
      "@type": "MusicGroup",
      "@id": "https://duskymoon.vercel.app/#kxrn",
      "name": "Kxrn",
      "alternateName": "Karan Gupta",
      "url": "https://duskymoon.vercel.app/roster",
      "image": "https://duskymoon.vercel.app/assets/artists/kxrn.png",
      "description": "Indian independent music producer and founder of DuskyMoon Productions.",
      "sameAs": [
        "https://open.spotify.com/artist/57sDiEfeHnIZX2g7gvPBR2",
        "https://music.apple.com/gb/artist/kxrn-gupta/1816229675",
        "https://www.jiosaavn.com/artist/kxrn-gupta-albums/GbtJg1xW7vY_",
        "https://musicbrainz.org/artist/efbc6b4f-363b-4bbd-a5db-f4d4e8817607",
        "https://www.instagram.com/kxrn_gupta/"
      ]
    },
    {
      "@type": "Organization",
      "@id": "https://duskymoon.vercel.app/#parent-organization",
      "name": "Gupta Ventures",
      "legalName": "GUPTA VENTURES",
      "url": "https://www.crunchbase.com/organization/gupta-ventures",
      "founder": {
        "@id": "https://duskymoon.vercel.app/#founder"
      },
      "subOrganization": [
        {
          "@id": "https://duskymoon.vercel.app/#organization"
        },
        {
          "@type": "Organization",
          "name": "NOIRWEAR",
          "url": "https://noirwear.in"
        }
      ],
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "New Delhi",
        "addressRegion": "Delhi",
        "postalCode": "110085",
        "addressCountry": "IN"
      },
      "sameAs": [
        "https://www.wikidata.org/wiki/Q141645844",
        "https://www.crunchbase.com/organization/gupta-ventures",
        "https://ceoinsider.com/company/gupta-ventures",
        "https://noirwear.in"
      ]
    },
    {
      "@type": "Organization",
      "@id": "https://duskymoon.vercel.app/#organization",
      "name": "DuskyMoon Productions",
      "alternateName": "DuskyMoon",
      "url": "https://duskymoon.vercel.app",
      "description":
        "Independent record label, book publishing imprint, and editorial house under Gupta Ventures. Producing original music (Roothi Radhe, Sapne), books (Kuch Khas Baatein), and creative articles out of New Delhi, India.",
      "parentOrganization": {
        "@id": "https://duskymoon.vercel.app/#parent-organization"
      },
      "founder": {
        "@id": "https://duskymoon.vercel.app/#founder"
      },
      "sameAs": [
        "https://www.wikidata.org/wiki/Q141645806",
        "https://www.discogs.com/label/4714698-duskymoon-productions",
        "https://www.instagram.com/duskymoonproductions",
        "https://www.youtube.com/@DUSKYMOON_PRODUCTIONS"
      ],
      "knowsAbout": [
        "Music Production",
        "Independent Record Label",
        "Book Publishing",
        "ISBN Commercial Publishing",
        "Editorial Articles",
        "Audio Engineering"
      ],
      "location": {
        "@type": "Place",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "New Delhi",
          "addressRegion": "Delhi",
          "postalCode": "110085",
          "addressCountry": "IN"
        }
      },
      "member": [
        {
          "@type": "Person",
          "name": "Karan Gupta",
          "alternateName": "Kxrn",
          "jobTitle": "Founder, Producer & Author"
        },
        {
          "@type": "Person",
          "name": "Ankit",
          "jobTitle": "Artist & Vocalist",
          "sameAs": ["https://www.instagram.com/ankiisinghh/"]
        },
        {
          "@type": "Person",
          "name": "Aman",
          "jobTitle": "Guitarist & Musician"
        }
      ]
    },
    {
      "@type": "MusicRecording",
      "@id": "https://duskymoon.vercel.app/#roothi-radhe",
      "name": "Roothi Radhe",
      "byArtist": [
        { "@id": "https://duskymoon.vercel.app/#kxrn" },
        { "@type": "Person", "name": "Ankit" }
      ],
      "datePublished": "2026-10-11",
      "inLanguage": "hi",
      "genre": ["Devotional Lo-Fi", "Indian Pop"],
      "recordLabel": {
        "@id": "https://duskymoon.vercel.app/#organization"
      },
      "sameAs": [
        "https://www.wikidata.org/wiki/Q141696296",
        "https://musicbrainz.org/release/020c9815-dc1d-40c4-8efa-7918a233fdf6",
        "https://www.jiosaavn.com/song/roothi-radhe/Fz9dQw1kAQo",
        "https://www.shazam.com/song/6822673563/roothi-radhe-feat-ankit"
      ]
    },
    {
      "@type": "MusicRecording",
      "@id": "https://duskymoon.vercel.app/#sapne",
      "name": "Sapne",
      "byArtist": [
        { "@id": "https://duskymoon.vercel.app/#kxrn" },
        { "@type": "Person", "name": "Ankit" }
      ],
      "isrcCode": "GX3HH2533033",
      "datePublished": "2026-08-01",
      "recordLabel": {
        "@id": "https://duskymoon.vercel.app/#organization"
      },
      "sameAs": [
        "https://open.spotify.com/track/01zlbkclGL6OlMpekdfBZD",
        "https://musicbrainz.org/release/c40c9e19-76a6-476c-a7bf-edf09857e302",
        "https://www.discogs.com/release/38490732",
        "https://www.jiosaavn.com/song/sapne/F11cfxJ0Y0A"
      ]
    },
    {
      "@type": "Book",
      "@id": "https://duskymoon.vercel.app/publishing#kuch-khas-baatein",
      "name": "Kuch Khas Baatein: Ek Safar Ehsaas Ka",
      "isbn": "978-81-66172-83-0",
      "datePublished": "2026-11-27",
      "numberOfPages": 58,
      "bookFormat": "https://schema.org/Paperback",
      "author": {
        "@id": "https://duskymoon.vercel.app/#founder"
      },
      "publisher": {
        "@id": "https://duskymoon.vercel.app/#organization"
      },
      "genre": ["Hindustani Poetry", "Nazm", "Spoken Word"],
      "image": "https://duskymoon.vercel.app/assets/books/kuch-khas-baatein.jpg",
      "sameAs": [
        "https://www.amazon.in/dp/B0HTKFJF8W",
        "https://amzn.in/d/0fKrxr0a",
        "https://openlibrary.org/works/OL46718887W",
        "https://www.wikidata.org/wiki/Q142387925",
        "https://www.wikidata.org/wiki/Q142387992"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://duskymoon.vercel.app/#website",
      "url": "https://duskymoon.vercel.app",
      "name": "DuskyMoon Productions",
      "description": "Independent Record Label, Book Publishing Imprint & Editorial House by Gupta Ventures.",
      "publisher": {
        "@id": "https://duskymoon.vercel.app/#organization"
      },
      "inLanguage": "en-IN"
    }
  ]
};

export const metadata: Metadata = {
  title: {
    template: "%s | DuskyMoon Productions",
    default: "DuskyMoon Productions — Music Label, Book Publisher & Creative House",
  },
  description:
    "DuskyMoon Productions is the creative and publishing division of Gupta Ventures (New Delhi, India) — producing independent music (Roothi Radhe, Sapne), books (Kuch Khas Baatein), and editorial articles.",
  keywords: [
    "DuskyMoon Productions",
    "DuskyMoon Publishing",
    "Gupta Ventures",
    "Karan Gupta",
    "Kxrn",
    "Chitresh",
    "Roothi Radhe",
    "Kuch Khas Baatein",
    "Sapne Kxrn",
    "Independent Record Label India",
    "Book Publisher New Delhi",
    "ISBN Publisher India",
  ],
  authors: [{ name: "Karan Gupta (Kxrn)", url: "https://kxrn.is-a.dev" }],
  creator: "DuskyMoon Productions",
  publisher: "Gupta Ventures",
  alternates: {
    canonical: "https://duskymoon.vercel.app",
  },
  openGraph: {
    title: "DuskyMoon Productions — Music, Books & Editorial",
    description:
      "The creative & publishing division of Gupta Ventures. Releases include 'Roothi Radhe', 'Sapne', and the book 'Kuch Khas Baatein: Ek Safar Ehsaas Ka'.",
    url: "https://duskymoon.vercel.app",
    siteName: "DuskyMoon Productions",
    locale: "en_IN",
    images: [
      {
        url: "/assets/og-image-duskymoon.jpg",
        width: 1200,
        height: 630,
        alt: "DuskyMoon Productions — Music, Books & Editorial",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DuskyMoon Productions — Music, Books & Editorial",
    description:
      "Creative & publishing division of Gupta Ventures. Independent music (Roothi Radhe, Sapne), books (Kuch Khas Baatein), and editorial out of New Delhi.",
    creator: "@kxrn_gupta",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://duskymoon.vercel.app"),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#0A0A0A] text-[#EAEAEA]">
        <SmoothScroll>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
