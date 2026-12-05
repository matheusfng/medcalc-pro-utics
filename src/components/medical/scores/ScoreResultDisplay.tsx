import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ScoreResult } from "@/types/scores";
import { AlertTriangle, CheckCircle, Info, XCircle } from "lucide-react";

interface ScoreResultDisplayProps {
  result: ScoreResult;
  scoreName: string;
  reference?: {
    title: string;
    authors: string;
    journal: string;
    year: number;
    pmid?: string;
    doi?: string;
  };
}

const ScoreResultDisplay = ({ result, scoreName, reference }: ScoreResultDisplayProps) => {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-success/20 text-success border-success/30';
      case 'moderate': return 'bg-warning/20 text-warning border-warning/30';
      case 'high': return 'bg-destructive/20 text-destructive border-destructive/30';
      case 'very-high': return 'bg-destructive/30 text-destructive border-destructive/50';
      default: return 'bg-muted/20 text-muted-foreground border-muted/30';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'low': return <CheckCircle className="h-5 w-5" />;
      case 'moderate': return <Info className="h-5 w-5" />;
      case 'high': return <AlertTriangle className="h-5 w-5" />;
      case 'very-high': return <XCircle className="h-5 w-5" />;
      default: return <Info className="h-5 w-5" />;
    }
  };

  const getRiskLabel = (level: string) => {
    switch (level) {
      case 'low': return 'Baixo Risco';
      case 'moderate': return 'Risco Moderado';
      case 'high': return 'Alto Risco';
      case 'very-high': return 'Risco Muito Alto';
      default: return 'Indefinido';
    }
  };

  return (
    <div className="space-y-6">
      {/* Resultado Principal */}
      <Card className="p-6 glow-card border-primary/20">
        <div className="text-center space-y-4">
          <div className="text-4xl font-bold text-primary neon-text">
            {result.value}
          </div>
          <Badge className={`text-lg px-4 py-2 flex items-center gap-2 mx-auto w-fit ${getRiskColor(result.riskLevel)}`}>
            {getRiskIcon(result.riskLevel)}
            {getRiskLabel(result.riskLevel)}
          </Badge>
          <p className="text-lg text-foreground font-medium">
            {result.interpretation}
          </p>
        </div>
      </Card>

      {/* Informações Adicionais */}
      <Accordion type="single" collapsible className="space-y-2">
        {result.recommendations && result.recommendations.length > 0 && (
          <AccordionItem value="recommendations" className="glow-card border-border/50 rounded-lg px-4">
            <AccordionTrigger className="text-foreground font-semibold">
              Recomendações Clínicas
            </AccordionTrigger>
            <AccordionContent className="space-y-2">
              {result.recommendations.map((rec, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-accent/10">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-foreground">{rec}</p>
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>
        )}

        {result.additionalInfo && (
          <AccordionItem value="additional" className="glow-card border-border/50 rounded-lg px-4">
            <AccordionTrigger className="text-foreground font-semibold">
              Informações Adicionais
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-muted-foreground leading-relaxed">{result.additionalInfo}</p>
            </AccordionContent>
          </AccordionItem>
        )}

        {reference && (
          <AccordionItem value="reference" className="glow-card border-border/50 rounded-lg px-4">
            <AccordionTrigger className="text-foreground font-semibold">
              Referência Científica
            </AccordionTrigger>
            <AccordionContent className="space-y-3">
              <div>
                <h4 className="font-semibold text-foreground">{reference.title}</h4>
                <p className="text-sm text-muted-foreground">
                  {reference.authors}
                </p>
                <p className="text-sm text-muted-foreground">
                  {reference.journal}, {reference.year}
                </p>
              </div>
              {(reference.pmid || reference.doi) && (
                <div className="flex gap-4 text-xs">
                  {reference.pmid && (
                    <span className="text-muted-foreground">PMID: {reference.pmid}</span>
                  )}
                  {reference.doi && (
                    <span className="text-muted-foreground">DOI: {reference.doi}</span>
                  )}
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        )}
      </Accordion>
    </div>
  );
};

export default ScoreResultDisplay;