import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#2A2A2A] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
          <div>
            <h3 className="text-[#EAEAEA] text-lg font-bold tracking-[0.2em] uppercase mb-4">
              DuskyMoon
            </h3>
            <p className="text-[#A3A3A3] text-sm leading-relaxed max-w-xs">
              Independent record label, official book publishing imprint, and editorial house. A creative division of Gupta Ventures (New Delhi, India).
            </p>
          </div>
          <div>
            <h4 className="text-[#EAEAEA] text-xs font-semibold tracking-[0.2em] uppercase mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/roster" className="text-[#A3A3A3] hover:text-[#EAEAEA] transition-colors text-sm">
                  Artist Roster
                </Link>
              </li>
              <li>
                <Link href="/releases" className="text-[#A3A3A3] hover:text-[#EAEAEA] transition-colors text-sm">
                  Releases
                </Link>
              </li>
              <li>
                <Link href="/publishing" className="text-[#A3A3A3] hover:text-[#EAEAEA] transition-colors text-sm">
                  Book Publishing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#A3A3A3] hover:text-[#EAEAEA] transition-colors text-sm">
                  Submissions
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-[#EAEAEA] text-xs font-semibold tracking-[0.2em] uppercase mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="https://open.spotify.com/artist/57sDiEfeHnIZX2g7gvPBR2" target="_blank" rel="noopener noreferrer" className="text-[#A3A3A3] hover:text-[#EAEAEA] transition-colors text-sm">
                  Spotify
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/duskymoonproductions" target="_blank" rel="noopener noreferrer" className="text-[#A3A3A3] hover:text-[#EAEAEA] transition-colors text-sm">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/@DUSKYMOON_PRODUCTIONS" target="_blank" rel="noopener noreferrer" className="text-[#A3A3A3] hover:text-[#EAEAEA] transition-colors text-sm">
                  YouTube
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-[#EAEAEA] text-xs font-semibold tracking-[0.2em] uppercase mb-4">
              Ecosystem
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="https://www.crunchbase.com/organization/gupta-ventures" target="_blank" rel="noopener noreferrer" className="text-[#A3A3A3] hover:text-[#EAEAEA] transition-colors text-sm">
                  Gupta Ventures (Parent)
                </a>
              </li>
              <li>
                <a href="https://noirwear.in" target="_blank" rel="noopener noreferrer" className="text-[#A3A3A3] hover:text-[#EAEAEA] transition-colors text-sm">
                  NOIRWEAR (Apparel)
                </a>
              </li>
              <li>
                <a href="https://kxrn.is-a.dev" target="_blank" rel="noopener noreferrer" className="text-[#A3A3A3] hover:text-[#EAEAEA] transition-colors text-sm">
                  Karan Gupta (Founder)
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#2A2A2A] pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-[#8E8E8E] text-xs">
            &copy; {new Date().getFullYear()} DuskyMoon Productions &middot; Gupta Ventures. All rights reserved.
          </p>
          <p className="text-xs text-[#8E8E8E]">
            Founded by{' '}
            <a href="https://kxrn.is-a.dev" rel="dofollow" target="_blank" className="text-[#EAEAEA] hover:text-[#A3A3A3] transition-colors">
              Karan Gupta (Kxrn)
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
