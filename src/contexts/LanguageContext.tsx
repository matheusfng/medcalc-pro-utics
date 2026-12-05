import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'pt' | 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations = {
  pt: {
    // General
    'app.title': 'MedCalc Pro',
    'app.subtitle': 'Calculadoras Médicas para UTI',
    'weight.label': 'Peso do paciente (kg)',
    'weight.placeholder': 'Ex: 70',
    'dose.label': 'Dose',
    'concentration.label': 'Concentração Final',
    'infusion.current': 'Atual',
    'infusion.minimum': 'Mínima',
    'infusion.maximum': 'Máxima',
    'dilution.mode': 'Modo de Diluição',
    'dilution.standard': 'Padrão',
    'dilution.custom': 'Personalizar',
    'dilution.ampules': 'Ampolas',
    'dilution.diluent': 'Diluente (mL)',
    'presentation': 'Apresentação',
    
    // Navigation
    'nav.home': 'Início',
    'nav.emergency': 'Emergência',
    'nav.vasoactive': 'Drogas Vasoativas',
    'nav.sedation': 'Sedação e Analgesia',
    'nav.electrolytes': 'Hidroeletrolíticos',
    'nav.scores': 'Scores & Escalas',
    'nav.ventilation': 'Ventilação',
    
    // Drug Names
    'drug.norepinephrine': 'Noradrenalina',
    'drug.epinephrine': 'Adrenalina',
    'drug.dobutamine': 'Dobutamina',
    'drug.dopamine': 'Dopamina',
    'drug.vasopressin': 'Vasopressina',
    'drug.nitroprusside': 'Nitroprussiato',
    'drug.nitroglycerin': 'Nitroglicerina',
    'drug.midazolam': 'Midazolam',
    'drug.propofol': 'Propofol',
    'drug.dexmedetomidine': 'Dexmedetomidina',
    'drug.fentanyl': 'Fentanil',
    'drug.ketamine': 'Cetamina',
    
    // Sections
    'section.welcome': 'Bem-vindo ao MedCalc Pro',
    'section.welcome.subtitle': 'Sistema profissional de calculadoras médicas para Terapia Intensiva',
    'section.features': 'Recursos Principais',
    'section.precision': 'Cálculos Precisos',
    'section.precision.desc': 'Algoritmos validados clinicamente',
    'section.intuitive': 'Interface Intuitiva',
    'section.intuitive.desc': 'Design otimizado para o ambiente clínico',
    'section.comprehensive': 'Base Abrangente',
    'section.comprehensive.desc': 'Todas as drogas e protocolos essenciais',
    
    // Warning
    'warning.light': 'Proteger da luz - usar equipo âmbar'
  },
  
  en: {
    // General
    'app.title': 'MedCalc Pro',
    'app.subtitle': 'Medical Calculators for ICU',
    'weight.label': 'Patient weight (kg)',
    'weight.placeholder': 'Ex: 70',
    'dose.label': 'Dose',
    'concentration.label': 'Final Concentration',
    'infusion.current': 'Current',
    'infusion.minimum': 'Minimum',
    'infusion.maximum': 'Maximum',
    'dilution.mode': 'Dilution Mode',
    'dilution.standard': 'Standard',
    'dilution.custom': 'Custom',
    'dilution.ampules': 'Ampules',
    'dilution.diluent': 'Diluent (mL)',
    'presentation': 'Presentation',
    
    // Navigation
    'nav.home': 'Home',
    'nav.emergency': 'Emergency',
    'nav.vasoactive': 'Vasoactive Drugs',
    'nav.sedation': 'Sedation & Analgesia',
    'nav.electrolytes': 'Electrolytes',
    'nav.scores': 'Scores & Scales',
    'nav.ventilation': 'Ventilation',
    
    // Drug Names
    'drug.norepinephrine': 'Norepinephrine',
    'drug.epinephrine': 'Epinephrine',
    'drug.dobutamine': 'Dobutamine',
    'drug.dopamine': 'Dopamine',
    'drug.vasopressin': 'Vasopressin',
    'drug.nitroprusside': 'Nitroprusside',
    'drug.nitroglycerin': 'Nitroglycerin',
    'drug.midazolam': 'Midazolam',
    'drug.propofol': 'Propofol',
    'drug.dexmedetomidine': 'Dexmedetomidine',
    'drug.fentanyl': 'Fentanyl',
    'drug.ketamine': 'Ketamine',
    
    // Sections
    'section.welcome': 'Welcome to MedCalc Pro',
    'section.welcome.subtitle': 'Professional medical calculator system for Intensive Care',
    'section.features': 'Key Features',
    'section.precision': 'Precise Calculations',
    'section.precision.desc': 'Clinically validated algorithms',
    'section.intuitive': 'Intuitive Interface',
    'section.intuitive.desc': 'Design optimized for clinical environment',
    'section.comprehensive': 'Comprehensive Database',
    'section.comprehensive.desc': 'All essential drugs and protocols',
    
    // Warning
    'warning.light': 'Protect from light - use amber tubing'
  },
  
  es: {
    // General
    'app.title': 'MedCalc Pro',
    'app.subtitle': 'Calculadoras Médicas para UCI',
    'weight.label': 'Peso del paciente (kg)',
    'weight.placeholder': 'Ej: 70',
    'dose.label': 'Dosis',
    'concentration.label': 'Concentración Final',
    'infusion.current': 'Actual',
    'infusion.minimum': 'Mínima',
    'infusion.maximum': 'Máxima',
    'dilution.mode': 'Modo de Dilución',
    'dilution.standard': 'Estándar',
    'dilution.custom': 'Personalizar',
    'dilution.ampules': 'Ampollas',
    'dilution.diluent': 'Diluyente (mL)',
    'presentation': 'Presentación',
    
    // Navigation
    'nav.home': 'Inicio',
    'nav.emergency': 'Emergencia',
    'nav.vasoactive': 'Drogas Vasoactivas',
    'nav.sedation': 'Sedación y Analgesia',
    'nav.electrolytes': 'Electrolitos',
    'nav.scores': 'Scores y Escalas',
    'nav.ventilation': 'Ventilación',
    
    // Drug Names
    'drug.norepinephrine': 'Noradrenalina',
    'drug.epinephrine': 'Adrenalina',
    'drug.dobutamine': 'Dobutamina',
    'drug.dopamine': 'Dopamina',
    'drug.vasopressin': 'Vasopresina',
    'drug.nitroprusside': 'Nitroprusiato',
    'drug.nitroglycerin': 'Nitroglicerina',
    'drug.midazolam': 'Midazolam',
    'drug.propofol': 'Propofol',
    'drug.dexmedetomidine': 'Dexmedetomidina',
    'drug.fentanyl': 'Fentanilo',
    'drug.ketamine': 'Ketamina',
    
    // Sections
    'section.welcome': 'Bienvenido a MedCalc Pro',
    'section.welcome.subtitle': 'Sistema profesional de calculadoras médicas para Cuidados Intensivos',
    'section.features': 'Características Principales',
    'section.precision': 'Cálculos Precisos',
    'section.precision.desc': 'Algoritmos validados clínicamente',
    'section.intuitive': 'Interfaz Intuitiva',
    'section.intuitive.desc': 'Diseño optimizado para el entorno clínico',
    'section.comprehensive': 'Base Integral',
    'section.comprehensive.desc': 'Todas las drogas y protocolos esenciales',
    
    // Warning
    'warning.light': 'Proteger de la luz - usar equipo ámbar'
  }
};

interface LanguageProviderProps {
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('pt');

  useEffect(() => {
    const saved = localStorage.getItem('medcalc-language') as Language;
    if (saved && ['pt', 'en', 'es'].includes(saved)) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('medcalc-language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};