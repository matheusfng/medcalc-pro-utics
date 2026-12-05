import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Syringe, Droplet, BarChart3, Wind, Moon, Sun,
  ChevronRight, Stethoscope, Activity, Menu, X,
  AlertCircle, Brain, Zap, Home, ChevronLeft, Settings,
  Calculator, Heart, Shield, Gauge, AlertTriangle, Pill
} from 'lucide-react';
import { DrugCalculatorOptimized } from '../components/medical/DrugCalculatorOptimized';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSelector from '@/components/LanguageSelector';
import MedicalHeader from '@/components/medical/MedicalHeader';
import HomeSection from '@/components/medical/sections/HomeSection';
import EmergencySection from '@/components/medical/sections/EmergencySection';
import VasoactiveSection from '@/components/medical/sections/VasoactiveSection';
import SedationSection from '@/components/medical/sections/SedationSection';
import ElectrolytesSection from '@/components/medical/sections/ElectrolytesSection';
import ScoresSection from '@/components/medical/sections/ScoresSection';
import VentilationSection from '@/components/medical/sections/VentilationSection';

const VALID_SECTIONS = ['home', 'emergency', 'scores', 'vasoactive', 'sedation', 'electrolytes', 'ventilation'];

const Index = () => {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  // Handle URL query params for PWA shortcuts
  useEffect(() => {
    const sectionParam = searchParams.get('section');
    if (sectionParam && VALID_SECTIONS.includes(sectionParam)) {
      setActiveSection(sectionParam);
    }
  }, [searchParams]);

  // Update URL when section changes
  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    if (section === 'home') {
      setSearchParams({});
    } else {
      setSearchParams({ section });
    }
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Navigation structure - Scores moved to position 3 for better visibility
  const navigation = [
    {
      id: 'home',
      name: t('nav.home'),
      icon: Home,
      color: 'text-muted-foreground'
    },
    {
      id: 'emergency',
      name: t('nav.emergency'),
      icon: Zap,
      color: 'text-destructive'
    },
    {
      id: 'scores',
      name: t('nav.scores'),
      icon: Calculator,
      color: 'text-accent-foreground'
    },
    {
      id: 'vasoactive',
      name: t('nav.vasoactive'),
      icon: Heart,
      color: 'text-destructive'
    },
    {
      id: 'sedation',
      name: t('nav.sedation'),
      icon: Brain,
      color: 'text-primary'
    },
    {
      id: 'electrolytes',
      name: t('nav.electrolytes'),
      icon: Droplet,
      color: 'text-primary'
    },
    {
      id: 'ventilation',
      name: t('nav.ventilation'),
      icon: Wind,
      color: 'text-success'
    }
  ];

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HomeSection onNavigateToScores={() => handleSectionChange('scores')} />;
      case 'emergency':
        return <EmergencySection />;
      case 'vasoactive':
        return <VasoactiveSection />;
      case 'sedation':
        return <SedationSection />;
      case 'electrolytes':
        return <ElectrolytesSection />;
      case 'scores':
        return <ScoresSection />;
      case 'ventilation':
        return <VentilationSection />;
      default:
        return <HomeSection onNavigateToScores={() => handleSectionChange('scores')} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-all duration-300">
      <MedicalHeader
        activeSection={activeSection}
        setActiveSection={handleSectionChange}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        navigation={navigation}
      />
      
      {/* Main Content */}
      <main className="w-full overflow-x-hidden">
        <div className="max-w-7xl mx-auto p-6">
          {renderSection()}
        </div>
      </main>
    </div>
  );
};

export default Index;