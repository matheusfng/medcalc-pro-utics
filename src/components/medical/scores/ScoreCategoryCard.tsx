import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronRight } from "lucide-react";
import { ScoreCategory } from "@/types/scores";

interface ScoreCategoryCardProps {
  category: ScoreCategory;
  onClick: () => void;
}

const ScoreCategoryCard = ({ category, onClick }: ScoreCategoryCardProps) => {
  return (
    <Card 
      className="p-6 cursor-pointer glow-card transition-all duration-300 hover:transform hover:-translate-y-1 hover:border-primary/50"
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-4xl">{category.icon}</div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-foreground neon-text">
              {category.name}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {category.description}
            </p>
            <Badge variant="secondary" className="mt-2">
              {category.calculators.length} calculadora(s)
            </Badge>
          </div>
        </div>
        <ChevronRight className="h-6 w-6 text-muted-foreground" />
      </div>
    </Card>
  );
};

export default ScoreCategoryCard;