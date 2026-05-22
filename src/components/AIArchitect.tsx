
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Brain, Loader2, Target, Users, LayoutDashboard, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { aiDigitalStrategyArchitect, type AIDigitalStrategyArchitectOutput } from "@/ai/flows/ai-digital-strategy-architect-flow";
import { WHATSAPP_LINK } from "@/lib/constants";

export default function AIArchitect() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIDigitalStrategyArchitectOutput | null>(null);
  const [formData, setFormData] = useState({
    companyName: "",
    industry: "",
    currentDigitalPresence: "",
    mainGoals: "",
    targetAudience: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const output = await aiDigitalStrategyArchitect(formData);
      setResult(output);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-architect" className="py-16 md:py-24 bg-mesh relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-gold/10 border border-brand-gold/20 text-brand-gold text-sm font-semibold mb-4 md:mb-6">
            <Brain className="w-4 h-4" /> Inteligência Artificial
          </div>
          <h2 className="text-3xl md:text-5xl font-headline mb-4 md:mb-6">Arquiteto de Estratégia Digital</h2>
          <p className="text-brand-ice/60 text-sm md:text-base">Nossa IA exclusiva desenha agora mesmo um roadmap personalizado para o crescimento do seu negócio.</p>
        </div>

        {!result ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-6 md:p-12 rounded-2xl md:rounded-3xl border-white/10 gold-glow"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                <div className="space-y-2">
                  <Label className="text-brand-ice/80">Nome da Empresa</Label>
                  <Input 
                    required 
                    className="bg-white/5 border-white/10 h-12" 
                    placeholder="Ex: Restaurante do João"
                    value={formData.companyName}
                    onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-brand-ice/80">Nicho / Indústria</Label>
                  <Input 
                    required 
                    className="bg-white/5 border-white/10 h-12" 
                    placeholder="Ex: Gastronomia"
                    value={formData.industry}
                    onChange={(e) => setFormData({...formData, industry: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-brand-ice/80">Presença Digital Atual</Label>
                <Textarea 
                  required 
                  className="bg-white/5 border-white/10 min-h-[100px]" 
                  placeholder="Ex: Apenas Instagram, ou Site antigo..."
                  value={formData.currentDigitalPresence}
                  onChange={(e) => setFormData({...formData, currentDigitalPresence: e.target.value})}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                <div className="space-y-2">
                  <Label className="text-brand-ice/80">Principais Objetivos</Label>
                  <Input 
                    required 
                    className="bg-white/5 border-white/10 h-12" 
                    placeholder="Ex: Aumentar vendas no WhatsApp"
                    value={formData.mainGoals}
                    onChange={(e) => setFormData({...formData, mainGoals: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-brand-ice/80">Público Alvo</Label>
                  <Input 
                    required 
                    className="bg-white/5 border-white/10 h-12" 
                    placeholder="Ex: Jovens de 18-35 anos locais"
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({...formData, targetAudience: e.target.value})}
                  />
                </div>
              </div>

              <Button 
                disabled={loading}
                className="w-full bg-brand-gold hover:bg-brand-orange text-brand-blue font-bold py-6 md:py-8 text-lg md:text-xl rounded-xl md:rounded-2xl group"
              >
                {loading ? (
                  <><Loader2 className="mr-2 h-5 w-5 md:h-6 md:w-6 animate-spin" /> Gerando sua estratégia...</>
                ) : (
                  <><Sparkles className="mr-2 h-5 w-5 md:h-6 md:w-6 group-hover:rotate-12 transition-transform" /> GERAR ESTRATÉGIA PERSONALIZADA</>
                )}
              </Button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6 md:space-y-8"
          >
            <div className="glass p-6 md:p-12 rounded-2xl md:rounded-3xl border-brand-gold/30 gold-glow">
              <h3 className="text-2xl md:text-3xl font-headline font-bold mb-4 md:mb-6 text-brand-gold">Seu Roadmap Estratégico</h3>
              <div className="prose prose-invert max-w-none text-brand-ice/80 text-sm md:text-base leading-relaxed mb-6 md:mb-8">
                {result.strategySummary}
              </div>

              <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
                <div>
                  <h4 className="flex items-center gap-2 text-lg md:text-xl font-bold mb-3 md:mb-4">
                    <LayoutDashboard className="text-brand-gold w-5 h-5" /> Serviços Recomendados
                  </h4>
                  <ul className="space-y-2">
                    {result.recommendedServices.map((service, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs md:text-sm bg-white/5 p-3 rounded-lg border border-white/10">
                        <Sparkles className="w-4 h-4 text-brand-gold shrink-0" /> {service}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="flex items-center gap-2 text-lg md:text-xl font-bold mb-3 md:mb-4">
                    <Target className="text-brand-gold w-5 h-5" /> Benefícios Esperados
                  </h4>
                  <ul className="space-y-2">
                    {result.potentialBenefits.map((benefit, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs md:text-sm bg-white/5 p-3 rounded-lg border border-white/10">
                        <Users className="w-4 h-4 text-brand-gold shrink-0" /> {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-brand-gold/10 p-4 md:p-6 rounded-xl md:rounded-2xl border border-brand-gold/20 mb-6 md:mb-8">
                <h4 className="font-bold mb-2 text-sm md:text-base">Próximos Passos:</h4>
                <p className="text-xs md:text-sm opacity-80">{result.nextSteps}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <Button 
                  onClick={() => setResult(null)}
                  variant="outline"
                  className="w-full sm:flex-1 py-5 md:py-6 border-white/10 hover:bg-white/5"
                >
                  Refazer Análise
                </Button>
                <Button 
                  asChild
                  className="w-full sm:flex-[2] py-5 md:py-6 bg-brand-gold text-brand-blue font-bold text-base md:text-lg hover:bg-brand-orange"
                >
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                    ATIVAR ESTRATÉGIA <Send className="ml-2 w-4 h-4 md:w-5 md:h-5" />
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
