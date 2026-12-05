
import { Progress } from "@/components/ui/progress";

interface DoseProgressBarProps {
  currentDose: number;
  minDose: number;
  maxDose: number;
  unit: string;
  label: string;
}

const DoseProgressBar = ({ currentDose, minDose, maxDose, unit, label }: DoseProgressBarProps) => {
  const percentage = ((currentDose - minDose) / (maxDose - minDose)) * 100;
  const cappedPercentage = Math.max(0, Math.min(100, percentage));

  const getStatusInfo = () => {
    if (percentage < 30) return {
      label: 'Dose Baixa',
      color: 'bg-success text-success-foreground'
    };
    if (percentage < 70) return {
      label: 'Dose Moderada', 
      color: 'bg-warning text-warning-foreground'
    };
    return {
      label: 'Dose Alta',
      color: 'bg-destructive text-destructive-foreground'
    };
  };

  const statusInfo = getStatusInfo();

  return (
    <div className="mt-6 p-6 glow-card border-border/30">
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm font-semibold text-foreground">{label}</span>
        <span className="text-lg font-bold text-primary bg-primary/10 px-3 py-1 rounded-lg border border-primary/20">
          {currentDose.toFixed(2)} {unit}
        </span>
      </div>
      
      <Progress value={cappedPercentage} className="h-3 mb-3" />
      
      <div className="flex justify-between text-xs text-muted-foreground mb-4">
        <span>Mín: {minDose} {unit}</span>
        <span>Máx: {maxDose} {unit}</span>
      </div>
      
      <div className="text-center">
        <span className={`inline-block px-4 py-2 rounded-lg text-sm font-semibold ${statusInfo.color}`}>
          {statusInfo.label}
        </span>
      </div>
    </div>
  );
};

export default DoseProgressBar;
