import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, Grid3x3, List } from 'lucide-react';
import { Module } from '@gati/types';
import { mockModules } from '@gati/utils';
import { ModuleCard, SearchInput, Button, Badge, Tabs } from '@gati/ui';

type ViewMode = 'grid' | 'list';
type SortBy = 'popular' | 'recent' | 'name' | 'rating';

const ModulesList: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortBy>('popular');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [showFilters, setShowFilters] = useState(true);

  // Extract unique categories and tags
  const categories = useMemo(() => {
    const cats = new Set(mockModules.map(m => m.category));
    return ['all', ...Array.from(cats)];
  }, []);

  const allTags = useMemo(() => {
    const tags = new Set(mockModules.flatMap(m => m.tags));
    return Array.from(tags).sort();
  }, []);

  // Filter and sort modules
  const filteredModules = useMemo(() => {
    let filtered = mockModules;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        m =>
          m.name.toLowerCase().includes(query) ||
          m.description.toLowerCase().includes(query) ||
          m.tags.some(t => t.toLowerCase().includes(query))
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(m => m.category === selectedCategory);
    }

    // Tags filter
    if (selectedTags.length > 0) {
      filtered = filtered.filter(m =>
        selectedTags.every(tag => m.tags.includes(tag))
      );
    }

    // Sort
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'popular':
          return b.stats.downloads - a.stats.downloads;
        case 'recent':
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        case 'name':
          return a.name.localeCompare(b.name);
        case 'rating':
          return b.stats.rating - a.stats.rating;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchQuery, selectedCategory, selectedTags, sortBy]);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-[1440px] mx-auto px-24 py-32">
        {/* Header */}
        <div className="mb-32">
          <h1 className="text-h1 font-bold text-neutral-900 mb-8">Modules</h1>
          <p className="text-body text-neutral-600">
            Discover and integrate powerful modules to extend your application
          </p>
        </div>

        {/* Search and Controls */}
        <div className="mb-24 space-y-16">
          <div className="flex gap-12">
            <div className="flex-1">
              <SearchInput
                placeholder="Search modules by name, description, or tags..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            <Button
              variant="subtle"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-8"
            >
              <SlidersHorizontal size={16} />
              {showFilters ? 'Hide' : 'Show'} Filters
            </Button>
          </div>

          {/* Filters Bar */}
          {showFilters && (
            <div className="bg-white border border-line rounded-card p-16 space-y-16">
              {/* Category Tabs */}
              <div>
                <label className="text-body-sm font-medium text-neutral-900 mb-8 block">
                  Category
                </label>
                <Tabs
                  tabs={categories.map(cat => ({
                    id: cat,
                    label: cat.charAt(0).toUpperCase() + cat.slice(1),
                  }))}
                  activeTab={selectedCategory}
                  onChange={setSelectedCategory}
                />
              </div>

              {/* Tags */}
              <div>
                <label className="text-body-sm font-medium text-neutral-900 mb-8 block">
                  Tags
                </label>
                <div className="flex flex-wrap gap-8">
                  {allTags.slice(0, 15).map(tag => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-12 py-6 rounded-md text-caption transition-colors ${
                        selectedTags.includes(tag)
                          ? 'bg-gati-primary text-white'
                          : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Sort and View Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-12">
              <span className="text-body-sm text-neutral-600">
                {filteredModules.length} module{filteredModules.length !== 1 ? 's' : ''}
              </span>
              {selectedTags.length > 0 && (
                <button
                  onClick={() => setSelectedTags([])}
                  className="text-caption text-gati-primary hover:text-gati-dark"
                >
                  Clear filters
                </button>
              )}
            </div>

            <div className="flex items-center gap-12">
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as SortBy)}
                className="px-12 py-8 border border-line rounded-md text-body-sm bg-white"
              >
                <option value="popular">Most Popular</option>
                <option value="recent">Recently Updated</option>
                <option value="name">Name (A-Z)</option>
                <option value="rating">Highest Rated</option>
              </select>

              <div className="flex gap-4 border border-line rounded-md p-4">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-6 rounded ${
                    viewMode === 'grid'
                      ? 'bg-gati-antique text-gati-dark'
                      : 'text-neutral-600 hover:bg-neutral-50'
                  }`}
                >
                  <Grid3x3 size={16} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-6 rounded ${
                    viewMode === 'list'
                      ? 'bg-gati-antique text-gati-dark'
                      : 'text-neutral-600 hover:bg-neutral-50'
                  }`}
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Modules Grid/List */}
        {filteredModules.length === 0 ? (
          <div className="text-center py-64">
            <p className="text-body text-neutral-600 mb-16">No modules found</p>
            <Button onClick={() => { setSearchQuery(''); setSelectedTags([]); }}>
              Clear all filters
            </Button>
          </div>
        ) : (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16'
                : 'space-y-16'
            }
          >
            {filteredModules.map(module => (
              <div key={module.id} onClick={() => navigate(`/modules/${module.id}`)}>
                <ModuleCard module={module} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ModulesList;
