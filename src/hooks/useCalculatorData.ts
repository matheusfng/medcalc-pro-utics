import { useState, useEffect } from 'react';
import calculatorsData from '@/data/calculators.json';

export interface Calculator {
  id: string;
  name: string;
  icon: string;
  category: string;
  lastUpdated: string;
  reference: string;
  keywords: string[];
  dilutions?: Array<{ value: string; label: string }>;
  doseRange?: {
    min: number;
    max: number;
    step: number;
    unit: string;
  };
  safeRange?: {
    low: number;
    high: number;
  };
  formula?: string;
  naclConcentration?: number;
  correctionRange?: {
    min: number;
    max: number;
    step: number;
    unit: string;
  };
  [key: string]: any; // Allow additional properties
}

export interface CalculatorSection {
  id: string;
  name: string;
  icon: string;
  description: string;
  lastUpdated: string;
  calculators: Calculator[];
}

export const useCalculatorData = () => {
  const [sections, setSections] = useState<CalculatorSection[]>([]);
  const [allCalculators, setAllCalculators] = useState<Calculator[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  useEffect(() => {
    setSections(calculatorsData.sections as CalculatorSection[]);
    setLastUpdated(calculatorsData.lastUpdated);
    
    // Flatten all calculators for search
    const flatCalculators = calculatorsData.sections.flatMap(section => 
      section.calculators as Calculator[]
    );
    setAllCalculators(flatCalculators as Calculator[]);
  }, []);

  const getCalculatorById = (id: string): Calculator | undefined => {
    return allCalculators.find(calc => calc.id === id);
  };

  const searchCalculators = (query: string): Calculator[] => {
    if (!query.trim()) return [];
    
    const searchTerm = query.toLowerCase();
    return allCalculators.filter(calc => 
      calc.name.toLowerCase().includes(searchTerm) ||
      calc.keywords.some(keyword => keyword.toLowerCase().includes(searchTerm)) ||
      calc.category.toLowerCase().includes(searchTerm)
    );
  };

  const getCalculatorsByCategory = (category: string): Calculator[] => {
    return allCalculators.filter(calc => calc.category === category);
  };

  return {
    sections,
    allCalculators,
    lastUpdated,
    getCalculatorById,
    searchCalculators,
    getCalculatorsByCategory
  };
};