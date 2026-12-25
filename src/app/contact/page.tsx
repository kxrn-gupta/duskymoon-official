import type { Metadata } from 'next';
import SubmissionForm from '@/components/SubmissionForm';

export const metadata: Metadata = {
  title: "Submissions & Demo Drop",
  description:
    "Submit unreleased music demos, book manuscripts, or editorial pitches to DuskyMoon Productions (Creative & Publishing Division of Gupta Ventures).",
  alternates: {
    canonical: "https://duskymoon.vercel.app/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-10 sm:mb-16">
          <p className="text-[#8E8E8E] text-xs font-semibold tracking-[0.25em] uppercase mb-3">
            Music &middot; Books &middot; Editorial
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#EAEAEA] mb-4">
            Submissions
          </h1>
          <p className="text-[#A3A3A3] text-base sm:text-lg max-w-2xl">
            Got an unreleased track, a book manuscript for our ISBN imprint, or an editorial pitch? Send us your best work — we review every submission.
          </p>
        </div>

        <SubmissionForm />
      </div>
    </div>
  );
}
