import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Book Publishing & Editorial — Kuch Khas Baatein",
  description:
    "DuskyMoon Productions is the official book publishing imprint of Gupta Ventures (New Delhi, India) — publisher of 'Kuch Khas Baatein: Ek Safar Ehsaas Ka' by Kxrn, ISBN-backed books, and editorial essays.",
  alternates: {
    canonical: "https://duskymoon.vercel.app/publishing",
  },
  openGraph: {
    title: "Book Publishing & Editorial | DuskyMoon Productions",
    description:
      "Official book publishing imprint of Gupta Ventures. Featuring 'Kuch Khas Baatein: Ek Safar Ehsaas Ka' by Kxrn alongside ISBN print & digital publishing.",
    url: "https://duskymoon.vercel.app/publishing",
  },
};

const faqs = [
  {
    question: "What does DuskyMoon Productions do?",
    answer:
      "DuskyMoon Productions is the creative, music, and publishing division of Gupta Ventures (founded by Karan Gupta / Chitresh in New Delhi, India). It operates across three pillars: independent music production (including 'Roothi Radhe' and 'Sapne'), official book publishing (including 'Kuch Khas Baatein: Ek Safar Ehsaas Ka'), and long-form editorial articles.",
  },
  {
    question: "What is 'Kuch Khas Baatein' by Kxrn?",
    answer:
      "'Kuch Khas Baatein: Ek Safar Ehsaas Ka' is a Hindustani poetry, nazm, and spoken-word book written by Kxrn (Karan Gupta) and published under DuskyMoon Productions (A Gupta Ventures Enterprise). From the streets and metro of New Delhi to the quiet ghats of Banaras, it captures unspoken emotions, poetry, and resilience.",
  },
  {
    question: "Who is the parent company behind DuskyMoon Productions?",
    answer:
      "DuskyMoon Productions operates under Gupta Ventures, an Indian sole proprietorship (Udyam & GST registered in New Delhi, India) founded by Karan Gupta (Chitresh). Gupta Ventures also operates the D2C streetwear label NOIRWEAR (noirwear.in).",
  },
  {
    question: "Does DuskyMoon Productions publish books with an official ISBN?",
    answer:
      "Yes. Gupta Ventures has applied for Commercial Publisher registration with the Raja Rammohun Roy National Agency for ISBN (Ministry of Education, Government of India) with DuskyMoon Productions registered as its official Publishing Imprint for print and digital books.",
  },
];

const publishingJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Book",
      "@id": "https://duskymoon.vercel.app/publishing#kuch-khas-baatein",
      "name": "Kuch Khas Baatein: Ek Safar Ehsaas Ka",
      "alternateName": "Kuch Khas Baatein",
      "author": {
        "@type": "Person",
        "name": "Karan Gupta",
        "alternateName": "Kxrn",
        "url": "https://kxrn.is-a.dev"
      },
      "publisher": {
        "@type": "Organization",
        "name": "DuskyMoon Productions",
        "parentOrganization": {
          "@type": "Organization",
          "name": "Gupta Ventures"
        }
      },
      "genre": ["Hindustani Poetry", "Nazm", "Spoken Word"],
      "inLanguage": ["hi", "en"],
      "isbn": "978-81-66172-83-0",
      "datePublished": "2026-11-27",
      "numberOfPages": 58,
      "bookFormat": "https://schema.org/Paperback",
      "image": "https://duskymoon.vercel.app/assets/books/kuch-khas-baatein.jpg",
      "offers": {
        "@type": "Offer",
        "price": "249",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock",
        "url": "https://www.amazon.in/dp/B0HTKFJF8W"
      },
      "sameAs": [
        "https://www.amazon.in/dp/B0HTKFJF8W",
        "https://amzn.in/d/0fKrxr0a",
        "https://openlibrary.org/works/OL46718887W",
        "https://www.wikidata.org/wiki/Q142387925",
        "https://www.wikidata.org/wiki/Q142387992"
      ],
      "description":
        "From the streets and metro of New Delhi to the quiet ghats of Banaras, 'Kuch Khas Baatein: Ek Safar Ehsaas Ka' is a collection of Hindustani poetry, nazm, and spoken word by Kxrn."
    },
    {
      "@type": "FAQPage",
      "mainEntity": faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer,
        },
      })),
    }
  ],
};

export default function PublishingPage() {
  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(publishingJsonLd) }}
      />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-12 sm:mb-16 border-b border-[#2A2A2A] pb-10 sm:pb-12">
          <p className="text-[#8E8E8E] text-xs font-semibold tracking-[0.25em] uppercase mb-4">
            Gupta Ventures &middot; Creative &amp; Publishing Division
          </p>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#EAEAEA] mb-5 sm:mb-6">
            Books, Imprint &amp; Editorial
          </h1>
          <p className="text-[#A3A3A3] text-base sm:text-lg max-w-3xl leading-relaxed">
            Beyond independent music, DuskyMoon Productions serves as the official book publishing
            imprint and editorial house of{" "}
            <a
              href="https://www.crunchbase.com/organization/gupta-ventures"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#EAEAEA] underline underline-offset-4 hover:text-[#A3A3A3]"
            >
              Gupta Ventures
            </a>{" "}
            in New Delhi, India — built for authors, poets, and storytellers shipping work to
            global readers.
          </p>
        </div>

        {/* Featured Book: Kuch Khas Baatein */}
        <section className="mb-16 sm:mb-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#EAEAEA]">
              Featured Title
            </h2>
            <span className="inline-block w-fit border border-[#2A2A2A] bg-[#121212] text-[#A3A3A3] px-3 py-1 text-[11px] sm:text-xs font-semibold tracking-wider uppercase">
              Hindustani Poetry &middot; Nazm &middot; Spoken Word
            </span>
          </div>

          <div className="bg-[#121212] border border-[#2A2A2A] p-5 sm:p-8 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="md:col-span-4">
              <div className="max-w-[240px] sm:max-w-[280px] md:max-w-none mx-auto aspect-[2/3] overflow-hidden bg-[#0A0A0A] border border-[#2A2A2A] shadow-2xl">
                <img
                  src="/assets/books/kuch-khas-baatein.jpg"
                  alt="Kuch Khas Baatein: Ek Safar Ehsaas Ka by Kxrn"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-8 space-y-4">
              <p className="text-[#8E8E8E] text-xs font-semibold tracking-widest uppercase">
                By Kxrn (Karan Gupta) &middot; DuskyMoon Productions
              </p>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#EAEAEA]">
                Kuch Khas Baatein
              </h3>
              <p className="text-[#A3A3A3] text-sm sm:text-base italic">
                Ek Safar Ehsaas Ka
              </p>
              <blockquote className="border-l-2 border-[#2A2A2A] pl-4 text-[#A3A3A3] text-sm italic">
                &ldquo;The best time to meet yourself, is when everyone else leaves the room.&rdquo;
              </blockquote>
              <p className="text-[#A3A3A3] text-sm leading-relaxed">
                New Delhi ki sadkon aur metro se lekar Banaras ke shaant ghaton tak,{" "}
                <strong className="text-[#EAEAEA]">Kuch Khas Baatein</strong> unhi dabi hue
                ehsaason, tapri ki thandi hoti chai aur khamosh kamron ki dastan hai jahan ek ladke
                ne apne toote hue tukdon ko samet kar lafzon, sangeet aur khuddari ka roop diya. Har
                nazm ek sacchi kahani hai — jo dabe hue dard ko sehla sake, aur tanhaiyon me ek naya
                chirag jala sake.
              </p>
              <div className="pt-2 flex flex-wrap gap-2 sm:gap-3 text-[11px] sm:text-xs text-[#8E8E8E] uppercase tracking-wider">
                <span className="border border-[#2A2A2A] px-2.5 sm:px-3 py-1">ISBN-13: 978-81-66172-83-0</span>
                <span className="border border-[#2A2A2A] px-2.5 sm:px-3 py-1">ISBN-10: 8166172836</span>
                <span className="border border-[#2A2A2A] px-2.5 sm:px-3 py-1">58 Pages &middot; Paperback &middot; &#8377;249</span>
                <span className="border border-[#2A2A2A] px-2.5 sm:px-3 py-1">Published: Nov 27, 2026</span>
              </div>
              <div className="pt-4 flex flex-col sm:flex-row flex-wrap gap-3">
                <a
                  href="https://www.amazon.in/dp/B0HTKFJF8W"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto text-center bg-[#EAEAEA] text-[#0A0A0A] px-6 py-3 text-xs font-semibold tracking-widest uppercase hover:bg-[#A3A3A3] transition-colors"
                >
                  Buy on Amazon
                </a>
                <a
                  href="https://openlibrary.org/works/OL46718887W"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto text-center border border-[#2A2A2A] text-[#EAEAEA] px-5 py-3 text-xs font-semibold tracking-widest uppercase hover:border-[#EAEAEA] transition-colors"
                >
                  Open Library
                </a>
                <a
                  href="https://www.wikidata.org/wiki/Q142387925"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto text-center border border-[#2A2A2A] text-[#A3A3A3] px-5 py-3 text-xs font-semibold tracking-widest uppercase hover:border-[#EAEAEA] hover:text-[#EAEAEA] transition-colors"
                >
                  Wikidata
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Book Publishing Imprint */}
        <section className="mb-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#EAEAEA]">
              Book Publishing Imprint
            </h2>
            <span className="inline-block border border-[#2A2A2A] bg-[#121212] text-[#A3A3A3] px-3 py-1 text-xs font-semibold tracking-wider uppercase">
              ISBN Commercial Imprint &middot; Gupta Ventures
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-[#121212] border border-[#2A2A2A] p-6">
              <p className="text-[#8E8E8E] text-xs font-semibold tracking-widest uppercase mb-3">
                01 / Official ISBN
              </p>
              <h3 className="text-[#EAEAEA] text-lg font-bold mb-2">
                Registered Imprint
              </h3>
              <p className="text-[#A3A3A3] text-sm leading-relaxed">
                Publishing under the official <strong className="text-[#EAEAEA]">DuskyMoon Productions</strong>{" "}
                imprint backed by parent entity <strong className="text-[#EAEAEA]">Gupta Ventures</strong>{" "}
                (Commercial Publisher application submitted with RRRNA, Govt. of India).
              </p>
            </div>

            <div className="bg-[#121212] border border-[#2A2A2A] p-6">
              <p className="text-[#8E8E8E] text-xs font-semibold tracking-widest uppercase mb-3">
                02 / Distribution
              </p>
              <h3 className="text-[#EAEAEA] text-lg font-bold mb-2">
                India &amp; Global Print/Digital
              </h3>
              <p className="text-[#A3A3A3] text-sm leading-relaxed">
                Print-on-demand paperbacks and global eBooks across Pothi.com, Amazon Kindle (KDP),
                Amazon.in, Flipkart, and Google Play Books with transparent author agreements.
              </p>
            </div>

            <div className="bg-[#121212] border border-[#2A2A2A] p-6">
              <p className="text-[#8E8E8E] text-xs font-semibold tracking-widest uppercase mb-3">
                03 / Author Slate
              </p>
              <h3 className="text-[#EAEAEA] text-lg font-bold mb-2">
                Poetry, Fiction &amp; Essays
              </h3>
              <p className="text-[#A3A3A3] text-sm leading-relaxed">
                Supporting independent writers across Hindustani poetry, contemporary fiction, and
                technical/creative non-fiction under one unified house.
              </p>
            </div>
          </div>

          <div className="bg-[#121212] border border-[#2A2A2A] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-[#EAEAEA] text-xl font-bold mb-2">
                Have a Manuscript or Book Idea?
              </h3>
              <p className="text-[#A3A3A3] text-sm max-w-xl">
                We partner with independent authors on poetry, fiction, and non-fiction. Send your
                synopsis and sample chapters for review.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 border border-[#EAEAEA] text-[#EAEAEA] px-6 py-3 text-xs font-semibold tracking-widest uppercase hover:bg-[#EAEAEA] hover:text-[#0A0A0A] transition-all duration-300"
            >
              Submit Manuscript
            </Link>
          </div>
        </section>

        {/* Editorial & Articles */}
        <section className="mb-20">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#EAEAEA] mb-4">
            Articles &amp; Editorial
          </h2>
          <p className="text-[#A3A3A3] text-base max-w-2xl mb-8 leading-relaxed">
            Published essays, engineering deep-dives, and founder features by Karan Gupta (Kxrn)
            across HackerNoon, DEV.to, Medium, and CoderLegion.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="https://hackernoon.com/behind-the-code-how-a-19-year-old-music-producer-builds-zero-cost-ai-systems"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#121212] border border-[#2A2A2A] p-6 hover:border-[#8E8E8E] transition-colors block"
            >
              <span className="text-[#8E8E8E] text-xs font-semibold tracking-wider uppercase">
                HackerNoon Feature
              </span>
              <h3 className="text-[#EAEAEA] text-lg font-bold mt-2 mb-2">
                Behind the Code: How a 19-Year-Old Music Producer Builds Zero-Cost AI Systems
              </h3>
              <p className="text-[#A3A3A3] text-sm leading-relaxed">
                Bridging independent music production at DuskyMoon with local-first software architecture.
              </p>
            </a>

            <a
              href="https://coderlegion.com/27523/building-zero-cost-multi-agent-orchestrators-local-assistants-journey-with-swarmforge"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#121212] border border-[#2A2A2A] p-6 hover:border-[#8E8E8E] transition-colors block"
            >
              <span className="text-[#8E8E8E] text-xs font-semibold tracking-wider uppercase">
                CoderLegion &middot; Systems
              </span>
              <h3 className="text-[#EAEAEA] text-lg font-bold mt-2 mb-2">
                Building Zero-Cost Multi-Agent Orchestrators: Journey with SwarmForge
              </h3>
              <p className="text-[#A3A3A3] text-sm leading-relaxed">
                Engineering local-first multi-agent orchestration without burning cloud credits.
              </p>
            </a>

            <a
              href="https://dev.to/karan5028ji/how-to-build-certify-an-autonomous-ai-agent-in-45-minutes-for-free-microsoft-copilot-studio-52pf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#121212] border border-[#2A2A2A] p-6 hover:border-[#8E8E8E] transition-colors block"
            >
              <span className="text-[#8E8E8E] text-xs font-semibold tracking-wider uppercase">
                DEV.to &middot; Technical Guide
              </span>
              <h3 className="text-[#EAEAEA] text-lg font-bold mt-2 mb-2">
                How to Build &amp; Certify an Autonomous AI Agent in 45 Minutes for Free
              </h3>
              <p className="text-[#A3A3A3] text-sm leading-relaxed">
                Step-by-step walkthrough on Microsoft Copilot Studio and Applied Skills certification.
              </p>
            </a>

            <a
              href="https://medium.com/@karan5028ji/why-90-of-ai-chatbots-fail-in-production-and-how-enterprise-autonomous-agents-actually-work-542ba2dcca48"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#121212] border border-[#2A2A2A] p-6 hover:border-[#8E8E8E] transition-colors block"
            >
              <span className="text-[#8E8E8E] text-xs font-semibold tracking-wider uppercase">
                Medium &middot; Architecture
              </span>
              <h3 className="text-[#EAEAEA] text-lg font-bold mt-2 mb-2">
                Why 90% of AI Chatbots Fail in Production
              </h3>
              <p className="text-[#A3A3A3] text-sm leading-relaxed">
                How deterministic guardrails and structured tool routing power real enterprise agents.
              </p>
            </a>
          </div>
        </section>

        {/* AEO FAQ Section */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#EAEAEA] mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="bg-[#121212] border border-[#2A2A2A] p-6"
              >
                <h3 className="text-[#EAEAEA] text-base font-semibold mb-2">
                  {faq.question}
                </h3>
                <p className="text-[#A3A3A3] text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
