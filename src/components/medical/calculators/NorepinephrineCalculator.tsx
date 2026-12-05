import { useState } from "react";
import CalculatorCard from "../CalculatorCard";
import InputField from "../InputField";
import ResultDisplay from "../ResultDisplay";
import DoseProgressBar from "../DoseProgressBar";
import DoseSlider from "../DoseSlider";
import { useDrugCalculation } from "@/hooks/useDrugCalculation";

const NorepinephrineCalculator = () => {
  const [weight, setWeight] = useState("");
  const [dose, setDose] = useState(0.1);
  const [dilution, setDilution] = useState("0.1");
  const [customAmp, setCustomAmp] = useState("4");
  const [customVol, setCustomVol] = useState("100");

  const { result, infusionRate } = useDrugCalculation(
    weight,
    dose,
    dilution,
    'Noradrenalina',
    customAmp,
    customVol
  );

  const getMinMax = () => {
    const weightNum = parseFloat(weight) || 70;
    const concentration = dilution === 'custom' ? 
      (parseFloat(customAmp) || 4) / (parseFloat(customVol) || 100) : 
      parseFloat(dilution);
    const minRate = (0.01 * weightNum * 60) / (concentration * 1000);
    const maxRate = (0.5 * weightNum * 60) / (concentration * 1000);
    return { min: minRate, max: maxRate };
  };

  return (
    <CalculatorCard title="Noradrenalina (1ª Linha)" icon="🔴">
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
        max={0.5}
        step={0.01}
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
          { value: "0.1", label: "5 amp (4mg/4mL) + SG 180mL → 0.1 mg/mL - Padrão" },
          { value: "0.04", label: "4mg/100mL (0.04 mg/mL)" },
          { value: "0.08", label: "8mg/100mL (0.08 mg/mL)" },
          { value: "custom", label: "Personalizada" }
        ]}
      />

      {dilution === 'custom' && (
        <div className="grid grid-cols-2 gap-4 mt-4">
          <InputField
            label="Ampolas (mg):"
            value={customAmp}
            onChange={setCustomAmp}
            min={1}
            max={50}
          />
          <InputField
            label="Volume Total (mL):"
            value={customVol}
            onChange={setCustomVol}
            min={50}
            max={500}
          />
        </div>
      )}

      <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400 mt-4">
        <strong>Doses:</strong> Terapêutica: 0.01-0.5 mcg/kg/min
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

export default NorepinephrineCalculator;