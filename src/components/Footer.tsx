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
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="currentColor" 
                className="w-5 h-5"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.631 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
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
