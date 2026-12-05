import { useState, useEffect } from "react";
import CalculatorCard from "../CalculatorCard";
import InputField from "../InputField";
import ResultDisplay from "../ResultDisplay";
import DoseProgressBar from "../DoseProgressBar";
import DoseSlider from "../DoseSlider";

const PotassiumCalculator = () => {
  const [weight, setWeight] = useState("");
  const [currentK, setCurrentK] = useState(2.8);
  const [targetK, setTargetK] = useState(4.0);
  const [replacementRate, setReplacementRate] = useState(10);
  const [result, setResult] = useState("");
  const [infusionRate, setInfusionRate] = useState(0);

  useEffect(() => {
    if (weight && !isNaN(parseFloat(weight))) {
      calculatePotassium();
    }
  }, [weight, currentK, targetK, replacementRate]);

  const calculatePotassium = () => {
    const weightNum = parseFloat(weight);

    if (isNaN(weightNum) || weightNum <= 0) {
      setResult('<strong>Erro:</strong> Insira peso válido.');
      setInfusionRate(0);
      return;
    }

    // Déficit de potássio: cada 1 mEq/L = 200-400 mEq déficit total
    const kDeficit = (targetK - currentK) * 300; // Usando valor médio de 300 mEq por unidade
    
    // KCl 19,1% = 2,56 mEq/mL
    const kclConcentration = 2.56; // mEq/mL
    const volumeNeeded = kDeficit / kclConcentration;
    
    // Diluição em SF 0,9% (máximo 40 mEq em 100mL)
    const maxKPerBag = 40; // mEq
    const volumePerBag = 100; // mL
    const numberOfBags = Math.ceil(kDeficit / maxKPerBag);
    const totalVolume = numberOfBags * volumePerBag;
    
    // Velocidade baseada na taxa de reposição
    const hours = kDeficit / replacementRate;
    const calculatedInfusionRate = totalVolume / hours;
    
    setInfusionRate(calculatedInfusionRate);

    const calculatedResult = `
      Reposição de <strong>Potássio (KCl 19,1%)</strong>:<br>
      <strong style="font-size: 1.5em; color: #2980b9;">${calculatedInfusionRate.toFixed(1)} mL/hora</strong><br>
      <small>Déficit: ${kDeficit.toFixed(0)} mEq em ${numberOfBags} bolsas</small><br>
      <small>Volume total: ${totalVolume} mL em ${hours.toFixed(1)}h</small><br>
      <small>⚠️ Máx: 40 mEq/h (acesso central) ou 10 mEq/h (periférico)</small>
    `;
    setResult(calculatedResult);
  };

  const getMinMax = () => {
    // Velocidades baseadas em limites de segurança
    const minRate = 50; // mL/h mínimo para reposição lenta
    const maxRate = 200; // mL/h máximo para acesso central
    return { min: minRate, max: maxRate };
  };

  return (
    <CalculatorCard title="Déficit de Potássio" icon="⚡">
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
          label="K+ Atual (mEq/L):"
          value={currentK.toString()}
          onChange={(value) => setCurrentK(parseFloat(value) || 2.8)}
          min={1.5}
          max={3.4}
        />
        <InputField
          label="K+ Alvo (mEq/L):"
          value={targetK.toString()}
          onChange={(value) => setTargetK(parseFloat(value) || 4.0)}
          min={3.5}
          max={5.0}
        />
      </div>

      <DoseSlider
        value={replacementRate}
        onChange={setReplacementRate}
        min={5}
        max={40}
        step={5}
        label="Taxa de Reposição (mEq/h):"
        unit="mEq/h"
        className="mb-4"
      />

      <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400 mt-4">
        <strong>Limites:</strong> Periférico: 10 mEq/h • Central: 40 mEq/h
      </div>

      <ResultDisplay 
        result={result} 
        type="success" 
        reference="Ref: Am J Med 2008; Potassium Guidelines"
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

export default PotassiumCalculator;