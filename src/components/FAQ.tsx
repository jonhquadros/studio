"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    q: "Como funciona?",
    a: "Nós analisamos seu negócio, criamos a estrutura visual (site/catálogo), configuramos as integrações e entregamos tudo pronto para você usar em até 15 dias úteis."
  },
  {
    q: "O acesso é imediato?",
    a: "Não. Cada projeto é desenvolvido de forma personalizada, conforme as necessidades de cada cliente. Após a aprovação do projeto, trabalhamos com um prazo mínimo de até 15 dias úteis para a entrega final da plataforma. 🚀"
  },
  {
    q: "Vocês dão suporte?",
    a: "Sim! Oferecemos suporte em todos os planos para garantir que você saiba usar 100% da ferramenta."
  },
  {
    q: "Funciona no celular?",
    a: "Com certeza. Nossos projetos são 100% responsivos e funcionam perfeitamente em qualquer dispositivo."
  },
  {
    q: "Posso integrar ao WhatsApp?",
    a: "Sim, essa é nossa especialidade. Todos os pedidos e contatos caem diretamente no seu WhatsApp."
  },
  {
    q: "Preciso ter experiência?",
    a: "Não. O painel é extremamente intuitivo, parecido com as redes sociais. Se você sabe usar Instagram, saberá gerenciar seu site."
  },
  {
    q: "Vocês hospedam?",
    a: "Sim, a hospedagem está inclusa nos nossos planos anuais para que você não tenha preocupações técnicas."
  },
  {
    q: "Tem painel administrativo?",
    a: "Sim, todos os projetos acompanham um painel exclusivo para você alterar preços, fotos e descrições quando quiser."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 relative bg-brand-black/20">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-headline mb-4">Dúvidas Frequentes</h2>
          <p className="text-brand-ice/60">Tudo o que você precisa saber para começar agora.</p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
            >
              <AccordionItem value={`item-${idx}`} className="glass rounded-2xl border-white/5 px-6 overflow-hidden">
                <AccordionTrigger className="text-left font-bold text-lg hover:no-underline hover:text-brand-gold transition-colors py-6">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-brand-ice/60 text-base leading-relaxed pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
