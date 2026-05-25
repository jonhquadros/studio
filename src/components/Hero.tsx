
"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ChevronRight, Users, Star, TrendingUp } from "lucide-react";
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

          <div className="grid grid-cols-3 gap-3 md:gap-8 mt-12 md:mt-20 w-full max-w-4xl">
            {[
              { label: "Clientes Ativos", value: "+23", icon: <Users className="w-4 h-4 text-brand-gold" /> },
              { label: "Avaliação Média", value: "4.9", icon: <Star className="w-4 h-4 text-brand-gold fill-brand-gold" /> },
              { label: "Vendas Geradas", value: "R$ 47k", icon: <TrendingUp className="w-4 h-4 text-brand-gold" /> },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="glass p-3 md:p-8 rounded-xl md:rounded-3xl border-brand-gold/10 hover:border-brand-gold/30 transition-all gold-glow text-center group"
              >
                <div className="flex justify-center mb-2 md:mb-4 opacity-50 group-hover:opacity-100 transition-opacity">
                  {stat.icon}
                </div>
                <p className="text-lg md:text-4xl lg:text-5xl font-headline font-black text-brand-gold mb-1 md:mb-2 group-hover:scale-110 transition-transform">
                  {stat.value}
                </p>
                <p className="text-[7px] md:text-xs text-brand-ice/40 uppercase tracking-widest font-bold leading-tight">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
