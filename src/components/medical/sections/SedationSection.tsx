
import { useState, useEffect } from "react";
import CalculatorCard from "../CalculatorCard";
import InputField from "../InputField";
import ResultDisplay from "../ResultDisplay";
import DoseProgressBar from "../DoseProgressBar";
import DoseSlider from "../DoseSlider";

const SedationSection = () => {
  // Midazolam State
  const [midazolamWeight, setMidazolamWeight] = useState("");
  const [midazolamDose, setMidazolamDose] = useState(0.05);
  const [midazolamDilution, setMidazolamDilution] = useState("1.0");
  const [midazolamResult, setMidazolamResult] = useState("");
  const [midazolamInfusionRate, setMidazolamInfusionRate] = useState(0);

  // Fentanil State
  const [fentanilWeight, setFentanilWeight] = useState("");
  const [fentanilDose, setFentanilDose] = useState(1);
  const [fentanilDilution, setFentanilDilution] = useState("10");
  const [fentanilResult, setFentanilResult] = useState("");
  const [fentanilInfusionRate, setFentanilInfusionRate] = useState(0);

  // Auto-calculate when dose or weight changes
  useEffect(() => {
    if (midazolamWeight && !isNaN(parseFloat(midazolamWeight))) {
      calculateMidazolam();
    }
  }, [midazolamDose, midazolamWeight, midazolamDilution]);

  useEffect(() => {
    if (fentanilWeight && !isNaN(parseFloat(fentanilWeight))) {
      calculateFentanil();
    }
  }, [fentanilDose, fentanilWeight, fentanilDilution]);

  const calculateMidazolam = () => {
    const weightNum = parseFloat(midazolamWeight);

    if (isNaN(weightNum) || weightNum <= 0) {
      setMidazolamResult('<strong>Erro:</strong> Insira peso válido.');
      setMidazolamInfusionRate(0);
      return;
    }

    const concentrationMgMl = parseFloat(midazolamDilution);
    const dosePerHour = midazolamDose * weightNum;
    const infusionRate = dosePerHour / concentrationMgMl;
    setMidazolamInfusionRate(infusionRate);

    const result = `
      Velocidade de Infusão para <strong>Midazolam</strong>:<br>
      <strong style="font-size: 1.5em; color: #2980b9;">${infusionRate.toFixed(2)} mL/hora</strong><br>
      <small>Dose: ${dosePerHour.toFixed(2)} mg/h</small>
    `;
    setMidazolamResult(result);
  };

  const calculateFentanil = () => {
    const weightNum = parseFloat(fentanilWeight);

    if (isNaN(weightNum) || weightNum <= 0) {
      setFentanilResult('<strong>Erro:</strong> Insira peso válido.');
      setFentanilInfusionRate(0);
      return;
    }

    const concentrationMcgMl = parseFloat(fentanilDilution);
    const dosePerHour = fentanilDose * weightNum;
    const infusionRate = dosePerHour / concentrationMcgMl;
    setFentanilInfusionRate(infusionRate);

    const result = `
      Velocidade de Infusão para <strong>Fentanil</strong>:<br>
      <strong style="font-size: 1.5em; color: #2980b9;">${infusionRate.toFixed(2)} mL/hora</strong><br>
      <small>Dose: ${dosePerHour.toFixed(2)} mcg/h</small>
    `;
    setFentanilResult(result);
  };

  const getMidazolamMinMax = () => {
    const weight = parseFloat(midazolamWeight) || 70;
    const concentration = parseFloat(midazolamDilution);
    const minRate = (0.02 * weight) / concentration;
    const maxRate = (0.3 * weight) / concentration;
    return { min: minRate, max: maxRate };
  };

  const getFentanilMinMax = () => {
    const weight = parseFloat(fentanilWeight) || 70;
    const concentration = parseFloat(fentanilDilution);
    const minRate = (0.5 * weight) / concentration;
    const maxRate = (5 * weight) / concentration;
    return { min: minRate, max: maxRate };
  };

  return (
    <div>
      <h2 className="text-4xl font-bold text-center text-gray-700 mb-6">
        😴 Sedação & Analgesia
      </h2>
      <p className="text-xl text-center text-gray-700 mb-8">
        Calculadoras para sedação e analgesia
      </p>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CalculatorCard title="Midazolam (Sedação)" icon="💤">
          <InputField
            label="Peso (kg):"
            value={midazolamWeight}
            onChange={setMidazolamWeight}
            placeholder="Ex: 70"
            min={1}
            max={200}
            className="mb-4"
          />

          <DoseSlider
            value={midazolamDose}
            onChange={setMidazolamDose}
            min={0.02}
            max={0.3}
            step={0.01}
            label="Dose (mg/kg/h):"
            unit="mg/kg/h"
            className="mb-4"
          />

          <InputField
            label="Diluição:"
            type="select"
            value={midazolamDilution}
            onChange={setMidazolamDilution}
            options={[
              { value: "1.0", label: "20mg/100mL (1.0 mg/mL) - Padrão" },
              { value: "1.6", label: "40mg/100mL (1.6 mg/mL) - Concentrada" }
            ]}
          />

          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400 mt-4">
            <strong>Doses:</strong> Terapêutica: 0.05-0.2 • Máxima: 0.3 mg/kg/h
          </div>

          <ResultDisplay 
            result={midazolamResult} 
            type="success" 
          />

          {midazolamInfusionRate > 0 && (
            <DoseProgressBar
              currentDose={midazolamInfusionRate}
              minDose={getMidazolamMinMax().min}
              maxDose={getMidazolamMinMax().max}
              unit="mL/h"
              label="Velocidade de Infusão"
            />
          )}
        </CalculatorCard>

        <CalculatorCard title="Fentanil (Analgesia)" icon="💊">
          <InputField
            label="Peso (kg):"
            value={fentanilWeight}
            onChange={setFentanilWeight}
            placeholder="Ex: 70"
            min={1}
            max={200}
            className="mb-4"
          />

          <DoseSlider
            value={fentanilDose}
            onChange={setFentanilDose}
            min={0.5}
            max={5}
            step={0.1}
            label="Dose (mcg/kg/h):"
            unit="mcg/kg/h"
            className="mb-4"
          />

          <InputField
            label="Diluição:"
            type="select"
            value={fentanilDilution}
            onChange={setFentanilDilution}
            options={[
              { value: "10", label: "1000mcg/100mL (10 mcg/mL) - Padrão" },
              { value: "20", label: "2000mcg/100mL (20 mcg/mL) - Concentrada" },
              { value: "50", label: "Puro 50mL (50 mcg/mL) - Seringa" }
            ]}
          />

          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400 mt-4">
            <strong>Doses:</strong> Terapêutica: 1-3 • Máxima: 5 mcg/kg/h
          </div>

          <ResultDisplay 
            result={fentanilResult} 
            type="success" 
          />

          {fentanilInfusionRate > 0 && (
            <DoseProgressBar
              currentDose={fentanilInfusionRate}
              minDose={getFentanilMinMax().min}
              maxDose={getFentanilMinMax().max}
              unit="mL/h"
              label="Velocidade de Infusão"
            />
          )}
        </CalculatorCard>
      </div>
    </div>
  );
};

export default SedationSection;
