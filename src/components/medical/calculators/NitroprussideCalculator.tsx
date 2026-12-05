import { useState, useEffect } from "react";
import CalculatorCard from "../CalculatorCard";
import InputField from "../InputField";
import ResultDisplay from "../ResultDisplay";
import DoseProgressBar from "../DoseProgressBar";
import DoseSlider from "../DoseSlider";

const NitroprussideCalculator = () => {
  const [weight, setWeight] = useState("");
  const [dose, setDose] = useState(0.5);
  const [result, setResult] = useState("");
  const [infusionRate, setInfusionRate] = useState(0);

  useEffect(() => {
    if (weight && !isNaN(parseFloat(weight))) {
      calculateNitroprusside();
    }
  }, [dose, weight]);

  const calculateNitroprusside = () => {
    const weightNum = parseFloat(weight);

    if (isNaN(weightNum) || weightNum <= 0) {
      setResult('<strong>Erro:</strong> Insira peso válido.');
      setInfusionRate(0);
      return;
    }

    const concentrationMgMl = 0.2;
    const calculatedInfusionRate = (dose * weightNum * 60) / (concentrationMgMl * 1000);
    setInfusionRate(calculatedInfusionRate);

    const calculatedResult = `
      Velocidade de Infusão para <strong>Nitroprussiato</strong>:<br>
      <strong style="font-size: 1.5em; color: #2980b9;">${calculatedInfusionRate.toFixed(2)} mL/hora</strong>
    `;
    setResult(calculatedResult);
  };

  const getMinMax = () => {
    const weightNum = parseFloat(weight) || 70;
    const concentration = 0.2;
    const minRate = (0.5 * weightNum * 60) / (concentration * 1000);
    const maxRate = (10 * weightNum * 60) / (concentration * 1000);
    return { min: minRate, max: maxRate };
  };

  return (
    <CalculatorCard title="Nipride (Nitroprussiato)" icon="🔵">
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
        min={0.5}
        max={10}
        step={0.1}
        label="Dose (mcg/kg/min):"
        unit="mcg/kg/min"
        className="mb-4"
      />

      <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400 mt-4">
        <strong>Doses:</strong> Terapêutica: 0.5-10 mcg/kg/min
      </div>

      <ResultDisplay 
        result={result} 
        type="success" 
        reference="Ref: ACC/AHA Heart Failure Guidelines 2022"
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

export default NitroprussideCalculator;