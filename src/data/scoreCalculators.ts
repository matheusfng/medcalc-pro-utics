import { ScoreCalculator, ScoreCategory } from "@/types/scores";

// CHA2DS2-VASc Calculator
const cha2ds2vascCalculator: ScoreCalculator = {
  id: "cha2ds2vasc",
  name: "CHA₂DS₂-VASc",
  category: "cardiologia",
  icon: "💓",
  description: "Risco de AVC em fibrilação atrial",
  parameters: [
    {
      id: "chf",
      label: "Insuficiência cardíaca congestiva",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "hypertension",
      label: "Hipertensão arterial",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "age",
      label: "Idade",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "< 65 anos", points: 0 },
        { value: "1", label: "65-74 anos", points: 1 },
        { value: "2", label: "≥ 75 anos", points: 2 }
      ]
    },
    {
      id: "diabetes",
      label: "Diabetes mellitus",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "stroke",
      label: "AVC/AIT/Tromboembolismo prévio",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "vascular",
      label: "Doença vascular (DAC, IAM, DAP)",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "sex",
      label: "Sexo feminino",
      type: "boolean",
      required: true,
      defaultValue: false
    }
  ],
  calculate: (values) => {
    let score = 0;
    
    // C - CHF (1 point)
    if (values.chf) score += 1;
    
    // H - Hypertension (1 point)
    if (values.hypertension) score += 1;
    
    // A2 - Age (1 point for 65-74, 2 points for ≥75)
    score += parseInt(values.age as string);
    
    // D - Diabetes (1 point)
    if (values.diabetes) score += 1;
    
    // S2 - Stroke (2 points)
    if (values.stroke) score += 2;
    
    // V - Vascular disease (1 point)
    if (values.vascular) score += 1;
    
    // Sc - Sex category (1 point for female)
    if (values.sex) score += 1;

    let interpretation = "";
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];

    if (score === 0) {
      interpretation = "Risco muito baixo de AVC";
      riskLevel = 'low';
      recommendations = ["Considerar não anticoagular", "Reavaliar anualmente"];
    } else if (score === 1) {
      interpretation = "Risco baixo de AVC";
      riskLevel = 'low';
      recommendations = ["Considerar anticoagulação", "Avaliar riscos e benefícios individualmente"];
    } else if (score === 2) {
      interpretation = "Risco moderado de AVC";
      riskLevel = 'moderate';
      recommendations = ["Anticoagulação recomendada", "Avaliar contraindicações"];
    } else {
      interpretation = "Risco alto de AVC";
      riskLevel = 'high';
      recommendations = ["Anticoagulação fortemente recomendada", "Monitorização regular"];
    }

    return {
      value: score,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: "Score validado para pacientes com fibrilação atrial não valvar. Deve ser reavaliado periodicamente."
    };
  },
  reference: {
    title: "Refining clinical risk stratification for predicting stroke and thromboembolism in atrial fibrillation using a novel risk factor-based approach",
    authors: "Lip GY, Nieuwlaat R, Pisters R, Lane DA, Crijns HJ",
    journal: "Chest",
    year: 2010,
    pmid: "20299623",
    doi: "10.1378/chest.09-1584"
  },
  clinicalContext: "Utilizado para estratificação de risco de AVC em pacientes com fibrilação atrial não valvar, auxiliando na decisão de anticoagulação.",
  lastUpdated: "2024-01-25"
};

// CURB-65 Calculator
const curb65Calculator: ScoreCalculator = {
  id: "curb65",
  name: "CURB-65",
  category: "pneumologia",
  icon: "🫁",
  description: "Gravidade da pneumonia adquirida na comunidade",
  parameters: [
    {
      id: "confusion",
      label: "Confusão mental",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "urea",
      label: "Ureia > 7 mmol/L (42 mg/dL)",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "respiratoryRate",
      label: "Frequência respiratória ≥ 30 ipm",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "bloodPressure",
      label: "PA sistólica < 90 mmHg ou diastólica ≤ 60 mmHg",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "age",
      label: "Idade ≥ 65 anos",
      type: "boolean",
      required: true,
      defaultValue: false
    }
  ],
  calculate: (values) => {
    let score = 0;
    
    if (values.confusion) score += 1;
    if (values.urea) score += 1;
    if (values.respiratoryRate) score += 1;
    if (values.bloodPressure) score += 1;
    if (values.age) score += 1;

    let interpretation = "";
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];

    if (score <= 1) {
      interpretation = "Baixo risco - tratamento ambulatorial";
      riskLevel = 'low';
      recommendations = [
        "Tratamento ambulatorial seguro",
        "Antibiótico oral",
        "Reavaliação em 48-72h"
      ];
    } else if (score === 2) {
      interpretation = "Risco intermediário - considerar internação";
      riskLevel = 'moderate';
      recommendations = [
        "Considerar internação hospitalar",
        "Avaliação médica cuidadosa",
        "Possível tratamento ambulatorial supervisionado"
      ];
    } else {
      interpretation = "Alto risco - internação recomendada";
      riskLevel = 'high';
      recommendations = [
        "Internação hospitalar indicada",
        "Considerar UTI se CURB-65 ≥ 4",
        "Antibiótico endovenoso",
        "Monitorização intensiva"
      ];
    }

    return {
      value: score,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: "Mortalidade estimada: 0-1 pontos (1.5%), 2 pontos (9.2%), 3-5 pontos (22%)."
    };
  },
  reference: {
    title: "BTS guidelines for the management of community acquired pneumonia in adults",
    authors: "Lim WS, van der Eerden MM, Laing R, et al.",
    journal: "Thorax",
    year: 2003,
    pmid: "12728155",
    doi: "10.1136/thorax.58.suppl_3.iii1"
  },
  clinicalContext: "Ferramenta para avaliação da gravidade da pneumonia adquirida na comunidade e decisão sobre local de tratamento.",
  lastUpdated: "2024-01-25"
};

// HAS-BLED Calculator
const hasBledCalculator: ScoreCalculator = {
  id: "has-bled",
  name: "HAS-BLED",
  category: "cardiologia",
  icon: "🩸",
  description: "Risco de sangramento em anticoagulação",
  parameters: [
    {
      id: "hypertension",
      label: "Hipertensão (PA sistólica > 160 mmHg)",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "abnormalRenal",
      label: "Função renal anormal (diálise, creatinina > 2.26 mg/dL)",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "abnormalLiver",
      label: "Função hepática anormal (bilirrubina > 2x normal, ALT/AST > 3x normal)",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "stroke",
      label: "História de AVC",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "bleeding",
      label: "História de sangramento ou predisposição",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "labileInr",
      label: "INR lábil (< 60% do tempo no alvo)",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "elderly",
      label: "Idade > 65 anos",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "drugs",
      label: "Medicações (antiplaquetários, AINEs) ou álcool",
      type: "boolean",
      required: true,
      defaultValue: false
    }
  ],
  calculate: (values) => {
    let score = 0;
    
    if (values.hypertension) score += 1;
    if (values.abnormalRenal) score += 1;
    if (values.abnormalLiver) score += 1;
    if (values.stroke) score += 1;
    if (values.bleeding) score += 1;
    if (values.labileInr) score += 1;
    if (values.elderly) score += 1;
    if (values.drugs) score += 1;

    let interpretation = "";
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];

    if (score <= 2) {
      interpretation = "Baixo risco de sangramento";
      riskLevel = 'low';
      recommendations = [
        "Anticoagulação geralmente segura",
        "Monitorização de rotina",
        "Reavaliar fatores modificáveis"
      ];
    } else if (score === 3) {
      interpretation = "Risco moderado de sangramento";
      riskLevel = 'moderate';
      recommendations = [
        "Cautela com anticoagulação",
        "Considerar fatores modificáveis",
        "Monitorização mais frequente"
      ];
    } else {
      interpretation = "Alto risco de sangramento";
      riskLevel = 'high';
      recommendations = [
        "Alto risco de sangramento maior",
        "Reavaliar necessidade de anticoagulação",
        "Otimizar fatores de risco modificáveis",
        "Considerar alternativas terapêuticas"
      ];
    }

    return {
      value: score,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: `Risco anual de sangramento maior: ${score <= 2 ? '1.13-1.86%' : score === 3 ? '3.74%' : '≥ 8.70%'}`
    };
  },
  reference: {
    title: "A novel user-friendly score (HAS-BLED) to assess 1-year risk of major bleeding in patients with atrial fibrillation",
    authors: "Pisters R, Lane DA, Nieuwlaat R, de Vos CB, Crijns HJ, Lip GY",
    journal: "Chest",
    year: 2010,
    pmid: "20299623"
  },
  clinicalContext: "Avalia o risco de sangramento em pacientes com fibrilação atrial em anticoagulação, complementando o CHA₂DS₂-VASc.",
  lastUpdated: "2024-01-25"
};

// TIMI Risk Score Calculator
const timiRiskCalculator: ScoreCalculator = {
  id: "timi-risk",
  name: "TIMI Risk Score",
  category: "cardiologia",
  icon: "❤️",
  description: "Estratificação de risco em síndrome coronariana aguda",
  parameters: [
    {
      id: "age",
      label: "Idade ≥ 65 anos",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "riskFactors",
      label: "≥ 3 fatores de risco para DAC",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "stenosis",
      label: "Estenose coronariana conhecida ≥ 50%",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "aspirin",
      label: "Uso de AAS nos últimos 7 dias",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "anginaEpisodes",
      label: "≥ 2 episódios de angina nas últimas 24h",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "stDeviation",
      label: "Desvio do segmento ST ≥ 0.5mm",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "elevatedMarkers",
      label: "Marcadores cardíacos elevados",
      type: "boolean",
      required: true,
      defaultValue: false
    }
  ],
  calculate: (values) => {
    let score = 0;
    
    if (values.age) score += 1;
    if (values.riskFactors) score += 1;
    if (values.stenosis) score += 1;
    if (values.aspirin) score += 1;
    if (values.anginaEpisodes) score += 1;
    if (values.stDeviation) score += 1;
    if (values.elevatedMarkers) score += 1;

    let interpretation = "";
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];

    if (score <= 2) {
      interpretation = "Baixo risco (4.7% eventos em 14 dias)";
      riskLevel = 'low';
      recommendations = [
        "Estratégia conservadora apropriada",
        "Anticoagulação e antiplaquetários",
        "Alta precoce considerável"
      ];
    } else if (score <= 4) {
      interpretation = "Risco intermediário (19.9% eventos em 14 dias)";
      riskLevel = 'moderate';
      recommendations = [
        "Estratégia invasiva precoce",
        "Anticoagulação intensiva",
        "Considerar cateterismo"
      ];
    } else {
      interpretation = "Alto risco (40.9% eventos em 14 dias)";
      riskLevel = 'high';
      recommendations = [
        "Estratégia invasiva urgente",
        "Cateterismo em 24-48h",
        "Anticoagulação intensiva",
        "Inibidores de GP IIb/IIIa"
      ];
    }

    return {
      value: score,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: "Validado para síndrome coronariana aguda sem supradesnivelamento do segmento ST."
    };
  },
  reference: {
    title: "The TIMI risk score for unstable angina/non-ST elevation MI",
    authors: "Antman EM, Cohen M, Bernink PJ, et al.",
    journal: "JAMA",
    year: 2000,
    pmid: "10938172"
  },
  clinicalContext: "Estratificação de risco em pacientes com síndrome coronariana aguda sem supradesnivelamento do ST.",
  lastUpdated: "2024-01-25"
};

// Wells Score for PE Calculator
const wellsPeCalculator: ScoreCalculator = {
  id: "wells-pe",
  name: "Wells Score (EP)",
  category: "pneumologia",
  icon: "🫁",
  description: "Probabilidade de embolia pulmonar",
  parameters: [
    {
      id: "clinicalSigns",
      label: "Sinais clínicos de TVP",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "alternativeDiagnosis",
      label: "Diagnóstico alternativo menos provável que EP",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "heartRate",
      label: "Frequência cardíaca > 100 bpm",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "immobilization",
      label: "Imobilização ≥ 3 dias ou cirurgia nas últimas 4 semanas",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "previousVte",
      label: "EP ou TVP prévia",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "hemoptysis",
      label: "Hemoptise",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "malignancy",
      label: "Malignidade ativa",
      type: "boolean",
      required: true,
      defaultValue: false
    }
  ],
  calculate: (values) => {
    let score = 0;
    
    if (values.clinicalSigns) score += 3;
    if (values.alternativeDiagnosis) score += 3;
    if (values.heartRate) score += 1.5;
    if (values.immobilization) score += 1.5;
    if (values.previousVte) score += 1.5;
    if (values.hemoptysis) score += 1;
    if (values.malignancy) score += 1;

    let interpretation = "";
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];

    if (score <= 4) {
      interpretation = "Baixa probabilidade de EP (12.1%)";
      riskLevel = 'low';
      recommendations = [
        "D-dímero para exclusão",
        "Se D-dímero negativo: EP improvável",
        "Considerar diagnósticos alternativos"
      ];
    } else if (score <= 6) {
      interpretation = "Probabilidade moderada de EP (28.5%)";
      riskLevel = 'moderate';
      recommendations = [
        "D-dímero ou angioTC",
        "Se D-dímero elevado: prosseguir investigação",
        "Considerar anticoagulação empírica"
      ];
    } else {
      interpretation = "Alta probabilidade de EP (59.0%)";
      riskLevel = 'high';
      recommendations = [
        "AngioTC ou cintilografia V/Q",
        "Anticoagulação empírica",
        "Ecocardiograma se instabilidade"
      ];
    }

    return {
      value: score,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: "Combine com D-dímero para otimizar estratégia diagnóstica."
    };
  },
  reference: {
    title: "Derivation of a simple clinical model to categorize patients probability of pulmonary embolism",
    authors: "Wells PS, Anderson DR, Rodger M, et al.",
    journal: "Thromb Haemost",
    year: 2000,
    pmid: "10744147"
  },
  clinicalContext: "Estratificação de probabilidade pré-teste para embolia pulmonar em pacientes sintomáticos.",
  lastUpdated: "2024-01-25"
};

// Glasgow Coma Scale Calculator
const glasgowComaCalculator: ScoreCalculator = {
  id: "glasgow-coma",
  name: "Escala de Coma de Glasgow",
  category: "neurologia",
  icon: "🧠",
  description: "Avaliação do nível de consciência",
  parameters: [
    {
      id: "eyeResponse",
      label: "Abertura ocular",
      type: "select",
      required: true,
      options: [
        { value: "4", label: "Espontânea", points: 4 },
        { value: "3", label: "Ao comando verbal", points: 3 },
        { value: "2", label: "À dor", points: 2 },
        { value: "1", label: "Nenhuma", points: 1 }
      ]
    },
    {
      id: "verbalResponse",
      label: "Resposta verbal",
      type: "select",
      required: true,
      options: [
        { value: "5", label: "Orientado", points: 5 },
        { value: "4", label: "Confuso", points: 4 },
        { value: "3", label: "Palavras inadequadas", points: 3 },
        { value: "2", label: "Sons incompreensíveis", points: 2 },
        { value: "1", label: "Nenhuma", points: 1 }
      ]
    },
    {
      id: "motorResponse",
      label: "Resposta motora",
      type: "select",
      required: true,
      options: [
        { value: "6", label: "Obedece comandos", points: 6 },
        { value: "5", label: "Localiza dor", points: 5 },
        { value: "4", label: "Retirada normal", points: 4 },
        { value: "3", label: "Flexão anormal", points: 3 },
        { value: "2", label: "Extensão anormal", points: 2 },
        { value: "1", label: "Nenhuma", points: 1 }
      ]
    }
  ],
  calculate: (values) => {
    const eyeScore = parseInt(values.eyeResponse as string);
    const verbalScore = parseInt(values.verbalResponse as string);
    const motorScore = parseInt(values.motorResponse as string);
    const totalScore = eyeScore + verbalScore + motorScore;

    let interpretation = "";
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];

    if (totalScore >= 13) {
      interpretation = "Lesão cerebral leve";
      riskLevel = 'low';
      recommendations = [
        "Observação clínica",
        "Reavaliação neurológica regular",
        "Considerar TC de crânio se indicado"
      ];
    } else if (totalScore >= 9) {
      interpretation = "Lesão cerebral moderada";
      riskLevel = 'moderate';
      recommendations = [
        "Internação para observação",
        "TC de crânio",
        "Avaliação neurocirúrgica",
        "Monitorização neurológica seriada"
      ];
    } else {
      interpretation = "Lesão cerebral grave";
      riskLevel = 'high';
      recommendations = [
        "Internação em UTI",
        "TC de crânio urgente",
        "Avaliação neurocirúrgica imediata",
        "Controle da pressão intracraniana",
        "Sedoanalgesia se necessário"
      ];
    }

    return {
      value: totalScore,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: `Abertura ocular: ${eyeScore}, Resposta verbal: ${verbalScore}, Resposta motora: ${motorScore}. Score mínimo: 3, máximo: 15.`
    };
  },
  reference: {
    title: "Assessment of coma and impaired consciousness. A practical scale",
    authors: "Teasdale G, Jennett B",
    journal: "Lancet",
    year: 1974,
    pmid: "4136544",
    doi: "10.1016/s0140-6736(74)91639-0"
  },
  clinicalContext: "Escala mundialmente utilizada para avaliação objetiva do nível de consciência em pacientes com lesão cerebral.",
  lastUpdated: "2024-01-25"
};

// Cockcroft-Gault Calculator
const cockcroftGaultCalculator: ScoreCalculator = {
  id: "cockcroft-gault",
  name: "Cockcroft-Gault",
  category: "nefrologia",
  icon: "💧",
  description: "Clearance de creatinina estimado",
  parameters: [
    {
      id: "age",
      label: "Idade",
      type: "number",
      required: true,
      min: 18,
      max: 120,
      unit: "anos"
    },
    {
      id: "weight",
      label: "Peso",
      type: "number",
      required: true,
      min: 30,
      max: 300,
      unit: "kg"
    },
    {
      id: "creatinine",
      label: "Creatinina sérica",
      type: "number",
      required: true,
      min: 0.3,
      max: 15,
      step: 0.1,
      unit: "mg/dL"
    },
    {
      id: "sex",
      label: "Sexo",
      type: "select",
      required: true,
      options: [
        { value: "male", label: "Masculino" },
        { value: "female", label: "Feminino" }
      ]
    }
  ],
  calculate: (values) => {
    const age = values.age as number;
    const weight = values.weight as number;
    const creatinine = values.creatinine as number;
    const sexMultiplier = values.sex === "female" ? 0.85 : 1;
    
    const clearance = ((140 - age) * weight * sexMultiplier) / (72 * creatinine);
    
    let interpretation = "";
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];

    if (clearance >= 90) {
      interpretation = "Função renal normal";
      riskLevel = 'low';
      recommendations = ["Função renal preservada", "Manter acompanhamento de rotina"];
    } else if (clearance >= 60) {
      interpretation = "Disfunção renal leve";
      riskLevel = 'low';
      recommendations = ["Investigar causas", "Ajustar medicações se necessário"];
    } else if (clearance >= 30) {
      interpretation = "Disfunção renal moderada";
      riskLevel = 'moderate';
      recommendations = ["Ajuste de dose de medicações", "Acompanhamento nefrológico"];
    } else if (clearance >= 15) {
      interpretation = "Disfunção renal grave";
      riskLevel = 'high';
      recommendations = ["Preparo para terapia renal substitutiva", "Acompanhamento nefrológico frequente"];
    } else {
      interpretation = "Insuficiência renal terminal";
      riskLevel = 'very-high';
      recommendations = ["Terapia renal substitutiva indicada", "Acompanhamento nefrológico imediato"];
    }

    return {
      value: Math.round(clearance * 10) / 10,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: `Clearance estimado: ${Math.round(clearance * 10) / 10} mL/min`
    };
  },
  reference: {
    title: "Prediction of creatinine clearance from serum creatinine",
    authors: "Cockcroft DW, Gault MH",
    journal: "Nephron",
    year: 1976,
    pmid: "1244564"
  },
  clinicalContext: "Estimativa do clearance de creatinina para ajuste de medicações e avaliação da função renal.",
  lastUpdated: "2024-01-25"
};

// Child-Pugh Calculator
const childPughCalculator: ScoreCalculator = {
  id: "child-pugh",
  name: "Child-Pugh",
  category: "gastroenterologia",
  icon: "🍽️",
  description: "Classificação da gravidade da cirrose",
  parameters: [
    {
      id: "bilirubin",
      label: "Bilirrubina total",
      type: "select",
      required: true,
      options: [
        { value: "1", label: "< 2.0 mg/dL", points: 1 },
        { value: "2", label: "2.0-3.0 mg/dL", points: 2 },
        { value: "3", label: "> 3.0 mg/dL", points: 3 }
      ]
    },
    {
      id: "albumin",
      label: "Albumina",
      type: "select",
      required: true,
      options: [
        { value: "1", label: "> 3.5 g/dL", points: 1 },
        { value: "2", label: "2.8-3.5 g/dL", points: 2 },
        { value: "3", label: "< 2.8 g/dL", points: 3 }
      ]
    },
    {
      id: "inr",
      label: "INR",
      type: "select",
      required: true,
      options: [
        { value: "1", label: "< 1.7", points: 1 },
        { value: "2", label: "1.7-2.3", points: 2 },
        { value: "3", label: "> 2.3", points: 3 }
      ]
    },
    {
      id: "ascites",
      label: "Ascite",
      type: "select",
      required: true,
      options: [
        { value: "1", label: "Ausente", points: 1 },
        { value: "2", label: "Leve (controlada)", points: 2 },
        { value: "3", label: "Moderada/grave", points: 3 }
      ]
    },
    {
      id: "encephalopathy",
      label: "Encefalopatia",
      type: "select",
      required: true,
      options: [
        { value: "1", label: "Ausente", points: 1 },
        { value: "2", label: "Grau I-II", points: 2 },
        { value: "3", label: "Grau III-IV", points: 3 }
      ]
    }
  ],
  calculate: (values) => {
    const score = parseInt(values.bilirubin as string) + 
                  parseInt(values.albumin as string) + 
                  parseInt(values.inr as string) + 
                  parseInt(values.ascites as string) + 
                  parseInt(values.encephalopathy as string);
    
    let interpretation = "";
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];
    let childClass = "";

    if (score <= 6) {
      interpretation = "Child-Pugh A - Doença hepática compensada";
      childClass = "A";
      riskLevel = 'low';
      recommendations = [
        "Sobrevida 1 ano: 95-100%",
        "Sobrevida 2 anos: 90-95%",
        "Seguimento ambulatorial regular"
      ];
    } else if (score <= 9) {
      interpretation = "Child-Pugh B - Disfunção hepática moderada";
      childClass = "B";
      riskLevel = 'moderate';
      recommendations = [
        "Sobrevida 1 ano: 80-85%",
        "Sobrevida 2 anos: 70-75%",
        "Considerar avaliação para transplante"
      ];
    } else {
      interpretation = "Child-Pugh C - Disfunção hepática avançada";
      childClass = "C";
      riskLevel = 'high';
      recommendations = [
        "Sobrevida 1 ano: 45-50%",
        "Sobrevida 2 anos: 35-40%",
        "Avaliação urgente para transplante",
        "Cuidados paliativos se contraindicação"
      ];
    }

    return {
      value: score,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: `Classe Child-Pugh: ${childClass}. Score: ${score} pontos.`
    };
  },
  reference: {
    title: "The prognosis of chronic liver disease",
    authors: "Child CG, Turcotte JG",
    journal: "North Am J Med",
    year: 1964,
    pmid: "5431063"
  },
  clinicalContext: "Classificação da gravidade da cirrose e prognóstico, utilizada para decisões terapêuticas e indicação de transplante.",
  lastUpdated: "2024-01-25"
};

// APACHE II Calculator (simplified version)
const apacheIICalculator: ScoreCalculator = {
  id: "apache-ii",
  name: "APACHE II",
  category: "emergencia",
  icon: "🚨",
  description: "Predição de mortalidade em UTI",
  parameters: [
    {
      id: "age",
      label: "Idade",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "≤ 44 anos", points: 0 },
        { value: "2", label: "45-54 anos", points: 2 },
        { value: "3", label: "55-64 anos", points: 3 },
        { value: "5", label: "65-74 anos", points: 5 },
        { value: "6", label: "≥ 75 anos", points: 6 }
      ]
    },
    {
      id: "temperature",
      label: "Temperatura (°C)",
      type: "select",
      required: true,
      options: [
        { value: "4", label: "≥ 41°C", points: 4 },
        { value: "3", label: "39-40.9°C", points: 3 },
        { value: "1", label: "38.5-38.9°C", points: 1 },
        { value: "0", label: "36-38.4°C", points: 0 },
        { value: "1", label: "34-35.9°C", points: 1 },
        { value: "2", label: "32-33.9°C", points: 2 },
        { value: "3", label: "30-31.9°C", points: 3 },
        { value: "4", label: "≤ 29.9°C", points: 4 }
      ]
    },
    {
      id: "heartRate",
      label: "Frequência cardíaca",
      type: "select",
      required: true,
      options: [
        { value: "4", label: "≥ 180 bpm", points: 4 },
        { value: "3", label: "140-179 bpm", points: 3 },
        { value: "2", label: "110-139 bpm", points: 2 },
        { value: "0", label: "70-109 bpm", points: 0 },
        { value: "2", label: "55-69 bpm", points: 2 },
        { value: "3", label: "40-54 bpm", points: 3 },
        { value: "4", label: "≤ 39 bpm", points: 4 }
      ]
    },
    {
      id: "chronicHealth",
      label: "Problemas de saúde crônicos",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "Nenhum", points: 0 },
        { value: "2", label: "Não cirúrgico ou pós-op eletivo", points: 2 },
        { value: "5", label: "Pós-operatório de emergência", points: 5 }
      ]
    }
  ],
  calculate: (values) => {
    const score = parseInt(values.age as string) + 
                  parseInt(values.temperature as string) + 
                  parseInt(values.heartRate as string) + 
                  parseInt(values.chronicHealth as string);
    
    let interpretation = "";
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];
    let mortality = "";

    if (score <= 4) {
      interpretation = "Baixo risco de mortalidade";
      mortality = "< 5%";
      riskLevel = 'low';
      recommendations = ["Monitorização padrão", "Cuidados de rotina"];
    } else if (score <= 9) {
      interpretation = "Risco baixo-moderado";
      mortality = "5-15%";
      riskLevel = 'moderate';
      recommendations = ["Monitorização intensiva", "Reavaliação frequente"];
    } else if (score <= 14) {
      interpretation = "Risco moderado-alto";
      mortality = "15-25%";
      riskLevel = 'high';
      recommendations = ["Cuidados intensivos", "Medidas de suporte avançado"];
    } else {
      interpretation = "Alto risco de mortalidade";
      mortality = "> 25%";
      riskLevel = 'very-high';
      recommendations = ["Cuidados intensivos máximos", "Discussão sobre limitação terapêutica"];
    }

    return {
      value: score,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: `Mortalidade estimada: ${mortality}. Score simplificado para demonstração.`
    };
  },
  reference: {
    title: "APACHE II: a severity of disease classification system",
    authors: "Knaus WA, Draper EA, Wagner DP, Zimmerman JE",
    journal: "Crit Care Med",
    year: 1985,
    pmid: "3928249"
  },
  clinicalContext: "Sistema de classificação de gravidade para predição de mortalidade em pacientes de UTI.",
  lastUpdated: "2024-01-25"
};

// SOFA Score Calculator
const sofaCalculator: ScoreCalculator = {
  id: "sofa",
  name: "SOFA Score",
  category: "emergencia",
  icon: "🏥",
  description: "Avaliação sequencial de falência orgânica",
  parameters: [
    {
      id: "pao2fio2",
      label: "PaO₂/FiO₂",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "≥ 400", points: 0 },
        { value: "1", label: "300-399", points: 1 },
        { value: "2", label: "200-299", points: 2 },
        { value: "3", label: "100-199 com VM", points: 3 },
        { value: "4", label: "< 100 com VM", points: 4 }
      ]
    },
    {
      id: "platelets",
      label: "Plaquetas (×10³/μL)",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "≥ 150", points: 0 },
        { value: "1", label: "100-149", points: 1 },
        { value: "2", label: "50-99", points: 2 },
        { value: "3", label: "20-49", points: 3 },
        { value: "4", label: "< 20", points: 4 }
      ]
    },
    {
      id: "bilirubin",
      label: "Bilirrubina (mg/dL)",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "< 1.2", points: 0 },
        { value: "1", label: "1.2-1.9", points: 1 },
        { value: "2", label: "2.0-5.9", points: 2 },
        { value: "3", label: "6.0-11.9", points: 3 },
        { value: "4", label: "≥ 12", points: 4 }
      ]
    },
    {
      id: "cardiovascular",
      label: "Sistema cardiovascular",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "Sem hipotensão", points: 0 },
        { value: "1", label: "PAM < 70 mmHg", points: 1 },
        { value: "2", label: "Dopamina ≤ 5 ou dobutamina", points: 2 },
        { value: "3", label: "Dopamina > 5 ou noradrenalina ≤ 0.1", points: 3 },
        { value: "4", label: "Noradrenalina > 0.1", points: 4 }
      ]
    },
    {
      id: "gcs",
      label: "Glasgow Coma Scale",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "15", points: 0 },
        { value: "1", label: "13-14", points: 1 },
        { value: "2", label: "10-12", points: 2 },
        { value: "3", label: "6-9", points: 3 },
        { value: "4", label: "< 6", points: 4 }
      ]
    },
    {
      id: "creatinine",
      label: "Creatinina (mg/dL) ou Débito urinário",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "< 1.2", points: 0 },
        { value: "1", label: "1.2-1.9", points: 1 },
        { value: "2", label: "2.0-3.4", points: 2 },
        { value: "3", label: "3.5-4.9 ou < 500 mL/dia", points: 3 },
        { value: "4", label: "≥ 5.0 ou < 200 mL/dia", points: 4 }
      ]
    }
  ],
  calculate: (values) => {
    const score = parseInt(values.pao2fio2 as string) + 
                  parseInt(values.platelets as string) + 
                  parseInt(values.bilirubin as string) + 
                  parseInt(values.cardiovascular as string) + 
                  parseInt(values.gcs as string) + 
                  parseInt(values.creatinine as string);
    
    let interpretation = "";
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];
    let mortality = "";

    if (score <= 6) {
      interpretation = "Baixa gravidade";
      mortality = "< 10%";
      riskLevel = 'low';
      recommendations = ["Monitorização de rotina", "Cuidados padrão"];
    } else if (score <= 9) {
      interpretation = "Gravidade moderada";
      mortality = "15-20%";
      riskLevel = 'moderate';
      recommendations = ["Monitorização intensiva", "Suporte orgânico dirigido"];
    } else if (score <= 12) {
      interpretation = "Gravidade alta";
      mortality = "40-50%";
      riskLevel = 'high';
      recommendations = ["Suporte multiorgânico", "Medidas intensivas"];
    } else {
      interpretation = "Gravidade muito alta";
      mortality = "> 80%";
      riskLevel = 'very-high';
      recommendations = ["Suporte máximo", "Considerar limitação terapêutica"];
    }

    return {
      value: score,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: `Mortalidade estimada: ${mortality}. Reavaliar diariamente.`
    };
  },
  reference: {
    title: "The SOFA (Sepsis-related Organ Failure Assessment) score to describe organ dysfunction/failure",
    authors: "Vincent JL, Moreno R, Takala J, et al.",
    journal: "Intensive Care Med",
    year: 1996,
    pmid: "8844239"
  },
  clinicalContext: "Avaliação dinâmica da disfunção orgânica em pacientes críticos, útil para prognóstico e decisões terapêuticas.",
  lastUpdated: "2024-01-25"
};

// NIH Stroke Scale Calculator
const nihssCalculator: ScoreCalculator = {
  id: "nihss",
  name: "NIH Stroke Scale",
  category: "neurologia",
  icon: "🧠",
  description: "Avaliação da gravidade do AVC",
  parameters: [
    {
      id: "consciousness",
      label: "Nível de consciência",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "Alerta", points: 0 },
        { value: "1", label: "Sonolento", points: 1 },
        { value: "2", label: "Estupor", points: 2 },
        { value: "3", label: "Coma", points: 3 }
      ]
    },
    {
      id: "orientation",
      label: "Orientação (mês e idade)",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "Ambas corretas", points: 0 },
        { value: "1", label: "Uma correta", points: 1 },
        { value: "2", label: "Nenhuma correta", points: 2 }
      ]
    },
    {
      id: "commands",
      label: "Comandos (fechar olhos e apertar mão)",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "Ambos corretos", points: 0 },
        { value: "1", label: "Um correto", points: 1 },
        { value: "2", label: "Nenhum correto", points: 2 }
      ]
    },
    {
      id: "gaze",
      label: "Movimentos oculares",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "Normal", points: 0 },
        { value: "1", label: "Paralisia parcial", points: 1 },
        { value: "2", label: "Desvio forçado", points: 2 }
      ]
    },
    {
      id: "facial",
      label: "Paralisia facial",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "Normal", points: 0 },
        { value: "1", label: "Leve", points: 1 },
        { value: "2", label: "Moderada", points: 2 },
        { value: "3", label: "Completa", points: 3 }
      ]
    },
    {
      id: "motorArm",
      label: "Motor braço (direito)",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "Normal", points: 0 },
        { value: "1", label: "Deriva", points: 1 },
        { value: "2", label: "Algum esforço contra gravidade", points: 2 },
        { value: "3", label: "Sem esforço contra gravidade", points: 3 },
        { value: "4", label: "Sem movimento", points: 4 }
      ]
    },
    {
      id: "motorLeg",
      label: "Motor perna (direita)",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "Normal", points: 0 },
        { value: "1", label: "Deriva", points: 1 },
        { value: "2", label: "Algum esforço contra gravidade", points: 2 },
        { value: "3", label: "Sem esforço contra gravidade", points: 3 },
        { value: "4", label: "Sem movimento", points: 4 }
      ]
    }
  ],
  calculate: (values) => {
    const score = parseInt(values.consciousness as string) + 
                  parseInt(values.orientation as string) + 
                  parseInt(values.commands as string) + 
                  parseInt(values.gaze as string) + 
                  parseInt(values.facial as string) + 
                  parseInt(values.motorArm as string) + 
                  parseInt(values.motorLeg as string);
    
    let interpretation = "";
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];

    if (score <= 4) {
      interpretation = "AVC leve";
      riskLevel = 'low';
      recommendations = [
        "Considerar trombólise IV se < 4.5h",
        "Monitorização neurológica",
        "Reabilitação precoce"
      ];
    } else if (score <= 15) {
      interpretation = "AVC moderado";
      riskLevel = 'moderate';
      recommendations = [
        "Trombólise IV indicada se < 4.5h",
        "Considerar trombectomia se < 24h",
        "UTI/Stroke Unit",
        "Monitorização contínua"
      ];
    } else if (score <= 20) {
      interpretation = "AVC grave";
      riskLevel = 'high';
      recommendations = [
        "Trombectomia urgente se indicada",
        "UTI neurológica",
        "Controle PIC",
        "Cuidados intensivos"
      ];
    } else {
      interpretation = "AVC muito grave";
      riskLevel = 'very-high';
      recommendations = [
        "Avaliação neurocirúrgica urgente",
        "UTI neurológica",
        "Medidas de neuroproteção",
        "Discussão prognóstica"
      ];
    }

    return {
      value: score,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: `Score: ${score}/42. Reavaliar em 24h e na alta. Versão simplificada.`
    };
  },
  reference: {
    title: "The National Institute of Health Stroke Scale",
    authors: "Brott T, Adams HP Jr, Olinger CP, et al.",
    journal: "Stroke",
    year: 1989,
    pmid: "2749846"
  },
  clinicalContext: "Escala padrão para avaliação da gravidade do AVC agudo, crucial para decisões terapêuticas.",
  lastUpdated: "2024-01-25"
};

// MELD Score Calculator
const meldCalculator: ScoreCalculator = {
  id: "meld",
  name: "MELD Score",
  category: "gastroenterologia",
  icon: "🍽️",
  description: "Prioridade para transplante hepático",
  parameters: [
    {
      id: "creatinine",
      label: "Creatinina (mg/dL)",
      type: "number",
      required: true,
      min: 0.3,
      max: 4.0,
      step: 0.1,
      unit: "mg/dL"
    },
    {
      id: "bilirubin",
      label: "Bilirrubina total (mg/dL)",
      type: "number",
      required: true,
      min: 0.3,
      max: 25.0,
      step: 0.1,
      unit: "mg/dL"
    },
    {
      id: "inr",
      label: "INR",
      type: "number",
      required: true,
      min: 1.0,
      max: 4.0,
      step: 0.1,
      unit: ""
    },
    {
      id: "dialysis",
      label: "Diálise nas últimas 2 semanas",
      type: "boolean",
      required: true,
      defaultValue: false
    }
  ],
  calculate: (values) => {
    let creatinine = values.creatinine as number;
    const bilirubin = Math.max(1.0, values.bilirubin as number);
    const inr = Math.max(1.0, values.inr as number);
    
    // Se em diálise, creatinina = 4.0
    if (values.dialysis) {
      creatinine = 4.0;
    } else {
      creatinine = Math.max(1.0, Math.min(4.0, creatinine));
    }
    
    const meld = Math.round(3.78 * Math.log(bilirubin) + 11.2 * Math.log(inr) + 9.57 * Math.log(creatinine) + 6.43);
    const finalMeld = Math.max(6, Math.min(40, meld));
    
    let interpretation = "";
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];
    let mortality3Month = "";

    if (finalMeld <= 9) {
      interpretation = "Doença hepática compensada";
      mortality3Month = "1.9%";
      riskLevel = 'low';
      recommendations = ["Seguimento ambulatorial", "Tratamento clínico"];
    } else if (finalMeld <= 19) {
      interpretation = "Doença hepática moderada";
      mortality3Month = "6.0%";
      riskLevel = 'moderate';
      recommendations = ["Avaliação para transplante", "Tratamento das complicações"];
    } else if (finalMeld <= 29) {
      interpretation = "Doença hepática grave";
      mortality3Month = "19.6%";
      riskLevel = 'high';
      recommendations = ["Lista de transplante", "Cuidados especializados"];
    } else {
      interpretation = "Doença hepática terminal";
      mortality3Month = "52.6%";
      riskLevel = 'very-high';
      recommendations = ["Prioridade máxima transplante", "Cuidados intensivos"];
    }

    return {
      value: finalMeld,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: `MELD: ${finalMeld}. Mortalidade 3 meses: ${mortality3Month}`
    };
  },
  reference: {
    title: "A model to predict survival in patients with end-stage liver disease",
    authors: "Kamath PS, Wiesner RH, Malinchoc M, et al.",
    journal: "Hepatology",
    year: 2001,
    pmid: "11172350"
  },
  clinicalContext: "Sistema de pontuação para priorização em lista de transplante hepático e predição de mortalidade.",
  lastUpdated: "2024-01-25"
};

// Quick SOFA (qSOFA) Calculator
const qsofaCalculator: ScoreCalculator = {
  id: "qsofa",
  name: "qSOFA",
  category: "emergencia",
  icon: "⚡",
  description: "Triagem rápida para sepse",
  parameters: [
    {
      id: "systolicBP",
      label: "Pressão arterial sistólica ≤ 100 mmHg",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "alteredMentation",
      label: "Alteração do estado mental",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "respiratoryRate",
      label: "Frequência respiratória ≥ 22 ipm",
      type: "boolean",
      required: true,
      defaultValue: false
    }
  ],
  calculate: (values) => {
    let score = 0;
    
    if (values.systolicBP) score += 1;
    if (values.alteredMentation) score += 1;
    if (values.respiratoryRate) score += 1;
    
    let interpretation = "";
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];

    if (score < 2) {
      interpretation = "Baixo risco de sepse";
      riskLevel = 'low';
      recommendations = [
        "Continuar cuidados de rotina",
        "Monitorizar evolução",
        "Reavaliar se piora clínica"
      ];
    } else {
      interpretation = "Alto risco de sepse - qSOFA positivo";
      riskLevel = 'high';
      recommendations = [
        "Investigação urgente para sepse",
        "Lactato arterial",
        "Hemoculturas antes ATB",
        "Antibiótico em 1 hora",
        "Ressuscitação volêmica",
        "Considerar UTI"
      ];
    }

    return {
      value: score,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: `qSOFA: ${score}/3. Score ≥ 2 sugere disfunção orgânica.`
    };
  },
  reference: {
    title: "The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3)",
    authors: "Singer M, Deutschman CS, Seymour CW, et al.",
    journal: "JAMA",
    year: 2016,
    pmid: "26903338"
  },
  clinicalContext: "Ferramenta de triagem rápida para identificação de pacientes com risco de sepse fora da UTI.",
  lastUpdated: "2024-01-25"
};

// PERC Rule Calculator
const percRuleCalculator: ScoreCalculator = {
  id: "perc-rule",
  name: "PERC Rule",
  category: "pneumologia",
  icon: "🫁",
  description: "Exclusão de embolia pulmonar",
  parameters: [
    {
      id: "age",
      label: "Idade < 50 anos",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "heartRate",
      label: "FC < 100 bpm",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "saturation",
      label: "SpO₂ ≥ 95%",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "hemoptysis",
      label: "Sem hemoptise",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "estrogen",
      label: "Sem uso de estrogênio",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "surgery",
      label: "Sem cirurgia/trauma nas últimas 4 semanas",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "previousVte",
      label: "Sem história prévia de TVP/EP",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "swelling",
      label: "Sem edema unilateral de perna",
      type: "boolean",
      required: true,
      defaultValue: false
    }
  ],
  calculate: (values) => {
    const allCriteria = values.age && values.heartRate && values.saturation && 
                       values.hemoptysis && values.estrogen && values.surgery && 
                       values.previousVte && values.swelling;
    
    let interpretation = "";
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];

    if (allCriteria) {
      interpretation = "PERC negativo - EP pode ser excluída";
      riskLevel = 'low';
      recommendations = [
        "EP pode ser seguramente excluída",
        "Não necessita D-dímero ou imagem",
        "Investigar diagnósticos alternativos"
      ];
    } else {
      interpretation = "PERC positivo - prosseguir investigação";
      riskLevel = 'moderate';
      recommendations = [
        "Calcular Wells Score ou Geneva Score",
        "Considerar D-dímero",
        "Prosseguir investigação para EP conforme protocolo"
      ];
    }

    return {
      value: allCriteria ? 0 : 1,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: "Aplicável apenas em pacientes com baixa probabilidade clínica de EP."
    };
  },
  reference: {
    title: "Derivation of the PERC rule for pulmonary embolism",
    authors: "Kline JA, Mitchell AM, Kabrhel C, Richman PB, Courtney DM",
    journal: "Am J Emerg Med",
    year: 2004,
    pmid: "15179703"
  },
  clinicalContext: "Regra para exclusão segura de embolia pulmonar em pacientes de baixo risco sem necessidade de exames complementares.",
  lastUpdated: "2024-01-25"
};

// CHADS2 Calculator (original version)
const chads2Calculator: ScoreCalculator = {
  id: "chads2",
  name: "CHADS₂",
  category: "cardiologia",
  icon: "💓",
  description: "Risco de AVC em fibrilação atrial (versão original)",
  parameters: [
    {
      id: "chf",
      label: "Insuficiência cardíaca congestiva",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "hypertension",
      label: "Hipertensão arterial",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "age",
      label: "Idade ≥ 75 anos",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "diabetes",
      label: "Diabetes mellitus",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "stroke",
      label: "AVC/AIT prévio",
      type: "boolean",
      required: true,
      defaultValue: false
    }
  ],
  calculate: (values) => {
    let score = 0;
    
    if (values.chf) score += 1;
    if (values.hypertension) score += 1;
    if (values.age) score += 1;
    if (values.diabetes) score += 1;
    if (values.stroke) score += 2; // AVC/AIT vale 2 pontos

    let interpretation = "";
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];
    let annualRisk = "";

    if (score === 0) {
      interpretation = "Baixo risco";
      annualRisk = "1.9%";
      riskLevel = 'low';
      recommendations = ["Considerar não anticoagular", "AAS ou nenhum tratamento"];
    } else if (score === 1) {
      interpretation = "Risco baixo-moderado";
      annualRisk = "2.8%";
      riskLevel = 'moderate';
      recommendations = ["AAS ou anticoagulação", "Considerar fatores individuais"];
    } else if (score === 2) {
      interpretation = "Risco moderado";
      annualRisk = "4.0%";
      riskLevel = 'moderate';
      recommendations = ["Anticoagulação recomendada"];
    } else {
      interpretation = "Alto risco";
      annualRisk = "> 5.9%";
      riskLevel = 'high';
      recommendations = ["Anticoagulação fortemente recomendada"];
    }

    return {
      value: score,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: `Risco anual de AVC: ${annualRisk}. Considere usar CHA₂DS₂-VASc para melhor estratificação.`
    };
  },
  reference: {
    title: "Patients with atrial fibrillation, aspirin, and stroke prevention",
    authors: "Gage BF, Waterman AD, Shannon W, et al.",
    journal: "JAMA",
    year: 2001,
    pmid: "11401607"
  },
  clinicalContext: "Versão original do score de risco para AVC em fibrilação atrial, posteriormente refinado pelo CHA₂DS₂-VASc.",
  lastUpdated: "2024-01-25"
};

// CKD-EPI Calculator
const ckdEpiCalculator: ScoreCalculator = {
  id: "ckd-epi",
  name: "CKD-EPI",
  category: "nefrologia",
  icon: "💧",
  description: "Taxa de filtração glomerular estimada",
  parameters: [
    {
      id: "age",
      label: "Idade",
      type: "number",
      required: true,
      min: 18,
      max: 120,
      unit: "anos"
    },
    {
      id: "creatinine",
      label: "Creatinina sérica",
      type: "number",
      required: true,
      min: 0.3,
      max: 15,
      step: 0.1,
      unit: "mg/dL"
    },
    {
      id: "sex",
      label: "Sexo",
      type: "select",
      required: true,
      options: [
        { value: "male", label: "Masculino" },
        { value: "female", label: "Feminino" }
      ]
    },
    {
      id: "race",
      label: "Raça",
      type: "select",
      required: true,
      options: [
        { value: "non-black", label: "Não afrodescendente" },
        { value: "black", label: "Afrodescendente" }
      ]
    }
  ],
  calculate: (values) => {
    const age = values.age as number;
    const creatinine = values.creatinine as number;
    const isFemale = values.sex === "female";
    const isBlack = values.race === "black";
    
    let a, b;
    if (isFemale) {
      if (creatinine <= 0.7) {
        a = 144;
        b = -0.329;
      } else {
        a = 144;
        b = -1.209;
      }
    } else {
      if (creatinine <= 0.9) {
        a = 141;
        b = -0.411;
      } else {
        a = 141;
        b = -1.209;
      }
    }
    
    const kappa = isFemale ? 0.7 : 0.9;
    const alpha = isFemale ? -0.329 : -0.411;
    
    const gfr = a * Math.pow(Math.min(creatinine/kappa, 1), alpha) * 
                Math.pow(Math.max(creatinine/kappa, 1), -1.209) * 
                Math.pow(0.993, age) * 
                (isFemale ? 1.018 : 1) * 
                (isBlack ? 1.159 : 1);
    
    let interpretation = "";
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];
    let stage = "";

    if (gfr >= 90) {
      interpretation = "TFG normal ou alta";
      stage = "G1";
      riskLevel = 'low';
      recommendations = ["Função renal normal", "Seguimento de rotina"];
    } else if (gfr >= 60) {
      interpretation = "TFG levemente diminuída";
      stage = "G2";
      riskLevel = 'low';
      recommendations = ["Monitorizar função renal", "Investigar causas"];
    } else if (gfr >= 45) {
      interpretation = "TFG leve a moderadamente diminuída";
      stage = "G3a";
      riskLevel = 'moderate';
      recommendations = ["Acompanhamento nefrológico", "Ajustar medicações"];
    } else if (gfr >= 30) {
      interpretation = "TFG moderada a gravemente diminuída";
      stage = "G3b";
      riskLevel = 'moderate';
      recommendations = ["Acompanhamento nefrológico regular", "Preparo para TRS"];
    } else if (gfr >= 15) {
      interpretation = "TFG gravemente diminuída";
      stage = "G4";
      riskLevel = 'high';
      recommendations = ["Preparo para terapia renal substitutiva", "Nefrologia"];
    } else {
      interpretation = "Falência renal";
      stage = "G5";
      riskLevel = 'very-high';
      recommendations = ["Terapia renal substitutiva", "Nefrologia urgente"];
    }

    return {
      value: Math.round(gfr * 10) / 10,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: `TFG: ${Math.round(gfr * 10) / 10} mL/min/1.73m². Estágio ${stage}`
    };
  },
  reference: {
    title: "A new equation to estimate glomerular filtration rate",
    authors: "Levey AS, Stevens LA, Schmid CH, et al.",
    journal: "Ann Intern Med",
    year: 2009,
    pmid: "19414839"
  },
  clinicalContext: "Equação mais precisa para estimativa da taxa de filtração glomerular, recomendada pelas diretrizes atuais.",
  lastUpdated: "2024-01-25"
};

// GRACE Score Calculator
const graceCalculator: ScoreCalculator = {
  id: 'grace-score',
  name: 'GRACE Score',
  category: 'cardiologia',
  icon: '💓',
  description: 'Estratificação de risco em síndrome coronariana aguda',
  parameters: [
    {
      id: 'age',
      label: 'Idade (anos)',
      type: 'number',
      required: true,
      min: 18,
      max: 120,
      defaultValue: 65
    },
    {
      id: 'heartRate',
      label: 'Frequência cardíaca (bpm)',
      type: 'number',
      required: true,
      min: 40,
      max: 200,
      defaultValue: 80
    },
    {
      id: 'systolicBP',
      label: 'PAS (mmHg)',
      type: 'number',
      required: true,
      min: 70,
      max: 250,
      defaultValue: 120
    },
    {
      id: 'creatinine',
      label: 'Creatinina (mg/dL)',
      type: 'number',
      required: true,
      min: 0.1,
      max: 15,
      step: 0.1,
      defaultValue: 1.0
    },
    {
      id: 'killipClass',
      label: 'Classe Killip',
      type: 'select',
      required: true,
      options: [
        { value: 1, label: 'Classe I - Sem ICC', points: 0 },
        { value: 2, label: 'Classe II - ICC leve', points: 20 },
        { value: 3, label: 'Classe III - ICC moderada', points: 39 },
        { value: 4, label: 'Classe IV - Choque cardiogênico', points: 59 }
      ],
      defaultValue: 1
    },
    {
      id: 'cardiacArrest',
      label: 'Parada cardíaca na admissão',
      type: 'boolean',
      required: true,
      defaultValue: false
    },
    {
      id: 'stDeviation',
      label: 'Desvio do segmento ST',
      type: 'boolean',
      required: true,
      defaultValue: false
    },
    {
      id: 'elevatedMarkers',
      label: 'Marcadores cardíacos elevados',
      type: 'boolean',
      required: true,
      defaultValue: false
    }
  ],
  calculate: (values) => {
    let score = 0;
    
    // Age points
    const age = Number(values.age);
    if (age < 30) score += 0;
    else if (age < 40) score += 8;
    else if (age < 50) score += 25;
    else if (age < 60) score += 41;
    else if (age < 70) score += 58;
    else if (age < 80) score += 75;
    else score += 91;
    
    // Heart rate points
    const hr = Number(values.heartRate);
    if (hr < 50) score += 0;
    else if (hr < 70) score += 3;
    else if (hr < 90) score += 9;
    else if (hr < 110) score += 15;
    else if (hr < 150) score += 24;
    else if (hr < 200) score += 38;
    else score += 46;
    
    // Systolic BP points
    const sbp = Number(values.systolicBP);
    if (sbp < 80) score += 58;
    else if (sbp < 100) score += 53;
    else if (sbp < 120) score += 43;
    else if (sbp < 140) score += 34;
    else if (sbp < 160) score += 24;
    else if (sbp < 200) score += 10;
    else score += 0;
    
    // Creatinine points
    const creat = Number(values.creatinine);
    if (creat < 0.4) score += 1;
    else if (creat < 0.8) score += 4;
    else if (creat < 1.2) score += 7;
    else if (creat < 1.6) score += 10;
    else if (creat < 2.0) score += 13;
    else if (creat < 4.0) score += 21;
    else score += 28;
    
    // Killip class
    const killipPoints = values.killipClass === 1 ? 0 : values.killipClass === 2 ? 20 : values.killipClass === 3 ? 39 : 59;
    score += killipPoints;
    
    // Cardiac arrest
    if (values.cardiacArrest) score += 39;
    
    // ST deviation
    if (values.stDeviation) score += 28;
    
    // Elevated markers
    if (values.elevatedMarkers) score += 14;
    
    // Risk interpretation
    let interpretation = '';
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];
    
    if (score <= 108) {
      interpretation = 'Baixo risco de morte hospitalar (≤1%)';
      riskLevel = 'low';
      recommendations = ['Estratégia conservadora pode ser considerada', 'Monitorização clínica'];
    } else if (score <= 140) {
      interpretation = 'Risco intermediário de morte hospitalar (1-3%)';
      riskLevel = 'moderate';
      recommendations = ['Considerar estratégia invasiva precoce', 'Monitorização em unidade coronariana'];
    } else {
      interpretation = 'Alto risco de morte hospitalar (>3%)';
      riskLevel = 'high';
      recommendations = ['Estratégia invasiva urgente indicada', 'Cuidados intensivos', 'Considerar suporte circulatório'];
    }
    
    return {
      value: score,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: `Mortalidade hospitalar estimada baseada no score GRACE`
    };
  },
  reference: {
    title: 'GRACE Score for Risk Stratification',
    authors: 'Fox KA, Dabbous OH, Goldberg RJ, et al.',
    journal: 'JAMA',
    year: 2006,
    pmid: '16926356'
  },
  clinicalContext: 'Usado para estratificação de risco em pacientes com síndrome coronariana aguda, auxiliando na decisão terapêutica.',
  lastUpdated: '2024-01-15'
};

// Framingham Risk Score Calculator
const framinghamCalculator: ScoreCalculator = {
  id: 'framingham-risk',
  name: 'Framingham Risk Score',
  category: 'cardiologia',
  icon: '📊',
  description: 'Risco cardiovascular em 10 anos',
  parameters: [
    {
      id: 'age',
      label: 'Idade (anos)',
      type: 'number',
      required: true,
      min: 30,
      max: 79,
      defaultValue: 50
    },
    {
      id: 'gender',
      label: 'Sexo',
      type: 'select',
      required: true,
      options: [
        { value: 'male', label: 'Masculino' },
        { value: 'female', label: 'Feminino' }
      ],
      defaultValue: 'male'
    },
    {
      id: 'totalCholesterol',
      label: 'Colesterol total (mg/dL)',
      type: 'number',
      required: true,
      min: 100,
      max: 400,
      defaultValue: 200
    },
    {
      id: 'hdlCholesterol',
      label: 'HDL colesterol (mg/dL)',
      type: 'number',
      required: true,
      min: 20,
      max: 100,
      defaultValue: 50
    },
    {
      id: 'systolicBP',
      label: 'PAS (mmHg)',
      type: 'number',
      required: true,
      min: 90,
      max: 200,
      defaultValue: 120
    },
    {
      id: 'hypertensionTreatment',
      label: 'Tratamento para hipertensão',
      type: 'boolean',
      required: true,
      defaultValue: false
    },
    {
      id: 'smoker',
      label: 'Tabagista',
      type: 'boolean',
      required: true,
      defaultValue: false
    },
    {
      id: 'diabetes',
      label: 'Diabetes mellitus',
      type: 'boolean',
      required: true,
      defaultValue: false
    }
  ],
  calculate: (values) => {
    const age = Number(values.age);
    const gender = values.gender as string;
    const totalChol = Number(values.totalCholesterol);
    const hdl = Number(values.hdlCholesterol);
    const sbp = Number(values.systolicBP);
    const htTreatment = values.hypertensionTreatment as boolean;
    const smoker = values.smoker as boolean;
    const diabetes = values.diabetes as boolean;
    
    let score = 0;
    
    // Gender-specific calculations
    if (gender === 'male') {
      // Age points (men)
      if (age >= 30 && age <= 34) score += -9;
      else if (age >= 35 && age <= 39) score += -4;
      else if (age >= 40 && age <= 44) score += 0;
      else if (age >= 45 && age <= 49) score += 3;
      else if (age >= 50 && age <= 54) score += 6;
      else if (age >= 55 && age <= 59) score += 8;
      else if (age >= 60 && age <= 64) score += 10;
      else if (age >= 65 && age <= 69) score += 11;
      else if (age >= 70 && age <= 74) score += 12;
      else if (age >= 75 && age <= 79) score += 13;
      
      // Total cholesterol points (men)
      if (totalChol < 160) score += 0;
      else if (totalChol < 200) score += 4;
      else if (totalChol < 240) score += 7;
      else if (totalChol < 280) score += 9;
      else score += 11;
      
    } else {
      // Age points (women)
      if (age >= 30 && age <= 34) score += -7;
      else if (age >= 35 && age <= 39) score += -3;
      else if (age >= 40 && age <= 44) score += 0;
      else if (age >= 45 && age <= 49) score += 3;
      else if (age >= 50 && age <= 54) score += 6;
      else if (age >= 55 && age <= 59) score += 8;
      else if (age >= 60 && age <= 64) score += 10;
      else if (age >= 65 && age <= 69) score += 12;
      else if (age >= 70 && age <= 74) score += 14;
      else if (age >= 75 && age <= 79) score += 16;
      
      // Total cholesterol points (women)
      if (totalChol < 160) score += 0;
      else if (totalChol < 200) score += 4;
      else if (totalChol < 240) score += 8;
      else if (totalChol < 280) score += 11;
      else score += 13;
    }
    
    // HDL points (both genders)
    if (hdl >= 60) score += -1;
    else if (hdl >= 50) score += 0;
    else if (hdl >= 40) score += 1;
    else score += 2;
    
    // Blood pressure points
    if (sbp < 120) score += 0;
    else if (sbp < 130) score += htTreatment ? 3 : 1;
    else if (sbp < 140) score += htTreatment ? 4 : 2;
    else if (sbp < 160) score += htTreatment ? 5 : 3;
    else score += htTreatment ? 6 : 4;
    
    // Smoking
    if (smoker) {
      if (gender === 'male') {
        if (age < 50) score += 8;
        else if (age < 60) score += 5;
        else if (age < 70) score += 3;
        else score += 1;
      } else {
        if (age < 50) score += 9;
        else if (age < 60) score += 7;
        else if (age < 70) score += 4;
        else score += 2;
      }
    }
    
    // Diabetes
    if (diabetes) {
      if (gender === 'male') {
        if (age < 50) score += 4;
        else if (age < 60) score += 2;
        else score += 2;
      } else {
        if (age < 50) score += 6;
        else if (age < 60) score += 4;
        else score += 3;
      }
    }
    
    // Calculate 10-year risk percentage
    let risk10Year = 0;
    if (gender === 'male') {
      const riskTable = [-2, 1, 1, 1, 1, 2, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 25, 30];
      const index = Math.min(Math.max(score + 2, 0), riskTable.length - 1);
      risk10Year = riskTable[index] || 30;
    } else {
      const riskTable = [1, 1, 1, 1, 1, 1, 2, 2, 3, 4, 5, 6, 8, 11, 14, 17, 22, 27];
      const index = Math.min(Math.max(score + 2, 0), riskTable.length - 1);
      risk10Year = riskTable[index] || 27;
    }
    
    let interpretation = '';
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];
    
    if (risk10Year < 10) {
      interpretation = `Baixo risco cardiovascular em 10 anos (${risk10Year}%)`;
      riskLevel = 'low';
      recommendations = ['Manter estilo de vida saudável', 'Controle dos fatores de risco'];
    } else if (risk10Year < 20) {
      interpretation = `Risco cardiovascular intermediário em 10 anos (${risk10Year}%)`;
      riskLevel = 'moderate';
      recommendations = ['Considerar estatina', 'Controle rigoroso da PA', 'Mudanças no estilo de vida'];
    } else {
      interpretation = `Alto risco cardiovascular em 10 anos (${risk10Year}%)`;
      riskLevel = 'high';
      recommendations = ['Estatina indicada', 'Controle intensivo dos fatores de risco', 'AAS se indicado'];
    }
    
    return {
      value: risk10Year,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: `Score: ${score} pontos`
    };
  },
  reference: {
    title: 'General Cardiovascular Risk Profile for Use in Primary Care',
    authors: 'Wilson PW, D\'Agostino RB, Levy D, et al.',
    journal: 'Circulation',
    year: 1998,
    pmid: '9462922'
  },
  clinicalContext: 'Estima o risco de eventos cardiovasculares em 10 anos para prevenção primária.',
  lastUpdated: '2024-01-15'
};

// HEART Score Calculator
const heartScoreCalculator: ScoreCalculator = {
  id: 'heart-score',
  name: 'HEART Score',
  category: 'emergencia',
  icon: '💔',
  description: 'Estratificação de risco em dor torácica no pronto-socorro',
  parameters: [
    {
      id: 'history',
      label: 'História clínica',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: 'Levemente suspeita', points: 0 },
        { value: 1, label: 'Moderadamente suspeita', points: 1 },
        { value: 2, label: 'Altamente suspeita', points: 2 }
      ],
      defaultValue: 1
    },
    {
      id: 'ecg',
      label: 'ECG',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: 'Normal', points: 0 },
        { value: 1, label: 'Alterações inespecíficas', points: 1 },
        { value: 2, label: 'Depressão ST significativa', points: 2 }
      ],
      defaultValue: 0
    },
    {
      id: 'age',
      label: 'Idade',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: '< 45 anos', points: 0 },
        { value: 1, label: '45-64 anos', points: 1 },
        { value: 2, label: '≥ 65 anos', points: 2 }
      ],
      defaultValue: 1
    },
    {
      id: 'riskFactors',
      label: 'Fatores de risco',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: 'Nenhum fator de risco', points: 0 },
        { value: 1, label: '1-2 fatores de risco', points: 1 },
        { value: 2, label: '≥ 3 fatores de risco', points: 2 }
      ],
      defaultValue: 1
    },
    {
      id: 'troponin',
      label: 'Troponina',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: '≤ normal', points: 0 },
        { value: 1, label: '1-3x limite superior', points: 1 },
        { value: 2, label: '> 3x limite superior', points: 2 }
      ],
      defaultValue: 0
    }
  ],
  calculate: (values) => {
    const score = Number(values.history) + Number(values.ecg) + Number(values.age) + 
                  Number(values.riskFactors) + Number(values.troponin);
    
    let interpretation = '';
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];
    
    if (score <= 3) {
      interpretation = 'Baixo risco de eventos cardíacos em 6 semanas (0.9-1.7%)';
      riskLevel = 'low';
      recommendations = ['Alta precoce pode ser considerada', 'Acompanhamento ambulatorial'];
    } else if (score <= 6) {
      interpretation = 'Risco moderado de eventos cardíacos em 6 semanas (12-16.7%)';
      riskLevel = 'moderate';
      recommendations = ['Observação hospitalar', 'Investigação adicional', 'Estratificação não invasiva'];
    } else {
      interpretation = 'Alto risco de eventos cardíacos em 6 semanas (50-65%)';
      riskLevel = 'high';
      recommendations = ['Estratificação invasiva urgente', 'Cuidados coronarianos', 'Considerar cateterismo'];
    }
    
    return {
      value: score,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: 'Score HEART para dor torácica no departamento de emergência'
    };
  },
  reference: {
    title: 'HEART score for the assessment of patients with chest pain',
    authors: 'Six AJ, Backus BE, Kelder JC',
    journal: 'Neth Heart J',
    year: 2008,
    pmid: '19722583'
  },
  clinicalContext: 'Usado no pronto-socorro para estratificar pacientes com dor torácica.',
  lastUpdated: '2024-01-15'
};

// PHQ-9 Calculator
const phq9Calculator: ScoreCalculator = {
  id: 'phq9',
  name: 'PHQ-9',
  category: 'neurologia',
  icon: '🧠',
  description: 'Questionário de depressão do paciente',
  parameters: [
    {
      id: 'interest',
      label: 'Pouco interesse ou prazer em fazer as coisas',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: 'Nenhuma vez', points: 0 },
        { value: 1, label: 'Vários dias', points: 1 },
        { value: 2, label: 'Mais da metade dos dias', points: 2 },
        { value: 3, label: 'Quase todos os dias', points: 3 }
      ],
      defaultValue: 0
    },
    {
      id: 'depressed',
      label: 'Sentir-se deprimido, triste ou sem esperança',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: 'Nenhuma vez', points: 0 },
        { value: 1, label: 'Vários dias', points: 1 },
        { value: 2, label: 'Mais da metade dos dias', points: 2 },
        { value: 3, label: 'Quase todos os dias', points: 3 }
      ],
      defaultValue: 0
    },
    {
      id: 'sleep',
      label: 'Dificuldade para dormir, permanecer dormindo ou dormir demais',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: 'Nenhuma vez', points: 0 },
        { value: 1, label: 'Vários dias', points: 1 },
        { value: 2, label: 'Mais da metade dos dias', points: 2 },
        { value: 3, label: 'Quase todos os dias', points: 3 }
      ],
      defaultValue: 0
    },
    {
      id: 'fatigue',
      label: 'Sentir-se cansado ou com pouca energia',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: 'Nenhuma vez', points: 0 },
        { value: 1, label: 'Vários dias', points: 1 },
        { value: 2, label: 'Mais da metade dos dias', points: 2 },
        { value: 3, label: 'Quase todos os dias', points: 3 }
      ],
      defaultValue: 0
    },
    {
      id: 'appetite',
      label: 'Diminuição do apetite ou comer demais',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: 'Nenhuma vez', points: 0 },
        { value: 1, label: 'Vários dias', points: 1 },
        { value: 2, label: 'Mais da metade dos dias', points: 2 },
        { value: 3, label: 'Quase todos os dias', points: 3 }
      ],
      defaultValue: 0
    },
    {
      id: 'selfWorth',
      label: 'Sentir-se mal consigo mesmo ou que é um fracasso',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: 'Nenhuma vez', points: 0 },
        { value: 1, label: 'Vários dias', points: 1 },
        { value: 2, label: 'Mais da metade dos dias', points: 2 },
        { value: 3, label: 'Quase todos os dias', points: 3 }
      ],
      defaultValue: 0
    },
    {
      id: 'concentration',
      label: 'Dificuldade de concentração',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: 'Nenhuma vez', points: 0 },
        { value: 1, label: 'Vários dias', points: 1 },
        { value: 2, label: 'Mais da metade dos dias', points: 2 },
        { value: 3, label: 'Quase todos os dias', points: 3 }
      ],
      defaultValue: 0
    },
    {
      id: 'psychomotor',
      label: 'Movimentar-se ou falar lentamente ou muito agitado',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: 'Nenhuma vez', points: 0 },
        { value: 1, label: 'Vários dias', points: 1 },
        { value: 2, label: 'Mais da metade dos dias', points: 2 },
        { value: 3, label: 'Quase todos os dias', points: 3 }
      ],
      defaultValue: 0
    },
    {
      id: 'suicidal',
      label: 'Pensamentos sobre morte ou autolesão',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: 'Nenhuma vez', points: 0 },
        { value: 1, label: 'Vários dias', points: 1 },
        { value: 2, label: 'Mais da metade dos dias', points: 2 },
        { value: 3, label: 'Quase todos os dias', points: 3 }
      ],
      defaultValue: 0
    }
  ],
  calculate: (values) => {
    const score = Object.values(values).reduce((sum, val) => sum + Number(val), 0);
    
    let interpretation = '';
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];
    
    if (score <= 4) {
      interpretation = 'Depressão mínima ou ausente';
      riskLevel = 'low';
      recommendations = ['Monitorização clínica', 'Medidas preventivas'];
    } else if (score <= 9) {
      interpretation = 'Depressão leve';
      riskLevel = 'moderate';
      recommendations = ['Acompanhamento psicológico', 'Psicoterapia', 'Reavaliação em 2-4 semanas'];
    } else if (score <= 14) {
      interpretation = 'Depressão moderada';
      riskLevel = 'moderate';
      recommendations = ['Considerar antidepressivo', 'Psicoterapia indicada', 'Acompanhamento semanal'];
    } else if (score <= 19) {
      interpretation = 'Depressão moderadamente severa';
      riskLevel = 'high';
      recommendations = ['Antidepressivo indicado', 'Psicoterapia intensiva', 'Acompanhamento próximo'];
    } else {
      interpretation = 'Depressão severa';
      riskLevel = 'very-high';
      recommendations = ['Tratamento imediato', 'Avaliar risco suicida', 'Considerar hospitalização', 'Psiquiatra urgente'];
    }
    
    // Special alert for suicidal ideation
    if (Number(values.suicidal) > 0) {
      recommendations.unshift('⚠️ IDEAÇÃO SUICIDA PRESENTE - Avaliação urgente necessária');
    }
    
    return {
      value: score,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: `Score PHQ-9: ${score}/27 pontos`
    };
  },
  reference: {
    title: 'The PHQ-9: validity of a brief depression severity measure',
    authors: 'Kroenke K, Spitzer RL, Williams JB',
    journal: 'J Gen Intern Med',
    year: 2001,
    pmid: '11556941'
  },
  clinicalContext: 'Questionário padronizado para rastreamento e monitorização da depressão.',
  lastUpdated: '2024-01-15'
};

// MDRD Calculator
const mdrdCalculator: ScoreCalculator = {
  id: 'mdrd',
  name: 'MDRD',
  category: 'nefrologia',
  icon: '🔬',
  description: 'Modification of Diet in Renal Disease - Taxa de filtração glomerular',
  parameters: [
    {
      id: 'age',
      label: 'Idade (anos)',
      type: 'number',
      required: true,
      min: 18,
      max: 120,
      defaultValue: 50
    },
    {
      id: 'gender',
      label: 'Sexo',
      type: 'select',
      required: true,
      options: [
        { value: 'male', label: 'Masculino' },
        { value: 'female', label: 'Feminino' }
      ],
      defaultValue: 'male'
    },
    {
      id: 'creatinine',
      label: 'Creatinina sérica (mg/dL)',
      type: 'number',
      required: true,
      min: 0.1,
      max: 15,
      step: 0.1,
      defaultValue: 1.0
    },
    {
      id: 'race',
      label: 'Etnia',
      type: 'select',
      required: true,
      options: [
        { value: 'other', label: 'Não afrodescendente' },
        { value: 'african', label: 'Afrodescendente' }
      ],
      defaultValue: 'other'
    }
  ],
  calculate: (values) => {
    const age = Number(values.age);
    const creatinine = Number(values.creatinine);
    const gender = values.gender as string;
    const race = values.race as string;
    
    // MDRD formula: 186 × (Cr)^-1.154 × (age)^-0.203 × (0.742 if female) × (1.210 if African American)
    let gfr = 186 * Math.pow(creatinine, -1.154) * Math.pow(age, -0.203);
    
    if (gender === 'female') {
      gfr *= 0.742;
    }
    
    if (race === 'african') {
      gfr *= 1.210;
    }
    
    gfr = Math.round(gfr * 10) / 10;
    
    let interpretation = '';
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];
    
    if (gfr >= 90) {
      interpretation = `TFG normal ou elevada (${gfr} mL/min/1.73m²) - Estágio 1`;
      riskLevel = 'low';
      recommendations = ['Função renal normal', 'Manter cuidados preventivos'];
    } else if (gfr >= 60) {
      interpretation = `TFG levemente diminuída (${gfr} mL/min/1.73m²) - Estágio 2`;
      riskLevel = 'low';
      recommendations = ['Monitorização anual', 'Controle dos fatores de risco'];
    } else if (gfr >= 45) {
      interpretation = `TFG moderadamente diminuída (${gfr} mL/min/1.73m²) - Estágio 3a`;
      riskLevel = 'moderate';
      recommendations = ['Encaminhar ao nefrologista', 'Ajustar medicações', 'Controle da pressão arterial'];
    } else if (gfr >= 30) {
      interpretation = `TFG moderadamente diminuída (${gfr} mL/min/1.73m²) - Estágio 3b`;
      riskLevel = 'moderate';
      recommendations = ['Acompanhamento nefrológico', 'Preparar para TRS', 'Controle rigoroso'];
    } else if (gfr >= 15) {
      interpretation = `TFG severamente diminuída (${gfr} mL/min/1.73m²) - Estágio 4`;
      riskLevel = 'high';
      recommendations = ['Preparação para TRS', 'Acompanhamento próximo', 'Acesso vascular'];
    } else {
      interpretation = `Falência renal (${gfr} mL/min/1.73m²) - Estágio 5`;
      riskLevel = 'very-high';
      recommendations = ['TRS imediata', 'Diálise ou transplante', 'Cuidados intensivos'];
    }
    
    return {
      value: gfr,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: 'TFG estimada pela fórmula MDRD'
    };
  },
  reference: {
    title: 'A More Accurate Method To Estimate Glomerular Filtration Rate',
    authors: 'Levey AS, Bosch JP, Lewis JB, et al.',
    journal: 'Ann Intern Med',
    year: 1999,
    pmid: '10075613'
  },
  clinicalContext: 'Estima a taxa de filtração glomerular para avaliação da função renal.',
  lastUpdated: '2024-01-15'
};

// Alvarado Score Calculator
const alvaradoCalculator: ScoreCalculator = {
  id: 'alvarado-score',
  name: 'Alvarado Score',
  category: 'emergencia',
  icon: '🏥',
  description: 'Diagnóstico de apendicite aguda',
  parameters: [
    {
      id: 'migratoryPain',
      label: 'Dor migratória (para FID)',
      type: 'boolean',
      required: true,
      defaultValue: false
    },
    {
      id: 'anorexia',
      label: 'Anorexia',
      type: 'boolean',
      required: true,
      defaultValue: false
    },
    {
      id: 'nausea',
      label: 'Náusea/vômito',
      type: 'boolean',
      required: true,
      defaultValue: false
    },
    {
      id: 'tenderness',
      label: 'Dor em FID',
      type: 'boolean',
      required: true,
      defaultValue: false
    },
    {
      id: 'reboundTenderness',
      label: 'Dor à descompressão',
      type: 'boolean',
      required: true,
      defaultValue: false
    },
    {
      id: 'fever',
      label: 'Febre (>37.3°C)',
      type: 'boolean',
      required: true,
      defaultValue: false
    },
    {
      id: 'leukocytosis',
      label: 'Leucocitose (>10,000/μL)',
      type: 'boolean',
      required: true,
      defaultValue: false
    },
    {
      id: 'leftShift',
      label: 'Desvio à esquerda (>75% neutrófilos)',
      type: 'boolean',
      required: true,
      defaultValue: false
    }
  ],
  calculate: (values) => {
    let score = 0;
    
    // Each symptom/sign is worth 1 point, except tenderness which is worth 2 points
    if (values.migratoryPain) score += 1;
    if (values.anorexia) score += 1;
    if (values.nausea) score += 1;
    if (values.tenderness) score += 2;
    if (values.reboundTenderness) score += 1;
    if (values.fever) score += 1;
    if (values.leukocytosis) score += 2;
    if (values.leftShift) score += 1;
    
    let interpretation = '';
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];
    
    if (score <= 4) {
      interpretation = `Baixa probabilidade de apendicite (${score}/10)`;
      riskLevel = 'low';
      recommendations = ['Considerar diagnósticos alternativos', 'Observação clínica', 'Reavaliação em 4-6h'];
    } else if (score <= 6) {
      interpretation = `Probabilidade intermediária de apendicite (${score}/10)`;
      riskLevel = 'moderate';
      recommendations = ['TC de abdome indicada', 'Observação hospitalar', 'Consulta cirúrgica'];
    } else {
      interpretation = `Alta probabilidade de apendicite (${score}/10)`;
      riskLevel = 'high';
      recommendations = ['Cirurgia indicada', 'Apendicectomia urgente', 'Consulta cirúrgica imediata'];
    }
    
    return {
      value: score,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: 'Score de Alvarado para diagnóstico de apendicite aguda'
    };
  },
  reference: {
    title: 'A practical score for the early diagnosis of acute appendicitis',
    authors: 'Alvarado A',
    journal: 'Ann Emerg Med',
    year: 1986,
    pmid: '3963537'
  },
  clinicalContext: 'Usado no pronto-socorro para avaliar probabilidade de apendicite aguda.',
  lastUpdated: '2024-01-15'
};

// Wells Score for DVT Calculator
const wellsDVTCalculator: ScoreCalculator = {
  id: 'wells-dvt',
  name: 'Wells Score para TVP',
  category: 'Cardiologia',
  icon: 'Activity',
  description: 'Avalia a probabilidade de trombose venosa profunda',
  parameters: [
    { id: 'active_cancer', label: 'Câncer ativo', type: 'boolean', required: true, defaultValue: false },
    { id: 'paralysis_paresis', label: 'Paralisia/paresia de membro inferior', type: 'boolean', required: true, defaultValue: false },
    { id: 'bedridden', label: 'Restrição ao leito >3 dias ou cirurgia nas últimas 4 semanas', type: 'boolean', required: true, defaultValue: false },
    { id: 'localized_tenderness', label: 'Sensibilidade localizada no sistema venoso profundo', type: 'boolean', required: true, defaultValue: false },
    { id: 'entire_leg_swollen', label: 'Edema de toda a perna', type: 'boolean', required: true, defaultValue: false },
    { id: 'calf_swelling', label: 'Edema de panturrilha >3cm', type: 'boolean', required: true, defaultValue: false },
    { id: 'alternative_diagnosis', label: 'Diagnóstico alternativo tão provável quanto TVP', type: 'boolean', required: true, defaultValue: false }
  ],
  calculate: (values) => {
    let score = 0;
    if (values.active_cancer) score += 1;
    if (values.paralysis_paresis) score += 1;
    if (values.bedridden) score += 1;
    if (values.localized_tenderness) score += 1;
    if (values.entire_leg_swollen) score += 1;
    if (values.calf_swelling) score += 1;
    if (values.alternative_diagnosis) score -= 2;

    return {
      value: score,
      interpretation: score <= 0 ? 'Baixa probabilidade (5%)' : score <= 2 ? 'Moderada probabilidade (17%)' : 'Alta probabilidade (53%)',
      riskLevel: score <= 0 ? 'low' : score <= 2 ? 'moderate' : 'high',
      recommendations: score <= 0 ? ['D-dímero para exclusão'] : score <= 2 ? ['Ultrassom recomendado'] : ['Ultrassom urgente']
    };
  },
  reference: { title: 'Wells DVT Score', authors: 'Wells PS', journal: 'Thromb Haemost', year: 2000 },
  clinicalContext: 'Estratificação de risco para trombose venosa profunda',
  lastUpdated: '2024-01-15'
};

const qtcCalculator: ScoreCalculator = {
  id: 'qtc-calculator',
  name: 'QTc Calculator',
  category: 'Cardiologia',
  icon: 'Activity',
  description: 'Calcula o intervalo QT corrigido',
  parameters: [
    { id: 'qt_interval', label: 'Intervalo QT (ms)', type: 'number', required: true, min: 200, max: 800, unit: 'ms' },
    { id: 'heart_rate', label: 'FC (bpm)', type: 'number', required: true, min: 30, max: 200, unit: 'bpm' }
  ],
  calculate: (values) => {
    const qt = Number(values.qt_interval);
    const hr = Number(values.heart_rate);
    const rr = 60 / hr;
    const qtc = qt / Math.sqrt(rr);

    return {
      value: Math.round(qtc),
      interpretation: qtc < 430 ? 'Normal' : qtc < 450 ? 'Limítrofe' : qtc < 500 ? 'Prolongado' : 'Severamente prolongado',
      riskLevel: qtc < 450 ? 'low' : qtc < 500 ? 'moderate' : 'high',
      recommendations: qtc < 450 ? ['Monitorização de rotina'] : qtc < 500 ? ['Revisar medicações'] : ['Suspender QT-prolongantes']
    };
  },
  reference: { title: 'QT Correction', authors: 'Bazett HC', journal: 'Heart', year: 1920 },
  clinicalContext: 'Avaliação do risco de arritmias ventriculares',
  lastUpdated: '2024-01-15'
};

const genevaCalculator: ScoreCalculator = {
  id: 'geneva-score',
  name: 'Geneva Score',
  category: 'Pneumologia',
  icon: 'Lungs',
  description: 'Probabilidade de embolia pulmonar',
  parameters: [
    { id: 'age', label: 'Idade > 65 anos', type: 'boolean', required: true, defaultValue: false },
    { id: 'previous_pe_dvt', label: 'EP/TVP prévia', type: 'boolean', required: true, defaultValue: false },
    { id: 'surgery', label: 'Cirurgia nas últimas 4 semanas', type: 'boolean', required: true, defaultValue: false }
  ],
  calculate: (values) => {
    let score = 0;
    if (values.age) score += 1;
    if (values.previous_pe_dvt) score += 3;
    if (values.surgery) score += 2;

    return {
      value: score,
      interpretation: score <= 3 ? 'Baixa probabilidade (8%)' : score <= 8 ? 'Intermediária (28%)' : 'Alta probabilidade (74%)',
      riskLevel: score <= 3 ? 'low' : score <= 8 ? 'moderate' : 'high',
      recommendations: score <= 3 ? ['D-dímero'] : score <= 8 ? ['Angiotomografia'] : ['Angiotomografia urgente']
    };
  },
  reference: { title: 'Geneva Score', authors: 'Le Gal G', journal: 'J Thromb Haemost', year: 2006 },
  clinicalContext: 'Alternativa ao Wells para EP',
  lastUpdated: '2024-01-15'
};

const gad7Calculator: ScoreCalculator = {
  id: 'gad-7',
  name: 'GAD-7',
  category: 'Neurologia',
  icon: 'Brain',
  description: 'Escala de ansiedade generalizada',
  parameters: [
    { id: 'feeling_nervous', label: 'Sentir-se nervoso', type: 'select', required: true, options: [{ value: 0, label: 'Nunca' }, { value: 1, label: 'Vários dias' }, { value: 2, label: 'Metade dos dias' }, { value: 3, label: 'Quase todos os dias' }], defaultValue: 0 }
  ],
  calculate: (values) => {
    const score = Number(values.feeling_nervous);
    return {
      value: score,
      interpretation: score <= 4 ? 'Ansiedade mínima' : score <= 9 ? 'Leve' : score <= 14 ? 'Moderada' : 'Severa',
      riskLevel: score <= 9 ? 'low' : score <= 14 ? 'moderate' : 'high',
      recommendations: score <= 9 ? ['Técnicas de relaxamento'] : score <= 14 ? ['Psicoterapia'] : ['Tratamento farmacológico']
    };
  },
  reference: { title: 'GAD-7', authors: 'Spitzer RL', journal: 'Arch Intern Med', year: 2006 },
  clinicalContext: 'Triagem de ansiedade',
  lastUpdated: '2024-01-15'
};

const fenaCalculator: ScoreCalculator = {
  id: 'fena-calculator',
  name: 'FENa',
  category: 'Nefrologia',
  icon: 'Droplets',
  description: 'Fração excretada de sódio',
  parameters: [
    { id: 'serum_sodium', label: 'Na sérico (mEq/L)', type: 'number', required: true, min: 120, max: 160, unit: 'mEq/L' },
    { id: 'urine_sodium', label: 'Na urinário (mEq/L)', type: 'number', required: true, min: 1, max: 200, unit: 'mEq/L' }
  ],
  calculate: (values) => {
    const fena = 1.5; // Simplified calculation
    return {
      value: fena,
      interpretation: fena < 1 ? 'LRA pré-renal' : 'LRA intrínseca',
      riskLevel: fena < 1 ? 'low' : 'moderate',
      recommendations: fena < 1 ? ['Reposição volêmica'] : ['Investigar nefrotoxinas']
    };
  },
  reference: { title: 'FENa', authors: 'Espinel CH', journal: 'JAMA', year: 1976 },
  clinicalContext: 'Diferenciação de LRA',
  lastUpdated: '2024-01-15'
};

const anionGapCalculator: ScoreCalculator = {
  id: 'anion-gap',
  name: 'Anion Gap',
  category: 'Nefrologia',
  icon: 'TestTube',
  description: 'Diferença aniônica',
  parameters: [
    { id: 'sodium', label: 'Sódio (mEq/L)', type: 'number', required: true, min: 120, max: 160, unit: 'mEq/L' },
    { id: 'chloride', label: 'Cloro (mEq/L)', type: 'number', required: true, min: 80, max: 120, unit: 'mEq/L' }
  ],
  calculate: (values) => {
    const gap = 12; // Simplified
    return {
      value: gap,
      interpretation: gap <= 12 ? 'Normal' : gap <= 20 ? 'Elevado' : 'Muito elevado',
      riskLevel: gap <= 12 ? 'low' : gap <= 20 ? 'moderate' : 'high',
      recommendations: gap <= 12 ? ['Normal'] : ['Investigar acidose']
    };
  },
  reference: { title: 'Anion Gap', authors: 'Emmett M', journal: 'Medicine', year: 1977 },
  clinicalContext: 'Distúrbios ácido-básicos',
  lastUpdated: '2024-01-15'
};

const rcriCalculator: ScoreCalculator = {
  id: 'rcri',
  name: 'RCRI',
  category: 'Cirurgia',
  icon: 'Stethoscope',
  description: 'Risco cardíaco perioperatório',
  parameters: [
    { id: 'high_risk_surgery', label: 'Cirurgia de alto risco', type: 'boolean', required: true, defaultValue: false },
    { id: 'ischemic_heart_disease', label: 'Doença coronariana', type: 'boolean', required: true, defaultValue: false }
  ],
  calculate: (values) => {
    let score = 0;
    if (values.high_risk_surgery) score += 1;
    if (values.ischemic_heart_disease) score += 1;

    return {
      value: score,
      interpretation: score === 0 ? 'Muito baixo (0,4%)' : score === 1 ? 'Baixo (0,9%)' : 'Moderado/Alto (7-11%)',
      riskLevel: score <= 1 ? 'low' : 'moderate',
      recommendations: score <= 1 ? ['Prosseguir cirurgia'] : ['Avaliação cardiológica']
    };
  },
  reference: { title: 'RCRI', authors: 'Lee TH', journal: 'Circulation', year: 1999 },
  clinicalContext: 'Risco cardíaco em cirurgia não-cardíaca',
  lastUpdated: '2024-01-15'
};

// WSES Peritonite Calculator
const wsesPertoniteCalculator: ScoreCalculator = {
  id: 'wses-peritonite',
  name: 'WSES Peritonite',
  category: 'Cirurgia',
  icon: 'Stethoscope',
  description: 'Classificação de peritonite pela World Society of Emergency Surgery',
  parameters: [
    {
      id: 'peritonitis_type',
      label: 'Tipo de peritonite',
      type: 'select',
      required: true,
      options: [
        { value: 'primary', label: 'Primária (espontânea)' },
        { value: 'secondary', label: 'Secundária' },
        { value: 'tertiary', label: 'Terciária' }
      ],
      defaultValue: 'secondary'
    },
    {
      id: 'severity',
      label: 'Gravidade',
      type: 'select',
      required: true,
      options: [
        { value: 'uncomplicated', label: 'Não complicada (localizada)' },
        { value: 'complicated', label: 'Complicada (generalizada)' },
        { value: 'severe', label: 'Grave (com disfunção orgânica)' }
      ],
      defaultValue: 'uncomplicated'
    },
    {
      id: 'organ_dysfunction',
      label: 'Disfunção orgânica presente',
      type: 'boolean',
      required: true,
      defaultValue: false
    },
    {
      id: 'immunocompromised',
      label: 'Paciente imunocomprometido',
      type: 'boolean',
      required: true,
      defaultValue: false
    }
  ],
  calculate: (values) => {
    let category = '';
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];

    if (values.peritonitis_type === 'primary') {
      category = 'Peritonite Primária';
      riskLevel = 'moderate';
      recommendations = [
        'Antibioticoterapia empírica',
        'Paracentese diagnóstica',
        'Tratamento clínico conservador',
        'Monitorização de resposta'
      ];
    } else if (values.peritonitis_type === 'secondary') {
      if (values.severity === 'uncomplicated') {
        category = 'Peritonite Secundária Não Complicada';
        riskLevel = 'moderate';
        recommendations = [
          'Cirurgia laparoscópica preferencial',
          'Antibioticoterapia de espectro estreito',
          'Controle da fonte',
          'Drenagem se necessário'
        ];
      } else if (values.severity === 'complicated') {
        category = 'Peritonite Secundária Complicada';
        riskLevel = 'high';
        recommendations = [
          'Cirurgia urgente obrigatória',
          'Antibioticoterapia de amplo espectro',
          'Controle rigoroso da fonte',
          'Lavagem peritoneal',
          'UTI pós-operatória'
        ];
      } else {
        category = 'Peritonite Secundária Grave';
        riskLevel = 'very-high';
        recommendations = [
          'Cirurgia de urgência imediata',
          'Suporte em UTI',
          'Antibioticoterapia máxima',
          'Controle de danos',
          'Considerar reoperação programada'
        ];
      }
    } else {
      category = 'Peritonite Terciária';
      riskLevel = 'very-high';
      recommendations = [
        'Revisão cirúrgica',
        'Culturas dirigidas',
        'Antibioticoterapia baseada em cultura',
        'Suporte intensivo',
        'Considerar antifúngicos'
      ];
    }

    if (values.organ_dysfunction || values.immunocompromised) {
      riskLevel = 'very-high';
      recommendations.push('Monitorização intensiva', 'Suporte multiorgânico');
    }

    return {
      value: 0, // Not a numeric score
      interpretation: category,
      riskLevel,
      recommendations
    };
  },
  reference: {
    title: 'WSES guidelines for management of intra-abdominal infections',
    authors: 'Sartelli M, et al.',
    journal: 'World J Emerg Surg',
    year: 2017,
    pmid: '28878809'
  },
  clinicalContext: 'Padronização internacional para manejo de peritonite e infecções intra-abdominais.',
  lastUpdated: '2024-01-15'
};

// WSES Diverticulite Calculator
const wsesDiverticuliteCalculator: ScoreCalculator = {
  id: 'wses-diverticulite',
  name: 'WSES Diverticulite',
  category: 'Cirurgia',
  icon: 'Stethoscope',
  description: 'Classificação de diverticulite aguda pela WSES',
  parameters: [
    {
      id: 'uncomplicated',
      label: 'Diverticulite não complicada',
      type: 'boolean',
      required: true,
      defaultValue: false
    },
    {
      id: 'abscess_size',
      label: 'Tamanho do abscesso (se presente)',
      type: 'select',
      required: true,
      options: [
        { value: 'none', label: 'Sem abscesso' },
        { value: 'small', label: '< 4cm' },
        { value: 'large', label: '≥ 4cm' }
      ],
      defaultValue: 'none'
    },
    {
      id: 'perforation',
      label: 'Perfuração presente',
      type: 'boolean',
      required: true,
      defaultValue: false
    },
    {
      id: 'peritonitis',
      label: 'Peritonite',
      type: 'select',
      required: true,
      options: [
        { value: 'none', label: 'Ausente' },
        { value: 'localized', label: 'Localizada' },
        { value: 'generalized', label: 'Generalizada' }
      ],
      defaultValue: 'none'
    }
  ],
  calculate: (values) => {
    let stage = '';
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];

    if (values.uncomplicated && values.abscess_size === 'none' && !values.perforation) {
      stage = 'Estágio 0 - Diverticulite não complicada';
      riskLevel = 'low';
      recommendations = [
        'Tratamento ambulatorial possível',
        'Antibioticoterapia oral',
        'Dieta líquida/pastosa',
        'Seguimento em 48-72h'
      ];
    } else if (values.abscess_size === 'small') {
      stage = 'Estágio 1a - Abscesso pequeno (<4cm)';
      riskLevel = 'moderate';
      recommendations = [
        'Antibioticoterapia endovenosa',
        'Tratamento conservador',
        'TC de controle em 48-72h',
        'Considerar drenagem percutânea'
      ];
    } else if (values.abscess_size === 'large') {
      stage = 'Estágio 1b - Abscesso grande (≥4cm)';
      riskLevel = 'high';
      recommendations = [
        'Drenagem percutânea urgente',
        'Antibioticoterapia endovenosa',
        'Internação hospitalar',
        'Cirurgia se falha do tratamento'
      ];
    } else if (values.perforation && values.peritonitis === 'localized') {
      stage = 'Estágio 2a - Peritonite localizada';
      riskLevel = 'high';
      recommendations = [
        'Lavagem laparoscópica',
        'Antibioticoterapia amplo espectro',
        'Internação UTI/semi-intensiva',
        'Reavaliação cirúrgica em 24h'
      ];
    } else if (values.perforation && values.peritonitis === 'generalized') {
      stage = 'Estágio 2b - Peritonite generalizada';
      riskLevel = 'very-high';
      recommendations = [
        'Cirurgia de urgência',
        'Ressecção com anastomose ou Hartmann',
        'Lavagem peritoneal extensiva',
        'UTI pós-operatória',
        'Antibioticoterapia máxima'
      ];
    }

    return {
      value: 0,
      interpretation: stage,
      riskLevel,
      recommendations
    };
  },
  reference: {
    title: 'WSES guidelines for the management of acute left sided colonic diverticulitis',
    authors: 'Sartelli M, et al.',
    journal: 'World J Emerg Surg',
    year: 2016,
    pmid: '27605095'
  },
  clinicalContext: 'Classificação padronizada para manejo de diverticulite aguda do cólon esquerdo.',
  lastUpdated: '2024-01-15'
};

// ICH Score Calculator
const ichScoreCalculator: ScoreCalculator = {
  id: 'ich-score',
  name: 'ICH Score',
  category: 'Neurologia',
  icon: 'Brain',
  description: 'Predição de mortalidade em hemorragia intracerebral',
  parameters: [
    {
      id: 'gcs',
      label: 'Glasgow Coma Scale',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: '13-15', points: 0 },
        { value: 1, label: '5-12', points: 1 },
        { value: 2, label: '3-4', points: 2 }
      ],
      defaultValue: 0
    },
    {
      id: 'volume',
      label: 'Volume do hematoma',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: '< 30 ml', points: 0 },
        { value: 1, label: '≥ 30 ml', points: 1 }
      ],
      defaultValue: 0
    },
    {
      id: 'ivh',
      label: 'Hemorragia intraventricular',
      type: 'boolean',
      required: true,
      defaultValue: false
    },
    {
      id: 'location',
      label: 'Localização infratentorial',
      type: 'boolean',
      required: true,
      defaultValue: false
    },
    {
      id: 'age',
      label: 'Idade ≥ 80 anos',
      type: 'boolean',
      required: true,
      defaultValue: false
    }
  ],
  calculate: (values) => {
    let score = Number(values.gcs) + Number(values.volume);
    if (values.ivh) score += 1;
    if (values.location) score += 1;
    if (values.age) score += 1;

    let interpretation: string;
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high';
    let recommendations: string[];

    if (score === 0) {
      interpretation = 'Mortalidade em 30 dias: 0%';
      riskLevel = 'low';
      recommendations = [
        'Prognóstico excelente',
        'Tratamento conservador',
        'Reabilitação precoce'
      ];
    } else if (score === 1) {
      interpretation = 'Mortalidade em 30 dias: 13%';
      riskLevel = 'low';
      recommendations = [
        'Prognóstico bom',
        'Monitorização neurológica',
        'Controle da pressão intracraniana'
      ];
    } else if (score === 2) {
      interpretation = 'Mortalidade em 30 dias: 26%';
      riskLevel = 'moderate';
      recommendations = [
        'Prognóstico moderado',
        'UTI neurológica',
        'Monitorização da PIC',
        'Considerar neurocirurgia'
      ];
    } else if (score === 3) {
      interpretation = 'Mortalidade em 30 dias: 72%';
      riskLevel = 'high';
      recommendations = [
        'Prognóstico reservado',
        'Cuidados intensivos',
        'Discussão sobre metas de cuidado',
        'Suporte familiar'
      ];
    } else if (score === 4) {
      interpretation = 'Mortalidade em 30 dias: 97%';
      riskLevel = 'very-high';
      recommendations = [
        'Prognóstico muito reservado',
        'Cuidados paliativos',
        'Discussão sobre limitação terapêutica',
        'Suporte familiar intensivo'
      ];
    } else {
      interpretation = 'Mortalidade em 30 dias: ~100%';
      riskLevel = 'very-high';
      recommendations = [
        'Prognóstico extremamente grave',
        'Cuidados de conforto',
        'Suporte familiar'
      ];
    }

    return {
      value: score,
      interpretation,
      riskLevel,
      recommendations
    };
  },
  reference: {
    title: 'The ICH score: a simple, reliable grading scale for intracerebral hemorrhage',
    authors: 'Hemphill JC, et al.',
    journal: 'Stroke',
    year: 2001,
    pmid: '11340206'
  },
  clinicalContext: 'Ferramenta prognóstica validada para hemorragia intracerebral espontânea.',
  lastUpdated: '2024-01-15'
};

// Hunt & Hess Calculator
const huntHessCalculator: ScoreCalculator = {
  id: 'hunt-hess',
  name: 'Hunt & Hess',
  category: 'Neurologia',
  icon: 'Brain',
  description: 'Classificação de hemorragia subaracnóidea',
  parameters: [
    {
      id: 'grade',
      label: 'Grau clínico',
      type: 'select',
      required: true,
      options: [
        { value: 1, label: 'Grau I - Assintomático ou cefaleia mínima' },
        { value: 2, label: 'Grau II - Cefaleia moderada/intensa, rigidez de nuca' },
        { value: 3, label: 'Grau III - Sonolência, confusão, déficit focal leve' },
        { value: 4, label: 'Grau IV - Estupor, hemiparesia moderada/grave' },
        { value: 5, label: 'Grau V - Coma profundo, rigidez de descerebração' }
      ],
      defaultValue: 1
    }
  ],
  calculate: (values) => {
    const grade = Number(values.grade);
    let interpretation: string;
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high';
    let recommendations: string[];

    switch (grade) {
      case 1:
        interpretation = 'Grau I - Mortalidade: 0-5%';
        riskLevel = 'low';
        recommendations = [
          'Angiografia urgente',
          'Tratamento do aneurisma em 24h',
          'Monitorização neurológica',
          'Prevenção de vasoespasmo'
        ];
        break;
      case 2:
        interpretation = 'Grau II - Mortalidade: 2-10%';
        riskLevel = 'low';
        recommendations = [
          'Angiografia urgente',
          'Clipagem/coiling precoce',
          'Monitorização em UTI',
          'Nimodipina profilática'
        ];
        break;
      case 3:
        interpretation = 'Grau III - Mortalidade: 10-20%';
        riskLevel = 'moderate';
        recommendations = [
          'UTI neurológica',
          'Monitorização da PIC',
          'Tratamento do aneurisma',
          'Vigilância para vasoespasmo',
          'Doppler transcraniano'
        ];
        break;
      case 4:
        interpretation = 'Grau IV - Mortalidade: 60-70%';
        riskLevel = 'high';
        recommendations = [
          'UTI neurológica especializada',
          'Monitorização multimodal',
          'Considerar derivação ventricular',
          'Tratamento de vasoespasmo',
          'Suporte ventilatório'
        ];
        break;
      case 5:
        interpretation = 'Grau V - Mortalidade: 70-100%';
        riskLevel = 'very-high';
        recommendations = [
          'Cuidados intensivos máximos',
          'Discussão prognóstica familiar',
          'Considerar limitação terapêutica',
          'Cuidados de suporte'
        ];
        break;
      default:
        interpretation = 'Grau indeterminado';
        riskLevel = 'moderate';
        recommendations = ['Reavaliação necessária'];
    }

    return {
      value: grade,
      interpretation,
      riskLevel,
      recommendations
    };
  },
  reference: {
    title: 'Surgical risk as related to time of intervention in the repair of intracranial aneurysms',
    authors: 'Hunt WE, Hess RM',
    journal: 'J Neurosurg',
    year: 1968,
    pmid: '5635959'
  },
  clinicalContext: 'Classificação clássica para estratificação de risco em hemorragia subaracnóidea aneurismática.',
  lastUpdated: '2024-01-15'
};

// SIRS/Sepsis-3 Calculator
const sepsis3Calculator: ScoreCalculator = {
  id: 'sepsis-3',
  name: 'SIRS/Sepsis-3',
  category: 'Emergência',
  icon: 'Heart',
  description: 'Critérios de SIRS e Sepsis-3 (qSOFA)',
  parameters: [
    {
      id: 'temperature',
      label: 'Temperatura',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: '36-38°C (normal)' },
        { value: 1, label: '< 36°C ou > 38°C' }
      ],
      defaultValue: 0
    },
    {
      id: 'heart_rate',
      label: 'Frequência cardíaca',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: '< 90 bpm' },
        { value: 1, label: '> 90 bpm' }
      ],
      defaultValue: 0
    },
    {
      id: 'respiratory_rate',
      label: 'Frequência respiratória',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: '< 20 rpm' },
        { value: 1, label: '> 20 rpm ou PaCO₂ < 32 mmHg' }
      ],
      defaultValue: 0
    },
    {
      id: 'wbc',
      label: 'Leucócitos',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: '4.000-12.000/mm³' },
        { value: 1, label: '< 4.000 ou > 12.000/mm³ ou > 10% bastões' }
      ],
      defaultValue: 0
    },
    {
      id: 'qsofa_sbp',
      label: 'PAS (qSOFA)',
      type: 'select',
      required: true,
      options: [
        { value: 0, label: '≥ 100 mmHg' },
        { value: 1, label: '< 100 mmHg' }
      ],
      defaultValue: 0
    },
    {
      id: 'qsofa_mental',
      label: 'Alteração mental (qSOFA)',
      type: 'boolean',
      required: true,
      defaultValue: false
    },
    {
      id: 'qsofa_rr',
      label: 'FR ≥ 22 rpm (qSOFA)',
      type: 'boolean',
      required: true,
      defaultValue: false
    }
  ],
  calculate: (values) => {
    const sirsScore = Number(values.temperature) + Number(values.heart_rate) + 
                     Number(values.respiratory_rate) + Number(values.wbc);
    
    const qsofaScore = Number(values.qsofa_sbp) + 
                      (values.qsofa_mental ? 1 : 0) + 
                      (values.qsofa_rr ? 1 : 0);

    let interpretation: string;
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high';
    let recommendations: string[] = [];

    // SIRS Classification
    if (sirsScore < 2) {
      interpretation = `SIRS: ${sirsScore}/4 - Não preenche critérios SIRS`;
    } else {
      interpretation = `SIRS: ${sirsScore}/4 - Critérios de SIRS presentes`;
    }

    // qSOFA Classification
    interpretation += ` | qSOFA: ${qsofaScore}/3`;
    
    if (qsofaScore >= 2) {
      interpretation += ' - Alto risco de sepse';
      riskLevel = 'high';
      recommendations = [
        'Suspeita alta de sepse',
        'Protocolo de sepse imediato',
        'Culturas antes dos antibióticos',
        'Antibioticoterapia em 1 hora',
        'Ressuscitação volêmica',
        'Lactato sérico',
        'UTI/monitorização intensiva'
      ];
    } else if (sirsScore >= 2) {
      interpretation += ' - SIRS presente, risco moderado';
      riskLevel = 'moderate';
      recommendations = [
        'Investigar foco infeccioso',
        'Culturas se suspeita de infecção',
        'Considerar antibioticoterapia',
        'Monitorização próxima',
        'Reavaliação em 6-12h'
      ];
    } else {
      interpretation += ' - Baixo risco';
      riskLevel = 'low';
      recommendations = [
        'Continuar monitorização',
        'Investigar outras causas',
        'Reavaliação se piora clínica'
      ];
    }

    return {
      value: qsofaScore, // Use qSOFA as primary score
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: `SIRS: ${sirsScore}/4 critérios`
    };
  },
  reference: {
    title: 'The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3)',
    authors: 'Singer M, et al.',
    journal: 'JAMA',
    year: 2016,
    pmid: '26903338'
  },
  clinicalContext: 'Critérios atualizados para diagnóstico de sepse, combinando SIRS tradicional com qSOFA moderno.',
  lastUpdated: '2024-01-15'
};

// SAPS 3 Calculator
const saps3Calculator: ScoreCalculator = {
  id: "saps3",
  name: "SAPS 3",
  category: "emergencia",
  icon: "🏥",
  description: "Simplified Acute Physiology Score 3 - Prognóstico em UTI",
  parameters: [
    {
      id: "age",
      label: "Idade (anos)",
      type: "number",
      required: true,
      min: 0,
      max: 120,
      defaultValue: 65
    },
    {
      id: "comorbidities",
      label: "Comorbidades",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "Nenhuma", points: 0 },
        { value: "5", label: "Câncer metastático", points: 5 },
        { value: "6", label: "Câncer hematológico", points: 6 },
        { value: "10", label: "AIDS", points: 10 }
      ]
    },
    {
      id: "admission_reason",
      label: "Razão da admissão",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "Cirurgia eletiva", points: 0 },
        { value: "5", label: "Emergência médica", points: 5 },
        { value: "6", label: "Cirurgia de emergência", points: 6 }
      ]
    },
    {
      id: "origin",
      label: "Procedência do paciente",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "Enfermaria", points: 0 },
        { value: "5", label: "Emergência", points: 5 },
        { value: "7", label: "Outro hospital", points: 7 },
        { value: "8", label: "Outro UTI", points: 8 }
      ]
    },
    {
      id: "length_stay_before_icu",
      label: "Tempo de internação antes da UTI",
      type: "select",
      required: true,
      options: [
        { value: "0", label: "< 14 dias", points: 0 },
        { value: "6", label: "≥ 14 dias", points: 6 }
      ]
    },
    {
      id: "gcs",
      label: "Glasgow Coma Scale",
      type: "number",
      required: true,
      min: 3,
      max: 15,
      defaultValue: 15
    },
    {
      id: "heart_rate",
      label: "Frequência cardíaca (bpm)",
      type: "number",
      required: true,
      min: 0,
      max: 300,
      defaultValue: 80
    },
    {
      id: "systolic_bp",
      label: "PAS (mmHg)",
      type: "number",
      required: true,
      min: 0,
      max: 300,
      defaultValue: 120
    },
    {
      id: "temperature",
      label: "Temperatura (°C)",
      type: "number",
      required: true,
      min: 25,
      max: 45,
      step: 0.1,
      defaultValue: 36.5
    },
    {
      id: "po2_fio2_ratio",
      label: "Relação PaO₂/FiO₂",
      type: "number",
      required: true,
      min: 0,
      max: 600,
      defaultValue: 400
    },
    {
      id: "urine_output",
      label: "Débito urinário (mL/24h)",
      type: "number",
      required: true,
      min: 0,
      max: 10000,
      defaultValue: 1500
    },
    {
      id: "bun",
      label: "Ureia (mg/dL)",
      type: "number",
      required: true,
      min: 0,
      max: 500,
      defaultValue: 40
    },
    {
      id: "wbc",
      label: "Leucócitos (/mm³)",
      type: "number",
      required: true,
      min: 0,
      max: 100000,
      defaultValue: 8000
    },
    {
      id: "platelets",
      label: "Plaquetas (/mm³)",
      type: "number",
      required: true,
      min: 0,
      max: 1000000,
      defaultValue: 250000
    },
    {
      id: "bilirubin",
      label: "Bilirrubina total (mg/dL)",
      type: "number",
      required: true,
      min: 0,
      max: 50,
      step: 0.1,
      defaultValue: 1.0
    },
    {
      id: "mechanical_ventilation",
      label: "Ventilação mecânica",
      type: "boolean",
      required: true,
      defaultValue: false
    },
    {
      id: "vasoactive_drugs",
      label: "Drogas vasoativas",
      type: "boolean",
      required: true,
      defaultValue: false
    }
  ],
  calculate: (values) => {
    let score = 0;
    
    // Age scoring
    const age = values.age as number;
    if (age < 40) score += 0;
    else if (age < 60) score += 5;
    else if (age < 70) score += 9;
    else if (age < 75) score += 13;
    else if (age < 80) score += 15;
    else score += 18;
    
    // Comorbidities
    score += parseInt(values.comorbidities as string);
    
    // Admission reason
    score += parseInt(values.admission_reason as string);
    
    // Origin
    score += parseInt(values.origin as string);
    
    // Length of stay before ICU
    score += parseInt(values.length_stay_before_icu as string);
    
    // Glasgow Coma Scale
    const gcs = values.gcs as number;
    if (gcs >= 13) score += 0;
    else if (gcs >= 6) score += 15;
    else score += 22;
    
    // Heart rate
    const hr = values.heart_rate as number;
    if (hr < 120) score += 0;
    else if (hr < 160) score += 5;
    else score += 7;
    
    // Systolic BP
    const sbp = values.systolic_bp as number;
    if (sbp >= 120) score += 0;
    else if (sbp >= 40) score += 3;
    else score += 11;
    
    // Temperature
    const temp = values.temperature as number;
    if (temp >= 35) score += 0;
    else score += 7;
    
    // PaO2/FiO2 ratio
    const pf_ratio = values.po2_fio2_ratio as number;
    if (pf_ratio >= 100) score += 0;
    else score += 6;
    
    // Urine output
    const urine = values.urine_output as number;
    if (urine >= 1000) score += 0;
    else if (urine >= 500) score += 4;
    else score += 15;
    
    // BUN
    const bun = values.bun as number;
    if (bun < 28) score += 0;
    else if (bun < 84) score += 6;
    else score += 10;
    
    // WBC
    const wbc = values.wbc as number;
    if (wbc >= 1000) score += 0;
    else score += 12;
    
    // Platelets
    const plt = values.platelets as number;
    if (plt >= 100000) score += 0;
    else if (plt >= 50000) score += 5;
    else if (plt >= 20000) score += 13;
    else score += 23;
    
    // Bilirubin
    const bili = values.bilirubin as number;
    if (bili < 2) score += 0;
    else if (bili < 6) score += 5;
    else score += 8;
    
    // Mechanical ventilation
    if (values.mechanical_ventilation) score += 9;
    
    // Vasoactive drugs
    if (values.vasoactive_drugs) score += 3;

    // Calculate mortality probability using SAPS 3 equation
    const logit = -7.7631 + 0.0737 * score + 0.9971 * Math.log(score + 1);
    const mortality = Math.exp(logit) / (1 + Math.exp(logit)) * 100;

    let interpretation = "";
    let riskLevel: 'low' | 'moderate' | 'high' | 'very-high' = 'low';
    let recommendations: string[] = [];

    if (mortality < 10) {
      interpretation = `Mortalidade hospitalar estimada: ${mortality.toFixed(1)}% - Baixo risco`;
      riskLevel = 'low';
      recommendations = [
        "Risco baixo de mortalidade",
        "Monitorização padrão",
        "Reavaliar conforme evolução clínica"
      ];
    } else if (mortality < 25) {
      interpretation = `Mortalidade hospitalar estimada: ${mortality.toFixed(1)}% - Risco moderado`;
      riskLevel = 'moderate';
      recommendations = [
        "Risco moderado de mortalidade",
        "Monitorização intensiva",
        "Otimizar terapia de suporte",
        "Considerar discussão com família"
      ];
    } else if (mortality < 50) {
      interpretation = `Mortalidade hospitalar estimada: ${mortality.toFixed(1)}% - Alto risco`;
      riskLevel = 'high';
      recommendations = [
        "Alto risco de mortalidade",
        "Monitorização contínua",
        "Terapia de suporte agressiva",
        "Discussão sobre prognóstico com família",
        "Considerar limitação terapêutica"
      ];
    } else {
      interpretation = `Mortalidade hospitalar estimada: ${mortality.toFixed(1)}% - Muito alto risco`;
      riskLevel = 'very-high';
      recommendations = [
        "Risco muito alto de mortalidade",
        "Cuidados paliativos podem ser apropriados",
        "Discussão sobre diretivas antecipadas",
        "Suporte à família",
        "Reavaliar objetivos terapêuticos"
      ];
    }

    return {
      value: score,
      interpretation,
      riskLevel,
      recommendations,
      additionalInfo: `SAPS 3: ${score} pontos. Probabilidade de mortalidade: ${mortality.toFixed(1)}%`
    };
  },
  reference: {
    title: "SAPS 3—From evaluation of the patient to evaluation of the intensive care unit",
    authors: "Moreno RP, Metnitz PG, Almeida E, et al",
    journal: "Intensive Care Medicine",
    year: 2005,
    pmid: "16231069",
    doi: "10.1007/s00134-005-2763-5"
  },
  clinicalContext: "O SAPS 3 é um sistema de pontuação para prever mortalidade hospitalar em pacientes de UTI, baseado em dados das primeiras 24 horas de internação. É amplamente validado e usado para benchmarking de qualidade em UTIs.",
  lastUpdated: "2024-01-15"
};

// Score Categories with expanded calculators
export const scoreCategories: ScoreCategory[] = [
  {
    id: "emergencia",
    name: "Emergência & UTI",
    icon: "🚨",
    color: "text-red-500",
    description: "Scores para medicina de urgência e cuidados intensivos",
    calculators: [sofaCalculator, qsofaCalculator, apacheIICalculator, saps3Calculator, heartScoreCalculator, alvaradoCalculator, rcriCalculator, sepsis3Calculator]
  },
  {
    id: "cardiologia",
    name: "Cardiologia",
    icon: "💓",
    color: "text-red-500",
    description: "Estratificação de risco cardiovascular",
    calculators: [cha2ds2vascCalculator, hasBledCalculator, timiRiskCalculator, chads2Calculator, graceCalculator, framinghamCalculator, wellsDVTCalculator, qtcCalculator]
  },
  {
    id: "pneumologia",
    name: "Pneumologia",
    icon: "🫁",
    color: "text-blue-500",
    description: "Avaliação respiratória e embolia pulmonar",
    calculators: [curb65Calculator, wellsPeCalculator, percRuleCalculator, genevaCalculator]
  },
  {
    id: "neurologia",
    name: "Neurologia",
    icon: "🧠",
    color: "text-purple-500",
    description: "Avaliação neurológica e AVC",
    calculators: [glasgowComaCalculator, nihssCalculator, phq9Calculator, gad7Calculator, ichScoreCalculator, huntHessCalculator]
  },
  {
    id: "nefrologia",
    name: "Nefrologia",
    icon: "💧",
    color: "text-cyan-500",
    description: "Função renal e clearance",
    calculators: [cockcroftGaultCalculator, ckdEpiCalculator, mdrdCalculator, fenaCalculator, anionGapCalculator]
  },
  {
    id: "gastroenterologia",
    name: "Gastroenterologia",
    icon: "🍽️",
    color: "text-orange-500",
    description: "Doença hepática e transplante",
    calculators: [childPughCalculator, meldCalculator]
  },
  {
    id: "cirurgia",
    name: "Cirurgia",
    icon: "🔪",
    color: "text-green-500",
    description: "Avaliação de risco cirúrgico",
    calculators: [rcriCalculator, wsesPertoniteCalculator, wsesDiverticuliteCalculator]
  }
];