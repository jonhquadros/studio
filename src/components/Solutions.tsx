"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Share2, Zap, BarChart, Settings, Smartphone, MessageCircle, Instagram, Search, Package } from "lucide-react";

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
    <section className="py-24 bg-mesh">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-headline mb-4">
              A estrutura completa para transformar seu <span className="text-brand-gold">WhatsApp em uma máquina de vendas.</span>
            </h2>
            <p className="text-brand-ice/60 max-w-2xl mx-auto">
              Tudo pronto para seu negócio vender todos os dias com tecnologia de ponta e alta performance.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="glass p-6 rounded-2xl flex flex-col items-center text-center group hover:bg-brand-gold/5 border-white/5 hover:border-brand-gold/20 transition-all"
            >
              <div className="mb-4 text-brand-gold group-hover:scale-110 transition-transform">
                {benefit.icon}
              </div>
              <p className="font-semibold text-brand-ice text-sm">{benefit.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-12 glass rounded-3xl border-white/10 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-[80px]" />
          <h3 className="text-3xl font-headline font-bold mb-6">Tudo pronto para seu negócio vender todos os dias.</h3>
          <p className="text-brand-ice/70 text-lg mb-8 max-w-2xl mx-auto">
            Não entregamos apenas um site, entregamos uma estrutura de vendas validada e otimizada para o seu nicho.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
             <div className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-sm font-medium">Controle de estoque</div>
             <div className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-sm font-medium">Dashboard de vendas</div>
             <div className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-sm font-medium">Layout Responsivo</div>
          </div>
        </div>
      </div>
    </section>
  );
}
