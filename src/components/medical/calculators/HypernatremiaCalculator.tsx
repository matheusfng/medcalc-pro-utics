import { useState, useEffect } from "react";
import CalculatorCard from "../CalculatorCard";
import InputField from "../InputField";
import ResultDisplay from "../ResultDisplay";
import DoseProgressBar from "../DoseProgressBar";
import DoseSlider from "../DoseSlider";

const HypernatremiaCalculator = () => {
  const [weight, setWeight] = useState("");
  const [currentNa, setCurrentNa] = useState(160);
  const [targetNa, setTargetNa] = useState(145);
  const [correctionRate, setCorrectionRate] = useState(10);
  const [fluidType, setFluidType] = useState("hypotonic");
  const [result, setResult] = useState("");
  const [infusionRate, setInfusionRate] = useState(0);

  useEffect(() => {
    if (weight && !isNaN(parseFloat(weight))) {
      calculateHypernatremia();
    }
  }, [weight, currentNa, targetNa, correctionRate, fluidType]);

  const calculateHypernatremia = () => {
    const weightNum = parseFloat(weight);

    if (isNaN(weightNum) || weightNum <= 0) {
      setResult('<strong>Erro:</strong> Insira peso válido.');
      setInfusionRate(0);
      return;
    }

    // Cálculo do déficit de água livre
    const tbw = weightNum * 0.6; // Água corporal total
    const waterDeficit = tbw * ((currentNa / targetNa) - 1);
    
    // Velocidade de correção
    const hours = (currentNa - targetNa) / (correctionRate / 24);
    const calculatedInfusionRate = (waterDeficit * 1000) / hours; // Conversão para mL
    
    setInfusionRate(calculatedInfusionRate);

    const fluidName = fluidType === "hypotonic" ? "SF 0,45%" : "SG 5%";
    const calculatedResult = `
      Correção de <strong>Hipernatremia com ${fluidName}</strong>:<br>
      <strong style="font-size: 1.5em; color: #2980b9;">${calculatedInfusionRate.toFixed(2)} mL/hora</strong><br>
      <small>Déficit de água: ${waterDeficit.toFixed(1)} L</small><br>
      <small>Correção em ${hours.toFixed(1)} horas</small>
    `;
    setResult(calculatedResult);
  };

  const getMinMax = () => {
    const weightNum = parseFloat(weight) || 70;
    const tbw = weightNum * 0.6;
    const minDeficit = tbw * 0.1; // Déficit mínimo
    const maxDeficit = tbw * 0.3; // Déficit máximo
    const minRate = (minDeficit * 1000) / 48; // 48h correção lenta
    const maxRate = (maxDeficit * 1000) / 24; // 24h correção rápida
    return { min: minRate, max: maxRate };
  };

  return (
    <CalculatorCard title="Correção Hipernatremia" icon="💧">
      <InputField
        label="Peso (kg):"
        value={weight}
        onChange={setWeight}
        placeholder="Ex: 70"
        min={1}
        max={200}
        className="mb-4"
      />

      <div className="grid grid-cols-2 gap-4 mb-4">
        <InputField
          label="Na+ Atual (mEq/L):"
          value={currentNa.toString()}
          onChange={(value) => setCurrentNa(parseFloat(value) || 160)}
          min={146}
          max={200}
        />
        <InputField
          label="Na+ Alvo (mEq/L):"
          value={targetNa.toString()}
          onChange={(value) => setTargetNa(parseFloat(value) || 145)}
          min={135}
          max={145}
        />
      </div>

      <DoseSlider
        value={correctionRate}
        onChange={setCorrectionRate}
        min={6}
        max={12}
        step={1}
        label="Taxa de Correção (mEq/L/dia):"
        unit="mEq/L/dia"
        className="mb-4"
      />

      <InputField
        label="Tipo de Fluido:"
        type="select"
        value={fluidType}
        onChange={setFluidType}
        options={[
          { value: "hypotonic", label: "SF 0,45% (Soro Fisiológico Hipotônico)" },
          { value: "dextrose", label: "SG 5% (Soro Glicosado)" }
        ]}
      />

      <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400 mt-4">
        <strong>Doses:</strong> Segura: 6-8 • Máxima: 12 mEq/L/dia
      </div>

      <ResultDisplay 
        result={result} 
        type="success" 
        reference="Ref: Am J Med 2013; Hypernatremia Guidelines"
      />

      {infusionRate > 0 && (
        <DoseProgressBar
          currentDose={infusionRate}
          minDose={getMinMax().min}
          maxDose={getMinMax().max}
          unit="mL/h"
          label="Velocidade de Infusão"
        />
      )}
    </CalculatorCard>
  );
};

export default HypernatremiaCalculator;