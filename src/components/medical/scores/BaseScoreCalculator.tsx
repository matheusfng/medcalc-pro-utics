import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScoreCalculator, ScoreValues } from "@/types/scores";
import ScoreParameterInput from "./ScoreParameterInput";
import ScoreResultDisplay from "./ScoreResultDisplay";
import { Calculator, RotateCcw } from "lucide-react";

interface BaseScoreCalculatorProps {
  calculator: ScoreCalculator;
}

const BaseScoreCalculator = ({ calculator }: BaseScoreCalculatorProps) => {
  const [values, setValues] = useState<ScoreValues>({});
  const [result, setResult] = useState(null);

  // Initialize default values
  useEffect(() => {
    const defaultValues: ScoreValues = {};
    calculator.parameters.forEach(param => {
      if (param.defaultValue !== undefined) {
        defaultValues[param.id] = param.defaultValue;
      } else {
        // Set appropriate default based on type
        switch (param.type) {
          case 'number':
          case 'range':
            defaultValues[param.id] = param.min || 0;
            break;
          case 'boolean':
            defaultValues[param.id] = false;
            break;
          case 'select':
            defaultValues[param.id] = param.options?.[0]?.value || '';
            break;
          default:
            defaultValues[param.id] = '';
        }
      }
    });
    setValues(defaultValues);
  }, [calculator]);

  const handleValueChange = (paramId: string, value: string | number | boolean) => {
    setValues(prev => ({
      ...prev,
      [paramId]: value
    }));
  };

  const handleCalculate = () => {
    try {
      const calculationResult = calculator.calculate(values);
      setResult(calculationResult);
    } catch (error) {
      console.error('Erro no cálculo:', error);
    }
  };

  const handleReset = () => {
    const defaultValues: ScoreValues = {};
    calculator.parameters.forEach(param => {
      if (param.defaultValue !== undefined) {
        defaultValues[param.id] = param.defaultValue;
      } else {
        switch (param.type) {
          case 'number':
          case 'range':
            defaultValues[param.id] = param.min || 0;
            break;
          case 'boolean':
            defaultValues[param.id] = false;
            break;
          case 'select':
            defaultValues[param.id] = param.options?.[0]?.value || '';
            break;
          default:
            defaultValues[param.id] = '';
        }
      }
    });
    setValues(defaultValues);
    setResult(null);
  };

  const isFormValid = () => {
    return calculator.parameters.every(param => {
      if (!param.required) return true;
      const value = values[param.id];
      return value !== undefined && value !== '' && value !== null;
    });
  };

  return (
    <div className="glow-card transition-all duration-300 hover:transform hover:-translate-y-1">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center gap-3 text-foreground border-b border-border/30 pb-4 mb-6">
          <span className="text-2xl">{calculator.icon}</span>
          <div className="flex-1">
            <h3 className="text-xl font-bold neon-text">{calculator.name}</h3>
            <p className="text-sm text-muted-foreground">{calculator.description}</p>
          </div>
        </div>

        {/* Clinical Context */}
        <div className="mb-6 p-4 rounded-lg bg-accent/10 border border-border/30">
          <h4 className="font-semibold text-foreground mb-2">Contexto Clínico</h4>
          <p className="text-sm text-muted-foreground">{calculator.clinicalContext}</p>
        </div>

        {/* Parameters */}
        <div className="space-y-4 mb-6">
          {calculator.parameters.map(param => (
            <ScoreParameterInput
              key={param.id}
              parameter={param}
              value={values[param.id] || ''}
              onChange={(value) => handleValueChange(param.id, value)}
            />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mb-6">
          <Button
            onClick={handleCalculate}
            disabled={!isFormValid()}
            className="flex-1"
          >
            <Calculator className="h-4 w-4 mr-2" />
            Calcular
          </Button>
          <Button
            onClick={handleReset}
            variant="outline"
            className="px-4"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>

        {/* Result */}
        {result && (
          <ScoreResultDisplay
            result={result}
            scoreName={calculator.name}
            reference={calculator.reference}
          />
        )}
      </div>
    </div>
  );
};

export default BaseScoreCalculator;