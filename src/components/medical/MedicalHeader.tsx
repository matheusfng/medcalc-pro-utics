
import React, { useState } from 'react';
import { Menu, X, Settings, Moon, Sun, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSelector from '@/components/LanguageSelector';
import QuickNav from './QuickNav';
import { cn } from '@/lib/utils';

interface MedicalHeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  navigation: Array<{
    id: string;
    name: string;
    icon: React.ElementType;
    color: string;
  }>;
}

const MedicalHeader = ({ 
  activeSection, 
  setActiveSection, 
  darkMode, 
  setDarkMode,
  navigation 
}: MedicalHeaderProps) => {
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <TooltipProvider>
      <header className="sticky top-0 z-50 glow-card backdrop-blur-lg border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-glow rounded-xl flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">M</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">MedCalc Pro</h1>
                <p className="text-xs text-muted-foreground hidden sm:block">
                  Medicina Intensiva
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            {navigation.slice(0, 5).map((item) => {
              const Icon = item.icon;
              const isScoresSection = item.id === 'scores';
              return (
                <Tooltip key={item.id}>
                  <TooltipTrigger asChild>
                    <Button
                      variant={activeSection === item.id ? "default" : "ghost"}
                      size="sm"
                      className={cn(
                        "gap-2 transition-all duration-200 relative",
                        activeSection === item.id
                          ? "glow-button text-primary-foreground"
                          : "hover:bg-accent hover:text-accent-foreground",
                        isScoresSection && "after:absolute after:-top-1 after:-right-1 after:w-2 after:h-2 after:bg-accent after:rounded-full after:animate-pulse"
                      )}
                      onClick={() => setActiveSection(item.id)}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="hidden xl:inline">{item.name}</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{isScoresSection ? 'Calculadoras de Scores e Escalas Médicas' : `Acessar ${item.name}`}</p>
                  </TooltipContent>
                </Tooltip>
              );
            })}
            {navigation.length > 5 && (
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <Settings className="h-4 w-4" />
                    <span className="hidden xl:inline">Mais</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <QuickNav
                    activeSection={activeSection}
                    setActiveSection={setActiveSection}
                    navigation={navigation}
                  />
                </SheetContent>
              </Sheet>
            )}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <LanguageSelector />

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="h-9 w-9"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-9 w-9 lg:hidden"
                >
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-foreground">Navegação</h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <QuickNav
                  activeSection={activeSection}
                  setActiveSection={(section) => {
                    setActiveSection(section);
                    setMobileMenuOpen(false);
                  }}
                  navigation={navigation}
                />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <div className="lg:hidden border-t border-border/30 bg-card/80 backdrop-blur-sm">
        <div className="flex overflow-x-auto scrollbar-hide">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={cn(
                  "flex flex-col items-center gap-1 p-3 min-w-[80px] transition-all duration-200",
                  activeSection === item.id
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                )}
                onClick={() => setActiveSection(item.id)}
              >
                <Icon className="h-4 w-4" />
                <span className="text-xs font-medium truncate w-full text-center">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
        </div>
      </header>
    </TooltipProvider>
  );
};

export default MedicalHeader;
