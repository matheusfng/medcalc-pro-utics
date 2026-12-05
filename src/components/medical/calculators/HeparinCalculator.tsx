import { useState, useEffect } from "react";
import CalculatorCard from "../CalculatorCard";
import InputField from "../InputField";
import ResultDisplay from "../ResultDisplay";
import DoseProgressBar from "../DoseProgressBar";
import DoseSlider from "../DoseSlider";

const HeparinCalculator = () => {
  const [weight, setWeight] = useState("");
  const [indication, setIndication] = useState("tep");
  const [initialDose, setInitialDose] = useState(80);
  const [maintenanceDose, setMaintenanceDose] = useState(18);
  const [result, setResult] = useState("");
  const [infusionRate, setInfusionRate] = useState(0);

  useEffect(() => {
    if (weight && !isNaN(parseFloat(weight))) {
      calculateHeparin();
    }
  }, [weight, indication, initialDose, maintenanceDose]);

  const calculateHeparin = () => {
    const weightNum = parseFloat(weight);

    if (isNaN(weightNum) || weightNum <= 0) {
      setResult('<strong>Erro:</strong> Insira peso válido.');
      setInfusionRate(0);
      return;
    }

    // Dose de ataque em UI
    const bolusUnits = initialDose * weightNum;
    
    // Dose de manutenção em UI/h
    const maintenanceUnits = maintenanceDose * weightNum;
    
    // Conversão para mL/h (considerando 25.000 UI em 250mL = 100 UI/mL)
    const concentration = 100; // UI/mL
    const calculatedInfusionRate = maintenanceUnits / concentration;
    
    setInfusionRate(calculatedInfusionRate);

    const indicationsText = {
      tep: "TEP/TVP",
      iam: "IAM",
      acs: "Síndrome Coronária Aguda",
      outros: "Outras Indicações"
    };

    const calculatedResult = `
      Protocolo de <strong>Heparinização - ${indicationsText[indication as keyof typeof indicationsText]}</strong>:<br>
      <strong>Bolus:</strong> ${bolusUnits.toFixed(0)} UI IV<br>
      <strong>Manutenção:</strong> <span style="font-size: 1.5em; color: #2980b9;">${calculatedInfusionRate.toFixed(1)} mL/hora</span><br>
      <small>(${maintenanceUnits.toFixed(0)} UI/h)</small><br>
      <small>TTPa alvo: 1,5-2,5x controle em 6h</small>
    `;
    setResult(calculatedResult);
  };

  const getMinMax = () => {
    const weightNum = parseFloat(weight) || 70;
    const minRate = (12 * weightNum) / 100; // Dose mínima 12 UI/kg/h
    const maxRate = (25 * weightNum) / 100; // Dose máxima 25 UI/kg/h
    return { min: minRate, max: maxRate };
  };

  const getDoseRanges = () => {
    switch (indication) {
      case "tep":
        return { initial: [80, 80], maintenance: [18, 18] };
      case "iam":
        return { initial: [60, 70], maintenance: [12, 15] };
      case "acs":
        return { initial: [60, 70], maintenance: [12, 15] };
      default:
        return { initial: [70, 80], maintenance: [15, 18] };
    }
  };

  return (
    <CalculatorCard title="Protocolo de Heparinização" icon="🩸">
      <InputField
        label="Peso (kg):"
        value={weight}
        onChange={setWeight}
        placeholder="Ex: 70"
        min={1}
        max={200}
        className="mb-4"
      />

      <InputField
        label="Indicação:"
        type="select"
        value={indication}
        onChange={setIndication}
        options={[
          { value: "tep", label: "TEP/TVP (Tromboembolismo)" },
          { value: "iam", label: "IAM (Infarto Agudo do Miocárdio)" },
          { value: "acs", label: "Síndrome Coronária Aguda" },
          { value: "outros", label: "Outras Indicações" }
        ]}
        className="mb-4"
      />

      <DoseSlider
        value={initialDose}
        onChange={setInitialDose}
        min={60}
        max={100}
        step={5}
        label="Dose Inicial (UI/kg):"
        unit="UI/kg"
        className="mb-4"
      />

      <DoseSlider
        value={maintenanceDose}
        onChange={setMaintenanceDose}
        min={12}
        max={25}
        step={1}
        label="Manutenção (UI/kg/h):"
        unit="UI/kg/h"
        className="mb-4"
      />

      <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400 mt-4">
        <strong>Doses:</strong> Inicial: 60-80 UI/kg • Manutenção: 12-18 UI/kg/h
      </div>

      <ResultDisplay 
        result={result} 
        type="success" 
        reference="Ref: Chest Guidelines 2012; AHA/ACC 2020"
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

export default HeparinCalculator;