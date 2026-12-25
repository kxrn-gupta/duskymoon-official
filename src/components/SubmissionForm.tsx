'use client';

import { useState, type FormEvent } from 'react';

export default function SubmissionForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [genre, setGenre] = useState('');
  const [links, setLinks] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');

    try {
      const res = await fetch('https://formsubmit.co/ajax/chitresh.contact@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[DuskyMoon Submission] ${genre || 'General'} — ${name}`,
          name,
          email,
          category: genre,
          links,
          message,
        }),
      });

      if (!res.ok) throw new Error('Submission failed');

      setStatus('success');
      setName('');
      setEmail('');
      setGenre('');
      setLinks('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label htmlFor="name" className="block text-[#EAEAEA] text-sm font-semibold tracking-wider uppercase mb-3">
            Your Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-[#121212] border border-[#2A2A2A] text-[#EAEAEA] px-4 py-3 focus:outline-none focus:border-[#8E8E8E] transition-colors"
            placeholder="Artist, Producer, or Author name"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-[#EAEAEA] text-sm font-semibold tracking-wider uppercase mb-3">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#121212] border border-[#2A2A2A] text-[#EAEAEA] px-4 py-3 focus:outline-none focus:border-[#8E8E8E] transition-colors"
            placeholder="your@email.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="genre" className="block text-[#EAEAEA] text-sm font-semibold tracking-wider uppercase mb-3">
          Category / Genre
        </label>
        <input
          type="text"
          id="genre"
          name="genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="w-full bg-[#121212] border border-[#2A2A2A] text-[#EAEAEA] px-4 py-3 focus:outline-none focus:border-[#8E8E8E] transition-colors"
          placeholder="Music (Hip-Hop, Lo-Fi) / Book Manuscript / Editorial Pitch"
        />
      </div>

      <div>
        <label htmlFor="links" className="block text-[#EAEAEA] text-sm font-semibold tracking-wider uppercase mb-3">
          Work / Demo Links
        </label>
        <input
          type="url"
          id="links"
          name="links"
          value={links}
          onChange={(e) => setLinks(e.target.value)}
          className="w-full bg-[#121212] border border-[#2A2A2A] text-[#EAEAEA] px-4 py-3 focus:outline-none focus:border-[#8E8E8E] transition-colors"
          placeholder="SoundCloud, Google Drive, Dropbox, Docs..."
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-[#EAEAEA] text-sm font-semibold tracking-wider uppercase mb-3">
          Message / Synopsis
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full bg-[#121212] border border-[#2A2A2A] text-[#EAEAEA] px-4 py-3 focus:outline-none focus:border-[#8E8E8E] transition-colors resize-none"
          placeholder="Tell us about yourself, your music, or your book synopsis..."
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full border border-[#EAEAEA] text-[#EAEAEA] px-8 py-4 text-sm font-semibold tracking-widest uppercase hover:bg-[#EAEAEA] hover:text-[#0A0A0A] transition-all duration-300 disabled:opacity-50"
      >
        {status === 'submitting' ? 'Sending...' : 'Submit Work'}
      </button>

      {status === 'success' && (
        <p className="text-[#EAEAEA] text-sm text-center border border-[#2A2A2A] bg-[#121212] p-4">
          Submission received! Our A&amp;R and Editorial team will review and get back to you.
        </p>
      )}

      {status === 'error' && (
        <p className="text-[#A3A3A3] text-sm text-center border border-[#2A2A2A] bg-[#121212] p-4">
          Direct form dispatch failed. Send your links directly to{' '}
          <a
            href={`mailto:chitresh.contact@gmail.com?subject=${encodeURIComponent(
              `[DuskyMoon Submission] ${genre || 'General'} — ${name}`
            )}&body=${encodeURIComponent(`Links: ${links}\n\n${message}`)}`}
            className="text-[#EAEAEA] underline underline-offset-4"
          >
            chitresh.contact@gmail.com
          </a>
          .
        </p>
      )}

      <p className="text-[#8E8E8E] text-xs text-center">
        We typically respond within 2-4 weeks. No unsolicited attachments via email.
      </p>
    </form>
  );
}
