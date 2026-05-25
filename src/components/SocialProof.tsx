
"use client";

import { motion } from "framer-motion";
import { Star, Quote, CheckCircle2, TrendingUp, Users } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const testimonials = [
  {
    name: "Carlos Silva",
    role: "Proprietário de Restaurante",
    image: PlaceHolderImages.find(img => img.id === "carlos-silva")?.imageUrl || "https://picsum.photos/seed/carlos/100/100",
    text: "O catálogo online transformou meu WhatsApp. Paramos de responder dúvidas básicas e focamos só em preparar os pedidos.",
    results: "+40% de vendas",
    hint: PlaceHolderImages.find(img => img.id === "carlos-silva")?.imageHint
  },
  {
    name: "Ana Oliveira",
    role: "CEO Loja de Roupas",
    image: PlaceHolderImages.find(img => img.id === "ana-oliveira")?.imageUrl || "https://picsum.photos/seed/clothing/100/100",
    text: "A gestão de tráfego trouxe o público certo. O site carrega instantaneamente e a conversão é altíssima.",
    results: "ROI de 6.5x",
    hint: PlaceHolderImages.find(img => img.id === "ana-oliveira")?.imageHint
  },
  {
    name: "Ricardo Souza",
    role: "Dono de Barbearia",
    image: PlaceHolderImages.find(img => img.id === "ricardo-souza")?.imageUrl || "https://picsum.photos/seed/barber/100/100",
    text: "Autoridade total. Meus clientes agendam direto pelo site agora, liberando o tempo da nossa recepção.",
    results: "95% Satisfação",
    hint: PlaceHolderImages.find(img => img.id === "ricardo-souza")?.imageHint
  }
];

export default function SocialProof() {
  return (
    <section className="py-24 relative bg-brand-black/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-headline mb-4">Empresas que decidiram vender mais.</h2>
          <p className="text-brand-ice/60">Especialistas em soluções digitais focadas em crescimento real para negócios locais.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-3xl border-white/5 flex flex-col h-full"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />)}
              </div>
              <Quote className="text-brand-gold/20 w-12 h-12 mb-4" />
              <p className="text-brand-ice/80 italic mb-8 flex-grow leading-relaxed">"{t.text}"</p>
              
              <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-brand-gold/30">
                  <Image 
                    src={t.image} 
                    alt={t.name} 
                    fill 
                    className="object-cover"
                    data-ai-hint={t.hint}
                  />
                </div>
                <div>
                  <p className="font-bold text-brand-ice text-sm">{t.name}</p>
                  <p className="text-brand-ice/50 text-xs">{t.role}</p>
                  <p className="text-brand-gold font-bold text-xs mt-1">{t.results}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Highlight Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-2xl border-brand-gold/20 flex flex-col items-center text-center group hover:border-brand-gold/50 transition-all gold-glow"
          >
            <Users className="w-8 h-8 text-brand-gold mb-4 group-hover:scale-110 transition-transform" />
            <p className="text-3xl font-headline font-black text-white mb-1">+ 23</p>
            <p className="text-brand-gold font-bold uppercase tracking-widest text-[10px]">Clientes Ativos</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass p-8 rounded-2xl border-brand-gold/20 flex flex-col items-center text-center group hover:border-brand-gold/50 transition-all gold-glow"
          >
            <TrendingUp className="w-8 h-8 text-brand-gold mb-4 group-hover:scale-110 transition-transform" />
            <p className="text-3xl font-headline font-black text-white mb-1">R$ 47 mil</p>
            <p className="text-brand-gold font-bold uppercase tracking-widest text-[10px]">Vendas Geradas</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass p-8 rounded-2xl border-brand-gold/20 flex flex-col items-center text-center group hover:border-brand-gold/50 transition-all gold-glow"
          >
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-brand-gold text-brand-gold" />)}
            </div>
            <p className="text-3xl font-headline font-black text-white mb-1">4.9/5</p>
            <p className="text-brand-gold font-bold uppercase tracking-widest text-[10px]">Avaliação (18 Clientes)</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
