'use client';

import Link from 'next/link';
import { Leaf, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-40 border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
          <Leaf className="w-8 h-8 text-primary" />
          <span className="text-2xl font-bold text-foreground">Bryan&apos;s Lawncare</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/services"
            className="text-foreground/70 hover:text-primary transition-colors duration-300 font-medium"
          >
            Services
          </Link>
          <Link
            href="/gallery"
            className="text-foreground/70 hover:text-primary transition-colors duration-300 font-medium"
          >
            Gallery
          </Link>
          <Link
            href="/about"
            className="text-foreground/70 hover:text-primary transition-colors duration-300 font-medium"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg font-semibold transition-all duration-300 hover:shadow-md"
          >
            Contact
          </Link>
        </nav>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
        >
          {isOpen ? (
            <X className="h-6 w-6 text-foreground" />
          ) : (
            <Menu className="h-6 w-6 text-foreground" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-white/95 backdrop-blur-sm">
          <nav className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 py-4 flex flex-col gap-4">
            <Link
              href="/services"
              className="text-foreground/70 hover:text-primary transition-colors duration-300 font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              Services
            </Link>
            <Link
              href="/gallery"
              className="text-foreground/70 hover:text-primary transition-colors duration-300 font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              Gallery
            </Link>
            <Link
              href="/about"
              className="text-foreground/70 hover:text-primary transition-colors duration-300 font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              href="/contact"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg font-semibold transition-all duration-300 hover:shadow-md text-center"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
