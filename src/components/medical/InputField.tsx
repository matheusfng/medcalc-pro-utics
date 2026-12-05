
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface InputFieldProps {
  label: string;
  type?: 'input' | 'select';
  inputType?: string;
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
  options?: { value: string; label: string }[];
  className?: string;
}

const InputField = ({
  label,
  type = 'input',
  inputType = 'number',
  value,
  onChange,
  placeholder,
  min,
  max,
  step,
  options = [],
  className = ""
}: InputFieldProps) => {
  return (
    <div className={`space-y-3 ${className}`}>
      <Label className="text-sm font-semibold text-foreground">{label}</Label>
      {type === 'input' ? (
        <Input
          type={inputType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          className="glow-input text-foreground placeholder:text-muted-foreground"
        />
      ) : (
        <Select value={value.toString()} onValueChange={onChange}>
          <SelectTrigger className="glow-input text-foreground">
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent className="glow-card border-border/50">
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value} className="text-foreground hover:bg-accent/10">
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </div>
  );
};

export default InputField;
