/**
 * Calcula a concentração final da solução.
 * A unidade padrão é mg/mL, exceto para UI.
 */
export const calculateConcentration = (dilution: any, presentation: string): number => {
  // Se a concentração já estiver definida na opção de diluição, use-a.
  if (dilution.concentration) {
    return dilution.concentration;
  }

  // Lógica de fallback (se a concentração não for pré-calculada)
  const presentationMatch = presentation.match(/(\d+\.?\d*)(mg|mcg|UI)\/(\d+\.?\d*)mL/);
  if (!presentationMatch) return 0; // Apresentação inválida

  const [, amountStr, unit, volumeStr] = presentationMatch;
  const amountPerAmpule = parseFloat(amountStr);
  const totalDrugAmount = amountPerAmpule * dilution.drug; // dilution.drug é o número de ampolas/frascos

  // O volume total é o diluente mais o volume das próprias ampolas.
  const volumePerAmpule = parseFloat(volumeStr);
  const totalVolume = dilution.diluent + (volumePerAmpule * dilution.drug);

  if (totalVolume === 0) return 0;
  
  let concentrationInMgPerMl = totalDrugAmount / totalVolume;

  // *** CORREÇÃO CRÍTICA ***
  // Converte mcg para mg para padronizar.
  if (unit === 'mcg') {
    concentrationInMgPerMl /= 1000;
  }
  
  // Para UI, a unidade é diferente (UI/mL)
  if (unit === 'UI') {
      return totalDrugAmount / totalVolume;
  }

  return concentrationInMgPerMl;
};

/**
 * Calcula a velocidade de infusão em mL/h.
 */
export const calculateInfusionRate = ({ 
  dose, 
  weight, 
  concentration, 
  doseUnit, 
  isFixedDose 
}: {
  dose: number;
  weight: number;
  concentration: number;
  doseUnit: string;
  isFixedDose?: boolean;
}): number => {
  if (concentration === 0) return 0;

  // Drogas com dose fixa (não dependem do peso)
  if (isFixedDose) {
    // Ex: Nitroglicerina (mcg/min)
    if (doseUnit === 'mcg/min') {
      const doseInMgPerHour = (dose / 1000) * 60;
      return doseInMgPerHour / concentration;
    }
    // Ex: Vasopressina (UI/min)
    if (doseUnit === 'UI/min') {
      const doseInUiPerHour = dose * 60;
      return doseInUiPerHour / concentration; // Concentração já está em UI/mL
    }
  }

  // Drogas com dose dependente do peso
  // Ex: Noradrenalina (mcg/kg/min)
  if (doseUnit === 'mcg/kg/min') {
    const doseInMgPerHour = (dose * weight * 60) / 1000;
    return doseInMgPerHour / concentration;
  }
  
  // Ex: Midazolam (mg/kg/h)
  if (doseUnit === 'mg/kg/h') {
    const doseInMgPerHour = dose * weight;
    return doseInMgPerHour / concentration;
  }

  // Ex: Fentanil (mcg/kg/h)
  if (doseUnit === 'mcg/kg/h') {
      const doseInMgPerHour = (dose * weight) / 1000;
      return doseInMgPerHour / concentration;
  }

  return 0; // Retorno padrão para unidades não tratadas
};