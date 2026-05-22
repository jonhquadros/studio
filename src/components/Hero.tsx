
"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ChevronRight, MessageSquare, Layout, Smartphone, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_LINK } from "@/lib/constants";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-28 pb-16 md:pt-32 md:pb-0 overflow-hidden bg-mesh">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-24 w-96 h-96 bg-brand-gold/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6 items-center md:items-start text-center md:text-left"
        >
          {/* Logo Circular e Grande com Animações Premium - Ajustado para mobile */}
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
            className="relative w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full border-4 border-brand-gold p-1 bg-brand-blue/30 overflow-hidden mb-6 md:mb-10 shadow-2xl shadow-brand-gold/20 cursor-pointer transition-all duration-500"
          >
            <Image 
              src="https://i.ibb.co/Dfdt8L6s/logo.png" 
              alt="Three J Digital" 
              fill 
              className="object-cover rounded-full"
              priority
              sizes="(max-width: 768px) 192px, 320px"
            />
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-headline leading-[1.1] tracking-tight text-white max-w-2xl">
            Transformamos sua <span className="text-gradient-gold">presença digital</span> em resultados reais.
          </h1>

          <p className="text-base md:text-lg text-brand-ice/70 max-w-lg leading-relaxed">
            Criação de Sites, Aplicativos, Catálogos Online e Gestão de Tráfego Pago para empresas que querem vender mais pelo WhatsApp, Instagram e Google.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mt-4 text-left w-full max-w-md md:max-w-none mx-auto md:mx-0">
            {[
              "Sites Profissionais",
              "Catálogos Online",
              "Tráfego Pago",
              "Painel Administrativo",
              "Integração WhatsApp",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-brand-ice/90">
                <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0" />
                <span className="text-sm md:text-base font-medium">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto">
            <Button
              asChild
              className="bg-brand-gold hover:bg-brand-orange text-brand-blue font-extrabold text-lg px-10 py-8 rounded-full transition-all hover:scale-105 active:scale-95 shadow-xl shadow-brand-gold/20 w-full sm:w-auto"
            >
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                QUERO VENDER MAIS <ChevronRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-3 md:gap-6 mt-12 pt-10 border-t border-white/10 w-full">
            <div className="text-center md:text-left">
              <p className="text-2xl md:text-4xl lg:text-5xl font-headline font-black text-brand-gold">+150</p>
              <p className="text-[10px] text-brand-ice/50 uppercase tracking-widest font-bold">Projetos</p>
            </div>
            <div className="text-center md:text-left">
              <p className="text-2xl md:text-4xl lg:text-5xl font-headline font-black text-brand-gold">+95%</p>
              <p className="text-[10px] text-brand-ice/50 uppercase tracking-widest font-bold">Satisfeitos</p>
            </div>
            <div className="text-center md:text-left">
              <p className="text-2xl md:text-4xl lg:text-5xl font-headline font-black text-brand-gold">24h</p>
              <p className="text-[10px] text-brand-ice/50 uppercase tracking-widest font-bold">Suporte</p>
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
              className="absolute top-0 right-0 w-[85%] glass p-6 rounded-2xl border-white/20 shadow-2xl z-20"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-brand-gold/20 rounded-xl">
                  <BarChart3 className="text-brand-gold w-8 h-8" />
                </div>
                <div>
                  <p className="text-xs text-brand-ice/50 uppercase font-bold tracking-widest">Faturamento Estimado</p>
                  <p className="text-2xl font-bold text-white">R$ 48.290,00</p>
                </div>
              </div>
              <div className="h-40 w-full bg-brand-ice/5 rounded-lg overflow-hidden flex items-end gap-1.5 p-3">
                {[40, 60, 45, 90, 75, 50, 95, 80, 100, 70, 85, 90].map((h, i) => (
                  <div key={i} className="flex-1 bg-gradient-to-t from-brand-gold to-brand-orange rounded-t-md opacity-80" style={{ height: `${h}%` }} />
                ))}
              </div>
            </motion.div>

            {/* Mobile/WhatsApp Card */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-12 left-0 w-[65%] glass p-6 rounded-2xl border-white/20 shadow-2xl z-30"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                  <MessageSquare className="text-green-500 w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Novo Pedido WhatsApp</p>
                  <p className="text-xs text-brand-ice/60">"Olá, vi seu catálogo e..."</p>
                </div>
              </div>
            </motion.div>

            {/* Service Icons Floating */}
            <div className="absolute -top-6 -left-6 p-4 glass rounded-xl border-white/20 animate-bounce">
              <Layout className="text-brand-gold w-8 h-8" />
            </div>
            <div className="absolute top-1/2 -right-8 p-4 glass rounded-xl border-white/20 animate-pulse">
              <Smartphone className="text-brand-orange w-8 h-8" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
