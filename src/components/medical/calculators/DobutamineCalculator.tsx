import { useState } from "react";
import CalculatorCard from "../CalculatorCard";
import InputField from "../InputField";
import ResultDisplay from "../ResultDisplay";
import DoseProgressBar from "../DoseProgressBar";
import DoseSlider from "../DoseSlider";
import { useDrugCalculation } from "@/hooks/useDrugCalculation";

const DobutamineCalculator = () => {
  const [weight, setWeight] = useState("");
  const [dose, setDose] = useState(5);
  const [dilution, setDilution] = useState("4.0");

  const { result, infusionRate } = useDrugCalculation(
    weight,
    dose,
    dilution,
    'Dobutamina'
  );

  const getMinMax = () => {
    const weightNum = parseFloat(weight) || 70;
    const concentration = parseFloat(dilution);
    const minRate = (2.5 * weightNum * 60) / (concentration * 1000);
    const maxRate = (20 * weightNum * 60) / (concentration * 1000);
    return { min: minRate, max: maxRate };
  };

  return (
    <CalculatorCard title="Dobutamina (Inotrópico)" icon="💗">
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
        min={2.5}
        max={20}
        step={0.5}
        label="Dose (mcg/kg/min):"
        unit="mcg/kg/min"
        className="mb-4"
      />

      <InputField
        label="Diluição:"
        type="select"
        value={dilution}
        onChange={setDilution}
        options={[
          { value: "4.0", label: "4 amp (250mg/20mL) + SF 170mL → 4.0 mg/mL - Padrão" },
          { value: "1.0", label: "250mg/250mL (1.0 mg/mL)" },
          { value: "1.6", label: "400mg/250mL (1.6 mg/mL)" }
        ]}
      />

      <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400 mt-4">
        <strong>Doses:</strong> Terapêutica: 5-15 • Máxima: 20 mcg/kg/min
      </div>

      <ResultDisplay 
        result={result} 
        type="success" 
        reference="Ref: AHA Guidelines 2024"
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

export default DobutamineCalculator;