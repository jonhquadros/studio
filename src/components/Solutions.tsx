
"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Settings, Smartphone, MessageCircle, Instagram, Zap, BarChart, Package } from "lucide-react";

const benefits = [
  { icon: <ShoppingCart className="w-6 h-6" />, text: "Loja virtual profissional" },
  { icon: <Package className="w-6 h-6" />, text: "Catálogo online integrado" },
  { icon: <MessageCircle className="w-6 h-6" />, text: "Botão direto para WhatsApp" },
  { icon: <Instagram className="w-6 h-6" />, text: "Integração com Instagram" },
  { icon: <Settings className="w-6 h-6" />, text: "Gestão simplificada" },
  { icon: <Zap className="w-6 h-6" />, text: "Layout rápido e moderno" },
  { icon: <BarChart className="w-6 h-6" />, text: "Painel administrativo completo" },
  { icon: <Smartphone className="w-6 h-6" />, text: "Acesso pelo celular ou PC" },
];

export default function Solutions() {
  return (
    <section className="py-20 md:py-32 bg-mesh">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-headline mb-6 leading-tight">
              A estrutura completa para transformar seu <br className="hidden md:block" />
              <span className="text-brand-gold">WhatsApp em uma máquina de vendas.</span>
            </h2>
            <p className="text-brand-ice/60 max-w-2xl mx-auto text-base md:text-lg">
              Tudo pronto para seu negócio vender todos os dias com tecnologia de ponta e alta performance.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="glass p-6 md:p-8 rounded-2xl flex flex-col items-center text-center group hover:bg-brand-gold/5 border-white/5 hover:border-brand-gold/20 transition-all"
            >
              <div className="mb-4 md:mb-6 text-brand-gold group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>
              <p className="font-bold text-brand-ice text-sm md:text-base">{benefit.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 md:mt-32 p-8 md:p-16 glass rounded-[2rem] md:rounded-[3rem] border-white/10 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-[80px]" />
          <h3 className="text-2xl md:text-4xl font-headline font-bold mb-6">Tudo pronto para seu negócio vender todos os dias.</h3>
          <p className="text-brand-ice/70 text-base md:text-xl mb-10 max-w-3xl mx-auto leading-relaxed">
            Não entregamos apenas um site, entregamos uma estrutura de vendas validada e otimizada para o seu nicho.
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
             <div className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-xs md:text-sm font-bold uppercase tracking-widest text-brand-gold/80">Controle de estoque</div>
             <div className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-xs md:text-sm font-bold uppercase tracking-widest text-brand-gold/80">Dashboard de vendas</div>
             <div className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-xs md:text-sm font-bold uppercase tracking-widest text-brand-gold/80">Layout Responsivo</div>
          </div>
        </div>
      </div>
    </section>
  );
}
