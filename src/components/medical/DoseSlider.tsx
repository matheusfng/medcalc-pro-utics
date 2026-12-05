
import React from 'react';
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

interface DoseSliderProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  label: string;
  unit: string;
  className?: string;
}

const DoseSlider = ({
  value,
  onChange,
  min,
  max,
  step,
  label,
  unit,
  className = ""
}: DoseSliderProps) => {
  const handleSliderChange = (newValue: number[]) => {
    onChange(newValue[0]);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex justify-between items-center">
        <Label className="text-sm font-semibold text-foreground">{label}</Label>
        <span className="text-lg font-bold text-primary bg-primary/10 px-3 py-1 rounded-lg border border-primary/20">
          {value.toFixed(2)} {unit}
        </span>
      </div>
      
      <Slider
        value={[value]}
        onValueChange={handleSliderChange}
        min={min}
        max={max}
        step={step}
        className="w-full"
      />
      
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{min} {unit}</span>
        <span>{max} {unit}</span>
      </div>
    </div>
  );
};

export default DoseSlider;
