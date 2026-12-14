import React, { useState } from 'react';
import { FileDown, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/cvData';

export const HeaderBar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Doll Guide', href: '#top' },
    { label: 'Research', href: '#research' },
    { label: 'Internships', href: '#experience' },
    { label: 'Play Games', href: '#arcade' },
    { label: 'Full CV', href: '#ledger' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#3D215B] bg-[#0E0718]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F472B6]"
        >
          Debanjana (Hridi) Barua
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#DCC8EE]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F472B6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F472B6]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PROFILE.links.pdfCv}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#DB2777] to-[#9333EA] px-4 py-2 text-xs font-semibold text-white transition-opacity duration-150 hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6]"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View PDF CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#4C2A70] text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#3D215B] bg-[#160C26] px-6 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-[#F5E8FF] hover:text-[#F472B6]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.links.pdfCv}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#DB2777] to-[#9333EA] px-4 py-2.5 text-xs font-semibold text-white"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View PDF CV</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
