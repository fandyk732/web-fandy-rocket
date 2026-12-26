'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Articles', href: '/articles' },
  { label: 'Guestbook', href: '/guestbook' },
  { label: 'Playground', href: '/labs' },
];

export default function Navbar() {
  const pathname = usePathname();
  const isAbsenPage = pathname === '/absen';

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      {/* 🚀 HEADER UTAMA */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isAbsenPage
            ? 'bg-slate-950/95 backdrop-blur-md border-b border-slate-800 shadow-sm'
            : scrolled || mobileOpen
            ? 'bg-background/70 backdrop-blur-md border-b border-border/50 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <nav
          className="max-w-7xl mx-auto px-6 lg:px-8"
          aria-label="Main navigation"
        >
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group z-50"
              aria-label="Fandy Aziz — Home"
              onClick={() => setMobileOpen(false)}
            >
              <AppLogo size={32} />
              <span
                className={`font-display font-bold text-base tracking-tight transition-colors duration-300 ${
                  isAbsenPage
                    ? 'text-white group-hover:text-amber-400'
                    : 'text-foreground group-hover:text-primary'
                }`}
              >
                Fandy Aziz
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-md ${
                    isAbsenPage
                      ? 'text-slate-300 hover:text-white hover:bg-white/10'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/about#contact"
                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-primary-foreground bg-primary rounded-lg hover:bg-accent transition-all duration-200 hover:scale-105"
              >
                Let&apos;s Talk
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-white/10 transition-colors focus:outline-none"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <span
                className={`block w-5 h-0.5 transition-all duration-300 transform origin-center ${
                  isAbsenPage ? 'bg-white' : 'bg-foreground'
                } ${mobileOpen ? 'rotate-45 translate-y-[4px]' : ''}`}
              />
              <span
                className={`block w-5 h-0.5 transition-all duration-300 ${
                  isAbsenPage ? 'bg-white' : 'bg-foreground'
                } ${mobileOpen ? 'opacity-0 scale-0' : ''}`}
              />
              <span
                className={`block w-5 h-0.5 transition-all duration-300 transform origin-center ${
                  isAbsenPage ? 'bg-white' : 'bg-foreground'
                } ${mobileOpen ? '-rotate-45 -translate-y-[4px]' : ''}`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* 📱 MOBILE MENU OVERLAY (Full Screen & Seamless) */}
      {mobileOpen && (
        <div
          className={`fixed inset-0 z-40 md:hidden flex flex-col justify-center items-center backdrop-blur-xl transition-all duration-300 ${
            isAbsenPage ? 'bg-slate-950/95' : 'bg-background/90'
          }`}
        >
          <nav className="flex flex-col items-center justify-center gap-8 px-6 text-center">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-3xl font-bold transition-all duration-200 hover:scale-110 active:scale-95 ${
                  isAbsenPage
                    ? 'text-white hover:text-amber-400'
                    : 'text-foreground hover:text-primary'
                }`}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/about#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 px-8 py-3 text-lg font-semibold text-primary-foreground bg-primary rounded-xl hover:bg-accent transition-all hover:scale-105 active:scale-95 shadow-lg"
            >
              Let&apos;s Talk
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}