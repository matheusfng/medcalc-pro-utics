import React, { useState } from 'react';
import { Search, Star, Clock, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface QuickNavProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  navigation: Array<{
    id: string;
    name: string;
    icon: React.ElementType;
    color: string;
  }>;
}

const QuickNav = ({ activeSection, setActiveSection, navigation }: QuickNavProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState<string[]>(['emergency', 'vasoactive']);
  const [recentUsed, setRecentUsed] = useState<string[]>(['emergency', 'scores']);

  const filteredNav = navigation.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleFavorite = (sectionId: string) => {
    setFavorites(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const handleSectionChange = (sectionId: string) => {
    setActiveSection(sectionId);
    setRecentUsed(prev => {
      const filtered = prev.filter(id => id !== sectionId);
      return [sectionId, ...filtered].slice(0, 5);
    });
  };

  const favoriteItems = navigation.filter(item => favorites.includes(item.id));
  const recentItems = navigation.filter(item => recentUsed.includes(item.id));

  return (
    <div className="glow-card p-4 space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar calculadora..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 glow-input"
        />
      </div>

      {/* Favorites Section */}
      {favoriteItems.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Star className="h-4 w-4 text-warning" />
            <span className="text-sm font-medium text-foreground">Favoritos</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {favoriteItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? "default" : "ghost"}
                  className={cn(
                    "justify-start gap-3 h-10 transition-all duration-200",
                    activeSection === item.id
                      ? "glow-button text-primary-foreground"
                      : "hover:bg-accent hover:text-accent-foreground"
                  )}
                  onClick={() => handleSectionChange(item.id)}
                >
                  <Icon className="h-4 w-4" />
                  <span className="truncate">{item.name}</span>
                  <ChevronRight className="h-3 w-3 ml-auto opacity-50" />
                </Button>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent Section */}
      {recentItems.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Recentes</span>
          </div>
          <div className="flex gap-2 flex-wrap">
            {recentItems.slice(0, 3).map((item) => {
              const Icon = item.icon;
              return (
                <Badge
                  key={item.id}
                  variant={activeSection === item.id ? "default" : "secondary"}
                  className={cn(
                    "cursor-pointer transition-all duration-200 gap-1",
                    activeSection === item.id
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "hover:bg-secondary/80"
                  )}
                  onClick={() => handleSectionChange(item.id)}
                >
                  <Icon className="h-3 w-3" />
                  {item.name}
                </Badge>
              );
            })}
          </div>
        </div>
      )}

      {/* All Sections */}
      <div>
        <span className="text-sm font-medium text-foreground mb-2 block">Todas as Seções</span>
        <div className="grid grid-cols-1 gap-1">
          {(searchTerm ? filteredNav : navigation).map((item) => {
            const Icon = item.icon;
            const isFavorite = favorites.includes(item.id);
            return (
              <div key={item.id} className="flex items-center gap-2">
                <Button
                  variant={activeSection === item.id ? "default" : "ghost"}
                  className={cn(
                    "justify-start gap-3 h-10 flex-1 transition-all duration-200",
                    activeSection === item.id
                      ? "glow-button text-primary-foreground"
                      : "hover:bg-accent hover:text-accent-foreground"
                  )}
                  onClick={() => handleSectionChange(item.id)}
                >
                  <Icon className="h-4 w-4" />
                  <span className="truncate">{item.name}</span>
                  <ChevronRight className="h-3 w-3 ml-auto opacity-50" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-1 h-8 w-8"
                  onClick={() => toggleFavorite(item.id)}
                >
                  <Star
                    className={cn(
                      "h-3 w-3",
                      isFavorite ? "text-warning fill-warning" : "text-muted-foreground"
                    )}
                  />
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default QuickNav;