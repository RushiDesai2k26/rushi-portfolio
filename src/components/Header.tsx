"use client";

import Link from 'next/link';

export const SalesforceIcon = ({ className }: { className?: string }) => (
  <svg className={className} role="img" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <title>Salesforce</title>
    <path d="M16.758 9.389c-.198-.946-1.04-1.666-2.046-1.666-.231 0-.46.037-.677.106-.71-1.345-2.091-2.228-3.673-2.228-1.517 0-2.853.816-3.593 2.062a3.839 3.839 0 0 0-1.09-.16c-2.126 0-3.858 1.706-3.858 3.805 0 .393.064.772.179 1.135A3.486 3.486 0 0 0 0 15.42c0 2.026 1.642 3.668 3.668 3.668h14.5c2.203 0 3.99-1.787 3.99-3.99 0-2.115-1.637-3.844-3.711-3.99l-1.689-.015z" />
  </svg>
);

export default function Header() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-6 bg-transparent text-white mix-blend-difference pointer-events-auto">
      {/* Left: Logo */}
      <div className="flex-1">
        <button 
          onClick={scrollToTop}
          className="font-bold text-xl tracking-widest cursor-pointer hover:opacity-80 transition-opacity"
        >
          RD
        </button>
      </div>

      {/* Center: Email & Salesforce Logo */}
      <div className="hidden md:flex flex-1 justify-center items-center gap-4 text-sm font-medium tracking-wide">
        {/* <a href="mailto:rushidesai7355@gmail.com" className="hover:text-gray-300 transition-colors">
          rushidesai7355@gmail.com
        </a> */}
        {/* <a href="https://www.salesforce.com/trailblazer/zj2devd7mpzyihq89b" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors" aria-label="Salesforce Trailhead">
          <SalesforceIcon className="w-5 h-5" />
        </a> */}
      </div>

      {/* Right: Navigation Links */}
      <div className="flex flex-1 justify-end gap-6 md:gap-8 text-xs md:text-sm font-bold tracking-widest">
        <a href="#about" className="hover:text-gray-300 transition-colors uppercase">About</a>
        <a href="#work" className="hover:text-gray-300 transition-colors uppercase">Work</a>
        <a href="#contact" className="hover:text-gray-300 transition-colors uppercase">Contact</a>
      </div>
    </header>
  );
}
