import React from 'react';
import { Link } from 'react-router-dom';
import { SearchInput, Button, ModuleCard, PluginCard, ModelCard } from '@gati/ui';
import { mockModules, mockPlugins, mockModels } from '@gati/utils';
import { ArrowRight, TrendingUp, Star, Clock } from 'lucide-react';

const MarketplaceHome: React.FC = () => {
  return (
    <div className="space-y-64">
      {/* Hero Section */}
      <section className="text-center py-64 px-24">
        <div className="max-w-[800px] mx-auto">
          <h1 className="text-display font-bold text-neutral-900 mb-16">
            Build Faster with Gati
          </h1>
          <p className="text-h3 text-neutral-600 mb-32">
            Discover modules, plugins, models, and agents to accelerate your development.
            Everything you need to build modern applications.
          </p>
          <div className="max-w-[600px] mx-auto mb-24">
            <SearchInput
              placeholder="Search for modules, plugins, models..."
              className="w-full"
            />
          </div>
          <div className="flex items-center justify-center gap-12">
            <Link to="/modules">
              <Button variant="primary" size="lg">
                Explore Modules
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="subtle" size="lg">
                Go to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Explore Sections */}
      <section>
        <h2 className="text-h1 font-semibold text-neutral-900 mb-24">Explore</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {[
            { name: 'Modules', path: '/modules', icon: '📦', count: '500+', color: 'bg-blue-50' },
            { name: 'Plugins', path: '/plugins', icon: '🔌', count: '200+', color: 'bg-purple-50' },
            { name: 'Models', path: '/models', icon: '🤖', count: '150+', color: 'bg-green-50' },
            { name: 'Agents', path: '/agents', icon: '🤖', count: '100+', color: 'bg-orange-50' },
            { name: 'Templates', path: '/templates', icon: '📋', count: '50+', color: 'bg-pink-50' },
            { name: 'Assistants', path: '/assistants', icon: '✨', count: '25+', color: 'bg-yellow-50' },
            { name: 'Insights', path: '/insights', icon: '📊', count: 'Live', color: 'bg-red-50' },
            { name: 'Docs', path: '/docs', icon: '📚', count: 'Guides', color: 'bg-indigo-50' },
          ].map(section => (
            <Link
              key={section.path}
              to={section.path}
              className="group p-24 bg-white border border-line rounded-card hover:shadow-lg hover:border-neutral-300 transition-all duration-200"
            >
              <div className={`w-48 h-48 ${section.color} rounded-lg flex items-center justify-center text-2xl mb-16`}>
                {section.icon}
              </div>
              <h3 className="text-h3 font-semibold text-neutral-900 mb-8 group-hover:text-gati-primary transition-colors">
                {section.name}
              </h3>
              <p className="text-caption text-neutral-600">{section.count}</p>
            </Link>
          ))}
        </div>
      </section>
      
      {/* Trending Modules */}
      <section>
        <div className="flex items-center justify-between mb-24">
          <div className="flex items-center gap-12">
            <TrendingUp className="text-gati-primary" size={24} />
            <h2 className="text-h1 font-semibold text-neutral-900">Trending Modules</h2>
          </div>
          <Link to="/modules" className="flex items-center gap-8 text-body-sm text-gati-primary hover:text-gati-dark transition-colors">
            View all
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {mockModules.slice(0, 3).map(module => (
            <ModuleCard key={module.id} module={module} />
          ))}
        </div>
      </section>
      
      {/* Popular Plugins */}
      <section>
        <div className="flex items-center justify-between mb-24">
          <div className="flex items-center gap-12">
            <Star className="text-gati-primary" size={24} />
            <h2 className="text-h1 font-semibold text-neutral-900">Popular Plugins</h2>
          </div>
          <Link to="/plugins" className="flex items-center gap-8 text-body-sm text-gati-primary hover:text-gati-dark transition-colors">
            View all
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {mockPlugins.map(plugin => (
            <PluginCard key={plugin.id} plugin={plugin} />
          ))}
        </div>
      </section>
      
      {/* Featured Models */}
      <section>
        <div className="flex items-center justify-between mb-24">
          <div className="flex items-center gap-12">
            <Clock className="text-gati-primary" size={24} />
            <h2 className="text-h1 font-semibold text-neutral-900">Featured Models</h2>
          </div>
          <Link to="/models" className="flex items-center gap-8 text-body-sm text-gati-primary hover:text-gati-dark transition-colors">
            View all
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {mockModels.map(model => (
            <ModelCard key={model.id} model={model} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default MarketplaceHome;
