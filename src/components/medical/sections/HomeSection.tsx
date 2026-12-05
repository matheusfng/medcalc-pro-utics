
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calculator, ArrowRight } from "lucide-react";

interface HomeSectionProps {
  onNavigateToScores?: () => void;
}

const HomeSection = ({ onNavigateToScores }: HomeSectionProps) => {
  const features = [
    {
      icon: "🚨",
      title: "Emergência",
      description: "IOT Sequência Rápida, Controle Glicêmico, Nefropatia por Contraste"
    },
    {
      icon: "💊",
      title: "Drogas Vasoativas",
      description: "Noradrenalina, Dopamina, Vasopressina com diluições personalizadas"
    },
    {
      icon: "😴",
      title: "Sedação & Analgesia", 
      description: "Midazolam, Fentanil, Dexmedetomidina, Propofol baseados em PADIS 2018"
    },
    {
      icon: "⚖️",
      title: "Eletrólitos",
      description: "Correção segura de Hiponatremia, Hipernatremia, Heparinização"
    },
    {
      icon: "📊",
      title: "Scores & Escalas",
      description: "NEWS, TIMI, NIH-Stroke para estratificação de risco"
    },
    {
      icon: "🫁",
      title: "Ventilação",
      description: "Suporte Ventilatório, Predição VNI, Recrutabilidade Pulmonar"
    }
  ];

  return (
    <div className="text-center relative max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="mb-16 px-4">
        <div className="hero-glow rounded-3xl p-12 shadow-2xl">
          <h1 className="text-6xl font-bold mb-6 neon-text text-primary">
            MedCalc Pro
          </h1>
          <p className="text-xl mb-4 text-foreground/90 max-w-2xl mx-auto">
            Calculadoras Médicas Avançadas para Medicina Intensiva
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Baseado nas mais recentes diretrizes da SCCM, ESICM, ATS e Medicina Baseada em Evidências
          </p>
        </div>
      </div>

      {/* Quick Access to Scores */}
      <div className="mb-12 glow-card border-accent/30 bg-gradient-to-r from-accent/5 to-primary/5">
        <div className="p-8 text-center">
          <Calculator className="h-12 w-12 text-accent mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4 text-foreground">
            Acesso Rápido aos Scores & Escalas
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Calculadoras de estratificação de risco e prognóstico médico baseadas nas mais recentes evidências científicas
          </p>
          {onNavigateToScores && (
            <Button 
              onClick={onNavigateToScores}
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              <Calculator className="h-5 w-5 mr-2" />
              Acessar Scores & Escalas
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          )}
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className={`glow-card group hover:transform hover:-translate-y-2 transition-all duration-300 cursor-pointer ${
              feature.title === 'Scores & Escalas' ? 'border-accent/50 bg-accent/5' : ''
            }`}
            onClick={feature.title === 'Scores & Escalas' ? onNavigateToScores : undefined}
          >
            <div className="p-8 text-center">
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-4 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
              {feature.title === 'Scores & Escalas' && (
                <div className="mt-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent/20 text-accent">
                    Acesso Rápido
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="mb-8 p-6 glow-card max-w-4xl mx-auto border-warning/30">
        <p className="text-warning font-medium">
          <strong>⚠️ Disclaimer Médico:</strong> Estas calculadoras são ferramentas auxiliares baseadas em evidências científicas. 
          O julgamento clínico sempre prevalece sobre qualquer resultado calculado.
        </p>
      </div>

      {/* Author Credit */}
      <div className="fixed bottom-6 right-6 glow-card px-4 py-3">
        <p className="text-muted-foreground text-sm font-medium">
          Criado por Matheus Fachini Nascimento
        </p>
      </div>
    </div>
  );
};

export default HomeSection;
