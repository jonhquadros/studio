"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Award, HeartHandshake } from "lucide-react";

export default function Guarantee() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-gold/5 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass p-12 md:p-20 rounded-[3rem] border-brand-gold/20 relative z-10 gold-glow"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-brand-gold to-brand-orange rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-brand-gold/20">
            <ShieldCheck className="text-brand-blue w-14 h-14" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-headline mb-6">Garantia de Satisfação</h2>
          <p className="text-xl text-brand-ice/80 leading-relaxed mb-10 max-w-2xl mx-auto">
            Nosso compromisso é entregar uma <span className="text-brand-gold font-bold">estrutura profissional, autêntica e funcional</span> para o seu negócio vender mais. Além disso, oferecemos <span className="text-brand-gold font-bold">suporte especializado completo</span> após a entrega do projeto, garantindo acompanhamento e suporte contínuo para o seu sucesso.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 border-t border-white/10 pt-10">
            <div className="flex items-center gap-3">
              <Award className="text-brand-gold w-6 h-6" />
              <span className="font-bold uppercase tracking-widest text-sm">Qualidade Premium</span>
            </div>
            <div className="flex items-center gap-3">
              <HeartHandshake className="text-brand-gold w-6 h-6" />
              <span className="font-bold uppercase tracking-widest text-sm">Parceria de Longo Prazo</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
