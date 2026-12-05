import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScoreCalculator } from "@/types/scores";

interface ScoreCalculatorCardProps {
  calculator: ScoreCalculator;
  onClick: () => void;
}

const ScoreCalculatorCard = ({ calculator, onClick }: ScoreCalculatorCardProps) => {
  return (
    <Card 
      className="p-4 cursor-pointer glow-card transition-all duration-300 hover:transform hover:-translate-y-1 hover:border-primary/50"
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div className="text-2xl">{calculator.icon}</div>
        <div className="flex-1">
          <h4 className="font-semibold text-foreground">{calculator.name}</h4>
          <p className="text-sm text-muted-foreground mt-1">{calculator.description}</p>
          <Badge variant="outline" className="mt-2 text-xs">
            {calculator.category}
          </Badge>
        </div>
      </div>
    </Card>
  );
};

export default ScoreCalculatorCard;