
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Search } from "lucide-react";
import { scoreCategories } from "@/data/scoreCalculators";
import { ScoreCalculator } from "@/types/scores";
import ScoreCategoryCard from "../scores/ScoreCategoryCard";
import ScoreCalculatorCard from "../scores/ScoreCalculatorCard";
import BaseScoreCalculator from "../scores/BaseScoreCalculator";

const ScoresSection = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCalculator, setSelectedCalculator] = useState<ScoreCalculator | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Get all calculators for search
  const allCalculators = scoreCategories.flatMap(cat => cat.calculators);

  // Filter calculators based on search
  const filteredCalculators = allCalculators.filter(calc =>
    calc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    calc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    calc.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setSelectedCalculator(null);
  };

  const handleBackToCalculators = () => {
    setSelectedCalculator(null);
  };

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSearchQuery("");
  };

  const handleCalculatorSelect = (calculator: ScoreCalculator) => {
    setSelectedCalculator(calculator);
  };

  // Render individual calculator
  if (selectedCalculator) {
    return (
      <div>
        <div className="flex items-center gap-4 mb-6">
          <Button variant="outline" onClick={handleBackToCalculators}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar
          </Button>
          <div>
            <h2 className="text-2xl font-bold text-foreground">{selectedCalculator.name}</h2>
            <p className="text-muted-foreground">{selectedCalculator.category}</p>
          </div>
        </div>
        
        <BaseScoreCalculator calculator={selectedCalculator} />
      </div>
    );
  }

  // Render calculators list for selected category
  if (selectedCategory) {
    const category = scoreCategories.find(cat => cat.id === selectedCategory);
    if (!category) return null;

    return (
      <div>
        <div className="flex items-center gap-4 mb-6">
          <Button variant="outline" onClick={handleBackToCategories}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar
          </Button>
          <div>
            <h2 className="text-3xl font-bold text-foreground">
              {category.icon} {category.name}
            </h2>
            <p className="text-muted-foreground">{category.description}</p>
          </div>
        </div>

        {category.calculators.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {category.calculators.map(calculator => (
              <ScoreCalculatorCard
                key={calculator.id}
                calculator={calculator}
                onClick={() => handleCalculatorSelect(calculator)}
              />
            ))}
          </div>
        ) : (
          <div className="glow-card p-8 text-center">
            <div className="text-4xl mb-4">🚧</div>
            <h3 className="text-xl font-semibold mb-2 text-foreground">Em Desenvolvimento</h3>
            <p className="text-muted-foreground">
              Calculadoras desta categoria serão adicionadas em breve.
            </p>
          </div>
        )}
      </div>
    );
  }

  // Render main view (categories or search results)
  return (
    <div>
      <h2 className="text-4xl font-bold text-center text-foreground mb-6">
        📊 Scores & Escalas
      </h2>
      <p className="text-xl text-center text-muted-foreground mb-8">
        Escalas de estratificação de risco e prognóstico
      </p>

      {/* Search Bar */}
      <div className="relative mb-8 max-w-md mx-auto">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar calculadora..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 glow-input"
        />
      </div>

      {/* Search Results or Categories */}
      {searchQuery ? (
        <div>
          <h3 className="text-xl font-semibold mb-4 text-foreground">
            Resultados da busca ({filteredCalculators.length})
          </h3>
          {filteredCalculators.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCalculators.map(calculator => (
                <ScoreCalculatorCard
                  key={calculator.id}
                  calculator={calculator}
                  onClick={() => handleCalculatorSelect(calculator)}
                />
              ))}
            </div>
          ) : (
            <div className="glow-card p-8 text-center">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Nenhum resultado encontrado</h3>
              <p className="text-muted-foreground">
                Tente buscar por outro termo ou navegue pelas categorias.
              </p>
            </div>
          )}
        </div>
      ) : (
        <div>
          <h3 className="text-xl font-semibold mb-6 text-center text-foreground">
            Selecione uma especialidade
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scoreCategories.map(category => (
              <ScoreCategoryCard
                key={category.id}
                category={category}
                onClick={() => handleCategorySelect(category.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ScoresSection;
