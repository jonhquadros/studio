
"use client";

import { motion } from "framer-motion";
import { Check, Zap, Star, CreditCard, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_LINK } from "@/lib/constants";

interface Plan {
  name: string;
  badge?: string;
  price: string;
  monthly?: string;
  installment?: string;
  desc: string;
  features: string[];
  popular: boolean;
  cta: string;
}

const plans: Plan[] = [
  {
    name: "Catálogo Online",
    badge: "ENTRADA",
    price: "R$ 297",
    monthly: "mensalidade R$ 97",
    installment: "ou 3x de R$ 99 (implantação)",
    desc: "Perfeito para quem está começando e quer organizar as vendas no WhatsApp.",
    features: [
      "Catálogo interativo",
      "Hospedagem inclusa",
      "Link direto WhatsApp",
      "Painel de controle básico",
      "Suporte incluso"
    ],
    popular: false,
    cta: "QUERO MEU CATÁLOGO"
  },
  {
    name: "Estrutura Premium",
    price: "R$ 397",
    monthly: "mensalidade R$ 127",
    installment: "ou 4x de R$ 99 (implantação)",
    desc: "A solução completa para quem quer dominar o mercado local.",
    features: [
      "Dashboard de Métricas Personalizadas",
      "Gestão de Estoque",
      "Integração com Instagram & Facebook",
      "Layout personalizado",
      "Site Institucional + Catálogo",
      "Suporte Incluso"
    ],
    popular: true,
    cta: "QUERO ESTRUTURA COMPLETA"
  },
  {
    name: "Combo Growth",
    price: "R$ 497",
    monthly: "mensalidade R$ 197",
    installment: "ou 5x de R$ 99 (implantação)",
    desc: "Estrutura completa + Gestão de anúncios para explodir seus resultados.",
    features: [
      "Análise de concorrência",
      "App Android/iOS (PWA)",
      "Captação de Leads",
      "Gestão de Tráfego Pago",
      "Treinamento de Vendas",
      "Tudo do Plano Premium"
    ],
    popular: false,
    cta: "QUERO ESCALAR AGORA"
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-32 bg-mesh">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-headline mb-4 md:mb-6 leading-tight">Escolha começar hoje.</h2>
            <p className="text-brand-ice/60 max-w-2xl mx-auto text-sm md:text-lg leading-relaxed">
              Vagas limitadas para novos projetos este mês. Garanta sua estrutura agora e transforme seu atendimento.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative flex flex-col p-6 md:p-10 rounded-2xl md:rounded-[2.5rem] border-2 transition-all duration-500 ${
                plan.popular 
                  ? "bg-brand-blue border-brand-gold gold-glow lg:scale-105 z-10" 
                  : "glass border-white/5 hover:border-white/20"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-gold text-brand-blue font-bold px-4 py-1.5 rounded-full text-[10px] md:text-xs flex items-center gap-1.5 whitespace-nowrap shadow-lg">
                  <Star className="w-3.5 h-3.5 fill-brand-blue" /> MAIS ESCOLHIDO
                </div>
              )}

              <div className="mb-6 md:mb-8">
                <h3 className="text-xl md:text-2xl font-bold mb-1">{plan.name}</h3>
                {plan.badge && (
                  <div className="inline-block bg-brand-gold/10 text-brand-gold text-[10px] font-bold px-2 py-0.5 rounded-full mb-3 border border-brand-gold/20">
                    {plan.badge}
                  </div>
                )}
                <p className="text-brand-ice/50 text-sm leading-relaxed">{plan.desc}</p>
              </div>

              <div className="mb-8 md:mb-10">
                {plan.monthly ? (
                  <div className="flex flex-col gap-2">
                    <p className="text-[10px] md:text-xs text-brand-ice/40 uppercase tracking-widest font-bold">Implantação:</p>
                    <div className="flex flex-col gap-3">
                      <span className="text-4xl md:text-5xl lg:text-6xl font-headline font-extrabold text-brand-gold tracking-tight">{plan.price}</span>
                      <span className="text-lg md:text-xl lg:text-2xl text-brand-gold font-bold uppercase tracking-tighter">
                        {plan.monthly}
                      </span>
                    </div>
                    {plan.installment && (
                      <p className="text-[10px] md:text-xs text-brand-ice/40 font-medium italic mt-1">{plan.installment}</p>
                    )}
                  </div>
                ) : (
                  <p className="text-3xl md:text-4xl lg:text-5xl font-headline font-extrabold text-brand-gold tracking-tight">{plan.price}</p>
                )}
              </div>

              <ul className="space-y-3 md:space-y-4 mb-8 md:mb-12 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm md:text-base text-brand-ice/80 leading-snug">
                    <Check className={`w-4 h-4 md:w-5 md:h-5 mt-0.5 shrink-0 ${plan.popular ? "text-brand-gold" : "text-brand-gold/60"}`} />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                asChild
                className={`w-full py-6 md:py-9 text-base md:text-xl font-black rounded-xl md:rounded-2xl group transition-all shadow-xl ${
                  plan.popular 
                    ? "bg-brand-gold text-brand-blue hover:bg-brand-orange shadow-brand-gold/20" 
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                  {plan.cta} <Zap className="ml-2 w-4 h-4 md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
                </a>
              </Button>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 md:mt-24 flex justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass px-6 py-10 md:px-12 md:py-8 rounded-2xl md:rounded-[2.5rem] border-white/10 flex flex-col md:flex-row items-center gap-6 md:gap-16 w-full max-w-4xl"
          >
            <div className="flex items-center gap-4 text-left w-full md:w-auto">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-brand-gold/10 flex items-center justify-center shrink-0">
                <Wallet className="text-brand-gold w-6 h-6 md:w-7 md:h-7" />
              </div>
              <div className="space-y-0.5">
                <p className="text-brand-ice font-bold text-base md:text-lg leading-tight">Pagamento Facilitado</p>
                <p className="text-brand-ice/50 text-xs md:text-sm">Aceitamos todas as formas</p>
              </div>
            </div>

            <div className="hidden md:block w-px h-12 bg-white/10" />
            <div className="md:hidden w-full h-px bg-white/5" />

            <div className="flex items-center gap-4 text-left w-full md:w-auto">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-brand-gold/10 flex items-center justify-center shrink-0">
                <CreditCard className="text-brand-gold w-6 h-6 md:w-7 md:h-7" />
              </div>
              <div className="space-y-0.5">
                <p className="text-brand-ice font-bold text-base md:text-lg leading-tight">Parcelamento 12x</p>
                <p className="text-brand-ice/50 text-xs md:text-sm">No cartão com as melhores taxas</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
