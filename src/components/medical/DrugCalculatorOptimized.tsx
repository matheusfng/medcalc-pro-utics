import React, { useState, useMemo } from 'react';
import { calculateConcentration, calculateInfusionRate } from '../../utils/drugCalculations';

interface Drug {
  id: string;
  name: string;
  presentation: string;
  standardDilution: any;
  dilutionOptions?: any[];
  doseRange: { min: number; max: number };
  doseUnit: string;
  fixedDose?: boolean;
  therapeutic?: any;
  warning?: string;
  effects?: any;
}

interface DrugCalculatorOptimizedProps {
  drug: Drug;
  weight: number;
}

export const DrugCalculatorOptimized: React.FC<DrugCalculatorOptimizedProps> = ({ drug, weight }) => {
  const [dose, setDose] = useState(drug.doseRange.min);
  const [selectedDilutionIndex, setSelectedDilutionIndex] = useState(0);

  // Lógica de diluição simplificada
  const selectedDilution = useMemo(() => {
    if (drug.dilutionOptions) {
      return drug.dilutionOptions[selectedDilutionIndex];
    }
    return drug.standardDilution;
  }, [drug.dilutionOptions, drug.standardDilution, selectedDilutionIndex]);

  // O cálculo da concentração é feito pela função utilitária e memorizado com useMemo
  const concentration = useMemo(() => 
    calculateConcentration(selectedDilution, drug.presentation),
    [selectedDilution, drug.presentation]
  );
  
  // O cálculo da infusão também é feito pela função utilitária
  const infusionRate = calculateInfusionRate({
    dose,
    weight,
    concentration,
    doseUnit: drug.doseUnit,
    isFixedDose: !!drug.fixedDose,
  });

  const minInfusion = calculateInfusionRate({ 
    dose: drug.doseRange.min, 
    weight, 
    concentration, 
    doseUnit: drug.doseUnit, 
    isFixedDose: !!drug.fixedDose 
  });
  
  const maxInfusion = calculateInfusionRate({ 
    dose: drug.doseRange.max, 
    weight, 
    concentration, 
    doseUnit: drug.doseUnit, 
    isFixedDose: !!drug.fixedDose 
  });

  return (
    <div className="relative glow-card p-6">
      {/* Header */}
      <div className="medical-gradient p-4 rounded-t-xl mb-4 -mx-6 -mt-6">
        <h3 className="text-2xl font-bold text-primary-foreground">{drug.name}</h3>
        <p className="text-primary-foreground/80 text-sm">Apresentação: {drug.presentation}</p>
        <p className="text-primary-foreground/80 text-sm">Peso: {weight} kg</p>
      </div>

      <div className="space-y-4">
        {/* Warning */}
        {drug.warning && (
          <div className="bg-warning/20 border border-warning/30 rounded-lg p-3">
            <p className="text-sm text-warning-foreground">⚠️ {drug.warning}</p>
          </div>
        )}

        {/* Seletor de Diluição (se aplicável) */}
        {drug.dilutionOptions && (
          <div className="glow-input p-4 rounded-xl">
            <label className="block text-sm font-medium text-foreground mb-2">Diluição Padrão</label>
            <select
              value={selectedDilutionIndex}
              onChange={(e) => setSelectedDilutionIndex(parseInt(e.target.value))}
              className="w-full px-4 py-2 rounded-lg bg-input border border-border text-foreground"
            >
              {drug.dilutionOptions.map((option, index) => (
                <option key={index} value={index}>
                  {option.name}
                </option>
              ))}
            </select>
            <div className="mt-3 p-3 bg-accent/20 rounded-lg border border-accent/30">
              <p className="text-xs text-muted-foreground">Concentração Final</p>
              <p className="text-lg font-bold neon-text">
                {concentration.toFixed(3)} {drug.doseUnit.startsWith('UI') ? 'UI/mL' : drug.id === 'fentanyl' ? 'mcg/mL' : 'mg/mL'}
              </p>
            </div>
          </div>
        )}
        
        {/* Slider de Dose */}
        <div className="glow-input p-5 rounded-xl">
          <div className="flex justify-between items-baseline mb-2">
            <label className="text-sm font-medium text-foreground">Dose ({drug.doseUnit})</label>
            <span className="text-2xl font-bold neon-text">{dose.toFixed(3)}</span>
          </div>
          <input
            type="range"
            min={drug.doseRange.min}
            max={drug.doseRange.max}
            step={(drug.doseRange.max - drug.doseRange.min) / 100}
            value={dose}
            onChange={(e) => setDose(parseFloat(e.target.value))}
            className="w-full h-3 bg-muted rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>{drug.doseRange.min}</span>
            <span>{drug.doseRange.max}</span>
          </div>
        </div>

        {/* Display de Resultado Final - COM MAIS DESTAQUE */}
        <div className="text-center p-6 hero-glow rounded-lg">
          <p className="text-sm text-foreground mb-2">Velocidade de Infusão</p>
          <p className="text-5xl font-bold text-primary animate-pulse">{infusionRate.toFixed(1)}</p>
          <p className="text-xl text-muted-foreground">mL/h</p>
        </div>

        {/* Infusion Range */}
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <p className="text-xs text-muted-foreground mb-1">Mínima</p>
            <p className="text-lg font-bold text-primary">{minInfusion.toFixed(1)}</p>
            <p className="text-xs text-muted-foreground">mL/h</p>
          </div>
          <div className="text-center p-3 bg-primary/20 rounded-lg border border-primary/30">
            <p className="text-xs text-foreground mb-1">Atual</p>
            <p className="text-xl font-bold text-primary">{infusionRate.toFixed(1)}</p>
            <p className="text-xs text-muted-foreground">mL/h</p>
          </div>
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <p className="text-xs text-muted-foreground mb-1">Máxima</p>
            <p className="text-lg font-bold text-success">{maxInfusion.toFixed(1)}</p>
            <p className="text-xs text-muted-foreground">mL/h</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full medical-gradient transition-all duration-300"
              style={{ width: `${Math.min(((infusionRate - minInfusion) / (maxInfusion - minInfusion)) * 100, 100)}%` }}
            />
          </div>
          <p className="text-center text-xs text-muted-foreground mt-1">
            {(((infusionRate - minInfusion) / (maxInfusion - minInfusion)) * 100).toFixed(0)}% da faixa
          </p>
        </div>

        {/* Therapeutic Info */}
        {drug.therapeutic && (
          <div className="hero-glow p-4 rounded-xl">
            <p className="text-sm font-semibold text-foreground mb-2">Informações Terapêuticas</p>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {drug.therapeutic.initial && (
                <div>
                  <p className="text-muted-foreground">Inicial</p>
                  <p className="text-foreground font-medium">{drug.therapeutic.initial} {drug.doseUnit}</p>
                </div>
              )}
              {drug.therapeutic.therapeutic && (
                <div>
                  <p className="text-muted-foreground">Terapêutica</p>
                  <p className="text-foreground font-medium">{drug.therapeutic.therapeutic} {drug.doseUnit}</p>
                </div>
              )}
              {drug.therapeutic.maximum && (
                <div>
                  <p className="text-muted-foreground">Máxima</p>
                  <p className="text-foreground font-medium">{drug.therapeutic.maximum} {drug.doseUnit}</p>
                </div>
              )}
              {drug.therapeutic.target && (
                <div className="col-span-2">
                  <p className="text-muted-foreground">Alvo</p>
                  <p className="neon-text font-medium">{drug.therapeutic.target}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Effects */}
        {drug.effects && (
          <div className="bg-accent/20 rounded-xl p-4">
            <p className="text-sm font-semibold text-foreground mb-2">Efeitos por Dose</p>
            <div className="space-y-1 text-sm">
              {drug.effects.low && <p className="text-muted-foreground">• {drug.effects.low}</p>}
              {drug.effects.medium && <p className="text-muted-foreground">• {drug.effects.medium}</p>}
              {drug.effects.high && <p className="text-muted-foreground">• {drug.effects.high}</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};