
"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_LINK } from "@/lib/constants";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center pt-24 pb-12 md:pt-32 md:pb-0 overflow-hidden bg-mesh">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-24 w-64 h-64 md:w-96 md:h-96 bg-brand-gold/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-64 h-64 md:w-96 md:h-96 bg-brand-orange/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-5 md:gap-8 items-center w-full"
        >
          {/* Logo Circular e Grande com Animações Premium */}
          <motion.div 
            animate={{ 
              y: [0, -10, 0],
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 40px rgba(212, 175, 55, 0.4)"
            }}
            className="relative w-40 h-40 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full border-4 border-brand-gold p-1 bg-brand-blue/30 overflow-hidden mb-4 md:mb-8 shadow-2xl shadow-brand-gold/20 cursor-pointer transition-all duration-500"
          >
            <Image 
              src="https://i.ibb.co/Dfdt8L6s/logo.png" 
              alt="Three J Digital" 
              fill 
              className="object-cover rounded-full"
              priority
              sizes="(max-width: 768px) 160px, 320px"
            />
          </motion.div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-headline leading-[1.2] md:leading-[1.1] tracking-tight text-white max-w-4xl">
            Transformamos sua <span className="text-gradient-gold">presença digital</span> em resultados reais.
          </h1>

          <p className="text-sm md:text-lg text-brand-ice/70 max-w-2xl leading-relaxed">
            Criação de Sites, Aplicativos, Catálogos Online e Gestão de Tráfego Pago para empresas que querem vender mais pelo WhatsApp, Instagram e Google.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 mt-2 text-left w-full max-w-lg">
            {[
              "Sites Profissionais",
              "Catálogos Online",
              "Tráfego Pago",
              "Painel Administrativo",
              "Integração WhatsApp",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-brand-ice/90">
                <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-brand-gold shrink-0" />
                <span className="text-xs md:text-base font-medium">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-6 w-full sm:w-auto">
            <Button
              asChild
              className="bg-brand-gold hover:bg-brand-orange text-brand-blue font-extrabold text-base md:text-lg px-10 py-7 md:px-12 md:py-8 rounded-full transition-all hover:scale-105 active:scale-95 shadow-xl shadow-brand-gold/20 w-full sm:w-auto"
            >
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                QUERO VENDER MAIS <ChevronRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4 md:gap-12 mt-8 md:mt-12 pt-8 md:pt-10 border-t border-white/10 w-full max-w-3xl">
            <div className="text-center">
              <p className="text-xl md:text-4xl lg:text-5xl font-headline font-black text-brand-gold">+23</p>
              <p className="text-[8px] md:text-xs text-brand-ice/50 uppercase tracking-widest font-bold">Clientes</p>
            </div>
            <div className="text-center">
              <p className="text-xl md:text-4xl lg:text-5xl font-headline font-black text-brand-gold">4.9</p>
              <p className="text-[8px] md:text-xs text-brand-ice/50 uppercase tracking-widest font-bold">★ Estrelas</p>
            </div>
            <div className="text-center">
              <p className="text-xl md:text-4xl lg:text-5xl font-headline font-black text-brand-gold">R$ 47k</p>
              <p className="text-[8px] md:text-xs text-brand-ice/50 uppercase tracking-widest font-bold">Vendas Geradas</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
