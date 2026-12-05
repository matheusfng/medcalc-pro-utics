import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { ScoreParameter } from "@/types/scores";

interface ScoreParameterInputProps {
  parameter: ScoreParameter;
  value: string | number | boolean;
  onChange: (value: string | number | boolean) => void;
}

const ScoreParameterInput = ({ parameter, value, onChange }: ScoreParameterInputProps) => {
  const renderInput = () => {
    switch (parameter.type) {
      case 'number':
        return (
          <Input
            type="number"
            value={value as number}
            onChange={(e) => onChange(Number(e.target.value))}
            min={parameter.min}
            max={parameter.max}
            step={parameter.step}
            className="glow-input text-foreground"
          />
        );
      
      case 'select':
        return (
          <Select value={value as string} onValueChange={onChange}>
            <SelectTrigger className="glow-input text-foreground">
              <SelectValue placeholder="Selecione uma opção" />
            </SelectTrigger>
            <SelectContent className="glow-card border-border/50">
              {parameter.options?.map((option) => (
                <SelectItem key={option.value} value={option.value.toString()}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      
      case 'boolean':
        return (
          <div className="flex items-center space-x-2">
            <Switch
              checked={value as boolean}
              onCheckedChange={onChange}
            />
            <Label className="text-sm text-muted-foreground">
              {value ? 'Sim' : 'Não'}
            </Label>
          </div>
        );
      
      case 'range':
        return (
          <div className="space-y-2">
            <Slider
              value={[value as number]}
              onValueChange={(values) => onChange(values[0])}
              min={parameter.min}
              max={parameter.max}
              step={parameter.step}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{parameter.min}</span>
              <span className="font-semibold text-foreground">{value}</span>
              <span>{parameter.max}</span>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="space-y-3">
      <Label className="text-sm font-semibold text-foreground">
        {parameter.label}
        {parameter.unit && <span className="text-muted-foreground"> ({parameter.unit})</span>}
        {parameter.required && <span className="text-destructive">*</span>}
      </Label>
      {renderInput()}
    </div>
  );
};

export default ScoreParameterInput;