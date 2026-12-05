export interface ScoreParameter {
  id: string;
  label: string;
  type: 'number' | 'select' | 'boolean' | 'range';
  required: boolean;
  options?: { value: string | number; label: string; points?: number }[];
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  defaultValue?: string | number | boolean;
}

export interface ScoreResult {
  value: number;
  interpretation: string;
  riskLevel: 'low' | 'moderate' | 'high' | 'very-high';
  recommendations?: string[];
  additionalInfo?: string;
}

export interface ScoreCalculator {
  id: string;
  name: string;
  category: string;
  icon: string;
  description: string;
  parameters: ScoreParameter[];
  calculate: (values: Record<string, any>) => ScoreResult;
  reference: {
    title: string;
    authors: string;
    journal: string;
    year: number;
    pmid?: string;
    doi?: string;
  };
  clinicalContext: string;
  lastUpdated: string;
}

export interface ScoreCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  calculators: ScoreCalculator[];
}

export interface ScoreValues {
  [key: string]: string | number | boolean;
}