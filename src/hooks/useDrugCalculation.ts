import { useState, useEffect } from "react";

export interface DrugCalculationResult {
  result: string;
  infusionRate: number;
}

export const useDrugCalculation = (
  weight: string,
  dose: number,
  dilution: string,
  drugName: string,
  customAmp?: string,
  customVol?: string
): DrugCalculationResult => {
  const [result, setResult] = useState("");
  const [infusionRate, setInfusionRate] = useState(0);

  useEffect(() => {
    if (weight && !isNaN(parseFloat(weight))) {
      calculateDVA();
    }
  }, [weight, dose, dilution, customAmp, customVol]);

  const calculateDVA = () => {
    const weightNum = parseFloat(weight);

    if (isNaN(weightNum) || weightNum <= 0) {
      setResult('<strong>Erro:</strong> Insira peso válido.');
      setInfusionRate(0);
      return;
    }

    let concentrationMgMl: number;

    if (dilution === 'custom') {
      const ampMg = parseFloat(customAmp || '0');
      const volMl = parseFloat(customVol || '0');
      if (isNaN(ampMg) || isNaN(volMl) || ampMg <= 0 || volMl <= 0) {
        setResult('<strong>Erro:</strong> Insira valores válidos para a diluição personalizada.');
        setInfusionRate(0);
        return;
      }
      concentrationMgMl = ampMg / volMl;
    } else {
      concentrationMgMl = parseFloat(dilution);
    }

    const calculatedInfusionRate = (dose * weightNum * 60) / (concentrationMgMl * 1000);
    setInfusionRate(calculatedInfusionRate);

    const calculatedResult = `
      Velocidade de Infusão para <strong>${drugName}</strong>:<br>
      <strong style="font-size: 1.5em; color: #2980b9;">${calculatedInfusionRate.toFixed(2)} mL/hora</strong>
    `;
    setResult(calculatedResult);
  };

  return { result, infusionRate };
};