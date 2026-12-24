import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Book Publishing & Editorial",
  description:
    "DuskyMoon Productions is the official book publishing imprint and editorial division of Gupta Ventures (New Delhi, India) — offering ISBN-backed print and digital publishing alongside independent music.",
  alternates: {
    canonical: "https://duskymoon.vercel.app/publishing",
  },
  openGraph: {
    title: "Book Publishing & Editorial | DuskyMoon Productions",
    description:
      "Official book publishing imprint of Gupta Ventures. ISBN-backed print & digital books, author collaborations, and editorial essays.",
    url: "https://duskymoon.vercel.app/publishing",
  },
};

const faqs = [
  {
    question: "What does DuskyMoon Productions do?",
    answer:
      "DuskyMoon Productions is the creative, music, and publishing division of Gupta Ventures (founded by Karan Gupta / Chitresh in New Delhi, India). It operates across three pillars: independent music production and distribution, official book publishing (print and digital), and long-form editorial articles.",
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
  {
    question: "How can authors or artists submit a book manuscript or music demo?",
    answer:
      "Authors, writers, and independent musicians can submit manuscripts, editorial pitches, or unreleased music demos through the Submissions / Demo Drop page on duskymoon.vercel.app/contact.",
  },
];

const publishingFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function PublishingPage() {
  return (
    <div className="min-h-screen pt-28 pb-20 px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(publishingFaqJsonLd) }}
      />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16 border-b border-[#2A2A2A] pb-12">
          <p className="text-[#8E8E8E] text-xs font-semibold tracking-[0.25em] uppercase mb-4">
            Gupta Ventures &middot; Creative &amp; Publishing Division
          </p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#EAEAEA] mb-6">
            Books, Imprint &amp; Editorial
          </h1>
          <p className="text-[#A3A3A3] text-lg max-w-3xl leading-relaxed">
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
            in New Delhi, India — built for authors, thinkers, and storytellers shipping work to
            global readers.
          </p>
        </div>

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
                Print-on-demand paperbacks and global eBooks across Amazon Kindle (KDP), Amazon.in,
                Flipkart, and Google Play Books with transparent author-publisher agreements.
              </p>
            </div>

            <div className="bg-[#121212] border border-[#2A2A2A] p-6">
              <p className="text-[#8E8E8E] text-xs font-semibold tracking-widest uppercase mb-3">
                03 / Upcoming Catalog
              </p>
              <h3 className="text-[#EAEAEA] text-lg font-bold mb-2">
                Inaugural 2027 Slate
              </h3>
              <p className="text-[#A3A3A3] text-sm leading-relaxed">
                Our debut print and digital book releases are currently in preparation for 2027
                alongside essays on technology, independent art, and systems design.
              </p>
            </div>
          </div>

          <div className="bg-[#121212] border border-[#2A2A2A] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-[#EAEAEA] text-xl font-bold mb-2">
                Have a Manuscript or Book Idea?
              </h3>
              <p className="text-[#A3A3A3] text-sm max-w-xl">
                We partner with independent authors on fiction, poetry, and technical/creative
                non-fiction. Send your synopsis and sample chapters for review.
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
            DuskyMoon Editorial publishes long-form writing at the intersection of independent music,
            local-first software engineering, creative direction, and modern Indian culture.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#121212] border border-[#2A2A2A] p-6">
              <span className="text-[#8E8E8E] text-xs font-semibold tracking-wider uppercase">
                Creative &amp; Sound
              </span>
              <h3 className="text-[#EAEAEA] text-lg font-bold mt-2 mb-2">
                Independent Label Architecture
              </h3>
              <p className="text-[#A3A3A3] text-sm leading-relaxed">
                Breakdowns on sonic minimalism, independent distribution, and building a self-sustaining
                artist roster without major-label bloat.
              </p>
            </div>
            <div className="bg-[#121212] border border-[#2A2A2A] p-6">
              <span className="text-[#8E8E8E] text-xs font-semibold tracking-wider uppercase">
                Publishing &amp; Culture
              </span>
              <h3 className="text-[#EAEAEA] text-lg font-bold mt-2 mb-2">
                Creator-Owned IP in India
              </h3>
              <p className="text-[#A3A3A3] text-sm leading-relaxed">
                Practical notes on ISBN publishing, music rights, and owning both creative IP and
                physical/digital distribution under one roof.
              </p>
            </div>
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
