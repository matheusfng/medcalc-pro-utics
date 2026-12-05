import { useState, useEffect } from "react";
import CalculatorCard from "../CalculatorCard";
import InputField from "../InputField";
import ResultDisplay from "../ResultDisplay";
import DoseProgressBar from "../DoseProgressBar";
import DoseSlider from "../DoseSlider";

const HyponatremiaCalculator = () => {
  const [weight, setWeight] = useState("");
  const [currentNa, setCurrentNa] = useState(120);
  const [targetNa, setTargetNa] = useState(130);
  const [correctionRate, setCorrectionRate] = useState(8);
  const [result, setResult] = useState("");
  const [infusionRate, setInfusionRate] = useState(0);

  useEffect(() => {
    if (weight && !isNaN(parseFloat(weight))) {
      calculateHyponatremia();
    }
  }, [weight, currentNa, targetNa, correctionRate]);

  const calculateHyponatremia = () => {
    const weightNum = parseFloat(weight);

    if (isNaN(weightNum) || weightNum <= 0) {
      setResult('<strong>Erro:</strong> Insira peso válido.');
      setInfusionRate(0);
      return;
    }

    // Fórmula: Volume NaCl 3% = [(Na desejado - Na atual) × Peso × 0.6] / 513
    // 513 = concentração de NaCl 3% em mEq/L
    const naDeficit = targetNa - currentNa;
    const totalVolume = (naDeficit * weightNum * 0.6) / 513;
    const hours = naDeficit / correctionRate;
    const calculatedInfusionRate = totalVolume / hours;
    
    setInfusionRate(calculatedInfusionRate);

    const calculatedResult = `
      Correção de <strong>Hiponatremia com NaCl 3%</strong>:<br>
      <strong style="font-size: 1.5em; color: #2980b9;">${calculatedInfusionRate.toFixed(2)} mL/hora</strong><br>
      <small>Volume total: ${totalVolume.toFixed(1)} mL em ${hours.toFixed(1)} horas</small><br>
      <small>Correção: ${correctionRate} mEq/L/dia</small>
    `;
    setResult(calculatedResult);
  };

  const getMinMax = () => {
    const weightNum = parseFloat(weight) || 70;
    const minRate = (4 * weightNum * 0.6) / 513 / 24; // Correção mínima 4 mEq/L/dia
    const maxRate = (12 * weightNum * 0.6) / 513 / 12; // Correção máxima 12 mEq/L/dia
    return { min: minRate, max: maxRate };
  };

  return (
    <CalculatorCard title="Correção Hiponatremia" icon="🧂">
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
          onChange={(value) => setCurrentNa(parseFloat(value) || 120)}
          min={100}
          max={135}
        />
        <InputField
          label="Na+ Alvo (mEq/L):"
          value={targetNa.toString()}
          onChange={(value) => setTargetNa(parseFloat(value) || 130)}
          min={130}
          max={145}
        />
      </div>

      <DoseSlider
        value={correctionRate}
        onChange={setCorrectionRate}
        min={4}
        max={12}
        step={1}
        label="Taxa de Correção (mEq/L/dia):"
        unit="mEq/L/dia"
        className="mb-4"
      />

      <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400 mt-4">
        <strong>Doses:</strong> Segura: 4-8 • Máxima: 12 mEq/L/dia
      </div>

      <ResultDisplay 
        result={result} 
        type="success" 
        reference="Ref: Kidney Int 2017; Adrogué & Madias"
      />

      {infusionRate > 0 && (
        <DoseProgressBar
          currentDose={infusionRate}
          minDose={getMinMax().min}
          maxDose={getMinMax().max}
          unit="mL/h"
          label="Velocidade de Infusão NaCl 3%"
        />
      )}
    </CalculatorCard>
  );
};

export default HyponatremiaCalculator;