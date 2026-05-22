"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ChevronRight, MessageSquare, Layout, Smartphone, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_LINK } from "@/lib/constants";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-16 md:pb-0 overflow-hidden bg-mesh">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-24 w-96 h-96 bg-brand-gold/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6 items-center md:items-start text-center md:text-left"
        >
          {/* Logo Circular e Grande - Otimizado para Mobile */}
          <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full border-4 border-brand-gold p-1 bg-brand-blue/30 overflow-hidden mb-8 shadow-2xl shadow-brand-gold/30">
            <Image 
              src="https://i.ibb.co/Dfdt8L6s/logo.png" 
              alt="Brand Visual" 
              fill 
              className="object-cover rounded-full"
              priority
            />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-gold/10 border border-brand-gold/20 text-brand-gold text-sm font-semibold w-fit">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-gold"></span>
            </span>
            🔥 Estruturas Digitais que Vendem Todos os Dias
          </div>

          <h1 className="text-4xl md:text-7xl font-headline leading-[1.1] tracking-tight text-white">
            Transformamos sua <span className="text-gradient-gold">presença digital</span> em resultados reais.
          </h1>

          <p className="text-base md:text-lg text-brand-ice/70 max-w-lg leading-relaxed">
            Criação de Sites, Aplicativos, Catálogos Online e Gestão de Tráfego Pago para empresas que querem vender mais pelo WhatsApp, Instagram e Google.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 mt-4 text-left w-full max-w-md md:max-w-none">
            {[
              "Sites Profissionais",
              "Catálogos Online",
              "Tráfego Pago",
              "Painel Administrativo",
              "Integração WhatsApp",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-brand-ice/90">
                <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0" />
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto">
            <Button
              asChild
              className="bg-brand-gold hover:bg-brand-orange text-brand-blue font-extrabold text-lg px-8 py-7 rounded-full transition-all hover:scale-105 active:scale-95 shadow-xl shadow-brand-gold/20 w-full sm:w-auto"
            >
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                QUERO VENDER MAIS <ChevronRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-white/20 hover:bg-white/5 text-white font-bold text-lg px-8 py-7 rounded-full w-full sm:w-auto"
            >
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <MessageSquare className="mr-2 w-5 h-5" /> Falar no WhatsApp
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-3 md:gap-4 mt-12 pt-10 border-t border-white/10 w-full">
            <div className="p-3 md:p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-brand-gold/10 hover:border-brand-gold/30 transition-all duration-300 group">
              <p className="text-2xl md:text-5xl font-headline font-black text-brand-gold group-hover:scale-110 transition-transform origin-left">+150</p>
              <p className="text-[8px] md:text-[10px] text-brand-ice/50 uppercase tracking-[0.2em] font-bold mt-1">Projetos</p>
            </div>
            <div className="p-3 md:p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-brand-gold/10 hover:border-brand-gold/30 transition-all duration-300 group">
              <p className="text-2xl md:text-5xl font-headline font-black text-brand-gold group-hover:scale-110 transition-transform origin-left">+95%</p>
              <p className="text-[8px] md:text-[10px] text-brand-ice/50 uppercase tracking-[0.2em] font-bold mt-1">Satisfeitos</p>
            </div>
            <div className="p-3 md:p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-brand-gold/10 hover:border-brand-gold/30 transition-all duration-300 group">
              <p className="text-2xl md:text-5xl font-headline font-black text-brand-gold group-hover:scale-110 transition-transform origin-left">24h</p>
              <p className="text-[8px] md:text-[10px] text-brand-ice/50 uppercase tracking-[0.2em] font-bold mt-1">Suporte</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative hidden md:block"
        >
          {/* Visual Floating Elements */}
          <div className="relative aspect-square w-full">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-gold/20 to-transparent rounded-3xl blur-3xl" />
            
            {/* Dashboard Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 right-0 w-[80%] glass p-4 rounded-2xl border-white/20 shadow-2xl z-20"
            >
              <div className="flex items-center gap-3 mb-4">
                <BarChart3 className="text-brand-gold w-8 h-8" />
                <div>
                  <p className="text-xs text-brand-ice/50">Vendas Mensais</p>
                  <p className="text-xl font-bold text-white">R$ 48.290,00</p>
                </div>
              </div>
              <div className="h-32 w-full bg-brand-ice/5 rounded-lg overflow-hidden flex items-end gap-1 p-2">
                {[40, 60, 45, 90, 75, 50, 95, 80, 100].map((h, i) => (
                  <div key={i} className="flex-1 bg-brand-gold/60 rounded-t-sm" style={{ height: `${h}%` }} />
                ))}
              </div>
            </motion.div>

            {/* Mobile/WhatsApp Card */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-12 left-0 w-[60%] glass p-6 rounded-2xl border-white/20 shadow-2xl z-30"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                  <MessageSquare className="text-green-500 w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Novo Lead WhatsApp</p>
                  <p className="text-xs text-brand-ice/60">\"Olá, quero meu projeto!\"</p>
                </div>
              </div>
            </motion.div>

            {/* Service Icons Floating */}
            <div className="absolute -top-10 -left-10 p-4 glass rounded-xl border-white/20 animate-bounce">
              <Layout className="text-brand-gold w-8 h-8" />
            </div>
            <div className="absolute top-1/2 -right-4 p-4 glass rounded-xl border-white/20 animate-pulse">
              <Smartphone className="text-brand-orange w-8 h-8" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
