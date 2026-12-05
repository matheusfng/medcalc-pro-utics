import { useState, useEffect } from "react";
import CalculatorCard from "../CalculatorCard";
import InputField from "../InputField";
import ResultDisplay from "../ResultDisplay";
import DoseProgressBar from "../DoseProgressBar";
import DoseSlider from "../DoseSlider";

const VasopressinCalculator = () => {
  const [weight, setWeight] = useState("");
  const [dose, setDose] = useState(0.03);
  const [result, setResult] = useState("");
  const [infusionRate, setInfusionRate] = useState(0);

  useEffect(() => {
    if (weight && !isNaN(parseFloat(weight))) {
      calculateVasopressin();
    }
  }, [dose, weight]);

  const calculateVasopressin = () => {
    const weightNum = parseFloat(weight);

    if (isNaN(weightNum) || weightNum <= 0) {
      setResult('<strong>Erro:</strong> Insira peso válido.');
      setInfusionRate(0);
      return;
    }

    // Vasopressina: 20 U + SG 5% 100mL = 0.2 U/mL
    const concentrationUIMl = 0.2;
    // Dose em UI/min para mL/h
    const calculatedInfusionRate = (dose * 60) / concentrationUIMl;
    setInfusionRate(calculatedInfusionRate);

    const calculatedResult = `
      Velocidade de Infusão para <strong>Vasopressina</strong>:<br>
      <strong style="font-size: 1.5em; color: #2980b9;">${calculatedInfusionRate.toFixed(2)} mL/hora</strong>
    `;
    setResult(calculatedResult);
  };

  const getMinMax = () => {
    const concentrationUIMl = 0.2;
    const minRate = (0.01 * 60) / concentrationUIMl;
    const maxRate = (0.04 * 60) / concentrationUIMl;
    return { min: minRate, max: maxRate };
  };

  return (
    <CalculatorCard title="Vasopressina (Adjuvante)" icon="🔵">
      <InputField
        label="Peso (kg):"
        value={weight}
        onChange={setWeight}
        placeholder="Ex: 70"
        min={1}
        max={200}
        className="mb-4"
      />

      <DoseSlider
        value={dose}
        onChange={setDose}
        min={0.01}
        max={0.04}
        step={0.001}
        label="Dose (UI/min):"
        unit="UI/min"
        className="mb-4"
      />

      <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400 mt-4">
        <strong>Doses:</strong> Padrão: 0.03 • Máxima: 0.04 UI/min
      </div>

      <ResultDisplay 
        result={result} 
        type="success" 
        reference="Ref: Surviving Sepsis Campaign 2021"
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

export default VasopressinCalculator;