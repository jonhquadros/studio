
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Brain, Loader2, Target, Users, LayoutDashboard, Send, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
    <section id="ai-architect" className="py-20 md:py-32 bg-mesh relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent" />
      
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-gold/10 border border-brand-gold/20 text-brand-gold text-xs md:text-sm font-bold uppercase tracking-widest mb-6">
            <Brain className="w-4 h-4" /> Inteligência Artificial
          </div>
          <h2 className="text-3xl md:text-5xl font-headline mb-6 leading-tight">Arquiteto de Estratégia Digital</h2>
          <p className="text-brand-ice/60 text-base md:text-lg max-w-2xl mx-auto">Nossa IA exclusiva desenha agora mesmo um roadmap personalizado para o crescimento do seu negócio.</p>
        </div>

        {!result ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-6 md:p-12 rounded-3xl border-white/10 gold-glow"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-brand-ice/80 font-bold">Nome da Empresa</Label>
                  <Input 
                    required 
                    className="bg-white/5 border-white/10 h-14 focus:border-brand-gold/50 transition-colors" 
                    placeholder="Ex: Restaurante do João"
                    value={formData.companyName}
                    onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-brand-ice/80 font-bold">Nicho / Indústria</Label>
                  <Input 
                    required 
                    className="bg-white/5 border-white/10 h-14 focus:border-brand-gold/50 transition-colors" 
                    placeholder="Ex: Gastronomia"
                    value={formData.industry}
                    onChange={(e) => setFormData({...formData, industry: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-brand-ice/80 font-bold">Presença Digital Atual</Label>
                <Textarea 
                  required 
                  className="bg-white/5 border-white/10 min-h-[120px] focus:border-brand-gold/50 transition-colors" 
                  placeholder="Ex: Apenas Instagram, ou Site antigo..."
                  value={formData.currentDigitalPresence}
                  onChange={(e) => setFormData({...formData, currentDigitalPresence: e.target.value})}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-brand-ice/80 font-bold">Principais Objetivos</Label>
                  <Input 
                    required 
                    className="bg-white/5 border-white/10 h-14 focus:border-brand-gold/50 transition-colors" 
                    placeholder="Ex: Aumentar vendas no WhatsApp"
                    value={formData.mainGoals}
                    onChange={(e) => setFormData({...formData, mainGoals: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-brand-ice/80 font-bold">Público Alvo</Label>
                  <Input 
                    required 
                    className="bg-white/5 border-white/10 h-14 focus:border-brand-gold/50 transition-colors" 
                    placeholder="Ex: Jovens de 18-35 anos locais"
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({...formData, targetAudience: e.target.value})}
                  />
                </div>
              </div>

              <Button 
                disabled={loading}
                className="w-full bg-brand-gold hover:bg-brand-orange text-brand-blue font-black py-6 md:py-8 text-base md:text-xl rounded-2xl group shadow-lg shadow-brand-gold/20"
              >
                {loading ? (
                  <><Loader2 className="mr-2 h-5 w-5 md:h-6 md:w-6 animate-spin" /> Gerando sua estratégia...</>
                ) : (
                  <><Sparkles className="mr-2 h-5 w-5 md:h-6 md:w-6 group-hover:rotate-12 transition-transform" /> GERAR ESTRATÉGIA AGORA</>
                )}
              </Button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="glass p-8 md:p-12 rounded-3xl border-brand-gold/30 gold-glow relative">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <h3 className="text-2xl md:text-4xl font-headline font-bold text-brand-gold">Seu Roadmap Estratégico</h3>
                <Button 
                  onClick={() => setResult(null)}
                  variant="ghost"
                  className="text-brand-ice/40 hover:text-brand-gold self-start md:self-auto"
                >
                  <RotateCcw className="w-4 h-4 mr-2" /> Refazer
                </Button>
              </div>

              <div className="prose prose-invert max-w-none text-brand-ice/80 text-base md:text-lg leading-relaxed mb-10 border-l-2 border-brand-gold/30 pl-6 italic">
                {result.strategySummary}
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-10">
                <div className="space-y-4">
                  <h4 className="flex items-center gap-2 text-xl font-bold text-white">
                    <LayoutDashboard className="text-brand-gold w-5 h-5" /> Serviços Sugeridos
                  </h4>
                  <div className="grid gap-3">
                    {result.recommendedServices.map((service, i) => (
                      <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10 group hover:border-brand-gold/50 transition-colors">
                        <Sparkles className="w-4 h-4 text-brand-gold shrink-0 group-hover:scale-110 transition-transform" />
                        <span className="text-sm font-semibold">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="flex items-center gap-2 text-xl font-bold text-white">
                    <Target className="text-brand-gold w-5 h-5" /> Ganhos Previstos
                  </h4>
                  <div className="grid gap-3">
                    {result.potentialBenefits.map((benefit, i) => (
                      <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10 group hover:border-brand-gold/50 transition-colors">
                        <Users className="w-4 h-4 text-brand-gold shrink-0 group-hover:scale-110 transition-transform" />
                        <span className="text-sm font-semibold">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-brand-gold/10 p-6 md:p-8 rounded-2xl border border-brand-gold/20 mb-10">
                <h4 className="font-bold mb-3 text-brand-gold uppercase tracking-widest text-sm">Plano de Ação:</h4>
                <p className="text-base md:text-lg leading-relaxed opacity-90">{result.nextSteps}</p>
              </div>

              <Button 
                asChild
                className="w-full py-6 md:py-10 bg-brand-gold text-brand-blue font-black text-lg md:text-2xl hover:bg-brand-orange shadow-2xl shadow-brand-gold/30 rounded-2xl"
              >
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3">
                  ATIVAR ESTRATÉGIA AGORA <Send className="w-5 h-5 md:w-6 md:h-6 animate-pulse" />
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
