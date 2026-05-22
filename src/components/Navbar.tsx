
"use client";

import { useState, useEffect } from "react";
import { Menu, X, Rocket, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, WHATSAPP_LINK } from "@/lib/constants";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 py-6 md:py-8",
        isScrolled ? "bg-brand-blue/90 backdrop-blur-xl border-b border-white/5 py-4 md:py-5" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-brand-gold to-brand-orange rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <Rocket className="text-brand-blue w-6 h-6 md:w-7 md:h-7" />
          </div>
          <span className="font-headline font-bold text-xl md:text-2xl tracking-tighter text-brand-ice">
            THREE J <span className="text-brand-gold">DIGITAL</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-bold uppercase tracking-widest text-brand-ice/70 hover:text-brand-gold transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Button
            asChild
            className="bg-brand-gold hover:bg-brand-orange text-brand-blue font-black rounded-full px-8 py-6 shadow-xl shadow-brand-gold/20 hover:scale-105 transition-all"
          >
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              ORÇAMENTO RÁPIDO <Send className="w-4 h-4" />
            </a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-brand-gold"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-brand-blue border-b border-white/10 p-8 flex flex-col gap-6 animate-in fade-in slide-in-from-top-4 duration-300">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xl font-bold text-brand-ice/90 border-b border-white/5 pb-4"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="bg-brand-gold text-brand-blue font-black w-full rounded-2xl py-8 text-lg">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              FALAR NO WHATSAPP
            </a>
          </Button>
        </div>
      )}
    </nav>
  );
}
