"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const INSTAGRAM_URL = "https://instagram.com/kutdesignagency"; // Instagram adresinizi buraya yazın

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link href="/" className="relative z-50 h-12 lg:h-16 w-auto">
            <Image
              src="/logo.png"
              alt="Kut Design"
              height={64}
              width={64}
              className="h-12 lg:h-16 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-12">
            <Link 
              href="#hizmetler" 
              className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              Hizmetler
            </Link>
            <Link 
              href="#sektorler" 
              className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              Sektörler
            </Link>
            <Link 
              href="#hakkimizda" 
              className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              Hakkımızda
            </Link>
          </nav>

          {/* Desktop CTA */}
          <Link
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm uppercase tracking-widest font-medium hover:bg-primary/90 transition-colors duration-300"
          >
            Sipariş Al
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M17 7H7M17 7V17"/>
            </svg>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden relative z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 bg-background z-40 transition-transform duration-500 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full gap-8">
          <Link 
            href="#hizmetler" 
            onClick={() => setIsMenuOpen(false)}
            className="text-2xl uppercase tracking-widest text-foreground hover:text-primary transition-colors"
          >
            Hizmetler
          </Link>
          <Link 
            href="#sektorler" 
            onClick={() => setIsMenuOpen(false)}
            className="text-2xl uppercase tracking-widest text-foreground hover:text-primary transition-colors"
          >
            Sektörler
          </Link>
          <Link 
            href="#hakkimizda" 
            onClick={() => setIsMenuOpen(false)}
            className="text-2xl uppercase tracking-widest text-foreground hover:text-primary transition-colors"
          >
            Hakkımızda
          </Link>
          <Link
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
            className="mt-8 bg-primary text-primary-foreground px-8 py-4 text-lg uppercase tracking-widest font-medium"
          >
            Sipariş Al
          </Link>
        </div>
      </div>
    </header>
  );
}
