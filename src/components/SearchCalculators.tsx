import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCalculatorData, Calculator } from '@/hooks/useCalculatorData';
import { Search } from 'lucide-react';

interface SearchCalculatorsProps {
  onCalculatorSelect?: (calculator: Calculator) => void;
}

const SearchCalculators = ({ onCalculatorSelect }: SearchCalculatorsProps) => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const { searchCalculators } = useCalculatorData();
  
  const results = query.trim() ? searchCalculators(query) : [];

  const handleInputChange = (value: string) => {
    setQuery(value);
    setIsSearching(value.trim().length > 0);
  };

  const handleResultClick = (calculator: Calculator) => {
    setQuery('');
    setIsSearching(false);
    onCalculatorSelect?.(calculator);
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Buscar calculadoras..."
          value={query}
          onChange={(e) => handleInputChange(e.target.value)}
          className="pl-10 glow-input"
        />
      </div>
      
      {isSearching && (
        <div className="absolute top-full left-0 right-0 mt-2 z-50">
          {results.length > 0 ? (
            <Card className="glow-card border-border/50 max-h-80 overflow-y-auto">
              <CardContent className="p-2">
                <div className="space-y-2">
                  {results.map((calculator) => (
                    <div
                      key={calculator.id}
                      className="p-3 rounded-lg hover:bg-accent/10 cursor-pointer transition-all duration-200 animate-fade-in"
                      onClick={() => handleResultClick(calculator)}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{calculator.icon}</span>
                        <div className="flex-1">
                          <div className="font-semibold text-foreground">{calculator.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {calculator.reference}
                          </div>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {calculator.category}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="glow-card border-border/50">
              <CardContent className="p-4 text-center">
                <div className="text-muted-foreground">
                  Nenhuma calculadora encontrada para "{query}"
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchCalculators;