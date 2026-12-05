
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReactNode } from "react";

interface CalculatorCardProps {
  title: string;
  icon?: string;
  children: ReactNode;
  className?: string;
}

const CalculatorCard = ({ title, icon, children, className = "" }: CalculatorCardProps) => {
  return (
    <div className={`glow-card transition-all duration-300 hover:transform hover:-translate-y-1 ${className}`}>
      <div className="pb-6 p-6">
        <div className="flex items-center gap-3 text-foreground border-b border-border/30 pb-4">
          {icon && <span className="text-2xl">{icon}</span>}
          <span className="text-xl font-bold neon-text">{title}</span>
        </div>
      </div>
      <div className="space-y-6 px-6 pb-6">
        {children}
      </div>
    </div>
  );
};

export default CalculatorCard;
