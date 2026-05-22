"use client";

import { Rocket, Instagram, Send, Mail, MapPin } from "lucide-react";
import { BRAND_NAME, WHATSAPP_LINK, INSTAGRAM_LINK } from "@/lib/constants";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-black pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-brand-gold to-brand-orange rounded-xl flex items-center justify-center shadow-lg">
              <Rocket className="text-brand-blue w-6 h-6" />
            </div>
            <span className="font-headline font-bold text-xl tracking-tighter text-brand-ice">
              THREE J <span className="text-brand-gold">DIGITAL</span>
            </span>
          </Link>
          <p className="text-brand-ice/40 text-sm leading-relaxed">
            Especialistas em transformar negócios locais em potências digitais através de sites, catálogos e tráfego pago.
          </p>
          <div className="flex gap-4">
            <a 
              href={INSTAGRAM_LINK} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-brand-gold/20 hover:text-brand-gold transition-all"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-brand-gold/20 hover:text-brand-gold transition-all">
              <Send className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-brand-ice mb-6 uppercase tracking-widest text-sm">Links Rápidos</h4>
          <ul className="space-y-4 text-sm text-brand-ice/50">
            <li><a href="#hero" className="hover:text-brand-gold transition-colors">Início</a></li>
            <li><a href="#services" className="hover:text-brand-gold transition-colors">Serviços</a></li>
            <li><a href="#pricing" className="hover:text-brand-gold transition-colors">Planos</a></li>
            <li><a href="#faq" className="hover:text-brand-gold transition-colors">FAQ</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-brand-ice mb-6 uppercase tracking-widest text-sm">Legal</h4>
          <ul className="space-y-4 text-sm text-brand-ice/50">
            <li><Link href="#" className="hover:text-brand-gold transition-colors">Termos de Uso</Link></li>
            <li><Link href="#" className="hover:text-brand-gold transition-colors">Política de Privacidade</Link></li>
            <li><Link href="#" className="hover:text-brand-gold transition-colors">Cookies</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-brand-ice mb-6 uppercase tracking-widest text-sm">Contato</h4>
          <ul className="space-y-4 text-sm text-brand-ice/50">
            <li className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-brand-gold shrink-0" />
              <span>contato@threejdigital.com</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-gold shrink-0" />
              <span>Belém, PA - Brasil</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-brand-ice/30 text-xs">
        <p>© 2026 {BRAND_NAME} — Todos os direitos reservados.</p>
        <div className="flex gap-6">
          <span>Desenvolvido com ❤️ para empreendedores</span>
        </div>
      </div>
    </footer>
  );
}
