"use client";

import { motion } from "framer-motion";
import { AlertCircle, XCircle, CheckCircle, Clock, UserX, Ghost, TrendingDown } from "lucide-react";

const pains = [
  {
    icon: <Clock className="w-8 h-8 text-red-400" />,
    title: "Atendimento manual",
    desc: "Sua equipe perde horas respondendo as mesmas dúvidas no WhatsApp."
  },
  {
    icon: <UserX className="w-8 h-8 text-red-400" />,
    title: "Perda de clientes",
    desc: "Clientes desistem por demora no atendimento ou falta de um catálogo profissional."
  },
  {
    icon: <Ghost className="w-8 h-8 text-red-400" />,
    title: "Negócio sem autoridade",
    desc: "Sua marca não aparece no Google e não transmite confiança online."
  },
  {
    icon: <TrendingDown className="w-8 h-8 text-red-400" />,
    title: "Vendas estagnadas",
    desc: "Enquanto a concorrência automatiza, você continua vendendo 'no braço'."
  }
];

export default function PainPoints() {
  return (
    <section id="pain" className="py-24 bg-brand-black/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-headline mb-4">
              Seu negócio está <span className="text-red-500">perdendo vendas</span> todos os dias.
            </h2>
            <p className="text-brand-ice/60 max-w-2xl mx-auto text-lg leading-relaxed">
              Enquanto sua concorrência vende todos os dias no automático, você continua perdendo clientes por falta de estrutura profissional.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pains.map((pain, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-2xl border-white/5 hover:border-red-500/30 transition-all group"
            >
              <div className="mb-4 bg-red-500/10 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                {pain.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{pain.title}</h3>
              <p className="text-brand-ice/50 text-sm leading-relaxed">{pain.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass p-8 rounded-3xl border-red-500/20 bg-red-500/5">
            <div className="flex items-center gap-3 mb-6">
              <XCircle className="text-red-500 w-8 h-8" />
              <h4 className="text-2xl font-bold text-red-400">Sem estrutura digital</h4>
            </div>
            <ul className="space-y-4">
              {["Atendimento manual lento", "Catálogo em PDF pesado", "Sem presença no Google", "Vendas dependem de você"].map((text, i) => (
                <li key={i} className="flex items-center gap-3 text-brand-ice/60">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" /> {text}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass p-8 rounded-3xl border-brand-gold/20 bg-brand-gold/5 gold-glow">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="text-brand-gold w-8 h-8" />
              <h4 className="text-2xl font-bold text-brand-gold">Com estrutura profissional</h4>
            </div>
            <ul className="space-y-4">
              {["Vendas 24h no automático", "Catálogo online interativo", "Autoridade e Confiança", "Dashboard de métricas"].map((text, i) => (
                <li key={i} className="flex items-center gap-3 text-brand-ice/90">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" /> {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
