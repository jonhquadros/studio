"use client";

import { motion } from "framer-motion";
import { Globe, BookOpen, TrendingUp, Cpu, Smartphone, Rocket, Gift } from "lucide-react";

const services = [
  {
    icon: <Globe className="w-10 h-10" />,
    title: "Sites & Aplicativos",
    desc: "Plataformas de alta performance, rápidas e otimizadas para o Google."
  },
  {
    icon: <BookOpen className="w-10 h-10" />,
    title: "Catálogos Online",
    desc: "Apresente seus produtos de forma profissional e receba pedidos no WhatsApp."
  },
  {
    icon: <TrendingUp className="w-10 h-10" />,
    title: "Gestão de Tráfego Pago",
    desc: "Anúncios estratégicos no Instagram, Facebook e Google Ads para atrair clientes."
  },
  {
    icon: <Cpu className="w-10 h-10" />,
    title: "Painel Administrativo",
    desc: "Gerencie produtos, preços e pedidos em um painel intuitivo e exclusivo."
  },
  {
    icon: <Smartphone className="w-10 h-10" />,
    title: "Aplicativo Android",
    desc: "Tenha seu próprio app na Play Store para fidelizar seus clientes."
  },
  {
    icon: <Rocket className="w-10 h-10" />,
    title: "Estrutura de Vendas",
    desc: "Funil completo desde o primeiro clique até o fechamento no WhatsApp."
  }
];

const bonuses = [
  "Suporte pós-entrega",
  "Hospedagem inclusa",
  "Integração WhatsApp",
  "Integração Instagram",
  "Atualizações básicas"
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-headline mb-4">O que você recebe</h2>
          <div className="w-20 h-1.5 bg-brand-gold rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-10 rounded-3xl border-white/5 hover:border-brand-gold/30 hover:bg-brand-gold/[0.02] transition-all group"
            >
              <div className="mb-6 text-brand-gold group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-brand-ice/60 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="glass p-12 rounded-3xl border-brand-gold/10 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Gift className="text-brand-gold w-8 h-8" />
                <h3 className="text-3xl font-headline font-bold">Bônus Exclusivos</h3>
              </div>
              <p className="text-brand-ice/60">Contratando nossos serviços você leva benefícios premium sem custo extra.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              {bonuses.map((bonus, i) => (
                <div key={i} className="px-5 py-2 rounded-full bg-brand-gold/10 border border-brand-gold/20 text-brand-gold text-sm font-semibold">
                  {bonus}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
