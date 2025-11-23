import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SearchInput, Badge } from '@gati/ui';
import { X, Package, Plug, Brain, Bot, FileText, Sparkles } from 'lucide-react';
import { mockModules, mockPlugins, mockModels, mockAgents, mockTemplates, mockAssistants } from '@gati/utils';

interface GlobalSearchProps {
  onClose: () => void;
}

const GlobalSearch: React.FC<GlobalSearchProps> = ({ onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  
  // Close on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);
  
  // Filter results
  const filterItems = (items: any[], type: string) => {
    if (!query) return [];
    return items
      .filter(item => 
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase()) ||
        item.tags.some((tag: string) => tag.toLowerCase().includes(query.toLowerCase()))
      )
      .slice(0, 3)
      .map(item => ({ ...item, type }));
  };
  
  const results = [
    ...filterItems(mockModules, 'module'),
    ...filterItems(mockPlugins, 'plugin'),
    ...filterItems(mockModels, 'model'),
    ...filterItems(mockAgents, 'agent'),
    ...filterItems(mockTemplates, 'template'),
    ...filterItems(mockAssistants, 'assistant'),
  ];
  
  const getIcon = (type: string) => {
    const icons: Record<string, any> = {
      module: Package,
      plugin: Plug,
      model: Brain,
      agent: Bot,
      template: FileText,
      assistant: Sparkles,
    };
    const Icon = icons[type];
    return Icon ? <Icon size={20} /> : null;
  };
  
  const handleResultClick = (item: any) => {
    navigate(`/${item.type}s/${item.id}`);
    onClose();
  };
  
  return (
    <div className="fixed inset-0 z-[100] bg-neutral-900/50 backdrop-blur-sm animate-fade-in">
      <div className="max-w-[600px] mx-auto mt-[10vh] px-24">
        <div className="bg-white rounded-card shadow-2xl animate-slide-down">
          {/* Search Input */}
          <div className="p-24 border-b border-line">
            <div className="flex items-center gap-12">
              <SearchInput
                placeholder="Search modules, plugins, models, agents..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1"
                autoFocus
              />
              <button
                onClick={onClose}
                className="p-8 hover:bg-neutral-50 rounded-md transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>
          
          {/* Results */}
          <div className="max-h-[60vh] overflow-y-auto">
            {query && results.length === 0 && (
              <div className="p-24 text-center text-neutral-600">
                No results found for "{query}"
              </div>
            )}
            
            {results.length > 0 && (
              <div className="p-12">
                {results.map((item, index) => (
                  <button
                    key={`${item.type}-${item.id}`}
                    onClick={() => handleResultClick(item)}
                    className="w-full p-12 flex items-start gap-16 hover:bg-neutral-50 rounded-md transition-colors text-left"
                  >
                    <div className="mt-4 text-neutral-600">
                      {getIcon(item.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-8 mb-4">
                        <h4 className="text-body-sm font-semibold text-neutral-900">
                          {item.name}
                        </h4>
                        <Badge variant="default" className="text-caption">
                          {item.type}
                        </Badge>
                      </div>
                      <p className="text-caption text-neutral-600 line-clamp-1">
                        {item.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
            
            {!query && (
              <div className="p-24 text-caption text-neutral-600">
                <p className="mb-12">Try searching for:</p>
                <div className="flex flex-wrap gap-8">
                  {['authentication', 'database', 'cache', 'email', 'payment'].map(term => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="px-12 py-8 bg-neutral-50 hover:bg-neutral-100 rounded-md transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalSearch;
