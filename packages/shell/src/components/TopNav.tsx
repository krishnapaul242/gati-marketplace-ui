import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SearchInput, Button } from '@gati/ui';
import { User, Menu } from 'lucide-react';
import GlobalSearch from './GlobalSearch';

const TopNav: React.FC = () => {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  
  const navItems = [
    { path: '/modules', label: 'Modules' },
    { path: '/plugins', label: 'Plugins' },
    { path: '/models', label: 'Models' },
    { path: '/agents', label: 'Agents' },
    { path: '/templates', label: 'Templates' },
    { path: '/assistants', label: 'Assistants' },
    { path: '/insights', label: 'Insights' },
    { path: '/docs', label: 'Docs' },
  ];
  
  const isActive = (path: string) => location.pathname.startsWith(path);
  
  return (
    <>
      <nav className="sticky top-0 z-50 bg-white border-b border-line">
        <div className="max-w-[1440px] mx-auto px-24">
          <div className="flex items-center justify-between h-64">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-12">
              <img 
                src="C:/Users/HP/.gemini/antigravity/brain/62accc7b-c49b-4da7-860e-f362307084e8/uploaded_image_1763911866539.png" 
                alt="Gati" 
                className="h-40 w-40"
              />
              <span className="text-h2 font-bold text-neutral-900">Gati</span>
            </Link>
            
            {/* Navigation Links */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-16 py-8 text-body-sm font-medium rounded-md transition-colors ${
                    isActive(item.path)
                      ? 'bg-gati-antique text-gati-dark'
                      : 'text-neutral-900 hover:bg-neutral-50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            
            {/* Right Actions */}
            <div className="flex items-center gap-12">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="hidden md:block"
              >
                <SearchInput
                  placeholder="Search modules, plugins, models..."
                  className="w-[300px]"
                  onFocus={() => setSearchOpen(true)}
                />
              </button>
              
              {/* Dashboard Link */}
              <Link to="/dashboard">
                <Button variant="subtle" size="sm">
                  Dashboard
                </Button>
              </Link>
              
              {/* User Menu */}
              <button className="p-8 hover:bg-neutral-50 rounded-md transition-colors">
                <User size={20} className="text-neutral-900" />
              </button>
              
              {/* Mobile Menu */}
              <button className="lg:hidden p-8 hover:bg-neutral-50 rounded-md transition-colors">
                <Menu size={20} className="text-neutral-900" />
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Global Search Modal */}
      {searchOpen && <GlobalSearch onClose={() => setSearchOpen(false)} />}
    </>
  );
};

export default TopNav;
