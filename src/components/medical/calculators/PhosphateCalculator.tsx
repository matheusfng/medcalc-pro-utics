import { useState, useEffect } from "react";
import CalculatorCard from "../CalculatorCard";
import InputField from "../InputField";
import ResultDisplay from "../ResultDisplay";
import DoseProgressBar from "../DoseProgressBar";
import DoseSlider from "../DoseSlider";

const PhosphateCalculator = () => {
  const [weight, setWeight] = useState("");
  const [currentP, setCurrentP] = useState(1.8);
  const [targetP, setTargetP] = useState(3.0);
  const [severity, setSeverity] = useState("moderate");
  const [result, setResult] = useState("");
  const [infusionRate, setInfusionRate] = useState(0);

  useEffect(() => {
    if (weight && !isNaN(parseFloat(weight))) {
      calculatePhosphate();
    }
  }, [weight, currentP, targetP, severity]);

  const calculatePhosphate = () => {
    const weightNum = parseFloat(weight);

    if (isNaN(weightNum) || weightNum <= 0) {
      setResult('<strong>Erro:</strong> Insira peso válido.');
      setInfusionRate(0);
      return;
    }

    // Doses baseadas na severidade
    let dosePerKg;
    let hours;
    
    switch (severity) {
      case "mild":
        dosePerKg = 0.16; // mmol/kg
        hours = 6;
        break;
      case "moderate":
        dosePerKg = 0.32; // mmol/kg
        hours = 6;
        break;
      case "severe":
        dosePerKg = 0.64; // mmol/kg
        hours = 6;
        break;
      default:
        dosePerKg = 0.32;
        hours = 6;
    }

    const totalDose = dosePerKg * weightNum; // mmol
    
    // Fosfato de potássio: 1 ampola = 2 mmol P + 4,4 mEq K+ em 5mL
    const ampolesNeeded = totalDose / 2;
    const volumeKPO4 = ampolesNeeded * 5; // mL
    
    // Diluição em 100mL de SF 0,9%
    const totalVolume = Math.ceil(ampolesNeeded) * 100; // Arredonda ampolas para cima
    const calculatedInfusionRate = totalVolume / hours;
    
    setInfusionRate(calculatedInfusionRate);

    const severityLabels = {
      mild: "Leve (2,0-2,4 mg/dL)",
      moderate: "Moderada (1,0-1,9 mg/dL)", 
      severe: "Grave (<1,0 mg/dL)"
    };

    const calculatedResult = `
      Correção de <strong>Hipofosfatemia ${severityLabels[severity as keyof typeof severityLabels]}</strong>:<br>
      <strong style="font-size: 1.5em; color: #2980b9;">${calculatedInfusionRate.toFixed(1)} mL/hora</strong><br>
      <small>Dose: ${totalDose.toFixed(1)} mmol (${Math.ceil(ampolesNeeded)} ampolas)</small><br>
      <small>Volume: ${totalVolume} mL em ${hours}h</small><br>
      <small>⚠️ Monitorar K+, Ca++, Mg++, função renal</small>
    `;
    setResult(calculatedResult);
  };

  const getMinMax = () => {
    const weightNum = parseFloat(weight) || 70;
    // Baseado em doses mínimas e máximas por severidade
    const minRate = (0.16 * weightNum * 100 / 2) / 6; // Dose leve
    const maxRate = (0.64 * weightNum * 100 / 2) / 4; // Dose grave em menos tempo
    return { min: minRate, max: maxRate };
  };

  return (
    <CalculatorCard title="Correção Hipofosfatemia" icon="🦴">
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
          label="P Atual (mg/dL):"
          value={currentP.toString()}
          onChange={(value) => setCurrentP(parseFloat(value) || 1.8)}
          min={0.5}
          max={2.4}
        />
        <InputField
          label="P Alvo (mg/dL):"
          value={targetP.toString()}
          onChange={(value) => setTargetP(parseFloat(value) || 3.0)}
          min={2.5}
          max={4.5}
        />
      </div>

      <InputField
        label="Severidade:"
        type="select"
        value={severity}
        onChange={setSeverity}
        options={[
          { value: "mild", label: "Leve (2,0-2,4 mg/dL) - 0,16 mmol/kg" },
          { value: "moderate", label: "Moderada (1,0-1,9 mg/dL) - 0,32 mmol/kg" },
          { value: "severe", label: "Grave (<1,0 mg/dL) - 0,64 mmol/kg" }
        ]}
        className="mb-4"
      />

      <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400 mt-4">
        <strong>Doses:</strong> Leve: 0,16 • Moderada: 0,32 • Grave: 0,64 mmol/kg
      </div>

      <ResultDisplay 
        result={result} 
        type="success" 
        reference="Ref: Crit Care Med 2014; Phosphate Guidelines"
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

export default PhosphateCalculator;